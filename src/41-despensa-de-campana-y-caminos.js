/* Lanza y Sal: despensa de campaña y caminos con más gente. Seis víveres, mulas de carga, dieciocho oficios más y dieciocho partidas humanas, cada una con su motivo */
const dias12=()=>Math.floor(food()/Math.max(1,eats())),vari14=()=>FOOD.filter(k=>S.g[k]>=Math.max(1,eats()*.5)).length,PM14=95,MM14=12;
/* se come de lo que más hay, y así dura la variedad */
function come14(e){while(e>0){const k=FOOD.reduce((a,b)=>S.g[b]>S.g[a]?b:a);if(!(S.g[k]>0))break;const n=Math.min(Math.ceil(e/2),S.g[k]);S.g[k]-=n;e-=n}return e}
const vivH12=()=>{const v=vari14(),m=S.mul14||0;return li('Víveres para el camino',`Coméis ${eats()} al día y lleváis para ${pl(dias12(),'día','días')}. La comida apenas ocupa: cuatro raciones por fardo. ${v>=3?`Con ${v} clases de comida la tropa está más contenta`:'Con tres clases distintas o más, sube la moral'}`,bt('v12','10 días más',10)+bt('v12','30 días más',30)+bt('v12','60 días más',60)+bt('v12','Todo lo que quepa',9999))+li('Mulas de carga',`${m?`Llevas ${m}. `:''}Cada una carga 25 fardos más, que son 100 raciones`,bt('mu14',`Comprar una por ${PM14}`,1,S.coin<PM14||m>=MM14)+(m?bt('mu14','Vender una',-1):''))};
Object.assign(X,{v12(n){const s=S.tw[cur],z=eats()*+n;let q=0,c=0;while(q<z&&cargo()<cargoMax()){/* lo más barato, sin olvidar la variedad */const L=FOOD.filter(k=>st9(cur,k)>=1).sort((a,b)=>pBuy(a,s)*(1+S.g[a]/(z+40))-pBuy(b,s)*(1+S.g[b]/(z+40))),k=L[0];if(!k)break;const p=pBuy(k,s);if(S.coin<p)break;S.coin-=p;S.g[k]++;s.p[k]*=1.0008;mueve9(cur,k,-1,p);q++;c+=p}if(!q)return aviso(cargo()>=cargoMax()?'No te cabe nada más. Una mula ayudaría':S.coin<9?'No te llega el dinero':'Aquí ya no queda comida');log(`Compras ${q} de comida por ${pl(c,'dobla','doblas')}`);snd('moneda');save();pTown()},
 cn14(v){const[k,n0]=v.split(','),s=S.tw[cur];let n=+n0,q=0;const f=FOOD.includes(k)?1.0008:1.035;while(n-->0&&cargo()<cargoMax()&&st9(cur,k)>=1){const p=pBuy(k,s);if(S.coin<p)break;S.coin-=p;S.g[k]++;s.p[k]*=f;mueve9(cur,k,-1,p);q++}if(q)snd('moneda');save();pTown()},
 mu14(n){n=+n;if(n>0){if(S.coin<PM14||(S.mul14||0)>=MM14)return;S.coin-=PM14;S.mul14=(S.mul14||0)+1}else{if(!S.mul14)return;S.mul14--;S.coin+=Math.round(PM14*.55)}snd('moneda');save();pTown()}});
