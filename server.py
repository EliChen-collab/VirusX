#!/usr/bin/env python3
"""Virus X LAN server — Python standard library only."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse, unquote, parse_qs
import json, mimetypes, os, secrets, socket, threading

ROOT = Path(__file__).resolve().parent.parent
PORT = int(os.environ.get("PORT", "8787"))
ROOMS = {}
LOCK = threading.RLock()
GROUPS = {
    "head": ["H1", "H2", "H3", "H4", "N1"],
    "leftArm": ["LA1", "LA2", "LA3", "LA4", "LA5"],
    "rightArm": ["RA1", "RA2", "RA3", "RA4", "RA5"],
    "body": ["B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8", "W2"],
    "leftLeg": ["LL1", "LL2", "LL3", "LL4", "LL5", "W1"],
    "rightLeg": ["RL1", "RL2", "RL3", "RL4", "RL5", "W3"],
}
VALID_CELLS = set(sum(GROUPS.values(), []))

def fresh(version=1):
    return {"turn": "virus", "infections": [], "defended": [], "detectsLeft": 3,
            "gameOver": False, "winner": None, "round": 1, "version": version}

def public_state(room, player_id):
    virus = room["players"]["virus"] == player_id
    state = dict(room["state"])
    infections = room["state"]["infections"]
    state["infectedCount"] = len(infections)
    state["infectionCoverage"] = {
        region: any(cell in infections for cell in group)
        for region, group in GROUPS.items()
    }
    if not virus:
        state.pop("infections", None)
    state["role"] = "virus" if virus else "immune"
    return state

def check_virus_win(state):
    if all(any(cell in state["infections"] for cell in group) for group in GROUPS.values()):
        state["gameOver"] = True
        state["winner"] = "virus"

def check_no_legal_infections(state):
    if VALID_CELLS - set(state["defended"]) - set(state["infections"]):
        return False
    protected_count = len(state["defended"])
    infected_count = len(state["infections"])
    state["gameOver"] = True
    state["winner"] = ("immune" if protected_count > infected_count else
                       "virus" if infected_count > protected_count else "draw")
    return True


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        print("%s - %s" % (self.address_string(), fmt % args))

    def send_json(self, status, data):
        raw = json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def body(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length > 8192:
            raise ValueError("Request too large")
        return json.loads(self.rfile.read(length) or b"{}")

    def do_GET(self):
        url = urlparse(self.path)
        path = unquote(url.path)
        if path.startswith("/api/rooms/"):
            bits = path.strip("/").split("/")
            if len(bits) not in (3, 4):
                return self.send_json(404, {"error": "Not found"})
            code = bits[2].upper()
            action = bits[3] if len(bits) == 4 else "state"
            with LOCK:
                room = ROOMS.get(code)
                if not room:
                    return self.send_json(404, {"error": "Room not found. Check the code."})
                if action != "state":
                    return self.send_json(405, {"error": "Method not allowed"})
                player_id = parse_qs(url.query).get("playerId", [""])[0]
                if player_id not in room["players"].values():
                    return self.send_json(403, {"error": "Not a player in this room."})
                return self.send_json(200, {"state": public_state(room, player_id)})
        self.serve_file(path)

    def do_POST(self):
        url = urlparse(self.path)
        path = unquote(url.path)
        try:
            data = self.body()
        except (ValueError, json.JSONDecodeError) as exc:
            return self.send_json(400, {"error": str(exc) or "Invalid JSON"})
        with LOCK:
            if path == "/api/rooms":
                host_role = data.get("hostRole", "virus")
                if host_role not in ("virus", "immune"):
                    return self.send_json(400, {"error": "Choose Virus or Immune System as the host role."})
                player_id = secrets.token_urlsafe(18)
                code = secrets.token_hex(3)[:5].upper()
                while code in ROOMS:
                    code = secrets.token_hex(3)[:5].upper()
                players = {"virus": None, "immune": None}
                players[host_role] = player_id
                room = {"code": code, "players": players, "state": fresh()}
                ROOMS[code] = room
                return self.send_json(200, {"code": code, "playerId": player_id, "state": public_state(room, player_id)})
            bits = path.strip("/").split("/")
            if len(bits) != 4 or bits[0:2] != ["api", "rooms"]:
                return self.send_json(404, {"error": "Not found"})
            code, action = bits[2].upper(), bits[3]
            room = ROOMS.get(code)
            if not room:
                return self.send_json(404, {"error": "Room not found. Check the code."})
            if action == "join":
                if all(room["players"].values()):
                    return self.send_json(409, {"error": "This room already has two players."})
                player_id = secrets.token_urlsafe(18)
                guest_role = "immune" if room["players"]["virus"] else "virus"
                room["players"][guest_role] = player_id
                room["state"]["version"] += 1
                return self.send_json(200, {"playerId": player_id, "state": public_state(room, player_id)})
            player_id = data.get("playerId", "")
            if player_id not in room["players"].values():
                return self.send_json(403, {"error": "Not a player in this room."})
            if action == "reset":
                version = room["state"]["version"] + 1
                room["state"] = fresh(version)
                return self.send_json(200, {"state": public_state(room, player_id)})
            if action != "action":
                return self.send_json(404, {"error": "Not found"})
            if not room["players"]["immune"]:
                return self.send_json(409, {"error": "Waiting for the second player."})
            state = room["state"]
            role = "virus" if room["players"]["virus"] == player_id else "immune"
            cell = data.get("cellId")
            if state["gameOver"]:
                return self.send_json(409, {"error": "The game is over."})
            if state["turn"] != role:
                return self.send_json(409, {"error": "Wait for your turn."})
            if cell not in VALID_CELLS or cell in state["defended"]:
                return self.send_json(400, {"error": "Choose an available cell."})
            if role == "virus":
                if cell in state["infections"]:
                    return self.send_json(400, {"error": "That cell is already infected."})
                state["infections"].append(cell)
                state["turn"] = "immune"
                state["detectsLeft"] = 3
                message = "Infection placed. Immune System has 3 scans."
                check_virus_win(state)
                if not state["gameOver"]:
                    check_no_legal_infections(state)
            else:
                if cell in state["infections"]:
                    state["infections"].remove(cell)
                    state["defended"].append(cell)
                    message = "Hit! That cell is now defended."
                else:
                    message = "No virus found."
                state["detectsLeft"] -= 1
                if not state["infections"]:
                    state["gameOver"] = True
                    state["winner"] = "immune"
                elif state["detectsLeft"] <= 0:
                    state["turn"] = "virus"
                    state["detectsLeft"] = 3
                    state["round"] += 1
                    check_no_legal_infections(state)
            state["version"] += 1
            return self.send_json(200, {"state": public_state(room, player_id), "message": message})

    def serve_file(self, url_path):
        if url_path in ("", "/"):
            url_path = "/VirusXWeb/"
        target = (ROOT / url_path.lstrip("/")).resolve()
        if target != ROOT and ROOT not in target.parents:
            return self.send_json(403, {"error": "Forbidden"})
        if target.is_dir():
            target = target / "index.html"
        if not target.is_file():
            return self.send_json(404, {"error": "Not found"})
        content = target.read_bytes()
        content_type = mimetypes.guess_type(str(target))[0] or "application/octet-stream"
        if content_type.startswith("text/") or content_type in ("application/javascript", "application/json"):
            content_type += "; charset=utf-8"
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

def main():
    server = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    print("\nVirus X is running:")
    print("  This Mac: http://localhost:%d" % PORT)
    for interfaces in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
        ip = interfaces[4][0]
        if not ip.startswith("127."):
            print("  LAN: http://%s:%d" % (ip, PORT))
    print("\nKeep this Terminal window open while playing. Press Ctrl+C to stop.\n")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nVirus X server stopped.")
    finally:
        server.server_close()

if __name__ == "__main__":
    main()