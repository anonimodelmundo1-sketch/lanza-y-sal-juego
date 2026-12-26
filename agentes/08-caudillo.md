# Agente 8: Vida de caudillo

## Misión del gran salto (va primero)
- [x] La noche de los pozos. El capitán (`B.ns.cap`, acto `capitan`) reta al jugador: los suyos abren un corro, él tiene tres golpes propios que se ven venir y cambia de forma de pelear a media vida. Si el jugador lo vence a solas, los demás se rinden.

## Tus archivos (no toques otros)
- src/23-vida-de-caudillo-campeones-duelos.js

## Encargos, por orden
- [x] Antes de un duelo con un campeón, enseñar su estilo y un consejo para vencerlo.
- [x] El torneo enseña el cuadro de rivales y el premio de cada ronda antes de apuntarse.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] Duelo del Cabeza: un aro en el suelo avisa del sitio y del momento en que cae cada uno de sus tres golpes, y al cambiar a torbellino sale un cartel que lo dice.
- [x] Cuando el Cabeza cae, sus hombres sueltan las armas e hincan la rodilla, y él queda tendido en medio del corro.
- [x] Antes de cada ronda del torneo, un cartel anuncia al rival que espera (con su retrato), su estilo de pelea y la paga.
- [x] En la riña del foso, cada tres tumbados el público ruge y al llegar a catorce sale un cartel de gloria.
- [x] El fanfarrón de la plaza: en las ciudades, un matón local te reta delante del público; si lo vences a solas sale un cartel de hombros y fama, y si caes te despluma.
- [x] Duelo del Cabeza: los tres golpes llevan su nombre sobre el aro y, al cambiar a torbellino, sus hombres golpean el suelo con las teas al ritmo.
- [x] Cuando el duelo del capitán empieza y se cierra el corro, cada hombre de la Balanza lanza un aviso sobre su cabeza y el Cabeza espera en el centro; si el jugador lo tumba a solas, un letrero lo nombra tendido en el centro; si el jugador lo tumba a solas, un letrero lo nombra tendido en el centro y los suyos se quedan de rodillas hasta el alba.
- [x] Si el jugador tumba al Cabeza a solas, al amanecer sale un cartel que dice que El Cruce lo lleva en hombros y los suyos depositan las armas.
- [x] El fanfarrón de la plaza: al desafiarlo se abre su ficha delante del corro con retrato, mote, bravata, estilo, consejo y la bolsa de 25 doblas; solo entonces se salta al ruedo.
- [x] El pregón del torneo: al ganar las cinco rondas, el señor te corona con laurel en pantalla, se lee un pregón con tu nombre de campeón y el premio de la armería, y el público corea tu nombre.
- [x] En el corro del capitán, el Cabeza se planta en el centro y los suyos gritan su aviso sobre la cabeza.
- [x] Al caer el Cabeza, su barra se vacía, sale un letrero rojo y los suyos dejan caer polvo al arrodillarse.
- [x] En la riña del foso, una barra de «Clamor del público» sube con cada tumbo y se enfría si te lo piensas; al pasar de sesenta la grada ruge, te tira doblas a la arena y al llegar a noventa corea tu nombre.
- [x] En el torneo, si ganas una ronda con más de la mitad de la vida, la plaza te despide con un cartel de «¡Sin un rasguño!» y el señor dobla la paga de esa ronda.


- [x] Si ganas una ronda del torneo por los pelos (con un cuarto de vida o menos), sale un cartel de «¡Por los pelos!» y la grada te tira 10 doblas.
- [x] Si pierdes una ronda del torneo pero dejas al rival más fuerte por debajo de un cuarto de vida, la grada abuchea al juez y el señor te devuelve 20 doblas por el coraje.

