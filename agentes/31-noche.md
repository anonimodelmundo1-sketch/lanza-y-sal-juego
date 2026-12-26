# Agente 31: La noche de los pozos, la base

## Fallos vistos al jugar (van los primeros)
- [x] Se gana con 4 de los tuyos contra 31 enemigos y el jugador muerto, sin haber tocado nada. Si el jugador cae y quedan pocos de los tuyos, la noche se pierde. El resultado debe decir claro si has ganado o perdido.
- [x] Se gana sin tocar nada, tres veces de tres, y con 29 enemigos aún en pie. Al caer el capitán, los que quedan deben huir a la vista antes del final, y un jugador que no hace nada tiene que perder barrios y la batalla. Los barrios deben correr peligro de verdad desde el acto `muro`.
- [x] Los carteles se quedan encima del resultado al terminar. Vacía la cola y escóndelos en `endBattle`. Y si se juntan varios, que no salga «Arden los barrios» cuando ya está amaneciendo.
- [x] En el marcador, los barrios salen como «100 · 100 · 100»: pon el nombre de cada uno y resalta el que están atacando.

## Misión del gran salto (va primero)
- [x] Construye la base de «La noche de los pozos»: una batalla de noche por actos, en la que el resto del equipo enganchará sus piezas. Tiene que cumplir todo el contrato del apartado «El gran salto» de AGENTS.md y los puntos de «Qué tiene que hacer», aquí debajo.

## Tus archivos (no toques otros)
- src/43-la-noche-de-los-pozos.js

## Encargos, por orden
- [x] Un pozo de piedra que se vea en 3D detrás de los tuyos, con hogueras a los lados y en cada barrio.
- [x] Que quien no haga nada pierda y quien pelee bien gane: ajusta el tamaño de las oleadas y lo rápido que caen los barrios. De tres a cinco minutos por partida.
- [x] El cielo de la noche amanece acto a acto: el horizonte se tiñe de cobre ya desde el muro, las estrellas se apagan al llegar el capitán y, cuando cae, sale el sol por detrás de las brechas mientras huyen los suyos; se ve igual en 3D y en 2D.
- [x] Rebato en pantalla: cuando un barrio o el pozo tienen más enemigos al lado que defensores, su hoguera se aviva y el marcador señala cuál corre prisa con una franja parpadeante; al perderse, la hoguera se apaga.
- [x] Las casas de los barrios: cada barrio tiene su casa de piedra y teja junto a la hoguera (en 3D y en 2D); si el barrio cae, la casa arde con llamas y humo hasta el alba.
- [x] El agua del pozo da vida: mientras el pozo siga limpio, los defensores que estén a su lado y el jugador recobran vida cada pocos segundos, con gotas y un aviso; si el pozo cae, se acaba el agua.
- [x] El Cabeza de la Balanza se hace notar: al entrar en `capitan` aparece bajo el marcador su barra de vida con su nombre, baja con los golpes y arde en rojo cuando está herido; a su lado saltan chispas rojas en 3D y, al caer, la barra se parte y se apaga.
- [x] El pozo perdido se seca a la vista: el agua del brocal se vuelve barro negro en 2D y deja de brillar en 3D, con un hilillo de humo; mientras siga limpio, el agua del brocal tiene un vaivén azulado.
- [x] Ceniza al caer el pozo: cuando el pozo se pierde, cruza la pantalla una lluvia breve de ceniza y brasas y su brocal suelta un vapor claro mientras aún está limpio.
- [x] El amanecer deja huella: al ganar, el marcador resume la noche con «Amaneció» y el número de barrios en pie; al perder, se tiñe de rojo apagado con «Cayó El Cruce».
- [x] Los gritos del Cabeza de la Balanza: al entrar en `capitan` suelta un pregón en pantalla con su nombre y se le ve blandiendo un estandarte rojo sobre los suyos en 3D y en 2D.
- [x] El último cuerno: cuando cae el pozo suena un aviso y el marcador cuenta en pequeño cuántas oleadas quedan antes del alba.

- [x] Barra del alba: bajo el marcador, una franja que se va llenando acto a acto hasta el amanecer; visible en el menú de la noche y durante la batalla.
- [x] Humo de las brechas: cuando los enemigos cruzan una brecha, sale una columna de humo oscuro en 2D y partículas en 3D.
- [x] En el marcador de la noche, una luna que va de creciente a llena acto a acto junto al nombre del acto; al amanecer se convierte en sol dorado.
- [x] Al terminar la noche, el marcador muestra una línea con la hora del alba y cuánto duró la batalla.

- [x] El trabuquete se siente: al entrar en `muro`, la pantalla tiembla de golpe, sube una nube de polvo en cada brecha y los defensores del muro gritan.
- [ ] Pendones de El Cruce: junto a cada hoguera ondea un pendón del color de su gente; si el barrio o el pozo caen, el pendón se desploma y lo tapa el humo.

