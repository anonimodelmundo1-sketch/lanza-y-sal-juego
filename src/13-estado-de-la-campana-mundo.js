/* Lanza y Sal: estado de la campaña, mundo vivo, historia y sucesos */
let S=null,mode='titulo',dest=null,waiting=false,ranura=1;
const KEYS=['','lys-campana-1','lys-campana-2','lys-campana-3'];
const size=a=>Object.values(a).reduce((s,u)=>s+u.n,0),herid=a=>Object.values(a).reduce((s,u)=>s+(u.h||0),0),pw=a=>Object.entries(a).reduce((s,[k,u])=>s+T[k].p*(u.n-(u.h||0)),0);
const A_=o=>Object.fromEntries(Object.entries(o).filter(e=>e[1]>=1).map(([k,n])=>[k,{n:Math.floor(n),h:0,xp:0}]));
const suma=(a,k,n=1)=>{const u=a[k]=a[k]||{n:0,h:0,xp:0};u.n+=n;return u},quita=(a,k)=>{const u=a[k];if(!u)return;u.n--;u.h=Math.min(u.h||0,u.n);if(u.n<=0)delete a[k]};
const cap=()=>10+S.lvl*2+S.sk.mando*5+Math.floor(S.fama/20)+(S.dt?.hueste?12:0),maxHp=()=>100+S.sk.vigor*14+S.lvl*3,need=()=>Math.round(55*S.lvl**1.4);
const heroes=()=>Object.keys(S.co).filter(k=>!(S.co[k].ko>S.day)),con=k=>!!S.co[k];
const food=()=>FOOD.reduce((a,k)=>a+(S.g[k]||0),0),eats=()=>Math.ceil((size(S.army)+1+Object.keys(S.co).length)/6*estC())+forr9()+pres9(),wages=()=>Math.round(Object.entries(S.army).reduce((s,[k,u])=>s+(T[k].sal||5)*u.n,0)*(con('casilda')?.85:1)*(DIF[OPT.dif].sal||1)),cargo=()=>Math.ceil(MK.reduce((a,k)=>a+(S.g[k]||0)*(FOOD.includes(k)?.25:1),0))+carga10(),cargoMax=()=>40+size(S.army)*2+(S.mul14||0)*25+(con('casilda')?30:0);
const ppow=()=>pw(S.army)+misCias().reduce((a,k)=>a+pw(S.cia[k].a),0)+3+S.lvl*1.2+heroes().reduce((a,k)=>a+T['h_'+k].p,0);
const war=(a,b)=>a!=b&&(a=='jugador'?hostile(b):b=='jugador'?hostile(a):!!S.war[[a,b].sort().join('-')]);
const hostile=f=>f=='salteador'||f=='balanza'||(NAC.includes(f)&&!tregD()&&(S.rel[f]<=-25||(S.merc&&S.merc!=f&&war(S.merc,f))||(S.vas&&S.vas!=f&&war(S.vas,f))));
/* plurales de la tropa: «tiradores de caña», «arqueros furtivos» */
const min1=s=>s[0].toLowerCase()+s.slice(1),plural=w=>/s$/.test(w)?w:/[aeiouáéó]$/i.test(w)?w+'s':/z$/.test(w)?w.slice(0,-1)+'ces':/[áéíóú]n$/.test(w)?w.slice(0,-2)+{á:'a',é:'e',í:'i',ó:'o',ú:'u'}[w.at(-2)]+'nes':w+'es',tropas=(k,n)=>{const t=T[k].uno?T[k].n:min1(T[k].n);let q=0;return n==1?t:t.split(' ').map(w=>q||/^(de|del|a|con|en|la)$/.test(w)?(q=1,w):plural(w)).join(' ')};
const listArmy=a=>Object.entries(a).filter(e=>e[1].n>0).map(([k,u])=>T[k].jefe||T[k].hero||T[k].uno?T[k].n:`${u.n} ${tropas(k,u.n)}${u.h?` (${pl(u.h,'herido','heridos')})`:''}`).join(', ')||'nadie';
const cities=f=>TW.map((t,i)=>i).filter(i=>TW[i].k=='c'&&S.tw[i].o==f),plazas=f=>TW.map((t,i)=>i).filter(i=>S.tw[i].o==f);
const verR=()=>(430+S.sk.rastreo*26+(con('jacinto')?90:0))*(S.wx.k=='calima'?.66:1)*(S.hr<5.5||S.hr>20.5?.76:1);
function aviso(t){if(B?.sim)return simDi(/[!?.]$/.test(t)?t:t+'.');const L=$('log'),ya=[...L.children].find(q=>q.textContent===String(t));if(ya)return;/* el mismo aviso no se amontona */const p=document.createElement('p');p.textContent=t;L.append(p);while(L.children.length>4)L.firstChild.remove();setTimeout(()=>p.remove(),6500)}
function log(t){aviso(t);if(S){S.log.unshift(`Día ${S.day}: ${t}`);S.log.length=Math.min(S.log.length,40)}}

/* ---------- partidas guardadas ---------- */
function save(){if(S&&mode!='batalla')try{localStorage.setItem(KEYS[ranura],JSON.stringify(S))}catch{}}
function migra(s){if(!s||!(s.v==1||s.v==2))return null;s.agua??=3;s.ven??=3;s.les??={b:0,p:0};const v1=s.v==1;s.v=2;for(const k in SK)s.sk[k]??=0;for(const k of MK)s.g[k]??=0;s.eq.casco??=v1?'panuelo':null;s.eq.arco??=null;s.prof??={};s.pri??={};s.co??={};s.nob??=[];s.tal??={};s.vas??=null;s.wx??={k:'claro'};s.gu??=GU.map(()=>({t:1}));while(s.gu.length<GU.length)s.gu.push({t:1});for(let i=s.tw.length;i<TW.length;i++)s.tw.push(nuevaTW(TW[i]));for(const f of NAC)s.rel[f]??=0;s.tab??={};s.hist??={c:1};s.est??={bat:0,win:0,kill:0};s.cue??=[];s.piel??=1;s.rel.libre??=10;
 for(const [i,t] of s.tw.entries()){t.ed??={};for(const k of MK)t.p[k]??=(TW[i].m[k]||1)}for(const p of s.pt)p.ph??=0;s.pt=s.pt.filter(p=>Object.keys(p.a).every(k=>T[k]));iniGuerra(s);if(v1)s.log.unshift('La Cuenca ha crecido: hay historia nueva en el Diario y compañeros en las tabernas');return s}
const load=n=>{try{return migra(JSON.parse(localStorage.getItem(KEYS[n])))}catch{return null}};

const nuevaTW=t=>({o:t.f,ga:t.k=='c'?A_({infante:RI(8,11),arquero:RI(6,9),guardia:RI(3,5),[ESP[t.f]||'tirador']:RI(3,5),...(t.f=='jarl'?{bondi:RI(4,6),huscarle:RI(1,3)}:t.f=='kanato'?{estepario:RI(4,7)}:{})}):{},p:Object.fromEntries(MK.map(k=>[k,(t.m[k]||1)*R(.92,1.08)])),rec:RI(4,7),q:null,st:RI(0,99),ed:{}});
function newState(f){const s0=S={v:2,name:f.name||'Capitán',mujer:f.mujer,piel:f.piel,pelo:f.pelo,barba:f.barba,agua:3,ven:3,les:{b:0,p:0},day:1,hr:8,x:1500,y:1052,coin:260,hp:103,lvl:1,xp:0,pts:2,fama:0,sk:{},prof:{},g:{},eq:{arma:'daga',arco:null,escudo:'rodela',casco:'panuelo',cuerpo:'camisa',montura:'jamelgo'},bag:[],army:A_({leva:5}),pri:{},co:{},nob:[],tal:{},rel:{garza:0,ocre:0,espino:0,jarl:0,kanato:0,libre:10},war:{'garza-ocre':1,'jarl-kanato':1},merc:null,vas:null,q:[],log:[],won:0,safe:10,wx:{k:'claro'},gu:GU.map(()=>({t:1})),tab:{},hist:{c:0},est:{bat:0,win:0,kill:0},cue:[],pt:[],id:1};
 for(const k in SK)S.sk[k]=0;for(const k of MK)S.g[k]=0;S.g.grano=8;S.g.datiles=2;
 S.tw=TW.map(nuevaTW);
 if(f.org=='mercader'){S.coin=560;S.g.sal=8;S.sk.trato=2}if(f.org=='jinete'){S.eq.arma='lanza';S.eq.montura='corcel';S.sk.monta=2;S.coin=150}if(f.org=='arquera'){S.eq.arco='arcocaza';S.army=A_({leva:3,arquero:3});S.sk.tiro=2}if(f.org=='soldado'){S.eq.arma='sable';S.eq.escudo='adarga';S.eq.casco='capacete';S.sk.fuerza=1;S.sk.vigor=1;S.army=A_({leva:3,infante:2})}
 iniGuerra(S);S.hp=maxHp();for(const n of NAC){LORD[n].forEach((q,i)=>spawnLord(n,i));spawnCar(n)}for(let i=0;i<13;i++)spawnBan(1);tabernas();return s0}
const P0=o=>{const p=Object.assign({id:S.id++,ph:rnd()*6,t:-1},o);S.pt.push(p);return p};
function spawnLord(f,i){const c=cities(f);if(!c.length)return;const t=TW[pick(c)],d=Math.min(1.35,S.day/60)*Math.sqrt(DIF[OPT.dif].tam);P0({k:'lord',f,li:i,n:LORD[f][i],x:t.x+R(-30,30),y:t.y+60,a:A_({infante:RI(6,9)+d*7,arquero:RI(4,6)+d*4,[ESP[f]]:RI(2,3)+d*5,guardia:RI(1,3)+d*5,jinete:RI(1,3)+d*4,coraza:d*5,flechero:f=='espino'?RI(1,2)+d*3:0,...refFx(f,d)})})}
function spawnCar(f){const c=cities(f);if(!c.length)return;const t=TW[pick(c)];P0({k:'caravana',f,n:'Caravana de '+F[f].n,x:t.x,y:t.y+50,a:A_({infante:RI(3,6),arquero:RI(2,4)})})}
function spawnBan(easy){const[x,y]=pick(LAIR),d=Math.min(64,S.day+Math.max(0,S.lvl-3)*2),z=DIF[OPT.dif].tam,big=!easy&&rnd()<.2+d/200,BA=bandaDe(easy?0:d,{bandido:(RI(3,5)+(d/7|0)+(big?5:0))*z,hondero:(RI(0,2)+(d/12|0)+(big?3:0))*z,batidor:big?RI(2,4):rnd()<.3?1:0,flechero:big&&d>12?RI(1,2)+(d/20|0):0,cabecilla:big?1+(d>36?1:0):0});P0({k:'bandido',f:'salteador',n:BA[0],x:x+R(-90,90),y:y+R(-90,90),hx:x,hy:y,a:A_(BA[1])})}
/* cuando tu nombre suena, alguien paga por tu cabeza: gente con oficio que te sigue la pista */
const conSenor=p=>p.k=='lord'&&!(p.sd>S.day)?Object.assign({},p.a,{[tSenor(p.n,p.f)]:{n:1,h:0,xp:0}}):p.a;
function cazadores(){if(S.fama<28||S.day<8||S.pt.some(p=>p.cz)||(S.czd||0)>S.day||rnd()>.3)return;S.czd=S.day+RI(7,12);const m=ppow()*R(.62,.85)*DIF[OPT.dif].tam,L=LAIR.filter(l=>hyp(l[0]-S.x,l[1]-S.y)>420),[x,y]=pick(L.length?L:LAIR);P0({k:'bandido',f:'salteador',cz:1,n:pick(['Cazadores de cabezas','La jauría de Ruipérez','Los Cobradores']),x,y,hx:x,hy:y,a:A_({guardia:Math.max(2,m*.3/4),tirador:Math.max(1,m*.2/3.6),jinete:Math.max(1,m*.2/4),bandido:Math.max(2,m*.16/1.2),flechero:m>45?m*.1/4.2:0,espadachin:m>16?m*.12/5:0,degollador:m*.1/3.4,arponero:m>24?m*.08/4:0,cabecilla:1})});log('Alguien ha puesto precio a tu cabeza. Vienen a cobrarlo')}
function tabernas(){const L=TW.map((t,i)=>i).filter(i=>TW[i].k=='c');for(const k in CO)if(!S.co[k]&&k!='tomasa'&&k!='escud')S.tab[k]=pick(L)}

/* ---------- movimiento del mundo ---------- */
function step(o,tx,ty,v,dt){const d=hyp(tx-o.x,ty-o.y),s=v*vel(o.x,o.y)*dt;if(d<=s||d<1){o.x=tx;o.y=ty;return true}o.x+=(tx-o.x)/d*s;o.y+=(ty-o.y)/d*s;if(Math.abs(tx-o.x)>3)o.fl=tx<o.x;o.ph+=dt*9;return false}
const mySpeed=()=>estV()*gsV8()*(1+cB('cuadra')*.03)*(S.dt?.arena?1.12:1)*(S.eq.montura?92+g(S.eq.montura).spd*.075:92)*(1.12-Math.min(.34,size(S.army)*.006))*(1+S.sk.rastreo*.03+(con('jacinto')?.1:0))*(cargo()>cargoMax()?.6:1)*(S.wx.k=='claro'?1:.86);
const meta=d=>d.pid?S.pt.find(q=>q.id==d.pid):d;
let rastro=[];
function mapTick(dt){if(S.lla)return pLlamada();let mv=false;const kx=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0),ky=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0);
 if(kx||ky||dest)S.aco=0;if(S.aco){/* cabalgas con una hueste */const p=deId(S.aco);if(!p)S.aco=0;else if(p.bt){S.aco=0;return pBatalla(p.bt)}else{mv=true;step(S,p.x-26,p.y+22,Math.max(mySpeed(),106),dt)}}
 if(kx||ky){dest=null;waiting=false;const l=hyp(kx,ky);step(S,cl(S.x+kx/l*50,20,MW-20),cl(S.y+ky/l*50,30,MH-20),mySpeed(),dt);mv=true}
 else if(dest){const p=meta(dest);if(dest.bt){const b=S.bat.find(x=>x.id==dest.bt);if(!b)dest=null;else if(hyp(b.x-S.x,b.y-S.y)<54){dest=null;b.vis=1;return pBatalla(b.id)}}if(!p||!dest)dest=null;else{mv=true;waiting=false;if(step(S,p.x,p.y,mySpeed(),dt)&&!dest.pid){const d=dest;dest=null;if(d.bt)return pBatalla(d.bt);if(d.tw!=null)return enterTown(d.tw);if(d.gu!=null)return pGuarida(d.gu);if(d.faro)return pFaro()}}}
 S.mv=mv?1:0;$('bWait').classList.toggle('on',waiting);if(!mv&&!waiting)return;
 if(mv&&(!rastro.length||hyp(rastro.at(-1)[0]-S.x,rastro.at(-1)[1]-S.y)>9)){rastro.push([S.x,S.y]);if(rastro.length>46)rastro.shift()}
 const h=dt*(waiting?1.9:.95);S.hr+=h;S.safe=Math.max(0,S.safe-h);agua1(h,dt);if(S.hr>=24){S.hr-=24;S.day++;daily()}
 if(mv&&S.safe<=0&&(S.evh=(S.evh??R(14,30))-h)<0){S.evh=R(20,46);if(suceso())return}
 const sp=waiting?2:1;for(const p of[...S.pt]){party(p,dt*sp,h);if(panel)return}
 guerraTick(h);if(panel)return;
 for(const b of S.bat)if(hyp(b.x-S.x,b.y-S.y)<(b.m?96:46)&&!b.vis&&S.safe<=0&&!dest?.tw){b.vis=1;dest=null;return pBatalla(b.id)}
 for(const p of S.pt){if(p.bt)continue;const d=hyp(p.x-S.x,p.y-S.y);if(d<18&&((dest&&dest.pid==p.id)||(S.safe<=0&&hostile(p.f)))){dest=null;return encounter(p)}}}
