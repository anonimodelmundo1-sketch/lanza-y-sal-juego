# Agente 29: Paisaje y luz

## Fallos vistos al jugar (van los primeros)
- [x] En la noche de los pozos, a veces una palmera enorme queda pegada al jugador al empezar y tapa media pantalla. Deja libre de árboles, rocas y casas la zona donde empieza el jugador, el pozo y el camino a las tres brechas.

## Misión del gran salto (va primero)
- [x] La noche de los pozos. Los barrios existen: tres grupos de casas con ventanas encendidas detrás de cada brecha (sitios en `B.ns.bar`, usa `OBR.casa`), sin estorbar el paso. En el acto `amanece`, el cielo pasa de noche a alba en unos segundos.

## Tus archivos (no toques otros)
- src/05-terreno-luz-figuras-retratos-y.js
- src/10-terreno-vegetacion-rocas-y-construcciones.js

## Encargos, por orden
- [x] Amaneceres y atardeceres con luz dorada y sombras largas, y noches azuladas en las que se sigue viendo a las tropas.
- [x] La hierba se aplasta o se mancha donde se ha peleado, con un límite para no bajar el rendimiento.
- [x] Al caer la noche, luciérnagas amarillas parpadean cerca del suelo; de día, bandadas de pájaros cruzan el cielo en 3D.
- [x] Estrellas fugaces en el cielo nocturno y relámpagos lejanos cuando hay tormenta.

## Encargos nuevos (gran salto)
- [x] En la noche de los pozos, las cinco hogueras (las dos del pozo y una de cada barrio) sueltan columnas de humo que suben, se deslizan con el viento y se desvanecen al alba.
- [x] En la noche de los pozos, la luna asoma por encima de la muralla con su halo, baña las tres brechas de azul y se oculta al amanecer, cuando el sol nace por el este.

## Encargos nuevos 2
- [x] En las noches claras, un cielo estrellado fijo brilla sobre la batalla y se apaga al amanecer.
- [x] Al amanecer, una banda dorada y rosa se enciende en el horizonte este.

- [x] Al amanecer, una banda dorada y rosa se enciende en el horizonte este.

## Encargos nuevos 3
- [x] Al alba y al ocaso, haces de luz dorados salen del sol bajo y se abren en abanico por el cielo, temblando y apagándose cuando el sol sube o se pone del todo.
- [x] Cuando hay tormenta, la lluvia llega torcida por rachas de viento y el cielo se cierra con nubarrones oscuros que pasan por encima de la batalla.
- [x] Las hogueras de la noche de los pozos dejan un resplandor cálido en el suelo a su alrededor que late y se desvanece al amanecer.
- [x] Cuando amanece en la noche de los pozos, el brocal del pozo desprende un ligero vapor dorado que sube y se disipa.

## Encargos nuevos 4
- [x] Al amanecer en la noche de los pozos, una niebla baja y dorada se arrastra entre el pozo y los barrios, y se disipa con el sol.
- [x] En la noche de los pozos, las hogueras barren chispas rojas que saltan y se apagan en el aire.

## Encargos nuevos 5
- [x] Al amanecer en la noche de los pozos, pilares de luz dorada descienden sobre el pozo y los tres barrios y se desvanecen con el sol.
- [x] En las noches claras, la Vía Láctea cruza el cielo como una banda luminosa y se apaga al amanecer.

## Encargos nuevos 6
- [x] En la noche de los pozos, al amanecer, el rocío brilla en la hierba alrededor del pozo como puntos dorados que se apagan con el sol.
- [x] En la noche de los pozos, un murciélago cruza el cielo al anochecer y se oculta al amanecer.

