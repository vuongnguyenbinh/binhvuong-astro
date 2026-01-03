#!/bin/bash
# Auto-push script - watches content changes and pushes to GitHub
# Requires: inotify-tools (apt install inotify-tools)

REPO_DIR="/home/binhvuong/projects/binhvuongaiblog"
WATCH_DIR="$REPO_DIR/src/content"
REMOTE="binhvuongvn"
BRANCH="master"
DEBOUNCE_SECONDS=5

cd "$REPO_DIR"

echo "[Auto-Push] Watching $WATCH_DIR for changes..."
echo "[Auto-Push] Will push to $REMOTE/$BRANCH after ${DEBOUNCE_SECONDS}s debounce"

# Function to commit and push
push_changes() {
    cd "$REPO_DIR"

    # Check if there are changes
    if [[ -n $(git status --porcelain src/content/) ]]; then
        echo "[Auto-Push] $(date '+%Y-%m-%d %H:%M:%S') - Changes detected, committing..."

        git add src/content/
        git commit -m "content: auto-update from CMS $(date '+%Y-%m-%d %H:%M')"

        if git push "$REMOTE" "$BRANCH"; then
            echo "[Auto-Push] ✓ Pushed successfully"
        else
            echo "[Auto-Push] ✗ Push failed"
        fi
    fi
}

# Watch for changes with debounce
last_event=0
while true; do
    # Wait for file changes (create, modify, delete, move)
    inotifywait -r -e modify,create,delete,move "$WATCH_DIR" 2>/dev/null

    current_time=$(date +%s)

    # Debounce: wait for DEBOUNCE_SECONDS after last event
    if (( current_time - last_event >= DEBOUNCE_SECONDS )); then
        sleep $DEBOUNCE_SECONDS  # Wait for batch edits to complete
        push_changes
    fi

    last_event=$current_time
done
