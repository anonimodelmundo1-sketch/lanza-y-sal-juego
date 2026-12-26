/* Lanza y Sal: enemigos con oficio propio. Tropas nuevas, conducta de cada una y tácticas del mando rival */
Object.assign(T,{
 pavesero:{n:'Pavesero',hp:112,dmg:21,dt:'c',arm:17,spd:78,reach:54,cd:1.15,p:4.8,sal:8,cu:120,es:260,bl:.85,k:{t:'malla',h:3,w:'espada',s:'largo'}},
 espadachin:{n:'Espadachín',hp:88,dmg:31,dt:'c',arm:8,spd:112,reach:64,cd:.78,p:5,sal:8,cu:120,bl:.55,per:1,con:'duelo',k:{t:'cuero',h:1,w:'alfanje'}},
 quebrantahuesos:{n:'Quebrantahuesos',hp:158,dmg:44,dt:'g',arm:13,spd:84,reach:74,cd:1.7,p:6.8,con:'quiebra',tam:1.1,k:{t:'laminas',h:-1,w:'maza',barba:'#3b2417'}},
 degollador:{n:'Degollador',hp:58,dmg:25,dt:'c',arm:3,spd:126,reach:50,cd:.7,p:2.6,bl:.15,per:.8,con:'acecha',k:{t:'tela',h:0,w:'espada',capa:'#2b2230',tin:'#332a3a'}},
 arponero:{n:'Arponero',hp:78,dmg:30,dt:'p',arm:6,spd:98,reach:88,cd:2.3,p:4,sal:7,cu:95,rng:250,am:3,pr:'arpon',es:0,bl:.2,con:'arpon',k:{t:'cuero',h:0,w:'lanza'}},
 tinajero:{n:'Tinajero de brea',hp:56,dmg:12,dt:'g',arm:4,spd:92,reach:50,cd:3.4,p:4,rng:270,am:4,pr:'tinaja',per:.6,con:'fuego',k:{t:'cuero',h:0,w:'maza',tin:'#6a4326'}},
 penitente:{n:'Penitente de la sal',hp:104,dmg:36,dt:'c',arm:0,spd:116,reach:72,cd:1,p:2.7,per:.35,con:'fanatico',k:{t:'tela',h:-1,w:'montante',tin:'#d8cdb8'}},
 alferez:{n:'Alférez',hp:96,dmg:24,dt:'p',arm:14,spd:92,reach:92,cd:1.2,p:4.6,sal:9,cu:140,es:80,bl:.45,con:'mando',k:{t:'malla',h:2,w:'lanza',capa:'#c9a24a'}},
 jabalinero:{n:'Jabalinero montado',hp:80,dmg:27,dt:'p',arm:6,spd:226,reach:60,cd:2.6,p:5.8,sal:9,cu:150,m:85,rng:290,am:4,pr:'venablo',bl:.1,per:.6,k:{t:'cuero',h:1,w:'espada',co:1}}});
T.guardia.xp=80;T.guardia.up=['pavesero','alferez'];T.infante.up.push('espadachin');T.jinete.up.push('jabalinero');T.leva.up.push('arponero');
const PROPIA={garza:['arponero','jabalinero'],ocre:['espadachin','quebrantahuesos'],espino:['degollador','penitente'],balanza:['quebrantahuesos','tinajero'],libre:['arponero','alferez']},MANO={venablo:540,arpon:470,tinaja:400},
 INFO={pavesero:'escudo enorme, tapa a los suyos',espadachin:'para y contesta, busca a los jefes',quebrantahuesos:'rompe escudos y tumba de un mazazo',degollador:'rodea y va a por la espalda y los arqueros',arponero:'su arpón te clava la pierna y te arrastra',tinajero:'tira brea ardiendo',penitente:'nunca huye',alferez:'mientras siga en pie, los suyos aguantan',jabalinero:'dispara al galope'};
/* bandas de salteadores, cada una con su gente */
const BANDAS=[['Rateros del salar',1,{}],['Contrabandistas de la ría',1,{arponero:.28}],['Desertores',6,{infante:.35,guardia:.12,ballestero:.12}],['Lobos de duna',8,{batidor:.22,degollador:.3,jabalinero:.08}],['Cortacuerdas',5,{degollador:.36}],['Penitentes de la sal',12,{penitente:.55,quebrantahuesos:.1}],['Quemapozos',15,{tinajero:.2,quebrantahuesos:.14,degollador:.12}]];
function bandaDe(d,a){const L=BANDAS.filter(b=>b[1]<=d+3),b=elige12(L,d),q=Object.assign({},a),t=Object.values(a).reduce((x,y)=>x+y,0);let q0=a.bandido;for(const k in b[2]){const n=Math.floor(t*b[2][k]*R(.8,1.2)*(T.bandido.p*1.6)/T[k].p+rnd()*.6);if(n>0){q[k]=(q[k]||0)+n;q0-=n*T[k].p/T.bandido.p*.75}}q.bandido=Math.max(1,q0);return[b[0],q]}
let refFx;const refF=(f,d)=>({[PROPIA[f][0]]:RI(1,2)+d*3,[PROPIA[f][1]]:d>.35?d*2.4:0,pavesero:d>.3?1+d*2:0,alferez:d>.5?1:0});
/* ---------- a quién elige cada uno ---------- */
function pesaB(u,t,e,d){if((e.nat||0)>2)d*=1+.11*(e.nat-2);if(e.hp<e.max*.35)d*=.9;if(t.con=='acecha'){if(e.g=='arc')d*=.5;if(e.k&&T[e.k].con=='mando')d*=.6;if(e.st!='idle'||e.tg&&e.tg!=u)d*=.8;if(e.k&&T[e.k].ac)d*=1.6}else if(t.con=='duelo'){if(e.pl||e.k&&(T[e.k].hero||T[e.k].jefe))d*=.55}else if(t.con=='quiebra'){if(e.es>0&&!e.pl||e.pl&&e.es)d*=.75}return d}
/* ---------- cómo se mueve cada uno ---------- */
function conducta(u,t,e,d,ea){const C=t.con;
 /* malherido, da un paso atrás para respirar mientras otro ocupa su sitio */if(u.per>.5&&!u.m&&C!='fanatico'&&RH()){if(u.rsp>B.t){u.a=ea;return[-Math.cos(ea)*u.spd*.6,-Math.sin(ea)*u.spd*.6]}if(u.hp<u.max*.34&&d<190&&!(u.rsn>B.t)&&B.n[u.side]>6&&rnd()<.03){u.rsn=B.t+26;u.rsp=B.t+R(2.5,4.5);u.blk=u.es>0?1.2:0}}
 if(C=='acecha'&&!B.wall&&d<760&&d>u.reach*1.05){const fr=adiff(Math.atan2(u.y-e.y,u.x-e.x),e.a);if(Math.abs(fr)<2.1){const r=Math.max(u.reach*1.3,Math.min(d,260)),s=fr>=0?1:-1,a=e.a+s*Math.min(PI,Math.abs(fr)+.9),X=e.x+Math.cos(a)*r,Y=e.y+Math.sin(a)*r,b=Math.atan2(Y-u.y,X-u.x);u.a=d<120?ea:b;return[Math.cos(b)*u.spd*1.06,Math.sin(b)*u.spd*1.06]}}
 if(C=='mando'&&d>120&&!u.sq&&B.n[u.side]>4){const L=B.grp[u.side].inf,s=u.side?1:-1,X=cl(L.x+s*150,40,B.w-40),Y=L.y,D=hyp(X-u.x,Y-u.y);u.a=ea;if(D<40)return[0,0];const a=Math.atan2(Y-u.y,X-u.x);return[Math.cos(a)*u.spd*.9,Math.sin(a)*u.spd*.9]}
 if(C=='fuego'&&d<190&&u.cd>.4&&!e.m){u.a=ea+PI;return[-Math.cos(ea)*u.spd,-Math.sin(ea)*u.spd]}
 return null}
