# Agente 5: El combate automático

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Crónica de la noche: apunta en `B.ns.cron` lo que pasa en cada acto (barrio perdido, capitán muerto, quién derribó más) y enséñalo en el panel del resultado como un relato de cinco líneas con hora. Envuelve `show` desde tu archivo.

## Tus archivos (no toques otros)
- src/19-combate-automatico-es-la-misma.js

## Encargos, por orden
- [x] Al acabar, un resumen de tres líneas: qué decidió la batalla, quién destacó y qué se perdió.
- [x] Durante el combate se ve qué bando va ganando con una barra de fuerza de los dos lados.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] La crónica de la noche anota el pozo: cuando se cae, su acto lo dice y la línea final recuerda que el agua está perdida.
- [x] La crónica dice quién derribó al Cabeza de la Balanza, con el nombre del que lo hizo.
- [x] La crónica de la noche se ve en vivo durante la batalla en el HUD (último suceso y estado de barrios/pozo), sin tapar el centro.
- [x] Al acabar la noche, el parte final muestra qué barrios aguantaron y si el pozo se salvó, en una línea visible bajo la crónica.
- [x] Durante la noche, el HUD muestra quién lleva más derribos (nombre y oficio) bajo la barra de fuerza, actualizado al instante.
- [x] Al acabar, el panel de resultado remarca con el nombre propio quién derribó al Cabeza de la Balanza si cayó.
- [x] Durante la noche, la línea en vivo del HUD se tiñe de rojo y en negrita cuando cae un barrio o se pierde el pozo, para que el apuro se vea de un vistazo.
- [x] Al acabar la noche, la crónica del resultado muestra una última línea con el nombre del que más derribos llevó (y cuántos), como héroe o azote de la noche.
- [x] Durante la noche, cada barrio que cae y el pozo anuncian su hora en la crónica y en la línea en vivo del HUD, para ver cuándo se rompe cada punto.
- [x] Al acabar la noche, el parte final incluye la hora del amanecer y los derribos de cada bando, junto a los barrios y el pozo.
- [x] Durante la noche, la barra de fuerza del HUD parpadea en rojo cuando la fuerza propia cae por debajo del 30%.
- [x] Al acabar, el parte final incluye una línea con el oficio que más derribos logró en cada bando.
- [x] Durante la noche, el HUD muestra el oficio propio que más derribos lleva en ese momento (tu mejor tajo), bajo la barra de fuerza.
- [x] Al acabar la noche, el parte final indica también qué barrios cayeron (no solo los que aguantaron) en la misma línea del parte.
- [ ] Al acabar la noche, si el Cabeza de la Balanza murió, el parte final añade su hora de caída junto al nombre de quien lo derribó.
- [ ] Durante la noche, cuando la fuerza propia vuelve a subir del 30%, el parpadeo rojo de la barra se apaga y vuelve al azul sin molestar.
## Notas
- HUD en vivo: añade 'Destaca: nombre (oficio · n derribos)' bajo la fuerza durante la noche.
- El parte final aparece en la pantalla de resultado con tres líneas: causa (moral, noche o retirada), el oficio que más derribos hizo y las bajas propias.
- La noche de los pozos guarda `B.ns.cron` (5 líneas con hora), registra barrios caídos/capitán/derribos y lo inserta en el panel de resultado envolviendo `show`.
- La crónica de la noche anota el pozo: si se cae, su acto lo dice y la línea final recuerda que el agua está perdida.
- En el combate automático, el panel muestra fuerza ponderada y moral numérica, el registro lleva hora y la leyenda de caídos queda bajo el mapa.
- La crónica nombra al que derriba al Cabeza de la Balanza (capturado en `die`) y lo refleja en la línea del capitán y en el cierre. `bash herramientas/comprobar.sh`: RESULTADO BIEN.
- Durante la noche, el HUD muestra en vivo barrios/pozo y el último suceso de la crónica (línea pequeña bajo la barra de fuerza, solo en `B.ns`). `bash herramientas/comprobar.sh`: RESULTADO BIEN.
- El parte final de la noche añade bajo la crónica una línea con los barrios que aguantaron y el estado del pozo (precalculada en `cron05Cierra`). `bash herramientas/comprobar.sh`: RESULTADO BIEN.
- El panel de resultado remarca con nombre propio quién derribó al Cabeza de la Balanza (`mat05`, insertado en `cron05Cierra`/`parteFinal05`). `bash herramientas/comprobar.sh`: RESULTADO BIEN.
- La crónica cierra con una sexta línea: 'Héroe/Azote de la noche: nombre (n derribos)', eligiendo el lado con más derribos (jugador vs enemigo, rastreados en ns.k05/ns.k05e). `bash herramientas/comprobar.sh`: RESULTADO BIEN.
- La barra de fuerza parpadea en rojo cuando la fuerza propia cae bajo el 30% en la noche. `bash herramientas/comprobar.sh`: RESULTADO BIEN.
- Parte final de la noche: añade "Oficio de más tajo" por bando y lista barrios caídos además de los que aguantan; en vivo, el HUD muestra "Tu mejor oficio" (top de ns.k05). `bash herramientas/comprobar.sh`: RESULTADO BIEN.
