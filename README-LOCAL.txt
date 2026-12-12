VIRUS X — LOCAL HOST VERSION

WHAT'S INCLUDED
- index.html, game.js, style.css: the game
- board-small.jpg: game board artwork
- server.py: local multiplayer server (Python standard library only)
- Start Virus X.command: Mac launcher

START ON macOS
1. Extract the ZIP.
2. If macOS blocks the launcher, open Terminal in this folder and run:
   chmod +x "Start Virus X.command"
3. Double-click Start Virus X.command.
4. Open http://localhost:8787 in your browser.
5. To play with someone on the same Wi-Fi/LAN, give them the LAN address printed in Terminal. Keep this Mac and the server running.

START ON WINDOWS / LINUX
1. Install Python 3.
2. Open a terminal in the extracted folder.
3. Run: python server.py (Windows) or python3 server.py (macOS/Linux).
4. Open http://localhost:8787.

NOTES
- The local server supports two players on the same LAN. It is not an internet-hosted server.
- Both players should use the host computer's LAN address and the same room code.
- The host chooses Virus or Immune System and the number of detection attempts when creating a room.
- Python 3 is required. No third-party Python packages are needed.
- Keep the server terminal window open for the entire match.
