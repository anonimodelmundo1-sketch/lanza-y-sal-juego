/* Lanza y Sal: otros ocho oficios de matar y cuatro nombres para temer */
Object.assign(T,{
 partescudos:{n:'Partescudos',hp:108,dmg:35,dt:'c',arm:10,spd:98,reach:70,cd:1.1,p:5.6,sal:10,cu:150,bl:.2,per:.95,con:'parte',k:{t:'cuero',h:2,w:'hacha',capa:'#5a2a22'}},
 boleador:{n:'Boleador',hp:60,dmg:16,dt:'g',arm:3,spd:116,reach:48,cd:2,p:4.2,sal:8,cu:100,rng:430,am:9,pr:'flecha',per:.95,con:'ata',k:{t:'tela',h:0,w:'arco',tin:'#6f7f34'}},
 huidor:{n:'Huidor',hp:76,dmg:29,dt:'c',arm:5,spd:126,reach:58,cd:.8,p:4.3,bl:.2,per:1,con:'cebo',k:{t:'cuero',h:0,w:'alfanje',capa:'#4a4a34'}},
 juramentado:{n:'Juramentado',hp:140,dmg:30,dt:'c',arm:17,spd:96,reach:62,cd:1,p:6.6,sal:13,cu:200,es:140,bl:.65,per:1,con:'tapa',k:{t:'laminas',h:2,w:'espada',s:'redondo',capa:'#22262c'}},
 diestro:{n:'Diestro de esgrima',hp:96,dmg:36,dt:'c',arm:9,spd:112,reach:68,cd:.7,p:6.8,sal:14,cu:210,bl:.75,per:1.25,con:'contra',k:{t:'cuero',h:0,w:'espada',capa:'#8f9aa3'}},
 tornero:{n:'Ballestero de torno',hp:72,dmg:22,dt:'c',arm:12,spd:84,reach:50,cd:5.4,p:5.4,sal:12,cu:170,rng:820,am:82,pr:'virote',per:1,con:'torno',k:{t:'malla',h:2,w:'ballesta',capa:'#2a2b32'}},
 gritador:{n:'Gritador',hp:102,dmg:30,dt:'g',arm:6,spd:104,reach:64,cd:1,p:5,bl:.15,per:.9,con:'grito',k:{t:'tela',h:-1,w:'maza',barba:'#8a5a34',tin:'#7a4a3a'}},
 carnicero:{n:'Carnicero',hp:118,dmg:32,dt:'c',arm:7,spd:102,reach:62,cd:.9,p:5.8,bl:.15,per:.95,con:'ceba',k:{t:'cuero',h:-1,w:'hacha',barba:'#2a1c14',tin:'#7d1a1a'}},
j_lenador:jefeT('Sancho Leñador',{hp:300,dmg:50,arm:13,spd:102,reach:78,con:'parte',p:14,frase:{i:'A cortar leña humana.',c:'El hacha se embota.',f:'¡Os voy a partir en astillas!',v:'¡Más leña para el horno!'}},{t:'cuero',h:-1,w:'hacha',barba:'#6b2f1c',capa:'#4a4a34'}),
  j_dama:jefeT('La Dama de Olvido',{hp:230,dmg:42,arm:11,spd:122,reach:72,cd:.6,bl:.8,per:1.35,con:'contra',p:15,frase:{i:'Duelo, si os atrevéis.',c:'Me olvidan... por fin.',f:'¡Nadie me olvida dos veces!',v:'Pronto lo olvidaréis.'}},{t:'malla',h:0,w:'espada',mujer:1,pelo:'#1a1214',capa:'#8f9aa3'}),
  j_vozarron:jefeT('Ginés Vozarrón',{hp:290,dmg:42,dt:'g',arm:15,spd:98,reach:70,con:'grito',p:13,frase:{i:'¡Escuchadme bien!',c:'La voz se apaga.',f:'¡Que tiemblen las paredes!',v:'¡Grita, que no os oigo!'}},{t:'malla',h:-1,w:'maza',barba:'#d8d0bf',capa:'#7a4a3a'}),
  j_matarife:jefeT('El Matarife',{hp:280,dmg:45,arm:10,spd:108,reach:68,cd:.85,con:'ceba',p:14,frase:{i:'Compra venta, ganado muerto.',c:'El matadero cierra.',f:'¡Carne fresca para el tajo!',v:'A engordar el matadero.'}},{t:'cuero',h:0,w:'hacha',barba:'#2a1c14',capa:'#7d1a1a'})});
