#!/usr/bin/env bash
# Mete en el juego, uno a uno, los cambios que pasan la prueba. Lo demás se descarta.
set -u
cd "$(dirname "$0")/.."; git config user.name "Equipo de agentes"; git config user.email "agentes@users.noreply.github.com"
N=0; R="${GITHUB_STEP_SUMMARY:-/dev/stdout}"
for D in "$1"/*/; do
  A=$(basename "$D"); C="$D/cambio.patch"; M=$(cat "$D/modelo.txt" 2>/dev/null || echo "?")
  [ -s "$C" ] || { echo "- $A: sin cambios" >> "$R"; continue; }
  [ -f "agentes/$A.md" ] || continue
  OK=$(sed '/^## Encargos/q' "agentes/$A.md" | grep -oE 'src/[^ ]+\.js'; echo "agentes/$A.md")
  MAL=$(git apply --numstat "$C" 2>/dev/null | cut -f3 | grep -vxF "$OK"); [ -n "$MAL" ] && { echo "- $A: descartado, toca archivos que no son suyos" >> "$R"; continue; }
  grep -q '^+- \[x\]' "$C" || { echo "- $A: descartado, encargo sin terminar" >> "$R"; continue; }
  git apply "$C" 2>/dev/null || { echo "- $A: descartado, choca con otro cambio" >> "$R"; continue; }
  if bash herramientas/comprobar.sh; then
    E=$(git diff -U0 -- "agentes/$A.md" | grep '^+- \[x\]' | head -1 | cut -c8-)
    echo "- $(TZ=Europe/Madrid date '+%d/%m %H:%M') · $A · $M · ${E:-mejora a medias}" | tee -a NOVEDADES.md >> "$R"
    git add src agentes NOVEDADES.md; git commit -qm "$A: ${E:-mejora a medias}"; N=$((N+1))
  else git checkout -q -- src agentes; echo "- $A: descartado, no pasa la prueba" >> "$R"; fi
done
[ "$N" = 0 ] && { echo "Ningún cambio nuevo."; exit 0; }
node herramientas/junta.js && git add Lanza_y_Sal.html && git commit -qm "Juego listo para jugar" ; echo "$N cambios dentro."
