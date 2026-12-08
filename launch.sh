#!/usr/bin/env bash
set -e

export PATH="/home/emirganus/.local/node/bin:$PATH"
APP_DIR="/home/emirganus/.gemini/antigravity/scratch/quantum-optics-study"
PORT=3000
URL="http://localhost:${PORT}"
LOG_FILE="/tmp/quantum-optics-study.log"

cd "$APP_DIR"

# Start production server only if port 3000 is not already serving
if ! curl -fsS --max-time 1 "$URL" >/dev/null 2>&1; then
  if [ ! -d ".next" ]; then
    npm run build > "$LOG_FILE" 2>&1
  fi
  nohup npm run start -- -p "$PORT" > "$LOG_FILE" 2>&1 &

  # Wait up to 10 seconds for the server to become ready
  for _ in $(seq 1 40); do
    if curl -fsS --max-time 1 "$URL" >/dev/null 2>&1; then
      break
    fi
    sleep 0.25
  done
fi

xdg-open "$URL" >/dev/null 2>&1 &
