# Agente 12: Batallas con objetivo

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Salvar a los vecinos: en el acto `barrios`, ocho vecinos corren de los barrios atacados al pozo. Los enemigos los persiguen. Cuenta en `B.ns.salvados`, se ve en el marcador y sale en el resultado. Cada uno que llega sube la moral.

## Tus archivos (no toques otros)
- src/28-batallas-con-objetivo-ardides-toques.js

## Encargos, por orden
- [x] El objetivo de la batalla se anuncia grande al empezar y luego queda pequeño arriba, con su progreso.
- [x] Los veteranos con nombre gritan una frase propia al entrar en combate y al caer.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] Cuando el objetivo de la batalla está a punto de cumplirse, el marcador de arriba parpadea en dorado y suena un aviso corto.
- [x] Al morir un veterano, su nombre queda en la crónica de la batalla y aparece una cruz pequeña donde cayó.
- [x] Guía dorada del objetivo: una marca dorada flota sobre el jefe enemigo, la viajera o la salida, con su nombre o los que faltan por salir.
- [x] Crónica del objetivo: al ganar una batalla con objetivo, el resultado muestra en dorado una línea con lo que se cumplió.
- [x] Cuando se cumple el objetivo, el marcador pequeño de arriba pone '¡CUMPLIDO!' en dorado, parpadea y suena un aviso corto.
- [x] Cuando cae un jefe enemigo con nombre, aparece una cruz dorada donde cayó y su nombre queda en la crónica del resultado.
- [x] Cuando un vecino llega al pozo en el acto `barrios`, el brocal del pozo destella dorado un instante y sale un '+1' dorado sobre él; al salvar los ocho, el marcador de arriba pone '¡Pozo a salvo!' en dorado.
- [x] Cuando el objetivo está a punto de cumplirse, el marcador pequeño de arriba suena un toque corto de cuerno además de parpadear en dorado.
- [x] Al salvar a un vecino en el acto `barrios`, el brocal del pozo destella dorado, suena un tintín y sale '+1'; al salvar a los ocho, suena clamor.
- [x] Al cumplirse el objetivo de una batalla, estalla una corona de destellos dorados alrededor del marcador de arriba.
- [x] En el resultado de la noche de los pozos, una línea dorada dice cuántos vecinos llegaron al pozo y cuántos cayeron por el camino.
- [x] Cuando queda un solo vecino por salvar, el marcador de arriba pone '¡Último vecino!' en dorado, parpadea y suena un toque corto de cuerno.
- [x] Sobre el brocal del pozo del mapa 3D flota una marca dorada que parpadea y muestra cuántos vecinos faltan por salvar, y '¡a salvo!' cuando llegan los ocho.
- [x] Ocho chispas doradas en fila bajo la marca del pozo: se encienden una a una con cada vecino salvado y, al llegar los ocho, todas destellan a la vez.
- [x] Cada vecino que corre al pozo lleva sobre la cabeza una marca dorada pequeña para distinguirlo entre la pelea.

## Notas
- 12: el objetivo sale en un cartel grande 5 s al empezar y queda bajo la barra de tropas con barra de progreso, valor y segundos/vida.
- 12: veteranos gritan frase propia al entrar (VFE) y al caer (VFC); guardadas en S.vt fr/fc.
- 12: toques de cuerno: los botones 8/9/0 muestran cuenta atrás, se iluminan mientras suenan y el aviso dice qué hace cada toque, tuyo o suyo.
- 12: al morir un veterano, se registra su nombre (B.vtc) y queda una cruz pequeña en el suelo donde cayó (2D/3D).
- 12: guía dorada (guia12) sobre el jefe, la viajera o la salida en el marcador del mundo, con nombre o cuántos faltan.
- 12: al ganar un encargo o una crónica con objetivo, el resultado añade en dorado «Crónica del objetivo: ...» (croObj12): lo que se cumplió, según el tipo.
- 12: objetivo cumplido: el marcador pequeño de arriba pone '¡CUMPLIDO!' en dorado, parpadea y suena aviso corto (objCum12).
- 12: al caer un jefe enemigo con nombre queda una cruz dorada en el suelo (3D/2D) y su nombre sale en dorado en la crónica del resultado (jefCro12).
- 12: destello dorado '+1' sobre el brocal del pozo al salvar a un vecino y '¡Pozo a salvo!' en dorado en el marcador cuando llegan los ocho (fl12).
- 12: objetivo casi cumplido: además del parpadeo dorado, suena un toque corto de cuerno (objCerca).
- 12: al salvar a un vecino destella el brocal en dorado con '+1' (flashPozo12) y suena un tintín (SFX.tintin12); al llegar los ocho suena el clamor.
- 12: al marcar el objetivo como cumplido estalla una corona de 18 destellos dorados (coronaObj12) en el marcador de arriba.
- 12: en el resultado de la noche, línea dorada con los vecinos que llegaron al pozo y los que cayeron por el camino (ns.caidos12).
- 12: último vecino: al quedar uno por salvar, el marcador de arriba pone '¡Último vecino!' en dorado, parpadea y suena un toque corto de cuerno (ult12).
- 12: sobre el brocal del pozo flota una marca dorada que parpadea y anuncia 'Faltan N vecinos' o '¡a salvo!' (marcaPozo12, sobre el mapa 3D).
- 12: bajo la marca del pozo hay ocho chispas doradas que se encienden con cada vecino salvado y, al llegar los ocho, destellan todas a la vez (marcaPozo12).
- 12: cada vecino que corre al pozo lleva una pequeña marca dorada sobre la cabeza en 2D y 3D para distinguirlo entre la pelea (vecMark12).
