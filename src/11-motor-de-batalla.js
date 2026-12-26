/* Lanza y Sal: motor de batalla */
const FM={linea:'Línea',muro:'Muro',cuna:'Cuña',disp:'Dispersa'},OR={cargar:'Cargar',seguir:'Seguirme',aguantar:'Aguantar',avanzar:'Avanzar',alli:'Id allí',replegar:'Replegar',fuego:'Alto el fuego'},GR={todos:'Todos',inf:'Infantería',arc:'Tiradores',cab:'Caballería'};
const grupoDe=t=>t.m?'cab':t.rng?'arc':'inf';
let B=null,P=null,uz=1;const K={},ptr={x:0,y:0,l:false,r:false};let joy={x:0,y:0};
const cam={x:1500,y:960};
/* en el campo están todos: el tope solo existe para ejércitos enormes o equipos muy lentos */
const CAPU=()=>OPT.todos!==false?500:B?.sim?120:B?.v3?Math.round((touch?Math.min(90,V3.q.capu):V3.q.capu)*(V3.lent>1?.6:1)):touch?60:100;
const FF=f=>FC[f]||(FC[f]=Object.assign({k:f},F[f])),FC={};
const VAR=[{piel:1},{piel:2,barba:'#2a1d18'},{piel:0,barba:'#8a5a34'},{piel:3}];
function aspecto(k,f,v){const t=T[k],C=FF(f);return figura(Object.assign({},t.k,{w:ALW[t.k.w]||t.k.w,c:C.c,d:C.d,l:C.l,F:C,m:t.m?1:0},t.hero?{}:VAR[v%(touch?2:4)],t.k.piel!=null?{piel:t.k.piel}:{}))}
function yo(m,hd){const e=S.eq,b=g(e.cuerpo)||{t:'tela'},h=g(e.casco),C=FF('jugador'),w=g(e.arma);return figura({t:b.t,h:h?h.h:-1,w:ALW[w.w]||w.w,s:w.big?null:g(e.escudo)?.f,piel:S.piel??1,pelo:S.pelo||'#2a1d18',mujer:S.mujer?1:0,barba:S.mujer||S.barba===0?undefined:S.barba||'#3b2417',c:C.c,d:C.d,l:C.l,F:C,capa:'#e8dccb',pl:'#a3263a',m:m?1:0,co:m?.co,b:m?.b,hd})}

/* o: tipo, mine:[{a,f,me}], foe:[{a,f}], heroes, kind, hora, clima, brecha, end */
/* escalas de velocidad, alcance y puntería: la vista clásica y la de tercera persona, que usa distancias reales */
const EC2={fv:1,fq:1,fp:1,fr:1,fe:1,fa:1,gv:620,fd:1,al:1},EC3={fv:1.5,fq:1.5,fp:1.15,fr:2.6,fe:.42,fa:2.2,gv:373,fd:2.2,al:1.25};
function startBattle(o){if(solo0&&!o.solo){solo0=0;return batallaSola(ponCias(o))}o=ponCias(o);if(o.avC?.length)setTimeout(()=>{if(B)o.avC.forEach(aviso)},600);const v3=o.solo||usar3D(),tp=o.tipo||'campo',ar=tp=='arena'||tp=='instruccion',[w,h]=ar?[1240,800]:v3?(tp=='guarida'?[4300,2400]:tp=='asalto'?[4180,4200]:tp=='defensa'?[4280,4200]:[6600,4200]):tp=='guarida'?[2100,1150]:[2900,1450];
 o.hora??=10;o.clima??='claro';luz(o.hora);const gnd=v3?{}:suelo(w,h,ar?'arena':o.kind,!ar&&tp!='asalto'&&tp!='defensa');
 B={o,tp,w,h,ar:[],u:[],fx:[],dec:[],sue:[],gnd:gnd.c,ag:gnd.ag,aw:gnd.w2,bg:v3?null:fondo(Math.round(w*.72),ar?'arena':o.kind,o.hora,tp=='asalto'?o.foe[0].f:tp=='defensa'?'libre':null),E:v3?EC3:EC2,mg:v3&&!ar?500:0,t:0,rs:[[],[]],cas:{},casAl:{},ko:[],down:{},rout:{},over:0,shake:0,stop:0,kills:0,sel:'todos',ral:0,wind:o.clima=='calima'?R(-60,60):R(-14,14),mor:[0,0],n:[0,0],id:0,wall:null,vis:o.clima=='calima'||SOL.n>.6?.72:1,grp:[{},{}],lz:[],sim:o.solo?1:0,v3:v3?{}:null,fla:[0,0],flt:[0,0],clv:[]};
 const tac=S.sk.tactica*5+(S.co?.lope?12:0)+(S.co?.martin?6:0)+Math.min(10,S.fama/25);B.mor=[70+tac+(o.moral||0),66+(o.moralE||0)-(tp=='asalto'?{trabuquete:14,ariete:5}[o.brecha]||0:0)];
 for(const s of[0,1])for(const g0 of['inf','arc','cab'])B.grp[s][g0]={o:s?'aguantar':tp=='defensa'?'aguantar':(tp=='campo'||tp=='caravana')&&o.mine.reduce((a,z)=>a+size(z.a),0)>8?(g0=='cab'?'seguir':'avanzar'):'cargar',f:'linea',x:0,y:h/2};
 if(tp=='asalto'||tp=='defensa'){const x=v3?(tp=='asalto'?3300:880):tp=='asalto'?1750:1180,br=o.brecha||'escalas',G0=(br=='escalas'?[[330,410],[690,780],[1050,1130]]:br=='ariete'?[[330,410],[620,840],[1050,1130]]:[[260,520],[640,820],[930,1190]]).map(q=>{if(!v3)return q;const c=h/2+((q[0]+q[1])/2-725)*1.9,m=(q[1]-q[0])/2;return[c-m,c+m]});B.wall={x,gaps:G0,br,def:tp=='asalto'?1:0,p:[]};let y=60;for(const q of[...G0,[h+40,0]]){B.wall.p.push([y,q[0]]);y=q[1]}}
 ponMaquinas();
 // decorado
 if(ar){for(let x=20;x<w;x+=62)B.dec.push([x,58,'valla']);for(let x=20;x<w;x+=62)B.dec.push([x,h+2,'valla'])}else if(v3){if(tp=='guarida'){for(let i=0;i<7;i++)B.dec.push([w-R(420,1500),h*(i%2?R(.14,.34):R(.64,.84)),'tienda',0,1.4]);for(let i=0;i<4;i++)B.dec.push([w-R(620,2100),h*R(.36,.64),'hoguera',0,1.5]);B.dec.push([w-60,h*.48,'guarida',0,3])}if(tp=='caravana')for(let i=0;i<4;i++)B.dec.push([w*.71+i*210,h/2+R(-160,160),'carro',0,1.5])}else{const C={oasis:['palma','palma','mata','juncos','roca'],salar:['roca','mata','juncos'],duna:['roca','mata','palma'],roca:['roca','mesa','mesa','mata'],patio:['mata']}[o.kind]||['roca'];for(let i=0;i<46;i++){const x=rnd()*w,y=rnd()<.4?R(24,110):R(90,h);if(B.wall&&Math.abs(x-B.wall.x)<120)continue;const k=pick(C);B.dec.push([x,y,k,RI(0,5),k=='mesa'?R(1.4,2.6):k=='palma'?R(1.05,1.5):R(.8,1.5)])}
  if(B.wall)for(let i=0;i<9;i++){const s=B.wall.def?1:-1;B.dec.push([B.wall.x+s*R(520,1000),pick([R(110,220),h-R(-10,40)]),'casa',i%5,R(1.3,1.8),o.foe[0].f])}
  if(tp=='guarida'){for(let i=0;i<5;i++)B.dec.push([w-R(260,700),R(150,h-60),'tienda',0,1.4]);for(let i=0;i<4;i++)B.dec.push([w-R(300,900),R(220,h-160),'hoguera',0,1.5]);B.dec.push([w-160,h*.45,'guarida',0,3])}
  if(tp=='caravana')for(let i=0;i<3;i++)B.dec.push([w*.62+i*170,h/2+R(-90,90),'carro',0,1.5])}
 for(const d of B.dec)if(d[2]=='hoguera')B.lz.push([d[0],d[1]-8,210]);
 // jugador
 const m=g(S.eq.montura),hor=!ar&&!B.wall&&tp!='guarida'&&m&&!o.pie?{hp:m.hp,max:m.hp,spd:m.spd*(1+S.sk.monta*.05),co:m.co,b:m.b}:null,es=g(S.eq.escudo),bw=g(S.eq.arco),sx=ar?260:v3?(tp=='defensa'?470:tp=='asalto'?1190:tp=='guarida'?660:1260):tp=='defensa'?700:430,smax=100+S.sk.aguante*12;
 P={pl:1,side:0,f:'jugador',x:sx,y:h/2,vx:0,vy:0,hp:ar?maxHp():Math.max(20,S.hp),max:maxHp(),arm:(g(S.eq.cuerpo)?.v||0)+(g(S.eq.casco)?.v||0),cas:g(S.eq.casco)?.v||0,spd:152*(1+(S.sk.atletismo||0)*.03),hor,a:0,st:'idle',t:0,cd:0,hold:0,ph:0,bow:false,arr:bw?.am||0,blk:0,stun:0,es:es?(k=>({hp:es.hp*k,max:es.hp*k,v:es.v}))(1+(S.sk.escudo||0)*.12):null,sta:smax,smax,n:'Tú'};if(!ar&&RH()&&S.les&&!o.quick)P.her={b:lesion().b*.8,p:lesion().p*.8,s:0};if(!v3){P.A=yo(hor);P.A0=yo(null)}B.u.push(P);
 // ejércitos
 const cola=l=>{const q=[];for(const z of l)for(const k in z.a)for(let i=0;i<z.a[k].n-(z.a[k].h||0);i++)q.push([k,z.f,z.me?1:0]);return q.sort((a,b)=>(T[b[0]].jefe?1:0)-(T[a[0]].jefe?1:0)||rnd()-.5)};B.rs=[cola(o.mine),cola(o.foe)];if(!ar||o.heroes)for(const k of o.heroes||[])B.rs[0].unshift(['h_'+k,'jugador',2]);B.tot=[B.rs[0].length+1,Math.max(1,B.rs[1].length)];
 for(const s of[0,1]){const L=B.rs[s].splice(0,s&&o.cupo||CAPU()),c={inf:0,arc:0,cab:0},nn={inf:0,arc:0,cab:0};for(const q of L)nn[grupoDe(T[q[0]])]++;for(const q of L){const G0=grupoDe(T[q[0]]),d=s?-1:1;let ax=ar?(s?w-300:200):v3?(tp=='guarida'?(s?w-1000:700):s?w-1300:1300):s?w-560:560;if(B.wall){if(B.wall.def==1)ax=s?B.wall.x+250:v3?1230:560;else ax=s?w-(v3?800:420):B.wall.x-230}const gx=G0=='inf'?ax+d*40:G0=='arc'?ax-d*(B.wall&&B.wall.def==s?-60:v3?130:70):ax-d*10;B.grp[s][G0].x=gx;const i=c[G0]++,[ox,oy]=G0=='cab'?[-(i>>2)*(v3?Math.min(110,4400/nn.cab):70),(i%2?1:-1)*((v3?520:330)+(i%4>>1)*(v3?90:70))]:puesto('linea',i,nn[G0]);const u=alta(q,s,gx+ox*d,h/2+oy);if(v3&&G0=='arc'&&B.wall?.def==s)subeMuro(u,i)}if(v3&&!ar&&!s)P.y=h/2+(P.hor?Math.min(14,Math.ceil(nn.inf/2)+1)*23+90:60)*(B.wall?0:1)}
 for(const s of[0,1])if(B.grp[s].cab)B.grp[s].cab.fl=1;
 if(o.solo){P.dead=1;P.fuera=1;P.hor=null;P.hp=0;B.tot[0]=Math.max(1,B.tot[0]-1);for(const k in B.grp[0])if(B.grp[0][k].o=='seguir')B.grp[0][k].o='avanzar';jefeInicio();if(B.plan!='x')planB();montaSim();clasifica();return}
 jefeInicio();if(B.plan!='x')planB();cam.x=P.x;cam.y=P.y;uz=1;vinet=0;mode='batalla';ptr.l=ptr.r=false;for(const k in K)K[k]=false;joy={x:0,y:0};ui_batalla(true);if(!ar)snd('cuerno');clasifica();B.dep=0;TC.on=0;TC.sel.clear();if(v3){monta3(o);haceEsq();empiezaD();if(!TC.on)pideRaton()}}
/* tiradores que defienden desde el adarve: bajan cuando el enemigo entra */
function subeMuro(u,i){const w=B.wall;let n=-1;for(let k=0;k<90;k++){const y=B.h/2+(k%2?1:-1)*((k>>1)*74+34);if(w.gaps.some(q=>{const m=q[1]-q[0]<130||w.br=='trabuquete'?72:205;return y>q[0]-m&&y<q[1]+m})||Math.abs(Math.abs(y-B.h/2)-1311)<125)continue;if(++n==i){u.x=w.x+(w.def?62:-62);u.y=y;u.mur=1;u.zz=null;return}}}
/* pericia: de 0 a 1,3 según la tropa, el azar y la dificultad. Decide cuánto piensa cada cual al pelear */
const periciaDe=(t,s)=>cl((t.per??Math.min(.95,.24+t.p*.125))*(s?DIF[OPT.dif].per:.92)+R(-.07,.07),.02,1.3);
function alta(q,s,x,y,tarde){const[k,f,me]=q,t=T[k],nu=me&&S.co?.nuria,lv=me==2?1+S.lvl*.035:1,wl=B.wall&&B.wall.def==s?(B.wall.br=='trabuquete'?.92:1.12):1;const u={id:B.id++,k,side:s,f,me,x:x+R(-6,6),y:cl(y,B.v3||B.bg==null?30:80,B.h-14),vx:0,vy:0,hp:t.hp*lv*wl,max:t.hp*lv*wl,dmg:t.dmg*lv*(nu?1.1:1)*(me&&S.co?.yusra&&t.rng?1.12:me&&S.co?.haldor&&!t.m&&!t.rng?1.08:1),arm:t.arm+(nu?2:0),spd:t.spd*(t.m?B.E.fq:B.E.fv)*R(.94,1.06),reach:t.reach*B.E.al,a:s?PI:0,st:'idle',t:0,cd:R(.2,1.4),ph:rnd()*6,re:rnd()*.4,tg:null,pass:0,stun:0,m:t.m?1:0,hh:t.m||0,es:t.es||0,em:t.es||0,am:t.am||0,blk:0,g:grupoDe(t),si:0,sn:1,mv:0,sta:100,per:periciaDe(t,s),lt:0,ld:rnd()<.5?-1:1};if(B.bg)u.A=aspecto(k,f,u.id);u.n=t.hero?t.n:null;campeon(u,t);B.u.push(u);return u}
function puesto(f,i,n){if(f=='cuna'){let r=0;while((r+1)*(r+2)/2<=i)r++;const c=i-r*(r+1)/2;return[-r*36,(c-r/2)*44]}const sp=f=='muro'?27:f=='disp'?74:46,co=Math.max(1,Math.min(Math.max(f=='muro'?16:14,Math.ceil(n/4)),Math.ceil(n/2))),r=Math.floor(i/co),en=Math.min(co,n-r*co);return[-r*(f=='muro'?28:f=='disp'?66:44),(i%co-(en-1)/2)*sp]}
function clasifica(){for(const s of[0,1])for(const G0 of['inf','arc','cab','fla']){const L=B.u.filter(u=>u.side==s&&!u.pl&&!u.dead&&!u.rout&&u.g==G0);L.forEach((u,i)=>{u.si=i;u.sn=L.length})}if(B.esq)clasiE()}
function centro(s){let x=0,y=0,n=0;for(const u of B.u)if(u.side==s&&!u.dead&&!u.rout){x+=u.x;y+=u.y;n++}return n?[x/n,y/n,n]:null}

/* ---------- mando enemigo ---------- */
function jefeInicio(){const g1=B.grp[1],tp=B.tp;if(tp=='arena'||tp=='instruccion'){for(const k in g1)g1[k].o='cargar';B.plan='x';return}if(tp=='asalto'){B.plan='muralla';return}if(tp=='defensa'||B.o.foe[0].f=='salteador'||tp=='guarida'){B.plan='carga';for(const k in g1)g1[k].o=k=='arc'?'avanzar':'cargar';if(tp=='guarida')for(const k in g1)g1[k].o='aguantar',B.plan='guarida';return}
 const nArc=B.u.filter(u=>u.side&&u.g=='arc').length,n=B.u.filter(u=>u.side).length;B.plan=nArc/n>.36||B.tot[1]<B.tot[0]*.8?'defensa':rnd()<.55?'avance':'flanqueo';for(const k in g1)g1[k].o=B.plan=='defensa'?'aguantar':'avanzar';g1.cab.o='aguantar';g1.inf.f=B.plan=='defensa'?'muro':'linea';
 const tac=DIF[OPT.dif].tac,L0=B.u.filter(u=>!u.side&&!u.pl),ar0=L0.filter(u=>u.g=='arc').length,ca0=L0.filter(u=>u.g=='cab').length+(P.hor?1:0),in1=B.u.filter(u=>u.side&&u.g=='inf').sort((a,b)=>a.y-b.y);if(rnd()<tac){if(ca0>L0.length*.28)g1.inf.f='muro';else if(ar0>L0.length*.4&&B.plan!='defensa')g1.inf.f='disp';
  /* pinza: un tercio de la infantería rodea por un lado y la caballería por el otro */if(B.plan!='defensa'&&in1.length>=8){B.plan='pinza';B.lado=rnd()<.5?-1:1;const m=Math.round(in1.length*.34);(B.lado<0?in1.slice(0,m):in1.slice(-m)).forEach(u=>u.g='fla');g1.fla={o:'aguantar',f:'linea',x:g1.inf.x,y:g1.inf.y+B.lado*330*q0()}}
  /* a la defensiva, busca el alto */if(B.plan=='defensa'&&B.v3)B.alto=1}}
