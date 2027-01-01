#!/usr/bin/env bash
# Joins src/ into the single-page game, index.html
set -e
cd "$(dirname "$0")"
{ cat src/head.html; echo "<script>"; for f in core sound scene heroes heroes2 heroes3 four bellwarden data foes glass arms combat pride gardeners elites boons refrain four_rules four_moves four_moves2 four_moves3 four_moves4 icons icons2 keepers run skins four_skins keep marks talk view title camp recap tales info lessons controls settings tools flow trials book cloud; do cat "src/$f.js"; echo; done; printf "</script>\n</body>\n</html>\n"; } > index.html
# the recorded sounds, loaded after the title
{ printf "window.SOUNDS={"; for f in src/sounds/*.mp3; do printf '"%s":"%s",' "$(basename "$f" .mp3)" "$(base64 < "$f" | tr -d "\n")"; done; printf "};\n"; } > sounds.js
echo "built index.html and sounds.js"
