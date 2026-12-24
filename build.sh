#!/usr/bin/env bash
# Joins src/ into the single-page game, index.html
set -e
cd "$(dirname "$0")"
{ cat src/head.html; echo "<script>"; cat src/logic.js src/view.js; } > index.html
echo "built index.html"
