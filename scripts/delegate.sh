#!/usr/bin/env bash
# Manager-side launcher for worker agents. Usage: delegate.sh <opencode|agy|fcar> <task-file> <name>
set -u
export PATH="$HOME/.local/bin:/usr/local/bin:$PATH"
ROOT="/mnt/c/Users/Shashank Karamudi/Desktop/portfolio"
cd "$ROOT"
mkdir -p .worker
MODEL="opencode/muse-spark-1.3-contributor-free"
KIND="${1:-}"; TASK="${2:-}"; NAME="${3:-job}"

case "$KIND" in
  fcar)
    rm -rf /tmp/fcar && mkdir -p /tmp/fcar
    cp docs/prfaq.md docs/pitch.md docs/design-note.md os/fcar-rubric.md /tmp/fcar/
    cd /tmp/fcar
    timeout 400 opencode run --dir /tmp/fcar -m "$MODEL" \
      "You are a document quality reviewer with no prior knowledge of this project. Read fcar-rubric.md, then prfaq.md, pitch.md, design-note.md in this directory. Use the FCAR System Prompt in fcar-rubric.md verbatim. Evaluate EACH of the three artifacts against the 5 locked rubric items. For each artifact return a table: Rubric Item | Pass/Fail | Evidence quoted verbatim if fail. Finish with the percent of items passed per artifact. No suggestions." \
      < /dev/null > "$ROOT/.worker/fcar-result.txt" 2>&1
    echo "FCAR exit=$?"
    ;;
  agy)
    timeout 1200 agy -p "$(cat "$TASK")" --dangerously-skip-permissions --print-timeout 1150s \
      < /dev/null > ".worker/$NAME.out.txt" 2>&1
    echo "$NAME exit=$?"
    ;;
  opencode)
    timeout 1200 opencode run --dir "$ROOT" -m "$MODEL" \
      "$(cat "$TASK")" < /dev/null > ".worker/$NAME.out.txt" 2>&1
    echo "$NAME exit=$?"
    ;;
esac
