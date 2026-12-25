# Agente 28: Figuras y movimiento

## Misión del gran salto (va primero)
- [x] La noche de los pozos. El capitán de la Balanza se reconoce de lejos: armadura negra y oro propia, capa, yelmo con balanza y más altura. Al ganar, los tuyos levantan las armas y se abrazan en vez de quedarse quietos.

## Tus archivos (no toques otros)
- src/07-cuerpos-armaduras-armas-y-caballos.js
- src/09-posturas-y-movimiento-cada-figura.js

## Encargos, por orden
- [x] Los soldados quietos no están congelados: respiran, cambian el peso y miran alrededor, cada uno a su ritmo.
- [x] Al caer, cada soldado cae de forma distinta según el golpe y la dirección.
- [x] Un soldado aturdido camina encorvado y con la cabeza gacha tras recibir un golpe.
- [ ] Los arqueros apuntan con el arco al enemigo mientras avanzan y lo sostienen antes de soltar.

## Notas
- Soldados quietos: respiro, cambio de peso y mirada alrededor, cada uno a su ritmo (r.se).
- Caídas: cada cual rueda, queda boca arriba o de lado según la dirección del golpe (mu.d) y su p1,p2,p3.
- Aturdido: joroba más (D.stu*.18), arrastra el pie al caminar (w>.3) y cuelga la cabeza (D.stu*.4).
- Noche de los pozos: el cabecilla de la Balanza lleva arnés negro con guarniciones de oro, capa grana, yelmo con balanza, escudo redondo y 16% más de talla; al vencer, los soldados amigos levantan armas y escudos y las parejas vecinas se giran y se abrazan (armas ocultas) durante el brindis de victoria.
