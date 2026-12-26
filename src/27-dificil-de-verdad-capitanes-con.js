/* Lanza y Sal: difícil de verdad. Capitanes con estilo, enemigos que aprenden, guerra más lista, gobernadores y consejos tras la derrota */
/* ---------- dificultad ---------- */
Object.assign(DIF.normal,{per:.85,tac:.55,ojo:1});Object.assign(DIF.facil,{ojo:.9});
Object.assign(DIF.real,{n:'Difícil',per:1.2,tac:.95,sal:1.25,tam:1.2,dano:1.7,eco:.95,ojo:1.2,t:'Uno o dos golpes tumban a un soldado ligero, y entre dos y cuatro te tumban a ti. Los capitanes enemigos leen el campo, cambian de plan y aprenden cómo peleas. Hay menos botín, las soldadas son caras y los primeros días te avisa de los ataques en pantalla, y después nada.'});
Object.assign(DIF.dura,{n:'Muy difícil',per:1.35,tac:1.2,sal:1.4,tam:1.45,dano:1.95,eco:.7,ojo:1.4,t:'Enemigos expertos que castigan cada golpe fallado, partidas mucho mayores, reinos que se alían contra ti y muy poco botín. Nada en pantalla te avisa de los ataques. Aquí se gana con cabeza, terreno y paciencia.'});
if((OPT.ver||0)<4){if(OPT.dif=='facil')OPT.dif='normal';OPT.ver=4;saveOpt()}
const ecoD=()=>DIF[OPT.dif].eco||1,ojoD=()=>DIF[OPT.dif].ojo||1,tamS=()=>Math.sqrt(Math.max(1,DIF[OPT.dif].tam)),tacD=()=>DIF[OPT.dif].tac;

/* ---------- cada soldado piensa un poco mejor ---------- */
const HAB={d:1,i:1,a:1,p:1},habP=()=>{let t=0;for(const k in HAB)t+=HAB[k];let z=rnd()*t;for(const k in HAB)if((z-=HAB[k])<0)return k;return'd'};
{const v=daGolpe;daGolpe=function(...a){if(a[0].pl&&a[5]?.dir){for(const k in HAB)HAB[k]=.4+(HAB[k]-.4)*.93;HAB[a[5].dir]=(HAB[a[5].dir]||0)+1}return v(...a)}}
{const v=pesaB;pesaB=function(u,t,e,d){d=v(u,t,e,d);if(u.per<.45)return d;
 if(t.rng&&u.am>0){/* no gasta flechas en un escudo que mira de frente */if(e.es>0&&!e.pl){const f=Math.abs(adiff(Math.atan2(u.y-e.y,u.x-e.x),e.a));d*=f<1?(e.blk>0?1.6:1.22):.85}if(e.m||e.hor)d*=.85;if(e.g=='arc')d*=.85}
 else if(u.m){/* la caballería busca espaldas, gente ocupada y tiradores solos */if(e.tg&&e.tg!=u&&!e.pl&&Math.abs(adiff(Math.atan2(u.y-e.y,u.x-e.x),e.a))>1.6)d*=.65;if(B.opo>B.t&&u.side&&e.g=='arc')d*=.4}
 return d}}
{const v=conducta;conducta=function(u,t,e,d,ea){const r=v(u,t,e,d,ea);if(r)return r;
 /* sin escudo, sale del alcance mientras cargas el brazo y entra cuando has fallado */
 if(e.pl&&!e.bow&&!e.hor&&!u.m&&u.per>.75&&u.st=='idle'&&!(u.es>0)&&!(u.blk>0)&&e.hold>.12&&e.hold<.95&&d<e.reach0+26&&d>26&&u.id%3){u.a=ea;const l=u.ld||1;return[(-Math.cos(ea)*.9-Math.sin(ea)*l*.35)*u.spd,(-Math.sin(ea)*.9+Math.cos(ea)*l*.35)*u.spd]}
 return null}}

/* ---------- capitanes con estilo ---------- */
const EST=[['El Martillo','ataca de frente y pronto, con todo'],['El Zorro','finge huir para que rompas la formación'],['El Muro','espera en alto con los escudos juntos'],['El Halcón','te busca el flanco con los caballos'],['El Paciente','primero flechas, después todo lo demás']],EPL=['avance','senuelo','defensa','flanqueo','hostiga'];
const estL=n=>[...n].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>3,estN=n=>estL(n)%5;
const estT=p=>{if(p.k!='lord'&&!p.jf)return'';const n=p.n,s=(S.vis||{})[n]||S.sk.rastreo>=2||con('jacinto');return s?` <span class="mute">De ${n} se sabe que ${EST[estN(n)][1]}.</span>`:` <span class="mute">Nadie de los tuyos ha visto pelear a ${n}.</span>`};
/* deja las filas como al empezar y monta el plan que se le pida */
function ponPlan(k){const g1=B.grp[1],E=B.u.filter(u=>u.side&&!u.dead),q=q0();for(const u of E)if(u.g=='fla')u.g=grupoDe(T[u.k]);delete g1.fla;const de=t=>E.filter(u=>u.g==t).sort((a,b)=>a.y-b.y),I=de('inf'),A=de('arc'),C=de('cab');B.alto=0;B.lado=undefined;
 for(const t of['inf','arc','cab']){g1[t].o=t=='cab'?'aguantar':'avanzar';g1[t].f=t=='inf'?'linea':g1[t].f}
 if(k=='defensa'){for(const t in g1)g1[t].o='aguantar';g1.inf.f='muro';if(B.v3)B.alto=1}
 else if(k=='hostiga'){if(A.length<3)k='avance';else g1.inf.f='muro'}
 else if(k=='senuelo'){if(I.length<9||C.length<2)k='masa'}
 else if(k=='flanqueo'){if(C.length<2)k=I.length>=12?'reserva':'masa'}
 if(k=='pinza'){if(I.length<8)k='masa';else{B.lado=rnd()<.5?-1:1;const m=Math.round(I.length*.34);(B.lado<0?I.slice(0,m):I.slice(-m)).forEach(u=>u.g='fla');g1.fla={o:'aguantar',f:'linea',x:g1.inf.x,y:g1.inf.y+B.lado*330*q}}}
 if(k=='reserva'){if(I.length<9)k='masa';else{const L=I.slice().sort((a,b)=>b.per-a.per).slice(0,Math.round(I.length*.28));for(const u of L)u.g='fla';g1.fla={o:'aguantar',f:'linea',x:g1.inf.x+300,y:g1.inf.y}}}
 B.plan=k;B.pl0=k;return k}
