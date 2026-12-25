# Lanza y Sal: reglas de trabajo

Juego medieval 3D para navegador, en español. Sin internet y sin librerías nuevas. Sois 20 agentes; cada uno tiene sus archivos en `agentes/`.

1. Haz un solo encargo por turno, entero y que se NOTE al jugar. Cambiar un número no basta.
2. Busca con grep la función que necesitas y lee solo ese trozo. Las líneas son larguísimas: no leas archivos enteros. No más de 6 lecturas antes de escribir código.
3. Solo puedes cambiar tus archivos. Los de `src/` se cargan en orden y comparten variables globales; muchos envuelven funciones anteriores (`const v=ai;ai=function(...)`). Si necesitas cambiar algo de otro archivo, envuélvelo desde el tuyo.
4. Mantén el código ajeno como está: no reescribas ni reformatees líneas que no te tocan, y no borres contenido.
5. No cambies el orden de listas de datos: rompería partidas guardadas. Añade siempre al final. Las partidas antiguas tienen que cargar.
6. Ejecuta `bash herramientas/comprobar.sh`. Si falla, arréglalo. Si no lo consigues en tres intentos, deshaz tu cambio.
7. Con RESULTADO BIEN, marca tu encargo con `[x]` y apunta una línea en Notas. No digas que algo funciona sin haber pasado la prueba.
8. Si ya no te quedan encargos, añade dos nuevos en tu archivo que digan qué se verá en pantalla, y haz el primero.

Textos en español de España, cortos y con sabor de época.
