/* Lanza y Sal: batallas con objetivo, ardides, toques de cuerno, veteranos con nombre, cicatrices, caravanas y crónicas */
/* ---------- objetivos: no todas las batallas se ganan matando a todos ---------- */
const OBJ={aguanta:o=>`Aguantad ${Math.max(0,Math.ceil(o.q))} s hasta que llegue el socorro`,cabeza:o=>`Objetivo: ${o.u?.n||'su jefe'}. Si cae, los demás huyen`,abre:o=>`Abríos paso: ${o.y||0} de ${o.m} al otro lado del campo`,guarda:o=>`Proteged a ${o.u?.n||'la viajera'}: ${o.u&&!o.u.dead?Math.max(0,Math.ceil(o.u.hp/o.u.max*100)):0} % de vida. Matad a todos`};
const acabaB=w=>{if(!B||B.over)return;B.over=2.4;B.win=w;if(w)for(const u of B.u)if(u.side&&!u.dead)u.rout=1;snd(w?'clamor':'cae');if(w)snd('sube')};
function vecinaO(n){const u=alta(['campesino','libre',0],0,P.x-90,B.h/2,1);Object.assign(u,{n,hp:240,max:240,quieta:1,g:'inf',arm:4,bx:P.x-90,by:B.h/2,camp:0});return u}
/* deja la batalla lista según el encargo */
function iniO(){const b=B,o=b.o.obj;b.g5=1;if(!o)return;const O=b.obj=Object.assign({c:0},o),E=b.u.filter(u=>u.side);if(O.k=='aguanta'){O.q=O.s;ponPlan(E.length>9?'pinza':'avance')}
 if(O.k=='cabeza'){O.u=E.find(u=>T[u.k].jefe)||E.sort((x,y)=>T[y.k].p-T[x.k].p)[0];O.u.n=O.n||O.u.n||T[O.u.k].n;O.u.per=Math.min(1.4,O.u.per+.15);b.con0=1}
 if(O.k=='abre'){O.m=Math.max(1,Math.min(6,Math.ceil(b.u.filter(u=>!u.side&&!u.pl).length*.4)));const q=b.E.fd,c=[0,0,0];E.forEach((u,i)=>{const z=u.g=='cab'?1+(i&1):i%4<2?0:1+(i&1);const j=c[z]++;if(z){u.x=P.x+(j%5-2)*46;u.y=cl(P.y+(z==1?-1:1)*(620*q+(j/5|0)*44),90,b.h-60);u.a=z==1?PI/2:-PI/2}else{u.x=P.x+820*q+(j/8|0)*44;u.y=cl(b.h/2+(j%8-3.5)*48,90,b.h-60)}});b.plan='x5';for(const k in b.grp[1])b.grp[1][k].o='cargar'}
 if(O.k=='guarda'){O.u=vecinaO(O.n||'Doña Elvira');ponPlan('avance')}anunciaO(b,O)}
function tickO(dt){const O=B.obj;if(!O||B.over)return;const a=centro(0),b=centro(1);if(!O.c&&a&&b&&hyp(a[0]-b[0],a[1]-b[1])<560*B.E.fd)O.c=1;
 if(O.k=='aguanta'){if(O.c||B.t>25){O.c=1;O.q-=dt;if(O.q<20&&!O.av){O.av=1;aviso('Se ve polvo al otro lado. ¡Ya vienen!');snd('cuerno',.5)}if(O.q<=0){O._cum=1;for(let i=0;i<8;i++)alta([i%2?'jinete':'infante','libre',0],0,24-B.mg*.8,B.h/2+(i-4)*70,1);aviso('¡Ha llegado el socorro! ¡Objetivo cumplido!');acabaB(true)}}}
 else if(O.k=='cabeza'){if(O.u.dead){O._cum=1;aviso(`${O.u.n} ha caído. ¡Objetivo cumplido! Los suyos tiran las armas`);acabaB(true)}else if(O.u.rout)O.u.rout=0}
 else if(O.k=='abre'){O.y=B.u.filter(u=>!u.side&&!u.pl&&!u.dead&&u.x>B.w*(B.v3?.72:.8)).length;const v=B.u.filter(u=>!u.side&&!u.pl&&!u.dead).length;O.m=Math.min(O.m,Math.max(1,v));if(!P.dead&&P.x>B.w*(B.v3?.72:.8)&&O.y>=Math.min(O.m,v)){O._cum=1;aviso('¡Estáis fuera! ¡Objetivo cumplido!');acabaB(true)}else if(P.dead&&!B.sim)acabaB(false)}
 else if(O.k=='guarda'){const u=O.u;if(u.dead){aviso(`${u.n} ha muerto`);acabaB(false)}else{u.rout=0;u.x+=(u.bx-u.x)*Math.min(1,dt*3);u.y+=(u.by-u.y)*Math.min(1,dt*3)}}}
{const v=conducta;conducta=function(u,t,e,d,ea){if(u.quieta){u.a=ea;return[0,0]}return v(u,t,e,d,ea)}}
{const v=pesaB;pesaB=function(u,t,e,d){d=v(u,t,e,d);return e.quieta?d*(u.id%5<2?.45:1.1):d}}
{const v=hudBatalla;hudBatalla=function(){v();if(B?.obj){const o=B.obj,t=OBJ[o.k](o);if(o._ht!=t){o._ht=t;$('fM').textContent=t}objMini(o);!o._cum&&objCerca(o)}else if(B?.obj&&!B.obj._cum)objMini(null);pintaTq()}}
const OBN={aguanta:'Aguantar el vado',cabeza:'Cortar la cabeza',abre:'Romper el cerco',guarda:'Escolta con problemas'};
function objProg(o){const u=o.u;if(o.k=='aguanta'){const s=Math.max(1,o.s||1),q=typeof o.q=='number'?o.q:s;return{p:cl(1-q/s,0,1),t:`${Math.max(0,Math.ceil(q))} s de ${Math.ceil(s)} s`}}if(o.k=='cabeza')return{p:u&&!u.dead?cl(1-u.hp/Math.max(1,u.max),0,1):1,t:u&&!u.dead?`${Math.max(0,Math.ceil(u.hp/Math.max(1,u.max)*100))} % de vida`:'ha caído'};if(o.k=='abre')return{p:cl((o.y||0)/Math.max(1,o.m||1),0,1),t:`${o.y||0} de ${o.m||1} fuera`};if(o.k=='guarda')return{p:u&&!u.dead?cl(u.hp/Math.max(1,u.max),0,1):0,t:u&&!u.dead?`${Math.max(0,Math.ceil(u.hp/Math.max(1,u.max)*100))} % de vida`:'ha muerto'};return{p:0,t:''}}
function objCss(){if(document.getElementById('objCss'))return;const s=document.createElement('style');s.id='objCss';s.textContent='#objMini{display:flex;align-items:center;gap:8px;margin-top:5px;font-size:13px;font-weight:700;color:#ffe2a0;text-align:left}#objMini span{flex:none;letter-spacing:.04em}#objMini i{flex:1;display:block;height:7px;border-radius:4px;background:#5b3c53;overflow:hidden}#objMini u{display:block;height:100%;background:var(--sun);transition:width .3s}#objMini em{flex:none;font-style:normal;font-variant-numeric:tabular-nums;color:#fdf5ec;min-width:42px;text-align:right}#objMini.cerca{animation:objPulso .85s ease-in-out infinite}#objMini.cerca span,#objMini.cerca em{color:var(--sun)}#objMini.cerca i u{background:var(--sun);box-shadow:0 0 10px var(--sun)}@keyframes objPulso{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}#objAnun{position:fixed;left:50%;top:15%;transform:translateX(-50%);z-index:60;pointer-events:none;text-align:center;color:var(--salt);background:rgba(43,21,38,.92);border:2px solid var(--sun);border-radius:10px;padding:14px 28px;max-width:min(660px,calc(100% - 24px));box-shadow:0 6px 0 rgba(20,6,16,.45);animation:objAn 5.4s ease forwards}#objAnun small{display:block;font:700 14px/1 "Alegreya Sans",sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--sun)}#objAnun b{display:block;font:700 clamp(30px,5.5vw,54px)/1 "Grenze Gotisch",serif;margin:6px 0 8px}#objAnun i{display:block;font-style:normal;font-size:17px;line-height:1.3;color:#fdf5ec}@keyframes objAn{0%{opacity:0;transform:translate(-50%,-18px) scale(.94)}9%{opacity:1;transform:translate(-50%,0) scale(1)}82%{opacity:1;transform:translate(-50%,0) scale(1)}100%{opacity:0;transform:translate(-50%,-10px)}}';document.head.appendChild(s)}
function anunciaO(b,o){if(!o||b.sim||typeof document=='undefined')return;objCss();const v=document.getElementById('objAnun');if(v)v.remove();const d=document.createElement('div');d.id='objAnun';d.setAttribute('role','status');d.innerHTML=`<small>Objetivo de la batalla</small><b>${OBN[o.k]||'Objetivo'}</b><i>${OBJ[o.k]?OBJ[o.k](o):''}</i>`;document.body.appendChild(d);setTimeout(()=>{if(d.parentNode)d.remove()},5600)}
function objMini(o){let e=document.getElementById('objMini');if(!o){if(e)e.remove();return}const f=$('force');if(!f)return;if(!e||e.parentNode!=f){e&&e.remove();e=document.createElement('div');e.id='objMini';f.appendChild(e);objCss()}const q=objProg(o),pc=o._cum?100:Math.round(q.p*100),t=o._cum?'¡CUMPLIDO!':q.t,k=o.k+'|'+pc+'|'+t;if(e._k!=k){e._k=k;e.innerHTML=`<span>${OBN[o.k]||'Objetivo'}</span><i><u style="width:${pc}%"></u></i><em>${t}</em>`}}
function objCerca(o){if(!o||!B||B.over)return;const e=document.getElementById('objMini');const q=objProg(o);const cerca=o.k!='guarda'&&q.p>=.82;const cum=!!o._cum;if(e)e.classList.toggle('cerca',cerca||cum);if(cerca&&!cum&&!o._cerca){o._cerca=1;try{snd('cuerno',.28)}catch(err){}}if(cum&&!o._cumA){o._cumA=1;try{aviso('¡Objetivo cumplido!')}catch(err){};try{snd('sube',.35)}catch(err){}}if(!cerca&&!cum)o._cerca=0}

