/* Lanza y Sal: esquiva y réplica, gente con maña nueva, espías, minas y parlamentos, escudero, juramentos y La última colina */
/* ---------- esquivar, replicar y golpear con el escudo ---------- */
function esquiva(){const u=P;if(!B||!u||u.dead||B.over||B.dep||B.sim||panel||u.stun>0||(u.esN||0)>B.t)return;if(u.hor){letra(u,'A caballo no','#ffd9b0');return}const c=20+Math.max(0,1-pesoH(u))*30;if(u.sta<c){letra(u,'Sin aliento','#ffd9b0');return}
 let kx=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0)+joy.x,ky=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0)+joy.y;let l=hyp(kx,ky);if(l<.2){kx=0;ky=B.v3?1:0;if(!B.v3)kx=-Math.cos(u.a);l=1}kx/=l;ky/=l;let x=kx,y=ky;if(B.v3){const a=V3.a;x=-Math.cos(a)*ky-Math.sin(a)*kx;y=-Math.sin(a)*ky+Math.cos(a)*kx}
 u.sta-=c;u.hold=0;u.esN=B.t+.85;u.esT=B.t+.26;u.esV=[x*u.spd*B.E.fp*2.9,y*u.spd*B.E.fp*2.9];u.vx=u.esV[0];u.vy=u.esV[1];snd('patada',.35);polvo(u.x,u.y,4)}
ACC.esquiva=esquiva;
{const v=player3;player3=function(u,dt){const r=v(u,dt);if(u.esT>B.t&&!u.hor&&!u.dead){u.blk=0;return u.esV}return r}}
{const v=ACC.patada;ACC.patada=function(){const u=P;if(!B||!u||u.dead||u.hor||!(u.blk>0)||!u.es||u.stun>0||(u.pk||0)>B.t||u.sta<18)return v();u.pk=B.t+1.3;u.sta-=18;u.st='hit';u.at='patada';u.t=u.t0=.24;snd('madera',.8);for(const e of foesOf(u)){const d=hyp(e.x-u.x,e.y-u.y);if(d<64*B.E.al&&zD(u,e)<60&&Math.abs(adiff(Math.atan2(e.y-u.y,e.x-u.x),u.a))<.9){e.blk=0;dmgTo(e,9,u,{pat:1,dt:'g'});if(!e.dead){e.stun=Math.max(e.stun,e.m?.2:1.25);letra(e,'¡Escudazo!','#ffe2a0')}break}}}}
/* quién sabe quitarse de en medio, y cuánto */
const quitaT=u=>{const t=T[u.k];return t.con=='baila'?.55:t.con=='duelo'?.36:u.m||u.es>0||t.ac?0:t.con=='acecha'?.2:u.per>1.02?.16:0};
function desmonta(e){if(e.pl){if(!e.hor||B.sim)return;ACC.montar();e.stun=.9;letra(e,'¡Te bajan del caballo!','#ff9d86');B.shake=11}else if(e.m){caeCaballo(e,T[e.k].k);e.m=0;e.hh=0;e.g='inf';e.spd=90*B.E.fv;e.reach=Math.min(e.reach,80*B.E.al);e.pass=0;e.stun=1.1}}
{const v=dmgTo;dmgTo=function(e,raw,from,q={}){if(!B||B.over||e.dead)return v(e,raw,from,q);if(e.pl&&B.tp=='instruccion'){/* en la lección nadie muere */raw=Math.min(raw,14);e.hp=Math.max(e.hp,e.max*.4)}
 if(e.pl&&e.esT>B.t&&!q.fle){if(!e.esL||e.esL<B.t){e.esL=B.t+.5;letra(e,'¡Esquivas!','#a9e0dd');masIm(6);from.cd=Math.max(from.cd||0,.75);e.rep=B.t+.9}return false}
 if(e.k&&!q.fle&&!q.pat&&from.side!=null&&!(e.stun>0)&&!e.rout&&e.st!='wind'&&!((e.esN||0)>B.t)){let p=quitaT(e);if(p){const du=T[e.k].con=='duelo';p*=from.pl?(.55+tacD()*.45)*(q.dir=='p'?.45:1)*(from.rep>B.t?0:1)*(du?1.2:1):.32;if(rnd()<p){e.esN=B.t+(T[e.k].con=='baila'?2.4:du?3.2:5);const a=Math.atan2(e.y-from.y,e.x-from.x)+(e.ld||1)*1.15,f=420*(B.v3?1.25:1);e.vx+=Math.cos(a)*f;e.vy+=Math.sin(a)*f;e.cd=Math.min(e.cd,.25);if(du){e.ld=-(e.ld||1);if(e.ed)e.ladoT=B.t+e.ed.lado*R(.7,1.1)}if(from.pl)letra(e,'Se aparta','#fff3df');return false}}}
 if(e.pl&&q.fle){/* el escudo tapa aunque no lo levantes */if(e.es&&!(e.blk>0)&&!(e.pl&&e.bow)&&Math.abs(adiff(Math.atan2(from.y-e.y,from.x-e.x),e.a))<1.25&&rnd()<.42){e.es.hp-=raw*.6;snd('clava',.7);letra(e,'Al escudo','#fff3df');if(e.es.hp<=0){e.es=null;e.A=Object.assign({},e.A,{s:null});e.A0=Object.assign({},e.A0,{s:null});snd('rompe');letra(e,'¡Escudo roto!','#ff9d86')}return false}if(RH())raw*=.8}
 const st=from.stun;let rp=0;if(from.pl&&!from.bow&&!q.fle&&!q.pat&&from.rep>B.t){raw*=1.5;rp=1;q=Object.assign({},q,{rom:(q.rom||1)*1.6})}if(from.pl&&S?.jur?.k=='pie'&&!B.o.quick)raw*=1.12;
 const _huecoBefore=B?.huecoT0||0;const hp0=e.hp;const r=v(e,raw,from,q);if(rp&&r){from.rep=0;letra(e,'¡Réplica!','#ffe2a0');masIm(10)}if(e.pl&&!B?.ns&&!B?.sim&&!B?.o?.quick&&P&&!P.dead&&B&&(B.huecoT0||0)>_huecoBefore){const u=B.u.find(z=>z.k=='h_escud'&&!z.dead&&!z.rout);if(u&&!(u.escPar13>B.t)){u.escPar13=B.t+3;letra(u,pick([`${u.n}: «¡Parada limpia!»`,`${u.n}: «¡Así se para!»`,`${u.n}: «¡Le dejaste ciego!»`]),'#a9e0dd');snd('cuerno',.3)}}
if(e.pl&&from.k&&from.stun>=.95&&!(st>=.95)){e.rep=B.t+1.2;e.cd=Math.min(e.cd,.05)}
if(e.pl&&!B.esR13&&!B.ns&&!B.sim&&!B.o?.quick&&e.hp>0&&e.hp<e.max*.3&&hp0>=e.max*.3){B.esR13=1;const u=B.u.find(z=>z.k=='h_escud'&&!z.dead&&!z.rout);const n=u?u.n:(S&&S.esc?S.esc.n:'el escudero');letra(e,`${n}: «¡Venda o retírate, mi señor!»`,'#ff9d86');snd('cuerno',.4);try{chispa(e.x,e.y-40,'#c00',8)}catch(e2){}}
if(r&&from.k&&T[from.k].con=='gancho'&&!q.fle&&!e.dead&&(e.m||e.hor)&&rnd()<(e.pl?.33:.5))desmonta(e);return r}}