const cnB14=(k,s)=>{const F0=FOOD.includes(k),N=F0?[25,100]:[5];return N.map(n=>bt('cn14',`+${n}`,k+','+n,S.coin<pBuy(k,s)||cargo()>=cargoMax()||st9(cur,k)<1)).join('')};
{const v=derrota;derrota=function(...a){if(S.mul14)S.mul14=Math.floor(S.mul14/2);return v(...a)}}
/* ---------- gente nueva ---------- */
const NU14={
 galeron:ca12({n:'Matón de encrucijada',hp:86,dmg:25,dt:'g',arm:3,spd:100,p:2.3,sal:4,cu:50,con:'remata'},{t:'tela',h:0,w:'maza',barba:'#2a1d18',tin:'#5a4a3a'}),
 tumbero:ca12({n:'Saqueador de tumbas',hp:70,dmg:24,arm:4,spd:112,p:2.9,sal:5,cu:65,con:'remata'},{t:'tela',h:1,w:'daga',capa:'#4a4a34'}),
 lenador:ca12({n:'Leñador huido',hp:100,dmg:34,arm:3,spd:98,cd:1.15,p:3.5,sal:6,cu:80,bl:.05,con:'abolla'},{t:'tela',h:-1,w:'hacha',barba:'#6b2f1c',tin:'#56663a'}),
 encadenado:ca12({n:'Encadenado',hp:108,dmg:30,dt:'g',arm:2,spd:108,p:3.9,sal:5,cu:85,bl:0,con:'ultimo'},{t:'tela',h:-1,w:'mangual',tin:'#6a5a48'}),
 montero:ca12({n:'Montero sin señor',hp:68,dmg:24,dt:'p',arm:4,spd:112,reach:48,p:4.2,cu:110,rng:590,am:20,pr:'flecha',per:1.1,con:'marca'},{h:0,w:'arco',capa:'#56663a',barba:'#8a5a34'}),
 hierrero:ca12({n:'Hondero de hierro',hp:64,dmg:29,dt:'g',arm:4,reach:48,p:4.4,cu:110,rng:520,am:16,pr:'flecha',con:'plomo'},{t:'cuero',h:4,w:'arco',tin:'#4d5f6b'}),
 rodelero:ca12({n:'Rodelero',hp:96,dmg:28,arm:11,spd:108,p:4.9,cu:130,es:170,bl:.7,con:'parapeto'},{h:4,w:'espada',s:'redondo',capa:'#a3263a'}),
 tratante:ca12({n:'Tratante de cautivos',hp:98,dmg:26,arm:9,spd:104,reach:78,p:5,cu:140,con:'azuza'},{h:0,w:'alfanje',capa:'#c9a24a',barba:'#1a1214'}),
 cobrador:ca12({n:'Cobrador a la fuerza',hp:104,dmg:30,dt:'g',arm:13,p:5.2,cu:140,bl:.45,con:'desarma'},{t:'malla',h:4,w:'maza',s:'redondo',capa:'#17181d'}),
 esgrimidor:ca12({n:'Esgrimidor errante',hp:86,dmg:31,arm:7,spd:116,cd:.75,p:5.6,cu:155,bl:.65,per:1.2,con:'ladino'},{h:0,w:'espada',capa:'#3b4a78'}),
 fraile:ca12({n:'Fraile de la espada',hp:112,dmg:30,arm:12,p:5.7,cu:155,bl:.4,con:'reza'},{t:'malla',h:-1,w:'espada',capa:'#5a4636',barba:'#8b857f'}),
 torrero:ca12({n:'Escudero de torre',hp:118,dmg:26,arm:15,spd:90,p:5.9,cu:160,es:240,bl:.8,con:'parapeto'},{t:'malla',h:2,w:'espada',s:'largo'}),
 virotero:ca12({n:'Ballestero sin paga',hp:82,dmg:49,dt:'p',arm:11,spd:90,reach:48,p:5.8,cu:160,rng:640,am:16,pr:'virote',per:1.1,con:'remata'},{t:'malla',h:4,w:'ballesta',tin:'#7a6a55'}),
 doblehacha:ca12({n:'Hachero de choque',hp:122,dmg:41,arm:12,spd:98,reach:74,cd:1.15,p:6.6,cu:185,bl:.15,con:'sangra'},{t:'malla',h:2,w:'hacha',barba:'#a34d22'}),
 ladronm:ca12({n:'Jinete ladrón',m:1,hp:84,dmg:31,arm:7,spd:238,reach:72,p:5.6,sal:12,cu:180,con:'ladino'},{h:0,w:'espada',co:1,capa:'#56663a'}),
 mayoral:ca12({n:'Mayoral de cuadrilla',m:1,hp:110,dmg:34,arm:13,spd:216,reach:74,p:7,sal:15,cu:220,per:1.1,con:'azuza'},{t:'malla',h:4,w:'maza',dt:'g',co:2,capa:'#7a1f2d'}),
 conde:ca12({n:'Guardia del conde muerto',hp:134,dmg:39,arm:19,spd:98,p:8.6,sal:17,cu:290,es:180,bl:.6,per:1.2,con:'ultimo'},{t:'laminas',h:3,w:'espada',s:'largo',capa:'#2b2230'}),
 ladroncab:ca12({n:'Caballero ladrón',m:1,hp:140,dmg:47,arm:21,spd:216,reach:80,p:10.4,sal:21,cu:350,es:130,bl:.5,per:1.2,con:'ultimo'},{t:'laminas',h:3,w:'espada',s:'redondo',co:3,b:1,capa:'#7a1f2d'})};