/* ---------- toques de cuerno: unos segundos que deciden ---------- */
const TOQ={muro:['¡Escudos!','Su cuerno: ¡cierran filas! Sus escudos paran tus flechas',9,'Escudos en alto: los tuyos encajan mejor las flechas y las cargas'],carga:['¡A degüello!','Su cuerno toca a degüello: pegan más fuerte',8,'A degüello: los tuyos pegan y corren más unos segundos'],salva:['¡Todos a la vez!','¡Preparan una salva! Sus arqueros disparan todos juntos',6,'Todos a la vez: tus arqueros disparan casi al mismo tiempo']},tocE=(s,k)=>B&&B.toq?.[s]?.k==k&&B.toq[s].t>B.t,TQB={muro:['8','Muro'],carga:['9','A degüello'],salva:['0','Salva']};
function pintaTq(){const L=document.querySelectorAll('#tqs button');if(!L.length||!B)return;const cd=B.tqP?Math.max(0,Math.ceil(B.tqP-B.t)):0;for(const b of L){const k=b.dataset.v,q=TQB[k];if(!q)continue;const act=tocE(0,k);let x=`${q[0]} ${q[1]}`,on=0;if(act){x=`${q[1]} · ${Math.max(1,Math.ceil(B.toq[0].t-B.t))} s`;on=1}else if(cd>0)x=`${q[1]} (${cd} s)`;b.disabled=cd>0&&!on;b.classList.toggle('on',!!on);if(b._t!=x){b._t=x;b.textContent=x;b.title=act?'Sonando ahora mismo':cd>0?`Otra vez en ${cd} s`:TOQ[k][3]}}}
function suenaT(s,k){(B.toq=B.toq||{})[s]={k,t:B.t+TOQ[k][2]};if(k=='salva')for(const u of B.u)if(u.side==s&&!u.dead&&!u.pl&&u.am>0)u.cd=Math.min(u.cd,R(0,.35));if(k=='muro')for(const u of B.u)if(u.side==s&&!u.dead&&!u.pl&&u.es>0&&u.st=='idle')u.blk=Math.max(u.blk,1.2);snd('cuerno',s?.45:.7)}
function toque(k){if(!B||!P||P.dead||B.over||B.dep||B.sim||['arena','instruccion'].includes(B.tp))return;if((B.tqP||0)>B.t){letra(P,`Aún no: ${Math.ceil(B.tqP-B.t)} s`,'#ffd9b0');return}B.tqP=B.t+38;suenaT(0,k);letra(P,TOQ[k][0],'#ffe2a0');aviso(TOQ[k][3]);pintaTq();if(touch)$('ordw').classList.remove('ab')}
{const v=dmgTo;dmgTo=function(e,raw,from,q={}){if(B&&B.toq&&!e.pl){if(tocE(e.side,'muro')&&!e.m&&Math.abs(adiff(Math.atan2(from.y-e.y,from.x-e.x),e.a))<1.4)raw*=q.fle?.5:.6;if(from.k&&!from.pl&&!q.fle&&from.side!=e.side&&tocE(from.side,'carga'))raw*=1.3}return v(e,raw,from,q)}}
{const v=ai;ai=function(u,dt){const r=v(u,dt);if(B.toq&&!u.rout){if(tocE(u.side,'carga')){r[0]*=1.14;r[1]*=1.14;u.cd-=dt*.3}else if(tocE(u.side,'muro')){if(!u.m){r[0]*=.72;r[1]*=.72}}else if(tocE(u.side,'salva')&&u.am>0)u.cd-=dt*.8}return r}}
function tocaE(){if(tacD()<.5||B.n[1]<12||(B.tqN||6)>B.t||B.plan=='x')return;const a=centro(0),b=centro(1);if(!a||!b)return;const d=hyp(a[0]-b[0],a[1]-b[1])/B.E.fd,A0=B.u.filter(u=>!u.side&&!u.dead&&u.g=='arc'&&u.am>0).length,A1=B.u.filter(u=>u.side&&!u.dead&&u.g=='arc'&&u.am>0).length,k=d<300?'carga':d<760&&A0>4&&A0>A1?'muro':d<620&&A1>4?'salva':null;if(!k)return;B.tqN=B.t+48/Math.max(.6,tacD());suenaT(1,k);if(!B.sim)aviso(TOQ[k][1])}

/* ---------- ardides: lo que se prepara la víspera ---------- */
const ARD={estacas:['Clavar estacas',60,'Una fila de estacas delante de los tuyos. Los caballos se ensartan y la infantería la cruza despacio'],brea:['Enterrar tinajas de brea',90,'Una línea de fuego se enciende cuando el enemigo la pisa'],oculta:['Esconder a parte de la tropa',0,'Un tercio de tu infantería espera lejos y les cae por la espalda. Hacen falta 14 soldados'],burla:['Provocarlos',0,'Un par de insultos bien elegidos. Olvidan su plan y atacan de frente, pero con más rabia']};
const ardP=p=>S.ard?.p==p.id?S.ard.k:null,rinP=p=>{const f=pw(p.a)+(enc?.v.en||[]).reduce((a,q)=>a+pw(q.a),0),r=f/Math.max(1,ppow()+(enc?.v.al||[]).reduce((a,q)=>a+pw(q.a),0));return r>.6?0:cl(.78-r*1.25+S.fama/600+(p.k=='lord'?-.12:0)+hon()/500,.03,.9)};
const ardH=p=>{const k=ardP(p),r=rinP(p);return(p.k=='negra'?'':bt('ardid',k?`Ardid listo: ${ARD[k][0].toLowerCase()}`:'Preparar un ardid','',!!k))+(p.jf||p.cr||p.cz||p.k=='negra'||r<=0?'':bt('rinde',p.ri>S.day?'Ya han dicho que no':`Exigir que se rindan (${Math.round(r*100)} %)`,'',p.ri>S.day))};
function pArdid(){const p=enc.p,n=Object.entries(S.army).reduce((a,[k,u])=>a+(T[k].m||T[k].rng?0:u.n-(u.h||0)),0);show('Preparar un ardid','La víspera se ganan muchas batallas',Object.entries(ARD).map(([k,a])=>li(a[0],a[2],bt('ardeS',a[1]?`${pl(a[1],'dobla','doblas')}`:'Hacerlo',k,S.coin<a[1]||k=='oculta'&&n<14,'go'))).join('')+`<div class="acts">${bt('op','Volver',opi(()=>encounter(p)))}</div>`,false)}
function iniArd(){const k=B.o.ard;if(!k)return;const q=B.v3;if(k=='estacas')B.esta={x:q?2050:960,y:B.h/2,h:q?760:420};if(k=='brea')B.brea={x:q?2350:1100,y:B.h/2,h:q?700:380};if(k=='burla'){ponPlan('masa');B.plan='x5';for(const g0 in B.grp[1])B.grp[1][g0].o='cargar';B.mor[1]=Math.min(100,B.mor[1]+6)}if(k=='estacas'||k=='brea'){/* la gracia es esperar detrás */for(const t of['inf','arc'])B.grp[0][t].o='aguantar';for(const q of B.esq||[])if(q.t!='cab'){q.o='aguantar';q.o0='aguantar'}pintaOrd()}}
{const v=monta3;monta3=function(o){if(o.ard=='estacas'&&B&&!B.wall)for(let i=0;i<11;i++)B.dec.push([2050+(i%2)*34,B.h/2-690+i*138,'estaca']);return v(o)}}
function tickArd(dt){const k=B.o.ard;if(!k)return;if(B.esta){const z=B.esta;for(const u of B.u)if(u.side&&!u.dead&&Math.abs(u.x-z.x)<58&&Math.abs(u.y-z.y)<z.h){if(u.m){if(!u.ens){u.ens=1;u.hh-=70;if(u.hh<=0){caeCaballo(u,T[u.k].k);u.m=0;u.g='inf';u.spd=90*B.E.fv;u.reach=Math.min(u.reach,80*B.E.al);u.pass=0;u.hp-=14;u.stun=1.2;if(u.hp<=0)die(u,{x:z.x-40,y:u.y,stun:0,pl:0})}else planta(u)}}else{u.vx*=Math.exp(-dt*5);u.vy*=Math.exp(-dt*2)}}}
 if(B.brea&&!B.brea.f){const z=B.brea,L=B.u.filter(u=>u.side&&!u.dead&&Math.abs(u.x-z.x)<70&&Math.abs(u.y-z.y)<z.h);if(L.length>=Math.min(5,Math.max(1,B.n[1]*.2))){z.f=1;const c=L.reduce((a,u)=>a+u.y,0)/L.length;for(let i=-5;i<=5;i++)arde(z.x+R(-16,16),c+i*62,0);aviso('¡Arde la brea!')}}
 if(k=='oculta'&&!B.ocF){if(!B.ocu){B.ocu=[];const I=B.u.filter(u=>!u.side&&!u.pl&&u.me==1&&u.g=='inf'&&!u.n);for(const u of I.slice(0,Math.round(I.length*.34))){if(u.r3){sueltaFig(u.r3);u.r3=null}u.dead=1;u.huy=1;B.ocu.push([u.k,u.f,u.me])}if(B.ocu.length&&!B.sim)aviso(`${B.ocu.length} de los tuyos esperan escondidos`)}
  const a=centro(0),b=centro(1),c=a&&b?hyp(a[0]-b[0],a[1]-b[1])/B.E.fd:0;if(c<330&&!B.ocT)B.ocT=B.t+6;if(B.ocT&&B.t>B.ocT||B.t>70||B.n[0]<4){B.ocF=1;const s=rnd()<.5?-1:1;B.ocu.forEach((q,i)=>{const u=alta(q,0,cl((b?.[0]??B.w*.6)+620*B.E.fd*.8,80,B.w-80)+(i%5)*40,cl((b?.[1]??B.h/2)+s*(260+(i/5|0)*44),90,B.h-60),1);u.a=PI});if(B.ocu.length){aviso('¡Los tuyos les caen por la espalda!');snd('cuerno',.7);B.mor[1]-=9;B.grp[0].inf.o='cargar'}}}}

