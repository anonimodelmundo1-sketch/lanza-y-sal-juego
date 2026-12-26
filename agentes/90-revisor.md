# Agente 90: el revisor

Trabajas cuando los demás han terminado. No añades nada al juego: arreglas lo que falla y haces que vaya más rápido.

## Tus archivos (puedes tocar todos estos, y solo para arreglar)
- src/02-utilidades-sonido-y-datos-del.js
- src/03-enemigos-con-oficio-propio-tropas.js
- src/04-dos-reinos-nuevos-mas-gente.js
- src/05-terreno-luz-figuras-retratos-y.js
- src/06-materiales-fisicos-generados-por-codigo.js
- src/07-cuerpos-armaduras-armas-y-caballos.js
- src/08-motor-de-dibujo-materiales-figuras.js
- src/09-posturas-y-movimiento-cada-figura.js
- src/10-terreno-vegetacion-rocas-y-construcciones.js
- src/11-motor-de-batalla.js
- src/12-la-batalla-en-pantalla-une.js
- src/13-estado-de-la-campana-mundo.js
- src/14-mapa-de-la-cuenca-y.js
- src/15-pasear-por-ciudades-y-aldeas.js
- src/16-realismo-heridas-por-zonas-sangre.js
- src/17-el-mando-escuadrones-vista-aerea.js
- src/18-companias-mercenarias-se-contratan-por.js
- src/19-combate-automatico-es-la-misma.js
- src/20-la-guerra-estrategia-de-las.js
- src/21-la-guerra-a-la-vista.js
- src/22-mapa-en-pantalla-paneles-controles.js
- src/23-vida-de-caudillo-campeones-duelos.js
- src/24-dotes-forja-amistades-emboscadas-banquetes.js
- src/25-nemesis-guardia-propia-golpes-maestros.js
- src/26-el-siglo-xiii-de-verdad.js
- src/27-dificil-de-verdad-capitanes-con.js
- src/28-batallas-con-objetivo-ardides-toques.js
- src/29-esquiva-y-replica-gente-con.js
- src/30-casa-y-linaje-casa-fuerte.js
- src/31-maestros-de-armas-golpes-enlazados.js
- src/32-la-guerra-de-las-seis.js
- src/33-cortes-pesquisas-costumbres-de-la.js
- src/34-otros-ocho-oficios-de-matar.js
- src/35-el-destierro-un-camino-distinto.js
- src/36-la-mala-vida-robar-asaltar.js
- src/37-las-cosas-cuestan-tenderos-con.js
- src/38-el-dinero-sale-de-alguna.js
- src/39-mucha-mas-gente-mala-veintisiete.js
- src/40-el-mundo-crece-hacia-el.js
- src/41-despensa-de-campana-y-caminos.js
- src/42-la-cuenca-en-llamas-varias.js
- src/43-la-noche-de-los-pozos.js

## Encargos, por orden
- [x] Haz más rápida la batalla: una de las funciones que más tardan, sin que cambie nada de lo que se ve

## Informe del repaso automático
No hay fallos.

Tiempo por imagen en batalla: 0.4 ms de cálculo y 1.3 ms de dibujo.
Lo que más tarda:
- 9.2 % poseH en src/09-posturas-y-movimiento-cada-figura.js, línea 42
- 7.2 % poseH en src/09-posturas-y-movimiento-cada-figura.js, línea 212
- 4.4 % battleTick en src/11-motor-de-batalla.js, línea 285
- 3.7 % posa3 en src/12-la-batalla-en-pantalla-une.js, línea 85
- 2.6 % posa3 en src/09-posturas-y-movimiento-cada-figura.js, línea 251
- 2.4 % ai en src/11-motor-de-batalla.js, línea 225
- 1.9 % rYXZ en src/09-posturas-y-movimiento-cada-figura.js, línea 4
- 1.9 % hu en src/09-posturas-y-movimiento-cada-figura.js, línea 12
- 1.5 % partis3 en src/12-la-batalla-en-pantalla-une.js, línea 121
- 1.2 % hud3 en src/12-la-batalla-en-pantalla-une.js, línea 126

## Cómo se hace
- Cada fallo dice archivo, línea y columna. Lee solo ese trozo y busca la causa: no la escondas con un try/catch vacío.
- Suele ser una variable que no existe, una línea borrada sin querer, un dato que falta, o algo que se crea en cada imagen y no se quita.
- No borres contenido ni cambies cómo se juega. Cambios pequeños y seguros.
- Al acelerar: guarda lo ya calculado, no crees objetos ni lienzos en cada imagen, y sal pronto si no hay nada que hacer.
- Después de tu turno se repite el repaso: si hay más fallos que antes, tu cambio se tira.

## Notas
- poseH: cached los 1-exp(-dt*x) por dt y x (k90t) para no repetir Math.exp en cada figura; rYXZ evita cos/sin cuando el ángulo es 0. Sin cambio visual.

