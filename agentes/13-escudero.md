# Agente 13: Escudero y juramentos

## Misión del gran salto (va primero)
- [x] La noche de los pozos. El escudero trabaja: va y viene del pozo y te trae flechas, agua y vendas cuando te faltan. Se le ve correr, avisa con una frase y se le puede proteger.

## Tus archivos (no toques otros)
- src/29-esquiva-y-replica-gente-con.js

## Encargos, por orden
- [x] El escudero avisa una vez cuando estés malherido o sin aliento, con una frase útil.
- [x] Al jurar algo, dejar claro qué se gana, qué se pierde y cuántos días quedan.
- [x] Busca en tus archivos algo que el jugador no entienda o que se quede soso, y mejóralo de forma que se note.
- [x] En La noche de los pozos, el escudero avisa en pantalla cuando cae un barrio y cuando aparece o cae el Cabeza.
- [x] En La noche de los pozos, si el pozo baja de la mitad, el escudero corre a avisarte junto al pozo con una frase de apuro que se vea en pantalla.
- [x] En La noche de los pozos, si se pierde el pozo, el escudero deja de correr al pozo y se queda junto a ti con un aviso en pantalla.
- [x] En La noche de los pozos, cuando amanece, el escudero dice una frase distinta según si el pozo aguantó o se perdió.

- [x] En La noche de los pozos, al entregar ayuda el escudero suelta una chispa dorada visible sobre el jugador.
- [x] En batalla normal, el escudero grita una frase cuando el jugador sube de nivel (letra sobre él).
- [x] En batalla normal, al empezar, el escudero se presenta con una frase sobre él y un cuerno corto.
- [x] En batalla normal, el escudero suelta una frase de ánimo sobre el jugador cuando el jugador mata a un enemigo con nombre.
- [x] En La noche de los pozos, el escudero grita un aviso cuando el jugador queda sin aliento.
- [x] En batalla normal, el escudero grita una frase y suelta una chispa azul cuando el jugador esquiva con éxito.
- [x] En batalla normal, el escudero suelta una frase y un cuerno cuando el jugador hace una parada en el último instante.
- [x] En La noche de los pozos, cuando el Cabeza se le acerca al escudero que está fuera del pozo, este se esconde y corre a tu lado gritando «¡Rescatame, mi señor!», con chispa y cuerno; si el Cabeza se aleja, vuelve al pozo.
- [x] En La noche de los pozos, cuando el escudero vuelve al pozo tras ayudarte, suelta una frase de regreso y el brocal se enciende un instante, para ver que ya está en su ruta.

- [x] En La noche de los pozos, cuando el escudero sale del pozo hacia ti, suelta una frase de salida y una chispa azul sobre el pozo.
- [x] En batalla normal, el escudero suelta una frase y una chispa roja cuando el jugador recibe un golpe que le deja por debajo del 30 % de vida.
## Notas
- Aviso del escudero en batalla: una vez con menos del 30 % de vida («Venda o retírate») y una vez con menos de 12 de aliento («No esquives ni corras»), con letra sobre el jugador y cuerno.
- Escudero en La noche de los pozos: figura h_escud que va y viene del pozo trayendo vendas, aliento y flechas cuando faltan; avisa con frases.
- Juramento: panel muestra Ganas/Pierdes y días restantes; aviso al jurar.
- Panel del escudero: ahora muestra cuántas batallas le faltan para subir de rango y a qué rango.
- Escudero en La noche de los pozos: avisa también al caer un barrio, al entrar el Cabeza y cuando el Cabeza cae/huye.
- Escudero en La noche de los pozos: al bajar el pozo del 50 % avisa con apuro y sale a socorrerte.
- Escudero en La noche de los pozos: si el pozo se pierde, avisa y se queda guardándote en vez de volver al pozo.
- Escudero en La noche de los pozos: al entregar ayuda suelta chispa dorada sobre el jugador.
- Escudero en batalla: al matar a un jefe suelta frase sobre él y cuerno.
- Escudero en batalla: al parar en el último instante grita frase sobre él y suena cuerno.
- Escudero en La noche de los pozos: si el Cabeza se le acerca y está fuera del pozo, huye hasta ti gritando y, cuando se aleja, vuelve a su ruta; comprobado RESULTADO BIEN.
- Escudero en La noche de los pozos: al salir del pozo hacia ti suelta chispa azul sobre el brocal; RESULTADO BIEN.
- Escudero en batalla normal: el primer golpe que deja al jugador bajo el 30 % de vida, el escudero grita «¡Venda o retírate, mi señor!» con letra sobre él y chispa roja; Resultado bien.
