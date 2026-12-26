# Agente 20: Caminos y gente

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Cada oleada tiene carácter: con `alActo`, suma en `antorchas`, `muro` y `barrios` dos o tres oficios raros de tu archivo, distintos cada noche, y presenta al más peligroso con su nombre y cómo se le gana.

## Tus archivos (no toques otros)
- src/39-mucha-mas-gente-mala-veintisiete.js
- src/41-despensa-de-campana-y-caminos.js
- src/42-la-cuenca-en-llamas-varias.js

## Encargos, por orden
- [x] Cada partida del mapa enseña qué busca antes de pelear: comida, venganza, peaje.
- [x] Al pasar junto a una aldea quemada, los vecinos cuentan quién fue y dan un motivo para perseguirlo.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.

- [x] Cuervos de la Cuenca: al amanecer, si una hueste sin rey ronda a menos de 420 pasos, un cuervo deja su aviso en pantalla con el nombre de la hueste, lo que busca y a qué distancia está. Una vez por día y por hueste.
- [x] Pregón del mercado: al entrar en una ciudad amiga, el pregonero canta qué hueste sin rey anda más cerca y cuántas doblas dan por acabar con ella.
- [x] Cuando cae el más peligroso de la noche de los pozos, su nombre y cómo se le gana aparecen en el cartel grande del centro de la pantalla.
- [x] En el mapa, al pasar junto a una hueste sin rey, un aviso muestra cuántas doblas pagan por su cabeza y el motivo que busca.
- [x] Al pasar junto a una hueste sin rey en el mapa, un aviso sobre ella muestra su nombre, el motivo que busca y cuántas doblas pagan por su cabeza.
- [x] Cuando cae el más peligroso de la noche de los pozos, el cartel grande del centro dice su nombre y cómo se le gana, y una cruz roja marca el lugar donde cayó.

## Notas
- Las partidas h14 y h15 llevan su motivo en el nombre del mapa («· busca …») y el diálogo previo lo enseña en negrita con «Busca: …». `comprobar.sh` en BIEN. Aldea quemada: al pasar junto, los vecinos informan quién fue y el motivo para perseguirlo.
- Noche de los pozos: entran 2-3 oficios raros distintos cada noche en antorchas, muro y barrios (renegado, gigante, sangrehermana, freire, martillador, hachero, caballero ladrón, guardia del conde), y el más peligroso se presenta con cartel (nombre y cómo se le gana). `comprobar.sh` en BIEN.
- Mejora nota: el más peligroso lleva etiqueta roja «¡Peligro!» sobre su figura en combate y, al caer, cartel grande en el centro con su nombre y cómo se le gana, y una cruz roja marca el lugar donde cayó. `comprobar.sh` en BIEN.
- Cuervos: cada amanecer, si una hueste sin rey anda a menos de 420 pasos, sale un aviso con su nombre, lo que busca, la distancia («tiro de ballesta», «media jornada») y cuántas doblas pagan por su cabeza. una vez al día por hueste. `comprobar.sh` en BIEN.
- Pregón del mercado: al entrar en una ciudad amiga, el pregonero avisa cuál es la hueste sin rey más cerca, a qué distancia anda («tiro de ballesta», «menos de una legua», «media jornada») y cuántas doblas pagan por acabar con ella. `comprobar.sh` en BIEN.
- Caída del más peligroso de la noche: cartel grande en el centro de la pantalla con su nombre y cómo se le gana. `comprobar.sh` en BIEN.
- Mapa: al pasar junto a una hueste sin rey (a menos de 700 pasos, una vez al día), un aviso muestra su nombre, el motivo que busca y las doblas que pagan por su cabeza. `comprobar.sh` en BIEN.