for(const k in NU14)if(!NU14[k].rng)delete NU14[k].am;
Object.assign(T,NU14);Object.assign(NU12,NU14);
Object.assign(TI12,{remata:'se ceba con el que está aturdido o en el suelo',ultimo:'cuantos menos quedan de los suyos, más duro pega',parapeto:'de frente, las flechas no le hacen casi nada',azuza:'a su lado los demás golpean más deprisa',ladino:'amaga un golpe y entra por debajo de tu escudo'});
for(const k in NU14)INFO[k]=TI12[NU14[k].con];
for(const[f,L]of Object.entries({garza:['torrero','montero'],ocre:['rodelero','virotero','esgrimidor'],espino:['montero','fraile'],jarl:['doblehacha','lenador'],kanato:['ladronm','mayoral'],libre:['rodelero','hierrero','cobrador']}))PROPIA[f]?.push(...L);
const co14=u=>u?.k?T[u.k].con:null;
{const v=conducta;conducta=function(u,t,e,d,ea){if(t.con=='azuza'&&!u.rout&&!(u.az14>B.t)&&d<700){u.az14=B.t+3;let n=0;for(const o of B.u)if(o!=u&&o.side==u.side&&!o.dead&&!o.pl&&hyp(o.x-u.x,o.y-u.y)<170){o.cd=Math.min(o.cd,.12);n++}if(n>2&&rnd()<.3)letra(u,'¡Dadle!','#ff9d86')}return v(u,t,e,d,ea)}}
{const v=dmgTo;dmgTo=function(e,raw,from,q={}){if(!B||B.over||e.dead)return v(e,raw,from,q);const fu=from.by||from,c=co14(fu),fr=a=>Math.abs(adiff(Math.atan2(fu.y-e.y,fu.x-e.x),a))<1.1;
 if(c=='remata'&&e.stun>.15)raw*=1.6;
 if(c=='ultimo'){const a=B.n?.[fu.side]||1,b=B.n?.[1-fu.side]||1;raw*=1+Math.min(.6,Math.max(0,b/a-1)*.35)}
 if(c=='ladino'&&!q.fle&&e.blk>0&&!(e.la14>B.t)&&rnd()<.4){e.la14=B.t+3;e.blk=0;if(e.pl)letra(e,'¡Te engaña!','#ff9d86')}
 if(co14(e)=='parapeto'&&q.fle&&!(e.stun>0)&&e.es>0&&fr(e.a))raw*=.35;
 return v(e,raw,from,q)}}