/* ---------- efectos ---------- */
function efectoP(a,e){if(a.q=='arpon'&&!e.dead&&!(e.blk>0&&(e.pl?e.es:e.es>0))){const m=e.m||e.hor;if(m){if(e.pl){if(!(e.reh>B.t))planta0(e)}else{e.stun=Math.max(e.stun,.8);e.vx*=.2;e.vy*=.2}}else{if(RH()){const h=e.her||(e.her={b:0,p:0,s:0});h.p=Math.min(1,h.p+.45);h.s=Math.min(2.2,h.s+.6);h.de={x:a.by.x,y:a.by.y,stun:0}}e.stun=Math.max(e.stun,.55);const an=Math.atan2(a.by.y-e.y,a.by.x-e.x);e.vx+=Math.cos(an)*330;e.vy+=Math.sin(an)*330}if(e.pl)letra(e,'¡Arpón!','#ff9d86')}if(a.q=='tinaja')arde(a.x,a.y,a.s)}
function planta0(u){u.reh=B.t+3;u.enc=1;snd('relincho',vol(u));u.rv=0;u.vx*=.2;u.vy*=.2;u.stun=.4}
function arde(x,y,s){(B.fue=B.fue||[]).push({x,y,t:7,n:0});snd('rompe',B.sim?.1:.7);if(B.sim)return;if(B.v3)for(let i=0;i<14;i++)parti({x:pX(x)+R(-.8,.8),y:pY(x,y)+.2,z:pZ(y)+R(-.8,.8),vx:R(-1.6,1.6),vy:R(1,3.2),vz:R(-1.6,1.6),t:0,T:R(.4,.9),r:R(.3,.6),g:-.2,fu:1,c:[1,1,1],al:-.8,ro:0})}
let tFue=0;function fuegos(dt){if(!B.fue?.length)return;for(const f of B.fue){f.t-=dt;f.n-=dt;const go=f.n<0;if(go)f.n=.5;for(const u of B.u){if(u.dead||Math.abs(u.x-f.x)>62||Math.abs(u.y-f.y)>62)continue;const d=hyp(u.x-f.x,u.y-f.y);if(d>58)continue;if(go){u.hp-=(u.pl?4.5*DIF[OPT.dif].dano:6)*(u.m||u.hor?.7:1);u.fl=Math.min(16,(u.fl||0)+2.5);if(u.pl){vinet=Math.min(1,vinet+.35);if(rnd()<.4)letra(u,'¡Te quemas!','#ffb070')}if(u.hp<=0){die(u,{x:f.x,y:f.y,stun:0});continue}if(u.m||u.hor){u.enc=1;const a=Math.atan2(u.y-f.y,u.x-f.x);u.vx+=Math.cos(a)*170;u.vy+=Math.sin(a)*170}}}
  if(B.sim)continue;if(B.v3){if(rnd()<dt*26)parti({x:pX(f.x)+R(-1.1,1.1),y:pY(f.x,f.y)+R(0,.2),z:pZ(f.y)+R(-1.1,1.1),vx:R(-.2,.2),vy:R(.9,1.9),vz:R(-.2,.2),t:0,T:R(.45,.8),r:R(.3,.55)*Math.min(1,f.t/2+.3),g:-.25,fu:1,c:[1,1,1],al:-.8,ro:0});if(rnd()<dt*5)parti({x:pX(f.x)+R(-.6,.6),y:pY(f.x,f.y)+1.2,z:pZ(f.y)+R(-.6,.6),vx:R(.1,.5),vy:R(1,1.7),vz:R(-.2,.2),t:0,T:R(2,3.4),r:.4,g:.6,c:[.09,.08,.08],al:.3,ro:rnd()})}else if(rnd()<dt*18)B.fx.push({x:f.x+R(-26,26),y:f.y+R(-12,12),vx:R(-10,10),vy:R(-60,-25),t:R(.3,.7),t0:.7,c:pick(['#ff9a3a','#ffcf5a','#d9481f']),r:R(5,12),p:1})}B.fue=B.fue.filter(f=>f.t>0)}
