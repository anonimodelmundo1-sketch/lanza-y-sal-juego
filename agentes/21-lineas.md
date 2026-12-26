# Agente 21: Líneas de batalla

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Los atacantes piensan: en cada oleada buscan la brecha con menos defensores, gritan a cuál van («¡Por las Huertas!») y cargan juntos en cuña cinco segundos después. Si cierras esa brecha, cambian a otra.

## Tus archivos (no toques otros)
- src/03-enemigos-con-oficio-propio-tropas.js
- src/27-dificil-de-verdad-capitanes-con.js

## Encargos, por orden
- [x] La fila enemiga rota se rehace: tras unos instantes sin golpes, los supervivientes se juntan de nuevo en muro (se ve el hueco cerrarse) y un grito lo anuncia. Si la vuelven a romper, otra vez.
- [x] Relevo de la segunda fila: cuando el Cabeza ve caer a los de delante, los de atrás pasan al frente entre los huecos con el pendón y se anuncia el relevo.
- [x] Las tropas mantienen la fila de forma visible: el muro de escudos avanza junto, los de detrás empujan y se ve el hueco cuando se rompe. Atacar por un flanco abre la fila enemiga.
- [x] El capitán enemigo cambia de plan a mitad de batalla según cómo vaya, y se nota: refuerza el ala que cede, retrocede ordenado o lanza la reserva, con un grito que lo anuncie.
- [x] La IA intenta rodearte si tiene más gente, y se defiende si tú la rodeas.
- [x] El muro de picas: cuando la infantería enemiga con pica forma en muro, la caballería que carga de frente se clava y rebota con «¡Picas!»; por el flanco, el muro se abre.
- [x] Los heridos de la fila: si un infante enemigo baja de un tercio de vida, su vecino se le pone delante con el escudo y le cubre hasta que respira.
- [x] Cuando cae un jefe enemigo, sobre su cuerpo aparece «¡Sin jefe!» y los de alrededor se quedan titubeando un instante; se anuncia «¡El jefe ha caído!»
- [x] Cuando cae uno de los tuyos, su nombre queda sobre el cuerpo con «Caído» y se anuncia su baja
- [x] La noche de los pozos: si una brecha pasa cinco segundos sin enemigos dentro, el defensor más cercano grita «¡Aguantamos!», se le ve recuperar el aliento y se avisa «¡La brecha del Horno aguanta!» (cada doce segundos como mucho).
- [x] En la noche de los pozos, si cae el portaestandarte de una oleada, los atacantes titubean y otro recoge el pendón con «¡La Balanza no se rinde!»
- [x] En la noche de los pozos, cuando cae un barrio, los defensores cercanos se repliegan a la brecha más sana con «¡Al [nombre]!», se ve el retroceso y se anuncia el repliegue.
- [x] En la noche de los pozos, al empezar el acto del capitán, los defensores de la brecha más débil gritan «¡Aquí viene!» y se aprietan hacia ese lado (se ve el movimiento y un aviso).
- [x] La cuña de la Balanza: en la noche de los pozos, la infantería de cada oleada se junta en cuña con el portaestandarte en el pico, grita «¡En cuña!», aguanta cinco segundos y carga junta hasta la boca de la brecha; al contacto se abre para pelear.
- [x] El último anillo del pozo: en la noche de los pozos, si los enemigos llegan al cerco del pozo, los defensores cercanos corren a rodear el brocal hombro con hombro y lo gritan; si aguantan sin enemigos cerca, se oye «¡El pozo es nuestro!».
- [x] Cubrir a los flecheros: cuando tu caballería llega a menos de 340 px de los arqueros enemigos, hasta cinco infantes enemigos cercanos corren a ponerse delante de ellos en muro con el escudo, con «¡Cubrid a los flecheros!», «¡Cerrad!» y el aviso «¡Cubren a los flecheros con los escudos!».
- [ ] El cuadro final: cuando a un capitán enemigo le quedan cinco hombres o menos, los suyos forman un cuadro apretado a su alrededor con «¡Cuadro!» y aguantan hasta el final.

