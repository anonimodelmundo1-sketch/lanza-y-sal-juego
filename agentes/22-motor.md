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
- [x] Si un grupo se queda sin nadie que lo mande, los suyos miran alrededor, dan un paso atrás y pierden un punto de moral; se ve el gesto y se oye la duda.
- [x] La señal de "sin mando" deja un rótulo breve sobre la fila ("¡Sin quien mande!") y dura unos segundos sin repetirse a lo loco.
- [x] Cuando vuelve un mando a ese grupo, se oye un toque corto y la fila recupera la compostura con una frase visible.
- [x] Estampida: cuando tres o más del mismo grupo huyen a la vez, corren más, dejan polvo a la carrera y se ve el aviso «¡Huyen en tropel!» con un rumor de pisadas.
- [x] Al pasar un fugado junto a un capitán o jefe suyo que siga en pie, éste le grita, el fugado frena, se gira y vuelve a la fila con el arma en alto.
- [x] En La noche de los pozos, cuando los defensores que se repliegan llegan al pozo y rehacen la fila, se ve «¡Al pozo!» sobre los primeros y quedan firmes un momento, de cara al enemigo.
- [x] Si en La noche de los pozos un grupo que huye pasa cerca del pozo, un mando cercano lo corta y lo mete de vuelta a la defensa con un grito breve.
- [x] Diezma: si un bando pierde tres o más hombres en menos de cinco segundos, sobre la fila se ve «¡Los diezman!», los de delante dan un paso atrás y su moral baja un punto. No se repite a lo loco.
- [x] Tambor de reagrupe: al volver a la fila los fugados de un bando, suena un redoble corto y la fila se ve cerrarse de nuevo con «¡Cerrad filas!».

- [x] Cuando el enemigo se desbanda, los tuyos cercanos gritan y se crecen: +1 de moral y «¡Huyen!» sobre la fila.
- [ ] Cuando un aliado cae cerca de los suyos, la fila se arremolina un instante y se ve «¡Por él!».

## Notas
- 22-motor: `herramientas/comprobar.sh`: RESULTADO BIEN - menú, batalla, campaña nueva, paneles y guardado; `la noche de los pozos` con los cinco actos pasa. `quiebre()` y `relevo()` ya se llaman cada 0,4 s en `battleTick`; el pavor de carga usa `seRompe()` + `desbandada()`, con huida visible, sonido y contagio a los vecinos. Comprobación: RESULTADO BIEN.
- 22-motor: En `B.ns`, al caer un barrio sus defensores cercanos repliegan al pozo y rehacen frente (`_rb22` en `ai`); al vencer (`B.over`+`B.win`) suena cuerno y, si no hay calma, hay 0,5 s de cámara lenta. Comprobación: RESULTADO BIEN.
- 22-motor: Golpe por la espalda (`fr>2.2`) suma moral `espalda`, muestra letrero «¡Por la espalda!» y aviso, y hace dudar un momento al grupo atacado (aturdidos/parados y sin blanco). Comprobación: RESULTADO BIEN.
- 22-motor: Al vencer (batalla normal y La noche de los pozos) suena cuerno y hay 0,5 s de cámara lenta si `OPT.lentaV!==false` y no hay `prefers-reduced-motion`; ajuste «Cámara lenta al vencer» en Ajustes. Comprobación: RESULTADO BIEN.
- 22-motor: Al huir del campo, los huidos dejan nube de polvo y arma caída en el suelo, y los enemigos dejan de perseguirlos. Comprobación: RESULTADO BIEN.
- 22-motor: Si `desbandada()` arrastra a 4 o más, uno de los rotos suelta el escudo al correr (`¡Escudo al suelo!`) y queda sin escudo si vuelve. Comprobación: RESULTADO BIEN.
- 22-motor: Al relevar cerca del capitán, suena arenga, letra «¡Ánimo!» y la fila del bando recupera un punto de moral (`11-motor-de-batalla.js`, `relevo`). Comprobación: RESULTADO BIEN.
- 22-motor: `sinMando22()` en `11-motor-de-batalla.js` detecta grupos sin jefe/capitán/mando vivo: bajan 1 de moral, retroceden la referencia del grupo, miran alrededor (duda/aturdido breve) y suena `duda22`; al volver el mando recuperan 1 punto y oyen arenga. Se llama cada 0,4 s desde `battleTick`. Comprobación: RESULTADO BIEN.
- 22-motor: Al faltar mando, además de los murmullos, aparece un rótulo central «¡Sin quien mande!» sobre la fila durante ~2,6 s, con el mismo enfriamiento de 14 s. Comprobación: RESULTADO BIEN.
- 22-motor: En La noche de los pozos, al llegar al pozo los defensores en repliegue muestran `¡Al pozo!` sobre los primeros, suena arenga breve y quedan firmes ~1,1 s de cara al enemigo antes de volver a pelear (`src/11-motor-de-batalla.js`, bloque `_rb22`). Comprobación: RESULTADO BIEN.
- 22-motor: Revisión "escapar y volver a la línea" (mando en pie, bando no diezmado): al regresar por sí solos se añade cuerno breve, `¡Firmes!` sobre el mando cercano y polvo al reincorporarse; visible en pantalla. Comprobación: RESULTADO BIEN.
- 22-motor: En La noche de los pozos, si un defensor en huida pasa cerca del pozo, un mando cercano lo corta, lo devuelve a la defensa con grito y recupera 1 de moral (`src/11-motor-de-batalla.js`, bloque `_pcT22`). Comprobación: RESULTADO BIEN.
- 22-motor: `diezma22()` en `11-motor-de-batalla.js` (llamada cada 0,4 s desde `battleTick`): si un bando pierde 3+ hombres en 5 s, se ve «¡Los diezman!», suenan quejidos y duda breve en los de delante, y su moral baja 1 (espera de 14 s). Comprobación: RESULTADO BIEN.
- 22-motor: `reagrupe22()` en `src/11-motor-de-batalla.js`: al volver fugados a la fila (por mando cercano o por reagrupación propia) suena redoble corto (`tambor22`), sale «¡Cerrad filas!» y los cercanos se aprietan hacia la formación (enfriamiento 8 s por bando). Comprobación: RESULTADO BIEN.
- 22-motor: Al desbandarse el enemigo, los tuyos cercanos gritan «¡Huyen!», ganan +1 de moral y tiembla la cámara (envoltura de `desbandada`, enfriamiento 5 s). Comprobación: RESULTADO BIEN.
