#!/bin/bash
# ---
# name: mandate-audit
# description: Runs VueLab mandate and structure checks
# ---

set -e

echo "Running VueLab mandate audit..."

ROOT_DIR="$(cd "$(dirname "$0")/../.." && pwd)"

REQUIRED_FILES=(
  "$ROOT_DIR/GEMINI.md"
  "$ROOT_DIR/.gemini/PHASES.md"
  "$ROOT_DIR/.gemini/rules/architecture.md"
  "$ROOT_DIR/src/app/router/index.js"
  "$ROOT_DIR/src/stores/uiStore.js"
  "$ROOT_DIR/src/stores/catalogStore.js"
  "$ROOT_DIR/src/styles/style.scss"
)

for file in "${REQUIRED_FILES[@]}"; do
  if [ ! -f "$file" ]; then
    echo "FAILED: Missing required file $file"
    exit 1
  fi
done

if ! grep -q "Prefer Vue 3 SFCs with \`<script setup>\`" "$ROOT_DIR/GEMINI.md"; then
  echo "FAILED: GEMINI.md is missing the script setup mandate"
  exit 1
fi

if ! grep -q "Use Pinia for cross-view state" "$ROOT_DIR/.gemini/rules/architecture.md"; then
  echo "FAILED: architecture rules are missing the Pinia boundary"
  exit 1
fi

if ! grep -q "font-size: var(--font-size-root);" "$ROOT_DIR/src/styles/base/_globals.scss"; then
  echo "FAILED: root rem sizing rule is missing"
  exit 1
fi

echo "Mandate audit passed."
exit 0