/* ---------- gente nueva, cada cual con su maña ---------- */
Object.assign(T,{
 danzante:{n:'Danzante de sables',hp:78,dmg:26,dt:'c',arm:3,spd:122,reach:62,cd:.72,p:5.6,sal:10,cu:140,bl:.2,per:1,con:'baila',k:{t:'tela',h:0,w:'alfanje',tin:'#6f7f34',capa:'#26301a'}},
 garfio:{n:'Garfio del Espino',hp:112,dmg:33,dt:'c',arm:13,spd:92,reach:104,cd:1.25,p:5.2,sal:9,cu:130,bl:.2,per:.85,ac:1,con:'gancho',k:{t:'malla',h:2,w:'pica'}},
 fingidor:{n:'Falso muerto',hp:52,dmg:23,dt:'c',arm:2,spd:112,reach:50,cd:.8,p:1.9,bl:.15,per:.7,con:'finge',k:{t:'tela',h:0,w:'espada',tin:'#7a6a55'}},
 predicador:{n:'Predicador de la deuda',hp:104,dmg:28,dt:'g',arm:9,spd:92,reach:62,cd:1.1,p:5,bl:.25,per:.9,con:'predica',k:{t:'tela',h:-1,w:'maza',tin:'#2a2b32',capa:'#17181d',barba:'#8b857f'}},
 cazador:{n:'Cazarrecompensas',hp:118,dmg:36,dt:'c',arm:15,spd:108,reach:66,cd:.85,p:6.4,sal:13,cu:190,es:110,bl:.5,per:1.05,con:'precio',k:{t:'malla',h:1,w:'espada',s:'redondo',capa:'#5a4636'}},
 lobo:{n:'Lobo del hielo',hp:96,dmg:27,dt:'c',arm:7,spd:116,reach:60,cd:.85,p:4.8,sal:8,cu:110,bl:.2,per:.85,con:'manada',k:{t:'cuero',h:-1,w:'hacha',capa:'#6b645f',barba:'#8a5a34'}},
 h_escud:{},
 j_campanero:jefeT('Bermudo el Campanero',{hp:330,dmg:46,dt:'g',arm:15,spd:98,reach:76,cd:.95,con:'predica',p:14},{t:'malla',h:-1,w:'mangual',barba:'#8b857f',capa:'#5a5148'}),
 j_halconera:jefeT('Inés la Halconera',{hp:215,dmg:37,arm:8,spd:132,reach:66,cd:.58,con:'baila',per:1.2,p:12},{t:'cuero',h:0,w:'alfanje',mujer:1,pelo:'#a34d22',capa:'#6f7f34'}),
 j_verja:jefeT('Martín Verja',{hp:300,dmg:44,dt:'p',arm:19,spd:100,reach:118,cd:1,con:'gancho',ac:1,p:14},{t:'laminas',h:2,w:'pica',barba:'#3b2417',capa:'#7a4a3a'})});
Object.assign(INFO,{danzante:'se aparta de los tajos; con estocadas o réplicas lo alcanzas mejor',garfio:'su gancho te baja del caballo',fingidor:'cae, espera y se levanta a tu espalda',predicador:'los suyos no huyen y los tuyos dudan mientras habla',cazador:'viene solo a por ti y tus compañeros',lobo:'pega más cuantos más lobos tenga al lado'});
Object.assign(G,{u_badajo:{n:'El Badajo',s:'arma',dmg:60,dt:'g',reach:74,cd:.7,arc:1.9,pr:2900,w:'mangual',st:13,uni:1,rom:2},u_pihuela:{n:'Pihuela',s:'arma',dmg:43,dt:'c',reach:72,cd:.35,arc:2,pr:2800,w:'alfanje',st:7,uni:1},u_verja:{n:'La Reja',s:'arma',dmg:58,dt:'p',reach:128,cd:.6,arc:.7,pr:3000,w:'pica',st:10,uni:1}});
Object.assign(JEFES,{campanero:{l:'toca a muerto en los pueblos antes de entrar en ellos',u:'u_badajo',a:{fingidor:.4,penitente:.2,bandido:.3}},halconera:{l:'caza recaudadores con halcón y se queda con los guantes',u:'u_pihuela',a:{danzante:.3,degollador:.2,bandido:.4}},verja:{l:'cuelga de su puerta las sillas de los caballeros que tumba',u:'u_verja',a:{garfio:.35,veterano:.1,bandido:.4}}});
PROPIA.kanato.push('danzante');PROPIA.espino.push('garfio');PROPIA.balanza.push('predicador');PROPIA.ocre.push('cazador');PROPIA.jarl.push('lobo');
T.estepario.up?.push('danzante');T.bondi.up?.push('lobo');
BANDAS.push(['Los que ya murieron',4,{fingidor:.45}],['Desjarretadores',13,{garfio:.35}],['Manada del deshielo',16,{lobo:.5}],['Cazadores de nombres',20,{cazador:.35,flechero:.1}],['Cofradía de la deuda',24,{predicador:.1,penitente:.3,fingidor:.2}]);
{const v=refFx;refFx=(f,d)=>{const q=v(f,d);if(f=='kanato'&&d>.15)q.danzante=1+d*3;if(f=='espino'&&d>.15)q.garfio=1+d*4;if(f=='jarl'&&d>.1)q.lobo=1+d*4;if(f=='ocre'&&d>.3)q.cazador=d*3;return q}}
{const v=pesaB;pesaB=function(u,t,e,d){d=v(u,t,e,d);return t.con=='precio'&&(e.pl||e.me==2)?d*.32:d}}
{const v=die;die=function(e,from){if(e.dead)return;v(e,from);if(!e.dead||!e.k||!B||e.fng||T[e.k].con!='finge'||rnd()>.62)return;(B.fng=B.fng||[]).push({x:e.x,y:e.y,k:e.k,f:e.f,me:e.me,s:e.side,t:B.t+R(5,10)})}}
function alzaF(){for(const c of[...B.fng]){if(c.t>B.t)continue;B.fng=B.fng.filter(z=>z!=c);if(!B.u.some(u=>u.side==c.s&&!u.dead&&!u.rout))continue;if(!B.sim&&B.v3){const i=V3.cad.findIndex(z=>Math.abs(z.x-c.x)<60&&Math.abs(z.y-c.y)<60&&z.mue);if(i>=0){sueltaFig(V3.cad[i]);V3.cad.splice(i,1)}}const u=alta([c.k,c.f,c.me],c.s,c.x,c.y,1);u.x=c.x;u.y=c.y;u.hp*=.6;u.fng=1;u.cd=.2;const D=c.s?B.down:c.me?B.cas:B.casAl;if(D[c.k]>0&&--D[c.k]<=0)delete D[c.k];if(!B.sim&&!P.dead&&hyp(u.x-P.x,u.y-P.y)<420){letra(u,'¡No estaba muerto!','#ff9d86');snd('arenga',.4)}}}
function manas(){for(const u of B.u){if(u.dead||!u.k||u.rout)continue;const c=T[u.k].con;if(c=='manada'){u.d0??=u.dmg;let n=0;for(const o of B.u)if(o!=u&&o.k==u.k&&o.side==u.side&&!o.dead&&hyp(o.x-u.x,o.y-u.y)<190)n++;u.dmg=u.d0*(1+Math.min(5,n)*.08)}
  else if(c=='predica'){for(const o of B.u)if(o.side==u.side&&o.rout&&!o.dead&&hyp(o.x-u.x,o.y-u.y)<340*B.E.fd)o.rout=0;if(!((u.pre||0)>B.t)&&!(u.stun>0)){let b=null,m=420*B.E.fd;for(const o of B.u)if(o.side!=u.side&&!o.dead&&!o.pl&&!o.n&&!o.rout){const d=hyp(o.x-u.x,o.y-u.y);if(d<m){m=d;b=o}}if(b){u.pre=B.t+8;b.stun=Math.max(b.stun,1.3);b.st='idle';B.mor[1-u.side]-=2.4;letra(u,pick(['¡Todo se debe!','¡Os van a cobrar!','¡Suelta el hierro!']),'#d8cdb8')}}}}}
{const v=battleTick;battleTick=function(dt){const b=B;v(dt);if(!B||B!=b||B.over)return;if(!B.escPres13&&!B.ns&&!B.sim&&!B.o?.quick&&S?.esc){B.escPres13=1;const u=B.u.find(z=>z.k=='h_escud'&&!z.dead&&!z.rout);if(u&&!u.escPres13){u.escPres13=1;letra(u,pick([`${u.n}: «A vuestro lado, mi señor»`,`${u.n}: «Voy con vos»`,`${u.n}: «Aquí estoy, señor»`]),'#ffe2a0');snd('cuerno',.25)}}if(B.ns?.escLuz13>0)B.ns.escLuz13-=dt;if(B.fng?.length)alzaF();if((B.t6=(B.t6||0)-dt)<0){B.t6=1;manas();escuT();escAviso()}}}

