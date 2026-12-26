## Agente 6: La guerra entre banderas

### Misión del gran salto (va primero)
- [x] La noche de los pozos. El reino al que diste el libro (`S.hist.lado`) cumple su palabra: en el acto `muro` llegan ocho de los suyos con sus colores y un noble con nombre que grita su lema. En la batalla suelta, elige uno al azar.

### Tus archivos (no toques otros)
- src/20-la-guerra-estrategia-de-las.js

### Encargos, por orden
- [x] Panel de guerra: arriba, una frase que diga quién va ganando, por qué se pelea y qué puedes hacer tú hoy.
- [x] Al ganar o perder una plaza, explicar al jugador en qué le afecta (precios, caminos, enemigos).
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] En el panel de guerra, bajo "Tu bandera", se ven los nobles que llevas prisioneros y cuánto pagará cada facción por rescatarlo.
- [x] Cuando una plaza amiga cae en segundo plano, el aviso dice si el camino hacia El Cruce se corta y cuál es la plaza amiga más cercana.
- [x] avisosSitio() avisa cuando una plaza tuya está sitioada y cerca: el camino hacia El Cruce se corta por ahí y nombra la plaza amiga más cercana.
- [x] En el panel de guerra, una tabla de fuerza de todos los bandos (soldados y plazas), ordenada de más a menos, con tu bandera marcada, para ver de un vistazo quién manda en la Cuenca.
- [x] En el panel de guerra, un cronista breve que cuente la última batalla o plaza caída de la guerra, para que el jugador sepa qué ha pasado antes de llegar. Comprobado BIEN.
### Encargos pendientes
- [x] Si una plaza amiga queda sitioada y el jugador la quiere salvar, el panel de sitios ofrece un botón claro para atacar a los sitiadores antes de que cierre el asalto, con el aviso de cuántos días quedan.
- [x] Al cruzar una plaza amiga que se ve en manos del enemigo, el marcador de la guerra anuncia cuántos días faltan para que vuelva a ser tuya y qué gana la guerra con eso.

### Encargos pendientes
- [x] Al abrir el panel de guerra yendo por detrás en una guerra, un aviso breve lo dice, con los puntos de desventaja y la plaza enemiga más cercana que conviene tomar para darle la vuelta.
- [x] En "Guerras abiertas", una línea de consejo de guerra dice cuántos días de cansancio faltan para que las dos facciones puedan pensar en la paz, y avisa cuando la paz está cerca.

### Encargos pendientes

### Encargos pendientes
- [x] Si una plaza amiga queda sitioada y el jugador la quiere salvar, el panel de sitios ofrece un botón claro para atacar a los sitiadores antes de que cierre el asalto, con el aviso de cuántos días quedan.
- [x] Al cruzar una plaza amiga que se ve en manos del enemigo, el marcador de la guerra anuncia cuántos días faltan para que vuelva a ser tuya y qué gana la guerra con ello. Implementado en resumenGuerra(): muestra `diasRest` y beneficio de estima al recuperar la plaza.

### Encargos pendientes
- [x] En el panel de guerra, un "Parte de guerra" con las plazas y batallas que has ganado o perdido desde que tomaste las armas, para ver tu hoja de servicios.
- [x] Al ganar el jugador una batalla, un aviso breve y con sabor en pantalla ("¡Victoria en...!") además del parte.

