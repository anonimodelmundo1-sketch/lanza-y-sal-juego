/* Lanza y Sal: la noche de los pozos. Una batalla larga por actos: oleadas, tres barrios y un pozo que guardar.
   BASE COMÚN. Los 30 agentes enganchan aquí sus piezas; las reglas están en AGENTS.md, apartado «El gran salto».
   B.ns = {acto, id, t, bar:[{n,x,y,v,perdido}], pozo:{x,y,v,perdido}, cap, lista}   v va de 100 a 0 */
const ACTOS=[
 {id:'antorchas',n:'Antorchas en la loma',s:'Vienen por el pozo. Aguantad las brechas',f:.3},
 {id:'muro',n:'El muro viejo',s:'Su trabuquete ya tiene la medida',f:.28},
 {id:'barrios',n:'Fuego en los barrios',s:'Entran por las tres calles a la vez',f:.42},
 {id:'capitan',n:'El capitán de la Balanza',s:'Si cae él, los demás se van',f:0},
 {id:'amanece',n:'Amanece en El Cruce',s:'El último empujón',f:0}];
const BARRIOS=['Barrio del Horno','Barrio de los Arrieros','Barrio de las Huertas'];
/* funciones que se llaman al empezar cada acto: alActo((id,ns)=>{...}) */
const ENACTO=[],alActo=f=>{ENACTO.push(f)};
/* rótulo grande en el centro. Van en cola: nunca se pisan */
const colaCart=[];let cartelT=0;
function cartel(t,s=''){if(!B||B.sim)return aviso(s?t+'. '+s:t);colaCart.push([t,s])}
function tickCartel(dt){const d=$('cartel');if((cartelT-=dt)>0)return;if(!colaCart.length){d.hidden=true;return}const[t,s]=colaCart.shift();d.firstChild.textContent=t;d.lastChild.textContent=s;d.hidden=true;void d.offsetWidth;d.hidden=false;cartelT=3.4}
{const v=startBattle;startBattle=function(o){
 /* en la campaña, la defensa de El Cruce del capítulo 7 es esta batalla */
 if(!o.noche&&o.tipo=='defensa'&&!o.quick&&S?.hist?.c==6&&o.hora==22.5&&o.foe[0].f=='balanza')o.noche=1;
 if(!o.noche)return v(o);
 const a=Object.assign({},o.foe[0].a),J=[];for(const k in a)if(T[k].jefe){J.push(k);delete a[k]}
 const n=o.foe.slice(1).reduce((q,z)=>q+size(z.a),size(a));o=Object.assign({},o,{foe:[Object.assign({},o.foe[0],{a}),...o.foe.slice(1)],cupo:Math.max(4,Math.round(n*ACTOS[0].f)),nsN:n,nsJ:J[0]||'cabecilla'});
 colaCart.length=0;cartelT=0;const r=v(o);if(B)B.rs[1].push([o.nsJ,o.foe[0].f,0]);return r}}
/* las muertes no llaman a nadie: las oleadas entran con cada acto */
{const v=refuerzo;refuerzo=function(s){if(s&&B.o.noche)return;return v(s)}}
function iniNs(){const w=B.wall;B.ns={acto:-1,id:'',t:0,lista:0,cap:null,bar:BARRIOS.map((n,i)=>({n,x:w.x-(B.v3?330:260),y:(w.gaps[i][0]+w.gaps[i][1])/2,v:100,perdido:0})),pozo:{x:B.v3?260:330,y:B.h/2,v:100,perdido:0},ult:0};pasaActo()}
function oleadaNs(n){const s=B.o.foe[0].f,g=B.wall.gaps,L=[];for(let i=0;i<n&&B.rs[1].length;i++){const q=B.rs[1].shift(),c=g[i%3],u=alta(q,1,B.w-(B.v3?620:120)+(i/12|0)*46,(c[0]+c[1])/2+((i/3|0)%4-1.5)*44,1);L.push(u)}return L}
function pasaActo(){const N=B.ns,A=ACTOS[++N.acto];if(!A)return;N.id=A.id;N.t=0;
 if(A.id=='muro'||A.id=='barrios'){oleadaNs(A.id=='barrios'?B.rs[1].length-1:Math.round(B.o.nsN*A.f));B.mor[1]=Math.max(B.mor[1],64)}
 if(A.id=='capitan'){[N.cap]=oleadaNs(1);if(N.cap)N.cap.n=N.cap.n||'Capitán de la Balanza';B.mor[1]=Math.max(B.mor[1],70)}
 N.ult=B.u.filter(u=>u.side&&!u.dead&&!u.rout).length;for(const k in B.grp[1])B.grp[1][k].o='cargar';
 cartel(A.n,A.s);snd('cuerno',.8);for(const f of ENACTO)f(A.id,N)}