/* planes nuevos: el yunque aguanta y el martillo golpea por detrás; el rayo no da tiempo a disparar */
function planF(){const g1=B.grp[1],a=centro(1),b=centro(0);if(!g1?.inf||!a||!b)return;const q=B.E.fd,qt=q>1?1.6:1,d=hyp(a[0]-b[0],a[1]-b[1])/q,va=(o,X,Y,v)=>{X=cl(X,60,B.w-60);Y=cl(Y,90,B.h-60);const D=hyp(X-o.x,Y-o.y),p=v*(q>1?1:.6);if(D>p){o.x+=(X-o.x)/D*p;o.y+=(Y-o.y)/D*p;return 0}return 1},dice=t=>{if(B.n[1]>4&&!B.sim)aviso(t)};
 if(B.plan=='rayo'){g1.inf.o='cargar';g1.arc.o='avanzar';if(!B.ra){B.lado??=rnd()<.5?-1:1;g1.cab.o='aguantar';if(va(g1.cab,b[0]+120*q,b[1]+B.lado*420*q,120)||d<330||B.t>16*qt){B.ra=1;B.opo=B.t+25;g1.cab.o='cargar'}}}
 if(B.plan=='yunque'){B.lado??=rnd()<.5?-1:1;let ce=0;for(const u of B.u)if(!u.side&&!u.dead&&!u.rout&&hyp(u.x-g1.inf.x,u.y-g1.inf.y)<360*q)ce++;if(!B.yu){g1.cab.o='aguantar';va(g1.cab,g1.inf.x-40*q,g1.inf.y+B.lado*560*q,80);if(ce>=Math.max(3,B.n[0]*.22)||d<330){B.yu=B.t;g1.inf.o='cargar';g1.arc.o='avanzar'}}else if(B.yu>0&&B.t-B.yu>2.2){B.yu=-1;B.opo=B.t+22;g1.cab.o='cargar';if(g1.cab.x&&B.u.some(u=>u.side&&u.g=='cab'&&!u.dead)){dice('¡Caballería a la espalda!');if(!B.sim)snd('cuerno',.6)}}}}
{const v=ponPlan;ponPlan=function(k){const g1=B.grp[1],q=k=='yunque'?'defensa':k=='rayo'?'avance':k,r=v(q);B.yu=B.ra=0;if(k=='yunque'||k=='rayo'){B.plan=B.pl0=k;if(k=='rayo')g1.inf.f='disp';return k}return r}}
/* el que se deja acribillar sin contestar, pierde. El capitán lo sabe */
function jefe3(){if(!B.grp[1]?.inf||['x','muralla','guarida'].includes(B.plan)||tacD()<.5)return;planF();if(B.t<(B.j3||0))return;B.j3=B.t+1.2;const g1=B.grp[1],a=centro(1),b=centro(0);if(!a||!b)return;const q=B.E.fd,d=hyp(a[0]-b[0],a[1]-b[1])/q,E=B.u.filter(u=>u.side&&!u.dead&&!u.rout),M=B.u.filter(u=>!u.side&&!u.dead&&!u.rout),pot=L=>L.reduce((s,u)=>s+(u.k?T[u.k].p:7)*u.hp/u.max,0),p1=pot(E)+B.rs[1].reduce((s,z)=>s+T[z[0]].p,0),p0=pot(M)+B.rs[0].reduce((s,z)=>s+T[z[0]].p,0),r=p1/Math.max(1,p0),A1=E.filter(u=>u.g=='arc'),dice=t=>{if(B.n[1]>4&&!B.sim)aviso(t)};B.q0??=B.n[1];
 /* os quedáis quietos y tiráis mejor: deja de esperar y se echa encima */
 if(!B.apr&&d>330&&['defensa','yunque','hostiga','reserva','senuelo','avance'].includes(B.plan)){const ar0=M.filter(u=>u.g=='arc'&&u.am>0||u.pl&&u.bow).length,ar1=A1.filter(u=>u.am>0).length;if(B.n[1]<B.q0*.93&&B.n[1]<B.q0-1&&ar0>ar1*.9||B.t>(B.plan=='avance'?1e9:24*(q>1?1.4:1))){B.apr=1;ponPlan(rnd()<.75?'avance':'pinza');dice('Se cansan de esperar y avanzan');return}}
 /* un jinete con arco dando vueltas no rompe una fila cerrada */
 if(M.length<=3&&P.hor&&P.bow&&!P.dead){if(B.plan!='cerrojo'){B.plan='cerrojo';g1.inf.o='aguantar';g1.inf.f='muro';const I=E.filter(u=>u.g=='inf');if(I.length){g1.inf.x=I.reduce((s,u)=>s+u.x,0)/I.length;g1.inf.y=I.reduce((s,u)=>s+u.y,0)/I.length}g1.arc.o='avanzar';g1.cab.o='cargar';B.cer=B.t+6}return}
 if(B.plan=='cerrojo'){if(B.t>B.cer)ponPlan('avance');return}
 /* cuando nota que os rompéis, aprieta */
 if(d<430&&(r>1.75||B.mor[0]<42)&&!B.apt){B.apt=1;for(const k in g1){g1[k].o='cargar';g1[k].ret=0}B.plan='rayo';B.ra=1;return}
 /* si va perdiendo y le queda gente por llegar, se repliega sobre ella una vez */
 if(!B.rep&&r<.62&&B.rs[1].length>5&&B.t>14&&E.length>5){B.rep=B.t+7;B.plan='repliegue';g1.inf.o='aguantar';g1.inf.f='muro';g1.inf.ret=1;g1.inf.x=B.w-700*(q>1?1:.5);g1.inf.y=a[1];g1.arc.o='aguantar';g1.arc.x=B.w-560*(q>1?1:.5);g1.arc.y=a[1];g1.cab.o='aguantar';g1.cab.x=g1.inf.x;g1.cab.y=a[1]+420*q;dice('Se repliegan en orden hacia su segunda línea');return}
if(B.plan=='repliegue'&&B.t>B.rep){g1.inf.ret=0;ponPlan('avance');g1.inf.o='cargar'}
if(!B.repCambio&&r<.5&&B.mor[0]<50&&E.length<B.n[1]*1.5){B.repCambio=B.t+3;B.plan='repliegue';g1.inf.o='aguantar';g1.inf.f='muro';g1.inf.ret=1;g1.inf.x=B.w-500*(q>1?1:.5);g1.inf.y=a[1];g1.arc.o='aguantar';g1.arc.x=B.w-400*(q>1?1:.5);g1.cab.o='aguantar';g1.cab.x=g1.inf.x;g1.cab.y=a[1]+360*q;dice('Orden de retirada: a la segunda línea');return}
if(!B.reservaLanzada&&B.rs[1].length>=5&&B.t>B.t0+12){B.reservaLanzada=1;for(const u of B.u)if(!u.side&&!u.dead&&u.g=='cab')u.g='fla';g1.cab.o='cargar';dice('Sacan la reserva');return}
/* tiradores vuestros sin nadie cerca: la caballería va directa */
 if(!(B.opo>B.t-14)&&E.filter(u=>u.g=='cab').length>=2){const L=M.filter(u=>u.g=='arc'),G0=M.filter(u=>u.g!='arc');if(L.length>=3){const x=L.reduce((s,u)=>s+u.x,0)/L.length,y=L.reduce((s,u)=>s+u.y,0)/L.length;if(!G0.some(u=>hyp(u.x-x,u.y-y)<300*q)){B.opo=B.t+16;g1.cab.o='cargar';dice('¡Van a por los arqueros!')}}}
 /* guarda a sus arqueros si le entran caballos por detrás */
 if(A1.length>=3&&!g1.fla&&!(B.esc>B.t)){const x=A1.reduce((s,u)=>s+u.x,0)/A1.length,y=A1.reduce((s,u)=>s+u.y,0)/A1.length,C=M.filter(u=>(u.m||u.hor)&&hyp(u.x-x,u.y-y)<620*q);if(C.length>=2){const I=E.filter(u=>u.g=='inf').sort((m,n)=>hyp(m.x-x,m.y-y)-hyp(n.x-x,n.y-y)).slice(0,Math.ceil(E.length*.2));if(I.length>2){I.forEach(u=>u.g='fla');g1.fla={o:'aguantar',f:'muro',x:x-60,y};B.esc=B.t+14}}}else if(B.esc&&B.esc<B.t&&g1.fla){g1.fla.o='cargar'}}
{const v=jefe2;jefe2=function(){v();jefe3()}}
/* elige con cabeza: lo que ve, su estilo y un poco de sorpresa */
function eligeF(n){const E=B.u.filter(u=>u.side),M=B.u.filter(u=>!u.side&&!u.pl),k=(L,g0)=>L.filter(u=>u.g==g0).length/Math.max(1,L.length),a1=k(E,'arc'),a0=k(M,'arc'),c1=k(E,'cab'),c0=k(M,'cab'),W={yunque:3,defensa:1.6,pinza:1.8,avance:1.4,hostiga:a1>.2?1.2:0,senuelo:c1>.08?.7:0};
 if(a0>a1+.12){/* contra muchos arqueros, esperar es morir */W.yunque*=.8;W.defensa*=.4;W.avance*=2;W.hostiga=0}if(c0>.25){W.defensa*=1.8;W.yunque*=1.6;W.pinza*=.5}if(a1>a0+.12){W.hostiga*=2;W.yunque*=1.4}if(E.length<8){W.pinza=W.senuelo=0;W.avance*=2}
 if(n){const e=EPL[estN(n)];const x=e=='flanqueo'?'yunque':e;W[x]=(W[x]||.4)*3.2}
 let t=0;for(const q in W)t+=W[q];let z=rnd()*t;for(const q in W)if((z-=W[q])<0)return q;return'avance'}
{const v=planB;planB=function(){v();if(B.tp!='campo'||tacD()<.5||B.plan=='emboscada'||rnd()>tacD())return;const n=Object.keys(Object.assign({},...B.o.foe.map(z=>z.a))).find(k=>/^(l_|j_)/.test(k)),f=B.o.foe[0].f;if(f=='salteador'&&!n)return;ponPlan(eligeF(n?T[n].n:null));if(n&&S&&!B.o.quick){B.cap=T[n].n}}}
/* ---------- mismas reglas para todos: el campeón no aguanta más hachazos, pelea mejor ---------- */
{const v=campeon;campeon=function(u,t){v(u,t);if(u.camp&&REAL()){u.hp=u.max=u.max/1.6*1.12;u.arm+=5;u.per=Math.min(1.45,u.per+.2);u.spd*=1.05}}}
/* castigan al que mira a otro lado, al que se venda y al que se queda sin aire */
{const v=conducta;conducta=function(u,t,e,d,ea){if(e.pl&&u.per>.7&&d<u.reach+34&&!u.m){const f=Math.abs(adiff(Math.atan2(u.y-e.y,u.x-e.x),e.a));if(f>1.25||e.vend>0||e.sta<12)u.cd=Math.min(u.cd,.16)}
 return v(u,t,e,d,ea)}}

