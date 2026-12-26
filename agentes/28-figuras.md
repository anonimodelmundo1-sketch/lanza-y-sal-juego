# Agente 28: Figuras y movimiento

## Misión del gran salto (va primero)
- [x] La noche de los pozos. El capitán de la Balanza se reconoce de lejos: armadura negra y oro propia, capa, yelmo con balanza y más altura. Al ganar, los tuyos levantan las armas y se abrazan en vez de quedarse quietos.

## Tus archivos (no toques otros)
- src/07-cuerpos-armaduras-armas-y-caballos.js
- src/09-posturas-y-movimiento-cada-figura.js

## Encargos, por orden
- [x] Los soldados quietos no están congelados: respiran, cambian el peso y miran alrededor, cada uno a su ritmo.
- [x] Al caer, cada soldado cae de forma distinta según el golpe y la dirección.
- [x] Un soldado aturdido camina encorvado y con la cabeza gacha tras recibir un golpe.
- [x] Los arqueros apuntan con el arco al enemigo mientras avanzan y lo sostienen antes de soltar.
- [x] Al cargar con lanza o pica, el soldado la baja al frente y el cuerpo se echa hacia adelante hasta el choque.
- [x] Al quedarse sin fuerza en batalla, el soldado apoya las manos en las rodillas y respira antes de volver a moverse.
- [x] Los heridos cojean a la vista: cargan el cuerpo sobre el lado sano, arrastran el pie y, al pararse, se aprietan la herida.
- [x] Al ver huir al enemigo, los tuyos se giran hacia los que se van y los señalan con el arma entre gritos.
- [x] Los soldados que llevan mucho tiempo quietos se estiran los brazos por encima de la cabeza y bostezan antes de volver a la guardia.
- [x] Los soldados, al recibir un golpe cercano, se llevan el antebrazo al rostro y dan un paso atrás.
- [x] Los soldados en fuga corren encorvados con los antebrazos delante del rostro y miran de reojo hacia atrás mientras escapan.
- [x] Los soldados que pasan junto a un compañero caído bajan el arma y se persignan un instante antes de seguir.
- [x] El herido que bebe del agua del pozo se lleva la mano a la frente y echa la cabeza atrás, aliviado, antes de volver a la guardia.
- [x] Cuando el arquero se queda sin flechas, cuelga el arco al pecho y empuña el alfanje hasta recibir más.
- [x] Bajo la lluvia de la batalla, los soldados se encorvan, agachan la cabeza y se cubren con el escudo o la mano libre; al quedarse quietos se sacuden el agua.
- [x] Con la calima, los soldados se pasan el antebrazo por la frente y se abanican con el yelmo mientras esperan.
- [x] Tras una caída, el soldado se sacude el polvo y se toca el casco un instante antes de volver a la guardia.
- [x] Los soldados que reciben una orden de formar se enderezan, juntan los talones y alzan el arma al hombro un instante.
- [x] Los soldados que ven caer a un compañero muy cerca se llevan ambas manos al casco, echan el cuerpo atrás y retroceden un paso con espanto antes de volver a la guardia.
- [ ] Los que esperan en fila golpean el escudo con el puño y gritan cuando el enemigo se acerca.

## Notas
- Soldados quietos: respiro, cambio de peso y mirada alrededor, cada cual a su ritmo (r.se). Código implementado en src/09-posturas-y-movimiento-cada-figura.js:95 con condición `qt` que activa respiración (br), cambio de peso (pw) y mirada (cX, cZ) cuando s<.15 && !m && !mu && D.q<0 && D.k<=0 && !D.bl && !D.muro && !D.pat && !D.vit.
- Caídas: cada cual rueda, queda boca arriba o de lado según la dirección del golpe (mu.d) y su p1,p2,p3.
- Aturdido: joroba más (D.stu*.18), arrastra el pie al caminar (w>.3) y cuelga la cabeza (D.stu*.4).
- Noche de los pozos: el cabecilla de la Balanza lleva arnés negro con guarniciones de oro, capa grana, yelmo con balanza, escudo redondo y 16% más de talla; al vencer, los soldados amigos levantan armas y escudos y las parejas vecinas se giran y se abrazan (armas ocultas) durante el brindis de victoria.
- Arqueros: al caminar o combatir levantan el arco hacia el frente (pre), mantienen la flecha en la cuerda y sueltan la mano con retorno más suave (r.ten).
- Carga lanza/pica: con D.k>0 el arma se baja al frente y el cuerpo se inclina hasta el impacto (09).
- Sin fuerza: con el aguante bajo y sin poder golpear, el soldado se dobla, pone las manos en las rodillas (kn28) y jadea con la cabeza gacha hasta recobrirse (r.ag28, r.u28).
- Heridos: con herida en pierna o brazo (r.hp28,r.hb28 desde u.her) ladean el torso al lado sano, arrastran el pie malo y al pararse se llevan la mano a la herida (fD/fO, armas al hombro si el brazo está herido).
- Huida enemiga: al ver un enemigo en fuga cerca (r.o28), los tuyos giran el cuerpo hacia él (r.ya28), extienden el arma y el puño (r.fu28) y sueltan gritos con burla en bocadillo.
- Estiramiento en reposo: tras varios segundos quieto (r.idle28), el soldado sube los brazos por encima de la cabeza y echa la cabeza atrás (str28), para luego volver a la guardia.
- Golpe cercano: al recibir un impacto cuerpo a cuerpo (e.fl28 desde dmgTo), el soldado sube el antebrazo al rostro, tuerce la cabeza, inclina el cuerpo atrás y arrastra un pie hacia atrás (r.fl28).
- Huida propia: al perder la moral y huir (r.u28.rout), el soldado se encorva (r.hu28), protege el rostro con ambos antebrazos y gira la cabeza de reojo hacia atrás.
- Paso junto a un caído: al acercarse a un compañero muerto (r.cd28x), el soldado baja el arma (Wd hacia el suelo) y se santigua con la mano derecha frente, pecho y hombros durante 1,55 s (r.cd28, cp28) antes de seguir.
- Beber del pozo: herido cuyo hp sube (r.hv28p) se lleva la mano a la frente y echa la cabeza atrás (be28=B.t, 1,6 s) antes de volver a la guardia.
- Arquero sin flechas: al quedarse con am<=0 (r.sv28), pasa a postura de espada con un alfanje que lleva oculto en HB.arm, el arco se le cruza al pecho y la flecha desaparece; al recibir más vuelve al arco.
- Lluvia: con B.o.clima=='lluvia' (r.ll28) todos los de a pie se encorvan, bajan la cabeza y se cubren con el escudo por encima o la mano libre en la nuca; quietos tiemblan y sacuden el agua.
- Caída recuperada: al salir de la caída (wasMu28→lev28=1,35 s) el soldado sube las manos al casco y la cabeza se inclina (poseH, src/09).
- Formar: al cambiar la formación del escuadrón o recibir «formar allí» (r.fk28), el soldado se yergue, junta los talones y alza el arma al hombro durante 1,25 s (r.fm28, ef28 en src/09).
- Espanto por un caído: cada 0,12 s se recogen los compañeros caídos hace menos de 1,5 s (caidL28, e.d28 en src/09); hasta 3 soldados a menos de 2,9 m se llevan ambas manos al casco, echan el torso y la cabeza atrás y dan un paso atrás (r.sch28, sc28) durante 1,7 s, con 6-8,5 s de espera.