/* ---------- el escudero: un crío que crece contigo ---------- */
const ESCN=[['Martinico','m'],['Nuño','m'],['Jimena','f'],['Beltrán','m'],['Aldara','f'],['Tello','m'],['Sancha','f']],ESCV={lanza:['A caballo, con lanza','Carga contigo y no se separa'],escudo:['Espada y escudo','Pelea a pie, a tu lado'],arco:['Arco','Cubre tu espalda desde lejos']},ESCB=[0,3,8,15,24],ESCT=['Mozo','Escudero','Escudero viejo','Caballero en ciernes','Caballero sin espuelas'];
CO.escud={n:'Escudero',a:'el Chico',rol:'Escudero',bon:'Una vez por batalla te trae un escudo entero y flechas',pr:0,frase:'',u:{hp:70,dmg:14,dt:'c',arm:3,spd:104,reach:54,cd:1.1,p:2,bl:.3,k:{t:'tela',h:0,w:'espada',piel:1}}};
const escE=q=>{let e=0;while(e<4&&q.ba>=ESCB[e+1])e++;return q.via||!e?e:1};
function regEsc(q){const e=escE(q),c=q.cab?1:0,v=q.via,u={hp:72+e*17+c*25,dmg:15+e*6.5+c*6,dt:'c',arm:3+e*4.5+c*4,spd:104,reach:58,cd:1.05-e*.05,p:2+e*1.7+c*2,bl:.3+e*.07,per:.7+e*.1+c*.1,k:{t:['tela','cuero','malla','malla','laminas'][c?4:e],h:c?3:[0,0,1,2,2][e],w:'espada',piel:1,mujer:q.mu,pelo:'#4a3324',capa:c?'#c9a24a':undefined}};
 if(v=='lanza')Object.assign(u,{m:110+e*20,spd:224,reach:100,dt:'p',dmg:u.dmg*1.15}),Object.assign(u.k,{w:'lanza',co:e%4});if(v=='escudo'){u.es=70+e*30;u.k.s=e>2?'adarga':'redondo'}if(v=='arco')Object.assign(u,{rng:680,am:36,pr:'flecha',cd:1.35,reach:50,dt:'p',dmg:u.dmg*1.1}),u.k.w='arco';
 Object.assign(CO.escud,{n:q.n,a:c?'el Leal':q.mu?'la Chica':'el Chico',rol:c?'Caballero de tu casa':ESCT[e],u});for(const k in T.h_escud)delete T.h_escud[k];Object.assign(T.h_escud,{n:q.n,hero:1,sal:0},u);if(q.mu&&c)CO.escud.a='la Leal'}
regEsc({n:'Martinico',ba:0});
{const v=registra;registra=function(s){v(s);if(s.esc)regEsc(s.esc)}}
function escAviso(){if(!S?.esc||!B||B.sim||B.o.quick||P.dead)return;const u=B.u.find(z=>z.k=='h_escud'&&!z.dead&&!z.rout);if(!u)return;const n=S.esc.n;if(!B.esA1&&P.hp<P.max*.3){B.esA1=1;letra(P,`${n}: «¡Estás malherido! Venda o retírate»`,'#ff9d86');snd('cuerno',.35)}else if(!B.esA2&&P.sta<12){B.esA2=1;letra(P,`${n}: «¡Sin aliento! No esquives ni corras»`,'#ffd9b0');snd('cuerno',.3)}else if(!B.esA3&&S.eq.arco&&P.bow&&P.arr<=2){B.esA3=1;letra(u,`${n}: «¡Pocas flechas, mi señor!»`,'#ffd9b0');snd('cuerno',.25)}}
function escuT(){if(!B.es0||B.esF||B.sim||P.dead||B.o.quick||!B.u.some(u=>u.k=='h_escud'&&!u.dead&&!u.rout))return;const e=!P.es,a=S.eq.arco&&P.bow&&P.arr<2;if(!e&&!a)return;B.esF=1;if(e){P.es=Object.assign({},B.es0.e);P.A0=B.es0.A;if(!P.hor)P.A=P.A0}if(S.eq.arco)P.arr+=10;letra(P,`${S.esc.n} te trae ${e?'otro escudo':'flechas'}`,'#ffe2a0');snd('madera')}
{const v=startBattle;startBattle=function(o){const j=S?.jur?.k,me=S&&o.mine[0]?.me&&!o.quick&&!['arena','instruccion'].includes(o.tipo),q=S?.eq,m0=q?.montura,a0=q?.arco;if(me&&j){if(j=='pie')q.montura=null;if(j=='acero')q.arco=null;o=Object.assign({},o,{moral:(o.moral||0)+({frente:12,pobre:9}[j]||0),moralE:(o.moralE||0)-(j=='cuartel'?10:0)})}
 let r;try{r=v(o)}finally{if(me&&j){q.montura=m0;q.arco=a0}}if(B&&P&&!B.i6){B.i6=1;if(P.es)B.es0={e:Object.assign({},P.es),A:P.A0||P.A};if(me&&j=='acero')P.arm+=4}return r}}
function escFin(b,w){if(!S?.esc||!S.co.escud||b?.o?.quick)return'';const q=S.esc,e0=escE(q);if(!(b?.ko||[]).includes('escud'))q.ba++;else q.ba+=.5;const e1=escE(q);regEsc(q);if(q.ba>=3&&!q.via)return`<p><b>${q.n}</b> ya no mira al suelo. Decide qué va a aprender en Compañía, pestaña Compañeros.</p>`;return e1>e0?`<p><b>${q.n}</b> ha crecido: ahora es ${ESCT[e1].toLowerCase()}.</p>`:''}
{const v=victoria;victoria=function(fp,foe,b,ex={}){const r=v(fp,foe,b,ex)+escFin(b,1);if(S.jur?.k=='cuartel'){const n=Object.values(S.pri).reduce((a,x)=>a+x,0);if(n){S.pri={};S.fama+=1;honra(1);return r+`<p>Cumples tu juramento: ${pl(n,'cautivo vuelve','cautivos vuelven')} a casa andando.</p>`}}return r}}
{const v=derrota;derrota=function(b){const t=S?escFin(b,0).replace(/<\/?p>/g,''):'';v(b);if(S&&!S.muerto&&!b?.solo)pieP(t)}}
const escH=()=>{const q=S.esc;if(!q||!S.co.escud)return'';const e=escE(q),n=Math.floor(q.ba);let h=`<h3>Tu escudero</h3>`;if(n>=3&&!q.via)h+=Object.entries(ESCV).map(([k,z])=>li(z[0],z[1],bt('escV',`Que ${q.n} aprenda esto`,k,0,'go'))).join('');else h+=`<p>${q.n} lleva ${pl(n,'batalla','batallas')} contigo.${q.cab?' Es caballero de tu casa.':e<4?` Le faltan ${ESCB[e+1]-n} batallas para subir a ${ESCT[e+1].toLowerCase()}.`:''} Si caes para siempre, recogerá el estandarte.</p>`;if(e>=4&&!q.cab)h+=li(`Armar ${q.mu?'dama':'caballero'} a ${q.n}`,'Una noche en vela, una espada bendecida y convite para todos',bt('escC','300 doblas','',S.coin<300,'go'));return h};