const q0=()=>B.E.fd>1?1.7:1;
function jefe(){const g1=B.grp[1],a=centro(1),b=centro(0);if(!a||!b)return;
 if(B.alto){B.alto=0;let m=-1e9,q=null;for(let i=0;i<40;i++){const x=B.w-R(900,2300),y=B.h/2+R(-900,900),z=B.T3.alt(x,y)-Math.abs(y-B.h/2)*.02-Math.abs(x-g1.inf.x)*.02;if(!B.T3.agua(x,y)&&z>m){m=z;q=[x,y]}}if(q){g1.inf.x=q[0];g1.inf.y=q[1];g1.arc.x=q[0]+130;g1.arc.y=q[1];g1.cab.x=q[0]+90;g1.cab.y=q[1]}}
 /* si el capitán se aleja de los suyos, la caballería va a por él */B.caza=!P.dead&&DIF[OPT.dif].tac>.3&&hyp(P.x-b[0],P.y-b[1])>430*B.E.fd?1:0;if(B.caza&&B.plan!='muralla'&&B.t>7&&g1.cab)g1.cab.o='cargar';
 if(B.plan=='pinza'){const f=g1.fla,di=hyp(a[0]-b[0],a[1]-b[1])/B.E.fd,lat=420*q0(),pa=B.v3?62:40,va=(q,s)=>{const X=b[0]+(di<360?-60:170)*q0(),Y=cl(b[1]+s*lat,60,B.h-60),D=hyp(X-q.x,Y-q.y);if(D>pa){q.x+=(X-q.x)/D*pa;q.y+=(Y-q.y)/D*pa;return 0}return 1};const l1=va(f,B.lado),l2=va(g1.cab,-B.lado);if(!B.pin&&(l1||di<250||B.t>(B.v3?44:26)||B.mor[1]<48)){B.pin=1;f.o='cargar';g1.inf.o='cargar';g1.cab.o='cargar';if(B.n[1]>5)aviso(B.lado>0?'¡Os entran por la derecha!':'¡Os entran por la izquierda!')}else if(!B.pin&&di<430)g1.inf.o='cargar';return}const q=B.E.fd,qt=q>1?1.6:1,d=hyp(a[0]-b[0],a[1]-b[1])/q;
 if(B.plan=='avance'||B.plan=='flanqueo'){if(d<430)g1.inf.o='cargar';if(!(B.plan=='flanqueo'&&DIF[OPT.dif].tac>.3)&&d<600||B.t>32*qt)g1.cab.o='cargar'}
 if(B.plan=='defensa'&&(d<330||B.t>38*qt||B.mor[1]<45)){g1.inf.o='cargar';g1.cab.o='cargar';g1.arc.o='avanzar'}
 if(B.plan=='guarida'&&(d<(q>1?640:900)||B.t>12*qt))for(const k in g1)g1[k].o='cargar';
 if(B.plan=='muralla'&&B.n[0]<=3)for(const k in g1)g1[k].o='cargar'}

/* ---------- daño ---------- */
const foesOf=u=>B.u.filter(e=>e.side!=u.side&&!e.dead);
/* altura absoluta y diferencia de altura entre dos cuerpos (solo cuenta en 3D) */
const zU=u=>B.v3?u.zz??B.T3.alt(u.x,u.y):0,zD=(a,b)=>B.v3?Math.abs(zU(a)-zU(b)):0;
function near(u,max=1e9){let b=null,m=max;const t=u.k?T[u.k]:{},ti=u.pl||t.rng&&u.am>0;for(const e of B.u){if(e.side==u.side||e.dead||e.mur&&!ti)continue;let d=hyp(e.x-u.x,e.y-u.y);if(d>max)continue;if(!u.pl)d=pesaB(u,t,e,d);if(e.rout)d*=1.8;if(B.caza&&u.side&&u.g=='cab'&&e.pl)d*=.3;if(t.ac&&(e.m||e.hor))d*=.6;if(u.m&&e.g=='arc')d*=.7;if(u.m&&e.k&&T[e.k].ac)d*=1.5;if(d<m){m=d;b=e}}return b}
const vol=u=>{if(B.sim){PAN=0;return rnd()<.09?.16:0}if(!B.v3)return cl(1-hyp(u.x-cam.x,u.y-cam.y)/1000,.08,1);const d=hyp(u.x-cam.x,u.y-cam.y);PAN=d<50?0:Math.sin(Math.atan2(u.y-cam.y,u.x-cam.x)-V3.a)*Math.min(.85,d/260);return cl(1.05-Math.sqrt(d/3000),.03,1)};
const polvo=(x,y,n,c='#d8b490',s=1)=>{if(B.sim)return;if(B.v3)return polvo3(x,y,n,s);for(let i=0;i<n;i++)B.fx.push({x:x+R(-10,10),y:y+R(-3,3),vx:R(-40,40)*s,vy:R(-34,-6)*s,t:R(.5,1.1),t0:1,c,r:R(7,16)*s,p:1})};
const chispa=(x,y,c,n=6)=>{for(let i=0;i<n;i++)B.fx.push({x,y,vx:R(-150,150),vy:R(-190,20),t:R(.18,.4),c,r:R(1,2.4),g:520})};
const letra=(e,s,c='#fff3df')=>B.sim||B.fx.push({x:e.x+R(-8,8),y0:e.y,z0:e.mz||0,y:e.y-(e.m||e.hor?104:72),vx:0,vy:-36,t:1,s:String(s),c});
/* sonido del impacto: carne, malla, escudo o madera */
const sonGolpe=e=>{const t=e.k&&T[e.k]?.k?.t;return t=='malla'||t=='laminas'?'metal':e.es?'madera':'golpe'};
const avisosAtaque=()=>OPT.dif=='facil'||OPT.dif=='normal'||!S||S.day<=3||B.tp=='instruccion';
/* ---------- duelos con tensión: medir, amagar, cambiar de lado y castigar el fallo ---------- */
const per0U=u=>{const t=T[u.k]||{};return t.per??Math.min(.95,.24+(t.p||0)*.125)};
const topeDos=()=>OPT.dif=='facil'||OPT.dif=='normal';
const ESTD={duelo:{am:1.55,lado:1.3,mide:1.12,cast:1.45,pre:1.05,lat:1.15,pres:.9,tW:.94},baila:{am:1.25,lado:1.85,mide:1.18,cast:1.2,pre:1.1,lat:1.6,pres:.86,tW:.9},contra:{am:1.1,lado:.9,mide:1.14,cast:1.6,pre:.95,lat:.6,pres:.94,tW:.96},acecha:{am:1,lado:1.5,mide:1.14,cast:1.45,pre:1.1,lat:1.35,pres:.92,tW:.95},finge:{am:1.75,lado:1.1,mide:1.2,cast:1.15,pre:.95,lat:.9,pres:1,tW:1},precio:{am:1.15,lado:.9,mide:1.02,cast:1.55,pre:1.2,lat:.75,pres:.88,tW:.9},quiebra:{am:.35,lado:.45,mide:1.28,cast:1.8,pre:.9,lat:.5,pres:1.14,tW:1.12},barre:{am:.7,lado:.85,mide:1.24,cast:1.3,pre:.95,lat:.85,pres:1.08,tW:1.06},fanatico:{am:.45,lado:.5,mide:1,cast:1.25,pre:1.25,lat:.6,pres:.98,tW:1},furia:{am:.4,lado:.55,mide:1,cast:1.4,pre:1.3,lat:.6,pres:.92,tW:.96},manada:{am:.8,lado:1.15,mide:1.1,cast:1.25,pre:1.1,lat:1.05,pres:.94,tW:.96},mangual:{am:1.2,lado:.85,mide:1.16,cast:1.2,pre:.95,lat:.8,pres:1.02,tW:1.02},terco:{am:.7,lado:.6,mide:1.2,cast:1.45,pre:1,lat:.7,pres:.95,tW:.97}};
function estiloU(u){if(u.ed)return u.ed;const t=T[u.k]||{},c=ESTD[t.con]||{},p0=per0U(u),b=p0<.62&&!LOCO(t.con),v=p0>=.74;
 return u.ed={biso:b,vete:v,maestro:p0>=.95,am:Math.min(.62,(b?.06:v?.36+.24*Math.min(1,(p0-.74)/.36):.2)*(c.am||1)),lado:(b?2.8:v?1.45:2)/(c.lado||1),mide:(b?1.38:v?1.1:1.24)*(c.mide||1),cast:(b?.3:v?1.25:1)*(c.cast||1),pre:(c.pre||1)*(b?.84:v?1.08:1),lat:(b?.3:v?.52:.42)*(c.lat||1),pres:(c.pres||1)*(b?1.16:v?.88:1),tW:(c.tW||1)*(b?1.12:v?.92:1),dud:R(.55,1.05),rsp:b?R(.55,1):v?.3:.45}}
/* en Escudero y Veterano no te atacan más de dos a la vez: los demás rodean y esperan su turno */
function fichaDuelo(u,e){if(!e.pl||!topeDos())return true;let n=0;for(const o of B.u)if(o!==u&&o.side==u.side&&!o.dead&&!o.rout&&o.tg===e&&(o.st=='wind'||o.st=='hit'))n++;return n<2}
/* movimiento de duelo a pie contra ti: mide la distancia, rodea, amaga y entra cuando toca */
function dueloAI(u,t,e,d,ea,misma,dt){
 if(!e.pl||u.m||u.mur||e.m||e.hor||!misma||zD(u,e)>=72)return null;
 const ed=u.ed||estiloU(u),rho=u.reach*ed.mide+4,open=e.st=='hit'||e.stun>0||e.cd>.12&&e.hold<=0;
 if(!((u.ladoT||0)>B.t)){u.ld=(u.ld||(rnd()<.5?-1:1))*(rnd()<.82?-1:1)||1;u.ladoT=B.t+ed.lado*R(.8,1.25);if(ed.lado<1.05)u.crz=B.t+.3}
 let ld=u.ld||1;if(u.sl!=null){const da=adiff(u.sl,ea+PI);if(Math.abs(da)>.3)ld=da>0?-1:1}
 const dud=(u.dudT||0)>B.t,tok=u.cd<=0&&u.st!='hit'&&!dud&&fichaDuelo(u,e),crz=(u.crz||0)>B.t?1.45:1;
 if(ed.biso&&(e.st=='hit'||e.hold>.15&&e.hold<.95)&&d<u.reach+46&&!((u.flT||0)>B.t)){u.flT=B.t+R(1.5,2.8);u.dudT=Math.max(u.dudT||0,B.t+ed.rsp)}
 let fr=0,lat=0,sf=1;
 if(dud){const R0=rho+8;fr=d<R0-4?-.8:d>R0+16?.6:0;lat=ld*ed.lat*.5;sf=.6}
 else if(u.cd>0||u.st=='hit'){if(open&&!ed.biso){fr=d>u.reach*.85?.85:d<u.reach*.5?-.8:0;lat=ld*ed.lat*.45;sf=cl(.84+.12*ed.cast,.84,1.06)}else{fr=d<rho-8?-.8:d>rho+18?.72:0;lat=ld*ed.lat*.62*crz;sf=.85}}
 else if(!tok){const R0=rho+u.reach*.2*ed.tW+8;fr=d<R0-4?-.8:d>R0+14?.75:0;lat=ld*ed.lat*.8*crz;sf=.9}
 else{if(ed.biso&&!(u.hzt>B.t)&&d<u.reach+34&&rnd()<dt*1.15){u.hzt=B.t+R(2.2,4.2);u.dudT=B.t+ed.dud*R(.85,1.3);if(rnd()<.45)letra(u,pick(['¿Y ahora?','¿Paso?','¡Vaya!']),'#fff3df');return[-Math.cos(ea)*u.spd*.35,-Math.sin(ea)*u.spd*.35]}fr=1;lat=ld*ed.lat*.28*crz;sf=open?cl(.92+.12*ed.cast,.92,1.16):cl(.84+ed.pre*.16,.84,1.12)}
 const spd=u.spd*sf*(u.blk>0?(B.v3&&d>230?.86:.45):1)*(REAL()&&u.hp<u.max*.35?.8:1);
 u.a=ea;return[(Math.cos(ea)*fr-Math.sin(ea)*lat)*spd,(Math.sin(ea)*fr+Math.cos(ea)*lat)*spd]}