/* un sitio pierde fuerza si hay más enemigos que defensores a su lado */
function acosoNs(q,r,k,dt){if(q.perdido)return;let e=0,a=0;for(const u of B.u)if(!u.dead&&!u.rout&&hyp(u.x-q.x,u.y-q.y)<r)u.side?e++:a+=u.pl?3:1;if(e>a)q.v=Math.max(0,q.v-Math.min(9,e-a)*k*dt);q.at=e>a?1:0;if(q.v<=0){q.perdido=1;return 1}}
function tickNs(dt){const N=B.ns,vivos=B.u.filter(u=>u.side&&!u.dead&&!u.rout).length;N.t+=dt;
 for(const q of N.bar)if(acosoNs(q,430,2.2,dt)){cartel(`${q.n}, perdido`,'La gente huye hacia el pozo');snd('derrumbe',.7);B.mor[0]-=9}
 if(acosoNs(N.pozo,250,2.2,dt)){cartel('Han envenenado el pozo','Que no se lleven también a los vecinos');snd('cae');B.mor[0]-=16}
 if(N.id=='capitan'){if(!N.cap||N.cap.dead||N.t>150)pasaActo()}
 else if(N.id=='amanece'){if(N.t>4&&N.cap?.dead){acabaB(true)}}
 else if(N.t>8&&(vivos<=Math.max(2,N.ult*.28)||N.t>85))pasaActo()}
{const v=battleTick;battleTick=function(dt){const b=B;if(b?.o.noche&&!b.ns&&b.wall)iniNs();v(dt);if(!B||B!=b||!b.ns||b.over)return;tickNs(dt)}}
/* línea de estado bajo la moral */
{const v=hudBatalla;hudBatalla=function(){v();const N=B?.ns,l=$('nsL');l.hidden=!N;if(N)l.textContent=[ACTOS[Math.min(N.acto,4)].n,...[...N.bar,Object.assign({n:'Pozo'},N.pozo)].map(q=>q.n.replace(/^Barrio (del|de los|de las) /,'')+' '+(q.perdido?'perdido':Math.ceil(q.v)+(q.at?' ¡atacado!':'')))].join(' · ')}}
{const v=drawBattle;drawBattle=function(dt){v(dt);if(B&&(colaCart.length||!$('cartel').hidden))tickCartel(dt)}}
/* el pozo y los braseros, en 3D */
{const v=monta3;monta3=function(o){if(o.noche&&B.wall){const x=B.wall.x;for(const y of[-1,1])B.dec.push([330,B.h/2+y*150,'hoguera',0,1.5]);for(const q of B.wall.gaps)B.dec.push([x-420,(q[0]+q[1])/2+120,'hoguera',0,1.5])}v(o);if(!o.noche||!V3.bat)return;
 const O=new Geo(1),X=pX(260),Z=pZ(B.h/2),y=V3.bat.T.ay(X,Z);for(let i=0;i<14;i++){const a=i*TAU/14;OBR.caja(O,lugarT(X+Math.cos(a)*1.15,y,Z+Math.sin(a)*1.15,-a),0,-.4,0,.34,1.3,.56,MU.sillar,[.95,.93,.9],.8)}
 for(const s of[-1,1])OBR.caja(O,lugarT(X,y,Z+s*1.25,0),0,0,0,.18,2.9,.18,MU.tabla,[.6,.5,.42],.8);OBR.caja(O,lugarT(X,y,Z,0),0,2.75,0,.22,.2,2.9,MU.tabla,[.6,.5,.42],.8);OBR.caja(O,lugarT(X,y,Z,0),0,1.75,0,.36,.42,.36,MU.tabla,[.5,.4,.32],.8);V3.bat.g.add(mallaObra(O))}}
/* lo que pasó esa noche queda en la partida: S.hist.noche={b:barrios en pie, p:1 si el pozo sigue limpio} */
{const v=endBattle;endBattle=function(w,fl){const N=B.ns;$('cartel').hidden=$('nsL').hidden=true;colaCart.length=0;if(N&&!B.o.quick)S.hist.noche={b:N.bar.filter(q=>!q.perdido).length,p:N.pozo.perdido?0:1};return v(w,fl)}}
/* jugarla suelta desde el menú */
X.noche=function(){closeP();ranura=0;newState({name:form.name||'Capitán',org:'jinete',piel:form.piel,pelo:form.pelo,mujer:form.mujer,barba:form.barba?form.pelo:0});S.eq={arma:'espadon',arco:'arcocurvo',escudo:'paves',casco:'celada',cuerpo:'malla',montura:null};S.lvl=6;S.sk.fuerza=2;S.sk.vigor=3;S.sk.tiro=2;S.hp=maxHp();S.co={tomasa:{d:1,ko:0},jacinto:{d:1,ko:0}};const z=DIF[OPT.dif].tam;
 startBattle({quick:1,sinD:1,noche:1,tipo:'defensa',mine:[{a:A_({infante:9,guardia:5,piquero:4,arquero:8,leva:8}),f:'jugador',me:1}],foe:[{a:A_({sayon:14*z,virote:8*z,bandido:16*z,batidor:4*z,quebrantahuesos:2,tinajero:2,cabecilla:1}),f:'balanza'}],heroes:['tomasa','jacinto'],kind:'oasis',hora:22.5,clima:'claro',brecha:'trabuquete',moral:6,end(w,b,fl){const N=b.ns,en=N?N.bar.filter(q=>!q.perdido).length:3;S=null;inicio();show(w?'El Cruce ha resistido':fl?'Retirada':'El Cruce ha caído','La noche de los pozos',`<div class="res"><div><b>${en} de 3</b>barrios en pie</div><div><b>${N?.pozo.perdido?'Amargo':'Limpio'}</b>el pozo</div><div><b>${b.kills}</b>derribados por ti</div><div><b>${Object.values(b.cas).reduce((q,x)=>q+x,0)}</b>bajas propias</div></div><div class="acts">${bt('noche','Repetir','',0,'go')}${bt('cerrar','Volver al inicio')}</div>`)}})};
{const b=document.createElement('button');b.dataset.a='noche';b.textContent='La noche de los pozos';document.querySelector('#menu [data-a=rapida]').before(b);const c=document.createElement('div');c.id='cartel';c.hidden=true;c.innerHTML='<b></b><span></span>';$('bh').append(c);const l=document.createElement('small');l.id='nsL';l.hidden=true;$('fM').after(l)}
