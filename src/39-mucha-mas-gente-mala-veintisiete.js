/* Lanza y Sal: mucha más gente mala. Veintisiete oficios nuevos, ocho nombres para temer, bandas mezcladas y víveres de sobra */

const ca12=(o,k)=>Object.assign({hp:90,dmg:28,dt:'c',arm:8,spd:104,reach:62,cd:.95,bl:.25,per:.95,sal:9,cu:110},o,{k:Object.assign({t:'cuero',h:1,w:'espada'},k)}),NU12={
 navajero:ca12({n:'Navajero',hp:58,dmg:21,arm:2,spd:122,reach:46,cd:.55,p:2.2,sal:4,cu:45,bl:.1,con:'sangra'},{t:'tela',h:0,w:'daga',tin:'#4a4a34'}),
 mozo:ca12({n:'Mozo de cuadra',hp:54,dmg:17,dt:'p',arm:1,p:1,sal:2,cu:20,bl:.05,per:.7,con:'caballos'},{t:'tela',h:0,w:'horca'}),
 cabrero:ca12({n:'Cabrero con honda',hp:48,dmg:13,dt:'g',arm:1,p:1.5,sal:3,cu:30,rng:460,am:16,pr:'flecha',per:.8,con:'plomo'},{t:'tela',h:0,w:'arco',tin:'#7b6a45'}),
 minero:ca12({n:'Minero de la sal',hp:94,dmg:31,arm:3,spd:96,cd:1.1,p:3.1,sal:6,cu:70,bl:.1,con:'abolla'},{t:'tela',h:-1,w:'hacha',barba:'#8b857f',tin:'#d8cdb8'}),
 galeote:ca12({n:'Galeote huido',hp:112,dmg:29,dt:'g',arm:2,spd:106,p:3.6,sal:6,cu:80,bl:.05,con:'venga'},{t:'tela',h:-1,w:'maza',barba:'#3b2417',tin:'#6a5a48'}),
 saltador:ca12({n:'Saltarriscos',hp:72,dmg:27,arm:4,spd:124,p:3.8,cu:95,bl:.15,con:'salta'},{h:0,w:'alfanje',capa:'#56663a'}),
 feriante:ca12({n:'Cuchillero de feria',hp:64,dmg:22,arm:3,spd:112,reach:48,p:3.4,cu:85,rng:250,am:8,pr:'venablo',con:'sangra'},{t:'tela',h:0,w:'daga',capa:'#a3263a'}),
 piedrero:ca12({n:'Hondero de las islas',hp:66,dmg:25,dt:'g',arm:3,reach:48,p:3.9,cu:95,rng:560,am:18,pr:'flecha',per:1.05,con:'plomo'},{t:'tela',h:0,w:'arco',tin:'#e3d9c4'}),
 zaguero:ca12({n:'Lancero zaguero',hp:92,dmg:30,dt:'p',arm:9,spd:92,reach:104,cd:1.1,p:4.3,cu:105,con:'recibe'},{w:'lanza'}),
 mellizo:ca12({n:'Mellizo',hp:84,dmg:27,arm:8,spd:108,p:4.2,cu:105,bl:.35,con:'gemelo'},{w:'espada',s:'redondo',capa:'#3b4a78'}),
 ojeador:ca12({n:'Ojeador',hp:64,dmg:20,dt:'p',arm:4,spd:110,reach:48,p:4.1,cu:110,rng:600,am:16,pr:'flecha',per:1.15,con:'marca'},{h:0,w:'arco',capa:'#26301a'}),
 marisma:ca12({n:'Arquera de la marisma',hp:62,dmg:25,dt:'p',arm:3,spd:114,reach:46,p:4.4,cu:115,rng:580,am:20,pr:'flecha',per:1.1,con:'doble'},{t:'tela',h:0,w:'arco',mujer:1,pelo:'#6b2f1c',tin:'#55602c'}),
 bailaflechas:ca12({n:'Bailaflechas',hp:74,dmg:28,arm:3,spd:128,cd:.8,p:4.6,cu:120,con:'esquivo'},{t:'tela',h:0,w:'alfanje',tin:'#8a7350',capa:'#c9a24a'}),
 desmontador:ca12({n:'Desmontador',hp:96,dmg:32,arm:10,spd:94,reach:96,cd:1.15,p:4.8,cu:125,con:'caballos'},{w:'alabarda',h:4}),
 quitaespadas:ca12({n:'Quitaespadas',hp:92,dmg:27,arm:10,spd:110,p:5.4,cu:145,bl:.6,per:1.15,con:'desarma'},{h:4,w:'espada',capa:'#5a4636'}),
 capellan:ca12({n:'Capellán de campaña',hp:98,dmg:24,dt:'g',arm:11,spd:96,p:5.2,cu:150,bl:.35,con:'reza'},{t:'malla',h:0,w:'maza',capa:'#17181d'}),
 hermana:ca12({n:'Hermana ballestera',hp:76,dmg:46,dt:'p',arm:10,spd:92,reach:48,p:5.4,cu:150,rng:620,am:14,pr:'virote',per:1.1,con:'abolla'},{t:'malla',h:0,w:'ballesta',mujer:1,pelo:'#1d1412',capa:'#e8ddcb'}),
 acorralado:ca12({n:'Sin retorno',hp:104,dmg:28,arm:8,spd:108,p:5,cu:130,bl:.1,con:'postrero'},{h:0,w:'hacha',barba:'#2a1d18',capa:'#2b2230'}),
 sangrehermana:ca12({n:'Hermano de sangre',hp:112,dmg:31,arm:12,p:5.7,cu:155,bl:.4,con:'venga'},{t:'malla',h:2,w:'hacha',s:'redondo',barba:'#a34d22'}),
 embestidor:ca12({n:'Embestidor',hp:118,dmg:27,dt:'g',arm:14,spd:104,p:5.8,cu:160,es:150,bl:.55,con:'empuja'},{t:'malla',h:2,w:'maza',s:'largo'}),
 martillador:ca12({n:'Martillador',hp:112,dmg:38,dt:'g',arm:13,spd:94,reach:70,cd:1.2,p:6.4,cu:180,bl:.2,con:'abolla'},{t:'malla',h:4,w:'mangual'}),
 dunas:ca12({n:'Jinete de las dunas',m:1,hp:78,dmg:30,arm:5,spd:236,reach:70,p:5.2,sal:12,cu:170,con:'sangra'},{h:0,w:'alfanje',co:2,capa:'#e8ddcb'}),
 frontero:ca12({n:'Lancero de frontera',m:1,hp:96,dmg:36,dt:'p',arm:12,spd:224,reach:104,p:6.6,sal:14,cu:210,con:'caballos'},{t:'malla',h:2,w:'lanza',co:1}),
 arqueronoche:ca12({n:'Arquero de la noche',m:1,hp:70,dmg:23,dt:'p',arm:4,spd:240,reach:52,p:5.6,sal:12,cu:180,rng:470,am:18,pr:'flecha',per:1.05,con:'doble'},{h:0,w:'arco',co:3,capa:'#17181d'}),
 freire:ca12({n:'Freire de la frontera',m:1,hp:124,dmg:40,arm:19,spd:212,reach:74,p:8.4,sal:18,cu:290,es:140,bl:.5,per:1.1,con:'reza'},{t:'laminas',h:3,w:'espada',s:'largo',co:0,b:1,capa:'#e8ddcb'}),
 renegado:ca12({n:'Caballero renegado',m:1,hp:128,dmg:44,arm:20,spd:218,reach:78,p:9.2,sal:20,cu:320,bl:.4,per:1.15,con:'postrero'},{t:'laminas',h:3,w:'maza',dt:'g',co:3,b:1,capa:'#2b2230'}),
 gigante:ca12({n:'Gigantón',hp:236,dmg:50,arm:12,spd:88,reach:94,cd:1.35,p:9.4,sal:18,cu:300,bl:.15,con:'empuja'},{t:'cuero',h:-1,w:'montante',barba:'#6d4a2c'}),
 j_toro:jefeT('Martín Toro',{hp:350,dmg:46,dt:'g',arm:18,spd:104,con:'empuja',p:15},{t:'laminas',h:2,w:'maza',s:'largo',barba:'#2a1d18'}),
 j_cabra:jefeT('La Cabra',{hp:220,dmg:40,arm:9,spd:134,cd:.65,con:'salta',p:14},{t:'cuero',h:0,w:'alfanje',mujer:1,pelo:'#e8e0cc',capa:'#56663a'}),
 j_quitapenas:jefeT('Quitapenas',{hp:240,dmg:41,arm:14,spd:114,bl:.8,cd:.75,per:1.3,con:'desarma',p:15},{t:'malla',h:0,w:'espada',capa:'#a11f36'}),
 j_castor:jefeT('Cástor sin Pólux',{hp:250,dmg:42,arm:15,spd:110,con:'gemelo',p:14},{t:'malla',h:2,w:'espada',s:'redondo',capa:'#3b4a78'}),
 j_plomo:jefeT('Fray Plomo',{hp:300,dmg:52,dt:'g',arm:17,spd:94,reach:74,cd:1.1,con:'abolla',p:15},{t:'malla',h:0,w:'mangual',barba:'#8b857f',capa:'#5a4636'}),
 j_marisma:jefeT('La Señora de la Marisma',{hp:200,dmg:36,dt:'p',arm:9,spd:118,reach:56,rng:640,am:60,pr:'flecha',per:1.35,con:'doble',p:14},{t:'cuero',h:0,w:'arco',mujer:1,pelo:'#1a1214',capa:'#26301a'}),
 j_remo:jefeT('El del Remo',{hp:330,dmg:45,dt:'g',arm:8,spd:108,reach:84,con:'venga',p:14},{t:'tela',h:-1,w:'maza',barba:'#d8d0bf',tin:'#6a5a48'}),
 j_renegada:jefeT('La Renegada',{hp:270,dmg:48,arm:21,spd:106,con:'postrero',p:16},{t:'laminas',h:3,w:'montante',mujer:1,capa:'#2b2230'})};
