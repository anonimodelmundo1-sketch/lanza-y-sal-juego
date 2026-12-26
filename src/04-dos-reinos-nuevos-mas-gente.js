/* Lanza y Sal: dos reinos nuevos, más gente de guerra, jefes con nombre, armas y compañeros */
/* ---------- los Jarls del Hierro y el Kanato de Ceniza ---------- */
F.jarl={n:'Jarlía del Hierro',c:'#4a5f9c',d:'#222e55',l:'#93a6dc'};F.kanato={n:'Estepa de Ceniza',c:'#6f7f34',d:'#374016',l:'#b5c56a'};
LAF.jarl='la Jarlía del Hierro';LAF.kanato='la Estepa de Ceniza';NAC.push('jarl','kanato');Object.assign(ESP,{jarl:'hachero',kanato:'ponzonero',jugador:'tirador'});
REY.jarl='Jarl Hrodgar Manorroja';REY.kanato='Kan Temur Ceniza';REY.jugador='Tú';
LORD.garza.push('Martín Sotomar');LORD.ocre.push('Casto Rivel');LORD.espino.push('Nieves Arbas');
LORD.jarl=['Sigrun Halla','Ketil Ojofrío','Bjarne Tres Dedos','Ulf Quillarrota'];LORD.kanato=['Altani Sur','Boroc Tul','Esen Daga','Qara Bator'];
/* desde el 13: los índices viejos no se mueven, así valen las partidas guardadas */
for(const[n,k,f,x,y,m]of[
 ['Hierroalto','c','jarl',1950,150,{hierro:.58,vino:1.5,pano:1.3}],['Puerto Runa','c','jarl',2640,175,{aceite:.62,grano:1.35,sal:1.3}],
 ['La Quilla','v','jarl',1540,330,{aceite:.7,datiles:1.4}],['Los Arenques','v','jarl',2850,390,{sal:.7,grano:1.3}],
 ['Ordu Negra','c','kanato',2790,1440,{pano:.6,hierro:1.5,cobre:1.3}],['Kara Sal','c','kanato',2060,1810,{sal:.55,datiles:.75,vino:1.5}],
 ['Las Yurtas','v','kanato',2860,1770,{pano:.65,grano:1.4}],['Vado Largo','v','kanato',2550,1790,{datiles:.6,aceite:1.35}],['Salinas del Alba','c','ocre',3620,600,{sal:.55,vino:1.4,pano:1.25}],['Valdehierro','c','libre',3400,1520,{hierro:.55,cobre:.6,grano:1.25}],['Puerto Ceniza','c','garza',560,2420,{vino:.62,aceite:.7,hierro:1.35}],['Monteagrio','c','espino',1900,2440,{pano:.64,cobre:1.4,sal:1.4}],['Hoya Honda','v','ocre',3140,900,{sal:.7,vino:1.3}],['Los Tiznados','v','ocre',3920,1090,{hierro:.7,datiles:1.3}],['Encinar Viejo','v','libre',2980,1990,{grano:.6,cobre:1.3}],['Las Majadas','v','espino',1430,2230,{pano:.7,sal:1.35}],['Carboneros','v','garza',960,2570,{aceite:.75,hierro:1.3}],['Vado Lobero','v','espino',2460,2330,{datiles:.65,vino:1.3}],['El Fin del Camino','v','libre',3740,2360,{cobre:.7,pano:1.4}]])TW.push({n,k,f,x,y,m});
ROADS.push([15,1],[15,13],[13,9],[13,2],[2,14],[14,16],[17,3],[17,19],[19,20],[20,18],[18,5],[18,10],[2,25],[25,21],[21,26],[26,22],[25,22],[22,27],[27,3],[27,30],[30,24],[24,28],[28,5],[28,29],[29,23],[23,4],[22,31],[31,27]);
for(const[n,x,y]of[['Nido de Buitres',180,1760],['Salinas Muertas',1180,1810],['El Barco Varado',1680,520],['Boca del Oso',3360,330],['Barranco de las Cruces',3700,1040],['Horno de los Huesos',4010,1880],['Sima del Ermitaño',1200,2040],['Los Corrales Hundidos',2700,2560]])GU.push({n,x,y});
LAIR.push([3300,420],[3900,420],[3060,1300],[3700,1500],[4040,1240],[3300,1840],[3900,2100],[3480,2520],[2820,2500],[2180,2160],[1640,2420],[1180,2420],[760,2280],[220,2200],[1500,2680],[200,1650],[1650,560],[2250,1600],[2700,700],[1000,1800],[2300,250]);

