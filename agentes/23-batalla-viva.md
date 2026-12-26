# Agente 23: Una batalla con vida

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Fuego: los enemigos llevan antorchas que se ven venir desde lejos en la oscuridad, y un barrio perdido arde con llamas, humo y pavesas hasta el final. Con calidad baja (`OPT.cal`), la mitad.

## Tus archivos (no toques otros)
- src/12-la-batalla-en-pantalla-une.js

## Encargos, por orden
- [x] El polvo se acumula donde se pelea y se queda flotando; con calidad baja (`OPT.cal`), menos cantidad.
- [x] Las flechas quedan clavadas en el suelo y en los escudos durante toda la batalla, con un límite para no bajar el rendimiento.
- [x] Los estandartes caen con su portador y otro soldado puede recogerlo, con un letrero.
- [x] Los soldados lanzan gritos de guerra, lamentos al caer y alaridos al huir, con letreros cortos y sin saturar (menos en calidad baja).
- [x] Cuando el jugador derriba a varios enemigos seguidos, sus tropas lo vitorean y sube la moral.
- [x] Cuando cae el caudillo enemigo, su tropa pierde el ánimo, se acobarda y hasta huye, mientras los tuyos lo celebran a gritos.
- [x] Al acabar la batalla en victoria, los soldados alzan las armas y saltan vitoreando entre polvo y clamor.
- [x] Cuando un barrio se pierde, su hoguera se apaga y queda humo negro y ceniza que se eleva y se ve desde lejos hasta el final; en calidad baja, menos ceniza.
- [x] Al empezar cada acto suena el cuerno y los tuyos alzan las armas un instante con el letrero del acto.
- [x] La noche de los pozos: cuando el pozo baja de la mitad, suena la campana de alarma, se encienden teas alrededor del brocal y los defensores cercanos alzan las armas con letreros «¡Por el pozo!» y «¡Al brocal!» (en calidad baja, menos letras y menos teas).
- [x] La noche de los pozos: tras la primera caída de la noche, un par de cuervos negros sobrevuelan el campo graznando hasta el amanecer.
- [x] La noche de los pozos: al llegar el amanecer asoma un resplandor dorado por el horizonte, canta un gallo lejano y los tuyos se yerguen con letreros «¡Amanece!» y «¡Gloria al pozo!» (en calidad baja, menos letras y resplandor más tenue).
- [x] Los heridos que siguen en pie se apoyan en el arma y sueltan quejidos cortos con letreros («¡Ay de mí!», «¡No puedo más!»), menos en calidad baja.
- [x] La noche de los pozos: al caer el Cabeza de la Balanza, los cuervos huyen graznando hacia el cielo, salta una polvareda en el campo y los tuyos cercanos alzan las armas con letreros «¡Cayó el tirano!» o «¡Huye la Balanza!» (en calidad baja, menos letras y menos polvo).
- [x] La noche de los pozos: cuando se pierde un barrio, suena un tañido grave y suben chispas anaranjadas sobre sus casas mientras los defensores cercanos sueltan «¡Arde el barrio!» o «¡Aguantad!» (en calidad baja, menos chispas y menos letras).
- [x] La noche de los pozos: al abrirse las brechas del muro (acto «barrios»), retumba la piedra, saltan cascotes y polvo en las tres brechas y los defensores cercanos al muro se cubren con letreros «¡Se abre la brecha!», «¡Al muro!» o «¡Cubríos!» (en calidad baja, menos polvo y menos letras).
- [x] La noche de los pozos: las antorchas enemigas chisporrotean chispas y humo mientras avanzan y, al caer su portador, la antorcha queda ardiendo en el suelo unos instantes antes de apagarse con un penacho de humo (en calidad baja, menos chispas).

