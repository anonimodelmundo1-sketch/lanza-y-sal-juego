# Agente 17: Cortes y pesquisas

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Un traidor: en el acto `muro` alguien abre el portillo y cuatro cuchillos salen junto al pozo. Antes hay dos pistas en pantalla para quien esté atento. Si los paras, se descubre quién era.

## Tus archivos (no toques otros)
- src/33-cortes-pesquisas-costumbres-de-la.js
- src/35-el-destierro-un-camino-distinto.js

## Encargos, por orden
- [x] En las pesquisas, un resumen de las pistas encontradas y de quién miente, sin dar la solución.
- [x] En El Destierro, al morir, enseñar hasta dónde llegaste y qué ganas para la próxima vez.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] En El Destierro, en cada jornada mostrar el avance (jornada X de 21, mejor marca y pena) y, al caer, las reliquias que llevabas.
- [x] En las pesquisas, al abrir el Diario añadir una línea que resuma qué rasgos del asesino quedan confirmados por las pistas apuntadas que no mienten (sin nombrar sospechosos).

- [x] En El Destierro, al elegir el camino, muestra de antemano la fuerza de lo que te espera en cada salida, aunque no lleves el espejo.
- [x] En las pesquisas, al apuntar una pista, que el Diario avise si la ciudad ya tiene las cuatro y si la investigación se puede cerrar hoy.
- [x] En las pesquisas, mostrar en el Diario y en la ciudad cuántos días quedan antes de que se acabe el plazo, para que el jugador note si le corre prisa.
- [x] En El Destierro, al elegir el camino, la fuerza de cada salida se ve con una palabra clara (leve, recio, duro, mortal) junto a los números.
- [x] En El Destierro, al entrar en una casa vacía, mostrar en pantalla la vida que recuperarías al dormir antes de elegir.
- [x] En las pesquisas, cuando ya están las cuatro pistas apuntadas, el Diario avisa de que se puede acusar hoy.
- [x] En El Destierro, al caer, mostrar el legado total acumulado además del ganado en esa partida.
- [x] En El Destierro, al elegir el camino, se ve cuántos enemigos te esperan en cada salida de pelea, no solo su fuerza.
- [x] En El Destierro, cuando la vida baja de la mitad, el camino avisa de que vas herido y que una casa vacía te curaría.
- [x] En El Destierro, al caer, decir en qué etapa y jornada se perdió y cuántas jornadas quedan para las 21, para que se vea la distancia que falta.
- [x] En las pesquisas, el Diario mostrará el orden en que se han apuntado las pistas, de la primera a la última, para que se vea la investigación avanzar.
- [x] En El Destierro, al terminar, si has llegado más lejos que nunca se verá en pantalla "nueva mejor marca"; si no, se verá cuál era tu mejor marca anterior.
- [x] En las pesquisas, en el Diario cada pista que falta avisará también si está en la ciudad donde te encuentras ahora.
- [x] En las pesquisas, al acusar, el Diario muestra también los días que quedan de plazo antes de soltar a los sospechosos.
- [x] En las pesquisas, al apuntar una pista, el aviso incluye el rasgo que se ha confirmado con ella.

## Notas
- Pesquisas: al acusar, se muestra también los días de plazo que quedan antes de soltar a los sospechosos.
- Pesquisas: al apuntar una pista, el aviso y la ficha de pesquisa muestran el rasgo que señala esa pista.
- Pesquisas: el Diario y la lista de sospechosos muestran un resumen con las pistas apuntadas, las que faltan y si alguna de las encontradas es mentira (sin nombrar al culpable).
- Noche de los pozos: en `antorchas` salen dos pistas (llave del mozo y olor a brea en el portillo); en `muro` se abre el portillo y salen 4 cuchillos; si los matas a todos se revela que el traidor era Nuño, mozo del pozo.
- El Destierro: al morir se muestran la jornada llegada (1 a 21), las completadas, batallas, derribos y el legado ganado, con las mejoras ya alcanzables; LEG.m es la jornada máxima alcanzada.
- Acusación de pesquisas: cada sospechoso muestra ahora cuántos de sus rasgos cuadran con las pistas apuntadas, para no tener que recordarlo de memoria (una pista puede ser mentira, así que no revela al culpable).
- Pesquisas: el Diario muestra los rasgos confirmados por las pistas veraces apuntadas.
- Pesquisas: al apuntar la cuarta pista se avisa de que la ciudad ya tiene las cuatro y la investigación se puede cerrar hoy.
- Pesquisas: el Diario y la ciudad muestran los días que quedan antes de que se acabe el plazo de la pesquisa.
- Pesquisas: cuando hay cuatro pistas apuntadas, el resumen del Diario avisa de que se puede acusar hoy.
- El Destierro: al caer se muestra el legado ganado en esta partida y el legado total acumulado, guardado para siempre.
- El Destierro: en el camino, si la vida baja de la mitad, se avisa de que vas herido y de que una casa vacía te curaría.
- El Destierro: al caer se dice la etapa, la jornada y las jornadas que faltan para las 21 (deFin, con ACT8 y DE.n).
- Pesquisas: el Diario numera las pistas apuntadas de la primera a la última y deja al final las que faltan; el orden se guarda en el caso y las partidas antiguas sin él se leen en el orden de las pistas.
- Pesquisas: en el Diario, cada pista que falta avisa si está en la ciudad donde te encuentras.
- El Destierro: al terminar se muestra si la jornada alcanzada es nueva mejor marca o se recuerda la mejor marca anterior.