/* ---------- tropas nuevas ---------- */
Object.assign(T,{
 bondi:{n:'Bondi',hp:76,dmg:22,dt:'c',arm:6,spd:94,reach:58,cd:1.05,p:2.3,sal:3,cu:40,xp:36,up:['huscarle','hachero','doncella','berserker'],es:80,bl:.34,k:{t:'cuero',h:2,w:'hacha',s:'redondo',barba:'#8a5a34'}},
 huscarle:{n:'Huscarle',hp:142,dmg:43,dt:'c',arm:18,spd:88,reach:80,cd:1.25,p:6.8,sal:11,cu:170,bl:.3,per:.85,con:'quiebra',k:{t:'malla',h:2,w:'hacha',capa:'#3b4a78',barba:'#a34d22'}},
 berserker:{n:'Berserker',hp:122,dmg:34,dt:'c',arm:1,spd:114,reach:62,cd:.9,p:5.4,sal:8,cu:120,per:.7,con:'furia',k:{t:'tela',h:-1,w:'hacha',tin:'#5a4636',barba:'#8a5a34'}},
 hachero:{n:'Lanzador de hachas',hp:82,dmg:40,dt:'c',arm:7,spd:100,reach:58,cd:1.9,p:4.4,sal:7,cu:95,rng:230,am:5,pr:'hachuela',es:70,bl:.3,k:{t:'cuero',h:2,w:'hacha',s:'redondo'}},
 doncella:{n:'Doncella de escudo',hp:104,dmg:30,dt:'c',arm:12,spd:106,reach:62,cd:.82,p:5.8,sal:9,cu:140,es:130,bl:.65,per:.95,con:'duelo',k:{t:'malla',h:1,w:'espada',s:'redondo',mujer:1,pelo:'#c89b5a'}},
 escaldo:{n:'Escaldo',hp:98,dmg:24,dt:'c',arm:12,spd:94,reach:60,cd:1.15,p:5,sal:9,cu:140,es:90,bl:.45,con:'mando',k:{t:'malla',h:-1,w:'espada',s:'redondo',capa:'#4a5f9c',barba:'#8b857f'}},
 estepario:{n:'Estepario',hp:66,dmg:20,dt:'p',arm:5,spd:102,reach:86,cd:1.15,p:2.2,sal:3,cu:40,xp:36,up:['nokor','lacero','ponzonero','tambor'],es:60,bl:.28,k:{t:'cuero',h:0,w:'lanza',s:'redondo'}},
 nokor:{n:'Nokor',hp:102,dmg:27,dt:'p',arm:11,spd:230,reach:62,cd:1.6,p:6.8,sal:12,cu:200,xp:170,up:['keshig'],m:120,rng:480,am:32,pr:'flecha',bl:.15,per:.85,k:{t:'laminas',h:1,w:'arco',co:2}},
 keshig:{n:'Keshig',hp:148,dmg:44,dt:'p',arm:25,spd:216,reach:106,cd:1.2,p:9.4,sal:18,cu:340,m:190,es:90,bl:.3,per:.9,k:{t:'laminas',h:2,w:'lanza',s:'redondo',co:0,b:1,capa:'#6f7f34'}},
 lacero:{n:'Lacero',hp:84,dmg:20,dt:'c',arm:6,spd:230,reach:66,cd:2.7,p:5.4,sal:9,cu:140,m:95,rng:210,am:5,pr:'lazo',bl:.1,per:.7,k:{t:'cuero',h:0,w:'alfanje',co:1}},
 ponzonero:{n:'Arquero de ponzoña',hp:62,dmg:18,dt:'p',arm:3,spd:100,reach:46,cd:1.9,p:4,sal:6,cu:85,rng:560,am:26,pr:'flecha',con:'veneno',k:{t:'tela',h:0,w:'arco',tin:'#55602c'}},
 tambor:{n:'Tamborilero',hp:88,dmg:18,dt:'g',arm:7,spd:96,reach:54,cd:1.3,p:4.4,sal:8,cu:120,bl:.2,con:'mando',k:{t:'cuero',h:0,w:'maza',capa:'#b5c56a'}},
 curandero:{n:'Cirujano de campo',hp:70,dmg:14,dt:'g',arm:5,spd:104,reach:52,cd:1.3,p:4,sal:9,cu:140,bl:.2,con:'cura',k:{t:'tela',h:0,w:'maza',tin:'#e3d9c4',capa:'#a3263a'}},
 escolta:{n:'Guardia de honor',hp:136,dmg:33,dt:'p',arm:22,spd:92,reach:92,cd:1,p:7,sal:12,cu:190,es:170,bl:.6,per:.95,con:'escolta',k:{t:'laminas',h:3,w:'lanza',s:'largo',capa:'#c9a24a'}},
 segador:{n:'Segador',hp:74,dmg:30,dt:'c',arm:2,spd:98,reach:100,cd:1.3,p:3,sal:4,cu:55,bl:.1,con:'barre',k:{t:'tela',h:0,w:'alabarda',tin:'#7b6a45'}},
 monje:{n:'Monje guerrero',hp:110,dmg:33,dt:'g',arm:8,spd:100,reach:66,cd:1.05,p:5.2,sal:6,cu:110,bl:.4,per:.85,con:'fanatico',k:{t:'cuero',h:-1,w:'mangual',tin:'#6a5a48',capa:'#d8cdb8'}},
 veterano:{n:'Veterano de dos guerras',hp:132,dmg:36,dt:'c',arm:20,spd:92,reach:64,cd:.92,p:7.2,sal:12,cu:200,es:150,bl:.6,per:1.05,con:'duelo',k:{t:'laminas',h:2,w:'espada',s:'adarga',barba:'#8b857f'}},
 ballestam:{n:'Ballestero montado',hp:90,dmg:44,dt:'p',arm:12,spd:214,reach:60,cd:3.4,p:6.2,sal:11,cu:180,m:110,rng:420,am:16,pr:'virote',bl:.1,k:{t:'malla',h:4,w:'ballesta',co:3}},
 cuatrero:{n:'Cuatrero',hp:64,dmg:19,dt:'p',arm:3,spd:226,reach:94,cd:1.25,p:3,m:75,bl:.08,k:{t:'tela',h:0,w:'lanza',co:1}},
 pirata:{n:'Pirata de la ría',hp:70,dmg:23,dt:'c',arm:3,spd:110,reach:60,cd:.9,p:2.8,es:0,bl:.3,per:.65,rng:200,am:1,pr:'hachuela',k:{t:'tela',h:-1,w:'alfanje',tin:'#4d5f6b'}},
 verdugo:{n:'Verdugo de la Balanza',hp:168,dmg:52,dt:'c',arm:18,spd:86,reach:92,cd:1.6,p:8.4,per:.85,con:'barre',k:{t:'laminas',h:4,w:'montante',tin:'#26272e',capa:'#7a1f2d'}},
 cuchillo:{n:'Cuchillo de la Balanza',hp:66,dmg:24,dt:'c',arm:5,spd:128,reach:50,cd:.68,p:4.2,bl:.3,per:1,con:'acecha',ven:1,k:{t:'cuero',h:0,w:'espada',tin:'#2a2b32',capa:'#17181d'}},
 boticario:{n:'Boticario de la Balanza',hp:64,dmg:14,dt:'g',arm:6,spd:94,reach:50,cd:2.9,p:5,rng:290,am:6,pr:'tinaja',per:.75,con:'fuego',k:{t:'cuero',h:4,w:'maza',tin:'#33343c'}}});
