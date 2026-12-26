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

## Notas
- Misión hecha: campana, tambores, tensión por acto y pájaros al amanecer en src/02.
- Música: sube al chocar las líneas y baja al ganar o perder, sin cortes, envolviendo `music` y modulando la energía con el estado de la batalla en src/02.
- Golpes: snd distingue escudo/malla/carne envolviendo `dmgTo` y silba una flecha que pasa cerca del jugador en src/02.
- Trueno: suena trueno27 al cambiar de acto (muro, barrios, capitan) en src/02.
- Marcha: battleTick detecta infantería avanzando y dispara pasos sincronizados; orden da toque de tambor en src/02.
