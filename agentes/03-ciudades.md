# Agente 3: Pasear por las ciudades

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Paseando por El Cruce con `S.hist.c` en 5 o 6, los vecinos levantan barricadas y te piden ayuda. Eliges qué barrio reforzar, se guarda en `S.hist.prep` (0, 1 o 2) y esa noche ese barrio empieza con `v` 150 y una barricada anunciada con `cartel`.

## Tus archivos (no toques otros)
- src/15-pasear-por-ciudades-y-aldeas.js

## Encargos, por orden
- [x] Los vecinos dicen frases distintas de día, de noche y si hay guerra cerca. Al menos 12 frases nuevas.
- [x] Que los puestos y puertas con los que se puede hablar o comprar se vean con un farol o cartel desde lejos.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.

## Notas
- 03-ciudades: `chisme()` ahora elige entre 6 frases de día, 6 de noche y 5 de guerra cercana (por dueño en guerra); 17 frases nuevas. Comprobado BIEN.
- 03-ciudades: faroles junto a cada puesto del mercado y a la puerta de la ciudad, visibles desde lejos. Comprobado BIEN.
- 03-ciudades: al preguntar a un vecino el rótulo dice "Preguntar por rumores", el bocadillo muestra su nombre y el texto más grande y claro, y si revela una guarida avisa y la marca; también aparece el rótulo "Fuente" en la plaza. Comprobado BIEN.