1. [x] Botón «La noche de los pozos» en el menú, con `data-a="noche"`, delante de `#menu [data-a=rapida]`, y la acción `X.noche`. Copia cómo lanza su batalla `X.qgo` y añade `noche:1`, `sinD:1`, `tipo:'defensa'`, `brecha:'trabuquete'` y `hora:22.5`. Tarea completada: menú y configuración de batalla nocturna.
2. [x] En la campaña, la batalla de `nochePozos()` también es esta: detéctala envolviendo `startBattle`.
3. [x] `B.ns` se crea en el primer `battleTick`. Los tres barrios van detrás de las tres brechas (`B.wall.gaps`) y el pozo, detrás de los tuyos.
4. `pasaActo()` avanza al acto siguiente, mete su oleada con `alta`, llama a `cartel` y a las funciones apuntadas con `alActo(f)`. Se pasa de acto cuando queda poca oleada o pasa demasiado tiempo. La prueba también llama a `pasaActo()` sola, cuatro veces, hasta `amanece`.
5. Las oleadas que faltan esperan en `B.rs[1]`: así el juego no da la batalla por ganada antes de tiempo. Envuelve `refuerzo` para que las muertes no las hagan entrar.
6. Un barrio o el pozo pierden `v` cuando hay más enemigos que defensores a su lado. Al llegar a 0: `perdido`, un cartel y un golpe a la moral de los tuyos (`B.mor[0]`).
7. En `capitan` entra el jefe (`B.ns.cap`). Si cae, se pasa a `amanece` y se gana con `acabaB(true)`.
8. `cartel(título, frase)`: rótulo grande centrado, unos tres segundos, en cola. Crea el elemento y su estilo desde tu archivo.
9. Una línea pequeña debajo de `#fM` con el acto y el estado de los barrios y el pozo.
10. Al acabar: `S.hist.noche={b:barrios en pie, p:1 o 0}` en la campaña, y un resultado con barrios, pozo, derribados y bajas.

Comprueba con grep que tus nombres globales no existen ya: `cerco` y `oleada`, por ejemplo, pueden estar cogidos.

## Notas
- Base de «La noche de los pozos» hecha: botón en el menú, cinco actos con oleadas, carteles en cola, barrios y pozo que se pierden, jefe final y resultado; pasa la prueba completa.
- [x] 1. Pozo de piedra en 3D con hogueras laterales y en cada barrio: verificado con prueba completa.
- [x] Botón «La noche de los pozos» en menú y configuración `noche:1 sinD:1 tipo:'defensa' brecha:'trabuquete' hora:22.5`: completado, menú y batalla funcionan. Verificado con RESULTADO BIEN.
- Pozo de piedra en 3D (brocal de sillar, agua, postes con viga, cuerda y cubo) detrás de los tuyos, con dos hogueras a sus lados y una en cada barrio; también se dibuja en el modo 2D y da luz de noche.
- Oleadas más gordas (13, 17 y 10 más el jefe), barrios y pozo caen al doble de rápido bajo ataque y cada acto dura entre 40 y 68 s; la noche queda en tres a cinco minutos y el que no hace nada la pierde.
- El cielo amanece con los actos: de noche cerrada a horizonte cobrizo y sol bajo por el este al caer el capitán; luz, estrellas y sombras cambian en 3D y el fondo se rehace en 2D.
- Rebato: si un barrio o el pozo tienen más enemigos que defensores al lado, su hoguera crece y echa más chispas (3D) o arde más alta con más luz (2D), y su nombre parpadea en el marcador; si cae, la hoguera se apaga y la luz se va.
- Casas de los barrios: una casa de piedra, teja y chimenea junto a la hoguera de cada barrio (prop 2D y `OBR.casa` en 3D); al perderse el barrio la casa se vuelve negra y arde con llamas en 2D y con llama y humo en 3D.
- El agua del pozo da vida: cada pocos segundos, mientras el pozo siga limpio, los defensores a su lado y el jugador recobran salud con gotas azules (partículas en 3D y rocío en pantalla), un letrero «+agua» y un aviso; si el pozo cae, deja de curar.
- Barra del Cabeza de la Balanza: aparece bajo el marcador en su acto con nombre y salud, se enciende en rojo al quedar herido, echa chispas rojas en 3D y, al caer, queda rota y vacía hasta que se oculta con el resultado; verificado con la prueba completa.
- Sequía del pozo: en 2D el agua azulada del brocal va y viene y, al perderse, pasa a barro negro; en 3D el agua deja de oscilar y se vuelve oscura, con un hilillo de humo que sube del brocal; verificado con la prueba completa.
- Amanecer en el marcador: al ganar la línea muestra «Amaneció» y los barrios en pie en dorado; al perder se tiñe de rojo apagado con «Cayó El Cruce»; verificado con la prueba completa.
- Gritos del Cabeza de la Balanza: al entrar en `capitan` suelta un pregón en pantalla con su nombre y blandiendo un estandarte rojo en 3D y en 2D; verificado con la prueba completa.
- El último cuerno: al caer el pozo suena el cuerno con un aviso y el marcador muestra en pequeño las oleadas que quedan antes del alba; verificado con la prueba completa.
- Barra del alba bajo el marcador: se llena acto a acto hasta el amanecer; verificado con la prueba completa.
- Luna en el marcador de la noche: creciente a llena acto a acto y sol dorado al amanecer, verificado con RESULTADO BIEN.
- Marcador final de la noche: línea con hora del alba (6:00) y duración de la batalla en mm:ss.
- Trabuquete al entrar en `muro`: sacudida de pantalla, polvo en las tres brechas (partículas en 3D, humo en 2D), derrumbe y gritos de los defensores; verificado con RESULTADO BIEN.
