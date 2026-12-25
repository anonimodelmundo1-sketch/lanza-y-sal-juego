# Agente 23: Una batalla con vida

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Fuego: los enemigos llevan antorchas que se ven venir desde lejos en la oscuridad, y un barrio perdido arde con llamas, humo y pavesas hasta el final. Con calidad baja (`OPT.cal`), la mitad.

## Tus archivos (no toques otros)
- src/12-la-batalla-en-pantalla-une.js

## Encargos, por orden
- [x] El polvo se acumula donde se pelea y se queda flotando; con calidad baja (`OPT.cal`), menos cantidad.
- [x] Las flechas quedan clavadas en el suelo y en los escudos durante toda la batalla, con un límite para no bajar el rendimiento.
- [ ] Los estandartes caen con su portador y otro soldado puede recogerlo, con un letrero.

## Notas
- Las flechas quedan clavadas en el suelo y en escudos y cuerpos con límites por lote (sin bajar el rendimiento), sueltan un poco de polvo al clavarse y el jugador puede recoger las del suelo; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- El polvo de la batalla 3D ahora se acumula en los focos de pelea y donde levantan polvo cascos y caídas, y se queda flotando en nubes largas que crecen y se mecen; en calidad baja salen bastantes menos; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- El fuego de la noche: antorchas en enemigos y barrios perdidos ardiendo con llamas, humo y pavesas; mitad en calidad baja; comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
