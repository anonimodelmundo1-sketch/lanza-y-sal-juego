#!/usr/bin/env bash
# Juega solo una batalla y una campaña nueva. Sale con 0 si todo va bien.
cd "$(dirname "$0")/.."
S=$(timeout 320 node herramientas/prueba.js)
echo "${S:-RESULTADO FALLO - el juego no arranca}"
grep -q '^RESULTADO BIEN' <<<"$S"
