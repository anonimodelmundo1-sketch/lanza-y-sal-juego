# Agente 2: El mapa de la Cuenca

## Misión del gran salto (va primero)
- [ ] La noche de los pozos. En la campaña, con `S.hist.c==6`, el mapa enseña la amenaza: columnas de antorchas que bajan de noche hacia El Cruce, humo sobre los pozos y un rótulo con lo que te falta para defenderlo.

## Tus archivos (no toques otros)
- src/14-mapa-de-la-cuenca-y.js

## Encargos, por orden
- [x] Marca dorada en el mapa 3D sobre el sitio del objetivo actual, visible desde lejos y sin tapar el rótulo.
- [x] Que de noche se distingan los pueblos amigos y enemigos por el color de sus luces.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.

## Notas
- Marca dorada del objetivo: haz de luz, estrella giratoria y rombo pulsante en el mapa 3D (src/14-mapa-de-la-cuenca-y.js).
- Luces nocturnas de los pueblos: una luz por pueblo que solo se enciende de noche, ámbar en los tuyos y roja en los enemigos (src/14-mapa-de-la-cuenca-y.js, M3.ln2).
- Con `S.hist.c==6` de noche, el mapa enseña la amenaza: columnas de antorchas que bajan hacia El Cruce, humo sobre los pozos y un rótulo con lo que falta para defenderlo (src/14-mapa-de-la-cuenca-y.js, POZOS02 y rotulos3).