const hurt=(a,fr)=>{for(const k in a){let n=0;for(let i=0;i<a[k].n;i++)if(rnd()<fr)n++;a[k].n-=n;a[k].h=Math.min(a[k].h||0,a[k].n);if(a[k].n<=0)delete a[k]}};
function party(p,dt,h){const d=hyp(p.x-S.x,p.y-S.y),me=ppow(),it=pw(p.a),base=(p.k=='caravana'||p.k=='negra'?64:p.k=='lord'?88:86-size(p.a)*.5)*estV();if(p.bt||p.dead)return;
 if(p.sig>S.day&&!p.sit&&!p.huye){if(d>46)step(p,S.x,S.y,104,dt);return}
 if(p.cz&&S.safe<=0&&d<1700){step(p,S.x,S.y,base*1.02,dt);return}
 if(hostile(p.f)&&p.k!='caravana'&&p.k!='negra'&&S.safe<=0&&!p.huye&&!p.saq&&(!p.sit||d<70)&&d<(p.k=='lord'?270:215)){if(it>me*.62){step(p,S.x,S.y,base*1.1,dt);return}if(it<me*.4&&d>.1){step(p,cl(p.x+(p.x-S.x)/d*80,30,MW-30),cl(p.y+(p.y-S.y)/d*80,30,MH-30),base*.95,dt);return}}
 if(p.k=='bandido'||p.k=='negra'){if(p.tx==null||step(p,p.tx,p.ty,base*.5,dt)){p.tx=cl(p.hx+R(-330,330),40,MW-40);p.ty=cl(p.hy+R(-330,330),40,MH-40)}return}
 if(p.k=='lord'&&ordenL(p,dt,h))return;if(p.rest>0){p.rest-=h;return}
 if(p.t<0||(S.tw[p.t].o!=p.f&&!p.atk&&!(p.k=='caravana'&&p.t==6))){const own=plazas(p.f);if(!own.length){p.dead=1;return}p.atk=0;p.t=pick(p.k=='caravana'?[...cities(p.f),6]:own);}
 const t=TW[p.t];if(step(p,t.x,t.y+22,base,dt)){p.rest=R(4,12);const s=S.tw[p.t];
  if(p.k=='lord')for(const[k,m]of[['infante',13],['arquero',9],[ESP[p.f],6],['guardia',6],['jinete',6]]){const q=(p.a[k]?.n||0),x=m*(1+Math.min(1,S.day/70)*.8)*tamS();if(q<x)suma(p.a,k,Math.ceil((x-q)*.34))}{const r=refFx(p.f,Math.min(1.35,S.day/60));for(const k in r)if(r[k]>=1&&(p.a[k]?.n||0)<r[k])suma(p.a,k,1)}p.atk=0;p.t=-1}}

/* ---------- cada amanecer ---------- */
const TL={salina:['Salina',700,'sal',1.1],lagar:['Lagar',900,'vino',.85],telar:['Telar',1100,'pano',.8],fragua:['Fragua',1500,'hierro',.8]};
const ED={muralla:['Muralla',600,'La guarnición aguanta mucho mejor los asaltos'],mercado:['Mercado cubierto',500,'+35 doblas al día'],cuartel:['Cuartel',700,'La guarnición crece sola'],noria:['Noria',450,'Más reclutas y +15 doblas al día']};
const rentaT=(i,k)=>Math.round(M[TL[k][2]][1]*S.tw[i].p[TL[k][2]]*TL[k][3]);
function daily(){const c=[];const add=(t,n)=>{if(n)c.push([t,Math.round(n)])};let tax=0;S.tw.forEach((s,i)=>{const ct=TW[i].k=='c';if(s.o=='jugador'){tax+=((ct?70:32)+(s.ed.mercado?35:0)+(s.ed.noria?15:0))*pecho(i);if(s.ed.cuartel&&size(s.ga)<34)suma(s.ga,pick(['infante','arquero','guardia']))}s.rec=s.quem>S.day?0:Math.min(s.ed.noria?12:9,s.rec+(rnd()<.6?1:0)+(s.ed.noria?1:0));if(ct&&size(s.ga)<30&&s.o!='jugador')suma(s.ga,pick(['infante','arquero','guardia',ESP[s.o]||'tirador',pick(PROPIA[s.o]||PROPIA.libre),pick(['pavesero','alabardero','balpaves'])].filter(k=>!T[k].m)));if(rnd()<.35)s.st=RI(0,99);if(rnd()<.3)s.q=null;for(const k of MK){const b=(TW[i].m[k]||1)*precE(k,i);s.p[k]=cl(s.p[k]+(b-s.p[k])*.25+R(-.05,.05),.35,2.2)}});
 add('Rentas de tus plazas',paga10('ren',tax));let t=0;for(const i in S.tal)t+=hostile(S.tw[i].o)?0:rentaT(i,S.tal[i].k);add('Talleres',paga10('tal',t));if(S.merc)add('Contrato con '+F[S.merc].n,paga10('mer',25+S.fama*.4));if(S.vas)add('Asignación de vasallo',paga10('vas',45+S.fama*.3));
 const w=wages();add('Soldadas',-w);S.cue=c;const net=c.reduce((a,b)=>a+b[1],0);S.coin+=net;if(S.coin<0){S.coin=0;if(!con('martin'))hurt(S.army,.15);S.animo=-8;log('No alcanza para la soldada: hay deserciones')}else S.animo=Math.min(0,(S.animo||0)+3);
 let e=come14(eats());if(e>0){if(!con('martin'))hurt(S.army,.12);S.animo=-10;log('La compañía pasa hambre y algunos se marchan')}else if(food()<eats()*2)log('Quedan pocas provisiones');
 const cu=S.sk.cura+(con('amaro')?4:0);for(const k in S.army)S.army[k].h=Math.max(0,(S.army[k].h||0)-Math.ceil(S.army[k].h*(REAL()?.2:.3)+cu*.3));for(const k of['b','p'])lesion()[k]=Math.max(0,lesion()[k]-curaL());S.hp=Math.min(maxHp(),S.hp+18+cu*3);
 guerraDia();cazadores();for(const f of NAC)if(S.rel[f]<0&&S.rel[f]>-60)S.rel[f]=Math.min(0,S.rel[f]+.5);S.rp=0;
 const z=rnd();S.wx={k:climaE(z)};if(S.wx.k=='calima')log('Se levanta la calima: se ve menos y se avanza despacio');if(S.wx.k=='lluvia')log('Llueve en la Cuenca. Los caminos se hacen barro');
 for(const f of NAC){LORD[f].forEach((n,i)=>{if(!S.nob.some(q=>q.n==n)&&!S.vasa?.some(q=>q.n==n)&&!S.pre?.L.includes(n)&&!S.cau.some(q=>q.n==n)&&!S.pt.some(p=>p.k=='lord'&&p.f==f&&p.li==i)&&rnd()<.22)spawnLord(f,i)});if(!S.pt.some(p=>p.k=='caravana'&&p.f==f)&&rnd()<.4)spawnCar(f)}
 if(S.pt.filter(p=>p.k=='bandido'&&!p.h14&&!p.h15).length<(fac9()?26:34))spawnBan();if(S.day%6==0)tabernas();S.gu.forEach(q=>{if(!q.t&&S.day>=q.d)q.t=1});
 if(S.hist.c==3&&!S.pt.some(p=>p.k=='negra'))caravanaNegra();
 S.q=S.q.filter(q=>{if(q.d<S.day){log('Se agotó el plazo: '+q.n);S.fama=Math.max(0,S.fama-3);return false}return true});save()}
function gainXp(n){S.xp+=Math.round(n);while(S.xp>=need()){S.xp-=need();S.lvl++;S.pts++;S.hp=Math.min(maxHp(),S.hp+20);log(`Subes al nivel ${S.lvl}: tienes un punto que repartir`);snd('sube')}}

/* ---------- precios, tienda y encargos ---------- */
const trato=()=>S.sk.trato*.02+(con('casilda')?.05:0),price=(k,s)=>M[k][1]*s.p[k],pBuy=(k,s)=>Math.max(1,Math.round(price(k,s)*(1.1-trato()))),pSell=(k,s)=>Math.max(1,Math.round(price(k,s)*Math.min(.98,.84+trato())));
function shop(s){const q=seeded(s.st*77+3),L=Object.keys(G).filter(k=>!G[k].uni).map(k=>[q(),k]).sort((a,b)=>a[0]-b[0]).slice(0,16).map(e=>{const z=q();return e[1]+(z<.24?':1':z>.9?':3':z>.7?':2':'')});return L.sort((a,b)=>Object.keys(SL).indexOf(g(a).s)-Object.keys(SL).indexOf(g(b).s)||g(a).pr-g(b).pr)}
const pazC=f=>Math.round(120+Math.abs(Math.min(0,S.rel[f]))*6);
function mkQuest(i){const z=rnd();if(z<.36){const c=RI(1,3);return{k:'caza',c,n:`Derrota a ${c} ${c>1?'partidas':'partida'} de salteadores`,r:70+c*75,pl:8+c*4}}
 if(z<.56){const k=pick(['grano','sal','pano','hierro','aceite']),c=RI(4,8);return{k:'prov',g:k,c,to:i,n:`Trae ${c} de ${M[k][0].toLowerCase()} a ${TW[i].n}`,r:Math.round(M[k][1]*c*1.65+40),pl:14}}
 if(z<.72){const j=S.gu.findIndex((q,j)=>q.t&&hyp(GU[j].x-TW[i].x,GU[j].y-TW[i].y)<900);if(j>=0)return{k:'guar',gu:j,n:`Limpia la guarida: ${GU[j].n}`,r:360,pl:20}}
 const L=TW.map((t,j)=>j).filter(j=>j!=i&&!hostile(S.tw[j].o)),j=pick(L.length?L:[6]),d=hyp(TW[i].x-TW[j].x,TW[i].y-TW[j].y);return{k:'carta',to:j,n:`Lleva un cofre sellado a ${TW[j].n}`,r:Math.round(50+d*.11),pl:Math.ceil(d/420)+3}}
function done(q){q.ok=1;S.coin+=q.r;S.fama+=5;gainXp(25);if(q.f&&NAC.includes(q.f))S.rel[q.f]=Math.min(100,S.rel[q.f]+3);log(`Encargo cumplido: +${pl(q.r,'dobla','doblas')}`);snd('moneda')}

/* ---------- combates y sus consecuencias ---------- */
const horaB=()=>S.hr,climaB=()=>S.wx.k,moralB=()=>moralM()+(S.rei?.ley=='honor'?6:0)+(S.animo||0)+(food()>eats()*5?4:0)+Math.max(0,vari14()-2)*2;
function aplicaBajas(b){let d=0,h=0;const p=.42+S.sk.cura*.06+(con('amaro')?.2:0);for(const k in b.cas){const u=S.army[k];if(!u)continue;for(let i=0;i<b.cas[k];i++){if(rnd()<p){u.h=Math.min(u.n,(u.h||0)+1);h++}else{u.n--;d++}}u.h=Math.min(u.h||0,u.n);if(u.n<=0)delete S.army[k]}for(const k of b.ko||[])if(S.co[k])S.co[k].ko=S.day+3;return[d,h]}
function botin(p,rich=1){const c=Object.keys(G).filter(k=>G[k].pr<140+p*24&&G[k].pr>40&&!G[k].uni),k=pick(c),z=rnd();return k+(z<.4?':1':z>.96-Math.min(.1,p/600)&&rich>1?':4':z>.86?':3':z>.66?':2':'')}
function victoria(fp,foe,b,ex={}){S.est.bat++;S.est.win++;S.est.kill+=b.kills||0;const[d,h]=aplicaBajas(b),c=Math.round(bolsa10(fp,foe,b,ex)*ecoD()*(1+(S.sk.saqueo||0)*.08)),fm=Math.max(1,Math.round(fp/5)),xp=fp*3+(b.kills||0)*5;S.coin+=c;S.fama+=fm;gainXp(xp);const n=size(S.army)||1,ks=con('tomasa')?1.4:1;for(const k in S.army)S.army[k].xp+=Math.round(fp*9*ks*S.army[k].n/n);
 const l=[`${pl(c,'dobla','doblas')}`],it=[];const ti=.4+fp/80;for(let i=0;i<3;i++)if(rnd()<ti-i*.35){const k=botin10(fp,ex.rich,b);S.bag.push(k);it.push(k)}const f=RI(1,3)+Math.floor(fp/30);S.g.grano+=f;l.push(`${f} de grano`);if(ex.good){for(let i=0;i<10;i++)S.g[pick(['sal','pano','hierro','vino','cobre','aceite'])]++;l.push('10 fardos de mercancía')}
 let pr=0;for(const k in b.down||{})for(let i=0;i<b.down[k];i++)if(!T[k].hero&&rnd()<.3){S.pri[k]=(S.pri[k]||0)+1;pr++}const mx=8+S.sk.mando*3+Math.floor(size(S.army)*.6);let tt=Object.values(S.pri).reduce((a,x)=>a+x,0);for(const k in S.pri)while(tt>mx&&S.pri[k]>0){S.pri[k]--;tt--}for(const k in S.pri)if(!S.pri[k])delete S.pri[k];
 for(const q of S.q)if(q.k=='caza'&&foe=='salteador'&&!ex.gu){q.c--;if(q.c<=0)done(q)}S.q=S.q.filter(q=>!q.ok);snd('moneda');
 return `<div class="res">${b.solo?'':`<div><b>${b.kills??0}</b>${b.kills==1?'derribado':'derribados'} por ti</div>`}<div><b>${d}</b>${d==1?'muerto':'muertos'}</div><div><b>${h}</b>${h==1?'herido':'heridos'}</div><div><b>${pr}</b>${pr==1?'prisionero':'prisioneros'}</div></div>${d+h?`<p>Han caído ${listaY(Object.entries(b.cas).filter(e=>e[1]).map(([k,n])=>n+' '+tropas(k,n)))}.</p>`:'<p>Vuelven todos. Hoy se cena con ruido.</p>'}<p>Botín: ${l.join(', ')}. Fama +${fm}, experiencia +${Math.round(xp)}.</p>${it.length?`<div class="its">${it.map(k=>`<div><canvas width="96" height="60" data-ic="w|${k}"></canvas><small>${g(k).n}</small></div>`).join('')}</div>`:''}`}
