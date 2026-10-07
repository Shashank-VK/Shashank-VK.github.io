#!/usr/bin/env bash
set -euo pipefail
export PATH="$HOME/.local/bin:/usr/local/bin:$PATH"
ROOT="/mnt/c/Users/Shashank Karamudi/Desktop/portfolio"
cd "$ROOT"
TASK_FILE="$1"
NAME="$2"

echo "Running agy with gemini-3.8-flash-high on $TASK_FILE"
/home/shashank_karamudi/.local/bin/agy \
  --model gemini-3.8-flash-high \
  --dangerously-skip-permissions \
  --print-timeout 600s \
  -p "$(cat "$TASK_FILE")" \
  > ".worker/${NAME}.out.txt" 2>&1
echo "$NAME finished with exit $?"
