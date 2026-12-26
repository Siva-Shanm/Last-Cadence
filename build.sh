#!/usr/bin/env bash
# Joins src/ into the single-page game, index.html
set -e
cd "$(dirname "$0")"
{ cat src/head.html; echo "<script>"; for f in core scene heroes heroes2 heroes3 bellwarden data foes glass combat pride gardeners boons icons icons2 keepers run keep marks talk view title camp tales info lessons settings flow cloud; do cat "src/$f.js"; echo; done; printf "</script>\n</body>\n</html>\n"; } > index.html
echo "built index.html"