/* ---------- partidas con motivo ---------- */
const HU14={
 matones:{n:'Matones de encrucijada',m:'peaje',d:0,p:9,a:{galeron:.6,navajero:.2,bandido:.2},f:'«Este cruce es nuestro. Desde ahora mismo.»'},
 aldeanos:{n:'Aldeanos con hambre',m:'comida',d:0,p:9,a:{campesino:.7,mozo:.2,cabrero:.1},f:'«No somos ladrones. Pero los niños llevan tres días sin comer.»',b:'pan'},
 cuatreros:{n:'Cuatreros de la vereda',m:'caballos',d:0,p:8,v:1.12,a:{cuatrero:.6,bandido:.25,hondero:.15},f:'«Buenos caballos. Bájate del tuyo, que se cansa.»',r:'cab'},
 pastores:{n:'Pastores echados al monte',m:'comida',d:0,p:8,a:{cabrero:.55,campesino:.25,galeron:.2},f:'«Las ovejas se las quedó el señor. Las hondas, no.»',b:'pan'},
 furtivos:{n:'Furtivos del soto',m:'comida',d:1,p:9,a:{hondero:.5,montero:.3,navajero:.2},f:'Un silbido a la izquierda. Otro a la derecha.'},
 tumbas:{n:'Saqueadores de tumbas',m:'oro',d:3,p:12,a:{tumbero:.6,minero:.2,hondero:.2},f:'«Los muertos no protestan. Vosotros, ya veremos.»',r:'obj'},
 lena:{n:'Leñadores huidos',m:'venganza',d:4,p:14,a:{lenador:.75,cabrero:.25},f:'«El conde quería el bosque. Le dejamos los tocones.»'},
 contrab:{n:'Contrabandistas de sal',m:'contrabando',d:5,p:16,a:{pirata:.35,navajero:.2,montero:.25,ladronm:.2},f:'«Fardos de paja. ¿Quieres comprobarlo?»',r:'fardos'},
 tratantes:{n:'Tratantes de cautivos',m:'cautivos',d:8,p:20,a:{tratante:.35,galeron:.35,boleador:.15,montero:.15},f:'Detrás de sus caballos camina una fila de gente atada por las muñecas.',r:'libres'},
 presos:{n:'Presos fugados',m:'libertad',d:7,p:18,a:{encadenado:.65,galeote:.35},f:'«A la cadena no volvemos. Ni vivos ni atados.»',b:'sitio'},
 desertores:{n:'Columna de desertores',m:'paga',d:10,p:30,a:{infante:.3,arquero:.2,piquero:.2,virotero:.15,guardia:.15},f:'«Nos deben ocho pagas. Alguien tendrá que ponerlas.»',b:'sitio',mo:-14},
 monteros:{n:'Monteros sin señor',m:'venganza',d:9,p:20,a:{montero:.6,ojeador:.2,desmontador:.2},f:'No ves a nadie. Una flecha se clava a un palmo de tu pie.'},
 cobradores:{n:'Cobradores de la Balanza',m:'deudas',d:12,p:26,a:{cobrador:.45,sayon:.25,virote:.2,predicador:.1},f:'«Figuras en el libro. Todo el mundo figura en el libro.»',r:'oro'},
 esgrima:{n:'Escuela errante de esgrima',m:'alumnos',d:15,p:28,a:{esgrimidor:.65,quitaespadas:.2,diestro:.15},f:'«Elegid arma. Nosotros ya hemos elegido alumno.»'},
 estepa:{n:'Algarada de jinetes',m:'caballos',d:13,p:26,v:1.2,a:{ladronm:.4,dunas:.3,arqueronoche:.3},f:'Dan una vuelta entera a vuestro alrededor antes de hablar. No hablan.',r:'cab'},
 frailes:{n:'Frailes de la espada',m:'almas',d:18,p:32,a:{fraile:.55,monje:.2,capellan:.1,penitente:.15},f:'«Confiésate deprisa. Tenemos otras almas esperando.»'},
 paga:{n:'Ballesteros sin paga',m:'paga',d:17,p:30,a:{virotero:.6,torrero:.4},f:'«El asedio terminó. La paga, no llegó.»',b:'sitio'},
 torre:{n:'La mesnada de la torre',m:'señorío',d:22,p:38,a:{torrero:.35,rodelero:.3,hierrero:.2,mayoral:.15},f:'«Esta torre no tiene dueño. Tiene inquilinos.»',r:'oro'},
 hachas:{n:'Hachas del deshielo',m:'venganza',d:20,p:36,a:{doblehacha:.45,sangrehermana:.25,bondi:.3},f:'Golpean los escudos una vez cada uno. Luego, silencio.'},
 ladron:{n:'Mesnada del caballero ladrón',m:'peaje',d:26,p:46,v:1.08,a:{ladroncab:.3,mayoral:.15,ladronm:.25,rodelero:.3},f:'«Mi linaje es más viejo que esta calzada. El peaje es antiguo también.»',r:'oro'},
 conde:{n:'Guardia del conde muerto',m:'venganza',d:32,p:56,a:{conde:.6,torrero:.2,virotero:.2},f:'«El conde murió. La orden de no dejar pasar a nadie, no.»',r:'obj'}};
