#!/bin/bash
# ---
# name: quality-gate
# description: Runs VueLab lint, test, and build verification
# ---

set -e

ROOT_DIR="$(cd "$(dirname "$0")/../.." && pwd)"

echo "Running VueLab quality gate..."

cd "$ROOT_DIR"
npm run lint
npm run test:run
npm run build

echo "Quality gate passed."
exit 0
