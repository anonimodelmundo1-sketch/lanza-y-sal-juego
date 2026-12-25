#!/usr/bin/env bash
# Mete en el juego los cambios que pasan la prueba. Los prueba todos juntos; si algo falla, va partiendo el grupo hasta dar con el culpable.
set -u
cd "$(dirname "$0")/.."; git config user.name "Equipo de agentes"; git config user.email "agentes@users.noreply.github.com"
R="${GITHUB_STEP_SUMMARY:-/dev/stdout}"; T="$(cd "$1" && pwd)"; INI=$(git rev-parse HEAD); L=()
for D in "$T"/*/; do
  A=$(basename "$D"); C="$D/cambio.patch"
  [ -s "$C" ] || { echo "- $A: sin cambios" >> "$R"; continue; }
  [ -f "agentes/$A.md" ] || continue
  OK=$(sed '/^## Encargos/q' "agentes/$A.md" | grep -oE 'src/[^ ]+\.js'; echo "agentes/$A.md")
  MAL=$(git apply --numstat "$C" 2>/dev/null | cut -f3 | grep -vxF "$OK"); [ -n "$MAL" ] && { echo "- $A: descartado, toca archivos que no son suyos" >> "$R"; continue; }
  grep -q '^+- \[x\]' "$C" || { echo "- $A: descartado, encargo sin terminar" >> "$R"; continue; }
  L+=("$A")
done
mete() { # mete AGENTE...: los aplica juntos, prueba una vez y, si falla, prueba cada mitad por separado
  local A E M B N=0 H; B=$(git rev-parse HEAD)
  for A in "$@"; do
    git apply "$T/$A/cambio.patch" 2>/dev/null || { [ $# = 1 ] && echo "- $A: descartado, choca con otro cambio" >> "$R"; CHOCA+=("$A"); continue; }
    E=$(git diff -U0 -- "agentes/$A.md" | grep '^+- \[x\]' | head -1 | cut -c8-); M=$(cat "$T/$A/modelo.txt" 2>/dev/null || echo "?")
    echo "- $(TZ=Europe/Madrid date '+%d/%m %H:%M') · $A · $M · ${E:-mejora}" >> NOVEDADES.md
    git add src agentes NOVEDADES.md; git commit -qm "$A: ${E:-mejora}"; N=$((N+1))
  done
  [ "$N" = 0 ] && return
  bash herramientas/comprobar.sh && return
  git reset -q --hard "$B"
  [ $# = 1 ] && { echo "- $1: descartado, no pasa la prueba" >> "$R"; return; }
  H=$(( $# / 2 )); mete "${@:1:H}"; mete "${@:H+1}"
}
CHOCA=(); [ ${#L[@]} -gt 0 ] && mete "${L[@]}"
for A in $(printf '%s\n' ${CHOCA[@]+"${CHOCA[@]}"} | sort -u); do grep -q "^- .*$A" "$R" 2>/dev/null || echo "- $A: descartado, choca con otro cambio" >> "$R"; done
[ "$(git rev-parse HEAD)" = "$INI" ] && { echo "Ningún cambio nuevo."; exit 0; }
git diff "$INI" HEAD -- NOVEDADES.md | sed -n 's/^+- /- /p' >> "$R"
node herramientas/junta.js && git add Lanza_y_Sal.html && git commit -qm "Juego listo para jugar"; echo "$(git rev-list --count "$INI"..HEAD) cambios dentro."