function derrota(bat){if(bat?.solo)return rota(bat);S.est.bat++;const l=Math.round(S.coin*(fac9()?.4:.6));S.coin-=l;for(const k in S.army){S.army[k].n=Math.floor(S.army[k].n*.25);S.army[k].h=0;if(!S.army[k].n)delete S.army[k]}for(const k in S.co)S.co[k].ko=S.day+3;S.pri={};let b=6,m=1e9;TW.forEach((t,i)=>{const d=hyp(t.x-S.x,t.y-S.y);if(d<m&&!hostile(S.tw[i].o)){m=d;b=i}});S.x=TW[b].x;S.y=TW[b].y+86;S.day+=2;S.hp=maxHp()*.45;S.safe=24;S.fama=Math.max(0,S.fama-4);cam.x=S.x;cam.y=S.y;rastro=[];save();
 show('Derrota',`Despiertas cerca de ${TW[b].n}`,`<p>Unos arrieros te encontraron entre la sal, con un hilo de vida. Has perdido ${l?pl(l,'dobla','doblas')+' y ':''}a la mayor parte de la compañía, pero no el estandarte.</p><div class="acts">${bt('cerrar','Levantarse','',0,'go')}</div>`,false)}
const lossSim=fr=>{const c={};for(const k in S.army){let n=0;for(let i=0;i<S.army[k].n-(S.army[k].h||0);i++)if(rnd()<fr)n++;if(n)c[k]=n}return{cas:c,ko:[],kills:0}};
let enc=null;
function vecinos(p){const al=[],en=[];for(const q of S.pt){if(q==p||q.k!='lord'||hyp(q.x-S.x,q.y-S.y)>(cao15()?200:130))continue;if(q.f==p.f)en.push(q);else if(!hostile(q.f)&&(p.f=='salteador'||p.f=='balanza'||war(q.f,p.f)))al.push(q)}return{al,en}}
function finCombate(p,v){return(win,b,flee)=>{const f=p.fp;mengua(v.al,b.casAl);if(!win)mengua([p,...v.en],b.down);const cer=[...new Set([p,...v.en].filter(q=>q.sit).map(q=>q.sit-1))],sq=[p,...v.en].filter(q=>q.saq>0&&S.pla[q.f]).map(q=>S.pla[q.f].i);if(win){S.pt=S.pt.filter(q=>q!=p&&!v.en.includes(q));S.safe=3;const r=victoria(f,p.f,b,{good:p.k=='caravana'||p.k=='negra',rich:p.k=='lord'?1.6:1});let ex='';for(const q of[p,...v.en])if(NAC.includes(q.f)){S.rel[q.f]=Math.max(-100,S.rel[q.f]-(q.k=='lord'?10:18));if(q.k=='lord'&&rnd()<(b.down?.['l_'+q.n]?1:.35)){S.nob.push({n:q.n,f:q.f});ex+=`<p><b>${q.n}</b> entrega su espada. Puedes pedir rescate o soltar a tu noble prisionero desde Compañía.</p>`}const a=S.merc||S.vas;if(a&&war(a,q.f)){S.rel[a]=Math.min(100,S.rel[a]+6);punto(a,q.f,q.k=='lord'?9:3);if(q.k=='lord')apunta(a,q.f,`${S.name} derrota a ${q.n}`)}}for(const q of v.al)S.rel[q.f]=Math.min(100,S.rel[q.f]+4);for(const i of cer)if(S.tw[i].sit&&!S.pt.some(q=>q.sit==i+1)){const o=S.tw[i].o;if(S.rel[o]!=null&&!hostile(o))S.rel[o]=Math.min(100,S.rel[o]+14);S.fama+=6;levanta(i,`${S.name} rompe el sitio de ${TW[i].n}`);ex+=`<p>El cerco de <b>${TW[i].n}</b> se deshace.</p>`}for(const i of sq){const o=S.tw[i].o;if(S.rel[o]!=null&&!hostile(o))S.rel[o]=Math.min(100,S.rel[o]+10);ex+=`<p>Los vecinos de <b>${TW[i].n}</b> apagan los primeros tejados. Hoy duermen en casa.</p>`}
   save();const cont=historiaVictoria(p);show('Victoria',`Has vencido a ${p.n}`,r+ex+`<div class="acts">${cont?bt('op',cont[0],opi(cont[1]),0,'go'):bt('cerrar','Continuar','',0,'go')}</div>`,false)}
  else if(flee){aplicaBajas(b);hurt(S.army,.2);S.safe=8;save();show('Retirada','Rompes el contacto',`<p>Escapas, aunque la retaguardia paga el precio. Quedan ${size(S.army)} contigo.</p><div class="acts">${bt('cerrar','Continuar','',0,'go')}</div>`,false)}else derrota(b)}}

/* ---------- historia: el agua amarga ---------- */
const GEN={tomasa:{n:'Tomasa Briz «la Zurda»',r:()=>rCo('tomasa')},ede:{n:'Edelmira Sanz, pocera',r:()=>({s:61,mujer:1,vieja:1,piel:2,pelo:'#6b645f',h:0,F:FF('garza')})},ulp:{n:'Maese Ulpiano Reta',r:()=>({s:21,h:-1,barba:'#8b857f',pelo:'#8b857f',piel:1,cic:1,F:FF('balanza')})},conc:{n:'Rosendo Vela, voz de El Cruce',r:()=>({s:88,h:0,piel:2,barba:'#3b2417',F:FF('libre')})},aguador:{n:'Yago, aguador de El Cruce',r:()=>({s:41,h:0,piel:1,barba:'#5a3a22',F:FF('libre')})}};
const rCo=k=>Object.assign({s:Object.keys(CO).indexOf(k)*31+4,F:FF('jugador')},T['h_'+k].k);
const REYR={garza:{s:3,rey:1,mujer:1,vieja:1,pelo:'#8b857f',h:-1,piel:1},ocre:{s:9,rey:1,h:-1,piel:0},espino:{s:14,mujer:1,vieja:1,h:0,piel:2}};
const persona=(n,f)=>{let s=7;for(const c of n)s=(s*31+c.charCodeAt(0))%9973;return{n,r:()=>({s,F:FF(f),mujer:MUJ.test(n)?1:0,t:'malla',h:s%3?2:-1})}};
const CAP=[['La compañía de tu tía','Aprende a pelear con Tomasa'],['Primera soldada','Derrota a una partida de salteadores'],['El pozo que amarga','Ve a Pozo Hondo y pregunta por el agua'],['La caravana negra','Intercepta la caravana negra cerca de Las Eras'],['El libro de cuentas','Entrega el libro en Torregarza, Almagra, Zarzal o El Cruce'],['Hace falta una hueste','Reúne 25 personas y 50 de fama, y vuelve a El Cruce'],['La noche de los pozos','Defiende El Cruce esta noche'],['Faro Seco','Toma la fortaleza de la Balanza'],['El precio del agua','Decide qué hacer con la Balanza'],['Epílogo','La Cuenca sigue. Conquista cuatro ciudades para dominarla']];
function objetivo(){const c=S.hist.c,t=i=>({x:TW[i].x,y:TW[i].y,tw:i});if(c==2)return[t(8)];if(c==3){const p=S.pt.find(q=>q.k=='negra');return p?[{x:p.x,y:p.y}]:[]}if(c==4)return[0,2,4,6].map(t);if(c==5&&listaHueste()||c==6)return[t(6)];if(c==7)return[{x:FARO.x,y:FARO.y}];return[]}
const listaHueste=()=>size(S.army)+Object.keys(S.co).length>=25&&S.fama>=50;
function caravanaNegra(){P0({k:'negra',f:'balanza',n:'La caravana negra',x:2120,y:1330,hx:2160,hy:1340,a:A_({sayon:4*DIF[OPT.dif].tam,virote:2,bandido:4,quebrantahuesos:1,[tSenor('El Aforador','balanza')]:1})})}
function historiaVictoria(p){const h=S.hist;if(h.c==1&&p.f=='salteador'){h.c=2;save();return['Registrar al cabecilla',()=>habla(GEN.tomasa,['Mira esto. Sal negra, y no de cocina: la usan los curtidores para matar la raíz del pelo.','Un puñado en un pozo y el agua amarga durante meses. Y llevaba este sello: una balanza.','En Pozo Hondo hace semanas que nadie bebe del pozo. Yo empezaría por ahí.'],[['Iremos a Pozo Hondo',()=>{closeP();log('Nuevo capítulo: El pozo que amarga')}]])]}
 if(p.k=='negra'){if(!h.negra)h.negra='vencido';h.c=4;S.bag.push('nasal:2');save();return['Abrir el cofre del carro',()=>habla(GEN.tomasa,['Doce barriles de sal negra. Y un libro de cuentas.','Aquí están las tres banderas, una debajo de otra. La Balanza les presta para pagar la guerra, les amarga los pozos y luego les vende el agua.','Este libro vale más que tu cabeza. Decide a quién se lo enseñas, porque solo podrás hacerlo una vez.'],[['Guardar el libro',()=>{closeP();log('Nuevo capítulo: El libro de cuentas')}]])]}return null}
/* devuelve true si la historia toma la palabra al llegar */
function escenaPozoHondo(){
  const h=S.hist,nuno={n:'Nuño Cascajo, molinero',r:()=>({s:73,h:0,piel:0,barba:'#6b645f',F:FF('garza')})};
  const seguir=()=>habla(GEN.ede,['El hombre de negro llega siempre por el este, desde Las Eras. Lleva carros tapados y gente que no habla.','Y trae sal negra en los barriles. Con eso se mata la raíz del pelo y se pudre la sed.'],[
    ['Pagar agua para la aldea (100 doblas)',()=>{S.coin-=100;S.rel.garza+=10;S.fama+=6;h.agua=1;h.c=3;caravanaNegra();console.log('Escena Pozo Hondo: agua pagada, testigo '+(h.pozoDec||'?'));habla(GEN.ede,['Cien doblas son un mes de niños sin fiebre. No lo olvidaré.','Ve a Las Eras y busca unos carros tapados. Que no te vean antes de verte.'],[['Buscaré esos carros',fin3]])},()=>S.coin<100],
    ['Prometer que encontrarás al culpable',()=>{h.c=3;caravanaNegra();console.log('Escena Pozo Hondo: promesa, testigo '+(h.pozoDec||'?'));habla(GEN.ede,['Promesas. De eso el pozo sí está lleno.','Pero si vas en serio: los carros vienen de Las Eras, tapados, con gente que no habla.'],[['Buscaré esos carros',fin3]])}]
  ]);
  const decidir=(k,fn)=>logo=>{h.pozoDec=k;if(fn)fn();save();console.log('Decisión de Pozo Hondo: '+k);seguir()};
  habla(GEN.ede,['Bebe si quieres. Ya no mata. Solo te quita las ganas de seguir.','Mi abuela abrió este pozo con las manos. Ahora viene un hombre de negro cada luna y nos vende agua de su cisterna, a dobla el cántaro.','Dice que la culpa es de la Liga. A los de la Liga les dirá que es nuestra.'],[
    ['Preguntar quién más vio el agua',()=>habla(nuno,['Yo no vi hombre de negro ninguno. Lo que vi fue a Edelmira cerrando el pozo de noche, con un saco al hombro.','Y ya me dirá usted por qué el agua amarga justo desde que ella dejó de vender cántaros.','La sal negra se compra en la feria, no viene en carros de nadie.'],[
      ['Creer a Edelmira: la Balanza envenena el pozo',decidir('edel',()=>{S.rel.garza=Math.min(100,(S.rel.garza||0)+6);S.fama+=3})],
      ['Creer a Nuño: Edelmira miente',decidir('nuno',()=>{S.rel.libre=Math.min(100,(S.rel.libre||0)+4);S.fama+=1})],
      ['No creer a ninguno y buscar pruebas',decidir('prueba',()=>{S.fama+=2;S.rel.garza=Math.min(100,(S.rel.garza||0)+2)})]
    ])],
    ['Preguntar a Edelmira por el agua',()=>habla(GEN.ede,['Huele a hierro y a moneda vieja. Eso no lo hace el cielo.','Nuño dice que me vio de noche con un saco. Era harina para el pan de los que no tienen.','Pregúntele quién le compra la molienda desde que el pozo está malo.'],[
      ['Creer a Edelmira: la Balanza envenena el pozo',decidir('edel',()=>{S.rel.garza=Math.min(100,(S.rel.garza||0)+6);S.fama+=3})],
      ['Creer a Nuño: Edelmira miente',decidir('nuno',()=>{S.rel.libre=Math.min(100,(S.rel.libre||0)+4);S.fama+=1})],
      ['No creer a ninguno y buscar pruebas',decidir('prueba',()=>{S.fama+=2;S.rel.garza=Math.min(100,(S.rel.garza||0)+2)})]
    ])]
  ]);
}
function historiaLlegada(i){const h=S.hist;if(h.c==2&&i==8){escenaPozoHondo();return true}
  if(h.c==1&&!h.aguador&&i==6){escenaAguador();return true}
  const L={0:'garza',2:'ocre',4:'espino',6:'libre'}[i];if(h.c==4&&L){const q=L=='libre'?GEN.conc:{n:REY[L],r:()=>Object.assign({F:FF(L)},REYR[L])},tx={garza:['Mi firma. Mi propia firma, al lado de la del Síndico. Qué caligrafía tan honrada para una vergüenza así.','La Casa Garza paga sus deudas. Esta la pagará con lanzas.'],ocre:['He sumado estas cifras tres veces y las tres dan lo mismo: idiotas.','La Liga no perdona un mal negocio. Tendrás ballestas cuando las pidas.'],espino:['Rezamos por la lluvia mientras pagábamos a quien envenenaba la tierra.','La Hermandad caminará contigo. Descalza, si hace falta.'],libre:['¿Me lo traes a mí? No tengo ejército, solo un cruce de caminos y mala memoria.','Haremos copias. Que lo lean los arrieros en voz alta en cada mercado. Eso duele más que una lanza.']}[L];
  habla(q,tx,[[`Entregar el libro a ${L=='libre'?'El Cruce':F[L].n}`,()=>{h.lado=L;h.c=5;S.fama+=12;if(L=='libre'){S.rel.libre=60;for(const f of NAC)S.rel[f]=Math.min(100,S.rel[f]+8);S.coin+=150}else{S.rel[L]=Math.min(100,Math.max(S.rel[L],0)+35);S.coin+=400}log('Nuevo capítulo: Hace falta una hueste');save();pTown()}],['Todavía no',()=>pTown()]]);return true}
  if((h.c==5&&listaHueste()||h.c==6)&&i==6){h.c=6;habla(GEN.conc,['Llegas a tiempo y a deshora. Los vigías han visto antorchas al este: vienen por el pozo de El Cruce, el último que queda limpio.',`${h.lado=='libre'?'Los arrieros han dejado las mulas y han cogido las hoces.':'Los tuyos han mandado gente, como prometieron.'} Tenemos la muralla vieja, tres brechas y esta noche.`],[['Defender El Cruce',nochePozos],['Necesito prepararme',()=>pTown()]]);return true}return false}
