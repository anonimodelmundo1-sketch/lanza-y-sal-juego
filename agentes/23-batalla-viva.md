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

## Notas
- Las flechas quedan clavadas en el suelo y en escudos y cuerpos con límites por lote (sin bajar el rendimiento), sueltan un poco de polvo al clavarse y el jugador puede recoger las del suelo; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- El polvo de la batalla 3D ahora se acumula en los focos de pelea y donde levantan polvo cascos y caídas, y se queda flotando en nubes largas que crecen y se mecen; en calidad baja salen bastantes menos; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Al caer un alférez, su estandarte queda en el suelo (3D) y otro soldado del mismo bando lo recoge al acercarse: pasa a portarlo con su letrero «¡Estandarte alzado!», recupera moral y el resto ve la bandera de nuevo; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Ahora la soldadesca grita en batalla («¡Santiago!», «¡Adelante!»), se lamenta al caer y alarida al huir, con letreros de época limitados por un enfriamiento; en calidad baja salen la mitad; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Al encadenar tres derribos en ocho segundos, tres soldados cercanos (dos en calidad baja) vitorean al jugador con letreros y clamor, se les quita el miedo y sube la moral de los tuyos; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