## Notas
Envuelve flanco y die en 27: un impacto de flanco o una baja en la infantería enemiga abre la fila (formación pasa a dispersa) con aviso.
Noche de los pozos: cada oleada grita a cuál va y carga la brecha más débil; si cae, elige otra.
Capitán cambia de plan según la batalla: refuerza el ala que cede, retirada ordenada o reserva con grito de aviso.
Rodeo: con ventaja numérica abre pinza y avisa; si le entran por los dos flancos cierra filas en muro y avisa.
Fila rehecha: tras 4 s sin bajas ni flancos, los infantes enemigos vuelven a muro con aviso «¡Se rehace la fila enemiga!» y letra «¡Cerrad filas!»; cada nuevo golpe reinicia la espera.
Relevo: tras una rotura reciente (<2.8 s), la mitad trasera de la infantería enemiga se adelanta por los huecos, el portaestandarte/jefe toma el frente y se anuncia «¡Relevo! La segunda fila pasa al frente» / «¡Al frente!» (enfriamiento 12 s).
Muro de picas: con la infantería enemiga en muro y pica en ristre, la caballería que entra de frente rebota con «¡Picas!», daño leve, aturde y «¡Se clavan en el muro de picas!» (aviso cada 4 s); por el flanco se abre como antes.
Heridos: si un infante enemigo baja de un tercio de vida, su vecino con escudo se le pone delante, lo cubre con el escudo (redirige el golpe a él) durante 6 s con aviso «¡Un vecino cubre al herido con el escudo!», «¡Te cubro!», «¡Cubierto!» y «¡Respiro!» al terminar.
Jefe caído: al morir un jefe enemigo, sobre su cuerpo aparece «¡Sin jefe!», los de alrededor titubean un instante y se anuncia «¡El jefe ha caído!»
Caído propio: al morir un soldado de bando 0, se muestra «Caído» sobre el cuerpo y se avisa con `aviso`.
Brecha que aguanta: si una brecha de la noche pasa 5 s sin enemigos dentro (230 px) y con defensores, el más cercano grita «¡Aguantamos!», recupera un poco de vida y se avisa «¡La brecha del Horno aguanta!» (enfriamiento 12 s por brecha).
Portaestandarte: cada oleada de la noche saca uno (pennón en 3D y 2D); si cae, los de su oleada titubean 0,85 s y otro recoge el pendón con «¡La Balanza no se rinde!» (y si vuelve a caer, se repite).
Repliegue al caer barrio (noche): al perderse un barrio, los defensores cercanos (260 px) retroceden hacia la brecha más sana con «¡Al [nombre]!», se mueven visiblemente y se avisa «¡Repliegue a la brecha del ...!».
«¡Aquí viene!» (noche, acto del capitán): los defensores junto a la brecha más débil (v más baja) se aprietan hacia su lado durante 3 s, con letra «¡Aquí viene!» y aviso.
Cuña de la Balanza (noche): al salir cada oleada, su infantería se coloca en V (punta el portaestandarte, letra «¡En cuña!» y escudos al frente), espera 5 s y avanza en formación a 94 px/s hasta la boca de la brecha con letra «¡A la brecha!» y cuerno; al tocar enemigos o llegar, se abre y carga. En 2D y 3D.
Anillo del pozo (noche): si hay enemigos a 230 px del pozo, hasta 10 defensores cercanos corren a rodear el brocal (radio 54, repartidos en círculo), con letras «¡Al pozo!» / «¡Cerrad el anillo!» y aviso «¡Cierran el anillo del pozo!»; si pasan 5 s sin enemigos cerca, «¡El pozo es nuestro!» (enfriamiento 24 s).
Cubrir a los flecheros: si tu caballería se acerca a 340 px de arqueros enemigos, hasta 5 infantes enemigos cercanos corren a formarse en muro delante de ellos 4,5 s con «¡Cubrid a los flecheros!» / «¡Cerrad!», escudos al frente y aviso «¡Cubren a los flecheros con los escudos!» (enfriamiento 16 s).