/* estela de la tinaja en el aire */
function vuelaT(a){if(B.sim)return;for(let i=0;i<2;i++)parti({x:pX(a.x)+R(-.05,.05),y:a.z/ME+R(-.05,.05),z:pZ(a.y)+R(-.05,.05),vx:R(-.2,.2),vy:R(0,.5),vz:R(-.2,.2),t:0,T:R(.18,.34),r:R(.12,.24),g:-.1,fu:1,c:[1,1,1],al:-.9,ro:0})}
/* ---------- el alférez y su estandarte ---------- */
function alfereces(){for(const u of B.u)if(!u.dead&&u.tg&&!u.tg.dead)u.tg.nat=0;for(const u of B.u)if(!u.dead&&u.tg&&!u.tg.dead)u.tg.nat=(u.tg.nat||0)+1;for(const u of B.u){if(u.dead||u.pl||u.rout||T[u.k].con!='mando')continue;B.mor[u.side]=Math.min(100,B.mor[u.side]+.16);for(const o of B.u)if(o.side==u.side&&!o.dead&&!o.pl&&Math.abs(o.x-u.x)<520&&Math.abs(o.y-u.y)<520){o.mie=(o.mie||0)-6;if(o.rout&&B.mor[u.side]>30&&rnd()<.05)o.rout=0}}}
function caeAlf(e){if(e.k&&T[e.k].con=='mando'){B.mor[e.side]-=9;for(const o of B.u)if(o.side==e.side&&!o.dead&&!o.pl&&hyp(o.x-e.x,o.y-e.y)<560)o.fl=Math.min(16,(o.fl||0)+8);if(!B.sim)aviso(e.side?'Cae su estandarte':'¡Cae vuestro estandarte!')}}
function pintaEst(){const b=V3.bat;for(const u of B.u){if(u.pl||!u.k||T[u.k].con!='mando')continue;if(u.dead){if(u.est3){b.g.remove(u.est3);u.est3=null}continue}if(!u.est3){const g0=new THREE.Group,O=new Geo(0);OBR.asta(O,lugarT(0,0,0),0,0,0,3.5);g0.add(mallaObra(O),bandera3(0,3,0,u.f,.9,0));b.g.add(u.est3=g0);(b.ests=b.ests||[]).push(u)}const a=PI/2-u.a,c=Math.cos(a),s=Math.sin(a);u.est3.visible=!(u.r3&&u.r3.fi<0);u.est3.position.set(pX(u.x)-s*.32,pY(u.x,u.y,u.mz||0)+.02,pZ(u.y)-c*.32);u.est3.rotation.set(.05,PI/2-(TC.on?TC.a:V3.a),0)}if(b.ests)b.ests=b.ests.filter(u=>{if(u.dead&&u.est3){b.g.remove(u.est3);u.est3=null}return!u.dead})}
/* ---------- el mando enemigo elige plan según lo que ve ---------- */
function planB(){const tac=DIF[OPT.dif].tac,g1=B.grp[1],E=B.u.filter(u=>u.side),M=B.u.filter(u=>!u.side&&!u.pl),nE=E.length,k=(L,f)=>L.filter(f).length,ar1=k(E,u=>u.g=='arc'),ar0=k(M,u=>u.g=='arc'),in1=E.filter(u=>u.g=='inf').sort((a,b)=>a.y-b.y),ca1=k(E,u=>u.g=='cab');
 if(B.plan=='carga'&&B.o.foe[0].f=='salteador'&&B.tp=='campo'&&nE>=9&&rnd()<tac*.55){/* emboscada: una parte espera escondida en un costado */const s=rnd()<.5?-1:1,L=E.filter(u=>u.g=='inf'||u.m).sort(()=>rnd()-.5).slice(0,Math.round(nE*.32));if(L.length>2){const X=B.w*(B.v3?.3:.42),Y=B.h/2+s*(B.h/2-(B.v3?260:140));L.forEach((u,i)=>{u.g='fla';u.x=X+(i%4-1.5)*46;u.y=cl(Y+(i>>2)*40*s,B.v3?40:100,B.h-40);u.a=-s*PI/2});g1.fla={o:'aguantar',f:'disp',x:X,y:Y};B.plan='emboscada';B.lado=s;g1.inf.o='avanzar'}return}
 if(!['avance','flanqueo','pinza'].includes(B.plan)||rnd()>tac*1.1||B.tp!='campo')return;
 if(B.plan=='pinza')return;if(ar1>=4&&ar1>ar0*1.35){B.plan='hostiga';g1.inf.f='muro';g1.arc.o='avanzar';return}
 if(in1.length>=9){if(ca1>=2&&rnd()<.5){B.plan='senuelo';return}B.plan='reserva';const L=in1.slice().sort((a,b)=>b.per-a.per).slice(0,Math.round(in1.length*.28));for(const u of L)u.g='fla';g1.fla={o:'aguantar',f:'linea',x:g1.inf.x+300,y:g1.inf.y};return}
 if(ca1>=2)B.plan='flanqueo'}
function jefe2(){const tac=DIF[OPT.dif].tac;if(!B.grp[1].inf||B.plan=='x'||B.plan=='muralla'||B.plan=='guarida')return;const g1=B.grp[1],a=centro(1),b=centro(0);if(!a||!b)return;const q=B.E.fd,d=hyp(a[0]-b[0],a[1]-b[1])/q,qt=q>1?1.6:1,L1=B.u.filter(u=>u.side&&!u.dead&&!u.rout),va=(o,X,Y,v=58)=>{X=cl(X,60,B.w-60);Y=cl(Y,90,B.h-60);const D=hyp(X-o.x,Y-o.y),p=v*(q>1?1:.6);if(D>p){o.x+=(X-o.x)/D*p;o.y+=(Y-o.y)/D*p;return 0}return 1},dice=t=>{if(B.n[1]>4)aviso(t)};
 if(B.plan=='emboscada'){if(!B.emb&&(d<520||B.t>11*qt)){B.emb=1;g1.fla.o='cargar';g1.inf.o='cargar';dice(B.lado>0?'¡Emboscada por la derecha!':'¡Emboscada por la izquierda!');if(!B.sim)snd('cuerno',.6)}}
 if(B.plan=='hostiga'){const M=B.u.filter(u=>!u.side&&!u.dead);if(!B.hs){const an=Math.atan2(a[1]-b[1],a[0]-b[0]),r=560*q;if(d>640)g1.inf.o='avanzar';else{g1.inf.o='aguantar';va(g1.inf,b[0]+Math.cos(an)*r,b[1]+Math.sin(an)*r,40)}const am=B.u.filter(u=>u.side&&u.g=='arc'&&!u.dead&&u.am>0).length;if(!am||B.t>46*qt||d<380||B.mor[0]<44){B.hs=1;g1.inf.o='cargar';g1.cab.o='cargar'}}}
 if(B.plan=='reserva'){if(!B.rsv){if(d<430){g1.inf.o='cargar';B.con??=B.t}va(g1.fla,a[0]+330*(q>1?1:.7),a[1]);if(B.t>24*qt)g1.cab.o='cargar';if(B.con&&(B.t-B.con>9||B.mor[1]<54)){/* mete la reserva por el lado más flaco */let s=0;for(const u of B.u)if(!u.side&&!u.dead)s+=Math.sign(u.y-b[1]);B.lado=s>0?-1:1;B.rsv=B.t;dice('Sacan la reserva')}}else if(B.rsv>0&&(va(g1.fla,b[0]-40,b[1]+B.lado*360,90)||B.t-B.rsv>9)){g1.fla.o='cargar';B.rsv=-1}}
 if(B.plan=='senuelo'){B.fs??=0;if(B.fs==0){if(d<430){g1.inf.o='cargar';B.con??=B.t}va(g1.cab,b[0]+420*(q>1?1:.6),b[1]+(B.lado??=rnd()<.5?-1:1)*760*(q>1?1:.55));if(B.con&&B.t-B.con>8){B.fs=1;B.con=B.t;g1.inf.o='aguantar';g1.inf.ret=1;g1.inf.x=cl(a[0]+720*(q>1?1:.6),60,B.w-60);g1.inf.y=a[1];g1.arc.o='aguantar';g1.arc.x=g1.inf.x+90;g1.arc.y=a[1];dice('Se retiran en orden. Cuidado: puede ser un señuelo')}}else if(B.fs==1&&B.t-B.con>6.5*qt){B.fs=2;g1.inf.ret=0;for(const k in g1)g1[k].o='cargar';if(!B.sim)snd('cuerno',.6);dice('¡Dan media vuelta!')}}
 if(B.plan=='flanqueo'&&!B.cfl){const L=B.u.filter(u=>!u.side&&!u.dead&&u.g=='arc'),A=L.length?[L.reduce((s,u)=>s+u.x,0)/L.length,L.reduce((s,u)=>s+u.y,0)/L.length]:b;B.lado??=rnd()<.5?-1:1;const ya=va(g1.cab,A[0]+60,A[1]+B.lado*720*(q>1?1:.5),92);g1.cab.o='aguantar';if(ya||B.t>30*qt||B.mor[1]<50){B.cfl=1;g1.cab.o='cargar';dice(B.lado>0?'¡Caballería por la derecha!':'¡Caballería por la izquierda!')}}
 /* ve venir una carga de caballería y cierra filas: basta un jinete que galopa de cerca o tres que se acercan */if(tac>.3){let n=0;for(const u of B.u)if(!u.side&&!u.dead&&(u.m||u.hor)&&!u.rout){const X=a[0]-u.x,Y=a[1]-u.y,D=hyp(X,Y),al=D?(u.vx*X+u.vy*Y)/D:0;if(D<1000&&D>150&&al>95)n+=D<680&&al>135*B.E.fq?2:1}const g0=g1.inf;if(n>=2&&!(B.rea>B.t)&&!g0.ret&&!(B.reN>3)){B.rea=B.t+5.5;B.reN=(B.reN||0)+1;B.reO=[g0.o,g0.f];g0.o='aguantar';g0.f='muro';const I=L1.filter(u=>u.g=='inf');if(I.length){g0.x=I.reduce((s,u)=>s+u.x,0)/I.length;g0.y=I.reduce((s,u)=>s+u.y,0)/I.length}}else if(B.reO&&!(B.rea>B.t)){[g0.o,g0.f]=B.reO;B.reO=null}
  /* castigado por tus flechas y sin tiradores con que contestar, corre a cerrar */if(!B.pri&&B.mor[1]<58&&d>450&&!L1.some(u=>u.g=='arc')&&g0.o!='cargar'&&!g0.ret){B.pri=1;g0.f='disp';g0.o='cargar'}}}
