# Agente 16: La Guerra de las Seis Coronas

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Récords de la noche: medalla de bronce, plata u oro según barrios en pie, pozo, bajas y tiempo. Se guarda en `localStorage` (`lys-noche`, con try/catch), sale en el resultado y se ve en el botón del menú.

## Tus archivos (no toques otros)
- src/32-la-guerra-de-las-seis.js

## Encargos, por orden
- [x] Al empezar, tres frases que expliquen cómo se gana, y una jugada recomendada para el primer turno. (Implementado: tres frases separadas en src/32-la-guerra-de-las-seis.js:19-20)
- [x] Tras el turno de los rivales, un resumen corto de lo que han hecho y a quién amenazan.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note: improved threat messages in `w7Res16` to include troop counts (`src/32-la-guerra-de-las-seis.js:54`).

## Notas
- [x] Verificada la primera misión: tres frases sobre cómo se gana al empezar y jugada recomendada en src/32-la-guerra-de-las-seis.js:19-20
- Resumen tras el turno rival: panel con tomas de tus plazas, ataques rechazados o perdidos, y coronas rivales con ejércitos en tus fronteras (w7Res16 en src/32-la-guerra-de-las-seis.js:50).
- El resumen cierra con «Tú controlas N plazas. El más fuerte es X con M.» (src/32-la-guerra-de-las-seis.js:57).
- Primer turno: panel con las tres reglas de victoria y jugada recomendada (calcula el mejor ataque vecino según la fuerza).
- Bajo el botón del menú se muestra el récord guardado: medalla, barrios en pie, pozo, bajas y tiempo (bot16, src/32-la-guerra-de-las-seis.js:81).
- Primera misión: tres frases sobre cómo se gana al empezar la guerra y jugada recomendada (src/32-la-guerra-de-las-seis.js:19-20).
- Resultado de la noche: muestra medalla (oro/plata/bronce) con barrios en pie, pozo, bajas y tiempo, y guarda el récord si mejora el anterior (src/32-la-guerra-de-las-seis.js, startBattle envuelve o.end).
- Al empezar la noche con récord previo, aviso con la medalla que hay que batir: medalla, barrios en pie, pozo, bajas y tiempo (rep16 en src/32-la-guerra-de-las-seis.js).
- La primera noche sin récord previo, aviso de bienvenida: 'Es tu primera noche en El Cruce: aguanta hasta el amanecer.' (rep16 en src/32-la-guerra-de-las-seis.js).
- Saldo de la estación: el resumen tras los rivales abre con rentas cobradas, soldada pagada y doblas en el arca (w7b16 en w7Tur y w7Res16).
- Crónica de treguas: al firmar una tregua queda anotada la corona y la estación hasta la que dura (w7t en src/32-la-guerra-de-las-seis.js:75).
- Aviso de rival cerca de ganar: si una corona rival llega a 11 plazas, el panel lo avisa en grande (pW7 en src/32-la-guerra-de-las-seis.js).

## Nuevos encargos (qué se verá en pantalla)
- [x] Tras el turno de los rivales, el panel añade al final una línea con cuántas plazas controlas tú y cuántas lleva el rival más fuerte (w7Res16 en src/32-la-guerra-de-las-seis.js:50).
- [x] Al elegir corona en la guerra, se muestra bajo el título tu récord de La noche de los pozos si lo hay (pCor en src/32-la-guerra-de-las-seis.js:13).
- [x] En el menú, bajo el botón "La noche de los pozos", se muestra el récord guardado (medalla, barrios en pie, pozo, bajas, tiempo) si lo hay.
- [x] Al empezar la guerra, si hay récord de la noche, aparece una frase al inicio recordando la medalla conseguida (inicio16, src/32-la-guerra-de-las-seis.js:83).
- [x] Al acabar La noche de los pozos, el resultado muestra la medalla de la noche (oro, plata o bronce) con barrios en pie, pozo, bajas y tiempo, y el récord guardado si lo hay (startBattle envuelve o.end en src/32-la-guerra-de-las-seis.js).
- [x] Al empezar La noche de los pozos de nuevo, sale una frase con el récord que hay que batir (medalla, barrios en pie, pozo, bajas, tiempo).
- [x] La primera vez que juegas La noche de los pozos, sale una frase de bienvenida antes de empezar (rep16 en src/32-la-guerra-de-las-seis.js).
- [x] Al acabar La noche de los pozos y batir el récord previo, el resultado anuncia «¡Récord de la noche batido!» con la medalla y las cuentas del anterior (linea 99 de src/32-la-guerra-de-las-seis.js); si no se bate, sigue mostrando el récord antiguo.
- [x] Al acabar La noche de los pozos y batir el récord previo, el resultado anuncia '¡Récord de la noche batido!' (src/32-la-guerra-de-las-seis.js).
- [x] Al terminar la estación, el resumen abre con el saldo: lo cobrado de rentas, lo que se lleva la soldada y lo que queda en el arca.
- - [x] Crónica de treguas: al firmar una tregua queda anotada la corona y la estación hasta la que dura (w7t en src/32-la-guerra-de-las-seis.js:75).
- [x] En la Crónica, cada tregua firmada apunta con qué corona y hasta qué estación dura.
- [x] En el panel de la guerra, si una corona rival junta 11 plazas o más, sale un aviso: cuántas lleva y que con catorce gana (pW7 en src/32-la-guerra-de-las-seis.js).
- Líneas de colores en el mapa de guerra hacia los vecinos de una plaza tuya según facilidad del ataque (verde fácil, amarillo parejo, rojo locura) (al16 en src/32-la-guerra-de-las-seis.js:14, dibujadas en w7Map).
- [x] Al seleccionar una plaza tuya en el mapa, se dibujan líneas de colores hacia sus vecinos según lo fácil o difícil que sería el ataque (verde fácil, amarillo parejo, rojo locura).
- [x] Al abrir La noche de los pozos se ve una frase breve con el reparto del escenario: tres brechas, tres barrios y un pozo, y qué hay que cuidar hasta el amanecer (av16, al envolver X.noche en src/32-la-guerra-de-las-seis.js:113).
