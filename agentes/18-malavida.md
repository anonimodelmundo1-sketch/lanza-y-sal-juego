# Agente 18: La mala vida

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Saqueadores: en el acto `barrios`, tres ladrones van a por los barrios, salen con sacos a la espalda y huyen más lentos. Si los alcanzas recuperas el botín y se dice de quién era.

## Tus archivos (no toques otros)
- src/36-la-mala-vida-robar-asaltar.js

## Encargos, por orden
- [x] Antes de robar o asaltar, enseñar el riesgo y lo que se puede ganar, en palabras.
- [x] Al subir de rango como bandolero, un letrero y una ventaja que se note.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] Al matar a un saqueador con el saco, recuperas las doblas y se anuncia el barrio del saco (y se avisa si se pierde en la noche).
- [x] Cuando los tres sacos terminan recuperados o perdidos, un cartel lo resume: «La noche se lleva lo suyo».
- [x] En la taberna de los bajos fondos, si la ronda está sobre aviso, aparece «Sobornar al alguacil»: por 45 doblas se olvida y los porcentajes de éxito suben a la vista.
- [x] En la noche de los pozos, cuando un saqueador coge un saco su barrio pierde brío a la vista, y si lo recuperas vuelve a subir con aviso.
- [x] En la plaza de las ciudades, un cerrajero vende por 120 doblas ganzúas y capa: sube un 15 % el éxito de los trabajos de los bajos fondos, se ve en los porcentajes y se pierde si te meten en la cárcel.
- [x] En los bajos fondos, cuando el género robado pasa de 150 doblas, el perista avisa del riesgo y ofrece comprarlo todo de golpe por ocho de cada diez.
- [x] En el diario, cuando tu precio por tu cabeza pasa de 150 doblas, sale «Manchar el pregón»: por 60 doblas un copista te cambia la cara y el precio queda a la mitad, con aviso.
- [x] En el diario, cada rehén dice cuántos días quedan para la respuesta y, el último día, sale en rojo con un aviso.
- [x] Al ganar la noche de los pozos, el marcador reparte qué se ha recuperado y qué se ha perdido, y avisa si el mapa se deja a mitad de los tres sacos.

## Notas
- Al acabar los tres sacos (recuperados o perdidos) aparece el cartel «La noche se lleva lo suyo» con el número de sacos recuperados y perdidos.
- En el acto `barrios`, tres saqueadores entran con sacos a la espalda; si el jugador los alcanza antes de que se vayan, recupera el botín y se indica de qué barrio era cada saco.

- [x] Al ganar la noche de los pozos, el marcador reparte qué se ha recuperado y qué se ha perdido, y avisa si el mapa se deja a mitad de los tres sacos.

## Notas
- Los trabajos de los bajos fondos y los asaltos de camino ahora avisan en palabras de lo que se gana y del riesgo (multa, guardias y comparación de fuerzas).
- En la noche de los pozos entran tres saqueadores por las brechas hacia los barrios; cojen el saco y huyen lentos, y si los derribas antes de que salgan, recuperas el botín y se dice de qué barrio es. Cuando un saqueador coge un saco, el barrio pierde brío visualmente; si lo recuperas, el brío vuelve a subir con aviso.
- Al alcanzar el rango de Bandolero (temor >= 45) se muestra un aviso y se concede una bonificación de 50 doblas.
- En el acto `barrios`, el riesgo de los trabajos ahora incluye indicador de noche: "De noche el riesgo baja para cortar bolsas, sube para otros trabajos".
- Al derribar a un saqueador con el saco se recuperan sus doblas con aviso del barrio; si huye del campo, el saco se pierde.
- En la taberna, con la ronda sobre aviso sale «Sobornar al alguacil» (45 doblas): al pagar baja el celo y los porcentajes de éxito suben al momento.
- En la plaza de las ciudades, el cerrajero vende ganzúas y capa (120 doblas): sube un 15 % el éxito de los bajos fondos, se ve en el porcentaje y se pierde al caer en la celda.
- En la noche de los pozos, cuando un saqueador coge un saco su barrio pierde brío a la vista: en la barra del marcador el nombre pone «!» y pasa a rojo, y al derribarlo antes de que se vaya recupera el saco y vuelve a brío.
- En el diario, con precio por tu cabeza de 150 doblas o más, sale «Manchar el pregón»: el copista cobra 60 doblas y reparte el precio por tu cabeza a la mitad, con aviso.
- En el diario, cada rehén dice cuántos días quedan para la respuesta y, el último día, sale en rojo con un aviso.
- En los bajos fondos, al llegar a 25 de temor aparece el trabajo «El golpe de la campana», con 420 a 780 doblas, multa de 320 y 14 guardias a la puerta, explicado en palabras.
- En la guarida del diario se lee cuántas doblas faltan para el siguiente nivel y, al ampliarla, sale un aviso de que crece.
- En el diario, con temor 50 o más, sale «La copla que te cantan» según tu rango (ratero, salteador, bandolero, capitán o rey del camino) y avisa de que cada delito da 1 punto más de temor.
- En la plaza de las ciudades, si te buscan, el pregonero lee tu condena: tu apodo y el reino que más paga por tu cabeza.

## Encargos nuevos
- [x] En los bajos fondos, con temor 25 o más, sale «El golpe de la campana»: mucho botín y mucha multa, con porcentaje, riesgo y ganancia en palabras.
- [x] En la guarida del diario, se ve cuánto falta para el siguiente nivel y, al ampliarla, sale un aviso.
- [x] En el diario, con temor 50 o más, aparece «La copla que te cantan»: unos versos de tu rango; con la copla en boca de todos, cada delito suma un punto más de temor.
- [x] En la plaza de una ciudad, si te buscan, el pregonero lee tu condena: un aviso con tu apodo y el reino que más paga por ti.