/* ---------- la batalla da un giro ---------- */
const GIR={mas(){const f=B.o.foe[0].f,n=Math.max(4,Math.round(B.tot[1]*.22)),K=Object.keys(B.o.foe[0].a).filter(k=>!T[k].jefe&&!T[k].hero&&!T[k].uno),s=rnd()<.5?-1:1;if(!K.length)return;for(let i=0;i<n;i++){const u=alta([pick(K),f,0],1,B.w*.55+(i%5)*44,cl(B.h/2+s*(B.h/2-120-(i/5|0)*44),60,B.h-60),1);u.g=u.m?'cab':'inf'}aviso(`Llega más gente suya por la ${s>0?'derecha':'izquierda'}`);snd('cuerno',.6)},
 socorro(){const n=RI(7,12);for(let i=0;i<n;i++)alta([pick(['campesino','leva','hondero']),'libre',0],0,24-B.mg*.8+(i%4)*40,B.h/2+(i-n/2)*48,1);aviso('Los vecinos salen a ayudaros con lo que tienen');snd('cuerno',.4)},
 huida(){let n=0;for(const u of B.u)if(u.side&&!u.dead&&!T[u.k].jefe&&!T[u.k].hero&&T[u.k].p<2.3&&rnd()<.5){u.rout=1;u.st='idle';n++}if(n){B.mor[1]-=5;aviso('Parte de los suyos no quería estar aquí. Se marchan')}},
 viento(){B.wind=R(60,95)*(rnd()<.5?-1:1);B.vis*=.8;aviso('Se levanta viento. Las flechas se van')}};
{const v=battleTick;battleTick=function(dt){if(B&&!B.g5)iniO();const b=B;v(dt);if(!B||B!=b||B.over)return;tickO(dt);tickArd(dt);if((B.t5=(B.t5||0)-dt)<0){B.t5=1;tocaE();if(B.o.gir&&B.t>B.o.git){const g0=B.o.gir;B.o.gir=null;GIR[g0]()}}}}
{const v=startBattle;startBattle=function(o){const me=S&&o.mine[0]?.me,ca=!o.tipo||o.tipo=='campo';if(me&&!o.quick&&ca&&!o.g5){o=Object.assign({},o,{g5:1});if(S.ard&&enc?.p?.id==S.ard.p&&!solo0)o.ard=S.ard.k;S.ard=null;const n=o.foe.reduce((a,z)=>a+size(z.a),0);if(!o.obj&&!o.ard&&n>=16&&S.day>4&&rnd()<.26){o.gir=pick(['mas','socorro','huida','viento']);if(n>size(S.army)*1.5&&o.gir=='mas')o.gir='socorro';o.git=R(26,44)}}
 const z=me&&!o.quick?czE():null;if(z){o=Object.assign({},o,{moral:(o.moral||0)+z.mo+(sargB()?5:0),moralE:(o.moralE||0)-z.me})}const r=v(o);if(B&&!B.i5){B.i5=1;if(!B.g5)iniO();iniArd();if(z&&P&&!P.dead){P.spd*=z.ve;P.arm+=z.ar}}return r}}

/* ---------- encargos de guerra ---------- */
const GLJ=['Tello Vargas','Garci el Rojo','Ulf Sinpadre','Batuhan','Nuño Calavera','Dragut el Manco','Sancha la Negra','Ordoño Tres Dedos'],GLE=['Doña Elvira','La abadesa Teresa','La notaria Inés Prado','La hija del maestre','Doña Violante'];
const GL={aguanta:['Aguantar el vado','Una columna de carros cruza el río y necesita tiempo. Os doblan en número. No hace falta ganar: hace falta no moverse.',1.75,17],cabeza:['Cortar la cabeza',n=>`${n} manda a toda esa gente y le deben tres pagas. Sin él, se irán a casa.`,1.45,15],abre:['Romper el cerco','Os llevarán hasta una guarnición rodeada. Hay que salir con ella por el otro lado, no quedarse a discutir.',1.35,15],guarda:['Escolta con problemas',n=>`${n} viaja con papeles que alguien prefiere quemar. Llegarán antes que la noche.`,1,12]};
function glDe(i){S.gl??={};const q=S.gl[i];if(q&&q.d>S.day){if(q.h)return null;/* si tu tropa ha menguado, te ofrecen algo a tu altura */const mx=Math.max(9,ppow()*GL[q.k][2]*1.12);if(q.m>mx){q.r=Math.round(Math.max(q.r*mx/q.m,90)/10)*10;q.m=Math.round(mx)}return q}const o=S.tw[i].o,k=pick(Object.keys(GL)),E=NAC.filter(f=>f!=o&&NAC.includes(o)&&war(o,f)),f=E.length&&rnd()<.5?pick(E):'salteador',m=(cl(8+S.day*.5+S.lvl*1.7,9,110)*.45+Math.min(150,ppow())*.55)*GL[k][2]*tamS();return S.gl[i]={k,f,m:Math.round(m),n:k=='guarda'?pick(GLE):pick(GLJ),d:S.day+RI(4,7),r:Math.round((m*GL[k][3]*.55+70)/10)*10}}
const glA=q=>{const a=deTropas(q.m,q.f=='salteador'?S.day<12?{bandido:.6,hondero:.2,cuatrero:.12}:{bandido:.3,hondero:.15,degollador:.15,cuatrero:.15,quebrantahuesos:.12,pirata:.1}:{infante:.35,arquero:.22,guardia:.2,jinete:.14,[ESP[q.f]]:.14});if(q.k=='cabeza')a[S.day<15?'cabecilla':'veterano']={n:1+(a.cabecilla?.n||0),h:0,xp:0};return a},glT=q=>{const t=GL[q.k][1];return typeof t=='function'?t(q.n):t};
{const v=plazaMas;plazaMas=function(i){let h='';if(TW[i].k=='c'){const q=glDe(i);if(q)h+=li(`Encargo de guerra: ${GL[q.k][0]}`,`${glT(q)} Paga ${pl(q.r,'dobla','doblas')}`,bt('glV','Escuchar',i,size(S.army)-herid(S.army)<4,'go'));if(!hostile(S.tw[i].o))h+=li('Fletar una caravana',S.car?.length?`Tienes ${pl(S.car.length,'caravana','caravanas')} de camino. ${S.car.map(c=>`${M[c.k][0]} a ${TW[c.b].n}, día ${c.d}`).join('; ')}`:'Pones el género y el riesgo; ellos ponen las mulas',bt('carV','Ver rutas',i,(S.car?.length||0)>=3))}return h+v(i)}}
function pGl(i){const q=glDe(i);if(!q)return pTown();const n=size(glA(q)),up=size(S.army)-herid(S.army);show(GL[q.k][0],TW[i].n,`<p class="lead">${glT(q)}</p><p>Enfrente, unos ${est1(n,i+S.day)||n}. Contigo, ${up+1+heroes().length}. ${{aguanta:`Tendréis que resistir ${glS(q)} segundos desde el primer choque.`,cabeza:'Si cae su jefe, la batalla se acaba.',abre:'Llega al otro extremo del campo con al menos una parte de los tuyos.',guarda:'Si muere, no se cobra.'}[q.k]}</p><p>Paga: ${pl(q.r,'dobla','doblas')} y fama.</p><div class="acts">${bt('glG','Ir ahora mismo',i,0,'go')}${bt('pmenu','Pensarlo')}</div>`,false)}
const glS=q=>q.f=='salteador'?55:65;
function vaGl(i){const q=glDe(i);if(!q)return;const o=S.tw[i].o,a=glA(q),fp=pw(a);q.h=1;closeP();if(mode=='paseo')salePaseo();S.hr=Math.min(23.5,S.hr+3);startBattle({tipo:'campo',mine:[{a:S.army,f:'jugador',me:1},...(q.k=='abre'?[{a:deTropas(Math.max(9,q.m*.16),{infante:.6,arquero:.4}),f:NAC.includes(o)?o:'libre'}]:[])],foe:[{a,f:q.f}],obj:{k:q.k,s:glS(q),n:q.n},heroes:heroes(),kind:kindAt(TW[i].x,TW[i].y),hora:S.hr,clima:climaB(),moral:moralB(),sinD:q.k=='abre',end(w,b,fl){S.safe=6;const me=b.u.find(u=>u.pl);
 if(w){const r=victoria(fp*.55,q.f,b,{});S.coin+=q.r;S.fama+=4;S.glw=(S.glw||0)+1;if(S.rel[o]!=null&&!hostile(o))S.rel[o]=Math.min(100,S.rel[o]+4);if(NAC.includes(q.f))S.rel[q.f]=Math.max(-100,S.rel[q.f]-5);save();return show('Encargo cumplido',GL[q.k][0],`<p>${{aguanta:'Los carros están al otro lado. Alguien cuenta a los tuyos y luego vuelve a contarlos.',cabeza:`${q.n} no dará más órdenes. Los suyos preguntan si hay sitio en tu compañía.`,abre:'Salís todos los que salís. La guarnición no os suelta las manos.',guarda:`${q.n} se baja del carro con los papeles debajo del brazo y una espada en la otra mano.`}[q.k]} Cobras <b>${q.r}</b> doblas.</p>${r}<div class="acts">${bt('cerrar','Continuar','',0,'go')}</div>`,false)}
 if(!fl&&me?.dead)return derrota(b);aplicaBajas(b);if(S.rel[o]!=null)S.rel[o]=Math.max(-100,S.rel[o]-3);save();show('Encargo fallido',GL[q.k][0],`<p>Nadie paga por lo que casi pasa. Quedan ${size(S.army)} contigo.</p><div class="acts">${bt('cerrar','Continuar','',0,'go')}</div>`,false)}})}