/* devuelve true si hiere */
function dmgTo(e,raw,from,q={}){if(e.dead||B.over)return false;const at=Math.atan2(from.y-e.y,from.x-e.x),fr=Math.abs(adiff(at,e.a)),dt=q.dt||'c',fle=q.fle;let d=raw;
 const bx=e.x+Math.cos(at)*12,by=e.y-(e.m||e.hor?62:38),hz3=(e.mz||0)+(q.z3??(e.m||e.hor?78:48)),ch=(c,n)=>B.v3?chispa3(e.x+Math.cos(at)*17,e.y+Math.sin(at)*17,hz3,n):chispa(bx,by,c,n);
 let par=0;const abre=q.dir&&from.pl&&!e.pl&&e.gd&&e.gd!=q.dir,hueco=(e.hueco||0)>B.t;if(e.blk>0&&fr<1.25&&!q.pat&&!hueco&&!(abre&&!(e.es>0))){const es=e.pl?e.es:e.es>0;
  if(es||!fle){const v=(e.pl?(e.es?e.es.v:.62):e.es>0?(abre?.5:.9):.7)*(q.mg?.5:1);d*=1-v;const c=raw*(q.rom||1)*(fle?.3:1);if(e.pl){if(e.es){e.es.hp-=c;if(e.es.hp<=0){e.es=null;e.A=Object.assign({},e.A,{s:null});e.A0=Object.assign({},e.A0,{s:null});snd('rompe');letra(e,'¡Escudo roto!','#ff9d86');ch('#c79a6b',14)}}e.sta-=fle?3:raw*.32;if(e.blk<.22&&!fle&&from.k){/* parada en el último instante: medio segundo de hueco claro, con sonido propio */
    par=1;from.stun=Math.max(from.stun,.95);from.st='idle';from.blk=0;from.fin=0;from.hueco=B.t+.5;B.huecoT=B.t+.5;B.huecoT0=B.t;B.huecoU=from;if(estiloU(from).biso)from.dudT=Math.max(from.dudT||0,B.t+1.5);letra(from,'¡Parada!','#a9e0dd');d=0;ch('#ffe6a6',12);B.stop=.05;snd('parada',Math.max(.55,vol(from)));if(B.v3)sacude3(from,Math.cos(at),Math.sin(at),5)}}
   else if(e.es>0){e.es-=c;if(e.es<=0){e.es=0;e.A=Object.assign({},e.A,{s:null});e.blk=0;snd('rompe',vol(e));ch('#c79a6b',14);if(from.pl)letra(e,'¡Escudo roto!')}}
   if(!par){snd(es&&!fle?'madera':fle?'clava':'metal',vol(e));ch('#ffe6b0',4);if(B.v3)sacude3(e,-Math.cos(at),-Math.sin(at),fle?1.2:2.6)}}}
 /* el hueco de la parada es un golpe limpio: ni escudo ni guardia lo paran */
 if(hueco&&from.pl&&!fle&&!q.pat)d*=1.2;
 const arr=e.x+0;if(!q.pat){if(fr>2.2&&!fle)d*=q.ac2?2.1:1.4;const cab=q.cab??rnd()<(fle?.09:q.alto?.22:.1);if(cab){const cs=e.pl?e.cas:e.arm*.6;d*=1.75-Math.min(.55,cs*.04);if(from.pl&&d>12)letra(e,'¡En la cabeza!','#ffd98a')}q.zo=zonaDe(e,q,cab)}
 const Q0d=DIF[OPT.dif];d*=R(.86,1.14)*(Q0d.letal||1)*100/(100+e.arm*(armZ[q.zo]||1)*(Q0d.mal||4.3)*({c:1,p:.6,g:.48}[dt]));if(e.pl)d*=Q0d.dano;if(d<.6)return false;
 const hz=e.pl?e.hor:e.m&&e.hh>0?e:null;if(hz&&!q.pat&&rnd()<(q.hz??(q.ac?.85:fle?.5:.34))){if(e.pl){e.hor.hp-=d*(q.ac?1.8:.9);if(e.hor.hp<=0){caeCaballo(e,e.hor);e.hor=null;e.A=e.A0;letra(e,'Tu montura cae','#ff9d86');e.stun=.9;e.hp-=8+hyp(e.vx,e.vy)*.03;hiere(e,e.max*.2,'p','g',from);B.shake=10}}else{e.hh-=d*(q.ac?1.8:.9);if(e.hh<=0){caeCaballo(e,T[e.k].k);e.m=0;e.g='inf';e.spd=90*B.E.fv;e.reach=Math.min(e.reach,80*B.E.al);e.pass=0;e.stun=1;if(!B.v3)e.A=Object.assign(figura(Object.assign({},e.A,{m:0})));e.hp-=10+hyp(e.vx,e.vy)*.03}}if(e.hp<=0)die(e,from);snd(sonGolpe(e),vol(e));return true}
 if(q.qb&&!(e.blk>0&&fr<1.25)){e.stun=Math.max(e.stun,e.pl?.6:.95);e.vx-=Math.cos(at)*300;e.vy-=Math.sin(at)*300;if(e.pl){letra(e,'¡Te tumba el golpe!','#ff9d86');B.shake=11}}
 e.hp-=d;snd(sonGolpe(e),vol(e));const col=OPT.sangre?'#7d1a1a':'#d8b490';if(B.v3){sangre3(e.x+Math.cos(at)*13,e.y+Math.sin(at)*13,hz3,Math.cos(at)*(fle?.7:-.4),Math.sin(at)*(fle?.7:-.4),d>18?11:5);sacude3(e,-Math.cos(at),-Math.sin(at),q.pat?8:cl(d*.13,1.4,6.5))}else chispa(bx,by,col,d>18?8:4);if(OPT.sangre&&d>10&&e.hp>0&&rnd()<.5)gota(e.x+R(-12,12),e.y+R(-4,6),R(1.4,3));
 if(from.pl||e.pl)letra(e,Math.round(d),e.pl?'#ff9d86':'#fff3df');if(from.pl)e.vis=B.t+2.6;if(e.pl&&touch)try{navigator.vibrate?.(d>18?60:30)}catch{}if(e.pl&&B.v3)(V3.dgo=V3.dgo||[]).push({x:pX(from.x),z:pZ(from.y),t:1.1});if(e.pl){B.shake=Math.max(B.shake,Math.min(12,d*.3));vinet=Math.min(1,vinet+d/45)}if(from.pl&&d>20){B.stop=.045;B.shake=Math.max(B.shake,Math.min(6,d*.2))}
 const m=e.m||e.hor?.3:1,k=(q.pat?260:fle?50:120)*m;e.vx-=Math.cos(at)*k;e.vy-=Math.sin(at)*k;if(!e.pl&&!e.m&&d>(LOCO(T[e.k].con)?26:8)){e.stun=Math.max(e.stun,q.pat?.8:.2);if(e.st=='wind'&&d>14)e.st='idle'}
 if(e.hp<=0)die(e,from);else hiere(e,d,q.zo||'t',dt,from);  if(!fle&&!q.pat&&fr>1.75&&!e.pl&&!e.rout&&from.side!=null){flanco(e);if(fr>2.2){e.espalda=(e.espalda||0)+14;if(!(B._es22>B.t)){B._es22=B.t+2.2;letra(e,'¡Por la espalda!','#ffd98a');if(!B.sim)aviso('¡Por la espalda!')}const q0=e.sq||(B.grp[e.side]&&B.grp[e.side][e.g]);for(const o of B.u){if(o.dead||o.rout||o.pl||o.side!=e.side||o==e)continue;if((q0&&(o.sq===q0||o.g===e.g))||hyp(o.x-e.x,o.y-e.y)<(B.v3?180:120)){o.stun=Math.max(o.stun,.55);o.hold=Math.max(o.hold||0,.55);o.at=null;o.tg=null;o.st='idle'}}}}
  if(from.pl&&!from.bow&&!q.pat)mella(.3+(e.arm>13?.35:0));return true}
const gota=(x,y,r)=>{if(B.v3)return mancha3(x,y,r);const c=B.gnd.getContext('2d');c.fillStyle=`rgba(92,20,20,${R(.2,.42)})`;c.beginPath();c.ellipse(x,y,r*1.6,r*.8,rnd(),0,TAU);c.fill()};
function tumbaFig(c,A,x,y,izq,al=.96,rot=0){const S0=frame(A,-1),w=A.m?136:66,h=A.m?128:88,ox=A.m?62:32,oy=A.m?120:82;c.save();c.globalAlpha=al;c.translate(x,y);c.fillStyle='rgba(24,8,14,.24)';c.beginPath();c.ellipse(izq?-26:26,2,A.m?50:32,A.m?15:8,0,0,TAU);c.fill();c.transform(1,0,0,.62,0,0);c.rotate((izq?-1.42:1.42)+rot);if(izq)c.scale(-1,1);c.drawImage(S0.f[0],-ox,-oy,w,h);c.restore()}
function tumbado(A,x,y,izq,al=.96){if(B.v3)return;tumbaFig(B.gnd.getContext('2d'),A,x,y,izq,al,R(-.4,.4))}
function caeCaballo(e,k){if(B.v3){caeCab3(e);snd('relincho',vol(e));return}polvo(e.x,e.y,14,'#e2c39f',1.4);tumbado(figura({solo:1,m:1,co:k.co,b:k.b,c:FF(e.f).c,d:FF(e.f).d,l:FF(e.f).l,F:FF(e.f)}),e.x-14,e.y,rnd()<.5);snd('relincho',vol(e))}
function die(e,from){if(e.dead)return;e.dead=1;e.hp=0;caeAlf(e);const izq=e.x<from.x;if(B.sim)SIM.cru.push([e.x,e.y,e.side]);else{if(OPT.sangre)for(let i=0;i<4;i++)gota(e.x+(izq?-1:1)*R(10,34),e.y+R(-5,5),R(2,5));if(B.v3)muere3(e,from);else{tumbado(e.pl?e.A0:figura(Object.assign({},e.A,{m:0})),e.x,e.y,izq);polvo(e.x,e.y,6)}}
 if(!B.v3&&e.m&&e.hh>0){B.sue.push({x:e.x,y:e.y,vx:(e.side?1:-1)*R(200,280),vy:R(-60,60),ph:0,A:figura({solo:1,m:1,co:T[e.k].k.co,b:T[e.k].k.b,c:FF(e.f).c,d:FF(e.f).d,l:FF(e.f).l,F:FF(e.f)})})}
 const s=e.side,w=e.pl?11:e.k&&T[e.k].jefe?14:T[e.k].hero?5:0;B.mor[s]-=58/B.tot[s]*(1+(T[e.k]?.p||4)*.04)+w;B.mor[1-s]=Math.min(110,B.mor[1-s]+16/B.tot[s]);
 if(from.pl){B.kills++;const w0=g(from.bow?S.eq.arco:S.eq.arma);if(w0){const p=PROF[w0.w];S.prof[p]=Math.min(100,(S.prof[p]||0)+.6)}}
 if(e.pl){B.down0=true;snd('cae');const m=B.u.find(u=>u.me==2&&!u.dead&&!u.rout);aviso(`${S.name} cae. ${m?m.n.split(' ')[0]+' toma el mando':'La compañía sigue luchando'}`);for(const k in B.grp[0]){const q=B.grp[0][k];if(q.o=='seguir'||q.o=='aguantar')q.o=B.tp=='defensa'?'aguantar':'avanzar'}pintaOrd()}else{if(e.me==2){B.ko.push(e.k.slice(2));aviso(`${e.n} cae ${T[e.k].k.mujer?'herida':'herido'}`)}else if(!s){const o=e.me?B.cas:e.f[1]=='_'?(B.casM||(B.casM={}))[e.f]||(B.casM[e.f]={}):B.casAl;o[e.k]=(o[e.k]||0)+1}else B.down[e.k]=(B.down[e.k]||0)+1;refuerzo(s)}}
function refuerzo(s){if(!B.rs[s].length)return;const q=B.rs[s].shift(),x=B.wall&&B.wall.def==s?(s?B.w-60:60):s?B.w-24+B.mg*.9:24-B.mg*.9;alta(q,s,x,B.h/2+R(-340,340)*(B.v3?1.6:1),1)}

/* ---------- ataques ---------- */
function golpear(u,d,reach,arc,max,q){if(u.pl&&g(S.eq.arma)?.w=='mangual')q.mg=1;let n=0;for(const e of foesOf(u).sort((a,b)=>hyp(a.x-u.x,a.y-u.y)-hyp(b.x-u.x,b.y-u.y))){const D=hyp(e.x-u.x,(e.y-u.y)*(B.v3?1:1.08));if(D>reach+(e.m||e.hor?18:5))break;if(zD(e,u)>72)continue;if(D<20||Math.abs(adiff(Math.atan2(e.y-u.y,e.x-u.x),u.a))<arc/2+.16){dmgTo(e,REAL()?d*([1,.5,.28][n]??.2):d,u,q);if(++n>=max)break}}snd('tajo',vol(u));return n}
/* golpe que alcanza cuando el arma pasa por delante, no al soltar */
function daGolpe(...a){if(B.v3)a[0].pend={t:.1,a};else golpear(...a)}
function tira3(u,tx,ty,d,q){const E=B.E,A3=B.T3,moj=B.o.clima=='lluvia'&&q.pr!='venablo',v=(q.v||720)*E.fa*(moj?.88:1),z0=zU(u)+(u.m||u.hor?90:57),tz=q.tz??A3.alt(tx,ty)+34,dx=tx-u.x,dy=ty-u.y,D=Math.max(40,hyp(dx,dy)),er=(q.er||0)*E.fe*(moj?1.4:1)/(u.pl?1:flojo(u)),a=Math.atan2(dy,dx)+R(-er,er),t=D/v;B.ar.push({x:u.x+Math.cos(a)*20,y:u.y+Math.sin(a)*20,z:z0,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:(tz-z0)/t+.5*E.gv*t+R(-er,er)*.6*v,s:u.side,d,by:u,q:q.pr||'flecha',dt:'p',nw:u.mur||zU(u)-A3.alt(u.x,u.y)>40});snd(q.pr=='venablo'?'tajo':'flecha',vol(u))}
function tirar(u,tx,ty,d,q){if(B.v3)return tira3(u,tx,ty,d,q);const v=q.v||720,dx=tx-u.x,dy=ty-u.y,D=Math.max(40,hyp(dx,dy)),er=q.er||0,a=Math.atan2(dy,dx)+R(-er,er),D2=D*(1+R(-er,er)),t=D2/v,z0=u.m||u.hor?70:44;B.ar.push({x:u.x+Math.cos(a)*16,y:u.y,z:z0,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:(26-z0)/t+.5*620*t,s:u.side,d,by:u,q:q.pr||'flecha',dt:'p',ac:0});snd(q.pr=='venablo'?'tajo':'flecha',vol(u))}
/* en 3D se sube por el pie de la rampa, no de lado */
function ruta3(u,x,y){const w=B.wall;let q=null,m=1e9;for(const p of w.gaps){const c=(p[0]+p[1])/2,d=Math.abs(u.y-c)+Math.abs(y-c)*.35+(u.gp==p?-160:0);if(d<m){m=d;q=p}}u.gp=q;const c=(q[0]+q[1])/2,es=q[1]-q[0]<130,s=u.x<w.x?-1:1,L=es?((s<0)==(w.def==1)?270:215):46,hw=(q[1]-q[0])/2,pie=w.x+s*(30+L),y1=c+((u.id||0)%5-2)/2*(hw-20)*.8;if(u.y>q[0]+8&&u.y<q[1]-8&&(u.x-pie)*s<26)return[w.x-s*(es?70:80),cl(u.y,q[0]+20,q[1]-20)];return[pie+s*18,y1]}
function ruta(u,x,y){const w=B.wall;if(!w||(u.x<w.x)==(x<w.x))return[x,y];if(B.v3)return ruta3(u,x,y);let q=w.gaps[0],m=1e9;for(const p of w.gaps){const c=(p[0]+p[1])/2,d=Math.abs(u.y-c)+Math.abs(y-c)*.35;if(d<m){m=d;q=p}}const c=(q[0]+q[1])/2,hw=(q[1]-q[0])/2-16;return u.y>q[0]+12&&u.y<q[1]-12&&Math.abs(u.x-w.x)<130?[w.x+(u.x<w.x?66:-66),cl(u.y,q[0]+18,q[1]-18)]:[w.x+(u.x<w.x?-54:54),c+((u.id||0)%5-2)/2*hw*.7]}
const agua=(x,y)=>B.v3?B.T3.agua(x,y):B.ag[((y>>1)*B.aw+(x>>1))|0];

/* ---------- carga de caballería: a galope, el caballo derriba a la infantería suelta ---------- */
/* ¿va el jinete al galope? (2D y 3D, jugador o IA) */
function enGalope(u){if(u.dead||u.stun>0)return false;const sp=hyp(u.vx,u.vy);if(u.hor)return sp>(u.esp>0?.9:.68)*u.hor.spd*(B.v3?1.32:1);return !!(u.m&&u.hh>0&&!u.rout&&sp>.66*u.spd)}
/* pica plantada que mira al jinete: de frente no se atropella (el choque se cuenta aparte) */
function picaLista(e,u){if(!e.k||!T[e.k].ac||e.stun>0||e.rout||e.dead)return false;return Math.abs(adiff(Math.atan2(u.y-e.y,u.x-e.x),e.a))<1.15}
/* infante con escudo en formación de muro y sin echarse encima */
function enMuro(e,u){if(e.pl||e.m||e.hor||e.mur||!(e.es>0)||e.stun>0||e.rout||e.dead)return false;const q=B.grp[e.side]&&B.grp[e.side][e.g],s=e.sq,en=(q&&q.f=='muro'&&q.o!='cargar')||(s&&s.f=='muro'&&ordE(s)!='cargar');if(!en)return false;return !u||Math.abs(adiff(Math.atan2(u.y-e.y,u.x-e.x),e.a))<1.25}
/* cada paso: si el caballo galopa y alcanza a un infante suelto, lo tumba, lo aturde y le hace daño; contra picas o muro se estrella */
function cargaTick(u,dt){if(!enGalope(u)||(u.cr||0)>B.t)return;const R0=B.v3?38:33,izq=u.vx<0;let choco=0;
 for(const e of B.u){if(e.dead||e.side==u.side||e.m||e.hor||e.mur||e.tr>B.t)continue;const dx=e.x-u.x,dy=e.y-u.y;if(Math.abs(dx)>R0||Math.abs(dy)>R0)continue;if(hyp(dx,dy)>R0+(e.pl?2:0)||zD(e,u)>60)continue;
  if(picaLista(e,u)||enMuro(e,u)){estrellarCarga(u,e);return}
  e.tr=B.t+1.25;choco=1;const sp=hyp(u.vx,u.vy),ratio=u.hor?cl(sp/(u.hor.spd*(B.v3?1.32:1)*(u.esp>0?1.3:1)),0,1.4):cl(sp/u.spd,0,1.4),raw=(u.pl?13+S.sk.monta*2:11)+ratio*(u.pl?5:6);
  e.kd=B.t+1.05;e.kdL=izq;e.stun=Math.max(e.stun,e.pl?.85:1);
  e.vx+=u.vx*.85+(rnd()-.5)*40;e.vy+=u.vy*.85+(rnd()-.5)*40;
  if(e.st=='wind')e.st='idle';
  const viva=!e.dead;dmgTo(e,raw,u,{dt:'g',pat:1});
  if(viva){polvo(e.x,e.y,B.v3?7:6,'#d8b490',1.25);if(!B.sim&&(u.pl||e.pl||rnd()<.3))letra(e,e.pl?'¡Te arrolla!':pick(['¡A tierra!','¡Derribado!','¡Aparta!']),e.pl?'#ff9d86':'#ffd9b0');if(!B.sim&&!(B.cgS>B.t)){B.cgS=B.t+.05;snd('derribo',Math.max(vol(u),.32))}}
  if(u.pl)B.shake=Math.max(B.shake,4);u.vx*=.94;u.vy*=.94}
 if(choco)pavorCarga(u,u.x,u.y)}
/* los bisoños que ven de cerca el choque pierden los nervios y huyen */
function pavorCarga(u,x,y){if(B.tp=='arena'||B.tp=='instruccion')return;const r=B.v3?300:190;
 for(const e of B.u){if(e.dead||e.side==u.side||e.pl||e.rout||e.m||e.hor||e.mur||(e.pav||0)>B.t)continue;const t=T[e.k];if(!t||t.hero||t.jefe||t.p>3.6||LOCO(t.con))continue;if(t.ac&&e.stun<=0)continue;if(enMuro(e,u))continue;const dx=e.x-x,dy=e.y-y;if(Math.abs(dx)>r||Math.abs(dy)>r||hyp(dx,dy)>r)continue;
  e.pav=B.t+1.6;e.fl=(e.fl||0)+12;const m=B.mor[e.side]-14+t.p*2.4-(e.mie||0)-(e.fat<25?4:0);
  if(m<60&&rnd()<cl((60-m)/40,0,.9)){seRompe(e);desbandada(e);if(!B['av'+e.side]){B['av'+e.side]=1;aviso(e.side?'El enemigo empieza a romper filas':'Los tuyos vacilan. Usa la arenga')}}}}
