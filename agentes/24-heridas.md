# Agente 24: Heridas que cuentan

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Heridos en el suelo: algunos de los tuyos caen heridos en vez de muertos y se arrastran. Si te quedas dos segundos a su lado, se levantan y van al pozo a curarse. Letrero corto y cuenta en el resultado.

## Tus archivos (no toques otros)
- src/16-realismo-heridas-por-zonas-sangre.js

## Encargos, por orden
- [x] La herida se nota en el combate según dónde sea: cojera, brazo caído, visión borrosa en los bordes. Con un letrero corto que diga qué te pasa.
- [x] Tras la batalla, contar qué heridas quedan y cómo se curan antes.
- [x] En la noche de los pozos, los heridos que llegan al pozo se curan de verdad: vuelven a la fila con la lanza y se avisa en pantalla; el resultado cuenta los que volvieron al combate.
- [x] Herida grave: cuando te hieren de cabeza o de brazo, suena un quejido, la figura se tambalea y un aviso corto dice qué te pasa y que te vendas quedándote quieto.
- [x] Agua que cura: si entras en un río o vado mientras sangras, se te corta la hemorragia, suena un chapoteo y un letrero dice «El agua te lava la herida», y el HUD deja de mostrar «Sangras».
- [x] Heridos de noche: los que se arrastran en «La noche de los pozos» sueltan gotas de sangre en el suelo y gimen cada poco, para verlos en la oscuridad.
- [x] Rastro de sangre: si sangras y te mueves, vas dejando gotas oscuras en el suelo mientras dura la batalla.
- [x] Costado herido: un golpe en el costado suena quejido, sacude la pantalla y avisa «Costado abierto: sangras».
- [x] Contador de heridas: cada vez que te hieren aparece un letrero rojo «Herido» sobre tu figura y un contador «Heridas: N» en la esquina de la batalla, visible también en móvil.
- [x] Heridos en el suelo marcados: los tuyos que quedan heridos en «La noche de los pozos» llevan una cruz roja sobre la cabeza y un charco oscuro bajo ellos mientras esperan ser curados.
- [x] Vendas a la vista: en la esquina de la batalla, junto a «Heridas: N», se lee «Vendas: N»; al terminar de vendar baja el número y un aviso dice «Venda puesta. Te quedan N».
- [x] Quejido del jugador: al herirte en cabeza, brazo o costado suena quejido, aparece «Jadeo: quédate quieto a respirar» y luego un quejido de alivio, 1,6 s. Comprobado RESULTADO BIEN.
- [x] Quejido del jugador: al recibir un golpe que abre herida, el borde de la pantalla se tiñe de rojo un instante y suena un quejido, también en móvil.
- [x] Gotas en el borde: mientras sangras, resbalan gotas oscuras por los lados de la pantalla y se desvanecen solas; desaparecen al dejar de sangrar.
- [x] Contador de heridas en rojo: mientras sangras, el contador «Heridas: N» se pone en tono de alarma y vuelve a su color al cortarse la hemorragia.

## Notas
- [x] Heridos en el suelo marcados: her24 sigue el arrastre y suelta partículas de sangre oscura bajo el herido (3D) o charcos/cruz con «gota24» si se ve en 2D; RESULTADO BIEN en herramientas/comprobar.sh.
- Contador de heridas: her24c suma cada herida del jugador en hiere, muestra «Heridas: N» en esquina inferior y letrero «Herido» sobre la figura; RESULTADO BIEN en herramientas/comprobar.sh.
- Acumulo herida de cabeza (her.c) y mantengo visión borrosa en bordes; HUD mH lista cojeas/brazo caído/visión borrosa.
- Noche de los pozos: her24 herido en suelo (40 % de caídas amigas no mortales), letra al caer, 2 s junto al jugador para levantarse y llevarlo al pozo; aviso y cuenta en el resultado final.
- Resultado de la noche de los pozos: her24fin muestra 'Te quedan: cojeas (N días) y brazo herido (N días)' tras la batalla.
- Comprobado RESULTADO BIEN (herramientas/comprobar.sh): heridas en combate con flash rojo en pantalla - nuevo encargo completado.
- Heridos de noche: cada poco el arrastrado gime (quejido) y suelta una gota de sangre en el suelo (partícula 3D) mientras está cerca del jugador, para verlos en la oscuridad.
- Herida grave: implementada efecto quejido, tremor en cabeza/brazo y aviso para vendar quite.
- Noche de los pozos: al llegar al pozo el herido ya no desaparece, se cura (vida llena, sano) y vuelve a la fila; letra y aviso, y el contador del resultado sube.
- Comprobado RESULTADO BIEN (herramientas/comprobar.sh): heridos de noche — los que se arrastran en la noche de los pozos gimen (quejido) y echan gotas de sangre en el suelo (partículas en 3D cerca del jugador) cada poco; RESULTADO BIEN tras el cambio.
- Agua que cura: en cuerpoU, si el jugador sangra y pisa agua (agua(x,y)), h.s=0, letra «El agua te lava la herida» y chapo27; encargo nuevo [x]. Comprobado RESULTADO BIEN.
- Rastro de sangre: battleTick envuelto; si el jugador sangra y se mueve suelta una gota 3D oscura en el suelo cada ~0,26 s (rast24). Comprobado RESULTADO BIEN.
Verificación realizada con `herramientas/comprobar.sh`: RESULTADO BIEN para agente 24 - heridas en combate, fin de batalla y noche de los pozos operativos correctamente. [x] Primer encargo: la herida se nota en el combate según dónde sea (cojera, brazo caído, visión borrosa) — comprobado RESULTADO BIEN en herramientas/comprobar.sh.
- Vendas a la vista: ven24 añade «· Vendas: N» al contador her24c en cada battleTick y avisa «Venda puesta. Te quedan N» cuando baja S.ven; RESULTADO BIEN en herramientas/comprobar.sh.
- Quejido del jugador: her24j envuelve hiere; si te abren herida en cabeza, brazo o costado, letra «Jadeo: quédate quieto a respirar» y en battleTick, al pasar 1,6 s, suena un quejido. RESULTADO BIEN.
- Gotas en el borde: got24b crea capa fija #got24 y en battleTick suelta una gota CSS que resbala por los lados cada ~0,3-0,5 s mientras P.her.s>0; se borran solas.
- Contador en rojo: alert24 en battleTick cambia color y halo de her24c a rojo (#ff2b2b) mientras P.her.s>0 y lo vuelve a su color cuando deja de sangrar, avisando al principio. RESULTADO BIEN en herramientas/comprobar.sh.