T.leva.up.push('segador');T.guardia.up.push('escolta','veterano');T.espadachin.up.push('veterano');T.arquero.up.push('curandero');T.jabalinero.xp=160;T.jabalinero.up=['ballestam'];T.lacero.xp=150;T.lacero.up=['nokor'];T.mangualero.xp=100;T.mangualero.up=['monje'];T.segador.xp=60;T.segador.up=['alabardero'];
Object.assign(INFO,{bondi:'hombre libre con hacha y escudo',huscarle:'su hacha parte escudos y tumba a quien hay detrás',berserker:'cuanto más herido, más rápido y más fuerte. No huye',hachero:'dos o tres hachas al aire antes de chocar',doncella:'para, contesta y busca a tus mejores guerreros',escaldo:'canta, y los suyos no retroceden',estepario:'ligero y rápido, siempre junto a los jinetes',nokor:'dispara al galope y nunca se deja alcanzar',keshig:'la guardia pesada del Kan',lacero:'su lazo te arranca de la silla',ponzonero:'la flecha hace poco; el veneno, el resto',tambor:'a su compás todos corren más y se cansan menos',curandero:'levanta a los heridos en mitad de la batalla',escolta:'no se separa de su señor',segador:'guadaña enderezada: corta a tres de una vez',monje:'reza con el mangual. No conoce la retirada',veterano:'lo ha visto todo y sigue vivo por algo',ballestam:'un virote pesado desde la silla',cuatrero:'roba caballos y sabe usarlos',pirata:'un hacha al aire y encima con el alfanje',verdugo:'cada tajo alcanza a tres',cuchillo:'hoja envenenada por la espalda',boticario:'tinajas de brea desde más lejos'});
Object.assign(PROPIA,{jarl:['huscarle','berserker','bondi','doncella','escaldo'],kanato:['estepario','lacero','nokor','tambor','keshig'],jugador:['alabardero','espadachin','sargento','hombrearmas','veterano']});
PROPIA.garza.push('escolta');PROPIA.ocre.push('ballestam');PROPIA.espino.push('segador');PROPIA.balanza.push('cuchillo','verdugo');PROPIA.libre.push('veterano','curandero');
MANO.hachuela=500;MANO.lazo=430;
/* huestes: cada reino pesa de una manera */
{const v=refFx;refFx=(f,d)=>{const q=v(f,d);q.curandero=d>.45?1+d:0;q.escolta=d>.35?1+d*2:0;if(d>.6)q.veterano=d*1.6;
 if(f=='jarl')Object.assign(q,{jinete:0,coraza:0,bondi:RI(5,8)+d*6,huscarle:RI(1,2)+d*6,berserker:RI(1,2)+d*4,infante:RI(2,4)});
 if(f=='kanato')Object.assign(q,{infante:RI(1,3),coraza:0,guardia:RI(0,2),estepario:RI(4,7)+d*3,nokor:RI(2,3)+d*6,flechero:RI(2,4)+d*2,lacero:RI(1,2)+d*2.4,keshig:d>.4?d*4:0});
 if(f=='ocre')q.ballestam=d>.4?d*2:0;if(f=='espino')q.segador=RI(1,3);if(f=='garza')q.escolta=(q.escolta||0)+1;return q}}
BANDAS.push(['Piratas de la ría',1,{pirata:.5}],['Cuatreros',3,{cuatrero:.4}],['Segadores sin campo',9,{segador:.5,campesino:.3}],['Saqueadores del hielo',14,{bondi:.35,berserker:.2,hachero:.12}],['Jinetes sin kan',17,{estepario:.2,flechero:.2,lacero:.14}],['Monjes expulsados',22,{monje:.4,curandero:.06}],['Vieja guardia sin paga',30,{veterano:.3,escolta:.1,ballestam:.1}]);

