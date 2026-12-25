# Agente 5: El combate automático

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Crónica de la noche: apunta en `B.ns.cron` lo que pasa en cada acto (barrio perdido, capitán muerto, quién derribó más) y enséñalo en el panel del resultado como un relato de cinco líneas con hora. Envuelve `show` desde tu archivo.

## Tus archivos (no toques otros)
- src/19-combate-automatico-es-la-misma.js

## Encargos, por orden
- [x] Al acabar, un resumen de tres líneas: qué decidió la batalla, quién destacó y qué se perdió.
- [x] Durante el combate se ve qué bando va ganando con una barra de fuerza de los dos lados.
- [ ] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.

## Notas
- El parte final aparece en la pantalla de resultado con tres líneas: causa (moral, noche o retirada), el oficio que más derribos hizo y las bajas propias.
- La noche de los pozos guarda `B.ns.cron` (5 líneas con hora), registra barrios caídos/capitán/derribos y lo inserta en el panel de resultado envolviendo `show`.
- En batalla, la barra superior muestra la fuerza viva de cada bando (azul/rojo) y debajo el valor numérico de ambos lados, envolviendo `hudBatalla` desde `src/19-combate-automatico-es-la-misma.js`.
