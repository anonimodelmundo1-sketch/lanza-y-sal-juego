# Agente 17: Cortes y pesquisas

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Un traidor: en el acto `muro` alguien abre el portillo y cuatro cuchillos salen junto al pozo. Antes hay dos pistas en pantalla para quien esté atento. Si los paras, se descubre quién era.

## Tus archivos (no toques otros)
- src/33-cortes-pesquisas-costumbres-de-la.js
- src/35-el-destierro-un-camino-distinto.js

## Encargos, por orden
- [x] En las pesquisas, un resumen de las pistas encontradas y de quién miente, sin dar la solución.
- [x] En El Destierro, al morir, enseñar hasta dónde llegaste y qué ganas para la próxima vez.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] En El Destierro, en cada jornada mostrar el avance (jornada X de 21, mejor marca y pena) y, al caer, las reliquias que llevabas.
- [ ] En las pesquisas, al abrir el Diario añadir una línea que resuma qué rasgos del asesino quedan confirmados por las pistas apuntadas que no mienten (sin nombrar sospechosos).

## Notas
- Pesquisas: el Diario y la lista de sospechosos muestran un resumen con las pistas apuntadas, las que faltan y si alguna de las encontradas es mentira (sin nombrar al culpable).
- Noche de los pozos: en `antorchas` salen dos pistas (llave del mozo y olor a brea en el portillo); en `muro` se abre el portillo y salen 4 cuchillos; si los matas a todos se revela que el traidor era Nuño, mozo del pozo.
- El Destierro: al morir se muestran la jornada llegada (1 a 21), las completadas, batallas, derribos y el legado ganado, con las mejoras ya alcanzables; LEG.m es la jornada máxima alcanzada.
- Acusación de pesquisas: cada sospechoso muestra ahora cuántos de sus rasgos cuadran con las pistas apuntadas, para no tener que recordarlo de memoria (una pista puede ser mentira, así que no revela al culpable).
- El Destierro: en ruta se ve «Jornada X de 21», la pena activa y la mejor marca; al caer también aparecen las reliquias que llevabas.