/* ---------- jefes con nombre: cada uno, su maña y su botín ---------- */
const jefeT=(n,x,k)=>Object.assign({n,jefe:1,hero:1,per:1.05,bl:.5,cd:.95,arm:16,spd:104,reach:66,p:12,hp:260,dmg:38,dt:'c'},x,{k:Object.assign({t:'malla',h:2,piel:1},k)});
Object.assign(T,{
 j_garduna:jefeT('La Garduña',{hp:190,dmg:30,arm:8,spd:130,reach:54,cd:.6,con:'acecha',ven:1,p:9,frase:{i:'Ya os tengo en la mira.',c:'No esperaba un corte aquí.',v:'La mira no falla.'}},{t:'cuero',h:0,w:'espada',mujer:1,pelo:'#1d1412',capa:'#2b2230',tin:'#332a3a'}),
 j_molino:jefeT('Ramiro Muela, el Molino',{hp:380,dmg:54,arm:14,spd:84,reach:84,cd:1.5,dt:'g',con:'quiebra',bl:.1,frase:{i:'A romper rodillas.',c:'La rueda se ha detenido.',v:'La rueda sigue.'}},{t:'laminas',h:-1,w:'maza',barba:'#3b2417'}),
 j_tuerta:jefeT('Oria la Tuerta',{hp:200,dmg:46,dt:'p',arm:10,reach:50,cd:1.1,rng:760,am:60,pr:'flecha',con:'veneno',frase:{i:'Desde donde no me ven.',c:'La vista me falla.',v:'Ni la viste venir.'}},{t:'cuero',h:1,w:'arco',mujer:1,pelo:'#a34d22'}),
 j_fraile:jefeT('Fray Cenizo',{hp:320,dmg:42,dt:'g',arm:9,reach:70,con:'furia',bl:.3,frase:{i:'Penitencia os espera.',c:'Perdonad...',v:'Penitencia cumplida.'}},{t:'cuero',h:-1,w:'mangual',barba:'#8b857f',tin:'#5a5148',capa:'#d8cdb8'}),
 j_centauro:jefeT('El Centauro',{hp:240,dmg:46,dt:'p',arm:20,spd:232,reach:108,m:260,p:15,cd:1.05,frase:{i:'Ninguna yegua se me escapa.',c:'Caigo... del caballo.',v:'Otro a pie.'}},{t:'laminas',h:3,w:'lanza',co:0,b:1,capa:'#a11f36'}),
 j_gemela:jefeT('Dos Filos',{hp:230,dmg:40,arm:12,spd:120,reach:72,cd:.62,con:'duelo',bl:.75,per:1.25,frase:{i:'Uno por cada uno.',c:'También a mí, después de rendirme.',v:'El segundo es gratis.'}},{t:'malla',h:1,w:'alfanje',capa:'#c9a24a'}),
 j_corona:jefeT('El Rey Sin Corona',{hp:440,dmg:50,arm:24,spd:108,reach:90,p:20,con:'barre',per:1.15,frase:{i:'Sin corona, pero con filo.',c:'El trono era de otro.',v:'El trono espera.'}},{t:'laminas',h:3,w:'montante',capa:'#d6a52e',barba:'#3b2417'}),
 j_hielo:jefeT('Ragna Rompequillas',{hp:420,dmg:52,arm:18,spd:112,reach:82,p:20,con:'furia',per:1.1,frase:{i:'Rompequillas no perdona.',c:'El hielo se rompe.',v:'El hielo no llora.'}},{t:'malla',h:2,w:'hacha',mujer:1,pelo:'#c89b5a',capa:'#93a6dc'}),
 j_profeta:jefeT('El Profeta de Ceniza',{hp:400,dmg:46,dt:'g',arm:14,spd:104,reach:76,p:20,con:'mando',per:1.05,frase:{i:'La ceniza os cubrirá.',c:'No profetizaba esto.',v:'Ceniza sobre ceniza.'}},{t:'laminas',h:-1,w:'maza',barba:'#8b857f',tin:'#d8cdb8',capa:'#e8ddcb'}),
 j_albacea:jefeT('La Albacea',{hp:380,dmg:44,arm:22,spd:118,reach:70,cd:.72,p:20,con:'duelo',ven:1,per:1.25,frase:{i:'Vengo por lo que os queda.',c:'Heredero... no soy.',v:'Heredero: vos.'}},{t:'laminas',h:4,w:'espada',mujer:1,tin:'#26272e',capa:'#7a1f2d'})});
const JEFES={garduna:{l:'ha vaciado tres postas en un mes',u:'u_colmillo',a:{degollador:.4,bandido:.5}},molino:{l:'cobra peaje rompiendo rodillas',u:'u_muela',a:{quebrantahuesos:.3,mangualero:.2,bandido:.4}},tuerta:{l:'mata a los correos desde donde nadie la ve',u:'u_tejo',a:{hondero:.3,arquerolargo:.2,bandido:.4}},fraile:{l:'quema graneros y lo llama penitencia',u:'u_letania',a:{penitente:.4,monje:.25,campesino:.2}},centauro:{l:'roba yeguadas enteras a plena luz',u:'u_cometa',a:{cuatrero:.4,batidor:.3,jabalinero:.15}},gemela:{l:'ha matado a once en duelo, y a dos después de rendirse',u:'u_gemela',a:{espadachin:.35,veterano:.15,bandido:.4}}};