function escenaAguador(){
  const h=S.hist;
  habla(GEN.aguador,['Me han reventado los cántaros y la espalda. Tres rufianes, ahí mismo, junto al camino de las norias.','Llevaba agua limpia para El Cruce. Ahora la bebe la tierra.','Si no les paras los pies, mañana volverán por el pozo.'],[
    ['Curarle las heridas y prometer justicia',()=>{h.aguador='justo';S.fama+=2;S.rel.libre=Math.min(100,S.rel.libre+4);log('Yago se ata un trapo al hombro y te señala el camino');save();peleaAguador()}],
    ['Darle 20 doblas para cántaros nuevos',()=>{S.coin=Math.max(0,S.coin-20);h.aguador='generoso';S.rel.libre=Math.min(100,S.rel.libre+6);log('Yago esconde las doblas como si quemaran');save();peleaAguador()},()=>S.coin<20],
    ['Preguntarle qué vio antes de pelear',()=>{h.aguador='astuto';S.fama+=1;save();habla(GEN.aguador,['Vi sal en sus botas. Sal negra, no de cocina. Y hablaban de Pozo Hondo como quien habla de una mina.','Eso es todo lo que sé. El resto te lo cuentan ellos, si les dejas lengua.'],[['Ahora voy a por ellos',peleaAguador]])}]
  ]);
}
function peleaAguador(){
  const z=DIF[OPT.dif].tam,fa=A_({bandido:Math.round(3*z),hondero:Math.round(2*z),batidor:1}),fp=pw(fa);
  closeP();
  startBattle({tipo:'campo',mine:[{a:S.army,f:'jugador',me:1}],foe:[{a:fa,f:'salteador'}],heroes:heroes(),kind:'oasis',hora:cl(S.hr,7,19),clima:climaB(),moral:moralB()+4,end(w,b,fl){
    cur=6;
    if(w){
      const r=victoria(fp,'salteador',b,{});
      S.hist.c=Math.max(S.hist.c,2);
      save();
      show('Junto al camino','Yago respira',r+`<p>Yago recoge un trozo de cántaro y lo mira como si fuera un muerto.</p><p>«En Pozo Hondo pasa algo raro —dice al fin—. El agua amarga y nadie se atreve a decir quién la toca. Pregunta por Edelmira, la pocera. Ella no calla ni dormida.»</p><div class="acts">${bt('op','Ir a Pozo Hondo',opi(()=>{closeP();log('Nuevo capítulo: El pozo que amarga');save()}),0,'go')}${bt('cerrar','Seguir por ahora','',0,'')}</div>`,false);
    }else if(fl){
      aplicaBajas(b);hurt(S.army,.15);S.safe=8;save();
      S.hist.c=Math.max(S.hist.c,2);
      show('Retirada','El camino de las norias',`<p>Los salteadores se pierden entre los juncos. Yago te mira desde el suelo, sin reproche, que es peor.</p><p>«Pozo Hondo —jadea—. Pregunta allí por el agua. Yo ya no corro más.»</p><div class="acts">${bt('cerrar','Continuar','',0,'go')}</div>`,false);
    }else derrota(b);
  }});
}
function escenaCaravana(p){
  const v=vecinos(p);enc={p,v};S.safe=0;const h=S.hist,cost=180;
  const ops=[bt('op','Presentar batalla',opi(()=>{h.negra='vencido';save();closeP();X.luchar()}),0,'go'),
    bt('op','Seguirles de lejos hasta Las Eras',opi(()=>seguirNegra(p))),
    bt('op',`Comprarles el cargamento y su silencio (${cost} doblas)`,opi(()=>comprarNegra(p,cost)),()=>S.coin<cost),
    bt('cerrar','Apartarse del camino','',0,'')].join('');
  show('La caravana negra','El Aforador',`<p class="lead">Seis carros tapados y ni una voz alta. Delante, un hombrón de capa negra lleva la cuenta con tiza en la tapa de un barril.</p><p>«Apartaos del camino —dice sin mirar—. Esto no es mercancía para curiosos, y el que pregunta demasiado acaba bebiendo de un pozo seco.»</p><p>Llevan ${size(p.a)} hombres: ${listArmy(p.a)}.</p><div class="ops">${ops}</div>`,false);
}
function seguirNegra(p){
  const h=S.hist;h.negra='seguido';S.fama+=6;S.bag.push('nasal:2');S.pt=S.pt.filter(q=>q!=p);h.c=4;save();closeP();
  show('Tras los carros tapados','Las Eras',`<p class="lead">Los sigues entre los prados hasta un almacén sin enseña. El Aforador descarga barriles y firma un pliego: «maese Ulpiano Reta, de la Balanza».</p><p>Te cuelas por la ventana trasera y sales con un barril picado y una copia del libro de cuentas. Tardarán días en saber que les falta.</p><div class="acts">${bt('op','Guardar el libro',opi(()=>{closeP();log('Nuevo capítulo: El libro de cuentas')}),0,'go')}</div>`,false);
}
function comprarNegra(p,cost){
  const h=S.hist;S.coin-=cost;h.negra='comprado';h.negraPago=cost;S.fama+=2;S.bag.push('nasal:2');S.pt=S.pt.filter(q=>q!=p);h.c=4;save();closeP();
  show('Trato con el Aforador','Las Eras',`<p class="lead">Contáis las doblas sobre la tapa de un barril. El Aforador sonríe y aparta un carro: «Nunca he vendido conciencia tan cara. Que aproveche el libro.»</p><p>Se marcha con sus carros y tu bolsa pesa menos. Al menos esta vez el agua amarga tiene nombre y cuenta.</p><div class="acts">${bt('op','Guardar el libro',opi(()=>{closeP();log('Nuevo capítulo: El libro de cuentas')}),0,'go')}</div>`,false);
}
function ecoNegra(){return {vencido:'La caravana negra no volvió a cruzar Las Eras: sus barriles ardieron en la cuneta.',seguido:'Aquel invierno se supo que El Aforador había perdido su libro, y que la Balanza ya no sabía quién debía qué.',comprado:'El Aforador murió rico, diciendo que en Las Eras había comprado la mejor conciencia de la Cuenca.'}[S.hist.negra]||''}
const fin3=()=>{closeP();save();log('Nuevo capítulo: La caravana negra')};
function casoNoche(){const n=S?.hist?.noche;if(n){if(!n.p)return 'pozo';return (n.b|0)>=3?'salvo':'barrio'}return 'salvo'}
function escenaRosendo(){const k=S.hist.nocheDec,R={abierto:['El pozo no ha cerrado en toda la mañana. Cuatro familias se turnan el cubo y nadie paga.','Mala cosa para quien vende agua; buena para quien tiene sed.'],tasa:['El pozo da doblas, sí. También da murmuraciones: ahora el agua tiene dueño.','Los cántaros pesan más cuando se pagan.'],acoger:['Los del barrio perdido duermen junto al pozo. Les diste mantas y un sitio; no lo olvidarán.','Los tuyos tienen una mano más para mañana.'],hondo:['Los que quedaron sin casa se fueron a Pozo Hondo. Edelmira les abrió la puerta sin preguntar de dónde venían.','Los de Pozo Hondo tienen buena memoria para el pan compartido.'],muralla:['Los del barrio perdido apilan piedras por un cántaro. La muralla crece; el rencor también.','Las doblas de las tejas ya están en tu bolsa.'],'agua-hondo':['Volvieron cuatro cubas desde Pozo Hondo. Edelmira no quiso doblas.','El agua es dulce; la deuda con ellos se paga de otra manera.'],cisterna:['La cisterna de la Balanza llegó al alba. El agua es limpia y la cuenta también: ciento veinte doblas.','El cobrador se fue silbando.'],aljibes:['Dos dedos de agua por familia y la palabra dada. El Cruce aguanta con eso.','Los niños miran el cielo más que el pozo.']},base=[...(S.hist.negra==='vencido'?['Los arrieros aún hablan de la caravana negra que quedó tiesa junto a Las Eras.']:S.hist.negra==='seguido'?['Dicen que seguiste los carros negros hasta su almacén y les tomaste las cuentas por la espalda.']:S.hist.negra==='comprado'?['Hay quien vio doblas tuyas cambiar de mano junto a Las Eras. Nadie sabe por qué.']:[]),'Uno de los sayones habla. Su amo está en Faro Seco, al este de aquí, contando doblas como siempre.','Cuando no hay barco que guiar, un faro solo sirve para vigilar. Ve y apágalo.'];habla(GEN.conc,[...(R[k]||[]),...base],[['A Faro Seco',()=>{closeP();log('Nuevo capítulo: Faro Seco')}]])}
function amanecerNoche(b,r){const h=S.hist,n=h.noche||{b:3,p:1},c=casoNoche();if(b?.ns)n.perdidos=b.ns.bar.filter(z=>z.perdido).map(z=>z.n);const pj=n.perdidos&&n.perdidos.length?n.perdidos.join(' y '):'Un barrio',bp=n.b|0,op=(t,k,fn,d)=>({t,k,fn,d});let sub,tx,ops;if(c=='pozo'){sub='El pozo está envenenado';tx='La sal negra flota en el brocal. Los que siguen en pie miran el agua como quien mira a un muerto, y hay que decidir de dónde beberá El Cruce.';ops=[op('Mandar a por agua limpia a Pozo Hondo','agua-hondo',()=>{S.rel.garza=Math.min(100,(S.rel.garza||0)+8);S.fama+=4}),op('Comprar la cisterna de la Balanza (120 doblas)','cisterna',()=>{S.coin-=120;S.fama+=1},()=>S.coin<120),op('Racionar los aljibes y aguantar','aljibes',()=>{S.fama+=6;S.rel.libre=Math.min(100,(S.rel.libre||0)+6)})]}else if(c=='barrio'){sub=bp>=2?'Un barrio perdido, el pozo sigue limpio':bp==1?'Dos barrios perdidos, el pozo sigue limpio':'Sin barrios en pie, el pozo sigue limpio';tx=`${pj} ardió hasta los cimientos. El pozo amanece limpio, pero hay familias sin techo y sin pan. ¿Qué haces con ellos?`;ops=[op('Acogerlos junto al pozo','acoger',()=>{S.fama+=8;S.rel.libre=Math.min(100,(S.rel.libre||0)+8)}),op('Mandarlos a Pozo Hondo','hondo',()=>{S.rel.garza=Math.min(100,(S.rel.garza||0)+8);S.fama+=2}),op('Ponerlos a reconstruir por un cántaro','muralla',()=>{S.fama+=3;S.coin+=40})]}else{sub='El pozo sigue limpio';tx='La Balanza recoge a sus muertos y el agua corre clara. El Cruce ha aguantado entero, y el pozo es ahora la única cosa que todos miran. ¿Qué haces con él?';ops=[op('Abrir el pozo a todo El Cruce','abierto',()=>{S.fama+=8;S.rel.libre=Math.min(100,(S.rel.libre||0)+10)}),op('Guardar la llave y cobrar el cántaro','tasa',()=>{S.coin+=140;S.rel.libre=Math.max(-100,(S.rel.libre||0)-8)})]}const acts=ops.map((o,i)=>bt('op',o.t,opi(()=>{h.nocheDec=o.k;if(o.fn)o.fn();save();log('Amanece en El Cruce: '+o.t);escenaRosendo()}),o.d?o.d():0,i?'':'go')).join('');show('Amanece en El Cruce',sub,r+`<p>${tx}</p><div class="acts">${acts}</div>`,false)}
function dichoUlpiano(){const k=S.hist.nocheDec;return({abierto:'En El Cruce me contaron que abriste el pozo a todos. Mala escuela para el negocio del agua.',tasa:'Y luego pusiste precio al pozo de El Cruce. No te juzgo: todos cobramos por lo que escasea.',acoger:'Los sin techo de tu barrio perdido aún rezan por ti. Yo cobro por rezar, claro.',hondo:'Los tuyos se fueron a Pozo Hondo con Edelmira. Esa mujer tiene memoria larga.',muralla:'Los del barrio perdido apilan piedras por un cántaro. La muralla crece; el rencor también.','agua-hondo':'Mandas traer agua de Pozo Hondo. Edelmira no cobra doblas; cobra favores.',cisterna:'Me compraste una cisterna de agua limpia. Nunca dije que el pozo amargo fuera culpa mía; solo cobré.',aljibes:'Aguantaste con aljibes antes que comprarme agua. Lo respeto, aunque fuera mal negocio para mí.'}[k]||'')+' '+({vencido:'Todavía hay barro negro donde enterraste a mi caravana.',seguido:'Te vi contar mis carros desde un ribazo. No te di la espalda por descuido.',comprado:'Mis doblas cantaron en tu bolsa. Ese ruido no se olvida.'}[S.hist.negra]||'')}
function ecoNoche(){const k=S.hist.nocheDec;return({abierto:'En El Cruce el pozo sigue sin candado: quien tiene sed bebe, y eso no se paga con doblas.',tasa:'En El Cruce el pozo tiene tasa y guardia; las doblas entran, pero las miradas ya no son las mismas.',acoger:'Los del barrio perdido levantaron sus casas junto al pozo; aún guardan un plato para el que no tiene.',hondo:'En Pozo Hondo los acogidos de El Cruce llenan sus cubas primero, y Edelmira no deja que se olvide.',muralla:'La muralla de El Cruce se levantó sobre escombros y rencor; los que apilaron las piedras aún piden su cántaro.','agua-hondo':'Las cubas de Pozo Hondo siguen entrando en El Cruce; Edelmira no cobró doblas, cobró palabra.',cisterna:'La cisterna de la Balanza tardó mucho en secarse del todo en El Cruce; el recibo aún corría de mano en mano.',aljibes:'En El Cruce aprendieron a medir el agua por dedos; cuando el pozo sanó, nadie volvió a derrocharla.'}[k]||'')}
const apoyo=()=>{const b=S.hist.lado&&S.hist.lado!='libre'?[{a:A_({infante:7,[ESP[S.hist.lado]]:5,guardia:3}),f:S.hist.lado}]:[{a:A_({leva:12,arquero:5}),f:'libre'}],k=S.hist.nocheDec;if(k=='abierto')b.push({a:A_({leva:6,arquero:2}),f:'libre'});else if(k=='acoger')b.push({a:A_({leva:5}),f:'libre'});else if(k=='hondo')b.push({a:A_({infante:2,arquero:2}),f:'garza'});else if(k=='agua-hondo')b.push({a:A_({infante:2}),f:'garza'});else if(k=='aljibes')b.push({a:A_({leva:3}),f:'libre'});return b};
function nochePozos(){const z=DIF[OPT.dif].tam,fa=A_({sayon:12*z,virote:7*z,bandido:8*z,batidor:3*z,quebrantahuesos:1,tinajero:1,cabecilla:1}),fp=pw(fa);closeP();startBattle({tipo:'defensa',mine:[{a:S.army,f:'jugador',me:1},...apoyo()],foe:[{a:fa,f:'balanza'}],heroes:heroes(),kind:'oasis',hora:22.5,clima:'claro',brecha:'trabuquete',moral:moralB()+6,end(w,b,fl){if(w){S.hist.c=7;S.day++;S.hr=7;const r=victoria(fp*.7,'balanza',b,{rich:1.4});S.fama+=15;if(!S.hist.noche&&b?.ns)S.hist.noche={b:b.ns.bar.filter(z=>!z.perdido).length,p:b.ns.pozo.perdido?0:1};save();amanecerNoche(b,r)}else if(fl){aplicaBajas(b);hurt(S.army,.2);save();show('El pozo resiste, por ahora','Repliegue',`<p>Los de El Cruce aguantan tras las casas y la Balanza se retira a lamerse las heridas. Volverán. Regresa a El Cruce cuando tengas más gente.</p><div class="acts">${bt('cerrar','Continuar','',0,'go')}</div>`,false)}else derrota(b)}})}
function asaltoFaro(br){const z=DIF[OPT.dif].tam,fa=A_({sayon:11*z,virote:6*z,guardia:2,quebrantahuesos:1,tinajero:2,alferez:1}),fp=pw(fa)+16;fa.maestre={n:1,h:0,xp:0};closeP();startBattle({tipo:'asalto',mine:[{a:S.army,f:'jugador',me:1},...apoyo()],foe:[{a:fa,f:'balanza'}],heroes:heroes(),kind:'roca',hora:S.hr,clima:climaB(),brecha:br,moral:moralB()+6,end(w,b,fl){if(w){S.hist.c=8;const r=victoria(fp,'balanza',b,{rich:2.6});S.bag.push('mandoble:4');S.fama+=25;save();show('Faro Seco ha caído','El Maestre está de rodillas',r+`<div class="acts">${bt('op','Subir al faro',opi(finalHist),0,'go')}</div>`,false)}else if(fl){aplicaBajas(b);hurt(S.army,.2);S.safe=8;save();show('Asalto fallido','Faro Seco',`<p>Te retiras con ${size(S.army)} de los tuyos.</p><div class="acts">${bt('cerrar','Continuar','',0,'go')}</div>`,false)}else derrota(b)}})}
function finalHist(){const extra=dichoUlpiano(),eco=[ecoNoche(),ecoNegra()].filter(Boolean).join(' '),tx=s=>s+(eco?' '+eco:'');habla(GEN.ulp,['Enhorabuena. Has vencido a un contable.',...(extra?[extra]:[]),'Todos firmaron, ¿sabes? Yo solo puse la tinta. Quema mis libros y mañana vendrá otro con mejor letra.','Así que dime, ¿qué va a ser?'],[['Quemar todas las deudas',()=>epi(tx('Las llamas se ven desde Zarzal hasta Almagra. Nadie en la Cuenca debe nada a nadie, y por unas semanas la gente no sabe qué hacer con las manos. Los pozos se limpian uno a uno. En Pozo Hondo, Edelmira bebe la primera.'),()=>{S.fama+=60;for(const f of[...NAC,'libre'])S.rel[f]=Math.min(100,Math.max(S.rel[f],0)+25);S.war={}})],[S.hist.lado=='libre'?'Entregar el Faro al concejo de El Cruce':`Entregar la Balanza a ${laF(S.hist.lado)}`,()=>epi(tx(S.hist.lado=='libre'?'El concejo convierte el faro en granero. Es el edificio más feo y más útil de la Cuenca. Cada aldea tiene una llave, y todas las llaves tienen que girar a la vez.':`${REY[S.hist.lado]} cuelga el sello de la balanza en su salón. Los otros dos tronos entienden el mensaje. Hay paz, de esa que se parece mucho al miedo.`),()=>{S.fama+=30;S.coin+=1800;if(S.hist.lado!='libre')S.rel[S.hist.lado]=100;else S.rel.libre=100})],['Quedarte con el negocio',()=>epi(tx('Te sientas en la silla de Ulpiano. Está todavía caliente. Tomasa te mira un rato largo, deja su espada sobre la mesa y sale sin decir nada. El agua vuelve a correr, a dobla el cántaro.'),()=>{S.coin+=5200;S.hist.negro=1;for(const f of NAC)S.rel[f]-=10;delete S.co.tomasa})]])}
function epi(t,fn){fn();S.hist.c=9;S.hist.fin=t;save();snd('sube');show('El agua amarga',`Fin de la historia, día ${S.day}`,`<p class="lead">${t}</p><div class="res"><div><b>${S.est.win}</b>batallas ganadas</div><div><b>${S.est.kill}</b>derribados por ti</div><div><b>${S.fama}</b>de fama</div><div><b>${Object.keys(S.co).length}</b>compañeros</div></div><p>La Cuenca sigue ahí fuera. Aún puedes dominarla tomando cuatro ciudades.</p><div class="acts">${bt('cerrar','Seguir cabalgando','',0,'go')}</div>`,false)}