function parte14(){const f=hyp(S.x-1500,S.y-1000)>1500?6:0,d=S.day+f,K=Object.keys(HU14).filter(k=>HU14[k].d<=d),c=k=>S.pt.filter(p=>p.h14==k).length,m=Math.min(...K.map(c)),J=K.filter(k=>c(k)==m),k=pick(J),H0=HU14[k],L=LAIR.filter(l=>hyp(l[0]-S.x,l[1]-S.y)>330),[x,y]=pick(L.length?L:LAIR),fu=H0.p*(1+Math.min(2.8,Math.max(0,S.day-H0.d)/24))*DIF[OPT.dif].tam*(fac9()||S.day<5?1:1.25)*R(.75,1.3);P0({k:'bandido',f:'salteador',h14:k,d13:S.day,n:H0.n,x:x+R(-140,140),y:y+R(-140,140),hx:x,hy:y,n:`${H0.n} · busca ${H0.m}`,a:deTropas(fu,H0.a)})}
function gente14(n){if(!S?.pt)return;let k=0;S.pt=S.pt.filter(p=>!(p.h14&&!p.bt&&S.day-(p.d13||0)>12&&k<3&&hyp(p.x-S.x,p.y-S.y)>420&&++k));for(let i=S.pt.filter(p=>p.h14).length,j=0;i<(fac9()?34:46)&&j<n;i++,j++)parte14()}
{const v=daily;daily=function(){v();if(S)gente14(6);let encontrado=false;for(const i of Object.keys(S.tw).map(Number).filter(k=>S.tw[k].k!='c'&&S.tw[k].quem<=S.day)){if(hyp(S.tw[i].x-S.x,S.tw[i].y-S.y)<200){const s=S.tw[i];if(s.quem_por){letra(S.pt[0],'Los vecinos de '+TW[i].n+' cuentan que la aldea fue quemada por '+s.quem_por+'. '+s.quem_motivo,'#f0ad4e');encontrado=true;break}}}}}
{const v=newState;newState=function(...a){const r=v(...a);if(S?.pt)gente14(fac9()?18:26);return r}}
{const v=party;party=function(p,dt,h){return v(p,p.h14?dt*(HU14[p.h14]?.v||1):dt,h)}}
/* a la cabeza va el mejor de cada partida, y no siempre a caballo */
const lid14=p=>{const L=Object.keys(p.a).filter(k=>p.a[k].n>0).sort((a,b)=>T[b].p-T[a].p);return L[0]||'batidor'};
/* ---------- tratar con ellos ---------- */
const pan14=()=>Math.max(4,Math.ceil(size(enc.p.a)*.7)),sit14=()=>cl(.18+S.fama*.0025+(S.sk.labia||0)*.06+(ppow()>pw(enc.p.a)?.15:-.05),.05,.85),cs14=()=>size(enc.p.a)*9;
{const v=encounter;encounter=function(p){v(p);const H0=p.h14&&HU14[p.h14];if(!H0||enc?.p!=p)return;const q=$('pn').querySelector('.dlg p'),o=$('pn').querySelector('.ops');if(q)q.innerHTML=`${H0.f}<br><b>Busca:</b> ${H0.m}`;if(!o)return;const h=H0.b=='pan'?bt('pan14',`Darles ${pan14()} de comida`,pan14(),food()<pan14(),'go'):H0.b=='sitio'?bt('sit14',p.si14>S.day?'Ya han dicho que no':`Ofrecerles sitio por ${cs14()} doblas (${Math.round(sit14()*100)} %)`,'',p.si14>S.day||S.coin<cs14()||size(S.army)>=cap()):'';if(h)o.insertAdjacentHTML('afterbegin',h)}}
const quitaF14=n=>come14(n),fuera14=p=>{S.pt=S.pt.filter(q=>q!=p);S.safe=4;save();closeP()};
Object.assign(X,{pan14(n){const p=enc.p;if(food()<+n)return;quitaF14(+n);S.fama+=4;if(S.rel.libre!=null)S.rel.libre=Math.min(100,S.rel.libre+4);let q='';if(size(S.army)<cap()&&rnd()<.6){const m=Math.min(RI(1,3),cap()-size(S.army));suma(S.army,'campesino',m);q=`. ${m==1?'Uno se queda':m+' se quedan'} contigo`}log('Comen de pie, sin soltar las horcas, y se vuelven a casa'+q);fuera14(p)},
 sit14(){const p=enc.p,c=cs14();if(p.si14>S.day||S.coin<c)return;if(rnd()<sit14()){S.coin-=c;let n=0;for(const k of Object.keys(p.a).sort((a,b)=>T[b].p-T[a].p))for(let i=0;i<p.a[k].n;i++)if(!T[k].hero&&!T[k].jefe&&size(S.army)<cap()&&rnd()<.7){suma(S.army,k);n++}log(`${p.n}: ${n==1?'uno jura':n+' juran'} tu estandarte. Los demás se dispersan`);snd('cuerno');fuera14(p)}else{p.si14=S.day+1;aviso('Se ríen. No es buena señal');encounter(p)}}});