/* ---------- gente de guerra de toda la Edad Media ---------- */
Object.assign(T,{
 campesino:{n:'Campesino alzado',hp:40,dmg:12,dt:'p',arm:0,spd:94,reach:78,cd:1.35,p:.8,bl:.04,k:{t:'tela',h:0,w:'horca',tin:'#8a7350'}},
 alabardero:{n:'Alabardero',hp:98,dmg:36,dt:'c',arm:14,spd:86,reach:104,cd:1.4,p:5.2,sal:8,cu:120,bl:.18,ac:1,k:{t:'malla',h:4,w:'alabarda'}},
 mandoblero:{n:'Mandoblero',hp:112,dmg:42,dt:'c',arm:17,spd:94,reach:88,cd:1.35,p:6.4,sal:11,cu:170,bl:.25,per:.8,con:'barre',k:{t:'laminas',h:1,w:'montante'}},
 hombrearmas:{n:'Hombre de armas',hp:128,dmg:30,dt:'g',arm:23,spd:84,reach:58,cd:1.02,p:6.6,sal:11,cu:170,es:140,bl:.5,k:{t:'laminas',h:3,w:'maza',s:'adarga'}},
 caballero:{n:'Caballero de la Orden',hp:160,dmg:46,dt:'p',arm:27,spd:210,reach:104,cd:1.25,p:10,sal:20,cu:380,m:200,es:130,bl:.35,per:.9,k:{t:'laminas',h:3,w:'lanza',s:'adarga',co:3,b:1,capa:'#e8ddcb'}},
 sargento:{n:'Sargento montado',hp:104,dmg:32,dt:'p',arm:14,spd:218,reach:98,cd:1.2,p:6,sal:11,cu:190,m:120,es:80,bl:.25,k:{t:'malla',h:2,w:'lanza',s:'redondo',co:1}},
 almogavar:{n:'Almogávar',hp:86,dmg:34,dt:'p',arm:5,spd:118,reach:62,cd:1.5,p:4.4,sal:7,cu:100,rng:260,am:2,pr:'venablo',es:0,bl:.3,per:.75,k:{t:'cuero',h:-1,w:'espada',barba:'#2a1d18'}},
 arquerolargo:{n:'Arquero de arco largo',hp:72,dmg:36,dt:'p',arm:5,spd:94,reach:48,cd:2,p:5,sal:9,cu:140,rng:800,am:30,pr:'flecha',per:.85,k:{t:'cuero',h:1,w:'arco',tin:'#56663a'}},
 balpaves:{n:'Ballestero de pavés',hp:88,dmg:56,dt:'p',arm:14,spd:78,reach:46,cd:3.8,p:5.2,sal:9,cu:140,rng:660,am:18,pr:'virote',per:.8,k:{t:'malla',h:4,w:'ballesta'}},
 mangualero:{n:'Mangualero',hp:92,dmg:33,dt:'g',arm:10,spd:94,reach:66,cd:1.25,p:4.8,sal:8,cu:110,es:70,bl:.25,con:'mangual',k:{t:'cuero',h:2,w:'mangual',s:'redondo'}},
 piquerovet:{n:'Piquero de cuadro',hp:112,dmg:32,dt:'p',arm:17,spd:82,reach:132,cd:1.25,p:5.8,sal:9,cu:140,bl:.15,ac:1,per:.75,k:{t:'laminas',h:1,w:'pica'}}});
