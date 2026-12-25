# Agente 3: Pasear por las ciudades

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Paseando por El Cruce con `S.hist.c` en 5 o 6, los vecinos levantan barricadas y te piden ayuda. Eliges qué barrio reforzar, se guarda en `S.hist.prep` (0, 1 o 2) y esa noche ese barrio empieza con `v` 150 y una barricada anunciada con `cartel`.

## Tus archivos (no toques otros)
- src/15-pasear-por-ciudades-y-aldeas.js

## Encargos, por orden
- [x] Los vecinos dicen frases distintas de día, de noche y si hay guerra cerca. Al menos 12 frases nuevas.
- [ ] Que los puestos y puertas con los que se puede hablar o comprar se vean con un farol o cartel desde lejos.
- [ ] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.

## Notas
- 03-ciudades: `chisme()` ahora elige entre 6 frases de día, 6 de noche y 5 de guerra cercana (por dueño en guerra); 17 frases nuevas. Comprobado BIEN.
- 03-ciudades: en paseo por El Cruce con `S.hist.c` 5/6, vecino ofrece elegir barrio a reforzar (se guarda `S.hist.prep`); esa noche ese barrio arranca con `v` 150 y `cartel` de barricada. Comprobado BIEN.