/* ---------- entrenamiento ---------- */
function entrena(){closeP();let x0;const hp=()=>B.u.filter(u=>u.side&&!u.dead);startBattle({tipo:'instruccion',mine:[{a:A_({leva:3}),f:'jugador',me:1}],foe:[{a:A_({monigote:2}),f:'libre'}],kind:'arena',hora:9.5,clima:'claro',guion:[
  {ini(){for(const u of B.u)if(!u.pl){u.stun=1e6}x0=P.x},t:()=>touch?(B.v3?'Arrastra el dedo para mirar y mueve la palanca. Acércate a los monigotes':'Mueve la palanca y acércate a los monigotes'):B.v3?'Haz clic para mirar con el ratón y muévete con W A S D. Acércate a los monigotes':'Muévete con W A S D y acércate a los monigotes',ok:()=>hyp(P.x-x0,P.y-400)>220},
  {ini(){B.k0=B.kills},t:()=>touch?'Mantén «Atacar» para cargar el golpe y suelta. Cuanto más cargues, más fuerte':B.v3?'Mantén el clic izquierdo para cargar el golpe y suelta. Mueve el ratón al pulsar para elegir el lado; hacia arriba golpeas desde lo alto':'Mantén el clic izquierdo para cargar el golpe y suelta. A plena carga golpeas desde arriba',ok:()=>B.kills>B.k0||hp().some(u=>u.hp<u.max*.5)},
  {ini(){const u=hp()[0]||alta(['monigote','libre'],1,P.x+200,P.y);u.stun=0;u.hp=u.max=9999;B.mal=u;P.hp=P.max;B.blq0=0},t:'Ahora te atacan. Bloquea hacia el rival con '+(touch?'«Bloquear»':'el clic derecho')+'. Si lo haces en el último instante, lo paras: tienes medio segundo de hueco para golpear',ok(){if(P.blk>0&&B.mal.st=='hit')B.blq0+=.02;P.hp=Math.max(P.hp,40);return B.blq0>.2||B.mal.stun>.7}},
  {ini(){B.tpat=0},t:()=>touch?'Acércate y usa «Patada» para romper su guardia':'Acércate y pulsa Espacio para dar una patada y romper su guardia',ok:()=>B.tpat},
  {ini(){P.esT=0;B.mal.stun=0},t:()=>touch?'Ahora aparta el cuerpo: mueve la palanca de lado y toca «Esquivar»':'Ahora aparta el cuerpo: muévete de lado y pulsa C para esquivar. Gasta aguante, y justo después tu golpe hace más daño',ok:()=>P.esT>0},
  {ini(){for(const u of B.u)u.stun=0;B.mal.hp=B.mal.max=60;B.tord=null},t:()=>'Da una orden a la tropa: '+(touch?'abre «Órdenes» y elige Cargar':'pulsa 1 para Cargar'),ok:()=>B.tord},
  {t:'Terminad con los monigotes',ok:()=>!hp().length}],
 end(w){S.hp=maxHp();S.co.tomasa={d:S.day,ko:0};S.hist.c=Math.max(1,S.hist.c);gainXp(20);save();habla(GEN.tomasa,['Bien. Pegas como quien espanta moscas, pero al menos les das.','Me quedo contigo. Alguien tiene que contarle a tu tía cómo acaba esto.','Hay salteadores por los alrededores. Empieza por una partida pequeña y come todos los días.'],[['En marcha',()=>{closeP();aviso('Pulsa donde quieras ir. La Ayuda está abajo.')}]])}})}

/* ---------- sucesos del camino ---------- */
const cara=(n,f='libre',s=5,x={})=>({n,r:()=>Object.assign({s,F:FF(f)},x)});
const EV=[
 ['arriero',cara('Arriero con el eje roto','libre',51,{h:0,barba:'#6d4a2c'}),['Se me ha partido el eje y la noche no perdona. ¿Me echas una mano?'],[['Ayudar (pierdes 3 horas)',()=>{S.hr+=3;S.g.datiles+=4;S.rel.libre+=4;return'Entre seis levantáis el carro. Os regala 4 sacos de dátiles y un consejo: no os fiéis del agua demasiado clara.'}],['Comprarle la carga barata (45 doblas)',()=>{S.coin-=45;S.g.pano+=2;return'Dos piezas de paño por casi nada. El hombre cuenta las doblas dos veces, por si acaso.'},()=>S.coin<45],['Seguir camino',()=>'Lo dejáis atrás. Durante un rato se oyen sus maldiciones, bastante imaginativas.']]],
 ['desertores',cara('Cabo sin bandera','salteador',77,{t:'malla',h:2}),['Éramos doce. Quedamos cuatro. No pedimos perdón, pedimos rancho.'],[['Aceptarlos en la compañía',()=>{if(size(S.army)+4>cap())return'No tienes sitio para cuatro más. Lo entienden. Están acostumbrados.';suma(S.army,'infante',4);return'Cuatro infantes se unen a la compañía. Duermen con un ojo abierto, pero duermen.'}],['Darles comida y dejarlos ir',()=>{const n=Math.min(3,S.g.grano);S.g.grano-=n;S.fama+=4;return'Se van hacia el sur con el grano al hombro. Fama +4.'}],['Entregarlos a la justicia',()=>{S.coin+=120;S.fama-=2;return'Cobras 120 doblas. El cabo te sostiene la mirada hasta que se cierra la puerta.'}]]],
 ['pozo',cara('Tomasa Briz','jugador',4,{mujer:1,h:1,pelo:'#8b857f'}),['Pozo sin guardar, a media legua. O es un regalo o es una trampa. En esta tierra suele ser lo segundo, con suerte.'],[['Bajar a mirar',()=>{if(rnd()<.55){const k=pick(['sable:2','nasal','adarga:2','arcocaza:2','cuero:2']);S.bag.push(k);return`En el fondo hay un petate con su dueño, que ya no lo necesita. Encuentras: ${g(k).n.toLowerCase()}.`}S.hp=Math.max(15,S.hp-25);return'La cuerda cede. Subes con un tobillo hinchado y la dignidad en el fondo. Pierdes 25 de vida.'}],['Llenar los odres e irse',()=>{S.g.datiles+=1;return'Agua dulce, por una vez. La tropa canta esa tarde.'}]]],
 ['disputa',cara('Dos aldeanos y una cabra','libre',91,{h:0}),['La cabra bebió en mi abrevadero, así que la leche es mía.','La cabra es mía, y tu abrevadero, un charco.'],[['Dar la cabra a su dueño',()=>{S.rel.libre+=3;S.fama+=2;return'Justicia sencilla. El del abrevadero te llamará tirano hasta que se muera. El otro te llama señor.'}],['Partir la leche',()=>{S.fama+=3;return'Nadie queda contento, señal de buen juicio. Fama +3.'}],['Comprar la cabra (15 doblas)',()=>{S.coin-=15;S.animo=4;return'Problema resuelto. La tropa la llama Síndica y le pone un casco. Sube el ánimo.'},()=>S.coin<15]]],
 ['peregrina',cara('Peregrina de la Hermandad','espino',14,{mujer:1,vieja:1,h:0}),['Camino a Zarzal con los pies desnudos. Voy por la mitad y ya no recuerdo la promesa.'],[['Montarla en una mula y escoltarla un trecho',()=>{S.hr+=2;S.rel.espino+=6;return'Al despedirse te toca la frente con ceniza. Relación con la Hermandad +6.'}],['Darle unas botas (10 doblas)',()=>{S.coin-=10;S.rel.espino+=3;return'Las acepta, las mira y se las cuelga al cuello. Una promesa es una promesa.'},()=>S.coin<10]]],
 ['tormenta',cara('Vigía de la compañía','jugador',33,{h:1}),['Capitán, el horizonte se ha puesto en pie y viene hacia aquí.'],[['Clavar las tiendas y aguantar (6 horas)',()=>{S.hr+=6;return'La arena raspa seis horas la lona. Al salir, el paisaje es otro, pero estáis todos.'}],['Forzar la marcha',()=>{hurt(S.army,.08);S.hp=Math.max(12,S.hp-12);return'Atravesáis la tormenta a ciegas. Al pasar lista faltan voces.'}]]],
 ['juglar',cara('Juglar con hambre','ocre',42,{h:-1,barba:0}),['Puedo hacer que te canten en doce tabernas. O en ninguna, que también tiene tarifa.'],[['Pagarle 40 doblas',()=>{S.coin-=40;S.fama+=9;return'La canción exagera tu altura y tus batallas. Fama +9.'},()=>S.coin<40],['Invitarlo a cenar',()=>{S.g.grano=Math.max(0,S.g.grano-1);S.fama+=3;return'Come por tres y rima por uno. Fama +3.'}],['Echarlo',()=>{S.fama=Math.max(0,S.fama-2);return'A los tres días oyes una copla sobre un capitán tacaño con tu mismo caballo.'}]]],
 ['espejismo',cara('Explorador de la compañía','jugador',58,{h:0}),['Hay huellas frescas de un convoy pequeño, con poca escolta. ¿Lo seguimos o seguimos a lo nuestro?'],[['Seguir las huellas',()=>{if(rnd()<.5){S.coin+=90;S.g.sal+=2;return'Encontráis un alijo enterrado: 90 doblas y 2 de sal. Sus dueños no están para discutir.'}S.hr+=4;return'Cuatro horas detrás de un rebaño de burros. Nadie vuelve a mencionarlo.'}],['No desviarse',()=>'El explorador se encoge de hombros. Al rato lo oyes silbar.']]],
 ['duelo',cara('Joven con espada nueva','garza',63,{h:-1,barba:0}),['Dicen que eres la mejor espada de la Cuenca. Necesito saber si mienten.'],[['Aceptar el duelo',()=>{const p=.45+S.lvl*.03+S.sk.fuerza*.04;if(rnd()<p){S.fama+=7;gainXp(20);return'Tres pasos y la espada nueva está en el suelo. Le enseñas a sujetarla. Fama +7.'}S.hp=Math.max(12,S.hp-30);return'Era bueno. Mejor saberlo aquí. Pierdes 30 de vida y un poco de leyenda.'}],['Invitarlo a unirse',()=>{if(size(S.army)>=cap())return'No hay sitio en la compañía. Se va ofendido y aliviado.';suma(S.army,'infante');return'Lo piensa menos de lo que debería. Ganas un infante con mucho que aprender.'}],['Reírse y seguir',()=>'Se queda quieto en el camino. Dentro de unos años dará miedo.']]],
 ['fiebre',cara('Curandero ambulante','libre',70,{h:0,barba:'#8b857f'}),['Media compañía tose. Tengo un remedio. Sabe a pies, pero funciona casi siempre.'],[['Comprarlo (60 doblas)',()=>{S.coin-=60;for(const k in S.army)S.army[k].h=0;S.hp=maxHp();return'Sabe a pies. Funciona. Todos los heridos se recuperan.'},()=>S.coin<60],['Confiar en el descanso (8 horas)',()=>{S.hr+=8;S.hp=Math.min(maxHp(),S.hp+20);return'Ocho horas de sombra y agua. La tos se queda en carraspeo.'}],['Que tosan marchando',()=>{hurt(S.army,.06);return'Alguno se queda atrás. Nadie dice nada, que es peor.'}]]]
];
function suceso(){for(const k in S.co){const c=S.co[k];if(!c.ev&&S.day-c.d>=7&&!(c.ko>S.day)&&CEV[k]&&rnd()<.5){c.ev=1;const e=CEV[k];habla({n:CO[k].n,r:()=>rCo(k)},e[0],e[1].map(o=>[o[0],()=>cierra(CO[k].n,rCo(k),o[1]()),o[2]]));return true}}
 if(rnd()<.45)return false;const L=EV.filter(e=>e[0]!=S.evu&&!(e[0]=='fiebre'&&size(S.army)<6)&&!(e[0]=='pozo'&&!con('tomasa'))&&!(e[4]&&!e[4]())),e=pick(L);S.evu=e[0];habla(e[1],e[2],e[3].map(o=>[o[0],()=>cierra(e[1].n,e[1].r(),o[1]()),o[2]]));return true}
