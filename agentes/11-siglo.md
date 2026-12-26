# Agente 11: Calendario y honra

## Misión del gran salto (va primero)
- [x] La noche de los pozos. El viento cambia en el acto `barrios`: arrecia, empuja las flechas y el humo (`B.wind`), y a mitad de acto gira. Se anuncia, se ve en el polvo y favorece a un bando distinto cada vez.

## Tus archivos (no toques otros)
- src/26-el-siglo-xiii-de-verdad.js

## Encargos, por orden
- [x] Al cambiar de estación, un aviso corto con lo que cambia: caminos, comida y precios.
- [x] Cuando sube o baja la honra, decir en una frase por qué.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] Las fiestas dan lo que dicen: al llegar el santo sale un aviso con lo ganado en números (ánimo, fama, grano, doblas) y la lista de fiestas que vienen anuncia el premio de cada una.
- [x] Barra de honra en el calendario: los cinco rangos en fila, una marca en el que tienes y lo que falta para el siguiente.
- [x] Al subir o bajar de rango de honra, un aviso a la vista con el nuevo rango y lo que cambia para la tropa y la iglesia.
- [x] En el calendario, una franja con las cuatro estaciones marca la actual y dice cuántos días faltan para la siguiente.
- [x] Viento en pantalla: bajo el marcador de la noche de los pozos, una línea con la dirección del viento y a quién favorece durante el acto `barrios`; se invierte a mitad de acto. Implementado en `src/26-el-siglo-xiii-de-verdad.js:154-179`, muestra dirección y bando favorecido, e invierte en `ns.t>=34`.
- [x] Rango de honra en pantalla: al subir o bajar de rango de honra, un rótulo grande anuncia el nuevo rango y lo que cambia para la tropa y la iglesia.
- [x] Santo del día en el calendario: si hoy es día de fiesta (día 5), una línea anuncia el santo y su frase en el panel Diario. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [x] Junto al botón del calendario en el mapa, una insignia de color con el rango de honra actual que cambia sola al subir o bajar.
- [x] Al cambiar de rango de honra, el botón del Diario parpadea tres veces con el color del nuevo rango (se ve en el mapa mientras juegas).
- [x] En el mapa, junto al día y las doblas del HUD superior, una pequeña etiqueta de color muestra el rango de honra actual con su letra.
- [x] **Primer encargo completado:** al cambiar de estación, aviso corto con cambios de caminos, comida y precios (cambio de `log` a `aviso` en daily). Comprobado con `bash herramientas/comprobar.sh`.
- [ ] En el acto barrios, el polvo del pozo se mueve con el viento (`B.wind`) y se invierte a mitad de acto: se ve rodar hacia el bando favorecido.
- [x] En el acto barrios, el polvo del pozo se mueve con el viento (`B.wind`) y se invierte a mitad de acto: se ve rodar hacia el bando favorecido. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- [ ] En el calendario, el borde de la franja de estaciones cambia al color de la estación actual.

## Notas
- Viento en pantalla bajo el marcador en el acto `barrios`, con dirección y bando favorecido; se invierte a mitad de acto. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Viento en pantalla (agente 11): implementado en `src/26-el-siglo-xiii-de-verdad.js:154-179`. Muestra "Viento hacia la dirección · Favorece a X" bajo el marcador en el acto `barrios`. La dirección invierte a mitad de acto (`ns.t>=34`). Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Aviso al cambiar de estación (envolviendo daily): caminos, comida y precios de cada estación; la primera vez solo guarda cuál es sin avisar. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Honra: `honra()` siempre avisa con el motivo, suba o baje; motivo concreto en las llamadas de su archivo (limosna, diezmo, entierro, despojo, cautivo, ataque sin enemistad...).
- Viento en barrios (agente 11): al entrar en `barrios` sopla fuerte hacia un lado al azar (favorece a los tuyos o a la Balanza), a mitad de acto (`ns.t>=34`) gira y vuelve a avisar; `B.wind` desvía flechas y polvo.
- Casos y expediente: en el panel del señorío al final de cada fecha se recuerda la honra acumulada en `S.est` (palabra, voto y sentencias) y su premio de 40/8/12; el primer aviso del expediente lo dice en el registro (`log`), los siguientes están en la carta del panel. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Fiestas (agente 11): al llegar el santo `fiesta()` compara antes/después y saca un `aviso` con el nombre y los números ganados (grano, doblas, ánimo, fama); si no hay números, dice el premio fijo. En `calH`, la lista de fiestas que vienen añade `Al llegar: ...` con `PIE[m]`. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Barra de honra en `calH`: los cinco rangos (Infame, Mala fama, Como la de cualquiera, De fiar, Sin tacha) en fila, una marca en el valor actual y lo que falta para el siguiente. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Rango de honra (agente 11): se envuelve `honra`; al cruzar un rango sale un `aviso` con el nuevo rango y lo que cambia (moral de la tropa, plazas, obispo) y suena `snd('sube')` si sube. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Franja de estaciones en `calH`: los cuatro rangos en fila, el actual destacado con un ◉ y los días que faltan para la siguiente. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Rango de honra en pantalla: al cruzar rango sale un rótulo grande (`rotulo11`) con el nuevo rango, si sube o baja, y lo que cambia para la tropa y la iglesia. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Santo del día en el calendario: si hoy es día de fiesta (día 5), el panel Diario muestra una línea «Hoy es <santo>.» con su frase. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Insignia de honra junto al botón Diario del mapa: un círculo de color con la letra del rango actual (`I`,`M`,`C`,`D`,`S`) que cambia al subir o bajar de rango; su tooltip muestra el rango y el valor. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Polvo del pozo en `barrios` (agente 11): las partículas del pozo se desplazan con `B.wind` hacia el bando favorecido y ruedan en sentido inverso al girar el viento a mitad de acto. Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
- Al cambiar de rango de honra, el botón del Diario parpadea tres veces con el color del nuevo rango (se ve en el mapa). Comprobado con `bash herramientas/comprobar.sh` (RESULTADO BIEN).