/* el caballo se empala o se estrella contra el muro: cae, el jinete sale despedido y paga el choque */
function estrellarCarga(u,e){const muro=enMuro(e,u),at=Math.atan2(u.y-e.y,u.x-e.x);
 if(u.hor)u.hor.hp=Math.min(u.hor.hp,1);else if(u.m)u.hh=Math.min(u.hh,1);
 u.blk=0;dmgTo(u,30,e,{dt:'p',ac:1,hz:1});
 if(!u.dead)dmgTo(u,26,e,{dt:'p',hz:0});
 if(!u.dead&&(u.hor||u.m))desmonta(u);
 u.cr=B.t+1.9;if(!u.dead)u.stun=Math.max(u.stun,1.05);u.vx*=.15;u.vy*=.15;u.enc=0;
 polvo(u.x,u.y,B.v3?14:11,'#d8b490',1.7);polvo(e.x,e.y,B.v3?6:5,'#d8b490',1.2);
 if(!B.sim){snd('estrellon',Math.max(vol(u),.45));snd('relincho',vol(u))}B.shake=Math.max(B.shake,u.pl?13:8);
 letra(u,muro?(u.pl?'¡Contra el muro!':'¡Choca con el muro!'):(u.pl?'¡Contra las picas!':'¡Se estrella!'),u.pl?'#ff9d86':'#ffd9b0');
 e.vx-=Math.cos(at)*40;e.vy-=Math.sin(at)*40;pavorCarga(u,u.x,u.y)}

/* ---------- la fila: puestos estables, relevo de heridos y quiebre por moral ---------- */
/* el que está herido o agotado en primera línea baja y sube uno fresco de atrás */
function relevo(){if(!B||B.over)return;const G=new Map();
 for(const u of B.u){const tk=u.k&&T[u.k];if(u.dead||u.rout||u.pl||u.m||u.hor||u.mur||!tk||tk.rng||tk.hero||tk.jefe||u.n)continue;const q=u.sq||(B.grp[u.side]&&B.grp[u.side][u.g]);if(!q||q.o=='cargar')continue;const key=u.sq||(u.side+'|'+u.g);let L=G.get(key);if(!L)G.set(key,L=[]);L.push(u)}
 for(const L of G.values()){const n=L.length;if(n<4)continue;L.sort((a,b)=>a.si-b.si);for(const u of L)u.so??=u.id;const nf=Math.max(1,Math.ceil(n/2)),nr=Math.max(1,Math.ceil(n/3));let fi=-1,ri=-1;
  for(let i=0;i<nf;i++){const u=L[i];if(u.hp<u.max*.6||u.stun>0||(u.fat!=null&&u.fat<34)||u.sta<24){if(fi<0||u.hp/u.max<L[fi].hp/L[fi].max)fi=i}}
  if(fi<0)continue;
  for(let i=n-1;i>=n-nr;i--){const u=L[i];if(u.hp>u.max*.82&&!(u.stun>0)&&(u.fat==null||u.fat>55)&&u.sta>45){if(ri<0||u.hp/u.max>L[ri].hp/L[ri].max)ri=i}}
  if(ri<0||ri<=fi)continue;const a=L[fi],b=L[ri];if((a.rel||0)>B.t-.3||(b.rel||0)>B.t||(a._baja22||0)>B.t||(b._sube22||0)>B.t)continue;
  const t0=a.so;a.so=b.so;b.so=t0;const s0=a.si;a.si=b.si;b.si=s0;a.rel=B.t+(B.v3?2.5:1.8);a.st='idle';a.t=0;a.fin=0;a.rs=0;a.at=null;a.hold=0;a.tg=null;a.cd=Math.max(a.cd,.85);a._baja22=B.t+1.1;a._sube22=0;b.cd=0;b.st='idle';b.t=0;b.rs=0;b.at=null;b.blk=0;b._sube22=B.t+.9;b._baja22=0;
  if((capCerca(a)||capCerca(b))&&!(B._cv22||0)>B.t){B.mor[a.side]=Math.min(110,B.mor[a.side]+1);if(!B.sim){snd('arenga',.35);letra(a,'¡Ánimo!','#ffe2a0')}B._cv22=B.t+4}
  if(!B.sim){if(a.pl||rnd()<.18)letra(a,'Toma resuello','#e8dcc8');if(b.pl||rnd()<.18)letra(b,'¡A la fila!','#ffe2a0');if(rnd()<.22)snd('paso',.12)}}}
/* capitán, portaestandarte o compañero con nombre vivo cerca: sostiene a los que lo ven */
function capCerca(u){const r=B.v3?540:310;for(const o of B.u){if(o==u||o.dead||o.rout||o.side!=u.side)continue;if(!(o.pl||o.n||o.k&&T[o.k]&&(T[o.k].jefe||T[o.k].con=='mando')))continue;if(hyp(o.x-u.x,o.y-u.y)<r)return 1}return 0}
/* moral con la que cada cual decide si aguanta: su valor, lo que ve, su capitán y la presión del flanco */
function mQuiebre(u){const t=u.k&&T[u.k]||{};return B.mor[u.side]+(t.p||3)*2.4+(B.wall?.def==u.side?14:0)-(u.mie||0)-(RH()?0:(u.fl||0)*.9)-(u.fat<25?4:0)-(B.fla[u.side]||0)*1.15-(u.espalda||0)+(capCerca(u)?6:0)}
/* un soldado se rompe: suelta el puesto y corre hacia su borde; los de al lado lo ven y pueden seguirle */
function seRompe(u){u.rout=1;u.st='idle';u.kd=0;u.rel=0;u.mur=0;u.tg=null;u.sl=null;u._baja22=0;u._sube22=0;u.mie=Math.max(u.mie||0,8);u._rv22=(B.t||0)+4}
function huye(u){if(!u||u.dead||u.pl||u.rout)return false;const t=u.k&&T[u.k];if(!t||t.hero||t.jefe||u.n||LOCO(t.con))return false;seRompe(u);if(B.tp!='arena'&&B.tp!='instruccion')desbandada(u);return true}
function desbandada(u){const r=B.v3?340:215;let n=0;const rotos=[u];
 if(!B.sim&&!(B.hT>B.t)){B.hT=B.t+.65;snd('huida',Math.max(vol(u),.22));B.shake=Math.max(B.shake||0,7)}
 if(!B.sim&&!B['avd'+u.side]){B['avd'+u.side]=1;aviso(u.side?'El enemigo se desbanda':'¡Se desbandan los tuyos!')}
 for(const o of B.u){if(o==u||o.dead||o.side!=u.side||o.rout||o.pl)continue;const t=o.k&&T[o.k];if(t&&(t.hero||t.jefe||LOCO(t.con))||o.n)continue;const dx=o.x-u.x,dy=o.y-u.y;if(Math.abs(dx)>r*1.3||Math.abs(dy)>r*1.3)continue;const d=hyp(dx,dy),mismo=(o.sq&&o.sq===u.sq)||(o.g==u.g&&o.side==u.side);if(d>(mismo?r*1.3:r))continue;
     o.fl=Math.min(24,(o.fl||0)+(mismo?8:4));const m=mQuiebre(o)-9;if(m<54&&rnd()<cl((54-m)/54,0,.78)*(mismo?.42:.16)){seRompe(o);n++;rotos.push(o);if(!B.sim&&n<=2&&rnd()<.55)letra(o,pick(['¡Huyo!','¡Sálvate tú!','¡No aguanto más!']),'#fff3df')}else if(!B.sim){o.stun=Math.max(o.stun||0,.22)}}
 if(!B.sim&&rotos.length>=4){const cand=rotos.filter(o=>!o.dead&&o.rout&&(o.es&&(typeof o.es=='object'?o.es.hp>0:o.es>0)));if(cand.length){const v=pick(cand);if(v.es&&typeof v.es=='object'){v.es.hp=0;v.es=null}else v.es=0;if(v.A)v.A=Object.assign({},v.A,{s:null});if(v.A0)v.A0=Object.assign({},v.A0,{s:null});letra(v,'¡Escudo al suelo!','#ff9d86');v._desarmado22=1}}
 if(!B.sim&&rnd()<.65)letra(u,pick(['¡Huyo!','¡Se rompen!','¡Atrás!']),'#fff3df')}
/* cada 0,4 s: la presión del flanco, los que ya no pueden más y los grupos que se deshacen a la vez */
function quiebre(){if(!B||B.over||B.tp=='arena'||B.tp=='instruccion')return;
 for(const u of B.u)u.espalda=(u.espalda||0)*.86;
 B.fla=B.fla.map(v=>v*.9);for(const s of[0,1])if(B.fla[s]>4.5&&!(B.flt[s]>B.t)){B.flt[s]=B.t+20;B.mor[s]-=9;for(const o of B.u)if(o.side==s&&!o.dead&&!o.rout&&!o.pl)o.fl=Math.min(22,(o.fl||0)+5);aviso(s?'Los cogéis por el flanco y se descomponen':'¡Os entran por el flanco!');if(!s)snd('cuerno',.5)}
 for(const u of B.u){if(u.dead||u.pl||u.rout||!u.k)continue;const t=T[u.k];if(!t||t.hero||t.jefe||u.n||LOCO(t.con))continue;const m=mQuiebre(u);
  if(m<30&&rnd()<(30-m)/30*.2){huye(u);if(!B['av'+u.side]){B['av'+u.side]=1;aviso(u.side?'El enemigo empieza a romper filas':'Los tuyos vacilan. Usa la arenga')}}
  else if(m<42&&(u.mie||0)>8&&rnd()<(42-m)/42*.06)huye(u)}
 for(const s of[0,1]){if(B.mor[s]>=34)continue;const L=B.u.filter(u=>u.side==s&&!u.dead&&!u.rout&&!u.pl&&u.k&&T[u.k]&&!T[u.k].hero&&!T[u.k].jefe&&!u.n&&!LOCO(T[u.k].con));if(L.length<2)continue;const pr=cl((34-B.mor[s])/34,0,1)*cl(L.length/14,.12,.55)*.55;if(rnd()<pr){const u=pick(L);if(huye(u)&&!B['av'+s]){B['av'+s]=1;aviso(s?'El enemigo empieza a romper filas':'Los tuyos vacilan. Usa la arenga')}}}}
/* 22-motor: grupo sin quien lo mande: miran, reculan y la moral baja */
function sinMando22(){if(!B||B.over||B.tp=='arena'||B.tp=='instruccion')return;B._sm22=B._sm22||{};B._sm22d=B._sm22d||{};B._sm22n=B._sm22n||{};
 for(const s of[0,1])for(const g of['inf','arc','cab']){
  const L=B.u.filter(u=>!u.dead&&!u.rout&&u.side==s&&u.g==g&&!u.mur);if(L.length<2)continue;
  const k=s+'|'+g,conMando=L.some(u=>u.pl||u.n||(u.k&&T[u.k]&&(T[u.k].jefe||T[u.k].con=='mando')));
  if(conMando){(B._sm22h??={})[k]=1;if(B._sm22d[k]&&!(B._sm22r?.[k]>B.t)){B._sm22d[k]=0;B._sm22n[k]=0;B._sm22r=(B._sm22r||{});B._sm22r[k]=B.t+10;B.mor[s]=Math.min(110,B.mor[s]+1);if(!B.sim){snd('arenga',.22);const u=L.find(o=>!o.pl&&!o.dead);if(u)letra(u,'¡Con el capitán!','#ffe2a0')}}continue}
   if(!B._sm22h?.[k]||(B._sm22[k]||0)>B.t)continue;/* solo si tenían quien mandara y ha caído */B._sm22[k]=B.t+14;B._sm22d[k]=1;B._sm22n[k]=(B._sm22n[k]||0)+1;
   B.mor[s]=cl(B.mor[s]-1,0,110);
   const _cx22=L.reduce((v,u)=>v+u.x,0)/L.length,_cy22=L.reduce((v,u)=>v+u.y,0)/L.length;if(!B.sim)B.fx.push({x:_cx22,y0:_cy22,z0:0,y:_cy22-76,vx:0,vy:-14,t:2.6,s:'¡Sin quien mande!',c:'#f0d9a8'});
   const q=B.grp&&B.grp[s]&&B.grp[s][g],c=centro(s?0:1);let a=s?0:PI;
  if(c&&q){const cx=L.reduce((v,u)=>v+u.x,0)/L.length,cy=L.reduce((v,u)=>v+u.y,0)/L.length;a=Math.atan2(cy-c[1],cx-c[0]);q.x=cl(q.x+Math.cos(a)*38,60,B.w-60);q.y=cl(q.y+Math.sin(a)*38,90,B.h-60)}
  if(!B.sim){if(typeof SFX!='undefined'&&!SFX.duda22)SFX.duda22=v=>{for(let i=0;i<3;i++)tone(R(280,420)+i*30,.12,.028*v,'sine',R(180,260),i*.09,.04);hiss(.18,.04*v,900,.02,2.5)};snd('duda22',.32);B.shake=Math.max(B.shake||0,1.5)}
  let n=0;for(const u of L){if(u.pl)continue;u.stun=Math.max(u.stun||0,.35);u.hold=Math.max(u.hold||0,.35);u.a=a+(n%2?-.55:.55);u.tg=null;u.st='idle';u._duda22=B.t+1.1;n++;if(n<=2&&!B.sim)letra(u,pick(['¿Y ahora?','¡Sin mando!','¿A quién seguimos?']),'#d7d0c4')}
  if(!B.sim&&B._sm22n[k]>=2){const u=L.find(o=>!o.pl&&!o.dead);if(u){letra(u,pick(['¡Aquí, mi capitán!','¡Que alguien mande!','¡Dadnos guía!']),'#ffe8b0');snd('grito',.28);B.shake=Math.max(B.shake||0,3)}}
 }}
/* 22-motor: diezma: tres bajas seguidas de un bando hunden el ánimo de la fila */
function diezma22(){if(!B||B.over||B.tp=='arena'||B.tp=='instruccion')return;
 if(!B._dz22)B._dz22={prev:null,lost:[0,0],until:[0,0],cd:[0,0]};
 const d=B._dz22,now=B.t||0,cur=[0,0];
 for(const u of B.u)if(u.k&&T[u.k]&&!u.dead&&!u.rout&&!u.pl&&!u.mur)cur[u.side]++;
 if(!d.prev){d.prev=cur;return}
 for(const s of[0,1]){
  const dl=Math.max(0,(d.prev[s]||0)-cur[s]);
  if(d.until[s]<now){d.lost[s]=0;d.until[s]=now+5}
  d.lost[s]+=dl;
  if(d.lost[s]<3||d.cd[s]>now)continue;
  const L=B.u.filter(u=>u.side==s&&!u.dead&&!u.rout&&!u.pl&&u.k&&T[u.k]&&!T[u.k].hero&&!T[u.k].jefe&&!u.n);
  if(!L.length)continue;
  d.cd[s]=now+14;d.lost[s]=0;
  B.mor[s]=cl(B.mor[s]-1,0,110);
  const c=L[Math.floor(L.length/2)]||L[0];
  for(let i=0;i<Math.min(4,L.length);i++){const u=L[i];u.stun=Math.max(u.stun||0,.3);u.hold=Math.max(u.hold||0,.3);u._duda22=now+1.1;if(!B.sim&&i<2)letra(u,pick(['¡Caen como moscas!','¡No quedan muchos!','¡Esto es la muerte!']),'#ffb9a0')}
  if(!B.sim){B.fx.push({x:c.x,y0:c.y,z0:0,y:c.y-78,vx:0,vy:-16,t:2.2,s:'¡Los diezman!',c:'#ffb9a0'});snd('duda22',.4);B.shake=Math.max(B.shake||0,3)}
 }
 d.prev=cur;
}