function cierra(n,r,t){if(S.hr>=24){S.hr-=24;S.day++;daily()}save();habla({n,r:()=>r},[t],[['Continuar',closeP]])}
const CEV={
 tomasa:[['Hoy hace veinte años que tu tía me sacó de un pozo seco. Literalmente. Me caí borracha.','Siempre decía que una compañía es gente que vuelve a por ti. ¿Tú volverías?'],[['Siempre',()=>{S.animo=6;S.sk.tactica++;return'No contesta. Al día siguiente la instrucción empieza una hora antes y dura el doble. Táctica +1.'}],['Depende de lo borracha que fueras',()=>{S.sk.mando++;return'Se ríe tan fuerte que espanta a las mulas. Mando +1.'}]]],
 amaro:[['He cosido a uno que nos atacó ayer. Está atado ahí detrás. Es un crío.','Puedes venderlo. Yo solo quería que lo supieras antes.'],[['Que se vaya libre',()=>{S.fama+=5;S.sk.cura++;return'Amaro no dice gracias. Esa noche te enseña a cerrar una arteria con dos dedos. Cirugía +1.'}],['Que se gane el pan con nosotros',()=>{suma(S.army,'leva');return'El crío no suelta a Amaro ni para dormir. Ganas una leva.'}]]],
 nuria:[['Tengo una pieza a medias desde hace seis años. Me falta un metal que no quiebre y alguien que lo merezca.','Con 200 doblas tengo el metal. Lo otro ya lo veremos.'],[['Pagar el metal (200 doblas)',()=>{S.coin-=200;S.bag.push('espadon:4');return'Tres noches de martillo. La hoja canta cuando la sacas. Recibes una espada de armas de reliquia.'},()=>S.coin<200],['Ahora no puedo',()=>{S.co.nuria.ev=0;S.co.nuria.d=S.day;return'Se encoge de hombros. El metal es paciente. Ella, algo menos.'}]]],
 jacinto:[['¿Ves esa línea oscura? Es la costa vieja. Hace mil años esto era mar.','Mi hermano está enterrado allí. Me gustaría pasar. Nos cuesta medio día.'],[['Vamos',()=>{S.hr+=10;S.sk.rastreo++;return'No hay lápida, solo una concha del tamaño de un escudo. A la vuelta te enseña a leer el viento. Rastreo +1.'}],['Otro día',()=>'Asiente. No vuelve a hablar hasta la mañana.']]],
 lope:[['El pozo que me mandaron cegar. Había once personas. Las conté por las voces.','El oficial que dio la orden sigue en Almagra. Come bien. Duerme bien.'],[['Haremos que se sepa',()=>{S.rel.ocre-=8;S.fama+=10;S.sk.monta++;return'Lope dicta once nombres y los clavas en la puerta de cada posada. Fama +10, Monta +1. A la Liga no le hace gracia.'}],['Déjalo ir, Lope',()=>{S.co.lope.pz=1;S.sk.vigor++;return'Tarda mucho en contestar. «Lo intento cada noche.» Desde entonces duerme un poco más. Vigor +1.'}]]],
 casilda:[['He revisado las cuentas. Alguien de la compañía sisa: tres doblas al día, siempre tres.','Sé quién es. Manda el dinero a su madre.'],[['Subirle la paga tres doblas',()=>{S.animo=6;S.sk.trato++;return'Casilda lo apunta como «gastos de higiene moral». Trato +1.'}],['Que lo devuelva',()=>{S.coin+=60;return'Vuelven 60 doblas a la caja. También vuelve el silencio en la cena.'}]]]};
addEventListener('load',()=>{const v=encounter;encounter=function(p){if(p.k=='negra'&&S.hist.c==3&&!S.hist.negra&&!p.cv)return escenaCaravana(p);return v(p)}});

/* ---------- la vuelta de Yago, aguador ---------- */
function escenaYago26(){
  const h=S.hist,nd=h.nocheDec,ag=h.aguador;
  const pre=ag=='justo'?'Me curaste el hombro y me juraste justicia. La justicia llegó en forma de sayones muertos.':ag=='generoso'?'Tus veinte doblas me compraron este carro. Sigue rodando, mira.':ag=='astuto'?'Te dije lo de la sal negra y acerté. Por eso vengo a ti y no al concejo.':'';
  const tx={
    abierto:'Con el pozo abierto no vendo un cántaro ni a forasteros. Tengo carro, tengo oficio y no tengo sed que apagar. Dime qué hago conmigo.',
    tasa:'El pozo ya tiene dueño y tasa. Yo sé llenar cántaros sin que corra más agua de la cuenta. Dime si cobro yo o cobra otro.',
    acoger:'Duermen tantos junto al pozo que el cubo ya no llega a todos. Yo puedo repartirlo por turnos, sin puñaladas.',
    hondo:'Se fueron los del barrio a Pozo Hondo y el pozo de aquí quedó sin quien entienda de norias. Yo entiendo.',
    muralla:'Medio barrio apila piedras por un cántaro. Si el agua se cobra, que sea una vez y con cuenta clara; yo llevo la cuenta.',
    'agua-hondo':'Las cubas de Pozo Hondo entran bien. Pongo codo y boca de noria para que no se derrame un trago.',
    cisterna:'La cisterna de la Balanza dura lo que dure el recibo. Yo sé de pozos, no de cisternas ajenas.',
    aljibes:'Con dos dedos de agua por familia, el que reparte tiene que tener la mano firme. Yo la tengo.'
  }[nd]||'El pozo de El Cruce me dio de comer veinte años. Quiero seguir en él, pero no como antes.';
  habla(GEN.aguador,[...(pre?[pre]:[]),tx],[
    ['Nombrarlo guardián del pozo',()=>eligeYago26('guarda','El concejo te da la llave y una vara. Yago pone una tablilla en el brocal: horas de agua para cada casa.')],
    ['Que cobre tasa a los forasteros',()=>eligeYago26('tasa','Yago instala un cepo junto al brocal. Los de fuera pagan; los de casa, a medias. La bolsa pesa más y las miras, menos.',()=>{S.coin+=60;S.rel.libre=Math.max(-100,(S.rel.libre||0)-4)})],
    ['Que coja la lanza',()=>eligeYago26('soldado','Yago deja el carro a su cuñado y se alista. Parte leña mojada como quien llena cántaros: despacio y sin que sobre un golpe.',()=>suma(S.army,'infante')),()=>size(S.army)>=cap()]
  ]);
}
function eligeYago26(k,txt,fn){
  S.hist.yagoDec26=k;if(fn)fn();else{S.fama+=6;S.rel.libre=Math.min(100,(S.rel.libre||0)+6)}save();
  log({guarda:'Yago guarda el pozo de El Cruce',tasa:'Yago cobra el agua de fuera',soldado:'Yago deja el carro y se alista'}[k]);
  habla(GEN.aguador,[txt],[['Seguir camino',closeP]]);
}
const yagoEco26=()=>({guarda:'En El Cruce el brocal tiene guardián: un aguador que reparte el agua por horas y no por bolsas.',tasa:'En El Cruce el agua de fuera paga tasa; el aguador que la cobra no se sonríe al darla.',soldado:'Tu aguador cambió el carro por la lanza; dicen que golpea como quien parte leña mojada.'}[S?.hist?.yagoDec26]||'');
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=7&&h.nocheDec&&!h.yagoDec26){escenaYago26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const e=yagoEco26(),f=faroEco26();return d()+(e?' '+e:'')+(f?' '+f:'')};
});

/* ---------- los pozos de la Cuenca, después del epílogo ---------- */
function escenaPozos26(i){
  const h=S.hist,k=h.yagoDec26,vec={n:'Un vecino del pozo',r:()=>({s:70+i,h:0,piel:2,barba:'#5a3a22',F:FF('libre')})};
  const tx=k=='tasa'?
    ['En El Cruce el aguador cobra tasa hasta al forastero que se acerca con sed. El de allí cobra a los de fuera, así que aquí cobro yo a los de paso.',
     'Veinte doblas por los odres llenos. La tropa bebe y yo como, que el agua no es gratis para nadie.']
    :k=='soldado'?
    ['El aguador de El Cruce colgó el carro y se alistó con la lanza. Su cuñado me llenó los cántaros con una sola condición: dar de beber a quien pasa.',
     'Llena los odres, capitán. Por Yago y por los que aún no conocen el mar, el agua de este pozo no se cobra.']
    :['En El Cruce el aguador guarda el brocal y reparte el agua por horas. Vine a aprender cómo lo hace y ya lleno las cubas del barrio sin vaciar la noria.',
      'Al que lleva tu bandera no le cobro. Llena los odres, que el agua que corre también se reparte.'];
  const hecho=()=>{h.pozos26=h.pozos26||{};h.pozos26[i]=1;save()};
  const llenar=k=='tasa'?()=>{S.coin-=20;S.agua=MAXA;hecho();log('Llenas los odres en el pozo por veinte doblas');habla(vec,['Los odres pesan y la bolsa menos. Así está el mundo.'],[['Seguir camino',closeP]])}
    :()=>{S.agua=MAXA;if(k=='soldado')S.rel.libre=Math.min(100,(S.rel.libre||0)+3);else S.fama+=2;hecho();log('Llenas los odres gratis junto al pozo');habla(vec,['Agua limpia y sin cuenta. Que no se diga que en la Cuenca no queda gente.'],[['Seguir camino',closeP]])};
  habla(vec,tx,[
    [k=='tasa'?'Pagar 20 doblas por los odres llenos':'Llenar los odres',llenar,k=='tasa'?()=>S.coin<20:null],
    ['Seguir camino',closeP]
  ]);
}
addEventListener('load',()=>{
  const v=mapTick;mapTick=function(dt){
    const h=S?.hist;
    if(!panel&&!B&&S&&mode=='mapa'&&h&&h.c>=9&&h.yagoDec26&&typeof POZOS02!=='undefined'){
      const L=h.pozos26||{};
      for(let i=0;i<POZOS02.length;i++)if(!L[i]&&hyp(POZOS02[i][0]-S.x,POZOS02[i][1]-S.y)<64){waiting=false;dest=null;S.mv=0;return escenaPozos26(i)}
    }
    v(dt);
  };
});

/* ---------- Faro Seco: el vigía que deserta (capítulo 7) ---------- */
const faroEco26=()=>({soborno:'El vigía de Faro Seco vendió su linterna por cuarenta doblas; la puerta de atrás aún guarda la marca de tiza.',amenaza:'En Faro Seco entraste por la brecha que cantó un vigía amenazado.',hogaza:'El vigía que dejaste marchar con una hogaza dispara ahora en tus filas.'}[S?.hist?.faroDec26]||'');
function escenaFaro26(){
  const h=S.hist,vig={n:'Un vigía del faro',r:()=>({s:54,h:0,piel:1,barba:'#3d2b1f',F:FF('balanza')})};
  const tras=(k,txt)=>{h.faroDec26=k;save();log('Faro Seco: '+txt);habla(vig,[txt],[['Al asalto del faro',()=>{closeP();pFaro()}]])};
  habla(vig,['No montéis el ariete todavía. Soy quien enciende la linterna del faro, y estoy harto de contar doblas ajenas.',
    'Sé por dónde entra el agua y por dónde no cierra la puerta. Pero el miedo se me pasa en cuanto me miráis con hambre.'],[
    ['Pagarle 40 doblas por una brecha',()=>{S.coin-=40;S.sit={i:'f',br:'trabuquete'};tras('soborno','El vigía marca con tiza la puerta de atrás y un trabuquete ya apunta a la torre.')},()=>S.coin<40],
    ['Amenazarle: que hable o va al foso',()=>{S.sit={i:'f',br:'ariete'};S.fama=Math.max(0,S.fama-1);tras('amenaza','El vigía confiesa entre dientes dónde flojea la muralla. El ariete ya tiene hueco.')}],
    ['Dejarle marchar con una hogaza',()=>{suma(S.army,'arquero');tras('hogaza','El vigía cambia la linterna por un arco. Conoce el faro y ahora tira para los tuyos.')}]
  ]);
}
addEventListener('load',()=>{
  const v=pFaro;pFaro=function(){
    const h=S?.hist;
    if(h&&h.c==7&&!h.faroDec26)return escenaFaro26();
    return v();
  };
});