- [x] El reto a duelo abre una ficha del rival con su retrato, su estilo de pelea y un consejo concreto antes de desenvainar.
- Antes de apuntarse al torneo se ve cada ronda con sus rivales (por tropa y número), sus doblas y que la quinta da además la pieza de la armería.
- El Cabeza de la Balanza reta en su acto: sus hombres forman un corro quieto, él avisa con letrero de «¡La Balanza cae!», «¡Quita de en medio!» y «¡Que nadie se acerque!», y a media vida acelera y barre en torbellino; si cae, los suyos se rinden.
- La noche en vela de una aldea cumple su promesa: el cartel avisa de los cuatro mozos y, si aguantas la banda, se alistan contigo (+4 levas) y se ve en el resultado.
- En el duelo del Cabeza un aro de color se cierra en el suelo durante el aviso de cada golpe (dorado el torbellino, rojo la carga) y al cambiar a media vida sale el cartel «¡Cambio de baile!».
- Cuando el Cabeza cae, sus hombres sueltan las armas, se arrodillan y él queda tendido en el centro del corro; si el jugador lo vence a solas, los demás se rinden.
- Antes de cada ronda del torneo sale una ficha con el retrato del rival más peligroso, la lista de tropas que te esperan, su estilo y la paga de la ronda.
- En la riña del foso, cada tres tumbados el público ruge (letrero y clamor) y al llegar a catorce sale el cartel de «¡Gloria en el foso!».
- En cada ciudad, un fanfarrón con nombre propio reta delante del público: si lo vences a solas sale cartel de «¡A hombros por la plaza!» (+4 de fama) o «¡Venciste al fanfarrón!» (+2) y 25 doblas; si caes, te despluma y te deja medio molido.
- En el duelo del Cabeza, al avisar cada golpe aparece su nombre sobre el aro (`¡La Balanza cae!`/`¡Quita de en medio!`/`¡Que nadie se acerque!`) y al cambiar a torbellino sus hombres marcan tres «¡Thum!» con golpe de tierra y sacudida.
- En el corro del capitán, los hombres de la Balanza gritan su aviso al cerrarse el círculo y, al caer el Cabeza, un letrero lo nombra tendido en el centro (`src/23-vida-de-caudillo-campeones-duelos.js`).
- Si el jugador tumba al Cabeza a solas, al llegar el acto `amanece` sale el cartel «El Cruce te lleva en hombros» con la Balanza depositando las armas; además, los gritos del corro ya no fallan si la batalla acaba antes (`comprobar.sh` en BIEN).
- Desafiar al fanfarrón abre ahora su ficha con retrato, mote, bravata propia de su ciudad, estilo, consejo y la bolsa de 25 doblas; al pulsar «Salir al ruedo» empieza el duelo y «Dejarlo pasar» vuelve a la plaza (`comprobar.sh` en BIEN).
- En el corro del capitán, el Cabeza se planta en el centro y lanza «¡A solas!» mientras sus hombres gritan su aviso sobre la cabeza (`src/23-vida-de-caudillo-campeones-duelos.js`).
- Al caer el Cabeza, su barra se vacía en rojo y se desvanece, sale el letrero rojo «¡El Cabeza ha caído!» y cada uno de los suyos levanta polvo al hincar la rodilla (`comprobar.sh` en BIEN).
- En la riña del foso, una barra de «Clamor del público» sube con cada tumbo (más si enlazas) y se enfría si te lo piensas; desde sesenta la grada ruge, te arroja doblas con monedas y chispas en pantalla, y a noventa corea tu nombre (`comprobar.sh` en BIEN).
- En el torneo, ganar una ronda con más de la mitad de la vida dispara el cartel «¡Sin un rasguño!», dobla la paga de esa ronda y lo refleja en el resumen y la entrega del señor (`src/23-vida-de-caudillo-campeones-duelos.js`, `comprobar.sh` en BIEN).

## Notas
- Ficha del rival: el reto a duelo y la justa amistosa abren una ficha con retrato, estilo y consejo antes de desenvainar, con el número de hombres del rival (`comprobar.sh`: RESULTADO BIEN).
- Por los pelos: al ganar una ronda del torneo con un cuarto de vida o menos, sale el cartel «¡Por los pelos!» y la grada tira 10 doblas al jugador (comprobado con `comprobar.sh`: RESULTADO BIEN).
- Coraje en el torneo: al perder una ronda dejando al rival más fuerte por debajo de un cuarto de vida, sale el cartel «¡Abucheos al juez!», el resultado lo anota y el señor devuelve 20 doblas (comprobado con `comprobar.sh`: RESULTADO BIEN).