function reagrupe22(side,c,q){
 if(!B||B.sim)return;
 B._rg22cd=B._rg22cd||[0,0];
 if((B._rg22cd[side]||0)>B.t)return;
 B._rg22cd[side]=B.t+8;
 if(typeof SFX!='undefined'&&!SFX.tambor22)SFX.tambor22=v=>{let t=0;for(let i=0;i<5;i++){tone(72+i*6,.09,.09*v,'triangle',45,t);hiss(.05,.05*v,220+i*20,t,1.4);t+=.085}};
 snd('tambor22',.38);
 const cx=q?q.x:(c?c.x:0),cy=q?q.y:(c?c.y:0);
 if(c)B.fx.push({x:c.x,y0:c.y,z0:0,y:c.y-82,vx:0,vy:-14,t:2.2,s:'¡Cerrad filas!',c:'#ffe8a8'});
 if(c)letra(c,'¡Cerrad filas!','#ffe8a8');
 let n=0;
 for(const o of B.u){
  if(n>5||o.side!=side||o.dead||o.rout||o.pl)continue;
  const dx=cx-o.x,dy=cy-o.y,d=hyp(dx,dy);
  if(d<40||d>220)continue;
  o.x+=dx*.12;o.y+=dy*.12;o.hold=Math.max(o.hold||0,.18);
  if(n<2)letra(o,pick(['¡Fila!','¡Cerrad!']),'#ffe2a0');
  n++;
 }
 B.shake=Math.max(B.shake||0,1.5);
}
function ai(u,dt){const t=T[u.k];u.re-=dt;u.cd-=dt;u.blk=Math.max(0,u.blk-dt);if(u.stun>0){u.stun-=dt;return[0,0]}
  if(u.rout){u.mur=0;const _ld=B.u.find(o=>o!=u&&o.side==u.side&&!o.dead&&!o.rout&&(o.jefe||o.n||o.pl||o.k&&T[o.k]&&(T[o.k].jefe||T[o.k].con=='mando'))&&hyp(o.x-u.x,o.y-u.y)<(B.v3?160:110));if(_ld&&!(u._grito22>B.t)){u._grito22=B.t+6;u.rout=0;u.st='idle';u.tg=null;u.sl=null;u.rel=0;u.mie=0;u.cd=0;u.blk=.45;u.hold=.35;u.a=Math.atan2(_ld.y-u.y,_ld.x-u.x);if(!B.sim){snd('grito',.32);letra(_ld,pick(['¡Vuelve, cobarde!','¡A la fila!','¡No huyas!']),'#ffe2a0');letra(u,pick(['¡Vuelve la línea!','¡De nuevo!']),'#ffe2a0')}B.mor[u.side]=Math.min(110,B.mor[u.side]+1);u._rv22=B.t+18;u._sube22=B.t+1.1;B.shake=Math.max(B.shake||0,2);const q=B.grp[u.side]&&B.grp[u.side][u.g];reagrupe22(u.side,_ld,q);if(q){u.a=Math.atan2(q.y-u.y,q.x-u.x)}return[Math.cos(u.a)*u.spd*1.25,Math.sin(u.a)*u.spd*1.25]}const w=B.wall;if(w&&(u.side?1:-1)*(w.x-u.x)>0&&B.v3){const[X,Y]=ruta3(u,u.side?w.x+900:w.x-900,u.y);u.a=Math.atan2(Y-u.y,X-u.x);return[Math.cos(u.a)*u.spd*1.05,Math.sin(u.a)*u.spd*1.05]}const q=B.grp[u.side]&&B.grp[u.side][u.g],c=B.u.find(o=>o.side==u.side&&!o.dead&&!o.rout&&(o.jefe||o.n||o.pl||o.k&&T[o.k]&&(T[o.k].jefe||T[o.k].con=='mando')));if((u._rv22||0)<B.t&&q&&c&&(B.n[u.side]||0)>2){u.rout=0;u.st='idle';u.tg=null;u.sl=null;u.rel=0;u.mie=0;u.cd=0;u.a=Math.atan2(q.y-u.y,q.x-u.x);if(!B.sim){snd('arenga',.3);snd('paso',.12);snd('cuerno',.12);if(rnd()<.5)snd('grito',.18);letra(u,pick(['¡Vuelve la línea!','¡De nuevo!']),'#ffe2a0');letra(c,'¡Firmes!','#ffe2a0');polvo(u.x,u.y,B.v3?5:4,'#d8b490',.9)}B.mor[u.side]=Math.min(110,B.mor[u.side]+2);u._rv22=B.t+18;u._sube22=B.t+1.1;u.blk=.35;B.shake=Math.max(B.shake||0,2.5);reagrupe22(u.side,c,q);return[Math.cos(u.a)*u.spd*1.18,Math.sin(u.a)*u.spd*1.18]}u.a=u.side?0:PI;return[(u.side?1:-1)*u.spd*1.06,Math.sin(u.id+B.t)*14]}
 if(u.re<=0||!u.tg||u.tg.dead){u.re=R(.28,.55);u.tg=blancoE(u)}const e=u.tg;if(!e)return[0,0];
 const dx=e.x-u.x,dy=e.y-u.y,d=hyp(dx,dy)||1,ea=Math.atan2(dy,dx),em=e.m||e.hor;
 if(u.st=='wind'){u.t-=dt;u.a=ea;
  if(e.pl&&!u.m&&!u.rs&&u.t>.1){const ed=estiloU(u);if(ed.biso&&!(u.flT>B.t)&&(e.st=='hit'||e.hold>.15&&e.hold<.95)&&rnd()<dt*10){/* el novato se arrepiente a medio amago */u.fin=0;u.nf=0;u.st='idle';u.cd=Math.max(u.cd,R(.18,.4));u.flT=B.t+R(1.6,2.8);u.dudT=Math.max(u.dudT||0,B.t+ed.rsp*R(.8,1.2));if(rnd()<.5)letra(u,pick(['¡Espera!','¡Cuidado!','¿Qué haces?']),'#fff3df');return[0,0]}}
  if(u.fin&&u.t<=u.fin&&!u.rs){/* finta: amaga y vuelve a empezar */u.fin=0;u.nf=1;u.st='idle';const ed=e.pl&&!u.m?estiloU(u):null;u.cd=ed?R(.04,.13)+ed.dud*.16:R(.08,.24);if(ed){u.ld=u.ld?-u.ld:(rnd()<.5?-1:1);u.ladoT=B.t+ed.lado*R(.55,.95);if(!ed.biso&&rnd()<.3)letra(u,pick(['¡Amago!','¡Finta!']),'#ffd0c0')}else u.ld=-u.ld||1;return[0,0]}
  if(u.t<=0){u.nf=0;u.st='hit';u.t=.22;if(u.rs){u.am--;const pr=t.pr,v=pr=='virote'?920:MANO[pr]||720,T0=d/v/B.E.fa,er=(pr=='virote'?.05:u.k=='tirador'||t.hero?.045:.075)*(1.24-.44*Math.min(1,u.per))*(u.m?1.25:1)/B.vis*(B.v3?1.15+d/2200:1);tirar(u,e.x+e.vx*T0*(.68+.32*Math.min(1,u.per)),e.y+e.vy*T0*(.68+.32*Math.min(1,u.per)),u.dmg,{v,er,pr,tz:B.v3?zU(e)+(e.m||e.hor?R(44,84):R(26,54)):0});u.cd=t.cd*R(.85,1.25)}else{const sp=hyp(u.vx,u.vy)/u.spd,f=u.m?1+.5*sp:1,ac=t.ac&&em?1:0;daGolpe(u,u.dmg*fuelle(u)*flojo(u)*(t.rng&&!MANO[t.pr]?.42:1)*f*(ac?1.5:1),u.reach+8,t.con=='barre'?1.5:u.m?1.1:.85,t.con=='barre'?3:1,{mg:t.con=='mangual'?1:0,dt:t.rng?'c':t.dt,ac,rom:t.con=='quiebra'?3.4:t.k.w=='hacha'?1.8:1,qb:t.con=='quiebra'?1:0,ac2:t.con=='acecha'?1:0});if(u.m)u.pass=R(.9,1.6);u.cd=t.cd*R(.8,1.3)*(1.14-.32*Math.min(1,u.per))/fuelle(u)*(e.pl&&!u.m?estiloU(u).pres:1);if(u.fat!=null)u.fat-=2.3}}return u.m&&!u.rs?[Math.cos(ea)*u.spd,Math.sin(ea)*u.spd]:u.m?[u.ox||0,u.oy||0]:[0,0]}
 if(u.st=='hit'){u.t-=dt;if(u.t<=0)u.st='idle'}
 if(u.pass>0){u.pass-=dt;return[Math.cos(u.pa??u.a)*u.spd,Math.sin(u.pa??u.a)*u.spd]}
 /* a galope el jinete se lanza de frente: si hay picas o muro, se estrella; solo los que van al paso se frenan y se apartan */if(RH()&&u.m&&!(t.rng&&u.am>0)&&!((u.reh||0)>B.t)&&d<420&&hyp(u.vx,u.vy)<u.spd*.55){const pc=picaDelante(u,u.hd??u.a,B.v3?190:100);if(pc){if(rnd()<.7){planta(u);u.pass=R(.9,1.6);u.pa=ea+(rnd()<.5?-1:1)*R(1.7,2.4);return[Math.cos(u.pa)*u.spd,Math.sin(u.pa)*u.spd]}u.reh=B.t+1.5}}
 // defensa
 const cerca=zD(u,e)<72,pl0=e.pl&&!e.bow,am=e.st=='wind'&&!e.rs||pl0&&e.hold>.1;if((t.bl||u.per>.45)&&u.st=='idle'&&am&&cerca&&d<e.reach0+50){if(u.blk<=0){if(rnd()<(Math.max(t.bl||0,.1)+u.per*.42)*dt*9){u.blk=R(.4,.75);u.gd=pl0?(rnd()<.38+u.per*.45?e.gesto:habP()):null;u.pac=R(.5,1)+u.per*.9;u.a=ea}}else if(pl0&&(u.pac-=dt)>0){/* aguanta la guardia y la mueve si cambias de lado */u.blk=Math.max(u.blk,.16);if(e.gesto!=u.gd&&rnd()<u.per*dt*3)u.gd=e.gesto}else if(pl0&&u.per>.35)u.cd=Math.min(u.cd,.06)}
 if(e.pl&&cerca&&u.per>.22&&d<u.reach+46&&(e.st=='hit'||e.cd>.12&&e.hold<=0||e.stun>0))u.cd-=dt*u.per*2.3;
 /* patada a quien se esconde detrás del escudo */if(e.pl&&!em&&!u.m&&cerca&&u.st=='idle'&&u.per>.3&&e.blk>(u.per>.7?.6:1)&&d<60*B.E.al&&!((u.pk||0)>B.t)&&fichaDuelo(u,e)&&rnd()<u.per*dt*2.6){u.pk=B.t+R(3.5,6.5);u.st='hit';u.at='patada';u.t=.26;u.a=ea;u.cd=Math.min(u.cd,.22);u.blk=0;snd('patada',vol(u));e.blk=0;e.stun=Math.max(e.stun,.42);e.vx+=Math.cos(ea)*190;e.vy+=Math.sin(ea)*190;B.shake=Math.max(B.shake,6);if(B.v3)sacude3(e,dx,dy,7);return[0,0]}
 const misma=!B.wall||(u.x<B.wall.x)==(e.x<B.wall.x)||B.wall.gaps.some(q=>u.y>q[0]&&u.y<q[1]&&e.y>q[0]-20&&e.y<q[1]+20),tiro=t.rng&&u.am>0&&!(B.alto&&!u.side),inR=d<u.reach+(em&&!u.m?(t.ac?56:68):0)&&zD(u,e)<72;
  if(inR&&!u.mur&&u.cd<=0&&misma&&(!tiro||d<74)&&fichaDuelo(u,e)&&!((u._baja22||0)>B.t)){const ed=e.pl&&!u.m?estiloU(u):null;u.st='wind';u.rs=0;u.blk=0;u.at=null;u.t=u.m?.18:Math.max(.24,(t.hero?.32:.41-Math.min(.1,u.per*.1))*(u.per>.32?R(.84,1.32):1));u.fin=!u.m&&!u.nf&&(e.pl||rnd()<.25)&&rnd()<(ed?ed.am:(u.per-.28)*.45)?u.t*.5:0;u.a=u.pa=ea;return[0,0]}
 /* arquero a caballo: gira alrededor y dispara al galope */if(tiro&&u.m&&!u.mur){const r=(B.v3?620:290),k=cl((d-r)/r,-1,1);if(u.x<90||u.x>B.w-90||u.y<130||u.y>B.h-90){if(!(u.lt>B.t)){u.lt=B.t+2.5;u.ld=-(u.ld||1)}}const a=ea+(u.ld||1)*(PI/2-k*1.15);u.ox=Math.cos(a)*u.spd*.86;u.oy=Math.sin(a)*u.spd*.86;u.a=ea;if(u.cd<=0&&d<t.rng*B.vis*B.E.fr&&d>70&&fichaDuelo(u,e)){u.st='wind';u.rs=1;u.t=.55}return[u.ox,u.oy]}
 /* los tiradores con oficio no se dejan alcanzar */if(tiro&&!u.mur&&u.per>.3&&!em&&d<215*B.E.al&&d>62&&u.cd>.5&&misma&&u.x>70&&u.x<B.w-70){u.a=ea+PI;return[-Math.cos(ea)*u.spd*.95,-Math.sin(ea)*u.spd*.95]}
 if(tiro&&d<t.rng*B.vis*B.E.fr*(u.mur?1.15:1)&&(d>=74||u.mur||zD(u,e)>72)){u.a=ea;if(u.cd<=0&&fichaDuelo(u,e)){u.st='wind';u.rs=1;u.t=t.pr=='virote'?.5:.62}return[0,0]}
 if(u.mur){u.a=ea;return[0,0]}{const r=conducta(u,t,e,d,ea);if(r)return r}const G0=u.sq||B.grp[u.side][u.g],or=LOCO(t.con)||u.side&&t.rng&&u.am<=0?'cargar':u.sq?ordE(u.sq):G0.o,muro=G0.f=='muro'&&or!='cargar';let gx=e.x,gy=e.y,hold=false;
 const lim=u.sq?.ret||G0.ret?60:(or=='aguantar'?(muro?70:125):or=='seguir'?150:or=='avanzar'?200:1e9)*(B.v3?1.7:1);if(or!='cargar'&&(d>lim||!misma)){hold=true;if(u.sq)[gx,gy]=sitioE(u.sq,u.si,u.sn);else{const[ox,oy]=puesto(G0.f,u.si,u.sn),D=u.side?-1:1;let ax=G0.x,ay=G0.y;if(or=='seguir'&&P&&!P.dead){ax=P.x+(B.v3?(u.g=='inf'?-90:u.g=='arc'?-250:-60):u.g=='inf'?70:u.g=='arc'?-70:-30);ay=P.y}if(u.g=='cab'&&G0.f=='linea'&&u.sn>2){gx=ax+ox*D;gy=ay+(oy<0?-1:1)*(B.v3?430:230)+oy*.8}else{gx=ax+ox*D;gy=ay+oy}}gx=cl(gx,30,B.w-30);gy=cl(gy,B.v3?30:84,B.h-14)}
 /* duelo a pie contra el capitán: medir la distancia, rodear, amagar y entrar cuando toca */
  if(!hold&&e.pl&&!u.m&&!u.mur&&misma&&zD(u,e)<72&&d<cl(u.reach*3.6,280,420)&&(!tiro||d<74)){if((u._baja22||0)>B.t){u.a=ea;return[-Math.cos(ea)*u.spd*.42,-Math.sin(ea)*u.spd*.42]}const vd=dueloAI(u,t,e,d,ea,misma,dt);if(vd)return vd}
  if(u.sl!=null&&e.pl&&!hold&&misma&&!u.m&&d<620&&d>u.reach){/* a por el flanco o la espalda del capitán */const a0=ea+PI,da=adiff(u.sl,a0),a1=a0+cl(da,-.75,.75),r=Math.abs(da)>.5?Math.max(u.reach*1.15,Math.min(d*.8,u.reach*2.6)):u.reach*.7;gx=e.x+Math.cos(a1)*r;gy=e.y+Math.sin(a1)*r}else if(!hold&&misma&&!u.m&&!tiro&&d<420&&d>u.reach){/* rodear: cada cual busca su sitio alrededor del rival */const n=((u.id*7)%9-4)*(B.v3?17:12)*Math.min(1,(d-u.reach)/90+.35);gx+=-dy/d*n;gy+=dx/d*n}
  const[X,Y]=ruta(u,gx,gy),D=hyp(X-u.x,Y-u.y);if(hold&&D<9){u.a=u.sq?(d<200?ea:u.a+cl(adiff(u.sq.pa,u.a),-.3,.3)):Math.abs(dx)>40?(dx>0?0:PI)+cl(dy/Math.abs(dx),-.6,.6)*(dx>0?1:-1):ea;if(muro&&u.es>0&&d<520*B.E.fd)u.blk=.2;return[0,0]}
  /* juego de pies: entra a pegar, sale mientras se recupera y gira buscando hueco */if(!hold&&misma&&!u.m&&!tiro&&cerca&&d<u.reach*1.65&&(e.pl||u.per>.5)){if((u._baja22||0)>B.t){u.a=ea;return[-Math.cos(ea)*u.spd*.35,-Math.sin(ea)*u.spd*.35]}if(!((u.lt||0)>B.t)){u.lt=B.t+R(.6,1.5);u.ld=rnd()<.28?0:rnd()<.5?-1:1}let ld=u.ld,q=Math.min(1,u.per+.2);if(u.sl!=null&&e.pl){const da=adiff(u.sl,ea+PI);if(Math.abs(da)>.35){ld=da>0?-1:1;q*=1.5}}const lj=u.reach*(u.cd>.2?1+.2*u.per:.7),f=d>lj+7?1:d<lj-9?-1:0,sp=u.spd*(u.blk>0?.45:1);u.a=ea;return[(Math.cos(ea)*f*.74-Math.sin(ea)*ld*.5*q)*sp,(Math.sin(ea)*f*.74+Math.cos(ea)*ld*.5*q)*sp]}
  if(!hold&&misma&&!u.m){if(d<u.reach*.72){u.a=ea;return u.cd>.35&&d<u.reach*.5?[-Math.cos(ea)*u.spd*.4,-Math.sin(ea)*u.spd*.4]:[0,0]}}
  if(B.v3&&u.es>0&&u.blk<=0&&u.st=='idle'&&d>230&&(u.fl3||0)>B.t)u.blk=.5;const a=Math.atan2(Y-u.y,X-u.x);u.a=u.blk>0||d<130?ea:a;const _sube22=(u._sube22||0)>B.t,_baja22=(u._baja22||0)>B.t;const v=u.spd*(REAL()&&!u.m&&u.hp<u.max*.35?.8:1)*(hold?cl(D/40,.3,u.sq?1.05:muro?.62:1.05):1)*(u.blk>0?(B.v3&&d>230?.86:.45):1)*(_sube22?1.18:1)*(_baja22?.72:1);if(_sube22&&hold&&D>10)u.a=a;return[Math.cos(a)*v,Math.sin(a)*v]}

