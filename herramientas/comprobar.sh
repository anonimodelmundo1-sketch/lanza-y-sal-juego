#!/usr/bin/env bash
# Juega solo una batalla y una campaña nueva. Sale con 0 si todo va bien.
cd "$(dirname "$0")/.."
P=$(mktemp -d)
S=$(timeout 200 google-chrome --headless=new --no-sandbox --no-first-run --mute-audio --allow-file-access-from-files --enable-unsafe-swiftshader --window-size=640,360 --user-data-dir="$P" --virtual-time-budget=240000 --dump-dom "file://$PWD/index.html#prueba" 2>/dev/null | grep -E '^(RESULTADO|PASO|ERROR)')
rm -rf "$P"
echo "${S:-RESULTADO FALLO - el juego no arranca}"
grep -q '^RESULTADO BIEN' <<<"$S"
