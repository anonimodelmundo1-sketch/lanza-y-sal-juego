# Agente 22: Moral, relevos y huida

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Al perderse un barrio, sus defensores se repliegan en orden hacia el pozo y rehacen la fila allí, de frente al enemigo. Al caer el último enemigo, medio segundo de cámara lenta y cuerno, salvo si el sistema pide menos movimiento.

## Tus archivos (no toques otros)
- src/11-motor-de-batalla.js

## Encargos, por orden
- [x] Ya existen `relevo`, `capCerca`, `mQuiebre` y las funciones de huida, pero están a medias. Compruébalas enteras, conéctalas a la batalla si algo no se llama, y haz que un grupo que huye se vea, se oiga (`snd('huida')`) y arrastre a los de al lado.
- [x] Atacar por la espalda hunde la moral de verdad: letrero «¡Por la espalda!» y el grupo atacado duda un momento.
- [x] Al caer el último enemigo, medio segundo de cámara lenta y un toque de cuerno. Con ajuste para quitarlo, y sin él si el sistema pide menos movimiento.
- [x] Al desbandarse un grupo, la cámara tiembla un momento y los soldados cercanos se quedan un instante parados.
- [x] Al salir del campo, los huidos dejan una nube de polvo y su arma caída; el enemigo deja de perseguirlos.

- [x] Al escapar un grupo, sus fugados vuelven a la línea si el mando sigue en pie y el bando no está diezmado; se ve un grito, la vuelta y el sello de vuelta.
- [x] El relevo deja al que baja con una pausa y al que sube entra en formación con su arma; se nota que la fila se repone.
- [x] Si la huida del grupo arrastra a muchos, alguno tira el escudo al correr y queda desarmado si vuelve.
- [x] Cuando un relevo ocurre cerca del capitán, el mando da un toque de voz y la fila recupera un punto de moral.
- [x] Al caer un jefe, alférez o tamborilero de un bando, los suyos lo notan: grito sobre la fila, temblor de cámara y la moral se les hunde; si cae el enemigo, los tuyos celebran y se crecen. El jugador no cuenta.
- [ ] Si un grupo se queda sin nadie que lo mande, los suyos miran alrededor, dan un paso atrás y pierden un punto de moral; se ve el gesto y se oye la duda.

## Notas
- 22-motor: `herramientas/comprobar.sh`: RESULTADO BIEN - menú, batalla, campaña nueva, paneles y guardado; `la noche de los pozos` con los cinco actos pasa. `quiebre()` y `relevo()` ya se llaman cada 0,4 s en `battleTick`; el pavor de carga usa `seRompe()` + `desbandada()`, con huida visible, sonido y contagio a los vecinos. Comprobación: RESULTADO BIEN.
- 22-motor: En `B.ns`, al caer un barrio sus defensores cercanos repliegan al pozo y rehacen frente (`_rb22` en `ai`); al vencer (`B.over`+`B.win`) suena cuerno y, si no hay calma, hay 0,5 s de cámara lenta. Comprobación: RESULTADO BIEN.
- 22-motor: Golpe por la espalda (`fr>2.2`) suma moral `espalda`, muestra letrero «¡Por la espalda!» y aviso, y hace dudar un momento al grupo atacado (aturdidos/parados y sin blanco). Comprobación: RESULTADO BIEN.
- 22-motor: Al vencer (batalla normal y La noche de los pozos) suena cuerno y hay 0,5 s de cámara lenta si `OPT.lentaV!==false` y no hay `prefers-reduced-motion`; ajuste «Cámara lenta al vencer» en Ajustes. Comprobación: RESULTADO BIEN.
- 22-motor: Al huir del campo, los huidos dejan nube de polvo y arma caída en el suelo, y los enemigos dejan de perseguirlos. Comprobación: RESULTADO BIEN.
- 22-motor: Si `desbandada()` arrastra a 4 o más, uno de los rotos suelta el escudo al correr (`¡Escudo al suelo!`) y queda sin escudo si vuelve. Comprobación: RESULTADO BIEN.
- 22-motor: Al relevar cerca del capitán, suena arenga, letra «¡Ánimo!» y la fila del bando recupera un punto de moral (`11-motor-de-batalla.js`, `relevo`). Comprobación: RESULTADO BIEN.
- 22-motor: Envuelvo `die`: al caer un jefe o mando (alférez, tamborilero, etc.) su bando pierde moral, tiembla la cámara y los cercanos gritan; si es enemigo, los tuyos celebran y +2 moral. Comprobación: RESULTADO BIEN.
