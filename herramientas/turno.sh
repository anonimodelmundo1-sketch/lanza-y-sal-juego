#!/usr/bin/env bash
# Un turno de un agente: trabaja en sus archivos y deja su cambio en cambio.patch
set -u
A="$1"; MIN="${2:-20}"; cd "$(dirname "$0")/.."
node -e '
const fs=require("fs"),A=process.argv[1],t=fs.readFileSync("agentes/"+A+".md","utf8");
const F=t.split("## Encargos")[0].match(/src\/\S+\.js/g).filter(f=>!f.includes("/01-"));
const ed={"*":"deny"};for(const f of F)ed[f]="allow";ed["agentes/"+A+".md"]="allow";
fs.writeFileSync("kilo.jsonc",JSON.stringify({share:"disabled",autoupdate:false,permission:{"*":"deny",read:"allow",grep:"allow",glob:"allow",list:"allow",todowrite:"allow",todoread:"allow",edit:ed,bash:{"*":"deny","bash herramientas/comprobar.sh":"allow"}}},null,1));
const R=[["*","*","deny"],...["read","grep","glob","list","todowrite","todoread"].map(x=>[x,"*","allow"]),...Object.keys(ed).filter(f=>f!="*").map(f=>["edit",f,"allow"]),["shell","bash herramientas/comprobar.sh","allow"]];
fs.writeFileSync("reglas-opencode.json",JSON.stringify({share:"disabled",permissions:R.map(([action,resource,effect])=>({action,resource,effect}))},null,1));
' "$A"
P="Eres el agente $A. Lee AGENTS.md y agentes/$A.md. Haz AHORA el primer encargo sin marcar, solo en tus archivos. Escribe el código, ejecuta 'bash herramientas/comprobar.sh' (es la única orden de terminal permitida; para buscar y leer usa tus herramientas) y, si sale RESULTADO BIEN, marca el encargo con [x] y apunta una línea en Notas."
printf 'src/01-three-NO-TOCAR.js\nLanza_y_Sal.html\ncss/\nregistro.txt\n' > .ignore # el buscador no soporta sus líneas gigantes
FIN=$(( $(date +%s) + MIN*60 )); : > registro.txt
queda() { echo $(( FIN - $(date +%s) )); }
saturado() { sed "/^[[:space:]]*$/d" registro.txt | tail -1 | grep -qiE "rate-limited|rate limit"; }
usa() { # usa MODELO [-c] MENSAJE: Kilo para los kilo/..., OpenCode para los opencode/...
  local M="$1"; shift; local K=kilo; [[ "$M" = opencode/* ]] && K="$HOME/.opencode/bin/opencode"
  rm -f opencode.jsonc; [ "$K" = kilo ] || cp reglas-opencode.json opencode.jsonc # Kilo no entiende las reglas de OpenCode
  timeout "$(queda)" "$K" run --auto -m "$M" "$@" 2>&1 | tee -a registro.txt
}
L="kilo/z-ai/glm-5.3:free kilo/particle-ai/particle-1:free kilo/prime-intellect/intellect-4:free kilo/reflection/beam-contributor kilo/nvidia/nemotron-3.5-super-vl:free"
# DeepSeek 1214 tiene un cupo gratis pequeño: solo lo usa el primer agente de cada ronda y, si se acaba, no se insiste.
[ "${DEEPSEEK:-0}" = 1 ] && L="opencode/deepseek-v4.1-flash-free#max $L"
for M in $L; do
  [ "$(queda)" -lt 120 ] && break
  echo "MODELO $M" | tee -a registro.txt
  usa "$M" "$P"
  # Si el modelo está saturado, espera y sigue la misma conversación. Al suplente solo pasa si aún no hay nada hecho.
  V=0
  while saturado && [ "$(queda)" -gt 150 ]; do
    V=$((V+1)); git diff --quiet -- src && [ "$V" -gt 5 ] && break
    echo "Saturado: espero ${PAUSA:-60} segundos y sigo ($V)." | tee -a registro.txt; sleep "${PAUSA:-60}"
    usa "$M" -c "Se cortó por saturación. Sigue justo donde lo dejaste y termina el encargo."
  done
  # Un cambio a medias no se hereda: el siguiente modelo empieza limpio.
  git diff --quiet -- src || { grep -q '^+- \[x\]' <(git diff -U0 -- agentes) && { echo "$M" > modelo.txt; break; }; [ "$(queda)" -lt 300 ] && { echo "$M" > modelo.txt; break; }; git checkout -q -- src agentes; }
  echo "Sin terminar con $M; pruebo con el siguiente." | tee -a registro.txt
done
git diff --quiet -- src && { echo "El agente no ha cambiado el juego."; exit 0; }
git diff --binary -- src agentes > cambio.patch
wc -c cambio.patch
