# Agente 3: Pasear por las ciudades

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Paseando por El Cruce con `S.hist.c` en 5 o 6, los vecinos levantan barricadas y te piden ayuda. Eliges qué barrio reforzar, se guarda en `S.hist.prep` (0, 1 o 2) y esa noche ese barrio empieza con `v` 150 y una barricada anunciada con `cartel`.

## Tus archivos (no toques otros)
- src/15-pasear-por-ciudades-y-aldeas.js

## Encargos, por orden
- [x] Los vecinos dicen frases distintas de día, de noche y si hay guerra cerca. Al menos 12 frases nuevas.
- [x] Que los puestos y puertas con los que se puede hablar o comprar se vean con un farol o cartel desde lejos.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] Los vecinos que pasean por la ciudad saludan al cruzarse: sale un bocadillo «¡Buenos!» sobre su cabeza.
- [x] Al anochecer, cada farol proyecta un halo cálido en el suelo que parpadea con la llama.
- [x] Cuando un vecino saluda, se detiene un instante y alza la mano.
- [x] Al entrar por la puerta de la ciudad suena una campana y se ve el estandarte ondear.
- [x] Al acercarte a la fuente se oye un chapoteo de agua y saltan gotitas azules sobre ella.
- [x] Al pasar junto a un mercader del mercado, levanta la mano y pregona su mercancía en un bocadillo.

- [x] Al anochecer, luciérnagas parpadean sobre el césped de la ciudad y la aldea.
- [x] Al pasar junto a la fuente, el agua muestra ondas concéntricas y refleja el cielo.
- [x] Al acercarte a la herrería saltan chispas naranjas del yunque.
- [x] Al pasar junto a la taberna se oye un murmullo de voces y risas.

- [x] Al anochecer, las ventanas de las casas de la ciudad se encienden una a una con luz amarilla cálida y se reflejan en el pavimento.
- [x] Al pasar junto al carro del mercado de noche, el mercero agita un paño blanco que brilla bajo los faroles.

- [x] Al acercarte a los caballos del apeadero, resoplan y sacuden la cabeza, soltando una nube de vaho.
- [x] Al pasar junto al pozo de la aldea, se oye el chirrido de la cuerda y el cubo sube y baja.
- [x] Al cruzar la plaza de la ciudad, las palomas levantan el vuelo con aleteo cuando pasas cerca.
- [ ] Al acercarte al pregonero de la plaza, suelta un pregón distinto según la hora y los vecinos levantan la vista.
- [ ] Al pasar junto a un perro en la aldea, ladra y te sigue unos pasos antes de volver a su sitio.

## Notas
- 03-ciudades: luciérnagas nocturnas sobre el césped (InstancedMesh) en ciudades y aldeas. Comprobado BIEN.
- 03-ciudades: `chisme()` ahora elige entre 6 frases de día, 6 de noche y 5 de guerra cercana (por dueño en guerra); 17 frases nuevas. Comprobado BIEN.
- 03-ciudades: faroles junto a cada puesto del mercado y a la puerta de la ciudad, visibles desde lejos. Comprobado BIEN.
- 03-ciudades: vecino que saluda se detiene un instante (v=0). Comprobado BIEN.
- 03-ciudades: al entrar a ciudad suena `campana27()` y los estandartes de la puerta se despliegan (animación de escala). Comprobado BIEN.
- 03-ciudades: al pasar junto a un mercader del mercado levanta la mano y pregona su mercancía en bocadillo. Comprobado BIEN.
- 03-ciudades: al pasar junto a la taberna suena `taberna03()` (murmullo de voces y risas), con cooldown por distancia. Comprobado BIEN.
- 03-ciudades: al anochecer las ventanas de las casas de la ciudad se encienden con luz amarilla cálida (PointLight por casa, max 16). Comprobado BIEN.
- 03-ciudades: de noche, el carro del mercado muestra un paño blanco que se agita y brilla bajo los faroles. Comprobado BIEN.
- 03-ciudades: al pasar junto al pozo de la aldea se oye `pozo03` (chirrido de cuerda) y el cubo sube y baja con la cuerda. Comprobado BIEN.
- 03-ciudades: caballos del apeadero resoplan más audibles, sacuden la cabeza y sueltan vaho visible (*brrf*); partículas más grandes. Comprobado BIEN.
- 03-ciudades: al cruzar la plaza de la ciudad, palomas posadas levantan el vuelo con aleteo y sonido al pasar cerca. Comprobado BIEN.