- Banda dorada y rosa en el horizonte este: `creaBanda29` y `bandaTick29` (sexavo envoltorio de `pinta3D`) con un sprite 512x128 que se enciende entre las horas 5.72 y 6.05 y se apaga al cerrarse el alba, con temblor lento.
- Ajustada la paleta de `luz()` y la sombra solar (más dorada al alba/ocaso, sombras más largas con sol bajo y noches azuladas pero visibles).
- Añadidos tres grupos de casas con ventanas encendidas detrás de cada brecha en `decorado` y transición de cielo a alba en `amanece` por `amanece29`.
- En cada golpe, `marca29` deja en el suelo una mancha y hierba aplastada (dos mallas instanciadas con tope de 56 manchas, reutilizadas en anillo) donde se pelea.
- Banda dorada y rosa en el horizonte este: `creaBanda29` y `bandaTick29` (sexavo envoltorio de `pinta3D`) con un sprite 512x128 que se enciende entre las horas 5.72 y 6.05 y se apaga al cerrarse el alba, con temblor lento.
- Comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN (menú, batalla de los pozos cinco actos, campaña, paneles, guardado).
- `creaBicho29` y el envoltorio de `pinta3D` en `10-terreno-...js`: bandada de pájaros en sprites al claro y 44 luciérnagas aditivas que parpadean alrededor de la cámara al anochecer.
- `cielo29` y segundo envoltorio de `pinta3D` en `10-terreno-...js`: estrellas fugaces que cruzan el cielo de noche y destellos de relámpago lejano cuando la batalla está en tormenta (`lluvia`).
- Humo de las cinco hogueras de la noche de los pozos: 35 sprites con textura de humo, atados a las hogueras de `B.dec` al construir cada batalla (`fue29Desde` y un envoltorio de `decorado`) y recomputados por partida; suben y se deslizan con el viento, se apagan de día y se desvanecen cuando `uNoc` baja en `amanece`, con un tercer envoltorio de `pinta3D` (`humoTick29`).
- Comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN (menú, noche de los pozos cinco actos, campaña, paneles, guardado).
- Luna de la noche de los pozos: `creaLuna29` y `lunaTick29` (cuarto envoltorio de `pinta3D`) ponen un sprite de luna con halo que sube por encima de la muralla y se oculta al alba, tres luces azules y tres brillos en las brechas que se encienden con la luna y se apagan al amanecer.
- `estrellasTick29` y quinto envoltorio de `pinta3D` en `10-terreno-...js`: 220 estrellas fijas en el hemisferio superior que siguen a la cámara, titilan y se apagan al amanecer.
- Comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN (menú, noche de los pozos cinco actos, campaña, paneles, guardado).
- Banda dorada y rosa: añadida su posición al este de la cámara y leve respiración de tamaño en `bandaTick29`; comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN.
- Haces de luz al alba y al ocaso: `creaRayos29` y `rayosTick29` (envoltorio de `pinta3D`) despliegan nueve haces aditivos dorados en abanico hacia la dirección del sol bajo, con temblor y parpadeo, visibles solo cuando `uNoc` está entre el ocaso y el alba; comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN.
- Tormenta: `creaLluvia29`/`lluviaTick29` (gotas que caen torcidas por rachas de viento, en anillo alrededor de la cámara) y `creaNubes29`/`nubesTick29` (nubarrones oscuros que cruzan el cielo sobre la batalla), ambos solo cuando `B.o.clima==='lluvia'`, con dos nuevos envoltorios de `pinta3D` (`p29ll`, `p29nu`); comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN.
- Resplandor de las hogueras en el suelo de la noche de los pozos: `creaRes29`/`resTick29` (quinto envoltorio de `pinta3D`, `p29re`) coloca un resplandor cálido y pulsante en el suelo sobre cada hoguera de `fue29`, visible de noche y desvanecido al alba con `hora31`; comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN.
- Vapor dorado del brocal del pozo al amanecer: `creaVapor29`/`vaporTick29` (sexto envoltorio de `pinta3D`, `p29v`) con 14 sprites dorados que suben desde el brocal de `ns.pozo` y se desvanecen en anillo, solo durante el acto `amanece` (o `hora31` entre 6.0 y 6.4); comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN.
- Niebla baja del alba en la noche de los pozos: `creaNiebla29`/`nieblaTick29` (séptimo envoltorio de `pinta3D`, `p29n`) con 22 jirones dorados que se arrastran despacio alrededor de la cámara y se disipan en cuanto sube el sol; comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN.
- Pilares de luz del alba en la noche de los pozos: `creaPilar29` y `pilarTick29` (envoltorio de `pinta3D`, `p29pi`) con 4 sprites aditivos verticales sobre el pozo y los tres barrios, visibles entre las horas 5.85 y 6.36 y desvanecidos con el sol; comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN.
- Vía Láctea en las noches claras: `creaViaLactea29` y `viaLacteaTick29` (envoltorio de `pinta3D`, `p29vl`) con 360 puntos aditivos en banda que sigue a la cámara, visibles solo con `uNoc` alto y `clima==='claro'`, titilando y apagándose al alba; comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN (menú, noche de los pozos cinco actos, campaña, paneles, guardado).
- Rocío dorado al amanecer en la noche de los pozos: comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN.
- Murciélago nocturno en la noche de los pozos: `creaMurci29` y `murciTick29` (último envoltorio de `pinta3D`, `p29mu`) con un sprite de silueta de murciélago que cruza el cielo batiendo las alas en diagonal y se desvanece antes del alba; comprobado con `herramientas/comprobar.sh`: RESULTADO BIEN.