/* ---------- armas y pertrechos ---------- */
Object.assign(G,{
 bastarda:{n:'Espada bastarda',s:'arma',dmg:46,dt:'c',reach:78,cd:.6,arc:2,pr:980,w:'montante',st:12},estoque:{n:'Estoque',s:'arma',dmg:36,dt:'p',reach:80,cd:.44,arc:.6,pr:760,w:'espada',st:8},
 mangual:{n:'Mangual',s:'arma',dmg:40,dt:'g',reach:62,cd:.7,arc:1.6,pr:560,w:'mangual',st:12},horca:{n:'Horca de labranza',s:'arma',dmg:22,dt:'p',reach:98,cd:.62,arc:.6,pr:45,w:'horca',st:9},
 alabarda:{n:'Alabarda',s:'arma',dmg:52,dt:'c',reach:104,cd:.92,arc:1.7,pr:1100,w:'alabarda',st:15,big:1,rom:1.8},hachadanesa:{n:'Hacha de huscarle',s:'arma',dmg:60,dt:'c',reach:78,cd:.86,arc:2,pr:1300,w:'hacha',st:16,big:1,rom:2.6},
 arcoestepa:{n:'Arco de estepa',s:'arco',dmg:50,pr:940,w:'arco',vel:880,am:36},arcolargo:{n:'Arco largo de tejo',s:'arco',dmg:60,pr:1350,w:'arco',vel:940,am:28},arbalesta:{n:'Arbalesta de acero',s:'arco',dmg:104,pr:1900,w:'ballesta',vel:1080,am:16,rec:3.1},jabalinas:{n:'Carcaj de jabalinas',s:'arco',dmg:74,pr:640,w:'venablo',vel:600,am:9},
 rodelahierro:{n:'Rodela de hierro',s:'escudo',v:.88,hp:200,pr:560,f:'redondo'},pavesroble:{n:'Pavés de roble',s:'escudo',v:.97,hp:360,pr:1500,f:'largo'},
 yelmo:{n:'Yelmo cerrado',s:'casco',v:18,pr:2100,h:3},placas:{n:'Arnés de placas',s:'cuerpo',v:34,pr:3900,t:'laminas'},brigantina:{n:'Malla con petos',s:'cuerpo',v:22,pr:1400,t:'malla'},
 estepero:{n:'Caballo de estepa',s:'montura',spd:362,hp:105,pr:1100,co:2},garanon:{n:'Garañón de guerra',s:'montura',spd:318,hp:260,pr:3600,co:0,b:1},
 u_colmillo:{n:'Colmillo de la Garduña',s:'arma',dmg:40,dt:'c',reach:64,cd:.34,arc:1.9,pr:2600,w:'espada',st:7,uni:1,ven:1},u_muela:{n:'La Muela',s:'arma',dmg:58,dt:'g',reach:66,cd:.68,arc:1.8,pr:2800,w:'maza',st:14,uni:1,rom:3},
 u_tejo:{n:'Tejo de la Tuerta',s:'arco',dmg:72,pr:3000,w:'arco',vel:980,am:40,uni:1},u_letania:{n:'Letanía',s:'arma',dmg:54,dt:'g',reach:72,cd:.62,arc:1.9,pr:2700,w:'mangual',st:11,uni:1},
 u_cometa:{n:'Cometa, yegua del Centauro',s:'montura',spd:385,hp:210,pr:4200,co:3,uni:1},u_gemela:{n:'Gemela',s:'arma',dmg:48,dt:'c',reach:76,cd:.4,arc:2.2,pr:3000,w:'alfanje',st:8,uni:1},
 u_corona:{n:'Yelmo del Rey Sin Corona',s:'casco',v:24,pr:4000,h:3,uni:1},u_quilla:{n:'Rompequillas',s:'arma',dmg:78,dt:'c',reach:88,cd:.78,arc:2.3,pr:4600,w:'hacha',st:15,big:1,rom:3.4,uni:1},
 u_ceniza:{n:'Coraza de la Ceniza',s:'cuerpo',v:42,pr:5200,t:'laminas',uni:1},u_testamento:{n:'Testamento',s:'arma',dmg:54,dt:'c',reach:80,cd:.42,arc:2,pr:4800,w:'espada',st:8,uni:1,ven:1}});
Object.assign(PROF,{pica:'Lanza',alabarda:'Lanza',horca:'Lanza',mangual:'Hacha y maza'});
Object.assign(SK,{escudo:['Escudo','+12 % de resistencia del escudo'],atletismo:['Atletismo','+3 % de velocidad a pie'],saqueo:['Saqueo','+8 % de botín en doblas'],instruccion:['Instrucción','la tropa gana experiencia cada día'],ingenio:['Ingeniería','las máquinas de sitio se acaban antes'],labia:['Persuasión','más prisioneros se unen y mejor trato con los nobles']});

/* ---------- compañeros nuevos ---------- */
Object.assign(CO,{
 yusra:{n:'Yusra Tamar',a:'Media Luna',rol:'Arquera montada',bon:'+12 % de daño para tus tiradores',pr:540,u:{hp:112,dmg:36,dt:'p',arm:10,spd:234,reach:60,cd:1.35,p:7,m:130,rng:520,am:44,pr:'flecha',bl:.2,k:{t:'cuero',h:0,w:'arco',co:2,piel:3,pelo:'#1d1310',mujer:1}},frase:'En mi tierra se aprende a disparar antes que a mentir. Aquí veo que es al revés.'},
 haldor:{n:'Haldor Brekke',a:'el Puente',rol:'Maestro de armas',bon:'+8 % de daño para tu infantería',pr:580,u:{hp:172,dmg:44,dt:'c',arm:18,spd:94,reach:80,cd:1.05,p:8,bl:.35,k:{t:'malla',h:2,w:'hacha',piel:0,pelo:'#a34d22',barba:'#a34d22'}},frase:'Una vez defendí un puente yo solo. No era un puente importante, pero nadie más quiso.'},
 zaida:{n:'Zaida Conde',a:'Poleas',rol:'Ingeniera',bon:'Las máquinas de sitio se acaban en menos días',pr:470,u:{hp:92,dmg:48,dt:'p',arm:9,spd:92,reach:48,cd:2.6,p:5,rng:640,am:26,pr:'virote',k:{t:'cuero',h:4,w:'ballesta',piel:2,pelo:'#2a1d18',mujer:1}},frase:'Toda muralla es una pregunta mal hecha. Yo traigo la respuesta en cuatro carros.'},
 martin:{n:'Fray Martín',a:'Sin Voto',rol:'Capellán',bon:'+6 de moral, y nadie deserta por hambre o paga',pr:340,u:{hp:130,dmg:32,dt:'g',arm:10,spd:96,reach:66,cd:1,p:5,bl:.4,k:{t:'cuero',h:-1,w:'mangual',piel:1,barba:'#8b857f',tin:'#6a5a48'}},frase:'Me echaron por beber, por pelear y por preguntar. Lo de preguntar fue lo que no perdonaron.'}});