/* en realista, las heridas restan fuerza y la armadura pesa */
const malH=u=>(REAL()&&u.hp<u.max*.35?.84:1)*flojo(u),pesoH=u=>(REAL()?(u.hp<u.max*.35?.84:1)*(1-cl((u.arm-14)*.0055,0,.15)):1)*cojo(u);
function player(u,dt){u.cd-=dt;u.t-=dt;u.stun=Math.max(0,u.stun-dt);if(u.st=='hit'&&u.t<=0)u.st='idle';let kx=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0)+joy.x,ky=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0)+joy.y;const l=hyp(kx,ky);if(l>1){kx/=l;ky/=l}
 const w=g(S.eq.arma),bw=g(S.eq.arco),atk=ptr.l&&u.stun<=0,bl=(ptr.r||K.shift)&&u.stun<=0,px=(ptr.x-W/2)/Z+cam.x,py=(ptr.y-HV/2)/Z+cam.y,ch=u.hor?62:36;let ax=px,ay=py+ch;
 if(touch){const e=near(u,u.bow?720:260);if(e){const D=hyp(e.x-u.x,e.y-u.y),T0=u.bow?D/760:0;ax=e.x+e.vx*T0*.8;ay=e.y+e.vy*T0*.8;u.a=Math.atan2(ay-u.y,ax-u.x)}else if(l>.2){u.a=Math.atan2(ky,kx);ax=u.x+Math.cos(u.a)*420;ay=u.y+Math.sin(u.a)*420}}else u.a=Math.atan2(ay-u.y,ax-u.x);
 u.blk=bl&&!atk&&u.cd<.1&&!u.bow?u.blk+dt:0;const des=u.sta<12,v=(u.hor?u.hor.spd*(u.esp>0?1.32:1):u.spd*(des?.8:1)*pesoH(u)),sp=hyp(u.vx,u.vy);u.esp=Math.max(0,(u.esp||0)-dt);
 u.sta=Math.min(u.smax,u.sta+dt*(u.blk>0?5:u.hold>0?4:17)*(REAL()?.78:1));const fz=(1+S.sk.fuerza*.07+(S.prof[PROF[w.w]]||0)*.004)*corta(),ago=(des?.62:1)*malH(u);u.reach0=u.reach=w.reach;
 if(atk&&u.cd<=0&&(!u.bow||u.arr>0)){u.hold+=dt;if(u.hor&&!u.bow&&w.w=='lanza'&&sp>v*.55)for(const e of foesOf(u)){const d=hyp(e.x-u.x,e.y-u.y);if(d<104&&Math.abs(adiff(Math.atan2(e.y-u.y,e.x-u.x),u.a))<.45){dmgTo(e,w.dmg*fz*(1.3+(1.5+S.sk.monta*.08)*sp/v),u,{dt:'p',rom:3});letra(e,'¡Embestida!','#a9e0dd');u.hold=0;u.cd=.8;u.st='hit';u.at='punta';u.t=u.t0=.26;u.sta-=10;B.shake=7;break}}}
 else if(!atk&&u.hold>0){const p=Math.min(u.hold,1);if(u.bow){u.arr--;const rec=bw.rec,dr=rec?1:cl(u.hold/.75,.2,1),D=hyp(ax-u.x,ay-u.y),er=(rec?.02:.012+(1-dr)*.11)*(u.hor&&sp>60?2.2:1)*(1-S.sk.tiro*.06);tirar(u,ax,ay,bw.dmg*(.35+dr*.75)*(1+S.sk.tiro*.08+(S.prof.Tiro||0)*.004),{v:bw.vel*(.55+dr*.45),er:Math.max(.006,er),pr:bw.w=='ballesta'?'virote':bw.w=='venablo'?'venablo':'flecha'});u.cd=rec||(bw.w=='venablo'?.8:.38);u.at='tiro';u.sta-=4}
  else{const av=l>.3?kx*Math.cos(u.a)+ky*Math.sin(u.a):0,at=w.dt=='p'||av>.55&&w.w!='hacha'&&w.w!='maza'&&p<.7?'punta':p>=.7?'alto':'tajo',hs=u.hor?1+.55*sp/v:1;u.at=at;
   if(at=='punta')golpear(u,w.dmg*(.8+p*.55)*fz*hs*ago,w.reach*(w.dt=='p'?1:1.14),.6,w.dt=='p'?2:1,{dt:'p'});else if(at=='alto')golpear(u,w.dmg*1.55*fz*hs*ago,w.reach+(u.hor?14:0),1,w.big?3:1,{dt:w.dt,rom:(w.rom||1)*2,alto:1});else golpear(u,w.dmg*(.72+p*.6)*fz*hs*ago,w.reach+(u.hor?14:0),w.arc,w.big?5:3,{dt:w.dt,rom:w.rom||1});
   u.cd=w.cd*(at=='alto'?1.25:1)*(des?1.4:1);u.sta-=w.st*(at=='alto'?1.5:1)}u.hold=0;u.st='hit';u.t=u.t0=.24}
 u.sta=Math.max(0,u.sta);
 if(u.stun>0)return[0,0];const s=u.blk>0?.5:u.hold>0&&!u.hor?(u.bow?.45:.72):1;return[kx*v*s,ky*v*s]}
const ACC={
 patada(){const u=P;if(!B||!u||u.dead||u.stun>0)return;if(u.hor){if(u.sta<20||u.esp>0)return;u.esp=1.6;u.sta-=20;snd('casco');return}if(u.sta<14||u.pk>B.t)return;u.pk=B.t+.9;u.sta-=14;u.st='hit';u.at='patada';u.t=u.t0=.24;snd('patada',.6);for(const e of foesOf(u)){const d=hyp(e.x-u.x,e.y-u.y);if(d<56*B.E.al&&zD(u,e)<60&&Math.abs(adiff(Math.atan2(e.y-u.y,e.x-u.x),u.a))<.8){e.blk=0;dmgTo(e,7,u,{pat:1,dt:'g'});e.stun=Math.max(e.stun,e.m?.2:.95);B.tpat=1;break}}},
 montar(){const u=P;if(!B||!u||u.dead)return;if(u.hor){B.cab={x:u.x,y:u.y,hor:u.hor};if(B.v3)baja3(u);u.hor=null;u.A=u.A0;u.vx*=.2;u.vy*=.2;if(!B.v3)u.y+=6}else if(B.cab&&hyp(B.cab.x-u.x,B.cab.y-u.y)<80){u.hor=B.cab.hor;if(B.v3)sube3(u,B.cab);B.cab=null;if(!B.v3)u.A=yo(u.hor);if(!u.es&&!B.v3)u.A=Object.assign({},u.A,{s:null});u.stun=.25}else letra(u,'No hay montura cerca')},
 cambiar(){const u=P;if(!B||!u||u.dead)return;if(S.eq.arco&&(u.bow||u.arr>0)){u.bow=!u.bow;u.hold=0;const w=g(S.eq.arco).w;if(u.bow&&!B.v3){u.Ab=figura(Object.assign({},u.A,{w,s:null}))}snd('pagina')}else letra(u,S.eq.arco?'Sin munición':'No llevas arma a distancia')},
 arenga(){const u=P;if(!B||!u||u.dead||B.ral>B.t)return;B.ral=B.t+45;B.mor[0]=Math.min(110,B.mor[0]+16);for(const e of B.u)if(!e.side&&e.rout&&hyp(e.x-u.x,e.y-u.y)<700*B.E.fd)e.rout=0;B.mor[1]-=5;snd('arenga');letra(u,pick(['¡Conmigo!','¡Por la Cuenca!','¡Ni un paso atrás!','¡Apretad filas!']),'#ffe2a0');B.aren=1.2},
 grupo(v){B.sel=v||Object.keys(GR)[(Object.keys(GR).indexOf(B.sel)+1)%4];pintaOrd()},
 orden(v){if(!B)return;if(B.tp=='instruccion')$('ordw').classList.remove('ordRed');tip1('orden','Pulsa 1 para cargar, 2 para seguirme, 3 para aguantar y 4 para avanzar en orden. Cada grupo obedece por separado.');if(v=='fuego'){B.alto=!B.alto;if(B.alto&&B.grp[0].arc.o=='cargar')B.grp[0].arc.o='aguantar';snd('madera',.5);letra(P,B.alto?'¡Alto el fuego!':'¡Disparad a discreción!','#ffe2a0');return pintaOrd()}const L=B.sel=='todos'?['inf','arc','cab']:[B.sel];if(v=='alli'){/* al punto que miras: la infantería al sitio, los tiradores detrás y la caballería al costado */if(!P||P.dead)return;let m;if(B.v3)m=mira3(130);else if(touch)m={x:P.x+Math.cos(P.a)*320,y:P.y+Math.sin(P.a)*320};else m={x:(ptr.x-W/2)/Z+cam.x,y:(ptr.y-HV/2)/Z+cam.y+36};const a=Math.atan2(m.y-P.y,m.x-P.x),e=B.E.fd,t=L.length>1;for(const k of L){const q=B.grp[0][k],f=t&&k=='arc'?-62*e:0,l=t&&k=='cab'?170*e:0;q.o='aguantar';q.x=cl(m.x+Math.cos(a)*f-Math.sin(a)*l,60,B.w-60);q.y=cl(m.y+Math.sin(a)*f+Math.cos(a)*l,90,B.h-60)}B.mar={x:cl(m.x,60,B.w-60),y:cl(m.y,90,B.h-60),t:B.t+5};B.tord=v;snd('madera',.5);letra(P,'¡Allí!','#ffe2a0');if(touch)$('ordw').classList.remove('ab');return pintaOrd()}for(const k of L){const q=B.grp[0][k];q.o=v;if(v!='cargar'){let x=0,y=0,n=0;for(const u of B.u)if(!u.side&&!u.pl&&!u.dead&&u.g==k){x+=u.x;y+=u.y;n++}if(n){q.x=x/n;q.y=y/n;if(v=='aguantar'&&k=='inf')q.x+=30;if(v=='replegar'){/* paso atrás en orden, de espaldas a su línea */const c=centro(1),a=c?Math.atan2(q.y-c[1],q.x-c[0]):PI,r=430*B.E.fd*.7;q.o='aguantar';q.x=cl(q.x+Math.cos(a)*r,60,B.w-60);q.y=cl(q.y+Math.sin(a)*r,90,B.h-60)}}}}B.tord=v;snd('madera',.5);if(touch)$('ordw').classList.remove('ab');pintaOrd()},
 forma(){const L=B.sel=='todos'?['inf','arc','cab']:[B.sel],k=Object.keys(FM),q=k[(k.indexOf(B.grp[0][L[0]].f)+1)%4];for(const i of L)B.grp[0][i].f=q;pintaOrd()}};
let vinet=0;

/* reparte a los que van a por el jugador: uno de frente y el resto a los lados y a la espalda */
function cerco(){for(const u of B.u)u.sl=null;const p=P;if(!p||p.dead||p.hor)return;const L=[];for(const u of B.u)if(u.side&&!u.dead&&!u.rout&&u.tg==p&&!u.m&&!u.mur&&u.per>.24&&!(T[u.k].rng&&u.am>0)){const d=hyp(u.x-p.x,u.y-p.y);if(d<640)L.push([d,u])}if(L.length<2)return;L.sort((a,b)=>a[0]-b[0]);let x=0,y=0;for(const[,u]of L){x+=u.x-p.x;y+=u.y-p.y}const b=Math.atan2(y,x),O=(L.length==2?[-.95,.95]:[0,1.25,-1.25,2.2,-2.2,PI,.6,-.6]).slice(0,Math.max(2,L.length)).map(o=>b+o);for(const[,u]of L.slice(0,8)){if(!O.length)break;const a=Math.atan2(u.y-p.y,u.x-p.x);let m=9,k=0;O.forEach((s,i)=>{const q=Math.abs(adiff(s,a));if(q<m){m=q;k=i}});u.sl=O.splice(k,1)[0]}}

function tip1(clave,t){if(!S||!t)return;S.tipsC=S.tipsC||{};if(S.tipsC[clave])return;S.tipsC[clave]=1;const e=$('tip');if(!e)return;e.hidden=false;e.textContent=t;setTimeout(()=>e.hidden=true,4000)}

