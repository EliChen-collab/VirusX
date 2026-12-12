#!/bin/bash
cd "$(dirname "$0")"
echo "Starting Virus X local multiplayer server..."
echo "Open http://localhost:8787 in your browser."
echo "For another player on your Wi-Fi, share the LAN address printed below."
echo "Keep this window open while playing. Press Ctrl+C to stop."
python3 server.py
