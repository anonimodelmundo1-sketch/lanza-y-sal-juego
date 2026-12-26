# Agente 10: El enemigo que vuelve

## Misión del gran salto (va primero)
- [x] La noche de los pozos. El capitán tiene pasado: si hay una némesis en la partida, es él quien viene, con su cara y su frase. Si no la hay y el capitán huye o cae, puede volver más tarde como némesis y recordar esta noche.

## Tus archivos (no toques otros)
- src/25-nemesis-guardia-propia-golpes-maestros.js

## Encargos, por orden
- [x] Que el jefe de la primera partida que derrotes pueda huir y volver como némesis, con una frase de amenaza al irse.
- [x] Cuando vuelve, recuerda cómo acabó la última pelea y lleva una marca de ella.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] Cuando una némesis escapa en batalla, suena su amenaza (aviso y log) y en el Diario queda su marca con los días que faltan para que vuelva.
- [x] Cuando una némesis vuelve a por ti, su figura lleva su nombre y su motivo de rencor sobre la cabeza durante toda la batalla.
- [x] Cuando una némesis está en batalla, un halo rojo parpadea bajo sus pies (2D y 3D).
- [x] Cuando una némesis cae derrotada, su nombre se tacha en rojo sobre el suelo hasta el final de la batalla.
- [x] En La noche de los pozos, si una némesis manda la Balanza, su nombre aparece en rojo en el marcador de arriba y cambia a "ha caído" o "huye" según su suerte.
- [x] Al derrotar a una némesis en cualquier batalla, el aviso final muestra su última frase de rencor en pantalla.
- [x] Si una némesis creada en la noche de los pozos vuelve a aparecer, su rótulo de batalla recuerda "De la noche de los pozos".
- [x] En el Diario, una némesis nacida en la noche de los pozos lleva tras su nombre la marca "De la noche de los pozos" en rojo.
- [x] Si una némesis de la noche de los pozos escapa en batalla, el aviso de amenaza incluye "De la noche de los pozos".
- [x] En batalla, una némesis nacida en la noche de los pozos lleva halo de brasa naranja (no rojo) y un rótulo pequeño "Te vio en los pozos" sobre su nombre.
- [x] Si la némesis de los pozos te derriba en batalla, el aviso de derrota dice que la noche quedó saldada.
- [x] En el Diario, una némesis que ya está de camino o te busca muestra su nombre en rojo parpadeante.
- [x] Cuando una némesis cae en batalla, su frase de rencor queda escrita en rojo sobre el suelo hasta el final.
- [x] En batalla, cuando a una némesis le queda un cuarto de vida, se crece: el halo arde más rojo, avisa de que se enfurece y pega más fuerte hasta caer.
- [x] En el Diario, los días que faltan para que vuelva una némesis se ven como una barra roja que se llena.
- [x] En el Diario, cuando una némesis ya debería haber vuelto, se ve «A la vista» con la barra roja llena.
- [x] Al volver una némesis en batalla, el aviso de entrada recuerda cuántas veces te ha vencido.
- [x] En batalla, sobre una némesis viva se lee su nombre y, si ya te ha vencido antes, sus muescas de victoria (I, II, III...).
- [x] Cuando una némesis con nombre te mata, el aviso de derrota muestra también su nombre en el rótulo de sangre.
- [x] Cuando una némesis entra en batalla, su nombre brilla en rojo sobre el centro de la pantalla con su motivo de rencor debajo, como un aviso de presentación.
- [x] Cuando una némesis te da un golpe que te deja tirado, su nombre parpadea en rojo arriba a un lado hasta que te levantas o acaba la batalla.
- [x] Cuando una némesis te hiere (sin tirarte) o derriba a uno de los tuyos, su nombre aparece en rojo arriba a la derecha un instante para que sepas quién ha sido.

## Notas
- Nemesis de entrada: aviso en pantalla con nombre, muescas de victoria y motivo de rencor al aparecer en batalla (src/25-nemesis-guardia-propia-golpes-maestros.js, battleTick).
- El primer jefe de cartel derrotado escapa malherido con una amenaza, no suelta botín y vuelve después como némesis con su nombre.
- En "La noche de los pozos", si hay némesis viva manda la Balanza con su nombre y frase; si no la hay y el Cabeza huye o cae, nace como némesis "noche10" que recuerda El Cruce.
- Al escapar una némesis lanza un aviso con su frase de rencor y el Diario muestra su marca y los días que faltan para que vuelva.
- Al volver una némesis, su figura muestra el motivo de rencor sobre la cabeza durante toda la batalla (2D y 3D).
- Al caer una némesis, su nombre se tacha en rojo sobre el suelo (2D y 3D) hasta el final de la batalla.
- En la noche de los pozos, el marcador superior muestra en rojo el nombre de la némesis que manda la Balanza y su estado (te busca / huye / ha caído).
- Al escapar una némesis de la noche de los pozos, el aviso de amenaza añade "De la noche de los pozos" (en batalla normal y en la noche).
- Las némesis nacidas en la noche de los pozos llevan halo de brasa naranja y el rótulo "Te vio en los pozos" en 2D y 3D; si te derriban, avisan de que la noche quedó saldada.
- Si una némesis de los pozos te derrota en batalla, el panel de derrota muestra su frase "La noche de los pozos quedó saldada" además del aviso y el registro.
- Al caer una némesis, su nmMot (frase de rencor) se dibuja en rojo tachado sobre el suelo en 2D y 3D hasta el final de la batalla.
- Cuando a una némesis le queda un cuarto de vida en batalla, se enfurece: halo rojo más grueso, letra y aviso "se crece", +35 % de daño y una línea en el registro.
- En el Diario, la espera de una némesis muestra una barra roja que se va llenando según se acerca el día de su vuelta (y se guarda el total al crearla o al huir).
- Al reaparecer una némesis en batalla, el aviso de entrada añade cuántas veces te ha vencido (si ya lo hizo).
- En batalla, sobre una némesis viva se ve su nombre y, si ya te ha vencido antes, sus muescas (I, II...) sobre el rótulo de rencor.
- En el Diario, cuando una némesis ya debería haber vuelto, muestra «A la vista» y la barra roja llena.
- Al caer derrotado ante una némesis con nombre, el panel de Derrota muestra su nombre en rojo (rótulo de sangre) y un aviso.
- Si una némesis te tira al suelo con una carga, su nombre parpadea en rojo arriba a la derecha con "te ha tirado al suelo" hasta que te levantas o acaba la batalla (2D y 3D). Si te hiere o derriba a uno de los tuyos, se ve un instante "te ha herido" / "ha derribado a uno de los tuyos".