/* ---------- lo que se sabe del enemigo: polvo en el horizonte, no un censo ---------- */
const veB=()=>!REAL()||S.sk.rastreo>=3||con('jacinto'),est1=(n,id)=>{if(n<6)return n;const e=n*(1+((id*37%11)-5)/(S.sk.rastreo>=1?34:20)),q=n<25?5:n<90?10:25;return Math.max(q,Math.round(e/q)*q)};
const nV=p=>{const n=size(p.a);return veB()||p.f=='jugador'||p.sig>S.day||n<6?n:'unos '+est1(n,p.id)},nVb=p=>`<b>${nV(p)}</b>`.replace('<b>u','<b>U'),tiV=p=>{if(veB()||size(p.a)<6)return listArmy(p.a);const L=Object.entries(p.a).filter(e=>e[1].n>0).sort((a,b)=>b[1].n-a[1].n).map(([k])=>T[k].jefe||T[k].hero||T[k].uno?T[k].n:tropas(k,2)),a=L.slice(0,S.sk.rastreo>=1?6:4);return'se ven '+listaY(a)+(L.length>a.length?', y más gente detrás':'')};

/* ---------- partidas y señores piensan en grupo ---------- */
const hosV=p=>hostile(p.f)&&!p.sd&&!p.bt&&!p.dead&&!p.huye&&(p.k=='lord'||p.k=='bandido')&&!p.cv,suyos=(p,r)=>S.pt.filter(q=>q!=p&&hosV(q)&&q.f==p.f&&!q.sit&&!q.saq&&hyp(q.x-p.x,q.y-p.y)<r);
{const v=party;party=function(p,dt,h){if(tacD()<.9||!hosV(p)||p.cr||p.cz||p.sit||p.saq||p.jf||S.safe>0||p.sig>S.day)return v(p,dt,h);const d=hyp(p.x-S.x,p.y-S.y),no=S.hr<5||S.hr>21,ve=(p.k=='lord'?290:220)*ojoD()*(no?.6:1)*(S.wx.k=='claro'?1:.8);if(d>ve||d<.1)return v(p,dt,h);
 if((p.can||0)>S.day*24+S.hr)return v(p,dt,h);/* ni ellos pueden perseguirte para siempre */
 const me=ppow()*(S.hp<maxHp()*.4?.9:1),L=suyos(p,300),it=pw(p.a)+(p.k=='lord'?6:0),to=it+L.reduce((a,q)=>a+pw(q.a)*.85,0),vb=p.k=='lord'?96:90;
 p.per=(p.per||0)+h;if(p.per>14){p.per=0;p.can=S.day*24+S.hr+9}
 if(to>me*.88){if(it<me*.7&&L.length&&d<150&&L.some(q=>hyp(q.x-S.x,q.y-S.y)>d+60)){/* espera a los suyos sin perderte de vista */step(p,cl(p.x+(p.x-S.x)/d*60,30,MW-30),cl(p.y+(p.y-S.y)/d*60,30,MH-30),vb*.8,dt);return}
  /* te corta el paso en vez de seguirte la cola */const D=dest&&!waiting?meta(dest)||S:S,f=cl(d/420,0,.6),X=S.x+(D.x-S.x)*f,Y=S.y+(D.y-S.y)*f;step(p,d<70?S.x:X,d<70?S.y:Y,vb,dt);return}
 if(to<me*.62){/* huye hacia quien pueda ayudarle */const A=S.pt.filter(q=>q!=p&&q.f==p.f&&hosV(q)&&hyp(q.x-p.x,q.y-p.y)<900&&(q.x-p.x)*(S.x-p.x)+(q.y-p.y)*(S.y-p.y)<0).sort((a,b)=>hyp(a.x-p.x,a.y-p.y)-hyp(b.x-p.x,b.y-p.y))[0],i=p.k=='lord'?propia(p):null,g0=A||(i!=null?{x:TW[i].x,y:TW[i].y+24}:null);if(g0&&d>70){step(p,g0.x,g0.y,vb*.97,dt);return}step(p,cl(p.x+(p.x-S.x)/d*80,30,MW-30),cl(p.y+(p.y-S.y)/d*80,30,MH-30),vb*.97,dt);return}
 /* ni una cosa ni otra: te sigue de lejos esperando un descuido */if(p.k=='lord'&&S.pla[p.f]?.by.includes(p.id))return v(p,dt,h);if(d>190)step(p,S.x,S.y,vb*.9,dt);else if(d<140)step(p,cl(p.x+(p.x-S.x)/d*60,30,MW-30),cl(p.y+(p.y-S.y)/d*60,30,MH-30),vb*.9,dt)}}