/* ---------- los que huyeron saben volver ---------- */
{const v=derrota;derrota=function(b){const a0={};if(S&&!b?.solo)for(const k in S.army)a0[k]=S.army[k].n;v(b);if(!S||S.muerto||b?.solo)return;const a={};let n=0;for(const k in a0){const q=Math.round((a0[k]-(S.army[k]?.n||0))*R(.25,.42));if(q>0){a[k]=q;n+=q}}if(n+size(S.army)<5)a.leva=(a.leva||0)+3;S.rez={d:S.day+RI(1,2),a};S.mis=S.day+8;pieP('Del resto, algunos corrieron. Los que corren a veces vuelven: espera un par de días antes de meterte en otra.')}}
/* una hueste grande no se desvía por cuatro arruinados: tras una derrota, unos días solo te busca gente de tu tamaño */
{const v=party;party=function(p,dt,h){if(!(S.mis>S.day)||p.cz||p.cr||p.jf||!hostile(p.f)||pw(p.a)<ppow()*2.6+14)return v(p,dt,h);const z=S.safe;S.safe=Math.max(z,1);try{return v(p,dt,h)}finally{S.safe=z}}}
function rezaD(){const q=S.rez;if(!q||q.d>S.day)return;S.rez=null;let n=0;for(const k in q.a){const m=Math.min(q.a[k],cap()-size(S.army));if(m>0){suma(S.army,k,m);n+=m}}if(n)log(`${pl(n,'soldado que dabas por perdido encuentra','soldados que dabas por perdidos encuentran')} tu hoguera`)}
/* ---------- juramentos: un voto se nota ---------- */
const JUR={pie:['Pelear a pie, como los míos','Pegas un 12 % más en cada golpe','Entras sin montura en toda batalla'],frente:['No volver la espalda','La tropa entra con 12 más de moral','Si te retiras de una batalla, rompes el voto'],pobre:['La bolsa abierta','9 de moral, y la gente lo cuenta','No guardas más de 400 doblas: lo demás se reparte cada noche'],cuartel:['Cuartel al vencido','Al enemigo le tiembla el pulso: sabe que rendirse no es morir','No haces prisioneros'],acero:['Solo acero','Ganas 4 de armadura','Dejas el arco en el carro']};
const juH=()=>{const j=S.jur;const quedan=j?Math.max(0,15-(S.day-j.d)):0;return'<h3>Juramento</h3>'+(j?li(JUR[j.k][0],`Ganas: ${JUR[j.k][1]}. Pierdes: ${JUR[j.k][2]}. Juraste el día ${j.d}; quedan ${quedan} días.`,bt('juX',quedan>0?`Atado hasta el día ${j.d+15}`:'Pedir que te absuelvan','',quedan>0)):`<p>Puedes hacer un voto delante de los tuyos. Dura al menos quince días, y romperlo cuesta honra y fama.${(S.juN||0)>S.day?` No puedes jurar hasta el día ${S.juN}.`:''}</p>`+Object.entries(JUR).map(([k,z])=>li(z[0],`Ganas: ${z[1]}. Pierdes: ${z[2]}.`,bt('juS','Jurarlo',k,(S.juN||0)>S.day))).join(''))};
function rompeJ(t){if(!S.jur)return;S.jur=null;S.juN=S.day+20;S.fama=Math.max(0,S.fama-8);honra(-12,t);if(B&&!B.sim&&!B.o?.quick&&!P?.dead&&S?.esc){const u=B.u.find(z=>z.k=='h_escud'&&!z.dead&&!z.rout);const n=S.esc.n;if(u&&P)letra(P,`${n}: «¡Roto el voto, mi señor! Ya no eres el mismo»`,'#ff9d86');snd('cuerno',.3)}}
{const v=finCombate;finCombate=function(p,z){const f=v(p,z);return(w,b,fl)=>{if(fl&&S.jur?.k=='frente')rompeJ('Has vuelto la espalda después de jurar que no lo harías');f(w,b,fl)}}}

/* ---------- espías: saber cuesta, y que no sepan también ---------- */
const AGO={puerta:['Comprar al de la puerta',150,3,.55,'Tu próximo asalto empezará con la puerta abierta'],grano:['Quemar los graneros',120,2,.6,'La guarnición pasa hambre: pierde a uno de cada cinco'],arcas:['Aligerar las arcas',40,2,.55,'Entre 200 y 500 doblas que nadie echará en falta hasta el viernes'],rumor:['Soltar una mentira grande',220,4,.45,'Su reino acaba en guerra con otro']};
const ags=()=>S.ag??={},agP=k=>cl(AGO[k][3]+S.sk.rastreo*.035+(con('jacinto')?.08:0)+(con('yusra')?.05:0)-(RH()?.05:0),.1,.92);
function agH(){const L=Object.entries(ags());return`<p>Un informador cuesta 180 doblas en la taberna de la ciudad que quieras vigilar, y seis al día. Si lo cogen, sabrán de quién era.</p>`+(L.map(([i,q])=>{const s=S.tw[i],se=NAC.includes(s.o)?S.pt.filter(p=>p.k=='lord'&&p.f==s.o&&!p.dead).slice(0,3):[];return li(`${TW[i].n}, ${F[s.o].n}`,`${size(s.ga)} en la muralla: ${listArmy(s.ga)}.${se.map(p=>` ${p.n} anda por ${lugarDe(p.x,p.y).n} con ${size(p.a)}.`).join('')}${q.pu>S.day?` <b>La puerta es tuya hasta el día ${q.pu}.</b>`:''}${q.op?` Trabaja en lo tuyo: ${AGO[q.op.k][0].toLowerCase()}, hasta el día ${q.op.d}`:''}`,q.op||s.o=='jugador'?'':Object.keys(AGO).filter(k=>k!='rumor'||NAC.includes(s.o)).map(k=>bt('agO',`${AGO[k][0]} (${AGO[k][1]}, ${Math.round(agP(k)*100)} %)`,i+','+k,S.coin<AGO[k][1])).join(''))}).join('')||'<p>No tienes a nadie en ninguna parte.</p>')+`<p class="mute">${Object.values(AGO).map(z=>`${z[0]}: ${z[4][0].toLowerCase()+z[4].slice(1)}`).join('. ')}.</p>`}
{const v=tabernaMas;tabernaMas=function(i){return v(i)+(TW[i].k=='c'&&S.tw[i].o!='jugador'?ags()[i]?li('Tu informador','Está al fondo, de espaldas. No le saludes',bt('agV','Escuchar lo que sabe')):li('Alguien que escuche por ti','Sabrás qué hay en la muralla y podrás encargarle cosas que no se firman. Seis doblas al día',bt('agN','180 doblas',i,S.coin<180||Object.keys(ags()).length>=3)):'')}}
function agDia(){const A=ags();for(const i in A){const q=A[i],s=S.tw[i];if(s.o=='jugador'){delete A[i];continue}if(S.coin<6){delete A[i];log(`Tu informador de ${TW[i].n} se cansa de no cobrar`);continue}S.coin-=6;if(!q.op){if(rnd()<.006)agCae(i,'');continue}if(q.op.d>S.day)continue;const k=q.op.k;q.op=null;if(rnd()<agP(k)){snd('sube',.5);
  if(k=='puerta'){q.pu=S.day+10;log(`${TW[i].n}: el de la puerta es tuyo durante diez días`)}if(k=='grano'){hurt(s.ga,.2);log(`Arden los graneros de ${TW[i].n}. La guarnición mengua`)}if(k=='arcas'){const c=RI(200,500);S.coin+=c;log(`Tu informador de ${TW[i].n} manda un queso muy pesado: ${pl(c,'dobla','doblas')}`)}
  if(k=='rumor'){const L=NAC.filter(x=>x!=s.o&&!war(s.o,x)&&plazas(x).length);if(L.length)declara(s.o,pick(L));else log('Ya estaban todos en guerra. La mentira no hacía falta')}}
  else if(rnd()<.55)agCae(i,AGO[k][0].toLowerCase());else log(`${TW[i].n}: no ha podido ser. Tu informador sigue dentro`)}}
