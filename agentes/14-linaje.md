# Agente 14: Casa y linaje

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Edelmira, la pocera, está de pie junto al pozo toda la noche: figura propia, una frase distinta en cada acto, y los tuyos que pelean a su lado aguantan más. Si se pierde el pozo, se va con los vecinos.

## Tus archivos (no toques otros)
- src/30-casa-y-linaje-casa-fuerte.js

## Encargos, por orden
- [x] La casa fuerte enseña cuál es la siguiente mejora más útil y por qué.
- [x] Cada hijo tiene un rasgo que se nota al crecer, contado en una frase.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] El panel de la casa muestra la fuerza de su defensa, lo que aporta la cerca y si aguantará a los que vienen.
- [x] Cuando los tuyos rechazan un ataque estando tú fuera, sale una pantalla con lo que pasó.
- [x] Mejora priorización de obras considerando coste: `mejora7()` ahora usa razón costo-beneficio para recomendar mejoras más prácticas.
- [x] Edelmira tiene acompañamiento visual en el mapa: al iniciar la noche de los pozos, su figura aparece junto al pozo con una luz tenue que indica su presencia, y los aliados que combaten junto a ella reciben un pequeño bono de aguante.
- [x] Al empezar la noche de los pozos, un cartel grande presenta a Edelmira junto al brocal con la frase de ese acto.
- [x] Cuando el pozo cae y Edelmira se va con los vecinos, un cartel cuenta qué barrios siguen en pie y cuántas oleadas faltan para el alba.
- [x] En el panel de la casa, cada hijo dice cuántos días faltan para su próximo rasgo (a los 6 y a los 14 años).
- [x] Al amanecer en la noche de los pozos, un aviso cuenta cuántos de los tuyos aguantaron junto a Edelmira.
- [x] En el panel de la casa, botón para poner mesa por 60 doblas: sube el ánimo +5, da fama +2 y se cuenta en aviso y crónica; se puede repetir cada 12 días.
- [ ] Cuando un hijo cumple seis años y eliges su crianza, un cartel grande cuenta en pantalla qué oficio ha tomado y qué le añade.

## Notas
- Panel de casa: marca la obra más útil según defensa, capacidad y estado, con su motivo y coste.
- Cada hijo en el panel de casa lleva su rasgo y una frase de qué significa, cambiando al cumplir años (recién nacido, seis, catorce).
- Mejoré la descripción del muro: ahora indica "+4 moral por nivel en batalla" para que el jugador entienda su beneficio concreto.
- Mejoré las descripciones de las obras: patio, fragua, cuadra y granero ahora explican su beneficio de forma más clara y útil para la toma de decisiones del jugador.
- Pozo de El Cruce: Edelmira, la pocera, es una figura propia junto al brocal con una frase distinta en cada acto, da más aguante a los tuyos que pelean a su lado y se va con los vecinos si el pozo cae.
- Defensa de la casa: el panel muestra la fuerza de los que guardan la puerta (con la cerca contada), la de los atacantes que vienen y si aguantarán o peligran.
- Ataje fuera de casa: si no estás y los tuyos rechazan el ataque, sale una pantalla contando qué pasó, cuántos vinieron y cuántos quedan guardando la casa.
- Mejora prioritización de obras: `mejora7()` ahora usa razón costo-beneficio (coin/coste) para recomendar la mejora más práctica cuando los valores base son similares.
- Edelmira tiene acompañamiento visual en el mapa: al iniciar la noche de los pozos, su figura aparece junto al pozo con una luz tenue que indica su presencia, y los aliados que combaten junto a ella reciben un pequeño bono de aguante.
- Al empezar la noche de los pozos, un cartel grande presenta a Edelmira junto al brocal con su frase de ese acto.
- Si el pozo cae, la salida de Edelmira ahora lleva un cartel con cuántos barrios quedan en pie y cuántas oleadas faltan hasta el alba (más un aviso de las oleadas que faltan).
- Cada hijo del panel de casa muestra «a los 6 en N días» o «a los 14 en N días» según lo que le falte para su próximo rasgo.
- Al amanecer en la noche de los pozos, un aviso cuenta cuántos de los tuyos aguantaron junto a Edelmira junto al brocal hasta el alba.
- Poner mesa en la casa: por 60 doblas sube el ánimo +5 y la fama +2, con aviso en pantalla y crónica; cada 12 días como mucho.
