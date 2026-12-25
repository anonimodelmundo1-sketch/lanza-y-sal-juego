# Agente 16: La Guerra de las Seis Coronas

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Récords de la noche: medalla de bronce, plata u oro según barrios en pie, pozo, bajas y tiempo. Se guarda en `localStorage` (`lys-noche`, con try/catch), sale en el resultado y se ve en el botón del menú.

## Tus archivos (no toques otros)
- src/32-la-guerra-de-las-seis.js

## Encargos, por orden
- [x] Al empezar, tres frases que expliquen cómo se gana, y una jugada recomendada para el primer turno.
- [x] Tras el turno de los rivales, un resumen corto de lo que han hecho y a quién amenazan.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note: improved threat messages in `w7Res16` to include troop counts (`src/32-la-guerra-de-las-seis.js:54`).

## Notas
- Resumen tras el turno rival: panel con tomas de tus plazas, ataques rechazados o perdidos, y coronas rivales con ejércitos en tus fronteras (w7Res16 en src/32-la-guerra-de-las-seis.js:50).
- Primer turno: panel con las tres reglas de victoria y jugada recomendada (calcula el mejor ataque vecino según la fuerza).
- Récords de La noche de los pozos: medalla bronce/plata/oro según barrios en pie, pozo, bajas y tiempo, guardada en `lys-noche` (try/catch), visible en el resultado y en el botón del menú (final de src/32-la-guerra-de-las-seis.js).