/* ---------- veteranos: la tropa tiene nombre ---------- */
const VTN=['Pero','Ximeno','Alda','Bermudo','Fruela','Mencía','Lope','Teobaldo','Urraca','Gome','Sisnando','Oria','Munia','Yago','Vela','Constanza','Gil','Ferrán','Toda','Blasco'],VTA=['el Zurdo','de la Noria','Cuatro Dedos','Pan Duro','el Callado','de Cal Viva','Mala Sombra','Buenos Días','del Molino','Media Oreja','Sin Prisa','el de las Botas','Tres Hijos','Agua Clara','Rompecántaros','Vista Larga'];
const VFE=['¡Por el rey y por los míos!','¡Que tiemble quien me vea!','¡Hoy no muero yo!','¡A por ellos, sin miedo!'],VFC=['Me han dado...','Llevad mi espada...','No olvidéis mi nombre...','Hasta aquí he llegado...'];const vets=()=>S.vt??=[],sargB=()=>S&&vets().some(q=>q.id==S.sg&&S.army[q.k]?.n);
function vetsAl(){for(const q of[...vets()]){if(S.army[q.k]?.n)continue;const u=(T[q.k]?.up||[]).find(k=>S.army[k]?.n);if(u)q.k=u;else{S.vt=S.vt.filter(z=>z!=q);if(S.sg==q.id)S.sg=0}}}
{const v=alta;alta=function(q,s,x,y,tarde){const u=v(q,s,x,y,tarde);if(!s&&q[2]==1&&S?.vt&&!B.o.quick&&!T[q[0]].hero){const U=B.vtu=B.vtu||{},w=S.vt.find(z=>z.k==q[0]&&!U[z.id]);if(w){U[w.id]=1;u.vt=w.id;u.n=w.n;u.per=Math.min(1.4,u.per+.1+Math.min(.2,w.ba*.012));u.arm+=2;if(w.id==S.sg)u.dmg*=1.1;if(!w.fr)w.fr=pick(VFE);if(!w.fc)w.fc=pick(VFC);u.vtFr=w.fr;u.vtFc=w.fc;try{letra(u,u.vtFr)}catch(e){}}}return u}}
{const v=die;die=function(e,from){if(e.dead)return;v(e,from);if(!e.dead||!B||B.o.quick||!S?.vt)return;const f=from.vt?from:from.by?.vt?from.by:null;if(f&&e.side){const w=S.vt.find(z=>z.id==f.vt);if(w)w.ka++}if(e.vt&&!e.huy)(B.vtc=B.vtc||[]).push(e.vt);const wv=S.vt.find(z=>z.id==e.vt);if(wv){if(!wv.fc)wv.fc=pick(VFC);try{letra(e,wv.fc)}catch(err){}}if(e.vt&&!e.huy){const wv2=S.vt.find(z=>z.id==e.vt);const nm=wv2?wv2.n:(e.n||'veterano');(B.vtcPos=B.vtcPos||[]).push({x:e.x,y:e.y,n:nm});try{if(B.v3&&B.v3.g&&typeof THREE!=='undefined'){const g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:0x1a0f14});const a=new THREE.Mesh(new THREE.BoxGeometry(.08,.9,.08),m);a.position.y=.45;const b=new THREE.Mesh(new THREE.BoxGeometry(.55,.08,.08),m);b.position.y=.62;g.add(a,b);g.position.set((e.x-B.w/2)/38,(B.T3?B.T3.alt(e.x,e.y):0)/38+.02,(e.y-B.h/2)/38);B.v3.g.add(g)}else if(B.gnd){const c=B.gnd.getContext('2d');c.save();c.strokeStyle='#1a0f14';c.lineWidth=2;c.beginPath();c.moveTo(e.x-6,e.y-6);c.lineTo(e.x+6,e.y+6);c.moveTo(e.x+6,e.y-6);c.lineTo(e.x-6,e.y+6);c.stroke();c.restore()}}catch(err){}}}}
{const v=die;die=function(e,from){if(e&&e.dead)return;v(e,from);if(!e||!e.dead||!B||B.o.quick)return;const t=e.k&&T[e.k];if(!e.side||!t||!t.jefe||e.vt)return;const nm=e.n||(t.hero?t.n:'');if(!nm)return;(B.jefCro12=B.jefCro12||[]).push(nm);try{if(B.v3&&B.v3.g&&typeof THREE!=='undefined'){const g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:0xd4af37});const a=new THREE.Mesh(new THREE.BoxGeometry(.1,1.15,.1),m);a.position.y=.58;const b=new THREE.Mesh(new THREE.BoxGeometry(.7,.1,.1),m);b.position.y=.78;const c=new THREE.Mesh(new THREE.SphereGeometry(.09,6,5),m);c.position.y=1.22;g.add(a,b,c);g.position.set((e.x-B.w/2)/38,(B.T3?B.T3.alt(e.x,e.y):0)/38+.02,(e.y-B.h/2)/38);B.v3.g.add(g)}else if(B.gnd){const c=B.gnd.getContext('2d');c.save();c.strokeStyle='#d4af37';c.fillStyle='#d4af37';c.lineWidth=3;c.beginPath();c.moveTo(e.x,e.y-14);c.lineTo(e.x,e.y+4);c.moveTo(e.x-7,e.y-8);c.lineTo(e.x+7,e.y-8);c.stroke();c.beginPath();c.arc(e.x,e.y-17,3,0,7);c.fill();c.restore()}}catch(err){}}}
function croJef12(b){const L=b?.jefCro12;return L&&L.length?`<p class="jefCro12" style="color:#e8c14a;font-weight:700">Crónica del resultado: cayó <b>${L.join(', ')}</b>, jefe enemigo, y donde cayó se alza una cruz dorada.</p>`:''}
function vetFin(b,win){if(!S||b?.o?.quick)return'';const L=[];for(const id of b.vtc||[]){const w=vets().find(z=>z.id==id);if(!w)continue;if(rnd()<.5){S.vt=S.vt.filter(z=>z!=w);(S.vtm??=[]).unshift({n:w.n,k:T[w.k]?.n,ba:w.ba,ka:w.ka,d:S.day});S.vtm.length=Math.min(12,S.vtm.length);if(S.sg==id){S.sg=0;S.animo=(S.animo||0)-4}L.push(`Ha muerto <b>${w.n}</b>, con ${pl(w.ba+1,'batalla','batallas')} a la espalda y ${pl(w.ka,'enemigo','enemigos')} en la cuenta.`);log(`Entierran a ${w.n}`)}else{w.ci=(w.ci||0)+1;L.push(`${w.n} sale de esta con una cicatriz nueva.`)}}
 for(const w of vets())if(S.army[w.k]?.n)w.ba++;const K=Object.keys(S.army).filter(k=>S.army[k].n>0&&!T[k].hero&&S.army[k].n>vets().filter(z=>z.k==k).length);if(win&&K.length&&vets().length<8&&rnd()<.4){const k=K.sort((x,y)=>T[y].p*R(.5,1.2)-T[x].p*R(.5,1.2))[0];let n,j=0;do n=pick(VTN)+' '+pick(VTA);while(j++<20&&(vets().some(z=>z.n==n)||(S.vtm||[]).some(z=>z.n==n)));vets().push({id:S.id++,n,k,ba:1,ka:RI(1,3),d:S.day,fr:pick(VFE),fc:pick(VFC)});L.push(`Los demás han empezado a llamar por su nombre a <b>${n}</b>, ${min1(T[k].n)}. Ya es veterano.`)}vetsAl();return L.length?`<p>${L.join(' ')}</p>`:''}