for(const k in NU12)if(!NU12[k].rng)delete NU12[k].am;Object.assign(T,NU12);
const TI12={sangra:'sus cortes no dejan de sangrar: véndate pronto',caballos:'busca al caballo antes que al jinete',plomo:'sus piedras rompen escudos desde lejos',abolla:'la armadura sirve de poco contra sus golpes',venga:'cada compañero que cae cerca lo enfurece',salta:'salva de un brinco la distancia que creías segura',recibe:'clava la lanza y espera: quien llega corriendo se ensarta',gemelo:'pelea en pareja; separados valen la mitad',marca:'te señala, y todos sus arqueros te apuntan a ti',doble:'suelta dos flechas donde otros sueltan una',esquivo:'esquiva una de cada tres flechas',desarma:'te aparta el arma: tardas en volver a golpear',reza:'los que pelean a su lado aguantan mejor',postrero:'cuanto peor herido, más fuerte pega',empuja:'te tira hacia atrás y rompe las filas'};
for(const k in NU12)if(!NU12[k].jefe)INFO[k]=TI12[NU12[k].con];
/* ---------- quién va con quién ---------- */
for(const[f,L]of Object.entries({garza:['embestidor','capellan','zaguero','freire'],ocre:['quitaespadas','hermana','martillador','mellizo'],espino:['saltador','ojeador','marisma','desmontador','acorralado'],jarl:['sangrehermana','gigante','embestidor','galeote'],kanato:['dunas','arqueronoche','bailaflechas','frontero'],balanza:['quitaespadas','martillador','renegado'],libre:['piedrero','zaguero','minero','frontero']}))PROPIA[f]?.push(...L);
{const v=refFx;refFx=(f,d)=>{const q=v(f,d);if(d>.12){const L=(PROPIA[f]||[]).filter(k=>NU12[k]&&T[k].p<3.5+d*9).sort(()=>rnd()-.5).slice(0,2+(d>.6?1:0));for(const k of L)q[k]=(q[k]||0)+Math.max(1,(1.5+d*4)*4.5/T[k].p)}return q}}
for(const[a,b]of[['infante','zaguero'],['arquero','ojeador'],['guardia','embestidor'],['jinete','frontero'],['mandoblero','martillador'],['sargento','freire'],['espadachin','quitaespadas'],['bandido','navajero'],['hondero','piedrero']]){(T[a].up??=[]).push(b);T[a].xp??=Math.round(40+T[a].p*18)}
BANDAS.push(['Navajas de feria',1,{navajero:.4}],['Mozos sin amo',1,{mozo:.6}],['Cabreros con hambre',2,{cabrero:.45}],['Los de la mina cerrada',5,{minero:.45}],['Remeros sin barco',7,{galeote:.45}],['Gente de los riscos',8,{saltador:.4,cabrero:.15}],['Titiriteros malos',9,{feriante:.35,bailaflechas:.12}],['Honderos sin guerra',10,{piedrero:.4}],['Los Mellizos',12,{mellizo:.5}],['La gente de la marisma',13,{marisma:.3,ojeador:.12}],['Desmontadores',14,{desmontador:.3,mozo:.2}],['Jinetes del polvo',16,{dunas:.4}],['Lanzas de atrás',17,{zaguero:.4}],['Los que no vuelven',19,{acorralado:.45}],['Sangre por sangre',21,{sangrehermana:.4}],['Cofradía del Plomo',23,{hermana:.25,capellan:.1,martillador:.15}],['Maestros de quite',25,{quitaespadas:.35}],['Jinetes sin luna',27,{arqueronoche:.35,dunas:.15}],['Los Toros',29,{embestidor:.35,gigante:.08}],['Hábitos rotos',32,{freire:.3,capellan:.12}],['Espuelas partidas',36,{renegado:.35}],['La casa del Gigante',38,{gigante:.3}]);
/* antes, a partir de cierto día solo salían siempre las mismas cinco */
const mezcla12=(q,d)=>{if(d<4||rnd()>.55)return q;const L=Object.keys(NU12).filter(k=>!NU12[k].jefe&&T[k].p<2.4+d/8&&!q[k]),t=Object.values(q).reduce((a,n)=>a+n,0);for(let i=0;i<(d>25?2:1);i++){const k=pick(L);if(!k)break;const n=Math.max(1,Math.round(t*.14*2/T[k].p));q[k]=(q[k]||0)+n;q.bandido=Math.max(1,(q.bandido||1)-Math.round(n*T[k].p/T.bandido.p*.75))}return q};
{const v=bandaDe;bandaDe=function(d,a){const r=v(d,a);mezcla12(r[1],d);return r}}
const elige12=(L,d)=>{const c=L.filter(b=>b[1]>=Math.min(d-26,14));return pick(c.length>5?c:L)};
Object.assign(G,{u_toro:{n:'Cuernos de Toro',s:'casco',v:20,h:2,pr:2900,uni:1},u_cabra:{n:'Pezuña',s:'arma',dmg:45,dt:'c',reach:72,cd:.32,arc:2,pr:3000,w:'alfanje',st:6,uni:1},u_penas:{n:'Quitapenas',s:'arma',dmg:50,dt:'c',reach:78,cd:.36,arc:2,pr:3500,w:'espada',st:8,uni:1},u_castor:{n:'Medio Escudo',s:'escudo',v:.96,hp:330,pr:2700,f:'redondo',uni:1},u_plomo:{n:'Penitencia',s:'arma',dmg:60,dt:'g',reach:72,cd:.6,arc:2,pr:3300,w:'mangual',st:13,uni:1},u_marisma:{n:'Junco',s:'arco',dmg:70,pr:3400,w:'arco',vel:900,am:40,uni:1},u_remo:{n:'El Remo',s:'arma',dmg:58,dt:'g',reach:92,cd:.7,arc:2.3,pr:2900,w:'maza',st:14,uni:1},u_renegada:{n:'Coraza sin Blasón',s:'cuerpo',v:40,pr:4800,t:'laminas',uni:1}});
Object.assign(JEFES,{toro:{l:'ha derribado tres puertas y un burro, todo con la cabeza',u:'u_toro',a:{embestidor:.35,bandido:.3}},cabra:{l:'nadie la ha visto usar un camino',u:'u_cabra',a:{saltador:.45,cabrero:.15}},quitapenas:{l:'colecciona espadas ajenas y ninguna le parece buena',u:'u_penas',a:{quitaespadas:.35,navajero:.2}},castor:{l:'tenía un hermano. No conviene preguntar',u:'u_castor',a:{mellizo:.5}},plomo:{l:'absuelve primero y pega después',u:'u_plomo',a:{martillador:.25,hermana:.15,capellan:.08}},marisma:{l:'cobra peaje a las garzas',u:'u_marisma',a:{marisma:.35,ojeador:.15}},remo:{l:'se escapó de una galera y se trajo un recuerdo',u:'u_remo',a:{galeote:.55}},renegada:{l:'devolvió las espuelas a su rey. A la cara',u:'u_renegada',a:{renegado:.2,acorralado:.3}}});
JE8[0].push('cabra','remo');JE8[1].push('toro','castor','marisma');JE8[2].push('quitapenas','plomo','renegada');ACT8[0][3].navajero=.15;ACT8[1][3].saltador=.12;ACT8[1][3].ojeador=.08;ACT8[2][3].embestidor=.12;ACT8[2][3].capellan=.05;
/* ---------- las mañas ---------- */
const cn12=u=>u?.k?T[u.k].con:null,cer12=(u,c,r)=>B.u.find(o=>o!=u&&o.side==u.side&&!o.dead&&!o.rout&&cn12(o)==c&&hyp(o.x-u.x,o.y-u.y)<r);
{const v=conducta;conducta=function(u,t,e,d,ea){if(t.con=='salta'&&!u.rout&&!B.wall&&d>105&&d<240&&!(u.sl12>B.t)&&!(u.stun>0)){u.sl12=B.t+R(4.5,7);u.a=ea;u.vx+=Math.cos(ea)*560;u.vy+=Math.sin(ea)*560;u.cd=Math.min(u.cd,.15);if(e.pl)letra(u,'¡Hop!','#ff9d86')}return v(u,t,e,d,ea)}}
{const v=dmgTo;dmgTo=function(e,raw,from,q={}){if(!B||B.over||e.dead)return v(e,raw,from,q);const fu=from.by||from,c=cn12(fu),ce=cn12(e),esc=e.blk>0&&(e.pl?!!e.es:e.es>0);
 if(ce=='esquivo'&&q.fle&&!(e.stun>0)&&rnd()<.34){if(fu.pl)letra(e,'Se aparta','#fff3df');return false}
 if(c=='caballos'&&(e.m||e.hor)&&!q.pat){raw*=1.35;q.hz=.9}
 if(c=='abolla'&&!esc)raw*=1+Math.min(.55,(e.arm||0)*.022);
 if(c=='postrero')raw*=1+.7*(1-fu.hp/fu.max);
 if(c=='gemelo')raw*=cer12(fu,'gemelo',125)?1.28:.85;
 if(c=='recibe'&&!q.fle&&hyp(e.vx,e.vy)>95){raw*=1.7;if(e.pl)letra(e,'¡Te ensartas!','#ff9d86')}
 if(c=='plomo'&&q.fle&&esc){if(e.pl)e.es.hp-=raw*1.1;else e.es=Math.max(1,e.es-raw*1.4)}
 if(q.fle&&e.ma12>B.t&&fu.side!=e.side)raw*=1.3;
 if(ce=='gemelo'&&cer12(e,'gemelo',125))raw*=.82;
 if(e.k&&ce!='reza'&&cer12(e,'reza',150))raw*=.82;
 const h0=e.hp,r=v(e,raw,from,q);if(e.dead||!c)return r;const da=e.hp<h0;
 if(c=='empuja'&&!q.fle&&(da||esc)&&!((e.em12||0)>B.t)){const a=Math.atan2(e.y-fu.y,e.x-fu.x),m=e.m||e.hor?.35:1;e.em12=B.t+2.2;e.vx+=Math.cos(a)*380*m;e.vy+=Math.sin(a)*380*m;e.stun=Math.max(e.stun,e.pl?.22:.6);if(e.pl){B.shake=Math.max(B.shake,7);letra(e,'¡Te empuja!','#ff9d86')}}
 if(c=='sangra'&&da&&RH()&&!esc){const h=e.her||(e.her={b:0,p:0,s:0});h.s=Math.min(1.8,h.s+(e.pl?.3:.45));if(!h.de)h.de={x:fu.x,y:fu.y,stun:0}}
 if(c=='desarma'&&!q.fle&&(da||e.blk>0)&&!((e.ds12||0)>B.t)&&rnd()<.5){e.ds12=B.t+4;e.cd=Math.max(e.cd,e.pl?.85:1.4);if(e.pl){e.hold=0;letra(e,'¡Te aparta el arma!','#ff9d86')}}
 if(c=='marca'&&q.fle&&da&&!(e.ma12>B.t)){e.ma12=B.t+7;if(e.pl)letra(e,'¡Te han señalado!','#ff9d86')}
 return r}}
{const v=die;die=function(e,from){const d0=e.dead;v(e,from);if(!d0&&e.dead&&B&&!B.over)for(const u of B.u)if(u!=e&&u.side==e.side&&!u.dead&&cn12(u)=='venga'&&(u.ve12||0)<4&&hyp(u.x-e.x,u.y-e.y)<190){u.ve12=(u.ve12||0)+1;u.dmg*=1.12;u.spd*=1.04;if(u.ve12==1&&u.side!=P?.side)letra(u,'¡Por él!','#ff9d86')}}}
{const v=tirar;let re12=0;tirar=function(u,tx,ty,d,q){v(u,tx,ty,d,q);if(!re12&&cn12(u)=='doble'&&u.am>1&&rnd()<.6){re12=1;try{v(u,tx+R(-14,14),ty+R(-14,14),d*.65,Object.assign({},q,{er:(q?.er||0)+.03}));u.am--}finally{re12=0}}}}