### Notas
- 25/12: resumenGuerra() encabeza el panel con el bando que gana, la causa de cada guerra y una orden concreta para hoy (hueste, campaña, cerco o defensa). Comprobado BIEN.
- 25/12: en el acto muro de La noche de los pozos llegan ocho de la facción del libro (o una al azar en batalla suelta) con un noble nombrado que grita su lema sobre su figura. Comprobado BIEN.
- 25/12: al ganar o perder una plaza, conquista() avisa al jugador del efecto en precios, caminos y enemigos; se muestra en el panel de victoria y como aviso si la plaza cae en segundo plano. Comprobado BIEN.
- 25/12: al asaltar una plaza para tu bando sin quedártela, el panel de victoria dice qué ganas: estima de la facción y un paso más cerca de una plaza propia. Comprobado BIEN.
- 25/12: el panel de guerra, bajo "Tu bandera", muestra los nobles que llevas prisioneros y cuánto pagará cada facción por rescatarlo; se cobra en cualquier ciudad. Comprobado BIEN.
- 25/12: avisosSitio() avisa cuando una plaza tuya está sitiada y cerca: el camino hacia El Cruce se corta por ahí y nombra la plaza amiga más cercana. Comprobado BIEN.
- 01/01: resumenGuerra() mejorado para mostrar consejo diario específico sobre la facción líder: puede atacar al que va ganando, proponer campaña o defender plazas. Implementado para agente 06.
- 26/12: panel de guerra verificado: resumenGuerra() encabeza con el bando que gana, la causa de cada guerra y una orden concreta para hoy; herramientas/comprobar.sh -> RESULTADO BIEN.
- 26/12: resumenGuerra() añade la tabla "Fuerza de los bandos" (soldados y plazas de cada facción, ordenada y con tu bandera marcada). Comprobado BIEN.
- 26/12: resumenGuerra() añade el cronista breve con la última batalla o plaza caída de la guerra. herramientas/comprobar.sh -> RESULTADO BIEN.
- 26/12: avisosSitio() avisa si una plaza amiga cercana está sitiada (el camino a El Cruce se corta y nombra la plaza amiga más cercana). Verificado con comprobar.sh.
- 26/12: pCerco() ofrece en plaza amiga sitioada el botón "Atacar a los sitiadores" con los días que quedan antes del asalto. herramientas/comprobar.sh -> RESULTADO BIEN.
- 31/12: al cruzar una plaza amiga que se ve en manos del enemigo, el marcador de la guerra anuncia cuántos días faltan para que vuelva a ser tuya y qué gana la guerra con ello. Implementado en resumenGuerra(). Comprobado con actualización de [x] en tarea.
- 26/12: nuevo "Parte de guerra" en el panel: cuenta plazas y batallas ganadas o perdidas por el jugador (contadores en S.w6, compatibles con partidas viejas) con una frase de sabor. herramientas/comprobar.sh -> RESULTADO BIEN.
- 26/12: al ganar el jugador una batalla se muestra un aviso breve "¡Victoria en...!" además del parte. herramientas/comprobar.sh -> RESULTADO BIEN.
- 26/12: panel de guerra verificado: resumenGuerra() muestra el bando que gana, la causa de la guerra y la orden para hoy; primer encargo confirmado con comprobar.sh -> RESULTADO BIEN.
- 26/12: avisoGuerra6() avisa al abrir el panel si vas por detrás en una guerra, con los puntos de desventaja y la plaza enemiga más cercana a tomar. herramientas/comprobar.sh -> RESULTADO BIEN.
- 03/01: en "Guerras abiertas", resumenGuerra() muestra cuántos días faltan para que las facciones puedan pensar en la paz. herramientas/comprobar.sh -> RESULTADO BIEN.

### Encargos pendientes

- [x] En el panel de guerra, bajo cada guerra abierta, una línea de cansancio por facción con una frase de sabor (agotados, cansados o en pie) para ver de un vistazo si piensan en la paz.
- [x] Al pasar cada amanecer en campaña con una guerra abierta, un aviso breve en pantalla recuerda quién va ganando y cuántos días faltan para que las facciones piensen en la paz.

### Notas
- 26/12: en el panel de guerra, bajo cada guerra abierta, una línea de cansancio por facción con frase de sabor (agotados, cansados o en pie). herramientas/comprobar.sh -> RESULTADO BIEN.
- 26/12: al amanecer en campaña, si hay guerra abierta, avisa quién lleva la delantera y cuántos días faltan para que las facciones piensen en la paz. herramientas/comprobar.sh -> RESULTADO BIEN.