function vetH(){vetsAl();return`<p>Quien sobrevive se gana un nombre. Los veteranos pelean mejor, y uno puede ser tu <b>sargento</b>: con él en el campo, la tropa aguanta más.</p>`+(vets().map(w=>li(`${w.n}, ${min1(T[w.k].n)}${S.sg==w.id?' y sargento':''}`,`${pl(w.ba,'batalla','batallas')}, ${pl(w.ka,'derribado','derribados')}${w.ci?`, ${pl(w.ci,'cicatriz','cicatrices')}`:''}. Contigo desde el día ${w.d}`,(S.sg==w.id?'':bt('vtS','Hacer sargento',w.id))+bt('vtL',`Darle tierra (${40+w.ba*10} doblas)`,w.id,S.coin<40+w.ba*10),'u|'+w.k)).join('')||'<p class="mute">Todavía no hay ninguno. Gana batallas y vuelve por aquí.</p>')+((S.vtm||[]).length?`<h3>Los que faltan</h3><p>${S.vtm.map(w=>`${w.n}, ${min1(w.k||'soldado')}, día ${w.d}`).join('. ')}.</p>`:'')}

/* ---------- cicatrices: perder también te hace ---------- */
const CZ={cara:['Marca en la cara','Los enemigos te reconocen y dudan. A los mercaderes tampoco les gustas',{me:5}],pierna:['Rodilla mala','Andas algo más lento, y los tuyos no te dejan atrás',{ve:.95,mo:5}],costilla:['Costillas mal soldadas','Has aprendido a encajar: más armadura, menos carrera',{ve:.97,ar:2}],oreja:['Media oreja','Ya no oyes al miedo',{mo:4}],sueño:['Sueño ligero','Siempre eres el primero en levantarse. Moral propia y dudas ajenas',{mo:2,me:2}]};
function czE(){const r={mo:0,me:0,ve:1,ar:0};for(const k of S.czz||[]){const e=CZ[k]?.[2];if(!e)continue;r.mo+=e.mo||0;r.me+=e.me||0;r.ar+=e.ar||0;r.ve*=e.ve||1}return r}
const czH=()=>S.czz?.length?`<h3>Cicatrices</h3><p>${S.czz.map(k=>`<b>${CZ[k][0]}</b>. ${CZ[k][1]}`).join('. ')}.</p>`:'';
const pieP=(t)=>{const a=$('pn').querySelector('.in .acts');if(a&&t){const p=document.createElement('p');p.innerHTML=t;a.before(p)}};
{const v=derrota;derrota=function(b){const t=S?vetFin(b,0).replace(/<\/?p>/g,''):'';v(b);if(!S||S.muerto||b?.solo)return;pieP(t);const L=Object.keys(CZ).filter(k=>!(S.czz??=[]).includes(k));if(L.length&&S.czz.length<3&&rnd()<.4){const k=pick(L);S.czz.push(k);pieP(`Te queda un recuerdo para siempre. <b>${CZ[k][0]}</b>: ${CZ[k][1][0].toLowerCase()+CZ[k][1].slice(1)}.`);save()}}}
function croObj12(b){const o=b?.obj;if(!o)return'';const n=o.u?.n||o.n||'el jefe';let t='';if(o.k=='aguanta')t=`Se aguantó el vado ${Math.ceil(o.s||0)} s: llegó el socorro`;else if(o.k=='cabeza')t=`Cayó ${n}: los suyos se rindieron`;else if(o.k=='abre')t=`Salieron ${o.y||0} de ${o.m||0} al otro lado`;else if(o.k=='guarda')t=`${n} llegó con vida`;return t?`<p class="objCro12" style="color:var(--sun);font-weight:700">Crónica del objetivo: ${t}.</p>`:''}
{const v=victoria;victoria=function(fp,foe,b,ex={}){return v(fp,foe,b,ex)+vetFin(b,1)+croObj12(b)+croJef12(b)}}

/* ---------- caravanas propias ---------- */
const carR=i=>{const s=S.tw[i],L=[];for(const k of MK)TW.forEach((t,j)=>{if(j==i||t.k!='c'||hostile(S.tw[j].o))return;const d=hyp(t.x-TW[i].x,t.y-TW[i].y),c=pBuy(k,s)*20,v=Math.round(price(k,S.tw[j])*.92*20);L.push({k,b:j,c,v,d:Math.max(2,Math.ceil(d/300)+1)})});return L.sort((x,y)=>(y.v-y.c)/y.d-(x.v-x.c)/x.d).slice(0,5)};
function pCar(i){return}
function carDia(){for(const c of[...(S.car||[])]){const en=hostile(S.tw[c.b].o);if(rnd()<(c.g?.022:.075)*(S.wx.k=='claro'?1:1.3)){S.car=S.car.filter(z=>z!=c);const a=TW[c.a],b=TW[c.b],f=R(.3,.7),x=cl(a.x+(b.x-a.x)*f,40,MW-40),y=cl(a.y+(b.y-a.y)*f,40,MH-40);P0({k:'bandido',f:'salteador',n:'Ladrones de tu caravana',x,y,hx:x,hy:y,lo:Math.round(c.c*.9),a:deTropas(cl(ppow()*R(.4,.7),6,60),{bandido:.6,hondero:.2,cuatrero:.2})});log(`Han asaltado tu caravana de ${M[c.k][0].toLowerCase()} cerca de ${lugarDe(x,y).n}. Si los alcanzas, recuperas la carga`);continue}
 if(c.d>S.day)continue;S.car=S.car.filter(z=>z!=c);if(en){log(`Tu caravana encuentra cerradas las puertas de ${TW[c.b].n}. Los arrieros malvenden la carga`);S.coin+=Math.round(c.c*.5);continue}const v=Math.round(price(c.k,S.tw[c.b])*.92*20);S.coin+=v;S.cue.push(['Caravana',v-c.c]);S.tw[c.b].p[c.k]=Math.max(.35,S.tw[c.b].p[c.k]*.8);log(`Tu caravana llega a ${TW[c.b].n}: ${pl(v,'dobla','doblas')}, ${v>=c.c?'ganas':'pierdes'} ${Math.abs(v-c.c)}`);snd('moneda')}}
{const v=daily;daily=function(){v();carDia();vetsAl()}}
{const v=finCombate;finCombate=function(p,z){const f=v(p,z);return(w,b,fl)=>{if(w&&p.lo){S.coin+=p.lo;log(`Recuperas la carga robada: ${pl(p.lo,'dobla','doblas')}`)}f(w,b,fl)}}}