T.piquero.xp=90;T.piquero.up=['alabardero','piquerovet'];T.guardia.up.push('hombrearmas');T.espadachin.xp=110;T.espadachin.up=['mandoblero'];T.jinete.up.push('sargento');T.sargento.xp=160;T.coraza.xp=170;T.coraza.up=T.sargento.up=['caballero'];T.tirador.xp=100;T.tirador.up=['arquerolargo'];T.ballestero.xp=100;T.ballestero.up=['balpaves'];T.venablo.xp=80;T.venablo.up=['almogavar'];
Object.assign(INFO,{campesino:'muchos, baratos y con poca fe',alabardero:'corta a pie y desmonta jinetes',mandoblero:'cada tajo alcanza a tres',hombrearmas:'placas y maza: solo cede a los golpes fuertes',caballero:'la carga que decide batallas',sargento:'jinete con lanza, malla y escudo',almogavar:'tira dos venablos y se echa encima',arquerolargo:'el que más lejos llega',balpaves:'su virote atraviesa placas',mangualero:'la bola pasa por encima del escudo',piquerovet:'el muro donde se clavan los caballos'});
PROPIA.garza.push('sargento','alabardero','caballero');PROPIA.ocre.push('hombrearmas','balpaves','mandoblero');PROPIA.espino.push('almogavar','arquerolargo','mangualero');
{const v=refF;refFx=(f,d)=>{const q=v(f,d),L=PROPIA[f];q[L[2]]=(q[L[2]]||0)+RI(0,2)+d*2;q[L[3]]=(q[L[3]]||0)+(d>.2?RI(0,1)+d*2:0);q[L[4]]=(q[L[4]]||0)+(d>.7?d*1.3:0);return q}}
BANDAS.push(['Campesinos alzados',1,{campesino:.75}],['Compañía rota',14,{hombrearmas:.14,ballestero:.16,mangualero:.14}],['Bandoleros de la sierra',10,{almogavar:.3,arponero:.1}],['Segundones sin tierra',20,{sargento:.16,mandoblero:.12,espadachin:.12}]);

/* Noche de los pozos: cada oleada ataca la brecha con menos defensores */
addEventListener('load',()=>{
  if(typeof ola31!='function')return;
  const NOM=['Horno','Arrieros','Huertas'],v=ola31;
  ola31=function(id){
    const ns=B?.ns,saved=B.wall&&B.wall.gaps;let elegido=-1;
    if(ns&&ns.bar&&saved&&saved.length){
      let me=1e9;
      for(let i=0;i<ns.bar.length&&i<saved.length;i++){
        const z=ns.bar[i];if(z.perdido)continue;
        let d=0;
        for(const u of B.u)if(!u.side&&!u.dead&&!u.rout&&hyp(u.x-z.x,u.y-z.y)<320)d++;
        if(d<me){me=d;elegido=i;}
      }
    }
    if(elegido<0)return v(id);
    B.wall.gaps=[saved[elegido]];
    let r;
    try{r=v(id);}finally{B.wall.gaps=saved;}
    aviso('¡Por el '+NOM[elegido]+'!');
    return r;
  };
});

/* Noche de los pozos: una brecha que aguanta sin enemigos da aliento y se grita */
addEventListener('load',()=>{
  if(typeof battleTick!='function')return;
  const v=battleTick;
  battleTick=function(dt){const b=B;v(dt);if(!B||B!=b||B.over)return;const ns=B.ns;if(!ns||!ns.bar||!B.wall)return;
    if(B.t<(B.ag21||0))return;B.ag21=B.t+.2;
    const R2=230*230;
    for(const z of ns.bar){if(z.perdido){z.ag21=0;continue}
      let en=0,def=null,dd=1e9;
      for(const u of B.u){if(u.dead||u.rout||u.m)continue;const dx=u.x-z.x,dy=u.y-z.y,d2=dx*dx+dy*dy;if(d2>R2)continue;if(u.side)en++;else if(!u.pl&&d2<dd){dd=d2;def=u}}
      if(en||!def){z.ag21=0;continue}
      if(!z.ag21)z.ag21=B.t;
      if(B.t-z.ag21<5||B.t<(z.agv21||0))continue;
      z.agv21=B.t+12;z.ag21=B.t;
      if(def.hp!=null&&def.max!=null)def.hp=Math.min(def.max,def.hp+Math.max(8,def.max*.08));
      if(!B.sim){letra(def,'¡Aguantamos!','#bfe6c4');aviso('¡La brecha del '+z.n+' aguanta!');if(typeof snd=='function')snd('cuerno',.25)}
    }
  };
});

/* Líneas de batalla: cuando cae un jefe enemigo, los de alrededor titubean y se lee «¡Sin jefe!» */
addEventListener('load',()=>{
  if(typeof die!='function')return;
  const d=die;
  die=function(e,from){const jefe=e.side==1&&!e.dead&&e.k&&T[e.k]&&(T[e.k].con=='mando'||T[e.k].jefe);d(e,from);if(jefe&&!B.sim&&!B.over){for(const o of B.u)if(o.side==1&&!o.dead&&!o.rout&&!o.pl&&o!=e&&hyp(o.x-e.x,o.y-e.y)<320){o.stun=Math.max(o.stun||0,.6);o.st='idle';o.tg=null}letra(e,'¡Sin jefe!','#ffb37a');aviso('¡El jefe enemigo ha caído!');}};
});