/* ---------- paso de simulación ---------- */
function battleTick(dt0){let dt=dt0;if(B.stop>0){B.stop-=dt0;dt*=.12}if(B.over&&!calm)dt*=.45;B.t+=dt;B.shake=Math.max(0,B.shake-dt0*26);B.aren=Math.max(0,(B.aren||0)-dt0);
 if(B.esq)tickEsq(dt);
  if((B.ti=(B.ti||0)-dt)<0){B.ti=.4;clasifica();if(B.plan!='x'){jefe();jefe2()}const c0=centro(0),c1=centro(1);for(const s of[0,1])for(const k in B.grp[s]){const q=B.grp[s][k],e=s?c0:c1;if(q.o=='avanzar'&&e){const d=hyp(e[0]-q.x,e[1]-q.y),st=(k=='arc'?380:210)*B.E.fd,pa=B.v3?46:30;if(d>st){q.x+=(e[0]-q.x)/d*pa;q.y+=(e[1]-q.y)/d*pa}else if(k!='arc'&&!s)q.o='cargar',pintaOrd()}}
  cerco();if(B.v3&&B.wall)bajan3();if(B.plan!='x'){if(RH()){miedos();recoge()}alfereces()}
  quiebre();relevo();sinMando22();diezma22();}
 for(const u of B.u){if(u.dead)continue;u.reach0??=u.reach;const[gx,gy]=u.pl?B.v3?(TC.on?guiaT(u,dt):player3(u,dt)):player(u,dt):ai(u,dt),m=u.m||u.hor;if(u.dead)continue;if(u.pend&&(u.pend.t-=dt)<=0){const a=u.pend.a;u.pend=null;if(!(u.stun>0&&!u.pl))golpear(...a)}const wt=agua(u.x,u.y)?.58:1,k=1-Math.exp(-dt*(m?2.5:u.stun>0?4:B.v3?7:9));if(m&&B.v3)galope3(u,gx,gy,wt,dt);else{const lf=u.pl||m?1:cojo(u)*(u.fat==null?1:.8+.2*Math.min(1,u.fat/42));u.vx+=(gx*wt*lf-u.vx)*k;u.vy+=(gy*wt*lf-u.vy)*k}const ox=u.x;u.x+=u.vx*dt;u.y+=u.vy*dt;const s=hyp(u.vx,u.vy),ap=u.ph;u.ph+=dt*(m?3+s*.034:1.2+s*.068);u.mv=cl(s/(m?120:52),0,1);if(u.enc>0)u.enc-=dt*1.3;cuerpoU(u,dt,s);if(u.dead)continue;
   if(u.rout&&(u.x<14-B.mg*.96||u.x>B.w-14+B.mg*.96)){u.dead=1;u.huy=1;if(!B.sim){polvo(u.x,u.y,B.v3?9:7,'#d8b490',1.35);if(!B.v3){const cc=B.gnd.getContext('2d'),w=(u.k&&T[u.k]&&T[u.k].k&&T[u.k].k.w)||'espada',A=arma(ALW[w]||w);cc.save();cc.translate(u.x,u.y);cc.rotate((u.id%2?1:-1)*R(.5,1.2));cc.globalAlpha=.82;cc.drawImage(A.c,A.x,A.y,A.w,A.h);cc.restore()}}if(u.r3){sueltaFig(u.r3);u.r3=null}if(u.side)B.rout[u.k]=(B.rout[u.k]||0)+1;refuerzo(u.side);for(const o of B.u)if(o.side!=u.side&&o.tg===u){o.tg=null;o.st='idle'}continue}
  u.x=cl(u.x,18-B.mg,B.w-18+B.mg);u.y=cl(u.y,B.v3?18-B.mg:78,B.h-(B.v3?18-B.mg:8));const w=B.wall,gr=B.v3?46:30;if(w&&Math.abs(u.x-w.x)<gr&&!w.gaps.some(q=>u.y>q[0]&&u.y<q[1])){if(Math.abs(ox-w.x)<gr){const q=w.gaps.reduce((a,b)=>Math.min(Math.abs(b[0]-u.y),Math.abs(b[1]-u.y))<Math.min(Math.abs(a[0]-u.y),Math.abs(a[1]-u.y))?b:a);if(Math.min(Math.abs(q[0]-u.y),Math.abs(q[1]-u.y))<16)u.y=cl(u.y,q[0]+2,q[1]-2);else u.x=w.x+(ox<w.x?-gr:gr)}else u.x=w.x+(ox<w.x?-gr:gr);u.vx=0}if(B.v3)suelo3(u,dt);
  cargaTick(u,dt);
  if(!B.v3&&s>60&&Math.floor(ap/PI)!=Math.floor(u.ph/PI)){if(agua(u.x,u.y))B.fx.push({x:u.x,y:u.y,vx:0,vy:0,t:.7,r:4,on:1});else if(m||rnd()<.25)polvo(u.x-Math.cos(u.a)*10,u.y,1,B.o.kind=='salar'?'#efe4d8':'#d8b490',m?1:.55);if(m&&rnd()<.6)snd('casco',vol(u)*(u.pl?.8:.25))}}
 for(const h of B.sue){h.x+=h.vx*dt;h.y+=h.vy*dt;h.ph+=dt*11}B.sue=B.sue.filter(h=>{const f=B.v3?900:90,q=h.x>-f&&h.x<B.w+f&&(!B.v3||h.y>-f&&h.y<B.h+f);if(!q&&h.s3)sueltaFig(h.s3);return q});
 const L=B.u=B.u.filter(u=>!u.dead||u==P);for(let i=0;i<L.length;i++){const a=L[i];if(a.dead)continue;for(let j=i+1;j<L.length;j++){const b=L[j];if(b.dead)continue;const r=(a.m||a.hor?19:12)+(b.m||b.hor?19:12),dx=b.x-a.x;if(dx>r||dx<-r)continue;const dy=(b.y-a.y)*(B.v3?1:1.2),d=dx*dx+dy*dy;if(d<r*r&&d>.01&&!a.mur&&!b.mur){const q=Math.sqrt(d),o=(r-q)*.26/q;a.x-=dx*o;a.y-=dy*o;b.x+=dx*o;b.y+=dy*o}}}
 fuegos(dt);if(B.wall&&B.v3)asedio(dt);
 if(B.v3)flechas3(dt,L);else for(const a of B.ar){a.vx+=B.wind*dt;for(let q=0;q<3&&!a.f;q++){const x0=a.x;a.x+=a.vx*dt/3;a.y+=a.vy*dt/3;a.z+=a.vz*dt/3;a.vz-=620*dt/3;const w=B.wall;if(w&&a.z<46&&(x0<w.x)!=(a.x<w.x)&&!w.gaps.some(p=>a.y>p[0]&&a.y<p[1])){a.f=1;snd('clava',vol(a));break}
   if(a.z<100)for(const e of L)if(e.side!=a.s&&!e.dead){const m=e.m||e.hor;if(a.z<(m?92:60)&&hyp(e.x-a.x,(e.y-a.y)*1.15)<(m?23:14)){const o=a.by;dmgTo(e,a.d,{pl:o.pl,bow:1,k:null,by:o,x:a.x-a.vx,y:a.y-a.vy,stun:0},{fle:1,dt:'p'});efectoP(a,e);if(o.pl)B.tfle=1;a.f=1;break}}
   if(!a.f&&a.z<=0){a.f=1;if(a.q=='tinaja')arde(a.x,a.y,a.s);else if(!agua(a.x,a.y)){const c=B.gnd.getContext('2d'),s=a.vx<0?1:-1;c.strokeStyle='rgba(24,8,14,.3)';c.lineWidth=1.4;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x-SOL.kx*13,a.y-SOL.ky*13);c.stroke();c.strokeStyle='#5b3d28';c.lineWidth=a.q=='venablo'?2.4:1.5;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x+s*(a.q=='venablo'?20:9),a.y-(a.q=='venablo'?26:14));c.stroke();if(a.q!='venablo'){c.strokeStyle='#e8ddcb';c.lineWidth=2.6;c.beginPath();c.moveTo(a.x+s*7,a.y-11);c.lineTo(a.x+s*9,a.y-14);c.stroke()}}}}}
 B.ar=B.ar.filter(a=>!a.f&&a.x>-60-B.mg*4&&a.x<B.w+60+B.mg*4);for(const f of B.fx){f.t-=dt0;f.x+=f.vx*dt0;f.y+=f.vy*dt0;if(f.g)f.vy+=f.g*dt0}B.fx=B.fx.filter(f=>f.t>0);
 const n=[0,0];for(const u of L)if(!u.dead&&!u.rout)n[u.side]++;B.n=[n[0]+B.rs[0].length,n[1]+B.rs[1].length];if(P.hp<P.max*.25&&!P.dead)vinet=Math.max(vinet,.35);vinet=Math.max(0,vinet-dt0*.9);
  if(B.o.guion)guia();else if(!B.over&&(B.n[0]==0||B.n[1]==0)){B.over=2.4;B.win=B.n[1]==0;if(B.win)for(const u of L)if(u.side)u.rout=1;snd(B.win?'clamor':'cae');if(B.win)snd('sube');if(B.win&&OPT.lentaV!==false&&!calm){if(!B._cu22){B._cu22=1;snd('cuerno',.72)}B.stop=Math.max(B.stop||0,.5);B.over=Math.max(B.over,.72)}}

 if(B.over){B.over-=dt0;if(B.over<=0)endBattle(B.win)}}
function guia(){const q=B.o.guion;B.gi??=0;const p=q[B.gi];if(!p){B.over=B.over||.1;B.win=true;return}if(p.ini&&!p.i0){p.i0=1;p.ini()}if(p.ok()){B.gi++;snd('sube',.6)}else tipTxt(typeof p.t=='function'?p.t():p.t,B.gi+1,q.length)}
function endBattle(win,flee){if(B.sim)return finSim(win,flee);const b=B,o=b.o;bajasC(b,win);saleT();$('tcp').hidden=true;ui_batalla(false);if(b.v3){desmonta3();sueltaRaton()}mode=o.quick?'titulo':'mapa';if(!o.quick&&b.tp!='arena'&&b.tp!='instruccion'){S.hp=P.dead?Math.max(8,maxHp()*.16):Math.max(8,P.hp);guardaHeridas()}B=null;vinet=0;if(!o.quick){cam.x=S.x;cam.y=S.y}o.end(win,b,flee)}

/* ---------- dibujo ---------- */
function pose(u,A){const f=Math.cos(u.a)<0,a=Math.atan2(Math.sin(u.a),Math.abs(Math.cos(u.a))),W0=A.w,lan=W0=='lanza'||W0=='pica',D={x:u.x,y:u.y,f,ph:u.ph,mv:u.mv||0,z:1.12};let wa=lan?(u.m||u.hor?-1.05:-1.2):W0=='montante'?-1.05:-.8,th=0;
 if(W0=='arco'||W0=='ballesta'){wa=u.pl||u.st=='wind'?a:.35;D.ten=u.pl?(u.hold>0?cl(u.hold/.75,.1,1):0):u.st=='wind'&&u.rs?1-cl(u.t/.62,0,1):0}
 else if(u.pl?u.hold>0:u.st=='wind'){const k=u.pl?cl(u.hold/.4,0,1):1-cl(u.t/.4,0,1);if(lan||W0=='venablo'){wa=a+(W0=='venablo'?-.2:0);th=-9*k}else{wa=mix(-.8,a-2.1,k);th=-2*k}}
 else if(u.st=='hit'){const k=1-cl(u.t/.24,0,1),at=u.pl?u.at:lan?'punta':'tajo';if(at=='punta'||lan){wa=a;th=18*Math.sin(k*PI)}else if(at=='patada'){D.kick=1}else{const e=1-(1-k)**3;wa=a-2.1+e*3.2;th=5*Math.sin(k*PI)}}
 else if(u.blk>0){D.bl=!!A.s;wa=A.s?-1.5:a-1}D.wa=wa;D.th=th;return D}
let LM;function drawBattle(dt){if(B.v3)return batalla3D(dt);Z=cl(Math.min(W/1080,HV/640),.56,1.5)*uz;const f=!P.dead?P:B.u.find(u=>!u.side&&!u.dead)||B.u[0];if(f){const k=1-Math.exp(-dt*6),lk=f==P&&!touch?.1:0,tx=f.x+f.vx*.24+(ptr.x-W/2)/Z*lk,ty=f.y-30+(ptr.y-HV/2)/Z*lk;cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k}
 const hw=W/2/Z,hh=HV/2/Z;cam.x=B.w<hw*2?B.w/2:cl(cam.x,hw,B.w-hw);cam.y=B.h<hh*2?B.h/2:cl(cam.y,hh-150,B.h-hh+(touch?90:20));const sx=cam.x,sy=cam.y;if(OPT.temblor){cam.x+=R(-1,1)*B.shake;cam.y+=R(-1,1)*B.shake}
 cx.setTransform(1,0,0,1,0,0);cx.fillStyle=rgb(SUE[B.ar&&B.tp=='arena'?'arena':B.o.kind]?.p||[90,60,50]);cx.fillRect(0,0,cv.width,cv.height);view(Z);const pr=(cam.x-B.w/2)*.42;cx.drawImage(B.bg,B.w/2+pr-B.w*.55,-262,B.w*1.1,300);cx.drawImage(B.gnd,0,24,B.w,B.h-24,0,24,B.w,B.h-24);
 cx.fillStyle=lg(cx,0,20,0,90,rgb(SUE[B.o.kind]?.b||[210,180,150],.85),rgb(SUE[B.o.kind]?.b||[210,180,150],0));cx.fillRect(-900,20,B.w+1800,70);cam.x=sx;cam.y=sy;
 const x0=cam.x-hw-140,x1=cam.x+hw+140,y0=cam.y-hh-60,y1=cam.y+hh+190,vi=(x,y)=>x>x0&&x<x1&&y>y0&&y<y1,L=[];for(const d of B.dec)if(vi(d[0],d[1]))L.push([d[1],()=>d[2]=='valla'?valla(d[0],d[1]):(d[2]=='hoguera'&&fuego(d[0],d[1]),pon(cx,d[2],d[3],d[0],d[1],d[4],d[5]),d[2]=='hoguera'&&fuego(d[0],d[1]))]);
 if(B.wall)for(const p of B.wall.p)L.push([p[1],()=>muro(p)]);if(B.wall?.br!='trabuquete'&&B.wall)for(const q of B.wall.gaps)if(q[1]-q[0]<120)L.push([q[1]+2,()=>escalas(q)]);
 for(const h of B.sue)L.push([h.y,()=>pinta(cx,h.A,{x:h.x,y:h.y,f:h.vx<0,ph:h.ph,mv:1,z:1.12})]);if(B.cab)L.push([B.cab.y,()=>pinta(cx,figura({solo:1,m:1,co:B.cab.hor.co,b:B.cab.hor.b,c:F.jugador.c,d:F.jugador.d,l:F.jugador.l,F:FF('jugador')}),{x:B.cab.x,y:B.cab.y,ph:0,mv:0,z:1.12})]);
 for(const u of B.u)if(!u.dead&&vi(u.x,u.y))L.push([u.y,()=>{const A=u.pl&&u.bow?(u.hor?figura(Object.assign({},u.A,{w:u.Ab.w,s:null})):u.Ab.m?figura(Object.assign({},u.A0,{w:u.Ab.w,s:null})):u.Ab):u.A,D=pose(u,A),hz=A.m?118:80;if(u.kd>B.t){/* derribado por una carga: yace en el suelo hasta que se levanta */tumbaFig(cx,A.m&&u.A0?u.A0:A,u.x,u.y,u.kdL,1,((u.id*7)%9-4)*.07);return}if(u.pl){cx.strokeStyle='rgba(255,214,120,.85)';cx.lineWidth=2;cx.beginPath();cx.ellipse(u.x,u.y+1,A.m?42:19,A.m?11:6.4,0,0,TAU);cx.stroke()}pinta(cx,A,D);
  if(u.st=='hit'&&!['arco','ballesta','lanza','pica','venablo'].includes(A.w)&&u.at!='punta'&&u.at!='patada'){const k=1-cl(u.t/.24,0,1),e=1-(1-k)**3,r=(u.pl?g(S.eq.arma).reach:u.reach)*.92,cy=u.y-(A.m?80:46),a1=u.a+(D.f?-1:1)*(-1.5+e*2.6),a0=a1-(D.f?-1:1)*1.1*(1-k*.3);cx.strokeStyle=`rgba(255,250,236,${(1-k)*.55})`;cx.lineWidth=9*(1-k);cx.beginPath();cx.arc(u.x,cy,r*.74,a0,a1,D.f);cx.stroke()}
  if(avisosAtaque()&&u.st=='wind'&&!u.rs&&u.side&&u.tg==P){const k=1-cl(u.t/.4,0,1);cx.fillStyle=`rgba(230,60,50,${.5+k*.5})`;cx.beginPath();cx.moveTo(u.x-6,u.y-hz-10);cx.lineTo(u.x+6,u.y-hz-10);cx.lineTo(u.x,u.y-hz);cx.fill()}
  if(!u.pl&&(u.hp<u.max||u.n)&&!(REAL()&&u.side)){const y=u.y-hz+2;cx.fillStyle='rgba(20,8,14,.75)';cx.fillRect(u.x-16,y,32,4.6);cx.fillStyle=u.side?'#c9483f':'#e0b04a';cx.fillRect(u.x-15,y+1,30*cl(u.hp/u.max,0,1),2.6)}if(u.n&&!u.pl)rotulo(cx,u.n,u.x,u.y-hz-3,13);if(u.rout){cx.fillStyle='#fff6e8';cx.fillRect(u.x-1,u.y-hz-14,2,12);cx.beginPath();cx.moveTo(u.x+1,u.y-hz-14);cx.lineTo(u.x+12,u.y-hz-10);cx.lineTo(u.x+1,u.y-hz-6);cx.fill()}
  if(u.pl&&u.hold>0){const k=cl(u.hold/(u.bow?.75:.7),0,1),y=u.y+17;cx.fillStyle='rgba(20,8,14,.8)';cx.fillRect(u.x-24,y,48,6);cx.fillStyle=k>=1?'#ffd070':'#f4e6d2';cx.fillRect(u.x-23,y+1,46*k,4)}}]);
 L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());
 for(const a of B.ar){const s=hyp(a.vx,a.vy),ux=a.vx/s,uy=(a.vy-a.vz)/s,l=a.q=='venablo'?34:a.q=='virote'?15:25,n=hyp(ux,uy);cx.fillStyle='rgba(20,8,14,.25)';cx.beginPath();cx.ellipse(a.x,a.y,7,2,0,0,TAU);cx.fill();const X=a.x,Y=a.y-a.z,dx=ux/n*l,dy=uy/n*l;cx.strokeStyle='#4b311f';cx.lineWidth=a.q=='venablo'?2.6:1.8;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X-dx,Y-dy);cx.stroke();cx.strokeStyle='#f0e6d6';cx.lineWidth=3;cx.beginPath();cx.moveTo(X-dx*.86,Y-dy*.86);cx.lineTo(X-dx,Y-dy);cx.stroke()}
 if(P&&!P.dead&&P.bow&&!touch){const ax=(ptr.x-W/2)/Z+cam.x,ay=(ptr.y-HV/2)/Z+cam.y;cx.strokeStyle='rgba(255,246,228,.9)';cx.lineWidth=1.6;const r=7+(1-cl(P.hold/.75,0,1))*12;cx.beginPath();cx.arc(ax,ay,r,0,TAU);cx.moveTo(ax-2,ay);cx.lineTo(ax+2,ay);cx.stroke()}
 for(const f of B.fx){if(f.s)continue;const k=cl(f.t*2,0,1);if(f.on){cx.strokeStyle=`rgba(232,246,242,${k*.5})`;cx.lineWidth=1.2;cx.beginPath();cx.ellipse(f.x,f.y,f.r+(.7-f.t)*26,(f.r+(.7-f.t)*26)*.36,0,0,TAU);cx.stroke()}else if(f.p){const r=f.r*(1.9-f.t);cx.globalAlpha=k*.4;cx.drawImage(soplo(f.c),f.x-r,f.y-r,r*2,r*2);cx.globalAlpha=1}else{cx.globalAlpha=k;cx.fillStyle=f.c;cx.fillRect(f.x-f.r/2,f.y-f.r/2,f.r,f.r);cx.globalAlpha=1}}
 /* hueco de la parada: medio segundo para golpear con ventaja */
 {const hu=B.huecoU;if(hu&&!hu.dead&&B.t<B.huecoT){const hk=cl((B.huecoT-B.t)/Math.max(.08,B.huecoT-(B.huecoT0??B.huecoT-.5)),0,1),hzE=hu.m?118:80;cx.save();cx.strokeStyle=`rgba(255,228,150,${.7+.3*hk})`;cx.lineWidth=3.4;cx.shadowColor='#ffcf66';cx.shadowBlur=10;cx.beginPath();cx.ellipse(hu.x,hu.y+2,(hu.m?34:22)+(1-hk)*10,(hu.m?15:9)+(1-hk)*5,0,0,TAU);cx.stroke();cx.shadowBlur=0;cx.strokeStyle='rgba(255,246,214,.95)';cx.lineWidth=2.6;cx.beginPath();cx.ellipse(hu.x,hu.y+2,hu.m?27:17,hu.m?12:7,0,-PI/2,-PI/2+TAU*hk);cx.stroke();cx.restore();rotulo(cx,'¡Hueco!',hu.x,hu.y-hzE-24-(1-hk)*6,19,'#ffe6a6','rgba(34,14,24,.9)');if(!P.dead){cx.strokeStyle='rgba(255,230,160,.95)';cx.lineWidth=3.2;cx.beginPath();cx.ellipse(P.x,P.y+3,27,11,0,-PI/2,-PI/2+TAU*hk);cx.stroke()}}}
 // clima y luz
 cx.setTransform(1,0,0,1,0,0);const cw=cv.width,ch=cv.height;if(B.o.clima=='calima'){cx.fillStyle='rgba(214,162,112,.24)';cx.fillRect(0,0,cw,ch);const p=soplo('#e6bd8c');for(let i=0;i<16;i++){const s=(300+i%5*140)*dpr,x=((i*397+tm*(180+i%4*70)*Math.sign(B.wind||1))%(cw+s*2)+cw+s*2)%(cw+s*2)-s,y=(i*211%ch);cx.globalAlpha=.3;cx.drawImage(p,x-s/2,y-s*.16,s,s*.32)}cx.globalAlpha=1}
 if(B.o.clima=='lluvia'){cx.strokeStyle='rgba(214,226,236,.3)';cx.lineWidth=dpr;cx.beginPath();for(let i=0;i<130;i++){const x=(i*173+tm*260)%cw,y=(i*389+tm*1500*(1+i%3*.2))%ch;cx.moveTo(x,y);cx.lineTo(x-5*dpr,y+20*dpr)}cx.stroke()}
 const m=B.o.clima=='lluvia'?SOL.mul.map(v=>v*.8):SOL.mul;if(SOL.n>.2){const q=5;if(!LM||LM.width!=Math.ceil(cw/q)||LM.height!=Math.ceil(ch/q))LM=mkc(cw/q,ch/q);const c=LM.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.fillStyle=rgb(m);c.fillRect(0,0,LM.width,LM.height);c.globalCompositeOperation='lighter';const s=dpr*Z/q,X=x=>(x-cam.x)*s+LM.width/2,Y=y=>(y-cam.y)*s+LM.height/2,lu=(x,y,r,a)=>{const fl=1+Math.sin(tm*9+x)*.04;r*=s*fl;c.fillStyle=rgr(c,X(x),Y(y),r,`rgba(255,196,120,${a})`,`rgba(230,130,60,${a*.4})`,'rgba(200,90,40,0)');c.fillRect(X(x)-r,Y(y)-r,r*2,r*2)};for(const l of B.lz)if(vi(l[0],l[1]))lu(l[0],l[1],l[2]*1.4,.85);if(!P.dead)lu(P.x,P.y-30,250,.6);for(const u of B.u)if(!u.dead&&!u.pl&&u.id%6==0&&vi(u.x,u.y))lu(u.x,u.y-40,150,.26);cx.globalCompositeOperation='multiply';cx.imageSmoothingEnabled=true;cx.drawImage(LM,0,0,cw,ch);cx.globalCompositeOperation='source-over'}
 else if(m[2]<240||m[1]<240){cx.globalCompositeOperation='multiply';cx.fillStyle=rgb(m);cx.fillRect(0,0,cw,ch);cx.globalCompositeOperation='source-over'}
 view(Z);for(const f of B.fx)if(f.s&&!(REAL()&&/^\d+$/.test(f.s))){cx.globalAlpha=cl(f.t*2,0,1);rotulo(cx,f.s,f.x,f.y,f.s.length>5?17:20,f.c,'rgba(34,14,24,.85)')}cx.globalAlpha=1;hudBatalla()}
