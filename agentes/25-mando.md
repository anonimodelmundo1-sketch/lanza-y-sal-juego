# Agente 25: Mandar tropas

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Órdenes por barrio: cuatro botones pequeños (Horno, Arrieros, Huertas, Pozo) que mandan allí al escuadrón más cercano, con su tecla y una marca en el suelo. El que está atacado parpadea. Que funcione también con el dedo.

## Tus archivos (no toques otros)
- src/17-el-mando-escuadrones-vista-aerea.js

## Encargos, por orden
- [x] Al dar una orden, que se vea en el terreno: una flecha o marca en el sitio al que van, del color de tu bando, que se borre sola.
- [x] Los soldados responden a la orden con una voz o gesto, y si no pueden cumplirla lo dicen («¡Nos rodean!»).
- [x] Barra de aguante en cada botón de barrio: baja sola cuando lo atacan, pasa de verde a ámbar y a rojo, y con menos de 30 late en rojo para avisar de que está a punto de caer.
- [x] Al mandar un escuadrón a un barrio, una línea de puntos dorada lo une con el barrio hasta que llega, y el botón de ese barrio se marca mientras va en camino.
- [x] Al ordenar un barrio, cartel breve que dice adónde va el escuadrón («¡Al Horno, escuadrón!»), solo la primera vez que se elige ese destino.
- [x] Cuando un barrio cae, su botón se tacha como perdido y aparece un aviso («El Horno ha caído»).
- [x] Al llegar un escuadrón a su barrio, se planta un pendón de tu bando que ondea unos segundos sobre él en el terreno, y el botón de ese barrio luce un escudito dorado mientras haya gente de guardia allí.
- [x] Con Mayús y F1..F4 (o manteniendo pulsado un botón) marchan dos escuadrones al mismo barrio: sale una segunda línea de puntos dorada y el botón marca «×2».

- [x] Cuando un escuadrón marcha a un barrio, su botón muestra cuántos soldados van en camino («12») y ese número desaparece al llegar.
- [x] Si el escuadrón que marcha pierde a más de la mitad por el camino, el botón de ese barrio se pone ámbar y avisa «¡Escuadrón en apuros!».

- [x] Los botones de barrio muestran cuántos enemigos hay cerca (número rojo) y tiemblan cuando superan a los defensores.
- [x] Cuando un barrio está en guardia, el botón muestra el nombre del escuadrón de guardia bajo el título.

- [x] Si un barrio está atacado y nadie va ni lo guarda, sale humo rojo del barrio en el terreno y su botón muestra «¡Socorro!»; al mandar un escuadrón se apaga.
- [x] Al ordenar dos veces el mismo barrio, el escuadrón que ya iba acelera el paso y su línea de puntos se vuelve naranja.
- [x] Pasar el puntero o tocar un botón de barrio enciende en el terreno un aro dorado con el nombre del barrio.
- [x] El botón del barrio más castigado lleva un contorno rojo intermitente para señalar dónde apretar primero.

- [x] Sobre cada barrio atacado ondea en el terreno una barra de aguante con su nombre y su porcentaje, que se vacía y cambia de color conforme cae.
- [x] Cuando un barrio cae, en sus ruinas se alza una columna de humo negro y brasas que dura toda la batalla.
- [x] Toque de reunión: un botón «Reunión (R)» en el panel hace volver a todos los escuadrones libres junto al señor, con líneas de puntos doradas y un gran aro dorado pulsante que se abre en el terreno; al llegar cada escuadrón suelta un pequeño aro.
- [ ] Si al tocar «Reunión» con el señor herido (o sin señor), los escuadrones forman un corro alrededor del pendón con las picas hacia fuera y suena un redoble.

## Notas
- Cartel al ordenar barrio: '¡Al X, escuadrón!' (cartel, solo al elegir destino nuevo); botón tachado y aviso 'X ha caído' cuando el barrio se pierde.
- Flecha de orden en el terreno (color del bando, aro que se abre y se borra sola) al mandar, trazar frente o atacar.
- Voz al mandar en mandaE: respuesta según orden (¡A ellos!, ¡Avanzamos!, ¡Firme!, ¡Voy!, ¡Al ataque!) o «¡Nos rodean!» si hay más enemigos cerca que amigos.
- Botones de barrio con barra de aguante (verde/ámbar/rojo) que late en rojo cuando el barrio baja de 30.
- Botón tachado (clase .per) y aviso 'X ha caído' al caer barrio, ya en n25pinta.
- Pendón del bando que ondea 2,6 s al llegar el escuadrón (n25ll, n25dibuja) y escudito dorado en el botón (.gu) mientras hay un escuadrón de guardia en el barrio.
- Doble escuadrón con Mayús+F1..F4 o pulsación larga (450 ms): n25manda(i,dob) elige dos escuadrones, n25cam lleva dos líneas y el botón luce «×2» (.x2).
- Contador dorado en el botón (.g25): suma enPie de los escuadrones en camino a ese barrio y se oculta al llegar o caer.
- Contador rojo en el botón (.e25): enemigos cercanos al barrio; el botón tiembla (.env) cuando superan a los defensores.
- Al estar en guardia, el botón muestra el nombre del escuadrón de guardia bajo el título (.n25g25, dorado); busca a un escuadrón inmóvil (o.pen falso, o.aguantar) a menos de 130 del barrio y lo pone en el botón con su nombre o tipo.
- Socorro: n25sos (en battleTick) marca .sos y la etiqueta .s25 «¡Socorro!» en barrios atacados sin escuadrón en camino ni de guardia; n25sosDibuja alza humo rojo y aro pulsante sobre el barrio hasta que llega ayuda.
- Doble orden al mismo barrio: el escuadrón que ya iba acelera ×1,6 (marca n25prisa) y su línea de puntos pasa a naranja; se limpia al llegar.
- Aro dorado con el nombre del barrio (n25hov / n25hovDibuja) en el terreno al pasar el puntero o tocar su botón; n25hov se actualiza con pointerover, pointerdown y pointerleave.
- 29: barrio más castigado (menor v; desempate si está atacado) con clase .n25gol, contorno rojo intermitente en su botón, calculado en n25pinta (n25gol).
- 31: n25ruinaDibuja (en hud3) detecta barrios/perdidos y dibuja humo negro con brasas duradero sobre sus ruinas; n25ruinaCheck reinicia por ns.
- 33: «Reunión (R)»: botón #n25r en el panel y tecla R; n25reunion manda a los escuadrones libres en arco junto al señor, con cartel '¡A reunión!', líneas de puntos doradas, gran aro pulsante «Reunión» en el terreno y aros al llegar (n25reunDibuja).