/* ---------- crónicas: diez batallas célebres ---------- */
const CRO=[
 {n:'La siembra de Los Juncos',a:1187,t:'Doce campesinos, un capitán prestado y la primera banda que bajó de las mesetas. Nadie apostaba por los campesinos.',m:{campesino:8,leva:4,arquero:3},f:'salteador',e:{bandido:13,hondero:4,cabecilla:1},o:null,k:'oasis',h:8,eq:['sable','arcocaza','rodela','capacete','camisa',null],p:75},
 {n:'El vado de Agua Clara',a:1194,t:'La reina cruzaba con los cofres y el río iba crecido. Le pidieron un minuto a la retaguardia.',m:{infante:9,guardia:7,arquero:7},f:'ocre',e:{infante:13,arquero:6,guardia:4,jinete:3},o:{k:'aguanta',s:42},k:'oasis',h:18.6,eq:['sable','arcocaza','adarga','capacete','malla',null],p:110},
 {n:'Los cien de Hierroalto',a:1201,t:'La primera vez que los del hielo bajaron tierra adentro. Vinieron a pie y se quedaron a pie.',m:{guardia:10,piquero:8,arquero:9},f:'jarl',e:{bondi:18,huscarle:9,berserker:4},o:null,k:'roca',h:7,eq:['lanza','arcocurvo','adarga','nasal','malla','palafren'],p:110},
 {n:'La cabeza de Tello Vargas',a:1208,t:'Mil doblas por él y ninguna por los demás. Los demás eran cuarenta.',m:{jinete:8,batidor:5,infante:8},f:'salteador',e:{bandido:22,degollador:6,hondero:8,cuatrero:5,veterano:1},o:{k:'cabeza',n:'Tello Vargas'},k:'duna',h:12,eq:['lanza','arcocurvo','rodela','nasal','malla','corcel'],p:70},
 {n:'El círculo de Kara Sal',a:1215,t:'Al amanecer había jinetes en los tres horizontes. Alguien preguntó por el cuarto.',m:{guardia:9,ballestero:7,infante:9},f:'kanato',e:{estepario:11,infante:9,arquero:7,flechero:4},o:{k:'abre'},k:'salar',h:6.4,eq:['sable','arcocurvo','adarga','celada','malla','palafren'],p:80},
 {n:'Picas en el Salar',a:1221,t:'Treinta caballos con armadura contra gente que no podía pagar ni las herraduras. Llovieron caballos.',m:{piquero:18,arquero:10,leva:6},f:'garza',e:{coraza:9,jinete:15,infante:6},o:null,k:'salar',h:11,eq:['pica','arcocurvo','adarga','celada','malla',null],p:90},
 {n:'Los papeles de Doña Violante',a:1229,t:'Lo que decían aquellos papeles arruinó a dos casas. Por eso mandaron a tanta gente a por ellos.',m:{guardia:11,tirador:8,piquero:7},f:'balanza',e:{sayon:11,virote:8,batidor:6,verdugo:2},o:{k:'guarda',n:'Doña Violante'},k:'duna',h:19,eq:['sable','arcocurvo','paves','celada','malla',null],p:110},
 {n:'La noche de las tinajas',a:1236,t:'Olía a pan quemado. No era pan.',m:{hombrearmas:8,infante:10,arquero:10},f:'salteador',e:{tinajero:7,quebrantahuesos:6,penitente:12,bandido:14},o:null,k:'roca',h:22,eq:['espadon','arcocurvo','adarga','celada','laminas',null],p:120},
 {n:'Puerto Runa no se rinde',a:1241,t:'Tres huestes delante de una sola muralla. Dentro, los del pan, los del pescado y los de la guardia.',m:{guardia:12,ballestero:10,leva:12,hombrearmas:4},f:'espino',e:{infante:24,arquero:12,guardia:14,mandoblero:6},o:null,tp:'defensa',k:'oasis',h:9,eq:['espadon','arcocurvo','paves','celada','laminas',null],p:200},
 {n:'El día de la sal',a:1247,t:'Lo cuentan distinto en cada taberna. En todas acaba igual: uno solo quedaba en pie y no quiso decir su nombre.',m:{hombrearmas:10,arquerolargo:12,piquero:12,coraza:7},f:'ocre',e:{infante:20,guardia:16,arquero:14,mandoblero:7,coraza:8,alferez:2},o:null,k:'salar',h:15,eq:['espadon','arcocurvo','paves','celada','laminas','palafren'],p:170}];
let CRS={};try{CRS=JSON.parse(localStorage.getItem('lys-cronicas')||'{}')}catch{}
const crE=()=>CRO.reduce((a,_,i)=>a+(CRS[i]||0),0),est3=n=>'★'.repeat(n)+'☆'.repeat(3-n);
function pCron(){show('Crónicas',`Diez batallas célebres. ${crE()} de ${CRO.length*3} estrellas`,`<p>Una estrella por ganar, otra por salvar a más de la mitad de los tuyos y otra por hacerlo a tiempo y seguir en pie. Se juegan con la dificultad de Ajustes.</p>`+CRO.map((c,i)=>{const ab=!i||CRS[i-1]>0;return li(`${c.n}, ${c.a}`,ab?`${c.t} ${est3(CRS[i]||0)}`:'Gana la anterior para leer esta página',bt('crG',CRS[i]?'Repetir':'Pelear',i,!ab,'go'))}).join('')+`<div class="acts">${bt('cerrar','Volver')}</div>`,true)}
function vaCron(i){const c=CRO[i];closeP();ranura=0;newState({name:form.name||'Capitán',org:'soldado',piel:form.piel,pelo:form.pelo,mujer:form.mujer,barba:form.barba?form.pelo:0});const eq=c.eq;S.eq={arma:eq[0],arco:eq[1],escudo:eq[2],casco:eq[3],cuerpo:eq[4],montura:eq[5]};S.lvl=3+i;S.sk.fuerza=1+(i/4|0);S.sk.vigor=1+(i/3|0);S.sk.tiro=1;S.sk.monta=2;S.hp=maxHp();S.co={};startBattle({quick:1,tipo:c.tp||'campo',mine:[{a:A_(c.m),f:'jugador',me:1}],foe:[{a:A_(c.e),f:c.f}],obj:c.o?Object.assign({},c.o):null,heroes:[],kind:c.k,hora:c.h,clima:'claro',brecha:'ariete',end(w,b,fl){const me=b.u.find(q=>q.pl),ba=Object.values(b.cas).reduce((x,y)=>x+y,0),n=size(A_(c.m)),q=w?1+(ba<n*.5?1:0)+(b.t<=c.p&&!me?.dead?1:0):0;S=null;inicio();if(q>(CRS[i]||0)){CRS[i]=q;try{localStorage.setItem('lys-cronicas',JSON.stringify(CRS))}catch{}}
 show(w?est3(q):fl?'Retirada':'Derrota',c.n,`<div class="res"><div><b>${b.kills}</b>derribados por ti</div><div><b>${ba} de ${n}</b>bajas propias</div><div><b>${Math.round(b.t)} s</b>para tres estrellas, ${c.p}</div></div><p>${w?'Así quedó escrito.':'No fue así como lo contaron. Aún puedes corregirlo.'}</p>${w?croObj12(b):''}<div class="acts">${w&&CRO[i+1]?bt('crG','Siguiente página',i+1,0,'go'):''}${bt('crG','Repetir',i)}${bt('cron','Ver las crónicas')}</div>`)}})}
{const b=document.createElement('button');b.dataset.a='cron';b.textContent='Crónicas';document.querySelector('#menu [data-a=rapida]').before(b)}

/* ---------- acciones ---------- */
Object.assign(X,{toque(v){toque(v)},ardid(){pArdid()},ardeS(k){if(S.coin<ARD[k][1])return;S.coin-=ARD[k][1];S.ard={k,p:enc.p.id};snd('madera');encounter(enc.p)},
 rinde(){const p=enc.p,r=rinP(p);if(p.ri>S.day)return;if(rnd()<r){let n=0;const mx=8+S.sk.mando*3+Math.floor(size(S.army)*.6);let tt=Object.values(S.pri).reduce((a,x)=>a+x,0);for(const k in p.a)for(let i=0;i<p.a[k].n&&tt<mx;i++)if(!T[k].hero&&!T[k].jefe&&rnd()<.55){S.pri[k]=(S.pri[k]||0)+1;n++;tt++}const c=Math.round(pw(p.a)*4*ecoD())+(p.lo||0);S.coin+=c;S.fama+=2;honra(1);let ex='';if(p.k=='lord'){S.rel[p.f]=Math.max(-100,S.rel[p.f]-6);if(rnd()<.6){S.nob.push({n:p.n,f:p.f});ex=` ${p.n} entrega su espada.`}}S.pt=S.pt.filter(q=>q!=p);S.safe=3;save();show('Tiran las armas',p.n,`<p>Miran a los tuyos, se miran entre ellos y dejan las armas en un montón.${ex} ${n?`Te llevas ${pl(n,'prisionero','prisioneros')}`:'Los dejas marchar descalzos'} y ${pl(c,'dobla','doblas')}.</p><div class="acts">${bt('cerrar','Continuar','',0,'go')}</div>`,false)}else{p.ri=S.day+1;p.dm=(p.dm||0)-5;aviso('Se ríen. Ahora pelearán con más ganas');encounter(p)}},
 glV(i){pGl(+i)},glG(i){vaGl(+i)},carV(i){pCar(+i)},carG(v){const[a,k,b,c,d,g0]=v.split(','),t=+c+(+g0?70:0);if(S.coin<t||(S.car?.length||0)>=3)return;S.coin-=t;(S.car??=[]).push({a:+a,k,b:+b,c:+c,d:S.day+ +d,g:+g0});for(let i=0;i<8;i++)S.tw[+a].p[k]*=1.02;snd('moneda');log(`Sale tu caravana de ${M[k][0].toLowerCase()} hacia ${TW[+b].n}`);save();pTown()},
 vtS(i){S.sg=+i;snd('sube');pComp()},vtL(i){const w=vets().find(q=>q.id==i),c=40+w.ba*10;if(S.coin<c)return;S.coin-=c;quita(S.army,w.k);S.vt=S.vt.filter(q=>q!=w);if(S.sg==w.id)S.sg=0;honra(4);S.fama+=2;log(`${w.n} se queda con una huerta y tres gallinas. Cuenta que sirvió contigo`);save();pComp()},cron(){pCron()},crG(i){vaCron(+i)}});
