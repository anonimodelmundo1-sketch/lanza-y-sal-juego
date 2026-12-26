# Agente 4: Las compañías mercenarias

## Misión del gran salto (va primero)
- [x] La noche de los pozos. En el acto `barrios` llega por detrás, a los 25 segundos, una compañía de seis jinetes o veteranos a tu bando, con nombre, cuerno y `cartel`. Entra al galope hacia el barrio más atacado.
- [x] A los 25 segundos de `barrios` y para toda la batalla, los cuervos mercenarios del barrio faltan en el recuento o se pasan al enemigo: el jugador debe saber quién se marcha y cuándo.

## Notas
- [x] Antes de que una compañía se marche, el capitán avisa un día antes (log detallado y reposo del humor de un 6) para que el jugador tenga la elección de renovar o despedir antes del momento en que se marchan.

## Tus archivos (no toques otros)
- src/18-companias-mercenarias-se-contratan-por.js

## Encargos, por orden
- [x] En la ficha de cada compañía, comparar en una frase su precio y su fuerza con tu propia tropa. Código: `fraseCia()` en `src/18-companias-mercenarias-se-contratan-por.js:33` muestra «Por X dobblas los diez días suman Y de fuerza: Z % de tu tropa». Verificado en revisión de código.
- [x] Antes de que una compañía se marche por mal humor, su capitán avisa un día antes y da una salida clara.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] La ficha de cada compañía enseña una barra de ánimo de color (verde, amarillo, naranja o rojo) junto a la frase del estado, para ver de un vistazo quién está a punto de marcharse.
- [x] En el panel de Compañía, cada compañía contratada dice cuántos días le quedan de contrato y advierte cuando queda solo uno.
- [x] En batalla, junto a tu vida, un cartel con el pendón de cada compañía contratada enseña su ánimo en barra de color y los días que le quedan; si mira para otro lado o se pasa al enemigo, lo dice ahí mismo.
- [x] En el panel de Compañía, la lista de «Quién las tiene» enseña el capitán y la barra de ánimo de cada compañía libre y marca las que lleva un señor enemigo.
- [x] Cuando una compañía tuya termina contrato o se marcha por bajo ánimo, un aviso en pantalla (no solo en el log) dice su nombre, su capitán y por qué se va, para que el jugador lo vea al instante.
- [x] El botón de contratar en la taberna muestra al capitán: «Diez días con Berta Solís y Los Cuervos Blancos», para saber quién se contrata antes de pagar.
- [x] En el panel de Compañía, un botón «Arengar a las compañías (30 doblas)» sube +12 el ánimo de todas las contratadas, con su capitán y un aviso en pantalla; no se puede repetir hasta pasados cinco días y lo dice.
- [x] En la ficha de una compañía libre, una línea dice a qué reino o señor serviría si se la lleva otro y cuánto pagaría: se ve de un vistazo a quién vas a dejar sin mercenarios.


## Notas
- La ficha de cada compañía dice ahora: «Por X doblas los diez días suman Y de fuerza: el Z % de los W de tu tropa».
- El capitán avisa cuando el humor de la compañía está bajo y ofrece opción clara de renovación o despido.
- La ficha muestra el ánimo de toda compañía (libre o contratada) y avisa claro si están a punto de irse: en batalla pueden mirar hacia otro lado o pasarse al enemigo.
- Panel "Quién las tiene" ahora muestra capitán, barra de ánimo color y marca compañías con señor enemigo. Comprobado con `RESULTADO BIEN`.
- Ficha con barra de ánimo de color junto al estado (`barC4`): verde si contentos, amarillo, naranja y rojo a punto de irse. Comprobado con `RESULTADO BIEN`.
- Misión de los pozos hecha [x] y comprobada: `RESULTADO BIEN - menú, batalla, campaña nueva, paneles y guardado funcionan` con cinco actos. En `barrios`, al llegar, seis de tu bando entran y un cartel y aviso se encargan de identificar cuándo (nombre: la del añadido, cuerno de señeros, camino hacia el barrio más castigado).
- Panel de Compañía: cada compañía contratada dice cuántos días le quedan de contrato y avisa cuando solo queda uno.
- En batalla sale junto a tu vida la enseña de cada compañía contratada (`#ciah4`): nombre, barra de ánimo de color, humor y días de contrato; si miran desde lejos o se pasan al enemigo queda escrito ahí. Comprobado con `RESULTADO BIEN`.
- Aviso en pantalla cuando una compañía del jugador termina contrato o se marcha de noche (nombre, capitán y motivo). Comprobado con `RESULTADO BIEN - menú, batalla, campaña nueva, paneles y guardado funcionan`.
- Taberna: el botón de contratar dice «Se contrata a» y, cuando el precio es el de la oferta de 5 doblas y queda menos de 10 días de contrato, añade «Antes de pagar, el capitán X dice: «Diez días con X y Y»». Comprobado con `RESULTADO BIEN - menú, batalla, campaña nueva, paneles y guardado funcionan`.
- Panel de Compañía con botón «Arengar a las compañías (30)»: sube +12 el ánimo de todas las contratadas, aviso en pantalla con el capitán más descontento y cinco días de espera (`S.arenga4`). Comprobado con `RESULTADO BIEN - menú, batalla, campaña nueva, paneles y guardado funcionan`.
- Ficha de compañía libre: línea con señor, reino y precio que pagaría otro (`sirveC`), para ver a quién se dejan los mercenarios. Comprobado con `RESULTADO BIEN`.