function agCae(i,t){const o=S.tw[i].o;delete ags()[i];if(S.rel[o]!=null)S.rel[o]=Math.max(-100,S.rel[o]-14);honra(-3);log(`Cuelgan a tu informador en ${TW[i].n}${t?` por ${t}`:''}. Antes de morir ha dicho tu nombre`)}
function espiaE(){if((S.espN||12)>S.day)return;const L=NAC.filter(f=>hostile(f)&&plazas(f).length);if(!L.length||S.fama<35||rnd()>.12)return;S.espN=S.day+RI(9,16);const f=pick(L);if(rnd()<.42+S.sk.rastreo*.05+(con('jacinto')?.15:0)){if(mode!='mapa'||panel||B)return log(`Tus centinelas echan a un espía de ${laF(f)}`);waiting=false;return habla({n:'Un aguador que no trae agua',r:()=>({s:S.day*7%999,F:FF(f),h:0})},[`Lo han cogido contando tiendas. En el odre llevaba papel, no agua, y la letra es de ${laF(f)}.`],[['Colgarlo a la vista de todos',()=>{S.animo=(S.animo||0)+4;honra(-5);log('Cuelga de una palmera. Nadie habla en la cena');closeP();save()}],['Mandarlo de vuelta con recuerdos',()=>{honra(4);S.rel[f]=Math.min(100,S.rel[f]+5);log(`Un espía vuelve a casa entero. En ${laF(f)} no saben qué pensar`);closeP();save()}],['Pagarle el doble (150 doblas)',()=>{S.coin-=150;const c=cities(f).find(i=>!ags()[i]);if(c!=null)ags()[c]={d:S.day};log(c!=null?`Ahora escribe para ti desde ${TW[c].n}`:'Coge las doblas y desaparece');closeP();save()},()=>S.coin<150]])}
 const c=Math.min(400,Math.round(S.coin*.09));if(rnd()<.55&&c>20){S.coin-=c;log(`Falta dinero en el arcón: ${pl(c,'dobla','doblas')}. El centinela juraba que era de ${laF(f)}`)}else{for(const k in S.army){const u=S.army[k];u.h=Math.min(u.n,(u.h||0)+Math.ceil(u.n*.1))}log('Alguien echó algo en la olla. Hay gente doblada en las tiendas')}}
{const v=daily;daily=function(){v();if(!S)return;rezaD();agDia();espiaE();if(S.jur?.k=='pobre'&&S.coin>400){const c=S.coin-400;S.coin=400;S.fama+=Math.min(3,Math.round(c/150));S.animo=(S.animo||0)+2;S.cue.push(['Repartido por juramento',-c]);if(rnd()<.3)honra(1)}}}

/* ---------- asedios: parlamentar, minar y aguantar ---------- */
const parP=(s,d)=>cl(.42-pw(s.ga)/Math.max(1,ppow())*.42+(d.h||0)*.055+(d.br?.1:0)+hon()/500+S.fama/900-(s.ed.muralla?.1:0)-(RH()?.06:0),.02,.9);
function sitH(i){const s=S.tw[i],d=S.sit;if(!d||d.i!==i)return'';return bt('parl',(d.pa||0)>S.day?'No quieren hablar todavía':`Ofrecer salida con honores (${Math.round(parP(s,d)*100)} %)`,'',(d.pa||0)>S.day)+(d.br=='trabuquete'?'':bt('zapa','Minar la muralla (2 días)','',size(S.army)-herid(S.army)<8))}
const sitT=i=>S.sit?.i===i&&S.sit.av?`<p><b>${S.sit.av}</b></p>`:'';
{const v=pSitio;pSitio=function(){const d=S.sit;if(d&&d.i===cur&&!d.br&&(ags()[cur]?.pu||0)>S.day){d.br='ariete';d.av='Tu hombre ha dejado la puerta sin atrancar.'}v()}}
/* se queda con la plaza sin pelear, con las mismas consecuencias que al asaltarla */
function tomaSin(){const i=cur,s=S.tw[i];s.ga=A_({leva:1});let q=null;const v=startBattle;startBattle=o=>{q=o};try{X.asalto('escalas')}finally{startBattle=v}const e=S.est.bat,w=S.est.win;q.end(true,{o:q,kills:0,cas:{},casAl:{},down:{},ko:[],vtc:[],t:0,u:[],n:[1,0],tot:[1,1],quieto:1},false);S.est.bat=e;S.est.win=w}
function salidaN(){const s=S.tw[cur],n0=cur,a={},o=s.o;for(const k in s.ga){const n=Math.floor(s.ga[k].n*.55);if(n)a[k]={n,h:0,xp:0}}if(!size(a))return pSitio();const fp=pw(a);startBattle({tipo:'campo',mine:[{a:S.army,f:'jugador',me:1}],foe:[{a,f:o}],heroes:heroes(),kind:kindAt(TW[n0].x,TW[n0].y),hora:3,clima:climaB(),g5:1,moral:moralB()-8,moralE:8,end(w,b,fl){cur=n0;if(w){for(const k in b.down){if(!s.ga[k])continue;s.ga[k].n-=b.down[k];if(s.ga[k].n<=0)delete s.ga[k]}if(S.sit)S.sit.av='La salida ha fracasado. Dentro queda menos gente.';const r=victoria(fp*.6,o,b,{});save();return show('Salida rechazada',TW[n0].n,r+`<div class="acts">${bt('op','Volver al sitio',opi(pSitio),0,'go')}</div>`,false)}
 if(!fl&&b.down0&&b.u.filter(u=>!u.side&&!u.dead).length<2)return S.sit=null,derrota(b);aplicaBajas(b);S.sit=null;S.safe=6;save();show('Sitio levantado',TW[n0].n,`<p>Han quemado las tiendas y vuelto dentro antes de que saliera el sol. Quedan ${size(S.army)} contigo, y el sitio está roto.</p><div class="acts">${bt('cerrar','Recoger lo que queda','',0,'go')}</div>`,false)}})}
{const v=X.sitiar;X.sitiar=function(k){const d=S.sit,s=S.tw[cur];if(d){d.av='';d.h=(d.h||0)+diasM(k);if(d.h>4&&rnd()<.3*(con('amaro')?.5:1)){let n=0;for(const q in S.army){const u=S.army[q],m=Math.min(u.n-(u.h||0),Math.ceil(u.n*.09));if(m>0){u.h=(u.h||0)+m;n+=m}}if(n)d.av=`Fiebres en el campamento: ${pl(n,'enfermo','enfermos')}.`}
 if(size(s.ga)>=12&&!(d.sa>S.day)&&rnd()<(RH()?.2:.1)){d.sa=S.day+4;aviso('Abren la puerta de noche. ¡Salida!');return salidaN()}}return v.call(X,k)}}
