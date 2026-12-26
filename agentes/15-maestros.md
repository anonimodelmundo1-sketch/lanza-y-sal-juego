# Agente 15: Maestros de armas

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Guardar una brecha: si aguantas ocho segundos dentro de una brecha, cargas un golpe de brecha que empuja a tres enemigos hacia atrás. Aviso claro, marca en el suelo y sacudida al soltarlo.

## Tus archivos (no toques otros)
- src/31-maestros-de-armas-golpes-enlazados.js

## Encargos, por orden
- [x] Al aprender una técnica, explicar en qué momento del combate se usa y con qué tecla o botón.
- [x] Los golpes enlazados se notan: el tercero tiene letrero y sonido propios.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] Maestría visible: cada técnica aprendida dibuja un sello dorado alrededor del jugador en batalla y cuenta X/8; al llegar a cuatro, aviso «Maestro consumado» y los golpes cargados pegan un 8 % más.
- [x] Desafío del maestro: tras cinco técnicas, el maestro te reta a una revancha en arena; si ganas, tu nombre lleva el título «el Maestro» y recibes un arma única.
- [x] Parada perfecta visible: si una parada en el último instante te abre hueco, salta un letrero claro («¡Parada maestra!» o «¡Guardia de la torre!» con la técnica), suena campana y recuperas un poco de resuello.
- [x] El sello de maestría muestra el nombre de la última técnica aprendida junto al contador X/8, para que se sepa cuál se acaba de ganar.
- [x] Maestría plena: al aprender la octava técnica, el sello se cierra del todo, suena un acorde y aparece el aviso «Maestría plena».
- [x] Maestría plena visible en batalla: al tener las 8 técnicas el sello se cierra en círculo completo, brilla y late con un halo dorado.
- [x] Al aprender una técnica nueva, el sello lanza un destello dorado y muestra «+Técnica» un instante en batalla.

## Nuevos encargos (qué se verá en pantalla)
- [x] Al enlazar tres golpes seguidos, el sello de maestría gira de golpe y suelta un destello dorado expansivo con el letrero «¡Maestría en cadena!» (src/31).
- [x] Al tener las ocho técnicas, el halo dorado del sello pulsa al ritmo de la respiración del jugador y el contador muestra «8/8 · Plena» en batalla (src/31).
- [x] Parada maestra chispea: al lograr una parada en el último instante, tres chispas doradas giran y se abren alrededor del sello (src/31).
- [x] Al soltar el golpe de brecha, una onda dorada sale del sello y aparece el letrero «¡Rompebrecha!» junto al jugador (src/31).
- [x] Al ganar una batalla con las ocho técnicas, el sello suelta un breve brillo de oro y el letrero «Plena maestría» sobre el jugador (src/31).
- [x] Al detenerse dentro de una brecha con el golpe ya listo, el anillo del sello palpita en rojo dorado para avisar de que puede soltarse (src/31).

## Nuevos encargos 2 (qué se verá en pantalla)
- [x] Al recibir un golpe en batalla, el sello se agrieta y parpadea en rojo un instante alrededor del jugador (src/31).
- [ ] Al recuperar resuello por una parada maestra, el sello lanza un destello verde y muestra «+Resuello» un instante (src/31).

## Notas
- Cada técnica explica al aprenderla (y en «Lo que te han enseñado») cuándo usarla y con qué tecla o botón.
- Noche de los pozos: en una brecha (B.ns) 8 s cargan un golpe que empuja 3 enemigos, con marca en suelo, aviso y sacudida.
- El tercer golpe enlazado muestra «¡TRES SEGUIDOS!» en dorado vivo, suena acero+golpe y da una sacudida breve.
- Encadenado visible: aviso y letrero sobre el jugador al encadenar (1/3 y "tercero: cambia de golpe"), aviso la primera vez; si te golpean se ve "Cadena rota". Lección muestra la técnica con aviso al empezar. Brecha avisa a mitad de carga.
- Maestría visible: sello dorado X/8 alrededor del jugador, aviso al cuarto y golpes +8 % (src/31).
- Revancha del maestro (5 técnicas): en plaza de ciudad aparece el reto; victoria en arena da el título «el Maestro» al nombre y la espada única Hoja Maestra (S.est.maesR15, u_maestra15).
- Sello de maestría: junto a X/8 se muestra la última técnica aprendida (S.ultTec15, src/31).
- Destello al aprender: tecFlash15 dibuja anillo dorado expansivo y «+Técnica» ~1.3 s en la siguiente batalla (src/31).
- Maestría en cadena: al enlazar el tercer golpe, chainSeal15 dibuja anillo dorado expansivo y «¡Maestría en cadena!» ~0.9 s (src/31).
- Sello gira: ángulo selloRot15 avanza lento y x6 al enlazar, en el arco del sello (src/31).
- Maestría plena visible en batalla: con 8/8 el sello dibuja halo dorado pulsante y arco más grueso/brillante; al aprender la octava suena campana+sube+acero y el aviso dice «El sello se cierra.» (src/31).
- Plena respira: con 8/8 el halo pulsa al ritmo de la respiración del jugador (Math.sin(t*1.3+u.se)) y el contador muestra «8/8 · Plena» (src/31).
- Parada chispea: al abrir hueco por parada en el último instante (parrySpark15) saltan 3 chispas doradas orbitando el sello ~0.7 s (src/31).
- Plena victoria: al ganar con 8/8, plenaSeal15 dibuja anillo dorado expansivo con 6 chispas y el letrero «Plena maestría» ~1.2 s; se dispara una vez por batalla (B._plenaSeal15Done, src/31).
- Sello agrietado: al recibir un golpe (dmgTo, hp baja) sealCrack15 dibuja 3 grietas rojas ~0.6 s alrededor del sello (src/31).
