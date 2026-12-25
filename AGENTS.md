# Lanza y Sal: reglas de trabajo

Juego medieval 3D para navegador, en español. Sin internet y sin librerías nuevas. Sois 31 agentes; cada uno tiene sus archivos en `agentes/`.

1. Haz un solo encargo por turno, entero y que se NOTE al jugar. Cambiar un número no basta.
2. Busca con grep la función que necesitas y lee solo ese trozo. Las líneas son larguísimas: no leas archivos enteros. No más de 6 lecturas antes de escribir código.
3. Solo puedes cambiar tus archivos. Los de `src/` se cargan en orden y comparten variables globales; muchos envuelven funciones anteriores (`const v=ai;ai=function(...)`). Si necesitas cambiar algo de otro archivo, envuélvelo desde el tuyo.
4. Mantén el código ajeno como está: no reescribas ni reformatees líneas que no te tocan, y no borres contenido.
5. No cambies el orden de listas de datos: rompería partidas guardadas. Añade siempre al final. Las partidas antiguas tienen que cargar.
6. Ejecuta `bash herramientas/comprobar.sh`. Si falla, arréglalo. Si no lo consigues en tres intentos, deshaz tu cambio.
7. Con RESULTADO BIEN, marca tu encargo con `[x]` y apunta una línea en Notas. No digas que algo funciona sin haber pasado la prueba.
8. Si ya no te quedan encargos, añade dos nuevos en tu archivo que digan qué se verá en pantalla, y haz el primero.

Textos en español de España, cortos y con sabor de época.

## El gran salto: «La noche de los pozos»

Los 31 construís juntos una sola batalla enorme. Se juega desde el menú y es el capítulo 7 de la campaña: El Cruce, de noche, tres brechas, tres barrios y un pozo. La base la hace el agente 31 en `src/43-la-noche-de-los-pozos.js`: léela primero. Los demás no la tocan; cada uno engancha su pieza desde su archivo.

- Cinco actos, por orden: `antorchas`, `muro`, `barrios`, `capitan`, `amanece`.
- `B.ns` = `{acto, id, t, bar:[{n,x,y,v,perdido}], pozo:{x,y,v,perdido}, cap}`. `v` baja de 100 a 0. Solo existe en esta batalla: comprueba siempre `B?.ns`.
- La base se carga después que tu archivo. Para usar `alActo` o `cartel` desde el arranque, espera: `addEventListener('load',()=>alActo((id,ns)=>{ ... }))`. Dentro de funciones que se llaman ya en batalla se usan sin más.
- `cartel('Título','frase')`: rótulo grande, en cola. Máximo dos por pieza. Para lo pequeño, `aviso('...')`, o `letra(u,'...')` sobre una figura.
- `alta(['jinete','libre',0],0,x,y,1)` mete a uno de los tuyos; con bando 1, un enemigo: `alta(['sayon','balanza',0],1,x,y,1)`. Los tipos están en `T`.
- En pantalla, arriba al centro está el marcador; el centro es de los carteles. Lo tuyo, pequeño y sin tapar nada, también en móvil.
- No abras paneles al empezar ni en mitad de la batalla: la prueba la juega sola.
- Nombres globales nuevos con el número de tu agente al final (`humo23`), para no chocar con otros.
- Pocas partículas y nada que recorra todas las figuras en cada fotograma sin necesidad: tiene que ir fluido en un PC normal.

Primero la misión; cuando esté hecha, vuelve a tus encargos.