## Notas
- [x] Las flechas quedan clavadas en el suelo y en escudos y cuerpos con límites por lote (sin bajar el rendimiento), sueltan un poco de polvo al clavarse y el jugador puede recoger las del suelo; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] El polvo de la batalla 3D ahora se acumula en los focos de pelea y donde levantan polvo cascos y caídas, y se queda flotando en nubes largas que crecen y se mecen; en calidad baja salen bastantes menos; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Al caer un alférez, su estandarte queda en el suelo (3D) y otro soldado del mismo bando lo recoge al acercarse: pasa a portarlo con su letrero «¡Estandarte alzado!», recupera moral y el resto ve la bandera de nuevo; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Ahora la soldadesca grita en batalla («¡Santiago!», «¡Adelante!»), se lamenta al caer y alarida al huir, con letreros de época limitados por un enfriamiento; en calidad baja salen la mitad; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Al encadenar tres derribos en ocho segundos, tres soldados cercanos (dos en calidad baja) vitorean al jugador con letreros y clamor, se les quita el miedo y sube la moral de los tuyos; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Al caer un caudillo (jefe o héroe), una vez por batalla su bando pierde 18 de moral, los enemigos cercanos se acobardan y algunos huyen si la moral está baja, y hasta tres de los tuyos (dos en calidad baja) sueltan letreros de victoria con aviso, cuerno y clamor; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Al acabar en victoria, los soldados amigos alzan las armas, saltan entre polvo y clamor y sueltan letreros de victoria; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Cuando un barrio se pierde, su hoguera se apaga y queda humo negro y ceniza que se eleva y se ve desde lejos hasta el final, con aviso; en calidad baja sale menos ceniza; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Al empezar cada acto de «La noche de los pozos» suena el cuerno y todos los tuyos alzan las armas un instante (pose de victoria) con el letrero del acto sobre unos cuantos; en calidad baja salen menos letreros; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Cuando el pozo de «La noche de los pozos» baja de la mitad, suena una campana de alarma, se encienden teas en todo el brocal (llamas y humo continuos) y hasta cuatro defensores cercanos (dos en calidad baja) alzan las armas con letreros «¡Por el pozo!» o «¡Al brocal!»; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] En «La noche de los pozos», tras la primera caída y hasta el amanecer, un par de cuervos negros (siluetas SVG con alas que baten) sobrevuelan el campo en la parte alta de la pantalla graznando cada pocos segundos (menos en calidad baja); aviso «Grajos negros sobre el campo: mal presagio»; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Al llegar el acto del amanecer de «La noche de los pozos» sube un resplandor dorado por el horizonte (más tenue en calidad baja), un gallo lejano canta con tres notas, suena el aviso «Rompe el alba sobre El Cruce» y hasta cinco de los tuyos (dos en calidad baja) sueltan letreros «¡Amanece!» o «¡Gloria al pozo!»; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Los soldados heridos que siguen en pie y quietos inclinan el cuerpo y apoyan el arma clavada en el suelo (lanza o pica en vertical, espada o hacha con la punta abajo) y de vez en cuando sueltan letreros de queja («¡Ay de mí!», «¡No puedo más!», «¡Me desangro!»); en calidad baja salen con menos frecuencia; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Al caer el Cabeza de la Balanza en «La noche de los pozos», los cuervos huyen graznando hacia arriba (huida animada y ocultación), salta polvareda sobre su caída y hasta cuatro defensores cercanos (dos en calidad baja) alzan las armas con letreros «¡Cayó el tirano!» o «¡Huye la Balanza!»; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Cuando se pierde un barrio en «La noche de los pozos», suena un tañido grave, suben chispas anaranjadas sobre sus casas y hasta dos defensores cercanos (uno en calidad baja) sueltan «¡Arde el barrio!» o «¡Aguantad!» con aviso; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Al entrar el acto «barrios», retumba la piedra, salta una polvareda de cascotes en las tres brechas del muro con aviso «¡Se abren las brechas!» y hasta cuatro defensores cercanos (dos en calidad baja) sueltan letreros «¡Se abre la brecha!», «¡Al muro!» o «¡Cubríos!»; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Las antorchas de los enemigos vivos sueltan chispas y humo al avanzar (menos en calidad baja) y, al caer su portador, dejan una antorcha ardiendo en el suelo unos segundos que se apaga con un penacho de humo (tope de 20 antorchas para no cargar el rendimiento); comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).