/* y quien está cerca acude al ruido */
{const v=vecinos;vecinos=function(p){const r=v(p);if(tacD()>=.9&&S.day>6&&p.f=='salteador'&&p.k=='bandido'&&!p.jf&&!p.cr)for(const q of suyos(p,110))if(!q.jf&&!q.cr&&!q.cz&&!r.en.includes(q)&&r.en.length<2)r.en.push(q);return r}}

/* ---------- nadie deja crecer a un vecino peligroso ---------- */
function ligaD(){if(tacD()<.9||S.day%6||(S.lig||0)>S.day)return;const J=cities('jugador').length;if(J<2)return;const L=NAC.filter(f=>cities(f).length&&S.merc!=f&&S.vas!=f&&S.esp?.f!=f&&!hostile(f)&&S.rel[f]<40&&!tregJ(f));
 if(S.liA){const f=S.liA;S.liA=null;if(L.includes(f)&&S.rel[f]<25){S.rel[f]=Math.min(-32,S.rel[f]);S.lig=S.day+18;for(const g0 of NAC)if(g0!=f&&hostile(g0)&&war(f,g0)){firmaPaz(f,g0);break}log(`${laM(f)} se une contra ti: «Hoy es su tierra, mañana la nuestra»`);snd('cuerno');return}if(L.includes(f))log(`${laM(f)} se lo piensa mejor y no te declara la guerra`);return}
 if(L.length&&rnd()<.16*J*tacD()){const f=L.sort((a,b)=>S.rel[a]-S.rel[b])[0];S.liA=f;log(`En la corte de ${laF(f)} se habla de frenarte. Aún puedes ganarte su amistad`)}}
