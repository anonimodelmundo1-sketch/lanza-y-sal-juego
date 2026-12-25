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

## Notas
- Cada técnica explica al aprenderla (y en «Lo que te han enseñado») cuándo usarla y con qué tecla o botón.
- Noche de los pozos: en una brecha (B.ns) 8 s cargan un golpe que empuja 3 enemigos, con marca en suelo, aviso y sacudida.
- El tercer golpe enlazado muestra «¡TRES SEGUIDOS!» en dorado vivo, suena acero+golpe y da una sacudida breve.
- Encadenado visible: aviso y letrero sobre el jugador al encadenar (1/3 y "tercero: cambia de golpe"), aviso la primera vez; si te golpean se ve "Cadena rota". Lección muestra la técnica con aviso al empezar. Brecha avisa a mitad de carga.
- Maestría visible: sello dorado X/8 alrededor del jugador, aviso al cuarto y golpes +8 % (src/31).
- Revancha del maestro (5 técnicas): en plaza de ciudad aparece el reto; victoria en arena da el título «el Maestro» al nombre y la espada única Hoja Maestra (S.est.maesR15, u_maestra15).
