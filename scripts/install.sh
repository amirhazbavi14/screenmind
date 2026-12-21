#!/usr/bin/env bash
set -euo pipefail
OS=$(uname -s)
echo "==> Installing ScreenMind on $OS"

if ! command -v python3 >/dev/null 2>&1; then
  echo "python3 is required"; exit 1
fi

python3 -m venv .venv
# shellcheck disable=SC1091
source .venv/bin/activate
python -m pip install --upgrade pip wheel setuptools
pip install -e "core-py/[$([ "$OS" = "Darwin" ] && echo "mac" || echo "linux")]"

echo "==> Go CLI (optional)"
if command -v go >/dev/null 2>&1; then
  (cd cli-go && go build -o ../bin/screenmind-cli .) || echo "go build failed (skipping)"
else
  echo "go not installed (skipping)"
fi

echo "==> Rust daemon (optional)"
if command -v cargo >/dev/null 2>&1; then
  (cd daemon-rs && cargo build --release) || echo "cargo build failed (skipping)"
else
  echo "cargo not installed (skipping)"
fi

echo "==> Web dashboard (optional)"
if command -v node >/dev/null 2>&1; then
  (cd dashboard-ts && npm install && npm run build) || echo "npm build failed (skipping)"
else
  echo "node not installed (skipping)"
fi

screenmind init
echo "✔ Done. Try: screenmind gui"
