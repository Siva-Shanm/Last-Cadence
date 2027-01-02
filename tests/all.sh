#!/usr/bin/env bash
# Builds, then runs every test at once. Balance numbers: tests/run_sim.py
cd "$(dirname "$0")" && bash ../build.sh || exit 1
printf '%s\n' layout 'layout text=1.25' trials controls lessons flow golden rules keys run_flow replay rules_b rules_c rules_d rules_e rules_f rules_g rules_h rules_i entrance tools sounds music bosses cloud db | xargs -P 4 -I{} sh -c 'set -- {}; n=$1; l="/tmp/lc_$1$2.log"; shift; timeout 300 python3 $n.py "$@" > "$l" 2>&1 && echo "PASS {}" || { echo "FAIL {}"; tail -15 "$l"; exit 1; }'
