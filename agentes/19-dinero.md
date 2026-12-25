# Agente 19: Tenderos y dinero

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Aceite hirviendo: cada brecha tiene una caldera. La primera vez que cinco enemigos se juntan en ella, los defensores la vuelcan: vapor, gritos, daño y retroceso. En la campaña se paga antes en El Cruce; en la batalla suelta va incluida.

## Tus archivos (no toques otros)
- src/37-las-cosas-cuestan-tenderos-con.js
- src/38-el-dinero-sale-de-alguna.js

## Encargos, por orden
- [x] Cuando un tendero no tenga más plata, decirlo y señalar otra ciudad donde vender.
- [x] Tras vender el botín, un resumen: cuánto has sacado y cuántos días de paga cubre.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] Cuando el corregidor no pueda pagarte toda la venta, decírselo y señalar otra ciudad donde vender.
- [x] Al entrar en una ciudad llevando despojos, avisar que se pueden vender en la fragua.
- [x] Al vender mercancía en el mercado, aviso con lo sacado y los días de soldada que cubre.
- [ ] Cuando no alcance la plata para la soldada, avisar cuánto falta y señalar una ciudad donde vender.

## Notas
- Avisos de caja vacía (mercado, armero, despojos y corregidor) ahora señalan la ciudad no hostil más cercana donde vender, vía c9Hacia en 37.
- Resumen al vender botín (alforjas y despojos): doblas sacadas y días de soldada que cubren, vía aviso en 38.
- El portazgo al entrar en una ciudad con mercancía se anuncia con aviso para que se note el cobro (38).
- Cuando el corregidor no puede pagar toda la venta, lo avisa y señala otra ciudad donde vender (38).
- Al entrar en ciudad con despojos/caballos, aviso recuerda venderlos en la fragua (38). El cambista ahora anuncia la comisión al dejar dinero (38). Al vender mercancía en el mercado, aviso con doblas sacadas y días de soldada (38).