/* ---------- El juicio del agua: el pregón de El Cruce (tras el epílogo) ---------- */
const pregonEco26=()=>({verdad:'El pregón de El Cruce cantó la verdad completa, con el barro y las doblas a la vista.',gloria:'El pregón de El Cruce canta una gesta sin sombras; los niños ya no preguntan por el barro.',pueblo:'El pregón de El Cruce nombra a Yago, a los vecinos y al vigía; la plaza corea sus nombres.'}[S?.hist?.pregon26]||'');
function escenaPregon26(){
  const h=S.hist,pr={n:'Un pregonero',r:()=>({s:70,h:0,piel:0,barba:'#6a4a2a',F:FF('libre')})};
  const leido=[yagoEco26(),ecoNoche(),faroEco26()].filter(Boolean);
  const cantar=(k,txt,fn)=>{h.pregon26=k;if(fn)fn();save();log('Pregón de El Cruce: '+txt);habla(pr,['Así se cantará en la plaza, y que quien tenga oídos lo repita.','Vecinos de El Cruce: mañana el mercado abrirá con el pregón nuevo.'],[['Seguir camino',closeP]])};
  habla(pr,['¡Vecinos de El Cruce! ¡Gentes del mercado! Callen los cántaros, que hoy la plaza tiene memoria.',
    ...(leido.length?leido:['Este año hubo noche, agua y decisiones. Unos las sufrieron y otros las cuentan.']),
    'Me pagan por leer lo que pasó. Pero el papel admite tres voces y el concejo me deja escoger solo una. ¿Cuál quiere el pueblo?'],[
      ['La verdad, con barro y todo',()=>cantar('verdad','La verdad, con barro y todo',()=>{S.fama+=3;S.rel.libre=Math.min(100,(S.rel.libre||0)+4)})],
      ['Una gesta sin sombras',()=>cantar('gloria','Una gesta sin sombras',()=>{S.fama+=10})],
      ['Que coreen quienes lo hicieron',()=>cantar('pueblo','Que coreen quienes lo hicieron',()=>{for(const f of [...NAC,'libre'])S.rel[f]=Math.min(100,(S.rel[f]||0)+3);S.fama+=4;S.rel.libre=Math.min(100,(S.rel.libre||0)+4)})]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&!h.pregon26){escenaPregon26();return true}return false};
});

/* ---------- El pozo de los nombres: la losa del brocal (capítulo 9, tras el pregón) ---------- */
const nombresEco26=()=>({todos:'En el brocal de El Cruce hay una losa con los nombres de los muertos de la noche, sayones incluidos.',propios:'En el brocal de El Cruce solo grabaron los nombres de los vecinos; los sayones no tienen rezo.',viudas:'El brocal de El Cruce sigue liso, pero las viudas de la noche tienen pan hasta la cosecha.'}[S?.hist?.nombres26]||'');
function escenaNombres26(){
  const h=S.hist,sim={n:'Simona, lavandera',r:()=>({s:62,h:0,piel:2,barba:'#d8d2c4',F:FF('libre')})};
  const grabar=(k,txt,fn)=>{h.nombres26=k;if(fn)fn();save();log('Pozo de El Cruce: '+txt);habla(sim,[txt],[['Seguir camino',closeP]])};
  habla(sim,['Capitán, el brocal está liso como pan recién sacado del horno. Yo lavo la ropa de los muertos y sé sus nombres de memoria.',
    'Esa noche cayeron vecinos y sayones. ¿A quién grabamos en la piedra? Decidid una sola voz, que a mí ya no me quedan fuerzas para dos letras.'],[
    ['Grabar a todos, también a los sayones',()=>grabar('todos','Simona pide la maza al cantero: los nombres de los tuyos y los de los sayones ocupan la misma losa. Nadie discute bajo el brocal.',()=>{S.fama+=8;S.rel.libre=Math.min(100,(S.rel.libre||0)+8);for(const f of NAC)S.rel[f]=Math.min(100,(S.rel[f]||0)+2)})],
    ['Grabar solo a los nuestros',()=>grabar('propios','Una losa corta, de renglones apretados: los nombres de los vecinos y ni uno de los sayones. Simona escupe al suelo antes de dar la vuelta.',()=>{S.fama+=12;S.rel.libre=Math.min(100,(S.rel.libre||0)+3)})],
    ['Ni piedra ni nombres: doblas para las viudas',()=>grabar('viudas','Sin letras en el brocal. Sesenta doblas pasan de tu bolsa a manos de las viudas, y cada una compra pan sin mirar el precio.',()=>{S.coin-=60;S.rel.libre=Math.min(100,(S.rel.libre||0)+12);S.fama+=2}),()=>S.coin<60]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.pregon26&&!h.nombres26){escenaNombres26();return true}return false};
});

/* ---------- El tambor de los barrios (capítulo 9, tras el epílogo) ---------- */
const tamborTipo26=()=>['tasa','muralla','cisterna'].includes(S?.hist?.nocheDec)?'infante':'arquero';
const tamborEco26=()=>{const b=S?.hist?.tambor26;if(!b)return'';return{Horno:'El tambor de Horno marca el paso en tu tropa, seco como pan de campaña.',Arrieros:'El tambor de los Arrieros llama a la marcha con golpe de mula.',Huertas:'El tambor de las Huertas suena terco, como azada en tierra dura.',Ceniza:'Un tambor remendado entre cenizas sigue a tu tropa.'}[b]||''};
function escenaTambor26(){
  const h=S.hist,per=h.noche?.perdidos||[],pie=['Horno','Arrieros','Huertas'].filter(x=>!per.includes(x)),tipo=tamborTipo26();
  const nom=tipo=='infante'?'un infante':'un arquero',tamb={n:'Mozo del tambor',r:()=>({s:58,h:0,piel:1,barba:'#3a2a1a',F:FF('libre')})};
  const dale=(barrio)=>{
    h.tambor26=barrio;
    if(size(S.army)<cap())suma(S.army,tipo);
    save();
    log('Tambor de El Cruce: '+barrio+' toca primero ('+nom+')');
    const entro=size(S.army)<=cap();
    habla(tamb,[barrio=='Ceniza'?`No queda barrio en pie para reclamar el parche. Un mozo lo cose entre cenizas y ${nom} se suma a tu gente.`:`El parche de ${barrio} suena el primero. ${nom[0].toUpperCase()+nom.slice(1)} de El Cruce se ata las correas y toma sitio en tu fila.`,'Cuando el tambor cambia, la tropa lo nota antes que la orden.'],[['Seguir camino',closeP]]);
  };
  const intro=pie.length?['Los barrios que aguantaron la noche han cosido un tambor con piel de cabra y rabia.','Cada barrio quiere tocar el primero. El que toque marcará el paso, y uno de los suyos se alista.']:['De los barrios no queda nadie en pie para discutir un tambor.','Un mozo sale de entre las cenizas con un parche roto y ganas de no quedarse atrás.'];
  const ops=pie.length?pie.map(b=>[b+' toca primero',()=>dale(b)]):[['Que toque el mozo de las cenizas',()=>dale('Ceniza')]];
  habla(tamb,[...intro,`La noche dejó su enseñanza: quien queda, toma el arma. Hoy se ofrece ${nom}.`],ops);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.nombres26&&!h.tambor26){escenaTambor26();return true}return false};
});

/* ---------- El cántaro de la vuelta (capítulo 9, tras el tambor) ---------- */
const cantaroEco26=()=>({llenar:'La aguadora de El Cruce llena gratis las botas de tu tropa; nadie pregunta de qué barrio vienes.',doblas:'La aguadora de El Cruce vende el agua a tu tropa por doblas contadas, como manda la costumbre nueva.'}[S?.hist?.cantaro26]||'');
function escenaCantaro26(){
  const h=S.hist,ag={n:'Mencía, aguadora',r:()=>({s:60,h:0,piel:2,barba:'#cfc2a8',F:FF('libre')})};
  const k=h.nocheDec,tx=k=='abierto'||k=='acoger'||k=='agua-hondo'||k=='aljibes'
    ?'Desde la noche el pozo corre más justo. Traigo el primer cántaro de la mañana y sobra para vuestra tropa.'
    :'Desde la noche el agua se mide. Traigo el primer cántaro de la mañana, pero cada cucharón tiene su precio.';
  const elige=(k2,txt,fn)=>{h.cantaro26=k2;if(fn)fn();save();log('Cántaro de El Cruce: '+txt);habla(ag,[txt],[['Seguir camino',closeP]])};
  habla(ag,['Capitán, el brocal ya huele a amanecer y no a ceniza.',tx,'¿Lleno vuestras botas o paso la taza por doblas?'],[
    ['Llenad las botas de la tropa',()=>elige('llenar','Mencía vuelca el cántaro en vuestras botas. La tropa bebe sin hacer cola ni pagar.',()=>{S.fama+=4;S.rel.libre=Math.min(100,(S.rel.libre||0)+4)})],
    ['Pagar y llevar odres de sobra',()=>elige('doblas','Cuentas veinte doblas. Mencía ata dos odres más a la mula y no derrama una gota.',()=>{S.coin=Math.max(0,S.coin-20);S.rel.libre=Math.min(100,(S.rel.libre||0)+2)}),()=>S.coin<20]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.tambor26&&!h.cantaro26){escenaCantaro26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const t=tamborEco26(),c=cantaroEco26();return d()+(t?' '+t:'')+(c?' '+c:'')};
});

/* ---------- La guardia del brocal (capítulo 9, tras el cántaro) ---------- */
const guardiaCual26=()=>{const k=S?.hist?.nocheDec;return({abierto:['Los vecinos del pozo','Se turnan con un palo y buena voluntad, sin que nadie les pague.','Mozo del brocal'],tasa:['Un sayón de la Balanza','Cobra el cántaro y apunta cada cubo en un registro de cuero.','Sayón del brocal'],acoger:['Los del barrio perdido','Duermen junto al brocal y se turnan para que nadie toque el agua de noche.','Guardia del barrio'],hondo:['Dos familias que iban a Pozo Hondo','Se quedaron a guardar el pozo que dejaron atrás, por si El Cruce cambia de idea.','Vecino del brocal'],muralla:['Los que apilan piedras por un cántaro','Guardan el brocal entre viaje y viaje, con la azada todavía en las manos.','Cantero de guardia'],'agua-hondo':['Los arrieros de Pozo Hondo','Vigilan el brocal mientras las cubas esperan el primer viaje del día.','Arriero del brocal'],cisterna:['Un guardia pagado con el precio de la cisterna','Mide el agua dos veces y vigila que nadie llene de más.','Guardia de la cisterna'],aljibes:['Una familia por noche','Cada familia pone un hombre de guardia y anota los dedos de agua que toca a cada casa.','Vecino de turno']}[k]||['Los vecinos del Cruce','Se turnan junto al brocal con un palo y mucha sed.','Vecino del Cruce'])};
const guardiaEco26=()=>({dejar:'En El Cruce el brocal sigue a cargo de los suyos, con sus turnos y su palo; nadie de fuera manda en el pozo.',cambiar:'En El Cruce el brocal tiene candado nuevo y un sargento tuyo a la puerta; los vecinos duermen sin oír cubos.'}[S?.hist?.guardia26]||'');
function escenaGuardia26(){
  const h=S.hist,[quien,que,nom]=guardiaCual26(),vig={n:nom,r:()=>({s:60,h:0,piel:1,barba:'#3a2a1a',F:FF('libre')})};
  const elige=(k,txt,fn)=>{h.guardia26=k;if(fn)fn();save();log('Guardia del brocal: '+txt);habla(vig,[txt],[['Seguir camino',closeP]])};
  habla(vig,[`Capitán, hay guardia en el brocal. ${quien}.`,que,'¿Los dejáis hacer a su manera o les cambiáis el turno?'],[
    ['Dejarlos hacer',()=>elige('dejar','Los dejáis hacer. Los suyos se guardan el pozo a su manera y no quieren sargento de fuera.',()=>{S.rel.libre=Math.min(100,(S.rel.libre||0)+6);S.fama+=3})],
    ['Cambiar el turno',()=>elige('cambiar','Pagáis un candado de hierro y ponéis a un sargento tuyo. Los vecinos duermen, y el pozo obedece a tu rueda.',()=>{S.coin=Math.max(0,S.coin-25);S.fama+=5;S.rel.libre=Math.min(100,(S.rel.libre||0)+2)}),()=>S.coin<25]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.cantaro26&&!h.guardia26){escenaGuardia26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const t=guardiaEco26();return d()+(t?' '+t:'')};
});

/* ---------- El manantial del amanecer (capítulo 9, tras la guardia) ---------- */
const manantialEco26=()=>({pozo:'En El Cruce han abierto un pozo nuevo junto al brocal; el agua del manantial corre para todo el que llega con sed.',cruz:'Junto al brocal de El Cruce se alza una cruz de piedra por los caídos de la noche, con un cántaro roto a sus pies.',odres:'Los odres del manantial de El Cruce marchan cada mañana hacia Pozo Hondo, cargados de agua limpia.'}[S?.hist?.manantial26]||'');
function escenaCampana26(){
  const h=S.hist,nino={n:'Campanero de El Cruce',r:()=>({s:40,h:0,piel:1,barba:'#3a2a1a',F:FF('libre')})};
  const elige=(k,txt,fn)=>{h.campana26=k;if(fn)fn();save();log('Campana de El Cruce: '+txt);habla(nino,[txt],[['Seguir camino',closeP]])};
  habla(nino,['Capitán, la campana nueva ya está fundida con el metal de la noche.','Tres voces puede tener: rebato, fiesta o silencio. Vos decidís cuál canta el pueblo.'],[
    ['Tocar a rebato',()=>elige('rebato','La campana de El Cruce suena a rebato y el pueblo sabe que el peligro puede volver. Quien la oye, empuña.',()=>{S.fama+=6;S.rel.libre=Math.min(100,(S.rel.libre||0)+6)})],
    ['Tocar a fiesta',()=>elige('fiesta','La campana de El Cruce suena a fiesta y el pueblo baila. La noche queda atrás, como un mal sueño.',()=>{S.fama+=5;for(const f of NAC)S.rel[f]=Math.min(100,(S.rel[f]||0)+3)})],
    ['Guardarla callada',()=>elige('silencio','La campana de El Cruce queda callada en el campanario. Su metal recuerda; su voz espera al día en que haga falta.',()=>{S.fama+=3;S.rel.libre=Math.min(100,(S.rel.libre||0)+4)})]
  ]);
}
const campanaEco26=()=>({rebato:'En El Cruce la campana suena a rebato cuando el peligro se acerca; el pueblo ya no duerme.',fiesta:'En El Cruce la campana suena a fiesta los días de mercado; la noche ya es cuento.',silencio:'En El Cruce la campana guarda silencio en el campanario; su metal espera al día en que haga falta.'}[S?.hist?.campana26]||'');
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.manantial26&&!h.campana26){escenaCampana26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const t=campanaEco26();return d()+(t?' '+t:'')};
function escenaManantial26(){
  const h=S.hist,nino={n:'Tobías, mozo de El Cruce',r:()=>({s:40,h:0,piel:1,barba:'#3a2a1a',F:FF('libre')})};
  const elige=(k,txt,fn)=>{h.manantial26=k;if(fn)fn();save();log('Manantial de El Cruce: '+txt);habla(nino,[txt],[['Seguir camino',closeP]])};
  habla(nino,['Capitán, capitán, venid a ver lo que la noche dejó al descubierto.','Bajo las vigas caídas corre un manantial que nadie conocía. Tres cosas se pueden hacer con él, y solo una saldrá en los cantares.'],[
    ['Cavar un pozo nuevo para el pueblo',()=>elige('pozo','Caváis un pozo nuevo junto al brocal, con su cuerda y su cubo. El agua es de todos y el pueblo no vuelve a temer la sed.',()=>{S.fama+=6;S.rel.libre=Math.min(100,(S.rel.libre||0)+10)})],
    ['Alzar una cruz de piedra por los caídos',()=>elige('cruz','Una cruz de piedra preside el manantial con un cántaro roto a los pies. El que beba recordará a los que cavaron con las manos.',()=>{S.fama+=9;for(const f of NAC)S.rel[f]=Math.min(100,(S.rel[f]||0)+3)})],
    ['Llenar odres y llevarlos a Pozo Hondo',()=>elige('odres','Una recua de odres llenos parte hacia Pozo Hondo. El agua del manantial viaja donde la noche dejó el pozo seco.',()=>{S.coin+=40;S.fama+=4;S.rel.libre=Math.min(100,(S.rel.libre||0)+4)})]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.guardia26&&!h.manantial26){escenaManantial26();return true}if(i==6&&h&&h.c>=9&&h.manantial26&&!h.campana26){escenaCampana26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const t=manantialEco26(),c=campanaEco26();return d()+(t?' '+t:'')+(c?' '+c:'')};
});

