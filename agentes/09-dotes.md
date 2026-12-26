# Agente 9: Dotes y forja

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Al superar cada acto, un premio que se nota y depende de cómo haya ido: sin barrios perdidos, los tuyos recuperan aliento; si los derribas tú, tu próximo golpe carga antes. Que se vea sobre las tropas y se diga en una frase, sin parar la batalla.
- [x] Que los actos de «muro», «barrios» y «capitan» se cuenten (no solo el último acto), que el pozo siga en pie para hacer menores gestos y que la frase diga qué barrios están en pie.

## Tus archivos (no toques otros)
- src/24-dotes-forja-amistades-emboscadas-banquetes.js

## Encargos, por orden
- [x] Cada dote dice con números o con un ejemplo qué cambia. Señalar cuáales encajan con tu arma actual. Nota: `doteArma` en `src/24-dotes-forja-amistades-emboscadas-banquetes.js:8` añade descriptores ` (daño alto)`, ` (rompeescudos)`, ` (a caballo)` o ` (sangre)` según el tipo y estadísticas del arma equipada.
- [x] La forja compara el arma antes y después de mejorarlo, con lo que sube en verde.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note: los dotes que coinciden con el arma ahora incluyen una nota descriptiva (« (daño alto)», « (rompeescudos)», « (a caballo)» o « (sangre)»), para que el jugador entienda por qué coincide.
- [x] Que los actos de «muro», «barrios» y «capitan» se cuenten (no solo el último acto), que el pozo siga en pie para hacer menores gestos y que la frase diga qué barrios están en pie.
- [x] Que la noche de los pozos, cuando un barrio cae, diga al instante cuántos quedan y cuántos ha roto el jugador en ese acto, y que el pozo en pie lo nombre en una frase corta.
- [x] Que en la primera gran prueba el jugador lea lo que ha pasado antes de continuar, en vez de solo el fraseo de un aviso.
- [x] En el panel de dotes, cada camino enseña cuántas llevas («2 de 7») y las cerradas dicen cuántas aprendidas piden y cuántas tienes; las aprendidas se ven en verde.
- [x] En la forja, el poder del arma sube en verde también con el nombre del temple, y avisa en rojo si falta hierro o doblas.
- [x] En el diario, la lista de hazañas enseña cuánto llevas de cada una pendiente («Llevas 3 de 10») y el premio que da (fama y puntos); las cumplidas llevan el día en verde.
- [x] En la forja, el botón de templar dice qué hace cada temple sobre la hoja (daño, golpes, escudos) y el de «Puño equilibrado» avisa de que sin templar la forja ofrece la otra opción.

- [x] En la forja, el botón de templar dice qué hace cada temple sobre la hoja (daño, golpes, escudos) y el de «Puño equilibrado» avisa de que sin templar la forja ofrece la otra opción.

- [x] En la forja, cuando la hoja ya lleva un temple, la lista lo marca en verde («En la hoja») y los demás salen cerrados con «Ya templada», sin dejar volver a templarla.
- [x] En el panel de dotes, un resumen arriba dice cuántas dotes llevas en total, cuántas te faltan para la siguiente elección y qué nivel la da.
- [x] Al aprender una dote, un aviso en pantalla dice su nombre y con números qué has ganado (por ejemplo «Hambre de batalla: 16 de aliento por muerto»).
- [x] En batalla, cuando la dote «Curtida» te quite parte de un golpe, se ve «Curtida» sobre ti y un aviso breve lo cuenta.

Notas: la forja muestra el botón de templar junto con la hoja, la lista de los cinco templos con lo que hace cada uno sobre la hoja y un cuadro de «El botón de templar» que dice que «Puño equilibrado» no cambia la hoja y que, sin templar, la forja ofrece la otra opción. La noche de los pozos ahora premia también en muro, barrios y capitan; la frase dice qué barrios siguen en pie y el pozo en pie menciona que se puede apagar. El panel de dotes muestra «m de n» por camino y las cerradas explican cuántas aprendidas piden y cuántas llevas. La forja muestra el nombre del temple y avisa en rojo si falta hierro o doblas. Las hazañas pendientes del diario dicen cuánto llevas y qué dan (fama y puntos), y las cumplidas salen con el día en verde. Los descriptores de temple ahora incluyen la categoría (daño, golpes, escudos) y el botón de Puño equilibrado advierte claramente la opción alternativa de la forja sin templar. Verificado con herramientas/comprobar.sh: RESULTADO BIEN (menú, batalla, campaña nueva, paneles, guardar y cargar). Todos los encargos del agente 09 están implementados y marcados [x].
- En el panel de dotes, un resumen arriba indica cuántas dotes hay en el registro, cuántas elecciones faltan para la siguiente y qué opción es esa. Verificado con herramientas/comprobar.sh: RESULTADO BIEN.
- En la forja, la hoja ya templada marca su temple en verde («En la hoja») y cierra los demás con «Ya templada»; no se puede volver a templar. Verificado con herramientas/comprobar.sh: RESULTADO BIEN.
- [x] Primer encargo: Cada dote dice con números o con un ejemplo qué cambia. Señalar cuáales encajan con tu arma actual. Nota implementada en `doteArma` (línea 8 del archivo de dotes) que añade descriptores ` (daño alto)`, ` (rompeescudos)`, ` (a caballo)` o ` (sangre)` según el tipo y estadísticas del arma.
- Al aprender una dote, el aviso muestra su nombre y el efecto exacto («Dote aprendida: Hambre de batalla. Cada enemigo que derribas te devuelve 16 de aliento...»). Verificado con herramientas/comprobar.sh: RESULTADO BIEN.
- En batalla, cuando la dote «Curtida» amortigua un golpe, se ve «Curtida» sobre el jugador y un aviso breve cuenta cuántos golpes ha amortiguado (15 % menos). Verificado con herramientas/comprobar.sh: RESULTADO BIEN.