function zapa(){const d=S.sit,i=cur,s=S.tw[i],o=s.o;if(!d)return;for(let j=0;j<2;j++){S.day++;daily();d.h=(d.h||0)+1}if(!S.sit)return;const cae=()=>{d.br='trabuquete';d.mi=1;d.av='Prendéis la madera de la galería y tres tramos de muralla se sientan en el suelo.';snd('rompe');cur=i;save();pSitio()};if(rnd()>.45)return cae();
 show('Ruido bajo tierra',TW[i].n,`<p class="lead">El agua del cubo tiembla. Están cavando hacia vosotros.</p><p>Caben nueve por la galería. Quien gane ahí abajo se queda con el muro.</p><div class="acts">${bt('op','Entrar con los mejores',opi(()=>{closeP();const a={};let m=9;for(const k of Object.keys(S.army).filter(k=>!T[k].m).sort((x,y)=>T[y].p-T[x].p)){const n=Math.min(m,S.army[k].n-(S.army[k].h||0));if(n>0){a[k]={n,h:0,xp:0};m-=n}}startBattle({tipo:'guarida',cias:1,cupo:12,mine:[{a,f:'jugador',me:1}],foe:[{a:deHombres(10+Math.min(6,S.day/25),{infante:.5,guardia:.4,quebrantahuesos:.1}),f:o}],heroes:heroes().slice(0,2),kind:'roca',hora:21.5,clima:'claro',moral:moralB(),end(w,b){aplicaBajas(b);S.est.kill+=b.kills||0;gainXp((b.kills||0)*5);cur=i;hurt(s.ga,.05);if(w)return cae();d.av='Os han echado de la galería y la han cegado.';S.hp=Math.max(S.hp,maxHp()*.25);save();pSitio()}})}),0,'go')}${bt('op','Hundirla y empezar de nuevo',opi(()=>{d.av='Habéis cegado vuestra propia mina.';pSitio()}))}</div>`,false)}

/* ---------- La última colina: aguantar hasta que no quede nadie ---------- */
let COL={m:0,l:[]};try{COL=Object.assign(COL,JSON.parse(localStorage.getItem('lys-colina')||'{}'))}catch{}
const COO=[['salteador',{bandido:.5,hondero:.2,degollador:.15,fingidor:.15},'Bajan los de siempre'],['ocre',{infante:.35,ballestero:.2,guardia:.25,cazador:.2},'La Liga manda a gente que cobra por esto'],['jarl',{bondi:.45,huscarle:.25,berserker:.15,lobo:.15},'Se oyen cuernos largos'],['espino',{infante:.3,garfio:.25,arquero:.2,mandoblero:.25},'Gente callada, con ganchos'],['kanato',{estepario:.35,danzante:.2,nokor:.2,flechero:.25},'Polvo en todo el horizonte'],['garza',{infante:.3,arquerolargo:.2,jinete:.25,coraza:.25},'Caballos con armadura, muchos'],['balanza',{sayon:.4,virote:.2,predicador:.12,verdugo:.28},'Vienen con libros y con hachas']],COJ=['garduna','halconera','molino','campanero','gemela','verja','hielo','albacea','profeta','corona'];
const COA=['sable','espadon'],COU=['camisa','malla','laminas'],COB={gente:['Seis infantes perdidos','Buscaban a otra compañía. Ya da igual',()=>suma(S.army,'infante',6)],arcos:['Cuatro arqueros con viento a favor','Traen sus propias flechas',()=>suma(S.army,'arquero',4)],hierro:['Tres guardias veteranos','Han hecho esto antes',()=>suma(S.army,'guardia',3)],picas:['Cuatro picas largas','Para cuando vengan a caballo',()=>suma(S.army,'piquero',4)],
 maestro:['Un maestro de armas','Cuatro infantes pasan a guardias',()=>{for(let i=0;i<4;i++)if(S.army.infante?.n){quita(S.army,'infante');suma(S.army,'guardia',1)}},()=>S.army.infante?.n],filo:['Piedra de amolar','Pegas un 20 % más',()=>S.col.pz.filo=(S.col.pz.filo||0)+1],piel:['Otra capa de cuero','Recibes un 14 % menos',()=>S.col.pz.piel=(S.col.pz.piel||0)+1],vino:['El vino del cirujano','Recuperas toda la vida',()=>S.hp=maxHp(),()=>S.hp<maxHp()*.7],caballo:['Un palafrén ensillado','Su dueño no lo va a necesitar',()=>S.eq.montura='palafren',()=>!S.eq.montura],
 malla:['La armadura del muerto','Te queda grande. Mejor eso que nada',()=>S.eq.cuerpo=COU[COU.indexOf(S.eq.cuerpo)+1],()=>COU.indexOf(S.eq.cuerpo)<2],espada:['Un espadón sin dueño','Pesa como una puerta y corta como ella',()=>S.eq.arma='espadon',()=>S.eq.arma!='espadon'],alma:['Una canción que todos saben','Diez más de moral en cada oleada',()=>S.col.mo+=10]};
function vaCol(){closeP();ranura=0;newState({name:form.name||'Capitán',org:'soldado',piel:form.piel,pelo:form.pelo,mujer:form.mujer,barba:form.barba?form.pelo:0});S.eq={arma:'sable',arco:'arcocaza',escudo:'adarga',casco:'capacete',cuerpo:'camisa',montura:null};S.lvl=5;S.sk.fuerza=2;S.sk.vigor=2;S.sk.tiro=1;S.sk.mando=6;S.hp=maxHp();S.co={};S.army=A_({infante:9,arquero:5,guardia:3});S.col={n:0,pz:{},mo:0,k:0};colV()}
function colO(n){const z=COO[(n-1)%COO.length],j=n%5==0?COJ[(n/5-1)%COJ.length]:null,m=(13+n*4.6+n*n*.5)*DIF[OPT.dif].tam*(j?.72:1),a=deTropas(m,z[1]);if(j)a['j_'+j]={n:1,h:0,xp:0};return{a,f:z[0],t:z[2],j}}
function colV(){const c=S.col,n=c.n+1,o=colO(n),ir=()=>show(`Oleada ${n}`,'La última colina',`<p class="lead">${o.t}${o.j?`, y con ellos viene ${T['j_'+o.j].n}`:''}.</p><p>Unos ${est1(size(o.a),n)||size(o.a)} enfrente. Contigo, ${size(S.army)}: ${listArmy(S.army)}. Vida: ${Math.round(S.hp)} de ${maxHp()}.</p><div class="acts">${bt('op','A las armas',opi(()=>{closeP();startBattle({quick:1,g5:1,tipo:'campo',pz:c.pz,mine:[{a:S.army,f:'jugador',me:1}],foe:[{a:o.a,f:o.f}],heroes:[],kind:['roca','duna','salar','oasis'][n%4],hora:[7,12,18.4,22][n%4],clima:n%6==4?'calima':'claro',moral:20+c.mo,moralE:Math.min(20,n*2),end:colF})}),0,'go')}${bt('col0','Dejar la colina')}</div>`,false);
 if(!c.n)return ir();const L=Object.keys(COB).filter(k=>!COB[k][3]||COB[k][3]()).sort(()=>rnd()-.5).slice(0,3);show(`Oleada ${c.n} rechazada`,`${pl(c.k,'derribado','derribados')} por ti hasta ahora`,`<p>Hay un rato antes de que vuelvan. Han subido dos vecinos con hoces y contigo sois ${size(S.army)+1}. Vida: ${Math.round(S.hp)} de ${maxHp()}. Puedes ocuparte de una cosa.</p>`+L.map(k=>li(COB[k][0],COB[k][1],bt('op','Elegir',opi(()=>{COB[k][2]();snd('sube',.6);ir()}),0,'go'))).join(''),false)}
function colF(w,b,fl){const c=S.col;c.k+=b.kills||0;aplicaBajas(b);for(const k in S.army)S.army[k].h=0;const yo3=b.u.find(u=>u.pl);S.hp=yo3&&!yo3.dead?Math.max(1,yo3.hp):maxHp()*.25;if(w){c.n++;S.hp=Math.min(maxHp(),S.hp+maxHp()*.35);suma(S.army,'leva',2);if(c.n>COL.m)COL.m=c.n;colG();return colV()}
 COL.l.unshift({n:c.n,k:c.k,d:OPT.dif,e:S.name});COL.l=COL.l.sort((a,b)=>b.n-a.n||b.k-a.k).slice(0,5);colG();show(fl?'Dejáis la colina':'La colina calla','La última colina',`<p class="lead">${c.n?`Aguantasteis ${pl(c.n,'oleada','oleadas')}.`:'No llegasteis a ver la segunda.'} Mañana habrá quien diga que estuvo allí.</p><div class="res"><div><b>${c.n}</b>oleadas</div><div><b>${c.k}</b>derribados por ti</div><div><b>${COL.m}</b>tu récord</div></div><div class="acts">${bt('colG','Volver a subir','',0,'go')}${bt('col0','Al inicio')}</div>`,false)}