for(const k of['yusra','haldor','zaida','martin'])T['h_'+k]=Object.assign({n:CO[k].n,hero:1,sal:0},CO[k].u);

/* ---------- conductas nuevas ---------- */
const LOCO=c=>c=='fanatico'||c=='furia';
{const v=conducta;conducta=function(u,t,e,d,ea){const C=t.con,ir=(X,Y,k)=>{const a=Math.atan2(Y-u.y,X-u.x);u.a=d<220?ea:a;return[Math.cos(a)*u.spd*k,Math.sin(a)*u.spd*k]};
 if(C=='cura'&&d>120){/* detrás de la línea, hacia el herido más cercano */if(!u.pac2||u.pac2.dead||u.pac2.rout||u.pac2.hp>u.pac2.max*.8||!(u.pb>B.t)){let b=null,m=900;for(const o of B.u)if(o!=u&&o.side==u.side&&!o.dead&&!o.rout&&o.hp<o.max*.72){const D=hyp(o.x-u.x,o.y-u.y);if(D<m){m=D;b=o}}u.pac2=b;u.pb=B.t+2}if(u.pac2&&hyp(u.pac2.x-u.x,u.pac2.y-u.y)>46)return ir(u.pac2.x,u.pac2.y,1.05);if(d<520*B.E.fd){u.a=ea;return[0,0]}}
 if(C=='escolta'&&d>150){const j=u.amo&&!u.amo.dead?u.amo:u.amo=B.u.find(o=>o.side==u.side&&!o.dead&&(o.pl||o.k&&T[o.k].jefe)&&!o.fuera);if(j){const a=(u.id%6)*TAU/6,X=j.x+Math.cos(a)*74,Y=j.y+Math.sin(a)*74,D=hyp(X-u.x,Y-u.y);if(D>60)return ir(X,Y,D>240?1.12:.95);if(d>300){u.a=ea;return[0,0]}}}
 return v(u,t,e,d,ea)}}
/* cada poco: furia, curas, tambores y gritos */
const GRITO={jarl:['¡Hierro y sal!','¡A la quilla con ellos!'],kanato:['¡Uraaa!','¡Ceniza, ceniza!'],garza:['¡Garza y honra!'],ocre:['¡La Liga paga!'],espino:['¡Por la espina!'],salteador:['¡La bolsa!','¡A por el del caballo!'],balanza:['¡Todo se cobra!'],jugador:['¡Con el capitán!','¡Aguantad!','¡Cerrad filas!']};
function oficios(){for(const u of B.u){if(u.dead||u.pl||u.rout)continue;const t=T[u.k];
 if(t.con=='furia'){u.d0??=u.dmg;u.v0??=u.spd;const k=1-cl(u.hp/u.max,0,1);u.dmg=u.d0*(1+k*.7);u.spd=u.v0*(1+k*.28);if(k>.5&&!u.fur){u.fur=1;letra(u,'¡Furia!','#ffb070')}}
 else if(t.con=='cura'){if(!(u.stun>0))for(const o of B.u)if(o!=u&&o.side==u.side&&!o.dead&&hyp(o.x-u.x,o.y-u.y)<96&&(o.hp<o.max*.8||o.her?.s>0)){if(!o.pl||!(o.cur2>B.t)){o.hp=Math.min(o.max*.8>o.hp?o.max*.8:o.hp,o.hp+(o.pl?5:9));if(o.her)o.her.s*=.4;if(o.pl){o.cur2=B.t+2;letra(o,'El cirujano te atiende','#bfe6c4')}}break}}
 else if(u.k=='tambor')for(const o of B.u)if(o.side==u.side&&!o.dead&&!o.pl&&Math.abs(o.x-u.x)<420&&Math.abs(o.y-u.y)<420){if(o.fat!=null)o.fat=Math.min(100,o.fat+1.2);if(!o.tmb){o.tmb=1;if(o.v0)o.v0*=1.08;o.spd*=1.08}}
 if(!B.sim&&GRITO[u.f]&&u.tg&&rnd()<.004&&hyp(u.x-P.x,u.y-P.y)<520)letra(u,pick(GRITO[u.f]),u.side?'#ffd0c0':'#ffe9b8')}}
{const v=alfereces;alfereces=function(){v();oficios()}}
/* veneno: sangra aunque el golpe sea pequeño */
const envenena=(e,n,de)=>{if(e.dead||!RH()||e.k&&T[e.k].hero&&rnd()<.5)return;const h=e.her||(e.her={b:0,p:0,s:0});h.s=Math.min(e.pl?3:4.5,h.s+n);h.de={x:de.x,y:de.y,pl:de.pl,bow:de.bow,stun:0};if(e.pl&&!(e.avv>B.t)){e.avv=B.t+4;letra(e,'¡Veneno! Véndate','#c6e07a')}};
{const v=efectoP;efectoP=function(a,e){const tapa=e.blk>0&&(e.pl?e.es:e.es>0);if(a.by?.k&&T[a.by.k]?.con=='veneno'&&a.q=='flecha'&&!tapa)envenena(e,1.1,a.by);
 if(a.q=='lazo'&&!e.dead&&!tapa){if(e.pl&&e.hor){letra(e,'¡Te arrancan de la silla!','#ff9d86');ACC.montar();e.stun=.7;B.shake=9}else if(e.m&&!e.pl){e.stun=Math.max(e.stun,1);e.hh-=30;if(e.hh<=0){caeCaballo(e,T[e.k].k);e.m=0;e.g='inf';e.spd=90*B.E.fv;e.reach=Math.min(e.reach,80*B.E.al);e.pass=0}}else if(!e.dead){e.stun=Math.max(e.stun,.7);const an=Math.atan2(a.by.y-e.y,a.by.x-e.x);e.vx+=Math.cos(an)*360;e.vy+=Math.sin(an)*360;if(e.pl)letra(e,'¡Lazo!','#ff9d86')}}
 return v(a,e)}}
