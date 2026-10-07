#!/usr/bin/env bash
# FCAR: fresh-context adversarial review of a single artifact (design-note.md) against the locked rubric.
set -u
export PATH="$HOME/.local/bin:/usr/local/bin:$PATH"
ROOT="/mnt/c/Users/Shashank Karamudi/Desktop/portfolio"
rm -rf /tmp/fcar2 && mkdir -p /tmp/fcar2
cp "$ROOT/docs/design-note.md" "$ROOT/os/fcar-rubric.md" /tmp/fcar2/
cd /tmp/fcar2
timeout 400 opencode run --dir /tmp/fcar2 -m "opencode/muse-spark-1.3-contributor-free" \
  "You are a document quality reviewer with no prior knowledge of this project. Read fcar-rubric.md, then design-note.md in this directory. Use the FCAR System Prompt in fcar-rubric.md verbatim. Evaluate design-note.md against the 5 locked rubric items. Return a table: Rubric Item | Pass/Fail | Evidence quoted verbatim if fail. Finish with the percent of items passed. No suggestions." \
  < /dev/null > "$ROOT/.worker/fcar2-result.txt" 2>&1
echo "FCAR2 exit=$?"