/* Noche de los pozos: cada oleada trae portaestandarte. Si cae, los suyos titubean y otro recoge el pendón */
function portaDeOleada21(nuevos){
  const cand=nuevos.filter(u=>u&&u.side==1&&!u.pl&&!u.dead&&u.k!='cabecilla'&&!u.m);
  if(!cand.length)return null;
  const rango=k=>k=='sayon'?5:k=='guardia'?4:k=='bandido'?3:k=='quebrantahuesos'?2:1;
  let best=null,bp=-1;
  for(const u of cand){const p=rango(u.k)+(u.g=='inf'?.3:0);if(p>bp){bp=p;best=u}}
  return best;
}
addEventListener('load',()=>{
  if(typeof ola31!='function')return;
  const v=ola31;
  ola31=function(id){
    const ns=B?.ns;
    if(!ns||!B.u)return v(id);
    const n0=B.u.length,r=v(id),nuevos=B.u.slice(n0);
    const gen=(ns.olaGen21=(ns.olaGen21||0)+1);
    for(const u of nuevos)if(u.side==1)u.oleada21=gen;
    const p=portaDeOleada21(nuevos);
    if(p){p.porta21=1;ns.porta21=p;}
    return r;
  };
});
/* el pendón ondea sobre el portaestandarte en 3D y en 2D */
function pintaPorta21(){
  const b=typeof V3!='undefined'&&V3.bat;
  if(!b||!b.g||!B||!B.ns)return;
  for(const u of B.u){
    const on=!!u.porta21&&!u.dead&&!u.rout&&!u.pl;
    if(!on){if(u.est21){try{b.g.remove(u.est21)}catch(e){}u.est21=null;}continue;}
    if(!u.est21){
      try{
        const g0=new THREE.Group(),O=new Geo(0);
        OBR.asta(O,lugarT(0,0,0),0,0,0,3.8);
        g0.add(mallaObra(O),bandera3(0,3.3,0,u.f||'balanza',1.05,0));
        b.g.add(u.est21=g0);
      }catch(e){continue;}
    }
    const a=PI/2-u.a,c=Math.cos(a),s=Math.sin(a);
    u.est21.visible=!(u.r3&&u.r3.fi<0);
    u.est21.position.set(pX(u.x)-s*.34,pY(u.x,u.y,u.mz||0)+.02,pZ(u.y)-c*.34);
    u.est21.rotation.set(.05,PI/2-(TC.on?TC.a:V3.a),0);
  }
}
{const v=pintaEst;pintaEst=function(){v();try{pintaPorta21()}catch(e){}}}
addEventListener('load',()=>{
  if(typeof drawBattle!='function')return;
  const v=drawBattle;
  drawBattle=function(dt){
    const r=v(dt);
    try{
      if(!B||B.v3||B.over||!B.ns||typeof cx==='undefined'||!cx)return r;
      for(const u of B.u){
        if(!u.porta21||u.dead||u.rout||u.pl)continue;
        const x=u.x,y=u.y-(u.m?118:80),o=Math.sin((B.t||0)*6+u.id)*2;
        cx.save();
        cx.strokeStyle='#3b1c14';cx.lineWidth=2.2;cx.lineCap='round';
        cx.beginPath();cx.moveTo(x+7,y-32);cx.lineTo(x+7,y+3);cx.stroke();
        cx.fillStyle='#c9483f';cx.strokeStyle='rgba(28,10,14,.75)';cx.lineWidth=1.2;
        cx.beginPath();cx.moveTo(x+7,y-32);cx.lineTo(x+27,y-28+o*.4);cx.lineTo(x+23,y-17+o);cx.lineTo(x+7,y-20);cx.closePath();cx.fill();cx.stroke();
        cx.fillStyle='#f7c766';cx.fillRect(x+12,y-27,2.4,6.5);
        cx.restore();
      }
    }catch(e){}
    return r;
  };
});
addEventListener('load',()=>{
  if(typeof die!='function')return;
  const v=die;
  die=function(e,from){
    const era=!!(e&&!e.dead&&e.porta21&&B?.ns&&!B.over);
    const r=v(e,from);
    if(!era||!B||B.over)return r;
    e.porta21=0;
    if(e.est21){try{if(V3?.bat?.g)V3.bat.g.remove(e.est21)}catch(_){}e.est21=null;}
    const ola=e.oleada21,R2=460*460;
    let n=0;
    for(const o of B.u){
      if(o===e||o.side!=1||o.dead||o.pl||o.rout)continue;
      const misma=ola!=null&&o.oleada21===ola;
      const dx=o.x-e.x,dy=o.y-e.y;
      if(!misma&&dx*dx+dy*dy>R2)continue;
      o.stun=Math.max(o.stun||0,.85);
      o.st='idle';o.tg=null;o.at=null;o.hold=0;o.pend=null;
      o.vx*=.25;o.vy*=.25;
      if(!B.sim&&n<2&&misma&&typeof letra=='function'){
        letra(o,typeof pick=='function'?pick(['¡El pendón!','¿Ahora qué?']):'¡El pendón!','#d7d0c4');n++;
      }
    }
    if(B.mor)B.mor[1]=Math.max(0,(B.mor[1]||0)-4);
    (B.pend21=B.pend21||[]).push({x:e.x,y:e.y,ola,t:B.t+.85});
    if(!B.sim&&typeof letra=='function')letra(e,'¡El pendón!','#ffd07a');
    return r;
  };
});
addEventListener('load',()=>{
  if(typeof battleTick!='function')return;
  const v=battleTick;
  battleTick=function(dt){
    const b=B;
    v(dt);
    if(!B||B!=b||B.over)return;
    const L=B.pend21;
    if(!L||!L.length)return;
    for(let i=L.length-1;i>=0;i--){
      const p=L[i];
      if(B.t<p.t)continue;
      L.splice(i,1);
      let best=null,bd=1/0;
      for(const u of B.u){
        if(u.side!=1||u.dead||u.rout||u.pl||u.porta21)continue;
        const misma=p.ola!=null&&u.oleada21===p.ola;
        const d=hyp(u.x-p.x,u.y-p.y),sc=(misma?0:1e6)+d;
        if(sc<bd){bd=sc;best=u;}
      }
      if(!best)continue;
      best.porta21=1;
      if(p.ola!=null)best.oleada21=p.ola;
      best.stun=Math.min(best.stun||0,.12);best.st='idle';best.tg=null;
      if(B.mor)B.mor[1]=Math.min(100,(B.mor[1]||0)+3);
      if(!B.sim){
        if(typeof letra=='function')letra(best,'¡La Balanza no se rinde!','#ffd07a');
        if(typeof aviso=='function')aviso('Recogen el pendón: «¡La Balanza no se rinde!»');
        if(typeof snd=='function')snd('cuerno',.28);
      }
    }
  };
});

/* Noche de los pozos: al caer un barrio, los defensores cercanos se repliegan a la brecha más sana */
addEventListener('load',()=>{
  if(typeof battleTick!='function')return;
  const v=battleTick;
  battleTick=function(dt){const b=B;v(dt);if(!B||B!=b||B.over)return;const ns=B.ns;if(!ns||!ns.bar)return;
    let sano=null;for(const z of ns.bar)if(!z.perdido&&(!sano||z.v>sano.v))sano=z;
    for(const z of ns.bar){
      if(!z.perdido||z.rp21)continue;z.rp21=1;
      if(!sano||sano===z)continue;
      let n=0;
      for(const u of B.u){
        if(u.side||u.dead||u.rout||u.pl||u.m)continue;
        const dx=u.x-z.x,dy=u.y-z.y;if(dx*dx+dy*dy>260*260)continue;
        const a=Math.atan2(sano.y-u.y,sano.x-u.x);
        u.vx=(u.vx||0)+Math.cos(a)*220;u.vy=(u.vy||0)+Math.sin(a)*220;
        u.x=cl(u.x+Math.cos(a)*70,40,B.w-40);u.y=cl(u.y+Math.sin(a)*70,40,B.h-40);
        u.st='idle';u.tg=null;
        if(!B.sim&&n<2){letra(u,'¡Al '+sano.n+'!','#bfe6c4');n++;}
      }
      if(!B.sim){aviso('¡Repliegue a la brecha del '+sano.n+'!');if(typeof snd=='function')snd('cuerno',.3)}
    }
  };
});

/* Noche de los pozos: al empezar el acto del capitán, los defensores de la brecha más débil se aprietan hacia ella */
addEventListener('load',()=>{
  if(typeof alActo!='function')return;
  alActo((id,ns)=>{
    if(id!=='capitan'||!ns||!ns.bar||!B||!B.u||ns.ap21)return;
    let deb=null;for(const z of ns.bar)if(!z.perdido&&(!deb||z.v<deb.v))deb=z;
    if(!deb)return;
    ns.ap21={y:deb.y,t:3.2,n:0};
    for(const u of B.u){
      if(u.side||u.dead||u.rout||u.pl||u.m||(typeof P!='undefined'&&u===P))continue;
      const dx=u.x-deb.x,dy=u.y-deb.y;if(dx*dx+dy*dy>380*380)continue;
      if(!B.sim&&ns.ap21.n<3){if(typeof letra=='function')letra(u,'¡Aquí viene!','#ffd07a');ns.ap21.n++;}
    }
    if(!B.sim){if(typeof aviso=='function')aviso('¡Aquí viene! Aprietan la brecha del '+deb.n);if(typeof snd=='function')snd('cuerno',.28);}
  });
});