const colG=()=>{try{localStorage.setItem('lys-colina',JSON.stringify(COL))}catch{}};
function pCol(){show('La última colina',`Récord: ${pl(COL.m,'oleada','oleadas')}`,`<p>Una compañía pequeña, una colina y todo el mundo queriendo subir. Cada oleada es mayor que la anterior. Entre una y otra eliges un refuerzo. Cada cinco viene alguien con nombre.</p>${COL.l.map((q,i)=>li(`${i+1}. ${esc(q.e)}`,`${pl(q.n,'oleada','oleadas')}, ${pl(q.k,'derribado','derribados')}, ${DIF[q.d]?.n||''}`,'')).join('')}<div class="acts">${bt('colG','Subir a la colina','',0,'go')}${bt('cerrar','Cerrar')}</div>`,true)}
{const b=document.createElement('button');b.dataset.a='col';b.textContent='La última colina';document.querySelector('#menu [data-a=rapida]').before(b)}
{const b=document.createElement('button');b.id='tE';b.textContent='Esquivar';$('tK').before(b);b.style.order=3.5|0;b.style.gridColumn=1;b.addEventListener('pointerdown',e=>{e.preventDefault();if(!panel)esquiva()});['tM','tF','tS','tB','tE','tK','tG','tA'].forEach((k,i)=>$(k).style.order=i)}

{const v=plazaMas;plazaMas=function(i){return(!S.esc&&S.day>=4&&S.est.win>=3?li('Alguien te sigue desde la fuente',`${ESCN[(S.day+i)%7][0]}, doce años y unas botas de otro. Dice que sabe limpiar armas. No sabe`,bt('escN','Tomarlo de escudero',(S.day+i)%7,0,'go')):'')+v(i)}}
Object.assign(X,{escN(i){if(S.esc)return;const[n,m]=ESCN[+i];S.esc={n,mu:m=='f'?1:0,ba:0,d:S.day};S.co.escud={d:S.day,ko:0};regEsc(S.esc);snd('sube');log(`${n} duerme esta noche con las monturas. Ya tienes escudero`);save();pTown()},escV(k){S.esc.via=k;regEsc(S.esc);snd('sube');save();pComp()},escC(){if(S.coin<300)return;S.coin-=300;S.esc.cab=1;regEsc(S.esc);honra(5);S.fama+=8;S.animo=(S.animo||0)+6;snd('clamor');log(`${S.esc.n} se levanta con espuelas. Hay quien llora y le echa la culpa al humo`);save();pComp()},
  juS(k){if(S.jur)return;S.jur={k,d:S.day};snd('cuerno',.5);honra(3);aviso(`Juraste ${JUR[k][0]}: ganas ${JUR[k][1]}; pierdes ${JUR[k][2]}. Al menos quince días.`);save();pComp()},juX(){if(S.day-S.jur.d<15)return;S.jur=null;S.juN=S.day+10;log('Un cura te absuelve del juramento y te mira por encima de las gafas que no lleva');save();pComp()},
  agV(){tD='esp';pDiary()},agN(i){if(S.coin<180)return;S.coin-=180;ags()[+i]={d:S.day};snd('moneda');save();pTown()},agO(v){const[i,k]=v.split(','),q=ags()[i];if(!q||q.op||S.coin<AGO[k][1])return;S.coin-=AGO[k][1];q.op={k,d:S.day+AGO[k][2]};snd('pagina');save();pDiary()},
  parl(){const d=S.sit,s=S.tw[cur];if(!d||(d.pa||0)>S.day)return;if(rnd()<parP(s,d)){const o=s.o,p=S.pt.filter(q=>q.k=='lord'&&q.f==o&&!q.dead).sort((a,b)=>hyp(a.x-S.x,a.y-S.y)-hyp(b.x-S.x,b.y-S.y))[0];if(p)for(const k in s.ga)if(!T[k].hero)suma(p.a,k,Math.ceil(s.ga[k].n*.6));honra(5);log(`La guarnición de ${TW[cur].n} sale con sus armas y sus banderas`);tomaSin()}else{d.pa=S.day+2;d.av=pick(['Os contestan desde la muralla con una cabra muerta.','Dicen que lo consultarán con la almohada, y que la almohada es de piedra.','El alcaide escucha hasta el final. Luego cierra la ventana.']);save();pSitio()}},
  zapa(){zapa()},col(){pCol()},colG(){vaCol()},col0(){closeP();S=null;inicio()}});