const tregJ=f=>typeof tregD=='function'&&tregD()||(S.tre?.[clG(f,'jugador')]||0)>S.day;
{const v=daily;daily=function(){v();ligaD()}}

/* ---------- después de perder: qué ha fallado ---------- */
function consejo(b){if(!b?.o||!b.tot)return'';const L=[],n0=size(b.o.mine.reduce((a,z)=>{for(const k in z.a)a[k]={n:(a[k]?.n||0)+z.a[k].n};return a},{})),F0=b.o.foe.reduce((a,z)=>{for(const k in z.a)a[k]={n:(a[k]?.n||0)+z.a[k].n};return a},{}),n1=size(F0),fr=(A,f)=>Object.entries(A).reduce((s,[k,u])=>s+(f(T[k])?u.n:0),0),M=b.o.mine[0].a,m1=Math.max(1,size(M));
 if(n1>n0*1.35)L.push(`Eran ${n1} contra ${n0}. Cuando te superan así, conviene rehuir el campo abierto`);if(b.flt?.[0]>0)L.push('Os entraron por el flanco. Guarda una escuadra para cubrir los costados');
 if(fr(F0,t=>t.m)>n1*.2&&fr(M,t=>t.ac)<m1*.12)L.push('Traían caballería y apenas tenías picas para pararla');if(fr(F0,t=>t.rng&&!t.m)>n1*.3&&fr(M,t=>t.es>60)<m1*.25)L.push('Sus arqueros hicieron daño. Los escudos en muro aguantan las flechas');if(fr(M,t=>t.p<2.2)>m1*.5)L.push('Más de la mitad de los tuyos eran bisoños. Entrénalos antes de medirse con soldados');if(b.cap&&NAC.length)L.push(`${b.cap} ${EST[estN(b.cap)][1]}. La próxima vez ya lo sabes`);
 return L.slice(0,3).join('. ')+(L.length?'.':'')}
{const v=derrota;derrota=function(b){const t=S?consejo(b):'';v(b);if(b?.cap)(S.vis??={})[b.cap]=1;const a=t&&!S.muerto&&$('pn').querySelector('.in .acts');if(a){const p=document.createElement('p');p.className='mute';p.textContent='Tus veteranos lo hablan junto al fuego. '+t;a.before(p)}}}
{const v=victoria;victoria=function(fp,foe,b,ex={}){if(b?.cap)(S.vis??={})[b.cap]=1;return v(fp,foe,b,ex)}}
/* llegas y ya no queda nadie enfrente */
{const v=ayudaB;ayudaB=function(q,solo){const[id,l]=q.split(',').map(Number),b=S.bat.find(x=>x.id==id);if(b&&!genteB(b,1-l).length&&!(b.m&&!l&&size(muroB(b).ga))){closeP();finBatalla(b,l);log('Cuando llegas, el campo ya es de los tuyos');return}return v(q,solo)}}