Object.assign(INFO,{partescudos:'dos golpes suyos y te quedas sin escudo',boleador:'sus bolas se enredan en las piernas: andas a medio paso',huidor:'corre para que lo sigas y se vuelve cuando estás solo',juramentado:'recibe los golpes que van a su señor',diestro:'si golpeas su guardia, contesta al instante; usa patadas o espera',tornero:'dispara poco, y con una vez basta',gritador:'su grito os para un momento a todos los que estéis cerca',carnicero:'cada herida que hace lo pone más fresco'});
Object.assign(G,{u_lena:{n:'Leña',s:'arma',dmg:64,dt:'c',reach:80,cd:.75,arc:2.1,pr:3000,w:'hacha',st:13,uni:1,rom:2.6},u_olvido:{n:'Olvido',s:'arma',dmg:48,dt:'c',reach:80,cd:.33,arc:2,pr:3400,w:'espada',st:7,uni:1},u_voz:{n:'Yelmo de Vozarrón',s:'casco',v:19,h:2,pr:2600,uni:1},u_mandil:{n:'El Mandil',s:'cuerpo',v:31,pr:3200,t:'cuero',uni:1}});
Object.assign(JEFES,{lenador:{l:'dejó de cortar árboles porque no gritaban',u:'u_lena',a:{partescudos:.4,bandido:.3}},dama:{l:'reta a duelo a quien le gusta y también a los demás',u:'u_olvido',a:{diestro:.35,huidor:.3}},vozarron:{l:'canta en misa y se oye en la aldea de al lado',u:'u_voz',a:{gritador:.4,bandido:.3,hondero:.1}},matarife:{l:'compra ganado robado y no pregunta de quién era, ni qué era',u:'u_mandil',a:{carnicero:.45,degollador:.2}}});
PROPIA.garza.push('juramentado','tornero');PROPIA.ocre.push('diestro','tornero');PROPIA.espino.push('partescudos','huidor');PROPIA.jarl.push('partescudos','gritador');PROPIA.kanato.push('boleador','huidor');PROPIA.balanza.push('carnicero');
T.guardia.up?.push('juramentado');T.espadachin.up?.push('diestro');T.ballestero.up?.push('tornero');T.infante.up?.push('partescudos');T.arquero.up?.push('boleador');
BANDAS.push(['Los que corren',7,{huidor:.45}],['Leñadores de hombres',11,{partescudos:.35}],['Boleadores del llano',14,{boleador:.35}],['Los del matadero',18,{carnicero:.4}],['Coro de la garganta',21,{gritador:.25,quebrantahuesos:.2}],['Escuela sin maestro',26,{diestro:.35,espadachin:.2}],['Gente de torno',30,{tornero:.3,juramentado:.2}]);
{const v=refFx;refFx=(f,d)=>{const q=v(f,d);if(d>.25){if(f=='garza'){q.juramentado=1+d*2;q.tornero=d*3}if(f=='ocre'){q.tornero=1+d*3;q.diestro=d*3}if(f=='espino'){q.partescudos=1+d*3;q.huidor=d*3}if(f=='jarl'){q.partescudos=1+d*3;q.gritador=d*2}if(f=='kanato'){q.boleador=1+d*3;q.huidor=d*3}}return q}}
{const v=conducta;conducta=function(u,t,e,d,ea){if(t.con=='cebo'&&!u.rout&&!B.wall){if(u.ceb==null&&d<250){u.ceb=B.t+R(2.5,4);u.dmg*=1.2}if(u.ceb>B.t){u.a=ea+PI;return[-Math.cos(ea)*u.spd,-Math.sin(ea)*u.spd]}}return v(u,t,e,d,ea)}}
{const v=dmgTo;let red=0;dmgTo=function(e,raw,from,q={}){if(!B||B.over||e.dead)return v(e,raw,from,q);const c=from.k&&T[from.k].con;
 if(!red&&e.k&&!q.pat&&(T[e.k].jefe||T[e.k].hero||T[e.k].con=='mando')){const o=B.u.find(o=>o!=e&&o.side==e.side&&!o.dead&&!o.rout&&!(o.stun>0)&&o.k&&T[o.k].con=='tapa'&&hyp(o.x-e.x,o.y-e.y)<105);if(o){red=1;try{v(o,raw*.55,from,Object.assign({},q,{dir:null}))}finally{red=0}raw*=.45;if(from.pl)letra(o,'Se pone delante','#fff3df')}}
 if(c=='parte'&&!q.fle&&e.blk>0){if(e.pl&&e.es)e.es.hp-=raw*1.3;else if(e.es>0)e.es=Math.max(1,e.es-raw*1.3)}
 const con=e.k&&T[e.k].con=='contra'&&from.pl&&!q.fle&&!q.pat&&e.blk>0&&!(e.stun>0),r=v(e,raw,from,q);
 if(con&&!e.dead&&!((e.cn8||0)>B.t)&&hyp(e.x-from.x,e.y-from.y)<e.reach+30&&rnd()<.6){e.cn8=B.t+2.6;e.blk=0;e.cd=0;from.cd=Math.max(from.cd,.4);from.stun=Math.max(from.stun,.22);letra(e,'¡Contesta!','#ff9d86')}
 if(r&&c=='ceba'&&!q.fle&&!from.dead)from.hp=Math.min(from.max,from.hp+raw*.45);return r}}
{const v=efectoP;efectoP=function(a,e){v(a,e);if(a.by?.k&&T[a.by.k]?.con=='ata'&&a.q=='flecha'&&!e.dead&&!(e.blk>0&&(e.pl?e.es:e.es>0))){if(e.pl&&!((e.at8||0)>B.t))letra(e,'¡Bolas a las piernas!','#ff9d86');e.at8=B.t+2.4}}}
function manas8(){for(const u of B.u){if(u.dead||!u.k||u.rout||T[u.k].con!='grito'||u.stun>0||!((u.gr8??=B.t+R(3,8))<B.t))continue;const j=T[u.k].jefe,L=B.u.filter(e=>e.side!=u.side&&!e.dead&&hyp(e.x-u.x,e.y-u.y)<(j?230:165));if(!L.length)continue;u.gr8=B.t+(j?9:15);letra(u,'¡AAAAH!','#ff9d86');snd('arenga',vol(u)*.7);for(const e of L){e.stun=Math.max(e.stun,e.pl?.35:.75);if(!e.pl)e.st='idle'}B.mor[1-u.side]-=1.5}}
{const v=battleTick;battleTick=function(dt){const b=B;if(b)for(const u of b.u)if(u.at8>b.t){const m=u.m||u.hor?.985:.9;u.vx*=m;u.vy*=m}v(dt);if(!B||B!=b||B.over)return;if((B.t8=(B.t8||0)-dt)<0){B.t8=.5;manas8()}}}
/* oficios raros: se reconocen por su figura o su color, y la primera vez se explica cómo vencerlos */
const RAR8=['partescudos','boleador','huidor','juramentado','diestro','tornero','gritador','carnicero'];
{const v=alta;alta=function(q,s,x,y,tarde){const u=v(q,s,x,y,tarde);if(s&&u.k&&RAR8.includes(u.k)&&!u.f8r){u.f8r=1;const v0=S.est.vr8||(S.est.vr8={});if(!v0[u.k]){v0[u.k]=1;aviso(`${T[u.k].n}: ${INFO[u.k]}`)}}return u}}
/* jefes con nombre: frase propia al empezar y al caer */
{const v=jefeInicio;jefeInicio=function(){for(const u of B.u)if(u.side&&u.k&&T[u.k].jefe&&T[u.k].frase&&!u.fi8){u.fi8=1;const fr=T[u.k].frase;if(fr.i)letra(u,fr.i,u.side?'#ffd0c0':'#ffe9b8')}return v()}}
{const v=die;die=function(e,from){if(e.side&&e.k&&T[e.k].jefe&&T[e.k].frase&&!e.fc8&&T[e.k].frase.c){e.fc8=1;letra(e,T[e.k].frase.c,'#ffd0c0')}if(from&&from.side&&from.k&&T[from.k].jefe&&T[from.k].frase&&T[from.k].frase.v&&e.side===0&&!(from.v8>B.t)){from.v8=B.t+7;letra(from,T[from.k].frase.v,'#ffd0c0');aviso(T[from.k].n+' se ríe de vuestra caída.')}return v(e,from)}}
/* jefes con nombre: al bajar de media vida rugen y encienden a los suyos seis segundos */
{const v=dmgTo;dmgTo=function(e,raw,from,q){
  if(from&&from.side&&from.fur8>B.t&&from.k&&!T[from.k].jefe)raw*=1.25;
  const antes=e?e.hp:0,r=v(e,raw,from,q);
  if(e&&e.side&&!e.dead&&e.k&&T[e.k].jefe&&T[e.k].frase&&!e.fur8&&e.max&&antes>e.max/2&&e.hp>0&&e.hp<=e.max/2){
    e.fur8=1;
    letra(e,T[e.k].frase.f||'¡Me habéis herido!','#ffb0a0');
    snd('arenga',.55);
    for(const o of B.u)if(o!=e&&o.side==e.side&&!o.dead&&!o.rout)o.fur8=Math.max(o.fur8||0,B.t+6);
  }
  return r}}