/* ---------- escudero en la noche de los pozos ---------- */
addEventListener('load',()=>alActo((id,ns)=>{
  if(!B?.ns||id!=='antorchas'||B.ns.esc13) return;
  const pz=B.ns.pozo;
  const u=alta(['h_escud','jugador',0],0,pz.x+50,pz.y,1);
  if(!u) return;
  u.e13=1;
  u.n=(S&&S.esc&&S.esc.n)||'Martinico';
  B.ns.esc13=u;
  u.escState='en_pozo';
  u.escCD=0;
  u.escBar13={};
  u.escCap13=0;
  letra(u,`${u.n}: «Voy y vengo del pozo»`,'#ffe2a0');
}));
{const v=ai;ai=function(u,dt){
  if(!u||!u.e13||!B?.ns){return v(u,dt)}
  const ns=B.ns,p=P;
  if(u.dead||u.rout){return [0,0]}
  const pz=ns.pozo;
  if(ns.pozo.perdido&&!u.escPozoPerdido13){u.escPozoPerdido13=1;u.escState='guardando';letra(u,`${u.n}: «¡Perdimos el pozo! ¡Me quedo contigo!»`,'#ff9d86');if(p&&!p.dead)letra(p,`${u.n}: «¡A tu lado hasta el fin!»`,'#ffd9b0');snd('cuerno',.3)}
  if(u.escCD>0) u.escCD-=dt;
  if(ns.bar)for(const z of ns.bar){if(z.perdido&&!u.escBar13[z.n]){u.escBar13[z.n]=1;letra(u,`${u.n}: «¡${z.n} ha caído!»`,'#ff9d86');snd('cuerno',.25)}}
  if(!u.escCap13&&ns.cap){u.escCap13=1;letra(u,`${u.n}: «¡Ahí viene el Cabeza!»`,'#ffb37a');if(p&&!p.dead)letra(p,`${u.n}: «¡Cuidado con ese bruto!»`,'#ffd9b0')}
  if(u.escCap13==1&&ns.cap&&(ns.cap.dead||ns.cap.hp<=0||ns.cap.rout)){u.escCap13=2;letra(u,`${u.n}: «¡Cayó el Cabeza! ¡Aguantad!»`,'#bfe6c4');if(p&&!p.dead)letra(p,`${u.n}: «¡Lo tumbamos!»`,'#ffe2a0');snd('cuerno',.3)}
  if(!u.escPozo13&&pz.v<50){u.escPozo13=1;letra(u,`${u.n}: «¡El pozo está a medias!»`,'#ff9d86');if(p&&!p.dead)letra(p,`${u.n}: «¡Defiende el pozo o nos quedamos sin agua!»`,'#ff9d86');snd('cuerno',.3);if(u.escState==='en_pozo'){u.escState='yendo';u.escCD=0}}
  if(!u.escAl13&&p&&!p.dead&&p.sta<12){u.escAl13=1;letra(u,`${u.n}: «¡Sin resuello, mi señor!»`,'#ffd9b0');if(p)letra(p,`${u.n}: «¡Respirad! ¡Yo os cubro!»`,'#ffe2a0');snd('cuerno',.3)}
  if(!ns.pozo.perdido&&u.escState!=='en_pozo'&&ns.cap&&!ns.cap.dead&&ns.cap.hp>0&&!u.escHuye13&&hyp(u.x-ns.cap.x,u.y-ns.cap.y)<240){
    u.escHuye13=1;u.escVuel13=u.escState;
    letra(u,`${u.n}: «¡Rescatame, mi señor!»`,'#ffd9b0');
    if(p&&!p.dead)letra(p,`${u.n}: «¡Ven a cubrirme!»`,'#ffe2a0');
    try{chispa(u.x,u.y-30,'#ffd9b0',7)}catch(e){}
    snd('cuerno',.3)
  }
  if(u.escHuye13){
    if(!ns.cap||ns.cap.dead||ns.cap.hp<=0||hyp(u.x-ns.cap.x,u.y-ns.cap.y)>420){
      u.escHuye13=0;u.escState=u.escVuel13==='entregando'?'volviendo':u.escVuel13;u.escCD=0;
      letra(u,`${u.n}: «Ya puedo volver»`,'#a9e0dd')
    } else if(p&&!p.dead){
      const dx=p.x-u.x,dy=p.y-u.y;
      u.a=Math.atan2(dy,dx);
      return [Math.cos(u.a)*u.spd,Math.sin(u.a)*u.spd];
    } else {u.escHuye13=0;u.escState='volviendo'}
  }
  if(u.escState==='guardando'){
    if(!p||p.dead) return [0,0];
    const dx=p.x-u.x,dy=p.y-u.y,d=hyp(dx,dy)||1;
    if(d<72) return [0,0];
    u.a=Math.atan2(dy,dx);
    return [Math.cos(u.a)*u.spd,Math.sin(u.a)*u.spd];
  }
  let need=false;
  if(p&&!p.dead){
    if(p.hp < p.max*.65) need=true;
    if(p.sta < 25) need=true;
    if(p.bow && (p.arr||0) < 6) need=true;
    if(!p.es && B.es0) need=true;
  }
  if(u.escState==='en_pozo'){
    if(need && u.escCD<=0){u.escState='yendo';letra(u,`${u.n}: «Voy por agua y vendas»`,'#ffd9b0');try{chispa(pz.x,pz.y-20,'#9fd8ff',8)}catch(e){}}
    if(u.escState==='en_pozo') return [0,0];
  }
  if(u.escState==='yendo'){
    if(!p||p.dead){u.escState='volviendo';}
    else if(hyp(u.x-p.x,u.y-p.y)<70){
      u.escState='entregando';
    }
  }
  if(u.escState==='entregando'){
    if(p&&!p.dead){
      if(p.hp < p.max*.65) p.hp=Math.min(p.max,p.hp+p.max*.25);
      if(p.sta < 25) p.sta=Math.min(p.smax||100,p.sta+35);
      if(p.bow && (p.arr||0) < 6) p.arr=(p.arr||0)+8;
      if(!p.es && B.es0){p.es=Object.assign({},B.es0.e);p.A0=B.es0.A;if(!p.hor)p.A=p.A0}
       letra(p,`${u.n}: «Toma, y no te rindas»`,'#ffe2a0');
       try{chispa(p.x,p.y-40,'#ffd9b0',8)}catch(e){}
       snd('madera');
    }
    u.escState='volviendo';
  }
  let tx,ty;
  if(u.escState==='yendo'){tx=p?p.x:u.x;ty=p?p.y:u.y}
  else if(u.escState==='volviendo'){tx=pz.x;ty=pz.y}
  else {tx=u.x;ty=u.y}
  const dx=tx-u.x,dy=ty-u.y,d=hyp(dx,dy)||1;
  if(u.escState==='volviendo' && hyp(u.x-pz.x,u.y-pz.y)<60){u.escState='en_pozo';u.escCD=9;ns.escLuz13=1.4;letra(u,`${u.n}: «Vuelvo al pozo, mi señor»`,'#a9e0dd');try{chispa(pz.x,pz.y-20,'#9fd8ff',8)}catch(e){}return [0,0]}
  if(u.escState==='en_pozo') return [0,0];
  u.a=Math.atan2(dy,dx);
  const speed=u.spd*(B.v3?1:1);
  return [Math.cos(u.a)*speed,Math.sin(u.a)*speed];
}}
/* ---------- escudero: frase al amanecer en La noche de los pozos ---------- */
addEventListener('load',()=>{try{alActo((id,ns)=>{
  if(!B?.ns||id!=='amanece')return;
  const u=B.ns.esc13;
  if(!u||u.dead||u.escAman13) return;
  u.escAman13=1;
  const perdido=!!(B.ns.pozo&&B.ns.pozo.perdido);
  if(perdido){
    letra(u,`${u.n}: «El pozo cayó, pero amanece. Buscaremos agua»`,'#ff9d86');
    if(P&&!P.dead) letra(P,`${u.n}: «¡Sálvate, que el agua ya no es nuestra!»`,'#ffd9b0');
  } else {
    letra(u,`${u.n}: «Amanece y el pozo sigue limpio»`,'#bfe6c4');
    if(P&&!P.dead) letra(P,`${u.n}: «Hemos aguantado la noche»`,'#ffe2a0');
  }
  snd('cuerno',.3);
})}catch(e){}});
/* ---------- escudero: grita al subir de nivel en batalla normal ---------- */
{const v=gainXp;gainXp=function(n){const nv=S?.lvl;v(n);if(nv!=null&&S&&S.lvl>nv&&B&&!B.ns&&!B.sim&&!B.o?.quick&&!P?.dead){const u=B.u.find(z=>z.k=='h_escud'&&!z.dead&&!z.rout);if(u){letra(u,pick([`${u.n}: «¡Mi señor gana renombre!»`,`${u.n}: «¡Subís de nivel, mi señor!»`,`${u.n}: «¡Más recio os veo, señor!»`]),'#ffe2a0');snd('sube',.45)}}}}
/* ---------- escudero: jalea al jugador cuando mata en batalla normal ---------- */
{const v=die;die=function(e,from){v(e,from);if(!B||B.ns||B.sim||B.o?.quick||!e?.dead||!from?.pl||P?.dead)return;const u=B.u.find(z=>z.k=='h_escud'&&!z.dead&&!z.rout);if(!u||(u.escJal13||0)>B.t)return;u.escJal13=B.t+6;letra(u,pick([`${u.n}: «¡Bien dado!»`,`${u.n}: «¡Otro al suelo!»`,`${u.n}: «¡Así, mi señor!»`]),'#ffe2a0');if(e?.k?.startsWith('j_')){letra(u,`${u.n}: «¡Cayó un grande! ¡Bien por vos!»`,'#ffd9b0');snd('clamor',.3)}}
/* ---------- escudero: frase al esquivar en batalla normal ---------- */
{const v=esquiva;esquiva=function(){const t0=P?.esT||0;const r=v();if(B&&!B.ns&&!B.sim&&!B.o?.quick&&P&&!P.dead&&P.esT>t0+.1){const u=B.u.find(z=>z.k=='h_escud'&&!z.dead&&!z.rout);if(u){letra(u,pick([`${u.n}: «¡Bien esquivado!»`,`${u.n}: «¡Así se hace!»`,`${u.n}: «¡Eso, mi señor!»`]),'#a9e0dd');snd('sube',.25);try{chispa(P.x,P.y-36,'#a9e0dd',5)}catch(e){}}}return r};ACC.esquiva=esquiva}}
/* ---------- escudero: el brocal se enciende al volver al pozo en La noche de los pozos ---------- */
addEventListener('load',()=>{try{if(typeof rebate31!=='function')return;const v=rebate31;rebate31=function(dt){v(dt);const b=B,ns=b?.ns; if(!b||!ns||!(ns.escLuz13>0)||ns.pozo?.perdido)return;const lu=b.ns31lu&&b.ns31lu[0];if(lu)lu[3]=3+3*Math.min(1,ns.escLuz13);}}catch(e){}});

