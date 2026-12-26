# Agente 26: Primera hora de historia

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Antes y después: la historia cambia según `S.hist.noche` ({b: barrios en pie, p: pozo limpio}). Escribe la escena del amanecer para cada caso (todo salvado, un barrio perdido, pozo envenenado) con una decisión que se recuerde en capítulos posteriores.

## Tus archivos (no toques otros)
- src/13-estado-de-la-campana-mundo.js

## Encargos, por orden
- [x] Capítulo 1: escena propia del aguador asaltado junto a El Cruce. Se llega, se habla, se pelea y él da una pista sobre los pozos. Lo que elijas se guarda en la partida.
- [x] Capítulo 2: el pozo envenenado de Pozo Hondo, con dos testigos que se contradicen y una decisión del jugador.
- [x] Capítulo 3: la caravana negra y su jefe, al que se puede vencer, seguir o comprar. Que se recuerde más tarde.
- [x] La vuelta de Yago: al entrar en El Cruce tras la noche (cap.7 en adelante), el aguador comenta lo que pasó en el pozo según `S.hist.nocheDec`; se elige si es guardián del pozo, si cobra tasa a los forasteros o si se alista como infante, y se recuerda en el epílogo.
- [x] Los pozos de la Cuenca: al pasar por un pozo del mapa después del epílogo, un vecino cuenta cómo le fue con la decisión de El Cruce y ofrece llenar odres gratis o vender agua a la tropa según `S.hist.yagoDec26`.
- [x] El vigía de Faro Seco: al llegar por primera vez al faro (cap.7), un vigía desertor de la Balanza sale al encuentro; se elige sobornarle (trabuquete listo), amenazarle (ariete listo) o dejarle marchar (se alista de arquero). Queda en `S.hist.faroDec26` y se recuerda en el epílogo.
- [x] El juicio del agua: tras el epílogo, al volver a El Cruce, un pregón lee en voz alta las decisiones de la campaña (Yago, la noche, el faro) y el jugador elige qué versión se canta en la plaza; queda en `S.hist.pregon26`.
- [x] El pozo de los nombres: tras el pregón, al volver otra vez a El Cruce (cap.9), la lavandera Simona pide grabar en el brocal a los muertos de la noche; se elige grabar a todos, solo a los vecinos o dar doblas a las viudas; queda en `S.hist.nombres26` y en la piedra del brocal (`nombresEco26`).
- [x] El tambor de los barrios: tras el epílogo, los barrios en pie de El Cruce ofrecen un hombre al tambor de la tropa; se elige qué barrio toca primero y se alista un arquero o un infante según la decisión de la noche.
- [x] El cántaro de la vuelta: tras el tambor, la aguadora Mencía ofrece el primer cántaro del amanecer; se elige llenar las botas gratis (fama y favor del pueblo) o pagar 20 doblas por odres de sobra (mejor relación comercial), y queda en `S.hist.cantaro26`.
- [x] La guardia del brocal: tras el cántaro, al volver a El Cruce se ve quién monta guardia en el pozo según las decisiones de la noche; se elige dejarles hacer o cambiar el turno, y la elección se recuerda en el epílogo.
- [x] El manantial del amanecer: tras la guardia del brocal (cap.9, El Cruce, una vez), un mozo enseña el manantial que descubrió la noche bajo las vigas caídas; se elige cavar un pozo nuevo (+fama y pueblo), alzar una cruz de piedra por los caídos (+fama y reinos) o fletar odres a Pozo Hondo (40 doblas), y queda en `S.hist.manantial26` y en el epílogo.
- [x] La campana del capítulo: tras el manantial, al volver a El Cruce suena una campana nueva fundida con el metal de la noche; se elige tocar a rebato, a fiesta o guardarla callada y se recuerda en el epílogo.
- [x] La espada del capítulo: tras la campana (cap.9, El Cruce, una vez) sale `escenaEspada26`; el herrero forja con el hierro de la noche: templar la hoja para el capitán (arma mejor y fama), bendecirla en el brocal (+fama y reinos) o forjar rejas de arado (+fama y libre); queda en `S.hist.espada26` y `espadaEco26` en el epílogo.
- [x] La canción del brocal: tras la espada (cap.9, El Cruce, una vez) unos niños cantan la noche junto al pozo; se elige enseñarles los nombres de los caídos (+fama y libre), darles pan por 15 doblas (+fama y reinos) o mandarlos a dormir (+libre); queda en `S.hist.cancion26` y `cancionEco26` en el epílogo.

