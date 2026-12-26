# Agente 27: Sonido de guerra

## Misión del gran salto (va primero)
- [x] La noche de los pozos. El sonido de la noche: campana de alarma al empezar, tambores que se acercan antes de cada oleada, música más tensa en cada acto y silencio con pájaros al amanecer. Usa `alActo`.

## Tus archivos (no toques otros)
- src/02-utilidades-sonido-y-datos-del.js

## Encargos, por orden
- [x] La música sube cuando chocan las líneas y baja al ganar o perder, sin cortes bruscos.
- [x] Sonidos distintos para golpe en escudo, en malla y en carne, y para flecha que pasa cerca.
- [x] Un toque de cuerno corto cuando empieza una carga de caballería cercana.
- [x] Un chapoteo suave cuando una flecha cae al agua.
- [x] Trueno lejano que retumba al cambiar de acto en la noche.
- [x] Pasos de marcha sincronizados cuando la línea avanza.
- [x] Al ganar una batalla suenan campanas y un cuerno largo; al perder, un tambor lento y grave. Se oye al acabar cada batalla.
- [x] Cuando la moral de los tuyos baja por primera vez de la mitad en una batalla, suena una campana de alarma grave. Se nota en el marcador de moral.
- [x] Cuando uno de los tres barrios de El Cruce cae (v a 0), un golpe de martillo y un trueno corto; se ve el edificio hundirse y se oye el crujido.
- [x] Cuando el pozo de El Cruce se abre, un corno de agua y un eco profundo; se ve la superficie agitarse y se oye el gargajo.
- [x] Cuando el capitán de la campana cae en El Cruce, suena un tañido roto y un lamento metálico; se lee «La campana enmudece».
- [x] Cuando un barrio baja de la mitad de su vida por primera vez, suena un crujido de vigas y se lee «[nombre] cede».

- [x] Cuando el jugador recibe un golpe, suena una campana rota y la pantalla tiembla un instante; se ve el borde rojo del impacto.
- [x] Cuando se dispara una flecha aliada, se oye un silbido ascendente corto; se ve la flecha salir del arco.
- [x] Cuando un soldado aliado cae en combate, suena un lamento corto y se ve una chispa roja. Se nota en el campo de batalla.
- [x] Cuando una tropa enemiga huye del campo, suena un grito perdido y se ve polvo al alejarse. Se nota en el marcador de moral.
- [x] Cuando el capitán de la campana baja de la mitad de vida en El Cruce, suena un tañido agrietado y se lee «El capitán vacila».
- [ ] Cuando se gana El Cruce al amanecer, suena un repique de campana alegre y coro suave; se oye sobre el silencio del alba.
...
- Capitán tambalea: tañido agrietado y aviso al bajar de la mitad en El Cruce, envolviendo `battleTick` (capm27) en src/02. RESULTADO BIEN.
- Huida enemiga: grito perdido y polvo al huir envolviendo `huye` en src/02. RESULTADO BIEN.
- Misión hecha: campana, tambores, tensión por acto y pájaros al amanecer en src/02.
- Música: sube al chocar las líneas y baja al ganar o perder, sin cortes, envolviendo `music` y modulando la energía con el estado de la batalla en src/02.
- Golpes: snd distingue escudo/malla/carne envolviendo `dmgTo` y silba una flecha que pasa cerca del jugador en src/02.
- Trueno: suena trueno27 al cambiar de acto (muro, barrios, capitan) en src/02.
- Alarma moral: campanaGrave27 al cruzar por primera vez los 50 de moral en src/02. RESULTADO BIEN.
- Barrio: al pasar un barrio a 0 suena el golpe de martillo y trueno de `barro27` envolviendo `battleTick` en src/02. RESULTADO BIEN.
- Pozo: al bajar la vida del pozo por primera vez (<100) suena corno de agua con eco (`aguaPozo27`), salen ondas en pantalla (`agitaPozo27`) y aviso de gargajo; envuelto en `battleTick` (pozo27) en src/02. RESULTADO BIEN.
## Notas
- Golpe recibido: campana rota (tone) al recibir daño, envolviendo `dmgTo` en src/02. RESULTADO BIEN.
- Flecha aliada: silbido ascendente `flechaAliada27` y chispas al salir, envolviendo `tirar` en src/02. RESULTADO BIEN.
- Caida aliada: lamento corto y chispa roja al morir un soldado aliado, envolviendo `die` en src/02. RESULTADO BIEN.
- Capitán tambalea: tañido agrietado y aviso «El capitán vacila» al bajar de la mitad en El Cruce, hook `battleTick.capm27` en src/02. RESULTADO BIEN.
