#!/usr/bin/env python3
"""Virus X local multiplayer server. Python standard library only."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse, unquote, parse_qs
import json, mimetypes, os, secrets, socket, threading, random

ROOT = Path(__file__).resolve().parent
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

def fresh(version=1, max_detects=3, host_role="virus"):
    return {"turn":"virus","infections":[],"defended":[],"scannedCells":{},"detectsLeft":max_detects,
            "maxDetects":max_detects,"takeoverHits":{},"takeoverUsedRound":0,
            "immuneTurns":0,"revealCell":None,"hostRole":host_role,
            "gameOver":False,"winner":None,"round":1,"version":version}

def public_state(room, player_id):
    is_virus = room["players"]["virus"] == player_id
    state = dict(room["state"])
    infections = room["state"]["infections"]
    state["infectedCount"] = len(infections)
    state["infectionCoverage"] = {region:any(cell in infections for cell in group) for region,group in GROUPS.items()}
    if not is_virus:
        state.pop("infections", None)
    else:
        state["revealCell"] = None
    state["role"] = "virus" if is_virus else "immune"
    return state

def check_virus_win(s):
    if all(any(cell in s["infections"] for cell in group) for group in GROUPS.values()):
        s["gameOver"], s["winner"] = True, "virus"

def check_no_legal(s):
    available = VALID_CELLS - set(s["defended"]) - set(s["infections"])
    takeover_ready = s["round"] % 3 == 0 and s["takeoverUsedRound"] != s["round"] and bool(s["defended"])
    if available or takeover_ready:
        return
    protected, infected = len(s["defended"]), len(s["infections"])
    s["gameOver"] = True
    s["winner"] = "immune" if protected > infected else "virus" if infected > protected else "draw"

class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        print("%s - %s" % (self.address_string(), fmt % args))
    def send_json(self, status, data):
        raw=json.dumps(data).encode()
        self.send_response(status); self.send_header("Content-Type","application/json; charset=utf-8")
        self.send_header("Cache-Control","no-store"); self.send_header("Content-Length",str(len(raw)))
        self.end_headers(); self.wfile.write(raw)
    def body(self):
        length=int(self.headers.get("Content-Length","0"))
        if length>8192: raise ValueError("Request too large")
        return json.loads(self.rfile.read(length) or b"{}")
    def do_GET(self):
        url=urlparse(self.path); path=unquote(url.path)
        if path.startswith("/api/rooms/"):
            bits=path.strip("/").split("/")
            if len(bits) not in (3,4): return self.send_json(404,{"error":"Not found"})
            code=bits[2].upper(); action=bits[3] if len(bits)==4 else "state"
            with LOCK:
                room=ROOMS.get(code)
                if not room: return self.send_json(404,{"error":"Room not found. Check the code."})
                if action!="state": return self.send_json(405,{"error":"Method not allowed"})
                player_id=parse_qs(url.query).get("playerId",[""])[0]
                if player_id not in room["players"].values(): return self.send_json(403,{"error":"Not a player in this room."})
                return self.send_json(200,{"state":public_state(room,player_id)})
        self.serve_file(path)
    def do_POST(self):
        url=urlparse(self.path); path=unquote(url.path)
        try: data=self.body()
        except (ValueError,json.JSONDecodeError) as exc: return self.send_json(400,{"error":str(exc) or "Invalid JSON"})
        with LOCK:
            if path=="/api/rooms":
                host_role=data.get("hostRole","virus")
                if host_role not in ("virus","immune"): return self.send_json(400,{"error":"Choose Virus or Immune System as the host role."})
                detects=max(1,min(10,int(data.get("maxDetects",3))))
                player_id=secrets.token_urlsafe(18); code=secrets.token_hex(3)[:6].upper()
                players={"virus":None,"immune":None}; players[host_role]=player_id
                room={"code":code,"players":players,"state":fresh(max_detects=detects,host_role=host_role)}
                ROOMS[code]=room
                return self.send_json(200,{"code":code,"playerId":player_id,"state":public_state(room,player_id)})
            bits=path.strip("/").split("/")
            if len(bits)!=4 or bits[:2]!=["api","rooms"]: return self.send_json(404,{"error":"Not found"})
            code,action=bits[2].upper(),bits[3]; room=ROOMS.get(code)
            if not room: return self.send_json(404,{"error":"Room not found. Check the code."})
            s=room["state"]
            if action=="join":
                if all(room["players"].values()): return self.send_json(409,{"error":"This room already has two players."})
                player_id=secrets.token_urlsafe(18); guest_role="immune" if room["players"]["virus"] else "virus"
                room["players"][guest_role]=player_id; s["version"]+=1
                return self.send_json(200,{"playerId":player_id,"state":public_state(room,player_id)})
            player_id=data.get("playerId","")
            if player_id not in room["players"].values(): return self.send_json(403,{"error":"Not a player in this room."})
            if action=="reset":
                s=fresh(s["version"]+1,s["maxDetects"],s["hostRole"]); room["state"]=s
                return self.send_json(200,{"state":public_state(room,player_id)})
            if action!="action": return self.send_json(404,{"error":"Not found"})
            if not room["players"]["immune"]: return self.send_json(409,{"error":"Waiting for the second player."})
            role="virus" if room["players"]["virus"]==player_id else "immune"
            cell=data.get("cellId")
            if s["gameOver"]: return self.send_json(409,{"error":"The game is over."})
            if s["turn"]!=role: return self.send_json(409,{"error":"Wait for your turn."})
            if cell not in VALID_CELLS: return self.send_json(400,{"error":"Choose a valid cell."})
            if role=="virus":
                takeover=s["round"]%3==0 and s["takeoverUsedRound"]!=s["round"] and cell in s["defended"]
                if cell in s["infections"] or (cell in s["defended"] and not takeover) or (cell not in s["defended"] and cell not in VALID_CELLS-set(s["defended"])-set(s["infections"])):
                    return self.send_json(400,{"error":"Choose an available cell."})
                if takeover:
                    s["defended"].remove(cell); s["takeoverHits"][cell]=0; s["takeoverUsedRound"]=s["round"]
                    message="Virus takeover! This protected cell now needs two hits to recover."
                else: message="Infection placed."
                s["infections"].append(cell); s["turn"]="immune"; s["scannedCells"]={}; s["detectsLeft"]=s["maxDetects"]
                s["revealCell"]=random.choice(s["infections"]) if s["round"]%4==0 and s["infections"] else None
                if s["revealCell"]: message+=" Special reveal: one infected cell is highlighted."
                check_virus_win(s)
                if not s["gameOver"]: check_no_legal(s)
            else:
                s.setdefault("scannedCells", {})
                takeover_cell = cell in s["infections"] and cell in s["takeoverHits"]
                scan_count = s["scannedCells"].get(cell, 0)
                if scan_count >= (2 if takeover_cell else 1):
                    return self.send_json(409,{"error":"You already checked that cell, it has no virus right now"})
                s["scannedCells"][cell] = scan_count + 1
                if cell in s["infections"]:
                    if cell in s["takeoverHits"] and s["takeoverHits"][cell]<1:
                        s["takeoverHits"][cell]+=1; message="Hit 1/2! Scan this cell again to restore protection."
                    else:
                        s["infections"].remove(cell); s["takeoverHits"].pop(cell,None); s["defended"].append(cell)
                        if s.get("revealCell")==cell: s["revealCell"]=None
                        message="Hit! That cell is now protected."
                else: message="No virus found."
                s["detectsLeft"]-=1
                if not s["infections"]:
                    s["gameOver"],s["winner"]=True,"immune"
                elif s["detectsLeft"]<=0:
                    s["turn"]="virus"; s["scannedCells"]={}; s["round"]+=1; s["detectsLeft"]=s["maxDetects"]
                    s["immuneTurns"]+=1; s["revealCell"]=None; check_no_legal(s)
            s["version"]+=1
            return self.send_json(200,{"state":public_state(room,player_id),"message":message})
    def serve_file(self,url_path):
        if url_path in ("","/"): url_path="/index.html"
        target=(ROOT/url_path.lstrip("/")).resolve()
        if target!=ROOT and ROOT not in target.parents: return self.send_json(403,{"error":"Forbidden"})
        if target.is_dir(): target=target/"index.html"
        if not target.is_file(): return self.send_json(404,{"error":"Not found"})
        content=target.read_bytes(); kind=mimetypes.guess_type(str(target))[0] or "application/octet-stream"
        if kind.startswith("text/") or kind in ("application/javascript","application/json"): kind+="; charset=utf-8"
        self.send_response(200); self.send_header("Content-Type",kind); self.send_header("Cache-Control","no-cache")
        self.send_header("Content-Length",str(len(content))); self.end_headers(); self.wfile.write(content)

def main():
    server=ThreadingHTTPServer(("0.0.0.0",PORT),Handler)
    print("\nVirus X is running:"); print("  This Mac: http://localhost:%d"%PORT)
    for item in socket.getaddrinfo(socket.gethostname(),None,socket.AF_INET):
        ip=item[4][0]
        if not ip.startswith("127."): print("  LAN: http://%s:%d"%(ip,PORT))
    print("\nKeep this Terminal window open while playing. Press Ctrl+C to stop.\n")
    try: server.serve_forever()
    except KeyboardInterrupt: print("\nVirus X server stopped.")
    finally: server.server_close()
if __name__=="__main__": main()
