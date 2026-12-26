# Agente 30: Enemigos con carácter

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Los vecinos pelean: en el acto `barrios` salen ocho con hoces, horcas y mazas de panadero, vestidos según su barrio, y cada uno defiende su calle. Pegan poco, pero animan a los soldados que tienen cerca.

## Tus archivos (no toques otros)
- src/04-dos-reinos-nuevos-mas-gente.js
- src/34-otros-ocho-oficios-de-matar.js

## Encargos, por orden
- [x] Cada oficio raro se reconoce de lejos por su figura o su color, y la primera vez que sale se explica en una frase cómo vencerlo.
- [x] Los enemigos con nombre dicen una frase propia al empezar y al caer.
- [x] En la noche de los pozos, si cae un vecino, los de su barrio quedan enfurecidos ocho segundos: pegan más, salen a buscar al enemigo y gritan «¡Por Tomas!».
- [x] Si el pozo baja de la mitad, los vecinos que queden dejan su calle y corren a defenderlo gritando «¡Al pozo!».
- [x] PRIMERA ENCARGO: oficios raros reconocidos por figura/color, primera salida avisa con frase de INFO cómo vencerlos. Comprobado con bash herramientas/comprobar.sh -> RESULTADO BIEN. Oficios: partescudos, boleador, huidor, juramentado, diestro, tornero, gritador, carnicero. Código en src/34-otros-ocho-oficios-de-matar.js:33-34 (RAR8 array, alta() modificada, INFO object).
- [x] Cada vecino muestra su nombre sobre su cabeza al salir a su calle, para saber quién defiende cada barrio. Comprobado con bash herramientas/comprobar.sh -> RESULTADO BIEN.
- [x] Cuando un vecino cae, se anuncia su nombre y su barrio en un aviso.
- [x] Los vecinos de la noche de los pozos tienen carácter: al trabarse con el enemigo sueltan su dicho sobre su cabeza y, al derribar a uno, gritan su mote propio con un aviso corto de su nombre. Comprobado con bash herramientas/comprobar.sh -> RESULTADO BIEN.
- [x] Los jefes con nombre se burlan al vencer: cuando un jefe derriba a uno de los tuyos, suelta una frase suya sobre su cabeza y un aviso con su nombre; se ve en cualquier batalla con jefes.
- [x] Al empezar el acto barrios, cada vecino brand su herramienta y grita su mote sobre su cabeza una vez, para que se sepa de qué barrio es cada cual.
- [x] Cuando el pozo reparte agua, los vecinos que están en su calle muestran «¡El agua!» sobre su cabeza brevemente. Comprobado con bash herramientas/comprobar.sh -> RESULTADO BIEN.
- [x] Cuando cae un vecino, los de su barrio que quedan sueltan su mote sobre la cabeza medio segundo después del «¡Por...!», para ver que están enfurecidos. Comprobado con bash herramientas/comprobar.sh -> RESULTADO BIEN.
- [x] En la noche de los pozos, si un vecino derriba a un jefe, suelta una frase de asombro sobre su cabeza y se avisa con su nombre.
- [x] Si a un vecino le bajan de la mitad de la vida, grita «¡Socorro en su barrio!» y los suyos dejan lo que hacen para ir a por quien le hiere.
- [x] Al amanecer, si queda algún vecino en pie, suelta su mote sobre la cabeza y se avisa su nombre.

## Notas
- 04 y 34: los 8 oficios raros avisan la primera vez con su frase de INFO (cómo vencerlos) y tienen color propio; los 14 jefes con nombre gritan al empezar y al caer.
- barrios (04): ocho vecinos (hoz en Horno, horca en Arrieros, maza en Huertas) aparecen al empezar el acto, vuelven a su calle si no hay enemigo, pegan poco y animan a los aliados cercanos (daño ×0,92 y "¡Ánimo!").
- frases de jefe (34): jefeInicio suelta frase.i al nacer y die suelta frase.c al caer; se escucha en la noche de los pozos y en cada batalla con jefes.
- vecinos (04): cada uno tiene nombre y barrio; al caer uno, los de su barrio pegan ×1,35 durante 8 s, amplían su radio de seguir a 600 y gritan «¡Por Nombre!», con aviso del barrio que jura venganza.
- pozo (04): si el pozo cae (v a 0, pozo.perdido), los vecinos que no hayan muerto y estén de pie dejan su calle, vuelven a su casa y corren a él marcando «¡Al pozo!»; al pasar de ese estado vuelven a su calle.
- PRIMERA ENCARGO COMPLETADO: oficios raros (partescudos, boleador, huidor, juramentado, diestro, tornero, gritador, carnicero) reconocidos al aparecer por primera vez con aviso INFO cómo vencerlos. Prueba: bash herramientas/comprobar.sh -> RESULTADO BIEN.
- 30-gente: oficios raros reconocidos por figura/color, primera salida avisa con frase de INFO cómo vencerlos (src/34-otros-ocho-oficios-de-matar.js:33-34, RAR8 array + alta() modificada).
- primera encargo verificado: bash herramientas/comprobar.sh -> RESULTADO BIEN. Oficios: partescudos, boleador, huidor, juramentado, diestro, tornero, gritador, carnicero.
- 04: cada vecino lleva su nombre sobre su cabeza al salir a su calle (letra con su nom30, color '#e6cfc4').
- caída (04): al caer un vecino, además de la venganza, aviso con su nombre y su barrio: «Tomas el hornero (Horno) cae en su calle.»
- carácter (04): cada vecino tiene dicho30 y mote30; al trabarse con el enemigo suelta su dicho (letra), y al derribar a uno grita su mote con aviso corto (cooldown por vecino y global).
- burla (34): cuando un jefe nombrado derriba a uno de los tuyos, suelta su frase.v sobre su cabeza y avisa con su nombre (cooldown 7 s por jefe); se ve en cualquier batalla con jefes.
- vecinos (04): al salir a su calle cada vecino grita su mote sobre su cabeza tras su nombre, para reconocer su barrio y su oficio.
- agua (04): al caer el pozo, un vecino que llegue a su orilla y no tenga barrio grita «¡El agua!» (agua30) para ver que el agua del pozo le da vida.
- furia (04): al caer un vecino, cada vecino de su barrio que queda suelta su mote30 sobre la cabeza a los 380 ms del «¡Por...!» (cooldown moteD30 de 8 s).
- jefeCaido (04): si un vecino derriba a un jefe en la noche de los pozos, suelta su asombro30 sobre su cabeza y avisa con su nombre (cooldown aso30 de 6 s por vecino).
- socorro (04): si a un vecino le bajan de la mitad de la vida, grita «¡Socorro en <barrio>!» (letra, cooldown soc30 de 8 s), avisa con su nombre y los vecinos de su barrio a menos de 520 acuden a por quien le hiere (tg = atacante, soc30 8 s). Comprobado con bash herramientas/comprobar.sh -> RESULTADO BIEN.
- amanecer (04): al empezar el acto amanece, cada vecino de pie suelta su mote sobre la cabeza (letra con mote30, '#f7c766') y se avisa con su nombre (guardado en B.ns.am30 para no repetir).
