# Agente 24: Heridas que cuentan

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Heridos en el suelo: algunos de los tuyos caen heridos en vez de muertos y se arrastran. Si te quedas dos segundos a su lado, se levantan y van al pozo a curarse. Letrero corto y cuenta en el resultado.

## Tus archivos (no toques otros)
- src/16-realismo-heridas-por-zonas-sangre.js

## Encargos, por orden
- [x] La herida se nota en el combate según dónde sea: cojera, brazo caído, visión borrosa en los bordes. Con un letrero corto que diga qué te pasa.
- [x] Tras la batalla, contar qué heridas quedan y cómo se curan antes.

## Notas
- Acumulo herida de cabeza (her.c) y mantengo visión borrosa en bordes; HUD mH lista cojeas/brazo caído/visión borrosa.
- Noche de los pozos: her24 herido en suelo (40 % de caídas amigas no mortales), letra al caer, 2 s junto al jugador para levantarse y llevarlo al pozo; aviso y cuenta en el resultado final.
- Resultado de la noche de los pozos: her24fin muestra 'Te quedan: cojeas (N días) y brazo herido (N días)' tras la batalla.