/* ---------- la noche de los pozos: salvar a los vecinos ---------- */
let vec12 = [];
try{SFX.tintin12=v=>{for(const[f,w,d]of[[1568,0,.22],[2093,.07,.26],[2637,.14,.3]])tone(f,d,.05*v,'triangle',f*1.01,w,.03)}}catch(e){}
function son12(k,v){try{if(typeof snd==='function')snd(k,v)}catch(e){}}
function flashPozo12(x,y){
  const d=document.createElement('div');
  d.style.cssText=`position:fixed;left:${x}px;top:${y-34}px;transform:translate(-50%,-50%);pointer-events:none;z-index:50;color:#ffd76a;font:700 13px sans-serif;text-shadow:0 0 7px #000;white-space:nowrap`;
  d.textContent='+1';
  document.body.append(d);
  const r=document.createElement('div');
  r.style.cssText=`position:fixed;left:${x}px;top:${y}px;transform:translate(-50%,-50%);width:14px;height:14px;border:2px solid #ffd76a;border-radius:50%;box-shadow:0 0 10px #ffd76a;pointer-events:none;z-index:49`;
  document.body.append(r);
  setTimeout(()=>{try{d.remove()}catch(e){}try{r.remove()}catch(e){}},900);
}
(function(){
  const st=document.createElement('style');st.id='ult12css';
  st.textContent='#ns31.ult12{animation:ult12 1s steps(2,end) infinite}@keyframes ult12{0%,100%{opacity:1}50%{opacity:.4}}';
  document.head.appendChild(st);
})();
function vecinos12(ns) {
  if (ns.v12) return;
  ns.v12 = 1;
  ns.salvados = ns.salvados || 0;
  const px = ns.pozo.x, py = ns.pozo.y;
  for (let i = 0; i < 8; i++) {
    const z = ns.bar[i % Math.max(1, ns.bar.length)];
    const u = alta(['campesino', 'libre', 0], 0, z.x + R(-60, 60), cl(z.y + R(-80, 80), 40, B.h - 40), 1);
    if (!u) continue;
    Object.assign(u, { quieta: 1, g: 'inf', camp: 0, vec12: 1, hp: 130, max: 130, arm: 4, bar12: z.n || ('Barrio ' + ((i % Math.max(1, ns.bar.length)) + 1)), lastX12: u.x, lastY12: u.y, destX: px + ((i % 3) - 1) * 28, destY: py + ((i % 5) - 2) * 22 });
    vec12.push(u);
  }
  aviso('¡Ocho vecinos corren al pozo! No dejes que los alcancen');
}
function cruzVec12(x, y) {
  try {
    if (B.v3 && B.v3.g && typeof THREE !== 'undefined') {
      const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: 0x2b1d14 });
      const a = new THREE.Mesh(new THREE.BoxGeometry(.07, .62, .07), m); a.position.y = .31;
      const b = new THREE.Mesh(new THREE.BoxGeometry(.38, .07, .07), m); b.position.y = .44;
      g.add(a, b);
      g.position.set((x - B.w / 2) / 38, (B.T3 ? B.T3.alt(x, y) : 0) / 38 + .02, (y - B.h / 2) / 38);
      B.v3.g.add(g);
    } else if (B.gnd) {
      const c = B.gnd.getContext('2d');
      c.save(); c.strokeStyle = '#2b1d14'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(x, y - 8); c.lineTo(x, y + 3); c.moveTo(x - 5, y - 4); c.lineTo(x + 5, y - 4); c.stroke();
      c.restore();
    }
  } catch (e) {}
}
function tickVec12(dt) {
  const ns = B?.ns;
  if (!ns || B.over) return;
  if (ns.id === 'barrios' && !ns.v12) vecinos12(ns);
  if (!vec12.length) return;
  const w = B.wall, px = ns.pozo.x, py = ns.pozo.y;
  for (let i = vec12.length - 1; i >= 0; i--) {
    const u = vec12[i];
    if (!u || u.dead || !B.u.includes(u)) {
      if (u && !u.mu12) {
        u.mu12 = 1;
        ns.caidos12 = (ns.caidos12 || 0) + 1;
        cruzVec12(u.lastX12 ?? u.x, u.lastY12 ?? u.y);
        aviso(`Cae un vecino del barrio de ${u.bar12 || 'su barrio'}. No llegará al pozo`);
      }
      vec12.splice(i, 1); continue;
    }
    u.lastX12 = u.x; u.lastY12 = u.y;
    if (hyp(px - u.x, py - u.y) < 58) {
      ns.salvados = (ns.salvados || 0) + 1;
      B.mor[0] = Math.min(100, B.mor[0] + 4);
      if (ns.salvados == 7 && !ns.ult12) { ns.ult12 = 1; aviso('¡Queda un solo vecino por salvar al pozo!'); son12('cuerno', .3); }
      let sx = innerWidth / 2, sy = 90;
      try { if (typeof proy === 'function' && typeof pX === 'function') { const q = proy(pX(px), pY(px, py, 1.1), pZ(py)); if (q) { sx = q[0]; sy = q[1]; } } } catch (e) {}
      try { flashPozo12(sx, sy); } catch (e) {}
      son12('tintin12', .6);
      if (ns.salvados >= 8) son12('clamor', .8);
      aviso(`Vecino a salvo en el pozo (${ns.salvados}/8). Sube la moral`);
      B.u = B.u.filter(q => q !== u);
      vec12.splice(i, 1);
      continue;
    }
    let tx = u.destX, ty = u.destY;
    if (w && u.x > w.x + 34) {
      const gaps = w.gaps || [];
      let g = null, best = 1e9;
      for (const q of gaps) {
        const gy = (q[0] + q[1]) / 2, dist = Math.abs(gy - u.y) + (u.x - w.x) * .1;
        if (dist < best) { best = dist; g = q; }
      }
      if (g) { tx = w.x + 24; ty = (g[0] + g[1]) / 2; }
    }
    const dx = tx - u.x, dy = ty - u.y, d = hyp(dx, dy);
    if (d > 2) {
      const sp = (u.spd || 95) * 1.05;
      u.a = Math.atan2(dy, dx);
      u.x += dx / d * sp * dt;
      u.y = cl(u.y + dy / d * sp * dt, 34, B.h - 34);
    }
  }
}
{const v = blancoE; blancoE = function (u) {
  const r = v(u);
  if (!u.side || !B?.ns || B.ns.id !== 'barrios' || !vec12.length) return r;
  let b = null, bd = 320;
  for (const q of vec12) {
    if (!q || q.dead) continue;
    const d = hyp(q.x - u.x, q.y - u.y);
    if (d < bd) { bd = d; b = q; }
  }
  return b || r;
}}
/* guía dorada del objetivo: una marca sobre el jefe, la viajera o la salida */
function guia12(){
  if(!B||B.over||!B.obj||!B.T3||typeof proy!=='function'||typeof cx==='undefined'||!cx||!W||!HV)return;
  const o=B.obj;let wx,wy,h,txt;
  if(o.k==='cabeza'||o.k==='guarda'){const u=o.u;if(!u||u.dead)return;wx=u.x;wy=u.y;h=u.m?2.85:2.2;txt=o.k==='cabeza'?(u.n||'El jefe'):('Proteged a '+(u.n||'la viajera'))}
  else if(o.k==='abre'){wx=B.w*(B.v3?.72:.8)+40;wy=B.h/2;h=3.2;txt='SALIDA · faltan '+Math.max(0,(o.m||0)-(o.y||0))}
  else return;
  const p=proy(pX(wx),pY(wx,wy,h),pZ(wy));if(!p||p[0]<-40||p[0]>W+40||p[1]<-40||p[1]>HV+40)return;
  const c=cx,n=performance.now(),dx=p[0],dy=p[1]+Math.sin(n*.005)*3;
  c.save();c.fillStyle='rgba(34,14,24,.84)';c.strokeStyle='#ffd76a';c.lineWidth=2.4;
  c.beginPath();c.moveTo(dx,dy-14);c.lineTo(dx+9,dy-4);c.lineTo(dx,dy+7);c.lineTo(dx-9,dy-4);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffd76a';c.beginPath();c.arc(dx,dy-4,2.2,0,Math.PI*2);c.fill();
  if(typeof rotulo==='function')rotulo(c,txt,dx,dy-22,13,'#ffe2a0','rgba(34,14,24,.88)');
  c.restore();
}
/* corona de destellos dorados cuando se cumple el objetivo */
function coronaObj12(){
  try{
    if(!document.getElementById('corObj12css')){
      const s=document.createElement('style');s.id='corObj12css';
      s.textContent='#corObj12{position:fixed;left:50%;top:12%;pointer-events:none;z-index:61;width:0;height:0}#corObj12 i{position:absolute;left:0;top:0;width:9px;height:9px;margin:-4px 0 0 -4px;border-radius:50%;background:radial-gradient(circle,#fff6cc,#ffd76a 55%,rgba(255,190,60,0) 72%);box-shadow:0 0 8px #ffd76a;animation:corObj12 .95s ease-out forwards}@keyframes corObj12{0%{transform:translate(0,0) scale(.4);opacity:1}100%{transform:translate(var(--cx12),var(--cy12)) scale(.1);opacity:0}}';
      document.head.append(s);
    }
    const q=document.getElementById('objMini');
    let x=innerWidth/2,y=Math.min(150,innerHeight*.16);
    if(q){const r=q.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2;}
    const b=document.createElement('div');b.id='corObj12';
    b.style.left=x+'px';b.style.top=y+'px';
    for(let i=0;i<18;i++){
      const d=document.createElement('i'),a=i*Math.PI*2/18+R(-.2,.2),rad=R(60,120);
      d.style.setProperty('--cx12',(Math.cos(a)*rad).toFixed(1)+'px');
      d.style.setProperty('--cy12',(Math.sin(a)*rad*.75).toFixed(1)+'px');
      d.style.animationDelay=(i%3)*.04+'s';
      b.append(d);
    }
    document.body.append(b);
    setTimeout(()=>b.remove(),1200);
  }catch(e){}
}
/* marca dorada flotante sobre el brocal: cuántos vecinos faltan y '¡a salvo!' */
function marcaPozo12(){
  try{
    const ns=B?.ns;
    if(!ns || ns.salvados==null) return;
    if(!B.T3 || typeof proy!=='function' || typeof pX!=='function' || typeof pZ!=='function' || !cx || !W || !HV) return;
    const px=ns.pozo.x, py=ns.pozo.y, f=Math.max(0,8-(ns.salvados||0));
    let txt,col='#ffd76a';
    if(f<=0) txt='¡a salvo!';
    else if(ns.pozo.perdido){ txt='Pozo perdido'; col='#ff9a6a'; }
    else txt='Faltan '+f+(f==1?' vecino':' vecinos');
    const p=proy(pX(px),pY(px,py,3.4),pZ(py));
    if(!p||p[0]<-60||p[0]>W+60||p[1]<-60||p[1]>HV+60) return;
    const n=performance.now(),s=Math.sin(n*.0075),dx=p[0],dy=p[1]+Math.sin(n*.0042)*6;
    const a=.45+.55*(.5+.5*Math.sin(n*.011));
    const p2=proy(pX(px),pY(px,py,1.75),pZ(py));
    cx.save();
    cx.globalAlpha=a;
    if(p2){
      cx.strokeStyle='rgba(255,215,106,.55)';cx.lineWidth=1.4;
      cx.beginPath();cx.moveTo(dx,dy+10);cx.lineTo(p2[0],p2[1]-10);cx.stroke();
    }
    cx.strokeStyle='#ffd76a';cx.lineWidth=1.6;
    cx.beginPath();cx.arc(dx,dy,9+3*Math.sin(n*.013),0,TAU);cx.stroke();
    cx.fillStyle='rgba(34,14,24,.88)';cx.strokeStyle=col;cx.lineWidth=2;
    cx.shadowColor=col;cx.shadowBlur=8;
    cx.beginPath();cx.moveTo(dx,dy-15);cx.lineTo(dx+9,dy-6);cx.lineTo(dx,dy+5);cx.lineTo(dx-9,dy-6);cx.closePath();cx.fill();cx.stroke();
    cx.shadowBlur=0;
    cx.fillStyle=col;cx.beginPath();cx.arc(dx,dy-5,2.4,0,TAU);cx.fill();
    const sv=Math.min(8,ns.salvados||0);
    for(let i=0;i<8;i++){
      const xx=dx+(i-3.5)*8.5, yy=dy+15, onc=i<sv, lat=sv>=8?(.45+.55*Math.abs(Math.sin(n*.009))):1;
      cx.beginPath();cx.arc(xx,yy,onc?3:2.4,0,TAU);
      if(onc){cx.globalAlpha=a*lat;cx.fillStyle='#ffd76a';cx.shadowColor='#fff2b0';cx.shadowBlur=sv>=8?10:5;cx.fill();cx.shadowBlur=0;cx.globalAlpha=a}
      else{cx.fillStyle='rgba(34,14,24,.85)';cx.fill();cx.strokeStyle='rgba(255,215,106,.55)';cx.lineWidth=1;cx.stroke()}
    }
    if(typeof rotulo==='function')rotulo(cx,txt,dx,dy-30,13,'#ffe2a0','rgba(34,14,24,.88)');
    cx.restore();
  }catch(e){}
}
function vecMark12_2d(){
  if(!B||B.v3||!B.ns||B.over) return;
  const alive=vec12.filter(u=>u&&!u.dead);
  if(!alive.length) return;
  const t=performance.now();
  for(const u of alive){
    const hz=u.m?118:80, x=u.x, y=u.y-hz-10;
    const pul=.5+.5*Math.sin(t*.008+(u.id||0));
    cx.save();
    cx.fillStyle=`rgba(255,215,106,${.7+.3*pul})`;
    cx.strokeStyle='#fff6d0';
    cx.lineWidth=1.8;
    cx.shadowColor='#ffd76a';
    cx.shadowBlur=8;
    cx.beginPath();
    cx.moveTo(x,y-7); cx.lineTo(x+6,y); cx.lineTo(x,y+7); cx.lineTo(x-6,y);
    cx.closePath();
    cx.fill(); cx.stroke();
    cx.shadowBlur=0;
    cx.restore();
  }
}
function vecMark12_3d(){
  if(!B||!B.v3||!B.ns||B.over) return;
  const alive=vec12.filter(u=>u&&!u.dead);
  if(!alive.length) return;
  const c=cx;
  c.save();
  c.setTransform(dpr,0,0,dpr,0,0);
  const t=performance.now();
  for(const u of alive){
    const X=pX(u.x), Z=pZ(u.y);
    const Y=(u.r3&&u.r3.y!=null?u.r3.y:pY(u.x,u.y,u.mz||0))+(u.m?2.75:2.02);
    const p=proy(X,Y,Z);
    if(!p||p[0]<-40||p[0]>W+40||p[1]<-40||p[1]>HV+40) continue;
    const pul=.5+.5*Math.sin(t*.008+(u.id||0));
    const r=5;
    c.save();
    c.fillStyle=`rgba(255,215,106,${.75+.25*pul})`;
    c.strokeStyle='#fff6d0';
    c.lineWidth=1.6;
    c.shadowColor='#ffd76a';
    c.shadowBlur=6;
    c.beginPath();
    c.moveTo(p[0],p[1]-r-4); c.lineTo(p[0]+r,p[1]-4); c.lineTo(p[0],p[1]+r-4); c.lineTo(p[0]-r,p[1]-4);
    c.closePath();
    c.fill(); c.stroke();
    c.shadowBlur=0;
    c.restore();
  }
  c.restore();
}
addEventListener('load', () => {
  try{const vh3=hud3;if(typeof vh3==='function')hud3=function(dt){vh3(dt);try{guia12()}catch(e){}try{marcaPozo12()}catch(e){}try{vecMark12_3d()}catch(e){}}}catch(e){}
  try{const vdb=drawBattle;if(typeof vdb==='function')drawBattle=function(dt){vdb(dt);try{vecMark12_2d()}catch(e){}}}catch(e){}
  try{const vc=objCerca;objCerca=function(o){const antes=o&&o._cumA;vc(o);if(o&&o._cumA&&!antes)coronaObj12()}}catch(e){}
  alActo((id, ns) => { if (id === 'barrios') vecinos12(ns); });
  const vb = battleTick;
  battleTick = function (dt) { vb(dt); try { tickVec12(dt); } catch (e) {} };
  const vp = pinta31;
  pinta31 = function () {
    vp();
    const e = document.getElementById('ns31');
    if (e && B?.ns && B.ns.salvados != null) {
      e.textContent = '';
      e.classList.remove('ult12');
      const s = document.createElement('span');
      let txt = `vecinos ${B.ns.salvados}/8`;
      if (B.ns.salvados >= 8 && !B.ns.pozo.perdido) { s.style.color = '#ffd76a'; txt = '¡Pozo a salvo! ' + txt; }
      else if (B.ns.salvados == 7) { e.classList.add('ult12'); s.style.color = '#ffd76a'; txt = '¡Último vecino! ' + txt; }
      s.textContent = txt;
      e.appendChild(s);
    }
  };
  const vs = startBattle;
  startBattle = function (o) {
    if (o && o.end && !o.quick) {
      const e = o.end;
      o = Object.assign({}, o);
      o.end = function (w, b, fl) {
        const r = e(w, b, fl);
        setTimeout(() => {
          const box = document.querySelector('#pn .res');
          if (box && b?.ns) {
            const d = document.createElement('div');
            d.style.cssText = 'color:var(--sun,#ffd76a);font-weight:700;grid-column:1/-1';
            d.innerHTML = `Llegaron <b>${b.ns.salvados || 0}</b> vecinos al pozo; <b>${b.ns.caidos12 || 0}</b> cayeron por el camino.`;
            box.append(d);
          }
        }, 340);
        return r;
      };
    }
    return vs(o);
  };
});