let ga14=null;
{const v=finCombate;finCombate=function(p,z){const f=v(p,z);return p?.h14?(...a)=>{ga14=p;try{return f(...a)}finally{ga14=null}}:f}}
{const v=victoria;victoria=function(fp,foe,b,ex){const h=v(fp,foe,b,ex),p=ga14,r=p&&HU14[p.h14]?.r;if(!p)return h;ga14=null;let t='';const hu=Math.max(0,cargoMax()-cargo());
 if(p.h14=='aldeanos'){if(S.rel.libre!=null)S.rel.libre=Math.max(-100,S.rel.libre-6);S.fama=Math.max(0,S.fama-3);t='No llevaban nada. En las aldeas se hablará de esto.'}
 if(r=='libres'){const n=Math.min(RI(4,7)+Math.floor(fp/12),Math.max(0,cap()-size(S.army))),m=Math.ceil(n*.6);if(n){suma(S.army,'leva',m);if(n>m)suma(S.army,'infante',n-m)}S.fama+=8;if(S.rel.libre!=null)S.rel.libre=Math.min(100,S.rel.libre+5);t=n?`Cortáis las cuerdas. ${pl(n,'cautivo se une','cautivos se unen')} a la compañía; los demás vuelven a casa.`:'Cortáis las cuerdas. Vuelven a casa por su pie.'}
 if(r=='fardos'){const n=Math.min(hu,RI(6,10)+Math.floor(fp/14));for(let i=0;i<n;i++)S.g[i%3?'sal':pick(['vino','aceite','cobre'])]++;t=n?`Debajo de la paja había ${pl(n,'fardo','fardos')} de contrabando, casi todo sal.`:'Había contrabando, pero no os cabe.'}
 if(r=='oro'){const c=Math.round(R(70,130)+fp*R(1.5,3));S.coin+=c;t=`En un cofre con dos cerraduras: ${pl(c,'dobla','doblas')}.`}
 if(r=='cab'){const c=RI(2,4);dp10().c+=c;t=`Quedan ${pl(c,'caballo bueno sin dueño','caballos buenos sin dueño')}. Van con los despojos.`}
 if(r=='obj'){const k=botin(70+fp,2).split(':')[0]+(rnd()<.25?':4':':3');S.bag.push(k);t=`Envuelto en un paño de iglesia: <b>${g(k).n.toLowerCase()}</b>.`}
 return h+(t?`<p>${t}</p>`:'')}}