Object.assign(T,{
 vec_hoz:{n:'Vecino con hoz',hp:50,dmg:13,dt:'c',arm:2,spd:92,reach:90,cd:1.5,p:.9,bl:.05,per:1.1,con:'vecino',k:{t:'tela',h:0,w:'alabarda',tin:'#a86430'}},
 vec_horca:{n:'Vecino con horca',hp:46,dmg:11,dt:'p',arm:1,spd:94,reach:104,cd:1.6,p:.8,bl:.04,per:1.1,con:'vecino',k:{t:'tela',h:0,w:'horca',tin:'#7f8a6c'}},
 vec_maza:{n:'Vecino con maza',hp:54,dmg:15,dt:'g',arm:3,spd:90,reach:56,cd:1.7,p:1,bl:.06,per:1.1,con:'vecino',k:{t:'tela',h:-1,w:'maza',tin:'#7a9a48'}}});
Object.assign(INFO,{vec_hoz:'hozea bajo y no deja pasar',vec_horca:'la horca clava desde cerca',vec_maza:'poco alcance, pero el mazo rompe'});
addEventListener('load',()=>{
  alActo((id,ns)=>{
    if(id!='barrios'||!B?.ns||B.ns.v30)return;
    B.ns.v30=1;
    const bar=[0,0,0,1,1,1,2,2],armi=['vec_hoz','vec_horca','vec_maza'];
    const nom30=['Tomas el hornero','Mari la panadera','Gil el carretero','Sancha la hilandera','Blas el hortelano','Ursula la lechera','Roque el hojalatero','Alda la tejedora'];
    const dicho30=['¡Pan y hoz, y a trabajar!','¡Que no falte el pan!','¡Rueda y acero!','¡Hilo y aguja!','¡A podar la mala hierba!','¡A por los ladrones!','¡Tapón y mazo!','¡Punto tras punto!'];
    const mote30=['¡A la hornada!','¡Recién hecho!','¡A la cuneta!','¡Hecho un ovillo!','¡Mala hierba!','¡Se acabó la leche!','¡A golpe de estaño!','¡Trama rasa!'];
    const asombro30=['¡Por los santos!','¡Ha caído!','¡Un golpe y al suelo!','¡Qué golpe le he dado!','¡Por Tomas, abajo!','¡Se rinde el acero!','¡Así se parte!','¡Abajo, tirano!'];
    for(let i=0;i<8;i++){
      const z=B.ns.bar[bar[i]];
      const u=alta([armi[bar[i]],'jugador',0],0,z.x+R(-45,45),cl(z.y+R(-40,40),100,B.h-100),1);
      if(u){u.home30=[z.x,z.y];u.origen30=[z.x,z.y];u.bar30=bar[i];u.nom30=nom30[i];u.barNom30=z.n;u.dicho30=dicho30[i];u.mote30=mote30[i];u.asombro30=asombro30[i];u.agua30=0;letra(u,u.nom30,'#e6cfc4');setTimeout(()=>{if(u&&!u.dead&&!u.rout)letra(u,u.mote30,'#f7c766')},600+i*90)}
    }
    aviso('Los vecinos salen a sus calles: hoz, horca y maza, cada cual defiende su barrio.');
  });
  const VEC30=['vec_hoz','vec_horca','vec_maza'],_ai30=ai;
  ai=function(u,dt){
    if(B?.ns&&VEC30.includes(u.k)&&u.soc30>B.t&&u.tg&&!u.tg.dead&&!u.tg.rout&&hyp(u.tg.x-u.x,u.tg.y-u.y)<650){
      const a=Math.atan2(u.tg.y-u.y,u.tg.x-u.x),d=hyp(u.tg.x-u.x,u.tg.y-u.y);u.a=a;
      if(d>u.reach+24)return[Math.cos(a)*u.spd,Math.sin(a)*u.spd];
      const r30=_ai30(u,dt);
      if(u.dicho30&&!u.di30&&u.tg){u.di30=1;letra(u,u.dicho30,'#ffe9b8')}
      return r30;
    }
    if(B?.ns&&VEC30.includes(u.k)&&(u.ahorro30>B.t||u.home30)&&!u.dead&&!u.rout){
      if(u.ahorro30>B.t){
        if(B.ns.pozo&&!B.ns.pozo.perdido){u.ahorro30=0;u.home30=u.origen30}
        const h=B.ns.pozo;
        if(hyp(u.x-h.x,u.y-h.y)>110){const a=Math.atan2(h.y-u.y,h.x-u.x);u.a=a;return[Math.cos(a)*u.spd,Math.sin(a)*u.spd]}
        const tg=blancoE(u);
        if(tg&&hyp(tg.x-u.x,tg.y-u.y)<u.reach+60)u.tg=tg;else return[0,0];
      }
      const e=u.tg,h=u.home30;
      if(e&&(e.dead||e.rout||hyp(e.x-h[0],e.y-h[1])>(u.fur30>B.t?600:360)))u.tg=null;
      if(!u.tg){
        const d=hyp(h[0]-u.x,h[1]-u.y);
        if(d>110){const a=Math.atan2(h[1]-u.y,h[0]-u.x);u.a=a;return[Math.cos(a)*u.spd,Math.sin(a)*u.spd]}
        const tg=blancoE(u);
        if(tg&&hyp(tg.x-u.x,tg.y-u.y)<u.reach+60)u.tg=tg;else return[0,0];
      }
      for(const o of B.u)if(o!=u&&o.side==u.side&&!o.dead&&!o.rout&&!o.pl&&hyp(o.x-u.x,o.y-u.y)<150&&!(o.an30>B.t)){
        o.an30=B.t+2;
        if(rnd()<.35)letra(o,'¡Ánimo!','#f0e6d2');
      }
      if(B?.ns&&u.side===0&&VEC30.includes(u.k)&&!u.dead&&u.agua30==0){
        const p=B.ns.pozo;
        if(p&&!p.perdido&&hyp(u.x-p.x,u.y-p.y)<60&&u.bar30==null){
          u.agua30=B.t+1.6;letra(u,'¡El agua!','#a9e2ff')
        }
      }
    }
    const r30=_ai30(u,dt);
    if(B?.ns&&u.side===0&&VEC30.includes(u.k)&&!u.dead&&u.dicho30&&!u.di30&&u.tg){u.di30=1;letra(u,u.dicho30,'#ffe9b8')}
    return r30;
  };
  const _d30=dmgTo;
  dmgTo=function(e,raw,from,q){
    const h30=e&&e.hp;
    if(e.side===0&&!e.pl&&e.k&&e.an30>B.t)raw*=0.92;
    if(from&&from.side===0&&from.k&&VEC30.includes(from.k)&&from.fur30>B.t)raw*=1.35;
    const r30=_d30(e,raw,from,q);
    if(e&&e.side===0&&VEC30.includes(e.k)&&e.bar30!=null&&h30>e.max*.5&&e.hp<=e.max*.5&&e.hp>0&&!e.dead&&B?.ns&&!(e.soc30>B.t)){
      const at30=from&&(from.by||from);
      if(at30&&at30.side===1){
        e.soc30=B.t+8;
        letra(e,'¡Socorro en '+e.barNom30+'!','#ffd0a0');
        if(!(B.ns.sos30>B.t)){B.ns.sos30=B.t+5;aviso(e.nom30.split(' ')[0]+' pide ayuda a su barrio.')}
        for(const o of B.u)if(o!=e&&!o.dead&&!o.rout&&o.k&&VEC30.includes(o.k)&&o.bar30===e.bar30&&!o.pl&&hyp(o.x-e.x,o.y-e.y)<520){
          if(!o.tg||o.tg.dead||o.tg.rout||!(o.soc30>B.t)){o.soc30=B.t+8;o.tg=at30}
        }
      }
    }
    return r30;
  };
  const _die30=die;
  die=function(e,from){
    if(e&&e.side===0&&VEC30.includes(e.k)&&e.bar30!=null&&B?.ns&&!B.over){
      let hay=0;
      for(const o of B.u)if(o!=e&&!o.dead&&!o.rout&&o.k&&VEC30.includes(o.k)&&o.bar30===e.bar30){
        o.fur30=B.t+8;hay=1;
        if(!(o.grito30>B.t)){o.grito30=B.t+3;letra(o,'¡Por '+e.nom30.split(' ')[0]+'!','#ffd0a0')}
        if(o.mote30&&!(o.moteD30>B.t)){o.moteD30=B.t+8;setTimeout(()=>{if(o&&!o.dead&&!o.rout)letra(o,o.mote30,'#ffd0a0')},380)}
      }
      if(hay&&!(B.ns.ven30>B.t)){B.ns.ven30=B.t+6;aviso('Los vecinos de '+e.barNom30+' juran vengarle.')}
      aviso(e.nom30+' ('+e.barNom30+') cae en su calle.')
      /* el pozo ya cae: los que quedan dejan su calle y corren a él gritando */
      if(B.ns.pozo&&B.ns.pozo.perdido&&!(B.ns.pozoz30>B.t)){
        B.ns.pozoz30=B.t+6;
        for(const o of B.u)if(o!=e&&!o.dead&&!o.rout&&o.k&&VEC30.includes(o.k)&&o.bar30!=null&&B.ns.bar[o.bar30]&&!B.ns.bar[o.bar30].perdido&&o.home30&&hyp(o.x-o.home30[0],o.y-o.home30[1])<700){
          o.ahorro30=1;o.bar30=null;o.base30=null;o.nom30='';o.barNom30='';o.tg=B.ns.pozo;
          if(!(o.grito30>B.t)){o.grito30=B.t+3;letra(o,'¡Al pozo!','#ffd0a0')}
        }
      }
    }
    if(from&&from.side===0&&VEC30.includes(from.k)&&from.mote30&&B?.ns&&!(from.bur30>B.t)){
      from.bur30=B.t+4;
      letra(from,from.mote30,'#ffd0a0');
      if(from.nom30&&!(B.ns.bur30>B.t)){B.ns.bur30=B.t+5;aviso(from.nom30.split(' ')[0]+' derriba a un enemigo: «'+from.mote30+'»')}
    }
    if(from&&from.side===0&&VEC30.includes(from.k)&&e&&e.k&&T[e.k].jefe&&B?.ns&&!(from.aso30>B.t)){
      from.aso30=B.t+6;
      letra(from,from.asombro30,'#ffe9b8');
      aviso(from.nom30+' derriba a un jefe.')
    }
    return _die30(e,from);
  };
  alActo((id,ns)=>{
    if(id!='amanece'||!B?.ns||B.ns.am30)return;
    B.ns.am30=1;
    const pie=[];
    for(const u of B.u)if(u.side===0&&VEC30.includes(u.k)&&!u.dead&&!u.rout){
      letra(u,u.mote30,'#f7c766');
      pie.push(u.nom30.split(' ')[0]);
    }
    if(pie.length)aviso('Al alba siguen en pie: '+pie.join(', ')+'.');
  });
});

