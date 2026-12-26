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
- [x] Cuando no alcance la plata para la soldada, avisar cuánto falta y señalar una ciudad donde vender.

- [x] Al entrar en una ciudad, avisar cuántas doblas llevas en la bolsa.
- [x] Al vender mercancía en el mercado, mostrar el saldo final de plata.
- [x] Al comprar mercancía en el mercado, avisar cuánto has pagado y cuántas doblas quedan en la bolsa.
- [x] Al vender un caballo sin dueño en la fragua, mostrar también las doblas que quedan en la bolsa.
- [x] Al vender despojos en la fragua, avisar las doblas sacadas, los días de soldada que cubren y las doblas que quedan en la bolsa.
- [x] Al entrar en una ciudad con despojos, avisar cuántos fardos y cuántos caballos sin dueño llevas.
- [x] Al entrar en una ciudad, avisar cuántos días de soldada cubren las doblas de la bolsa.
- [x] Al cobrar rentas, talleres o asignación, avisar cuántos días de soldada cubre lo cobrado.

- [x] Al pagar la soldada diaria, mostrar en el aviso cuántas doblas quedan y cuántos días de soldada cubren.
- [x] Al cobrar un encargo cumplido en una ciudad, avisar las doblas recibidas y los días de soldada que cubren.
- [x] Al reparar tu equipo o el de la tropa en la fragua, mostrar en pantalla las doblas gastadas y lo que queda en la bolsa.
- [x] Al dejar doblas en manos del cambista, mostrar también lo que queda en la bolsa.
- [x] Al vender equipo en la fragua, mostrar también las doblas que quedan en la bolsa.
- [ ] Al comprar equipo en la fragua, avisar las doblas gastadas y el saldo que queda en la bolsa.
## Notas
- Avisos de caja vacía (mercado, armero, despojos y corregidor) ahora señalan la ciudad no hostil más cercana donde vender, vía c9Hacia en 37.
- Resumen al vender botín (alforjas y despojos): doblas sacadas y días de soldada que cubren, vía aviso en 38.
- El portazgo al entrar en una ciudad con mercancía se anuncia con aviso para que se note el cobro (38).
- Cuando el corregidor no puede pagar toda la venta, lo avisa y señala otra ciudad donde vender (38).
- Al no alcanzar la plata para la soldada en daily(), aviso con doblas que faltan y ciudad donde vender vía c9Hacia (37). Comprobado BIEN.
- Al entrar en una ciudad, aviso con las doblas de la bolsa (enterTown envuelto en 37). Comprobado BIEN.
- Venta de mercancía en mercado muestra saldo final en la bolsa (38). Comprobado BIEN.
- Venta de caballo sin dueño en fragua muestra doblas que quedan en la bolsa (38). Comprobado BIEN.
- Venta de despojos en la fragua muestra además las doblas que quedan en la bolsa (38). Comprobado BIEN.
- Al pagar la soldada diaria, aviso con doblas pagadas, saldo y días que cubren (37). Comprobado BIEN.
- Al reparar tu equipo o el de la tropa en la fragua, el aviso muestra doblas gastadas y saldo restante (37). Comprobado BIEN.
- Al vender equipo en la fragua, el aviso incluye ahora las doblas que quedan en la bolsa (38). Comprobado BIEN.