/* Líneas de batalla: la fila se abre cuando la golpean de flanco o cae un hombre */
{const v=flanco;flanco=function(e){v(e);if(e&&e.side==1&&!e.dead&&!e.rout&&B&&B.grp&&B.grp[1]&&B.grp[1].inf){B.lt21=B.t;if(B.grp[1].inf.f!='disp'){B.grp[1].inf.f='disp';if(!B.sim)aviso('¡Se abre la fila enemiga!')}}}}
{const v=die;die=function(e,from){const era=e&&e.side==1&&!e.pl&&e.g=='inf';v(e,from);if(era&&B){B.lt21=B.t;if(!B.sim&&B.grp?.[1]?.inf&&B.grp[1].inf.f!='disp'){B.grp[1].inf.f='disp';aviso('¡Hueco en la fila!')}}if(e.side==0){letra(e,'Caído','#ffd07a');aviso('Ha caído un soldado nuestro')}}}
/* Rodeo: con ventaja numérica abre los brazos; si lo cercan, cierra filas en muro */
function rodeo21(){if(!B?.grp?.[1]?.inf||['x','muralla','guarida'].includes(B.plan))return;if(!['campo','defensa','caravana'].includes(B.tp)||tacD()<.5)return;if(B.t<(B.rd21||0))return;B.rd21=B.t+1.6;
 const g1=B.grp[1],E=B.u.filter(u=>u.side&&!u.dead&&!u.rout),M=B.u.filter(u=>!u.side&&!u.dead&&!u.rout),a=centro(1),b=centro(0);if(!E.length||!M.length||!a||!b)return;
 const D=Math.max(1,hyp(b[0]-a[0],b[1]-a[1])),fx=(b[0]-a[0])/D,fy=(b[1]-a[1])/D,lx=-fy,ly=fx,thr=B.v3?280:170;let iL=0,iR=0;for(const u of M){const rx=u.x-a[0],ry=u.y-a[1],lat=rx*lx+ry*ly,fw=rx*fx+ry*fy;if(fw<80&&Math.abs(lat)>thr){if(lat<0)iL++;else iR++}}
 const cerco=Math.min(iL,iR)>=2&&iL+iR>=Math.max(4,M.length*.25);
 if(cerco){if(!B.rd21d){B.rd21d=1;B.rd21p=B.plan}B.rd21x=B.t+4;if(B.plan!='defensa'){B.plan='defensa';B.pl0='defensa'}g1.inf.o='aguantar';g1.inf.f='muro';g1.inf.x=a[0];g1.inf.y=a[1];g1.arc.o='aguantar';g1.arc.x=a[0]+(b[0]-a[0])*.12;g1.arc.y=a[1]+(b[1]-a[1])*.1;if(B.t>(B.rd21v||0)){B.rd21v=B.t+10;aviso('¡Los rodeáis! El enemigo cierra filas en muro');if(!B.sim)snd('cuerno',.4)}return}
 if(B.rd21d&&B.t>B.rd21x){B.rd21d=0;B.rd21v=0;const p=B.rd21p;if(B.plan=='defensa'&&p&&p!='defensa'&&['avance','pinza','hostiga','reserva','senuelo','yunque','rayo'].includes(p))ponPlan(p)}
 const ventaja=E.length>=Math.max(6,M.length+3)&&E.length>=M.length*1.25;
 if(ventaja&&B.plan!='pinza'&&B.t>(B.rd21c||0)&&E.filter(u=>u.g=='inf').length>=8){ponPlan('pinza');B.rd21c=B.t+18;aviso('¡Son más que vosotros! Abren los brazos para rodearos');if(!B.sim)snd('cuerno',.5)}}
{const v=jefe3;jefe3=function(){v();rodeo21()}}
/* La fila rota se rehace si la dejan respirar: vuelven a juntarse en muro y lo gritan */
{const v=battleTick;battleTick=function(dt){const b=B;v(dt);if(!B||B!=b||B.over)return;const g=B.grp?.[1]?.inf;if(!g)return;
 if(g.f!='disp'){B.d21=0;return}
 if(!B.d21){B.d21=1;B.lt21=B.t}
 if(B.t<(B.lt21||0)+4||B.t<(B.rf21||0)+2||['x','muralla','guarida','emboscada'].includes(B.plan))return;
 if(B.t<(B.ck21||0))return;B.ck21=B.t+.6;
 const I=B.u.filter(u=>u.side&&u.g=='inf'&&!u.dead&&!u.rout);if(I.length<4)return;
 g.f='muro';B.d21=0;B.rf21=B.t;B.lt21=B.t;
 aviso('¡Se rehace la fila enemiga!');
 if(!B.sim){const u=I.find(x=>x.k&&T[x.k].con=='mando')||I.find(x=>x.k&&T[x.k].p>=5)||I[0];if(u)letra(u,'¡Cerrad filas!','#ffb37a');if(typeof snd=='function')snd('cuerno',.25)}
}}
/* Relevo de la segunda fila: al caer los de delante, los de atrás pasan al frente entre los huecos con el pendón */
{const v=battleTick;battleTick=function(dt){const b=B;v(dt);if(!B||B!=b||B.over)return;
 if(['x','muralla','guarida','emboscada'].includes(B.plan)||!['campo','defensa','caravana'].includes(B.tp))return;
 if(B.t<(B.rl21||0)||B.t<(B.lt21||0)||B.t-(B.lt21||0)>2.8)return;
 if(B.rl21c===B.lt21)return;
 const I=B.u.filter(u=>u.side&&u.g=='inf'&&!u.dead&&!u.rout);if(I.length<6)return;
 const jefe=I.find(u=>u.k&&(T[u.k].con=='mando'||T[u.k].jefe))||B.u.find(u=>u.side&&!u.dead&&!u.rout&&u.k&&T[u.k].jefe);
 if(!jefe)return;
 I.sort((a,b)=>a.x-b.x);const nF=Math.max(2,Math.round(I.length*.45)),front=I.slice(0,nF),rear=I.slice(nF);
 if(rear.length<2||front.length<2)return;
 B.rl21c=B.lt21;B.rl21=B.t+12;
 const fy=front.reduce((s,u)=>s+u.y,0)/front.length,fx=front.reduce((s,u)=>s+u.x,0)/front.length;
 const ys=front.map(u=>u.y).sort((a,b)=>a-b),huecos=[];for(let i=1;i<ys.length;i++)if(ys[i]-ys[i-1]>68)huecos.push((ys[i]+ys[i-1])/2);
 if(!huecos.length)huecos.push(fy-50,huecos.push?fy+50:fy);
 rear.sort((a,b)=>Math.abs(a.y-fy)-Math.abs(b.y-fy));
 rear.forEach((u,i)=>{const ty=huecos.length?huecos[i%huecos.length]+(i>=huecos.length?(i%2?1:-1)*36:0):fy;u.x=cl(u.x+(fx-35-u.x)*.6,60,B.w-60);u.y=cl(u.y+(cl(ty,90,B.h-60)-u.y)*.5,90,B.h-60);u.vx=(fx-35-u.x)*.12;u.vy=(ty-u.y)*.08});
 const port=rear.find(u=>u.k&&T[u.k].con=='mando')||jefe;if(port&&!port.dead){port.x=cl(fx-28,60,B.w-60);port.y=cl(fy,90,B.h-60)}
 aviso('¡Relevo! La segunda fila pasa al frente');
 if(!B.sim){if(port&&!port.dead)letra(port,'¡Al frente!','#ffd07a');if(typeof snd=='function')snd('cuerno',.3)}
}}
/* Muro de picas: con la pica en ristre, la infantería en muro clava a la caballería que entra de frente */
function picas21(){const g=B?.grp?.[1]?.inf;if(!g||g.f!='muro')return;const b=B,t=b.t;
 for(const u of b.u){if(u.dead||u.rout||!u.side||u.pl||u.g!='inf'||u.m)continue;
  const tp=T[u.k];if(!tp)continue;const w=tp.k?.w,rr=(tp.reach||90)+34;if(w!='pica'&&(tp.reach||0)<115)continue;
  if((u.pk21||0)>t)continue;
  const fx=Math.cos(u.a),fy=Math.sin(u.a);
  for(const e of b.u){if(e.side||e.dead||e.rout||!(e.m||e.hor))continue;
   if(hyp(e.vx,e.vy)<110)continue;
   const dx=e.x-u.x,dy=e.y-u.y,d=hyp(dx,dy);if(d>rr)continue;
   if(e.vx*fx+e.vy*fy>=0)continue;
   u.pk21=t+1.1;e.pk21=t+.9;
   e.vx=-e.vx*.55+dx/Math.max(1,d)*90;e.vy=-e.vy*.55+dy/Math.max(1,d)*90;
   e.stun=Math.max(e.stun||0,.45);e.enc=1;if(e.hp!=null)e.hp=Math.max(1,e.hp-5);
   if(!b.sim){letra(e,'¡Picas!','#ffd07a');if(t>(b.pk21a||0)){b.pk21a=t+4;aviso('¡Se clavan en el muro de picas!');if(typeof snd=='function')snd('rompe',.35)}}
   break;
  }
 }
}
{const v=battleTick;battleTick=function(dt){const b=B;v(dt);if(!B||B!=b||B.over)return;picas21()}}
/* Heridos de la fila: el vecino con escudo se le pone delante y le cubre hasta que respira */
function heridos21(){const t=B.t;let A=B.cb21p;if(!A)A=B.cb21p=[];
 if(t<(B.cb21ck||0))return;B.cb21ck=t+.18;
 for(let i=A.length-1;i>=0;i--){const p=A[i],w=p.w,g=p.g,bad=!w||!g||w.dead||g.dead||w.rout||g.rout||w.pl||g.pl||t>=p.e||w.hp>=w.max/3||g.hp<g.max/3||!(g.es>0);
  if(!bad)continue;
  const fin=t>=p.e&&w&&!w.dead&&!w.rout&&w.hp>0&&w.hp<w.max/3;
  if(w&&w.cub21===g){w.cub21=null;w.cubT21=0;if(t>=p.e)w.cubN21=t+6;if(fin&&!B.sim)letra(w,'¡Respiro!','#bfe6c4')}
  if(g&&g.guard21===w){g.guard21=null;g.guardT21=0}
  A.splice(i,1);
 }
 const I=B.u.filter(u=>u.side==1&&u.g=='inf'&&!u.dead&&!u.rout&&!u.pl&&!u.m);
 for(const w of I){
  if(w.hp>=w.max/3||w.hp<=0||(w.cub21&&!w.cub21.dead&&t<w.cubT21)||t<(w.cubN21||0))continue;
  if(w.guard21&&!w.guard21.dead&&t<w.guardT21)continue;
  let best=null,bd=150;
  for(const g of I){if(g===w||g.cub21||g.guard21||g.hp<g.max/3||g.stun>0||!(g.es>0))continue;
   const d=hyp(g.x-w.x,g.y-w.y);if(d<bd){bd=d;best=g}}
  if(!best)continue;
  const end=t+6;
  w.cub21=best;w.cubT21=end;w.cubN21=end+6;w.rsp=Math.max(w.rsp||0,end);
  best.guard21=w;best.guardT21=end;best.blk=Math.max(best.blk||0,.6);best.cd=Math.max(best.cd||0,.4);
  if(best.st=='wind'){best.st='idle';best.rs=0;best.t=0}
  A.push({w,g:best,e:end});
  if(!B.sim)letra(best,'¡Te cubro!','#ffd07a');
  if(t>(B.cb21a||0)){B.cb21a=t+9;aviso('¡Un vecino cubre al herido con el escudo!');if(!B.sim&&typeof snd=='function')snd('madera',.18)}
 }
}
function pares21(){const A=B.cb21p;if(!A?.length)return;const t=B.t;
 for(const p of A){const w=p.w,g=p.g;if(!w||!g||w.dead||g.dead||w.rout||g.rout||t>=p.e||w.hp>=w.max/3)continue;
  g.blk=Math.max(g.blk||0,.35);g.cd=Math.max(g.cd||0,.35);if(g.st=='wind'){g.st='idle';g.rs=0;g.t=0}
  w.cd=Math.max(w.cd||0,.3);if(w.es>0)w.blk=Math.max(w.blk||0,.4);if(w.st=='wind'){w.st='idle';w.rs=0;w.t=0}
 }
}
{const v=battleTick;battleTick=function(dt){const b=B;v(dt);if(!B||B!=b||B.over)return;pares21();heridos21()}}
{const v=conducta;conducta=function(u,t,e,d,ea){
 if(B&&u&&u.side==1&&u.g=='inf'&&!u.pl&&!u.dead&&!u.rout&&!u.m&&e&&!e.dead){
  if(u.guard21){const w=u.guard21;
   if(!w.dead&&!w.rout&&B.t<u.guardT21&&w.hp<w.max/3&&u.hp>=u.max/3&&u.es>0){
    const th=w.tg&&!w.tg.dead&&!w.tg.rout?w.tg:e;
    const dx=th.x-w.x,dy=th.y-w.y,D=hyp(dx,dy)||1,nx=dx/D,ny=dy/D,sep=D<70?28:36;
    const tx=cl(w.x+nx*sep,30,B.w-30),ty=cl(w.y+ny*sep,B.v3?30:84,B.h-14);
    const gx=tx-u.x,gy=ty-u.y,dd=hyp(gx,gy);
    u.a=Math.atan2(th.y-u.y,th.x-u.x);u.blk=Math.max(u.blk||0,.35);u.cd=Math.max(u.cd||0,.35);
    if(u.st=='wind'){u.st='idle';u.rs=0;u.t=0}
    if(dd>6){const sp=u.spd*(dd>50?1:.75);return[gx/dd*sp,gy/dd*sp]}
    return[0,0];
   }
  }
  if(u.cub21){const g=u.cub21;
   if(!g.dead&&!g.rout&&B.t<u.cubT21&&g.es>0){
    u.a=ea;if(u.es>0)u.blk=Math.max(u.blk||0,.4);u.cd=Math.max(u.cd||0,.3);
    return[-Math.cos(ea)*u.spd*.38,-Math.sin(ea)*u.spd*.38];
   }
  }
 }
 return v(u,t,e,d,ea);
}}
{const v=dmgTo;dmgTo=function(e,raw,from,q={}){
 if(B&&!B.over&&e&&e.side==1&&e.g=='inf'&&!e.pl&&!e.dead&&e.cub21&&from&&from.x!=null&&from.y!=null){
  const g=e.cub21;
  if(g&&g!==e&&!g.dead&&!g.rout&&g.es>0&&B.t<e.cubT21){
   const ax=from.x-e.x,ay=from.y-e.y,dd=hyp(ax,ay);
   if(dd>1){const ux=ax/dd,uy=ay/dd,gx=g.x-e.x,gy=g.y-e.y;
    if(gx*ux+gy*uy>2&&hyp(gx,gy)<100){
     g.a=Math.atan2(from.y-g.y,from.x-g.x);g.blk=Math.max(g.blk||0,.35);
     if(!B.sim&&!(g.cb21m>B.t)){g.cb21m=B.t+1.4;letra(g,'¡Cubierto!','#ffe2a0')}
     return v(g,raw,from,q);
    }
   }
  }
 }
 return v(e,raw,from,q);
}}
