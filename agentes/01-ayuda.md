# Agente 1: La Ayuda

## Misión del gran salto (va primero)
- [x] La noche de los pozos. En la pausa de esta batalla, un cuadro «Cómo va la noche»: un croquis con las tres brechas, los barrios y el pozo, cada uno con su estado en color, y dos frases sobre qué corre más prisa ahora.

## Tus archivos (no toques otros)
- src/22-mapa-en-pantalla-paneles-controles.js

## Encargos, por orden
- [x] Reordenar `pHelp` en apartados plegables (Mapa, Combate, Órdenes, Dinero y comida, Ciudades). El primero abierto y los demás cerrados. Al abrir la Ayuda se ven los cinco títulos sin desplazarse.
- [x] Cada apartado empieza con una frase que diga lo más importante, y ninguno pasa de 12 líneas.
- [x] Los apartados de la Ayuda usan flecha ▸/▾ en vez de +/−, más visible.
- [x] Al abrir un apartado, su título se resalta en dorado y los cerrados se atenúan.
- [x] Al final de la Ayuda se verá una nota fija «Recuerda» con las teclas básicas (WASD, Espacio, Esc) para no perderse.
- [x] En la pausa de «La noche de los pozos», bajo el croquis se verá una leyenda pequeña con los colores verde, ámbar y rojo y qué significa cada uno.
- [x] En la pausa de «La noche de los pozos», sobre el croquis, una barra con los cinco actos de la noche (Antorchas, El muro, Los barrios, El capitán, Amanece): el actual en dorado y los pasados tenues.
- [x] En la pausa de «La noche de los pozos», bajo el croquis se verá el estado del capitán enemigo (en pie, caído o huido) cuando llegue su acto.
- [x] En la pausa de «La noche de los pozos», bajo las dos frases de prisa se verá un aviso breve de cuántos barrios siguen en pie.

- [x] En la Ayuda, al abrir un apartado, los demás se cierran solos, para que solo uno esté abierto a la vez.
- [x] En la pausa de «La noche de los pozos», bajo las dos frases de prisa, un aviso breve con las bajas propias y las enemigas de la noche.
- [x] En la Ayuda, cada apartado muestra en su título cuántas entradas contiene.
- [x] En la Ayuda, la nota «Recuerda» añade el atajo del golpe maestro <kbd>R</kbd>. RESULTADO BIEN.

- La Ayuda quedó en cinco apartados plegables (Mapa abierto de salida) con los títulos a la vista y el texto agrupado por oficio.
- Cada apartado de la Ayuda abre con una frase clave y muestra como mucho 12 bloques.
- En pausa de «La noche de los pozos» aparece el croquis SVG de brechas/barrios/pozo con color por estado y dos frases de prioridad.
- Los apartados de la Ayuda muestran ahora flecha ▸/▾ en lugar de +/−.
- Al abrir un apartado de la Ayuda su título brilla en dorado y los cerrados quedan atenuados.
- En pausa de «La noche de los pozos», bajo el croquis aparece leyenda de colores (verde/ámbar/rojo).
- La pausa de «La noche de los pozos» muestra ahora sobre el croquis una barra de los cinco actos, con el actual en dorado y los pasados tenues.
- La nota «Recuerda» de la Ayuda añade los atajos de batalla: G grupo, T formación, V vista aérea.
- La pausa de «La noche de los pozos» muestra bajo el croquis el estado del capitán enemigo (en pie/caído/huido) cuando llega su acto.
- La pausa de «La noche de los pozos» añade bajo el croquis un aviso con barrios en pie y estado del pozo.
- En la Ayuda, al abrir un apartado los demás se cierran solos, de modo que solo uno queda abierto. Comprobado con RESULTADO BIEN.

- [x] En la pausa de «La noche de los pozos», sobre el croquis, se lee el acto actual en texto («Acto: El muro») en dorado.
- [x] En la Ayuda, la nota «Recuerda» añade el atajo de pausa <kbd>P</kbd>.

- [x] En la pausa de «La noche de los pozos», bajo el texto del acto, una línea corta en cursiva con el objetivo de ese acto («Objetivo: que no crucen el muro»).
- [x] En la pausa de «La noche de los pozos», bajo el croquis, un aviso con las oleadas que quedan antes del alba («Oleadas: 2»), o «Sin oleadas» si ya no queda ninguna.
- 01: pausa de «La noche de los pozos» añade aviso con oleadas restantes antes del alba (Oleadas: N / Sin oleadas) en el bloque de barrios/pozo. RESULTADO BIEN.

- La pausa de «La noche de los pozos» muestra ahora el acto actual en texto bajo el título del croquis. RESULTADO BIEN.
- 01: pausa de «La noche de los pozos» añade bajo el croquis un aviso con bajas de la noche (propias y enemigas) usando B.cas y B.down. RESULTADO BIEN.
- 01: la Ayuda muestra ahora en cada título el número de entradas del apartado. RESULTADO BIEN.

## Notas
- 01: la Ayuda añade el atajo del golpe maestro <kbd>R</kbd> en la nota «Recuerda». RESULTADO BIEN.