- La espada del capítulo: tras la campana (cap.9, El Cruce, una vez) sale `escenaEspada26`; templar/bendecir/rejas queda en `S.hist.espada26` y `espadaEco26` se suma al epílogo.
- Espada del capítulo: el herrero Blasco forja con el hierro de la noche; templar la hoja (espadón si la tuya es peor, +6 fama), bendecirla en el brocal (+8 fama, +3 reinos) o rejas de arado (+3 fama, +10 libre), guardado en `S.hist.espada26`; `espadaEco26` en `dichoUlpiano`.
- Campana del capítulo: tras el manantial (cap.9, El Cruce, una vez) sale `escenaCampana26`; rebato/fiesta/silencio queda en `S.hist.campana26` y `campanaEco26` se suma al epílogo.
- Manantial del amanecer: tras la guardia (cap.9, El Cruce, una vez) sale `escenaManantial26`; pozo nuevo (+fama/+libre), cruz de piedra (+fama/+reinos) u odres a Pozo Hondo (+40 doblas/+fama); queda en `S.hist.manantial26` y `manantialEco26` se suma al epílogo.
- Guardia del brocal: tras el cántaro (cap.9, El Cruce, una vez) sale `escenaGuardia26` con el guardia que toca según `nocheDec`; dejarlos hacer (+fama/+libre) o cambiar turno por 25 doblas (+fama), queda en `S.hist.guardia26` y `guardiaEco26` se suma al epílogo.
- El cántaro de la vuelta: tras el tambor (cap.9, El Cruce, una vez) sale `escenaCantaro26`; Mencía llena botas gratis (+fama/+libre) o vende odres por 20 doblas (+libre); queda en `S.hist.cantaro26` y `cantaroEco26` se suma al epílogo.
- El tambor de los barrios: tras el epílogo y el pozo de los nombres (cap.9, El Cruce, una vez) sale `escenaTambor26`; los barrios en pie ofrecen tocar primero y un recluta (arquero por defecto, infante si la noche fue dura: tasa/muralla/cisterna); queda en `S.hist.tambor26` y `tamborEco26` se suma al epílogo.
- Pozo de los nombres: al volver a El Cruce con el pregón ya cantado (cap.9, una vez) sale `escenaNombres26`; grabar a todos (+fama y libre), solo a los vecinos (+fama) o doblas a las viudas (60 doblas, +libre); queda en `S.hist.nombres26` y `nombresEco26`.
- El juicio del agua: al volver a El Cruce tras el epílogo (cap.9) sale `escenaPregon26`; el pregonero lee las decisiones de Yago, la noche y el faro y el jugador elige versión (verdad/gloria/pueblo), guardada en `S.hist.pregon26` y recordada con `pregonEco26`.
- Vigía de Faro Seco: al abrir el panel del faro por primera vez en el cap.7 sale `escenaFaro26`; soborno (40 doblas) deja el trabuquete listo, amenaza el ariete, hogaza alista un arquero; `S.hist.faroDec26` sale en el epílogo vía `dichoUlpiano`.
- Pozos de la Cuenca: tras el epílogo (cap.9), al acercarse a cualquiera de los dos pozos del mapa (`POZOS02`) un vecino cuenta qué hizo Yago; si es `guarda` o `soldado` llena los odres gratis, si es `tasa` cobra 20 doblas. Cada pozo se visita una vez (`S.hist.pozos26`).
- Vuelta de Yago: escena `escenaYago26` enganchada a `historiaLlegada` (solo El Cruce, cap.7+ y tras la noche); guarda `S.hist.yagoDec26` (guarda/tasa/soldado) y `dichoUlpiano` añade una línea al epílogo.
- Cap.1: al entrar en El Cruce (cap.1, una vez) aparece Yago; tres opciones guardan `S.hist.aguador` (justo/generoso/astuto) y llevan a batalla contra salteadores; al ganar/huir da pista de Pozo Hondo y abre cap.2.
- Noche de los pozos: amanecer distinto según `S.hist.noche` (todo salvado, barrio perdido, pozo envenenado); cada caso ofrece decisión guardada en `S.hist.nocheDec`, que se recuerda con Rosendo, en los refuerzos de Faro Seco y en Ulpiano y el epílogo.
- Cap.2: en Pozo Hondo, Edelmira y Nuño se contradicen sobre el agua; el jugador elige a quién creer (o buscar pruebas), queda en `S.hist.pozoDec` y luego decide pagar o prometer; de ahí sale la pista de Las Eras y el cap.3.
- Cap.3: al tocar la caravana negra (jefe El Aforador) se elige vencer (batalla con él), seguir a Las Eras (cosa su libro) o comprarla (180 doblas); queda en `S.hist.negra` y se recuerda con Rosendo, Ulpiano y en el epílogo.
- [x] La mesa del amanecer: tras la canción del brocal (cap.9, El Cruce, una vez) sale `escenaMesa26`; los vecinos tienden mesas junto al pozo y se elige poner sitio a todos (+fama y libre), cobrar 30 doblas a los forasteros (+30 doblas, -libre) o reservar la mesa a la tropa (+fama y reinos); queda en `S.hist.mesa26` y `mesaEco26` se suma al epílogo.
- [ ] El último pliego: tras la mesa (cap.9, El Cruce, una vez) sale `escenaPliego26`; un escribano trae el cuaderno de deudas de la Balanza y se elige quemarlo en el brocal (+fama y libre), leerlo ante el pueblo (+fama y reinos) o guardarlo para cobrar (+120 doblas, -libre); queda en `S.hist.pliego26` y `pliegoEco26` se suma al epílogo.

## Notas
- Canción del brocal: escena `escenaCancion26` tras la espada (cap.9, El Cruce, una vez); nombres (+7 fama, +8 libre), pan por 15 doblas (+5 fama, +3 reinos) o a dormir (+6 libre), queda en `S.hist.cancion26` y `cancionEco26` en el epílogo.
- Mesa del amanecer: escena `escenaMesa26` tras la canción (cap.9, El Cruce, una vez); todos (+6 fama, +8 libre), cobrar 30 doblas a forasteros (+30 doblas, -4 libre) o solo tropa (+4 fama, +3 reinos), queda en `S.hist.mesa26` y `mesaEco26` en el epílogo.