addEventListener('load',()=>{
  if(typeof battleTick!='function')return;
  const v=battleTick;
  battleTick=function(dt){
    const b=B;v(dt);if(!B||B!=b||B.over)return;const ns=B.ns,a=ns&&ns.ap21;
    if(!a||a.t<=0)return;
    const s=dt||0;a.t-=s;
    const paso=Math.min(s,.05)*85;
    for(const u of B.u){
      if(u.side||u.dead||u.rout||u.pl||u.m||(typeof P!='undefined'&&u===P))continue;
      const dy=a.y-u.y;if(Math.abs(dy)>300)continue;
      const k=Math.min(paso,Math.abs(dy));
      if(k>0){u.y+=dy>0?k:-k;u.vy=(u.vy||0)+(dy>0?70:-70);u.x=cl(u.x,40,B.w-40);u.y=cl(u.y,40,B.h-40);}
    }
  };
});

/* La cuña de la Balanza: la oleada de la noche se junta en V con el pendón en el pico, aguanta cinco segundos y carga junta hasta la boca de la brecha */
addEventListener('load',()=>{
  if(typeof ola31!='function'||typeof battleTick!='function')return;
  const v=ola31;
  ola31=function(id){
    const n0=B&&B.u?B.u.length:0,r=v(id);
    try{
      const ns=B?.ns,w=B?.wall;
      if(!ns||!w||!B.u||B.u.length<=n0)return r;
      const nuevos=B.u.slice(n0),inf=nuevos.filter(u=>u&&u.side==1&&u.g=='inf'&&!u.pl&&u.k!='cabecilla'&&u!==ns.cap);
      if(inf.length<4)return r;
      const x0=w.x+(B.v3?330:200),y0=inf.reduce((s,u)=>s+u.y,0)/inf.length;
      const lead=(ns.porta21&&inf.includes(ns.porta21))?ns.porta21:inf.slice().sort((a,b)=>(T[b.k]?.p||0)-(T[a.k]?.p||0))[0];
      const mem=[lead].concat(inf.filter(u=>u!==lead).sort((a,b)=>a.id-b.id)).map((u,i)=>{
        let f=0;while((f+1)*(f+2)/2<=i)f++;
        const c=i-f*(f+1)/2;
        return {u,d:f*38,l:(c-f/2)*46};
      });
      const ax=x0+10,ay=y0,tx=w.x+26,ty=y0,D=hyp(tx-ax,ty-ay)||1;
      B.cuna21={mem,ax,ay,tx,ty,dx:(tx-ax)/D,dy:(ty-ay)/D,x:ax,y:ay,t:0,carga:0,ct:0,lead};
      if(!B.sim)letra(lead,'¡En cuña!','#ffd07a');
    }catch(e){if(B)B.cuna21=null}
    return r;
  };
  const t=battleTick;
  battleTick=function(dt){
    const b=B;t(dt);
    if(!B||B!=b||B.over)return;
    const c=B.cuna21;if(!c)return;
    const d=dt>0?dt:0;
    c.t+=d;
    if(!c.carga){
      if(c.t<5){c.x=c.ax;c.y=c.ay}
      else{
        c.carga=1;c.x=c.ax;c.y=c.ay;
        if(!B.sim){letra(c.lead,'¡A la brecha!','#ffd07a');if(typeof snd=='function')snd('cuerno',.22)}
      }
    }
    let libre=false;
    if(c.carga){
      c.ct+=d;
      const paso=94*d,D=hyp(c.tx-c.x,c.ty-c.y);
      if(D<=paso+1){if(c.x!==c.tx||c.y!==c.ty){c.x=c.tx;c.y=c.ty;c.llego=c.t}}
      else{c.x+=c.dx*paso;c.y+=c.dy*paso}
      if((c.llego!=null&&c.t-c.llego>1.4)||c.ct>11)libre=true;
    }
    for(const m of c.mem){
      const u=m.u;if(u.dead||u.rout||u.pl||u.g!='inf')continue;
      const sx=cl(c.x-c.dx*m.d-c.dy*m.l,40,B.w-40),sy=cl(c.y-c.dy*m.d+c.dx*m.l,B.v3?30:84,B.h-14);
      const ex=sx-u.x,ey=sy-u.y,k=Math.min(1,d*(c.carga?6.5:4.5));
      u.x+=ex*k;u.y+=ey*k;u.vx=ex*2.2;u.vy=ey*2.2;
      u.a=Math.atan2(c.ty-u.y,c.tx-u.x);
      if(!c.carga)u.blk=Math.max(u.blk||0,.2);
      else if(!libre&&u.tg&&!u.tg.dead&&!u.tg.rout&&hyp(u.tg.x-u.x,u.tg.y-u.y)<(u.reach||70)+80)libre=true;
    }
    if(libre||c.t>22){
      for(const m of c.mem){const u=m.u;if(!u.dead&&!u.rout){u.vx=(u.vx||0)+c.dx*80;u.vy=(u.vy||0)+c.dy*80}}
      B.cuna21=null;
    }
  };
});

