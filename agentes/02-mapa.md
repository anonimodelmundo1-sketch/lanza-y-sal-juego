# Agente 2: El mapa de la Cuenca

## Misión del gran salto (va primero)
- [x] La noche de los pozos. En la campaña, con `S.hist.c==6`, el mapa enseña la amenaza: columnas de antorchas que bajan de noche hacia El Cruce, humo sobre los pozos y un rótulo con lo que te falta para defenderlo.

## Misión del gran salto
- [x] Con `S.hist.c==6` de noche, el mapa muestra la amenaza (src/14-mapa-de-la-cuenca-y.js).

## Tus archivos (no toques otros)
- src/14-mapa-de-la-cuenca-y.js

## Encargos, por orden
- [x] Marca dorada en el mapa 3D sobre el sitio del objetivo actual, visible desde lejos y sin tapar el rótulo.
- [x] Que de noche se distingan los pueblos amigos y enemigos por el color de sus luces.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] (nuevo) Con `S.hist.c==6` de noche, las columnas de antorchas del mapa llevan arcos pequeños, un brillo de púlpito sobre El Cruce y el humo de los pozos sale también de dos nubes más lejanas que parecen venir de la fosa.
- [x] Con `S.hist.c==6` de noche, junto a El Cruce parpadean dos hogueras y el pozo de Pozo Hondo queda rodeado por un cerco de luz dorada que late.
- [x] Con `S.hist.c==6` de noche, el mapa marca las tres brechas de El Cruce con un portón rojo que palpita y su nombre, y bajo el nombre de El Cruce corre la cuenta atrás «Al alba: X h Y min».
- [x] Con `S.hist.c==6`, al acercarse el alba las columnas de antorchas menguan y un resplandor pálido sube por el mapa hasta apagar la amenaza.
- [x] (nuevo) Con `S.hist.c==6` de noche, junto a El Cruce se ve la barricada del barrio que reforzaste (El Horno, El Molino o La Fuente) con un escudo dorado que late y su nombre; si no reforzaste ninguno, parpadea el aviso «Barrio sin reforzar».
- [x] (nuevo) Con `S.hist.c==6` de noche, sobre cada columna de antorchas se lee el número de enemigos que la forma, y ese número baja al acercarse el alba.
- [x] (nuevo) Con `S.hist.c==6` de noche, el camino de El Cruce a Pozo Hondo se marca con una hilera de antorchas que titilan y junto al pozo se lee «Pozo Hondo: X hombres» con los que tienes.
- [ ] (nuevo) Con `S.hist.c==6` de noche, sobre las tres brechas de El Cruce ondea una bandera con el color del bando que defiende y un torbellino de chispas si el barrio está cayendo.

## Notas
- Marca dorada del objetivo: haz de luz, estrella giratoria y rombo pulsante en el mapa 3D (src/14-mapa-de-la-cuenca-y.js). Verificado en prueba automática: RESULTADO BIEN.
- Luces nocturnas de los pueblos: una luz por pueblo que solo se enciende de noche, ámbar en los tuyos y roja en los enemigos (src/14-mapa-de-la-cuenca-y.js, M3.ln2).
- Con `S.hist.c==6` de noche, el mapa enseña la amenaza: columnas de antorchas que bajan hacia El Cruce, humo sobre los pozos y un rótulo con lo que falta para defenderlo (src/14-mapa-de-la-cuenca-y.js, POZOS02 y rotulos3).
- Encargo nuevo (primer uno, se hará en la siguiente vuelta): con `S.hist.c==6` de noche, las columnas de antorchas del mapa llevan arcos pequeños y un brillo de púlpito sobre El Cruce, y el humo de los pozos se reparte en dos nubes más lejanas que parecen venir de la fosa.
- Hecho: arcos en las columnas de antorchas, halo de púlpito latiendo sobre El Cruce y dos nubes de humo lejanas (FOSA02) que derivan hacia cada pozo (src/14-mapa-de-la-cuenca-y.js).
- Hecho: dos hogueras parpadeando junto a El Cruce y un cerco de luz dorada que late alrededor del pozo de Pozo Hondo (src/14-mapa-de-la-cuenca-y.js).
- Hecho: tres brechas marcadas con portón rojo palpitante y su nombre junto a El Cruce, y cuenta atrás «Al alba» bajo su rótulo cuando es noche del capítulo 6 (src/14-mapa-de-la-cuenca-y.js, BR02).
- Hecho: al acercarse el alba (S.hr→5.5) las columnas de antorchas menguan y un resplandor pálido sube por el mapa hasta apagar la amenaza (src/14-mapa-de-la-cuenca-y.js, alba02/fu02).
- Hecho: escudo dorado latiendo con el nombre del barrio reforzado (S.hist.prep: El Horno/El Molino/La Fuente) junto a El Cruce, o aviso parpadeante «Barrio sin reforzar» si falta (src/14-mapa-de-la-cuenca-y.js, rotulos3_02).
- Hecho: sobre cada pueblo (TW) se lee en pantalla el número de enemigos de B.ns (bar + pozo) que le dan altura al suceso y baja con el alba (enLanternas02 + rotulos3_n02), sin tocar las listas de datos (src/14-mapa-de-la-cuenca-y.js).
- Hecho: sobre cada columna de antorchas se lee el número de enemigos que la forma (bar.x.v / pozo.v, 60 al completo) y mengua con el alba (rotulos3_n02b, src/14-mapa-de-la-cuenca-y.js).
- Encargo nuevo: camino de antorchas titilantes de El Cruce a Pozo Hondo y rótulo «Pozo Hondo: X hombres»; hecho y comprobado (rotulos3_n02c, src/14-mapa-de-la-cuenca-y.js). Queda pendiente el de las banderas sobre las tres brechas.