# Virus X — Human Body Strategy Game

Play online: https://afhafloerhfleiwi-collab.github.io/VirusX/

Virus X is a turn-based strategy game played on a human-body grid. Choose to play as the Virus or the Immune System against the bot. The bot uses infection-coverage information to prioritize scans without knowing the exact hidden infection cells.

## GitHub Pages

The `docs/` folder contains the static website deployed by GitHub Pages. Single-player vs Bot works entirely in your browser. Multiplayer is not included in the static Pages build because GitHub Pages cannot run a Python/Node server or host live room state.

## Run the full LAN multiplayer version locally

1. Install Python 3.
2. Clone or download this repository.
3. Run `python3 server.py` from the repository root.
4. Open `http://localhost:8787` and share your LAN address and room code with the other player.

The server uses only Python's standard library. Keep the host computer and server running during the match.

## Rules

- Virus infects one available cell per turn.
- Immune gets 3 detection attempts per turn in LAN games. Bot difficulty gives the bot 4 (Easy), 3 (Medium), or 2 (Hard) detections.
- A hit removes an infection and permanently protects that cell. A miss consumes a scan but does not protect the cell.
- Virus wins by maintaining at least one active infection in all six body parts.
- Immune wins by eliminating all active infections.
- If no legal infection cells remain, compare protected and infected cells: the larger count wins; a tie is a draw.

## Project files

- `docs/` — GitHub Pages website (static single-player build).
- `server.py` — Python LAN multiplayer server.
- `server.js` — Node.js LAN multiplayer server.
- `index.html`, `game.js`, `style.css` — local website source.