function fuego(x,y){for(let i=0;i<4;i++){const h=18+Math.sin(tm*11+i*2+x)*7;cx.fillStyle=['rgba(255,120,40,.7)','rgba(255,170,60,.8)','rgba(255,214,120,.9)','rgba(255,244,200,.9)'][i];cx.beginPath();const w=11-i*2.6;cx.moveTo(x-w,y-4);cx.quadraticCurveTo(x-w*.8,y-h*.6,x+Math.sin(tm*8+i)*3,y-8-h*(1.2-i*.2));cx.quadraticCurveTo(x+w*.8,y-h*.6,x+w,y-4);cx.fill()}}
function valla(x,y){cx.fillStyle='rgba(28,10,18,.22)';cx.fillRect(x,y-3,62,6);cx.fillStyle=lg(cx,0,y-30,0,y,'#a9774c','#5a361f');cx.fillRect(x,y-27,62,6);cx.fillRect(x,y-14,62,6);cx.fillStyle=lg(cx,x,0,x+7,0,'#b98556','#5a361f');cx.fillRect(x,y-36,7,37)}
function muro(p){const w=B.wall,[a,b]=p,h=46,X=w.x-29;if(!p.c){const q=2,c0=mkc(110*q,(b-a+h+60)*q),c=c0.getContext('2d'),r=seeded(a|0);c.scale(q,q);c.translate(24,h+14);const L=b-a;c.fillStyle='rgba(26,8,16,.26)';c.beginPath();c.moveTo(54,-h+20);c.lineTo(84,-h+34);c.lineTo(84,L-8);c.lineTo(54,L);c.fill();c.fillStyle=lg(c,0,0,58,0,'#c79c78','#dfbb97','#b98d6c');c.fillRect(0,-h,58,L);for(let y=-h;y<L-h;y+=9)for(let x=10+(y/9&1)*6;x<48;x+=13){c.fillStyle=`rgba(${r()<.5?'60,26,20':'255,232,206'},${r()*.14})`;c.fillRect(x,y+.6,12,8)}c.strokeStyle='rgba(70,32,26,.22)';c.lineWidth=.8;for(let y=-h;y<L-h;y+=9){c.beginPath();c.moveTo(8,y);c.lineTo(50,y);c.stroke()}
  for(const x of[0,49]){c.fillStyle=lg(c,x,0,x+9,0,x?'#a87c5f':'#eccba9',x?'#8a5f4a':'#c99f7c');c.fillRect(x,-h-2,9,L);for(let y=-h;y<L-h-6;y+=17){c.fillStyle='#f3d8b9';c.fillRect(x-.5,y-6,10,9);c.fillStyle='rgba(60,24,22,.4)';c.fillRect(x-.5,y+3,10,3)}}
  c.fillStyle=lg(c,0,L-h,0,L,'#c69a77','#99705a','#6d4a42');c.fillRect(0,L-h,58,h);for(let j=0;j<5;j++)for(let i=0;i<5;i++){c.strokeStyle='rgba(50,20,20,.32)';c.lineWidth=.9;c.strokeRect(i*13-(j&1)*6,L-h+j*9.2,13,9.2)}c.fillStyle=FF(B.o.tipo=='defensa'?'libre':B.o.foe[0].f).c;c.fillRect(19,L-h+5,20,28);c.save();c.translate(29,L-h+18);emblema(c,B.o.tipo=='defensa'?'libre':B.o.foe[0].f,.9);c.restore();
  if(w.br=='trabuquete')for(let i=0;i<16;i++){const x=-8+r()*74,y=L-2+r()*12,s=3+r()*7;c.fillStyle=lg(c,x,y-s,x,y+s,'#d8b08c','#7b5446');c.beginPath();c.ellipse(x,y,s,s*.7,r(),0,TAU);c.fill()}p.c=c0}
 cx.drawImage(p.c,X-24,a-h-14,110,b-a+h+60)}
function escalas(q){for(const s of[-1,1]){const X=B.wall.x+s*30,m=(q[0]+q[1])/2;cx.strokeStyle='#5b3a23';cx.lineWidth=3;for(const y of[-10,10]){cx.beginPath();cx.moveTo(X+s*18,m+y+8);cx.lineTo(X-s*16,m+y-34);cx.stroke()}cx.lineWidth=2;for(let i=0;i<6;i++){const t=i/6;cx.beginPath();cx.moveTo(X+s*18-s*34*t,m-2-42*t);cx.lineTo(X+s*18-s*34*t,m+18-42*t);cx.stroke()}}}
/* 22-motor: noche de los pozos (repliegue a barrios caídos) y cámara lenta al vencer */
{
 const _ai22=ai;
 ai=function(u,dt){
  if(B?.ns&&u._rb22){
   const p=B.ns.pozo,dx=p.x-u.x,dy=(p.y+(u._ry22||0))-u.y,d=hyp(dx,dy)||1;
   const en=B.ns._en22;
   if(en)u.a=Math.atan2(en.y-u.y,en.x-u.x);
   if(d>=72){u.a=Math.atan2(dy,dx);return[Math.cos(u.a)*u.spd*.9,Math.sin(u.a)*u.spd*.9]}
   if(u._rb22===1){u._rb22=2;u._alpozo22=(B.t||0)+1.1;u.vx*=.2;u.vy*=.2;if(!B.sim){B.ns._alpozoN22=(B.ns._alpozoN22||0)+1;if(B.ns._alpozoN22<=3)letra(u,'¡Al pozo!','#ffe2a0');if(B.ns._alpozoN22==1)snd('arenga',.28)}}
   if((u._alpozo22||0)>(B.t||0)){u.st='idle';u.tg=null;u.vx*=.6;u.vy*=.6;return[0,0]}
   u._rb22=2;
   if(en&&hyp(en.x-u.x,en.y-u.y)<140)return _ai22(u,dt);
   u.vx*=.75;u.vy*=.75;return[0,0];
  }
  return _ai22(u,dt);
 };
 const _bt22=battleTick;
 battleTick=function(dt){
  _bt22(dt);
  const b=B;if(!b||!b.ns)return;
  const ns=b.ns;
  if((ns._e22=(ns._e22||0)-dt)<=0){ns._e22=.35;let en=null,bd=1e9;for(const o of b.u){if(!o.side||o.dead||o.rout)continue;const d=hyp(o.x-ns.pozo.x,o.y-ns.pozo.y);if(d<bd){bd=d;en=o}}ns._en22=en}
  for(let i=0;i<ns.bar.length;i++){
   const z=ns.bar[i];
   if(z.perdido&&!z._r22){
    z._r22=1;let n=0;
    for(const u of b.u){
     if(u.dead||u.side||u.pl||u.rout||u.m||u.hor||u.mur)continue;
     if(hyp(u.x-z.x,u.y-z.y)>340)continue;
     u._rb22=1;u.tg=null;u.sl=null;u.st='idle';u.cd=0;u._ry22=((n%5)-2)*26;n++;
    }
    if(n>0)aviso('¡'+z.n+' cae! Repliegue al pozo');
   }
  }
    if(!ns._v22&&b.over>0&&b.win){
     ns._v22=1;
     if(OPT.lentaV!==false&&!calm){if(!b._cu22){b._cu22=1;snd('cuerno',.72)}b.stop=Math.max(b.stop||0,.5);b.over=Math.max(b.over,.72)}
    }
   /* 22-motor: grupo que huye cerca del pozo: un mando cercano lo corta y lo devuelve a la defensa */
    if(!(b._pcT22>b.t)){
     b._pcT22=b.t+.25;
    const poz=ns.pozo;
    for(const u of b.u){
     if(!u||u.dead||!u.rout||u.side!==0)continue;
     if(hyp(u.x-poz.x,u.y-poz.y)>210)continue;
     if((u._pc22||0)>b.t)continue;
     let md=null,mb=1e9;
     for(const o of b.u){
      if(o==u||o.dead||o.rout||o.side!=u.side)continue;
      if(!(o.pl||o.n||(o.k&&T[o.k]&&(T[o.k].jefe||T[o.k].con=='mando'))))continue;
      const d=hyp(o.x-u.x,o.y-u.y);
      if(d<mb){mb=d;md=o}
     }
     if(!md||mb>260)continue;
     u.rout=0;u.st='idle';u.tg=null;u.sl=null;u.rel=0;u.mie=0;u.cd=0;u.blk=.45;u.hold=.35;u.a=Math.atan2(md.y-u.y,md.x-u.x);
     u._rv22=b.t+18;u._sube22=b.t+1.1;u._pc22=b.t+6;
     b.mor[u.side]=Math.min(110,b.mor[u.side]+1);
     if(!b.sim){snd('grito',.32);letra(md,pick(['¡Al pozo!','¡A la fila!','¡No huyas!']),'#ffe2a0');letra(u,pick(['¡Vuelve la línea!','¡De nuevo!']),'#ffe2a0');snd('arenga',.18);b.shake=Math.max(b.shake||0,2);polvo(u.x,u.y,3,'#d8b490',.9)}
     }
    }
    };
  }
if(OPT.lentaV===undefined)OPT.lentaV=!calm;
addEventListener('load',()=>{
 const _pAj=typeof pAj=='function'?pAj:null;if(_pAj){pAj=function(){_pAj();const d=$('pn')?.querySelector('[data-a=aj][data-v=temblor]');if(panel?.t=='Ajustes'&&d&&!$('pn').querySelector('[data-v=lentaV]'))d.insertAdjacentHTML('afterend',bt('aj','Cámara lenta al vencer: '+(OPT.lentaV!==false?'sí':'no'),'lentaV'))}}
 const _aj=X?.aj;if(_aj)X.aj=function(k){if(k=='lentaV'){OPT.lentaV=OPT.lentaV===false;saveOpt();wake();pAj();return}_aj(k)};
});
/* 22-motor: al caer un jefe o el mando de un bando, la fila lo nota */
{
 const _die22=die;
 die=function(e,from){
  const t=e&&e.k&&T[e.k],jefe=!!(t&&!e.dead&&(t.jefe||t.con=='mando'));
  const r=_die22(e,from);
  if(jefe&&!e.pl&&B&&!B.sim&&!B.o?.quick&&!B.over&&B.tp!='instruccion'){
   const s=e.side?1:0;
   B.mor[s]=cl(B.mor[s]-(t.jefe?7:4),0,110);
   if(s){B.mor[0]=Math.min(110,B.mor[0]+2);B.shake=Math.max(B.shake||0,6);snd('clamor',.45);snd('sube',.35)}
   else{B.shake=Math.max(B.shake||0,7);snd('cae',.5)}
   aviso(s?'¡Cae su jefe! Los suyos se descorazonan':'¡Ha caído nuestro jefe!');
   let n=0;
   for(const u of B.u){
    if(n>=3||u.dead||u.rout||u.side!=s||u.pl)continue;
    if(hyp(u.x-e.x,u.y-e.y)>320)continue;
    letra(u,s?pick(['¡Cayó su jefe!','¡Sin jefe!']):pick(['¡Cayó el jefe!','¡Estamos perdidos!']),s?'#ffe2a0':'#ff9d86');
    n++;
   }
  }
  return r;
 };
}
/* 22-motor: estampida; tres o más del mismo grupo que huyen juntos corren más y levantan polvo */
{
 const _ai22et=ai;
 ai=function(u,dt){
  const r=_ai22et(u,dt);
  if(!B||B.sim||!u||u.dead||!u.rout||!B.u)return r;
  const q=Math.floor((B.t||0)*4),k=u.side+'|'+u.g;
  let c=B._et22;
  if(!c||c.f!==q){const m={};for(const o of B.u)if(o.rout&&!o.dead){const z=o.side+'|'+o.g;m[z]=(m[z]||0)+1}c={f:q,m};B._et22=c}
  if((c.m[k]||0)<3)return r;
  r[0]*=1.22;r[1]*=1.22;
  if(!B['avet'+u.side]){B['avet'+u.side]=1;aviso(u.side?'El enemigo huye en tropel':'¡Los tuyos huyen en tropel!');snd('estampida22',.35)}
  if(B.t>(u._etp22||0)){u._etp22=B.t+.24;if(u.id%2==0)polvo(u.x,u.y,2,'#cdb08f',.85)}
  if(u.side&&rnd()<.025)letra(u,pick(['¡En tropel!','¡Sálvese quien pueda!','¡Se acabó!']),'#fff3df');
  return r;
 };
  if(typeof SFX!='undefined'&&!SFX.estampida22)SFX.estampida22=v=>{for(let i=0;i<5;i++)hiss(.14,.05*v,140+i*34,.02,3);for(let i=0;i<3;i++)tone(R(90,130),.13,.032*v,'triangle',70,i*.07,.03)};
}
/* 22-motor: al desbandarse el enemigo, los tuyos gritan y se crecen */
{
 const _des22=desbandada;
 desbandada=function(u){
  const r=_des22(u);
  if(B&&!B.sim&&u&&u.side===1&&!(B._gj22>B.t)){
   if(!(B._gj22>B.t)){
    B._gj22=B.t+5;
    B.mor[0]=Math.min(110,B.mor[0]+1);
    const c=B.u.filter(o=>!o.side&&!o.dead&&!o.rout).sort((a,b)=>hyp(a.x-u.x,a.y-u.y)-hyp(b.x-u.x,b.y-u.y))[0];
    if(c){letra(c,'¡Huyen!','#ffe2a0');snd('clamor',.35)}
    B.shake=Math.max(B.shake||0,3);
   }
  }
  return r;
 };
}
