#!/usr/bin/env bash
set -euo pipefail

# Ensure we run from the repo root and then into frontend.
cd "$(dirname "$0")/../frontend"

# If nvm is installed, load it and activate the default version.
if [ -s "$HOME/.nvm/nvm.sh" ]; then
  # shellcheck source=/dev/null
  source "$HOME/.nvm/nvm.sh"
  if command -v nvm >/dev/null 2>&1; then
    nvm use default >/dev/null 2>&1 || true
  fi
fi

# Use npm from PATH to execute lint-staged.
if command -v npm >/dev/null 2>&1; then
  npm exec --yes lint-staged -- --allow-empty
else
  echo "npm not found in PATH. Install Node.js and npm, or configure nvm in your shell." >&2
  exit 1
fi