/* El último anillo del pozo: si los enemigos llegan al cerco, los defensores cercanos rodean el brocal y lo gritan; si aguantan limpios, «¡El pozo es nuestro!» */
addEventListener('load',()=>{
  if(typeof battleTick!='function')return;
  const v=battleTick,R2=230*230;
  battleTick=function(dt){
    const b=B;v(dt);
    if(!B||B!=b||B.over)return;
    const ns=B.ns,pz=ns&&ns.pozo;
    if(!pz||ns.acto<2||pz.perdido){if(ns)ns.an21=null;return;}
    const s=dt>0?dt:0;
    let A=ns.an21;
    if(B.t>=(ns.anT21||0)){
      ns.anT21=B.t+.25;
      let en=0;
      for(const u of B.u){if(u.dead||u.rout||u.m||!u.side)continue;const dx=u.x-pz.x,dy=u.y-pz.y;if(dx*dx+dy*dy<=R2)en++;}
      ns.anE21=en;
      if(en>0&&!A&&B.t>=(ns.anC21||0)){
        const cand=[];
        for(const u of B.u){
          if(u.side||u.dead||u.rout||u.pl||u.m||(typeof P!='undefined'&&u===P))continue;
          const dx=u.x-pz.x,dy=u.y-pz.y;if(dx*dx+dy*dy>420*420)continue;
          cand.push(u);
        }
        if(cand.length>=2){
          cand.sort((a,b)=>Math.atan2(a.y-pz.y,a.x-pz.x)-Math.atan2(b.y-pz.y,b.x-pz.x));
          const n=Math.min(cand.length,10),b0=Math.atan2(cand[0].y-pz.y,cand[0].x-pz.x);
          A=ns.an21={mem:cand.slice(0,n).map((u,i)=>({u,ang:b0+i*2*Math.PI/n})),hold:0,av:0};
          if(!B.sim){
            let k=0;
            for(const m of A.mem){if(k<2){if(typeof letra=='function')letra(m.u,k?'¡Cerrad el anillo!':'¡Al pozo!','#bfe6c4');k++;}}
            if(typeof aviso=='function')aviso('¡Cierran el anillo del pozo!');
            if(typeof snd=='function')snd('cuerno',.28);
          }
        }
      }
    }
    if(!A)return;
    A.mem=A.mem.filter(m=>m.u&&!m.u.dead&&!m.u.rout&&!m.u.pl);
    if(!(ns.anE21>0)){
      A.hold+=s;
      if(A.hold>=5&&!A.av){
        A.av=1;
        if(!B.sim){
          const d=A.mem[0]&&A.mem[0].u;
          if(d&&typeof letra=='function')letra(d,'¡El pozo es nuestro!','#bfe6c4');
          if(typeof aviso=='function')aviso('¡El pozo es nuestro!');
        }
        ns.anC21=B.t+24;ns.an21=null;
        return;
      }
    } else A.hold=0;
    if(!A.mem.length){if(!(ns.anE21>0)){ns.anC21=B.t+8;ns.an21=null;}return;}
    const paso=Math.min(s,.05)*140;
    for(const m of A.mem){
      const u=m.u,tx=cl(pz.x+Math.cos(m.ang)*54,24,B.w-24),ty=cl(pz.y+Math.sin(m.ang)*54,24,B.h-24);
      const dx=tx-u.x,dy=ty-u.y,D=hyp(dx,dy);
      if(D>1){const k=Math.min(paso,D);u.x+=dx/D*k;u.y+=dy/D*k;u.vx=(u.vx||0)+dx/D*40;u.vy=(u.vy||0)+dy/D*40;}
      u.a=m.ang;
    }
  };
});

/* Cubrir a los flecheros: si tu caballería se echa encima de sus arqueros, el infante enemigo más cercano se les pone delante en muro */
function sueltaMuro21(E){if(!E)return;for(const m of E.mem)if(m.u&&m.u.mf21)m.u.mf21=null}
function muroFlecheros21(dt){
  const b=B;if(!b||b.over)return;const t=b.t;let E=b.cu21;
  if(E){
    E.mem=E.mem.filter(m=>m.u&&!m.u.dead&&!m.u.rout&&!m.u.pl);
    if(!E.mem.length||t>=E.end||!E.th||E.th.dead||E.th.rout||!E.arc||E.arc.dead||E.arc.rout||E.arc.perdido){sueltaMuro21(E);E=null;b.cu21=null;}
  }
  if(E){
    const ax0=E.th.x-E.arc.x,ay0=E.th.y-E.arc.y,al=hyp(ax0,ay0)||1,ax=ax0/al,ay=ay0/al,px=-ay,py=ax;
    const paso=Math.min(dt>0?dt:.016,.05)*112;
    for(const m of E.mem){
      const u=m.u,tx=cl(E.arc.x+ax*58+px*m.off,20,b.w-20),ty=cl(E.arc.y+ay*58+py*m.off,20,b.h-20);
      u.mf21={tx,ty,th:E.th};
      const dx=tx-u.x,dy=ty-u.y,d=hyp(dx,dy);
      if(d>1){const k=Math.min(paso,d);u.x+=dx/d*k;u.y+=dy/d*k;}
      u.a=Math.atan2(E.th.y-u.y,E.th.x-u.x);
      if(u.es>0)u.blk=Math.max(u.blk||0,.45);
      u.cd=Math.max(u.cd||0,.25);
      if(u.st=='wind'){u.st='idle';u.rs=0;u.t=0}
    }
  }
  if(t<(b.cu21ck||0))return;
  b.cu21ck=t+.22;
  if(E||t<(b.cu21a||0))return;
  const arc=[],cab=[];
  for(const u of b.u){
    if(u.dead||u.rout||u.pl)continue;
    if(u.side==1&&u.g=='arc'&&!u.m)arc.push(u);
    else if(u.side==0&&(u.m||u.hor))cab.push(u);
  }
  if(!arc.length||!cab.length)return;
  let ba=null,bc=null,bd=340*340;
  for(const a of arc)for(const c of cab){const dx=c.x-a.x,dy=c.y-a.y,d2=dx*dx+dy*dy;if(d2<bd){bd=d2;ba=a;bc=c}}
  if(!ba)return;
  const cand=[];
  for(const u of b.u){
    if(u.side!=1||u.dead||u.rout||u.pl||u.m||u===ba||u.g!='inf')continue;
    const d=hyp(u.x-ba.x,u.y-ba.y);if(d>300)continue;
    cand.push({u,d,sh:(u.es>0?0:1)+(u.mf21?1:0)});
  }
  if(cand.length<2)return;
  cand.sort((x,y)=>(x.sh-y.sh)||(x.d-y.d));
  const n=Math.min(cand.length,5),mem=[];
  for(let i=0;i<n;i++){const u=cand[i].u;mem.push({u,off:(i-(n-1)/2)*25});u.tg=null;u.hold=0;}
  b.cu21={arc:ba,th:bc,mem,end:t+4.5};b.cu21a=t+16;
  if(!b.sim){
    let k=0;
    for(const m of mem){if(k<2){if(typeof letra=='function')letra(m.u,k?'¡Cerrad!':'¡Cubrid a los flecheros!','#ffd07a');k++;}}
    if(typeof aviso=='function')aviso('¡Cubren a los flecheros con los escudos!');
    if(typeof snd=='function')snd('cuerno',.25);
  }
}
addEventListener('load',()=>{
  if(typeof battleTick=='function'){const v=battleTick;battleTick=function(dt){const b=B;v(dt);if(!B||B!=b||B.over)return;muroFlecheros21(dt)}}
  const v=conducta;conducta=function(u,t,e,d,ea){
    if(u&&u.mf21&&!u.dead&&!u.rout&&u.mf21.th&&!u.mf21.th.dead){
      const gx=u.mf21.tx-u.x,gy=u.mf21.ty-u.y,dd=hyp(gx,gy);
      if(dd>8)return[gx/dd*u.spd,gy/dd*u.spd];
      return[0,0];
    }
    return v(u,t,e,d,ea);
  };
});