/* ---------- La espada del capítulo (capítulo 9, tras la campana) ---------- */
const espadaEco26=()=>({templar:'El herrero de El Cruce templó con el hierro de la noche una espada para tu mano; su filo corta como la de un rey.',bendecir:'La espada de la noche cuelga bendecida sobre el brocal de El Cruce, y los peregrinos la besan al pasar.',rejas:'Con el hierro de la noche se forjaron rejas de arado para los barrios de El Cruce; el pan del año que viene nace de allí.'}[S?.hist?.espada26]||'');
function escenaEspada26(){
  const h=S.hist,herr={n:'Blasco, herrero',r:()=>({s:62,h:0,piel:2,barba:'#5a4a3a',F:FF('libre')})};
  const elige=(k,txt,fn)=>{h.espada26=k;if(fn)fn();save();log('La espada del capítulo: '+txt);habla(herr,[txt],[['Seguir camino',closeP]])};
  habla(herr,['Capitán, del hierro de la noche he sacado una hoja limpia, sin una gota de veneno.','Tres usos le veo: vuestra mano, el brocal o la tierra. Decid, que el fuego no espera.'],[
    ['Templarla para mi mano',()=>elige('templar','Blasco templa la hoja en agua de manantial y os la entrega. Pesa justo, corta mucho y la noche no volverá a tocaros por la espalda.',()=>{if(!S.eq.arma||(g(S.eq.arma)?.dmg||0)<38)S.eq.arma='espadon';S.fama+=6})],
    ['Bendecirla y colgarla en el brocal',()=>elige('bendecir','La espada queda clavada sobre el brocal con un lazo negro. Quien jure junto al pozo, jura por la noche que pasó y por los que no volvieron.',()=>{S.fama+=8;for(const f of NAC)S.rel[f]=Math.min(100,(S.rel[f]||0)+3)})],
    ['Forjar rejas de arado con el hierro',()=>elige('rejas','Del hierro de la noche salen cuarenta rejas de arado. Los barrios labran con lo que antes mataba, y el capitán no cobra una dobla por ello.',()=>{S.fama+=3;S.rel.libre=Math.min(100,(S.rel.libre||0)+10)})]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.campana26&&!h.espada26){escenaEspada26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const t=espadaEco26();return d()+(t?' '+t:'')};
});

/* ---------- La canción del brocal (capítulo 9, tras la espada) ---------- */
const cancionEco26=()=>({nombres:'Junto al brocal de El Cruce los niños cantan la noche nombrando a cada caído, y el pozo responde como un eco.',pan:'Los niños del brocal cantan la noche con la boca llena: el pan que les dio el capitán les compró una canción más larga.',dormir:'Los niños de El Cruce duermen la noche bajo techo; su canción queda para cuando sean mayores.'}[S?.hist?.cancion26]||'');
function escenaCancion26(){
  const h=S.hist,nino={n:'Los niños del brocal',r:()=>({s:24,h:0,piel:1,barba:'#3a2a1a',F:FF('libre')})};
  const elige=(k,txt,fn)=>{h.cancion26=k;if(fn)fn();save();log('La canción del brocal: '+txt);habla(nino,[txt],[['Seguir camino',closeP]])};
  habla(nino,['Capitán, capitán, sabemos una canción de la noche de los pozos.','La cantamos junto al brocal, pero no sabemos todos los nombres. ¿Nos los enseñáis, o nos dais pan, o nos mandáis a la cama?'],[
    ['Enseñarles los nombres de los caídos',()=>elige('nombres','Los niños repiten cada nombre despacio, y lo cantan al brocal hasta que la piedra parece guardarlos. El pueblo deja de llorar por ellos y empieza a cantarlos.',()=>{S.fama+=7;S.rel.libre=Math.min(100,(S.rel.libre||0)+8)})],
    ['Darles pan claro por 15 doblas',()=>elige('pan','Quince doblas pasan al panadero y una hogaza entera a cada niño. Cantan la noche con la boca llena, y las cocinas de los reinos se acuerdan de tu nombre.',()=>{S.coin=Math.max(0,S.coin-15);S.fama+=5;for(const f of NAC)S.rel[f]=Math.min(100,(S.rel[f]||0)+3)}),()=>S.coin<15],
    ['Mandarlos a dormir',()=>elige('dormir','«A la cama, que mañana hay que acarrear agua.» Los niños se van riñendo y riendo. El brocal queda en silencio, y ellos duermen a pierna suelta.',()=>{S.rel.libre=Math.min(100,(S.rel.libre||0)+6)})]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.espada26&&!h.cancion26){escenaCancion26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const t=cancionEco26();return d()+(t?' '+t:'')};
});

/* ---------- La mesa del amanecer (capítulo 9, tras la canción del brocal) ---------- */
const mesaEco26=()=>({todos:'En El Cruce la mesa del amanecer se tiende en la plaza para vecinos y forasteros; el caldo alcanza para todos.',cobrar:'En El Cruce la mesa del amanecer tiene precio para el forastero; el caldo humea y la bolsa pesa.',tropa:'En El Cruce la mesa del amanecer se sirvió primero a la tropa; los vecinos aún recuerdan el olor.'}[S?.hist?.mesa26]||'');
function escenaMesa26(){
  const h=S.hist,mes={n:'Úrsula, mesonera',r:()=>({s:55,h:0,piel:2,barba:'#cfc2a8',F:FF('libre')})};
  const elige=(k,txt,fn)=>{h.mesa26=k;if(fn)fn();save();log('Mesa del amanecer: '+txt);habla(mes,[txt],[['Seguir camino',closeP]])};
  habla(mes,['Capitán, tras la canción los vecinos han sacado las mesas a la plaza y cada casa trae lo que tiene.','Hay pan, aceitunas y un caldo que humea más que la noche. ¿Ponemos sitio a todos, cobramos a los forasteros o guardamos la mesa para la tropa?'],[
    ['Poner mesa para todos, también forasteros',()=>elige('todos','Se corren las mesas hasta la puerta de la muralla. Forasteros y vecinos mojan el mismo pan en el mismo caldo, y El Cruce amanece más ancho.',()=>{S.fama+=6;S.rel.libre=Math.min(100,(S.rel.libre||0)+8)})],
    ['Cobrar 30 doblas a los forasteros',()=>elige('cobrar','Treinta doblas pasan de mano en mano antes de que el forastero pruebe el caldo. La caja engorda y la puerta queda a medio abrir.',()=>{S.coin+=30;S.rel.libre=Math.max(-100,(S.rel.libre||0)-4)})],
    ['Reservar la mesa para la tropa',()=>elige('tropa','Los tuyos comen caliente mientras los vecinos miran desde las puertas. La tropa te lo agradece; el pueblo no lo olvida.',()=>{S.fama+=4;for(const f of NAC)S.rel[f]=Math.min(100,(S.rel[f]||0)+3)})]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.cancion26&&!h.mesa26){escenaMesa26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const t=mesaEco26();return d()+(t?' '+t:'')};
});

/* ---------- El último pliego (capítulo 9, tras la mesa) ---------- */
const pliegoEco26=()=>({quemar:'El cuaderno de deudas de la Balanza ardió en el brocal de El Cruce; el humo olía a tinta vieja y a deuda perdonada.',leer:'En la plaza de El Cruce se leyó en voz alta el cuaderno de la Balanza; hasta los mudos supieron quién les cobraba de más.',guardar:'El capitán guarda bajo llave el cuaderno de deudas de la Balanza; en El Cruce dicen que el papel también tiene filo.'}[S?.hist?.pliego26]||'');
function escenaPliego26(){
  const h=S.hist,esc={n:'Anselmo, escribano',r:()=>({s:38,h:0,piel:1,barba:'#7a6a55',F:FF('libre')})};
  const elige=(k,txt,fn)=>{h.pliego26=k;if(fn)fn();save();log('El último pliego: '+txt);habla(esc,[txt],[['Seguir camino',closeP]])};
  habla(esc,['Capitán, hallé esto entre los sacos de la Balanza: un cuaderno de deudas. Nombres, cantidades y amenazas, todo bien atado.','La tinta aún mancha. Si lo quemáis, la deuda muere. Si lo leéis, el pueblo sabrá. Si lo guardáis, cobraréis vos.'],[
    ['Quemarlo en el brocal',()=>elige('quemar','El cuaderno cae al fuego junto al brocal. La tinta sisea, el papel se riza y la deuda se hace ceniza. El pueblo respira más hondo.',()=>{S.fama+=6;S.rel.libre=Math.min(100,(S.rel.libre||0)+8)})],
    ['Leerlo ante el pueblo',()=>elige('leer','Anselmo lee nombre por nombre en la plaza. Cada deuda suena como una bofetada vieja. Los reinos toman nota y el pueblo también.',()=>{S.fama+=5;for(const f of NAC)S.rel[f]=Math.min(100,(S.rel[f]||0)+3)})],
    ['Guardarlo para cobrar',()=>elige('guardar','El cuaderno pasa a tu alforja. Ciento veinte doblas salen despacio de quienes debían a la Balanza. El pueblo mira y aprieta la boca.',()=>{S.coin+=120;S.fama=Math.max(0,S.fama-1);S.rel.libre=Math.max(-100,(S.rel.libre||0)-8)})]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.mesa26&&!h.pliego26){escenaPliego26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const t=pliegoEco26();return d()+(t?' '+t:'')};
});

/* ---------- La fuente sellada (capítulo 9, tras el pliego) ---------- */
const fuenteEco26=()=>({sellar:'El brocal viejo de El Cruce quedó sellado con cal blanca; el agua nueva corre limpia y los reinos lo toman por señal de orden.',bestias:'Junto al pozo de El Cruce se abrió una boca baja para las bestias; los arrieros dicen que allí también bebe el pueblo.',nombre:'En el brocal de El Cruce quedó tallado el nombre del capitán; quien bebe agua lee su victoria antes del primer trago.'}[S?.hist?.fuente26]||'');
function escenaFuente26(){
  const h=S.hist,can={n:'Teodora, cantero',r:()=>({s:62,h:0,piel:2,barba:'#8a7a6a',F:FF('libre')})};
  const elige=(k,txt,fn)=>{h.fuente26=k;if(fn)fn();save();log('La fuente sellada: '+txt);habla(can,[txt],[['Seguir camino',closeP]])};
  habla(can,['Capitán, el brocal viejo sigue abierto y por ahí se cuela polvo de la noche.','Puedo sellarlo con cal, abrir una boca baja para las bestias o tallar vuestro nombre en la piedra. Vos decidís qué queda para los que vengan.'],[
    ['Sellar el brocal viejo con cal',()=>elige('sellar','Teodora extiende la cal con mano firme. El brocal queda blanco y limpio, y el agua sale sin sabor a ceniza.',()=>{S.fama+=5;for(const f of NAC)S.rel[f]=Math.min(100,(S.rel[f]||0)+3)})],
    ['Abrir una boca para las bestias',()=>elige('bestias','El cincel muerde la piedra y abre un caño bajo. Mulas, cabras y arrieros beben sin empujar a los niños.',()=>{S.fama+=4;S.rel.libre=Math.min(100,(S.rel.libre||0)+8)})],
    ['Tallar el nombre del capitán (25 doblas)',()=>elige('nombre','Por veinticinco doblas el hierro graba tu nombre en la piedra mojada. Quien se agache a beber lo leerá en voz baja.',()=>{S.coin=Math.max(0,S.coin-25);S.fama+=8}),()=>S.coin<25]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.pliego26&&!h.fuente26){escenaFuente26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const t=fuenteEco26();return d()+(t?' '+t:'')};
});

/* ---------- La procesión del cántaro (capítulo 9, tras la fuente) ---------- */
const procesionEco26=()=>({bendecir:'Una procesión de cántaros bajó al pozo nuevo de El Cruce y el agua fue bendecida con sal y oración; los reinos la tienen por agua santa.',repartir:'Los cántaros de la procesión se repartieron barrio por barrio en El Cruce, y no hubo casa sin su primer trago del pozo nuevo.',vender:'El primer viaje de cántaros de la procesión se vendió por treinta y cinco doblas; en El Cruce dicen que el agua nueva nació con precio.'}[S?.hist?.procesion26]||'');
function escenaProcesion26(){
  const h=S.hist,vec={n:'Bárbara, vecina',r:()=>({s:34,h:0,piel:1,barba:'#6a4a2a',F:FF('libre')})};
  const elige=(k,txt,fn)=>{h.procesion26=k;if(fn)fn();save();log('La procesión del cántaro: '+txt);habla(vec,[txt],[['Seguir camino',closeP]])};
  habla(vec,['Capitán, el pozo nuevo ya da agua y la gente quiere llevarla en procesión, cántaro en alto.','Podemos bendecirla con sal y oración, repartirla por los barrios o vender el primer viaje. ¿Qué mandáis?'],[
    ['Bendecir el agua',()=>elige('bendecir','La procesión baja a la plaza con los cántaros destapados. El agua recibe sal y bendición, y las iglesias de los reinos mandan rezar por el pozo.',()=>{S.fama+=5;for(const f of NAC)S.rel[f]=Math.min(100,(S.rel[f]||0)+3)})],
    ['Repartirla por los barrios',()=>elige('repartir','Los vecinos suben los cántaros calle a calle y cada puerta recibe el suyo. El pozo nuevo entra en El Cruce por las cocinas, no por los salones.',()=>{S.fama+=4;S.rel.libre=Math.min(100,(S.rel.libre||0)+8)})],
    ['Vender el primer viaje por 35 doblas',()=>elige('vender','Un mercader se lleva el primer viaje de cántaros a cambio de treinta y cinco doblas. La procesión se vuelve negocio, y el barrio lo comenta.',()=>{S.coin+=35;S.rel.libre=Math.max(-100,(S.rel.libre||0)-4)})]
  ]);
}
addEventListener('load',()=>{
  const v=historiaLlegada;historiaLlegada=function(i){if(v(i))return true;const h=S?.hist;if(i==6&&h&&h.c>=9&&h.fuente26&&!h.procesion26){escenaProcesion26();return true}return false};
  const d=dichoUlpiano;dichoUlpiano=function(){const t=procesionEco26();return d()+(t?' '+t:'')};
});
