/* Lanza y Sal: el siglo XIII de verdad. Calendario, honra, Iglesia, cautiverio, justicia, pechos, enfermedad y fonsado */
/* ---------- calendario: meses de diez días, estaciones y horas canónicas ---------- */
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const cal=(d=S.day)=>{const n=d-1+20;return{m:Math.floor(n/10)%12,d:n%10+1,a:1248+Math.floor(n/120)}},esta=(d=S.day)=>['invierno','invierno','primavera','primavera','primavera','verano','verano','verano','otoño','otoño','otoño','invierno'][cal(d).m];
const fecha=d=>{const c=cal(d);return`${c.d} de ${MES[c.m]} de ${c.a}`},horaC=h=>['maitines','laudes','prima','tercia','sexta','nona','vísperas','completas'][Math.floor(h/3)%8];
const FIE={0:['Epifanía','Los reyes reparten regalos: la tropa amanece contenta'],1:['La Candelaria','Las aldeas bendicen las velas y la semilla'],2:['La Anunciación','Empieza el año de los notarios y la temporada de campaña'],3:['Pascua de Resurrección','Se acabó el ayuno: la tropa come cordero y canta'],4:['La Santa Cruz','Romerías: en las aldeas sobra gente con ganas de ver mundo'],5:['San Juan','Hogueras toda la noche. Nadie duerme y a nadie le importa'],6:['Santiago','Día de caballeros. Los tuyos te miran como a uno'],7:['La Asunción','La siega está en el granero: tus aldeas pagan en grano'],8:['San Miguel','Día de rentas: tus plazas pagan el censo del año'],9:['San Lucas','Ferias en las ciudades: todo se compra y todo se vende'],10:['San Martín','A cada cerdo le llega: matanza y despensa llena'],11:['La Natividad','Tres días de Tregua de Dios: quien pelee contra cristianos lo pagará']};
const tregD=()=>{if(!S)return false;const c=cal();return c.m==11&&c.d>=4&&c.d<=6&&S.trR!=c.a};
const estV=()=>S&&esta()=='invierno'?.93:1,estC=()=>S&&esta()=='invierno'?1.2:1;
const climaE=z=>{const[a,b]={invierno:[.62,.68],primavera:[.68,.78],verano:[.7,.97],'otoño':[.7,.85]}[esta()];return z<a?'claro':z<b?'calima':'lluvia'};
const precE=(k,i)=>gsP8(k)*(k=='grano'?{invierno:1.3,primavera:1.12,verano:.95,'otoño':.8}[esta()]:k=='pano'&&esta()=='invierno'?1.2:1)*(S.pes?.i===i&&(k=='grano'||k=='aceite'||k=='vino')?1.5:1);
const PIE=['ánimo +6: la tropa amanece contenta','estima +1 en tus aldeas','empieza la temporada de campaña','ánimo +8: cordero y cantos','estima +3 en tus aldeas','ánimo +6: hogueras hasta el alba','fama +2 entre caballeros','7 de grano por cada aldea tuya','censo: doblas por cada plaza','ferias: los mercaderes abaratan la mercancía','matanza: 3 de grano por cada aldea tuya','Tregua de Dios: pelear contra cristianos cuesta honra'];
function fiesta(){const c=cal();if(c.d!=5)return;const f=FIE[c.m],m=c.m,mias=S.tw.map((s,i)=>i).filter(i=>S.tw[i].o=='jugador'),g0=S.g.grano,c0=S.coin,a0=S.animo||0,fm0=S.fama;log(`${f[0]}. ${f[1]}`);snd('cuerno',.3);
 if(m==0||m==5)S.animo=6;if(m==3)S.animo=8;if(m==1||m==4)S.tw.forEach((s,i)=>{if(TW[i].k!='c'&&!(s.quem>S.day))s.rec=Math.min(12,s.rec+(m==4?3:1))});if(m==6)S.fama+=2;
 if(m==7){const n=mias.filter(i=>TW[i].k!='c').length*7;if(n){S.g.grano+=n;log(`Tus aldeas entregan ${n} de grano de la siega`)}}
 if(m==8){const n=mias.reduce((a,i)=>a+Math.round((TW[i].k=='c'?160:70)*[.6,1,1.5][S.tw[i].pe??1]),0);if(n){S.coin+=n;log(`Censo de San Miguel: ${pl(n,'dobla','doblas')}`)}}
 if(m==9)S.tw.forEach((s,i)=>{if(TW[i].k=='c')s.st=RI(0,99)});if(m==10&&mias.length){S.g.grano+=mias.length*3;log('Matanza en tus tierras: jamones para el invierno')}
 const dg=S.g.grano-g0,dc=S.coin-c0,da=(S.animo||0)-a0,df=S.fama-fm0,vs=[];if(dg)vs.push(`${dg>0?'+':'−'}${Math.abs(dg)} de grano`);if(dc)vs.push(`${dc>0?'+':'−'}${pl(Math.abs(dc),'dobla','doblas')}`);if(da)vs.push(`${da>0?'+':'−'}${Math.abs(da)} de ánimo`);if(df)vs.push(`${df>0?'+':'−'}${Math.abs(df)} de fama`);aviso(`${f[0]}: ${vs.length?vs.join(', '):PIE[m]}`)}


/* ---------- honra ---------- */
const hon=()=>S?.hon||0,honT=()=>{const h=hon();return h>=60?'Sin tacha':h>=25?'De fiar':h>-25?'Como la de cualquiera':h>-60?'Mala fama':'Infame'};
const barraHonra=()=>{const h=hon(),LIM=[-100,-60,-25,25,60,100],RAN=['Infame','Mala fama','Como la de cualquiera','De fiar','Sin tacha'],COL=['#722','#a44','#aa6','#6a6','#2a6'];let seg=0;while(seg<4&&h>=LIM[seg+1])seg++;const falta=LIM[seg+1]-h,pos=(h+100)/2;let s='<div style="display:flex;height:9px;border:1px solid #543;border-radius:2px;overflow:hidden;margin:2px 0 6px">';for(let i=0;i<5;i++)s+=`<div style="flex:${(LIM[i+1]-LIM[i])/2};background:${COL[i]}"></div>`;s+='</div><div style="position:relative;height:12px"><div style="position:absolute;left:'+cl(pos,0,100)+'%;top:-3px;width:9px;height:15px;border:2px solid #000;border-radius:2px;background:#fff;transform:translateX(-50%)"></div></div>';s+='<div style="font-size:11px;margin-top:2px">Estás en <b>'+RAN[seg]+'</b>';if(seg<4)s+='. Te falta '+falta+' para ser '+RAN[seg+1];s+='.</div>';return s};
function honra(n,t){if(!S||!n)return;const a=hon(),h=cl(a+n,-100,100);S.hon=h;const d=h-a;if(!d)return;log(`${t||(d>0?'Tu buena fama crece con lo que haces.':'Tu mala fama crece con lo que haces.')} Honra ${d>0?'+':'−'}${Math.abs(d)} (${h})`);if(h<=-60&&!S.exc){S.exc=1;log('El obispo lee tu nombre y apaga una vela con el pie. Estás en excomunión');snd('cuerno',.5)}}
const moralM=()=>gsM8()+cB('capilla')*2+(hisN()>=5?4:0)+(hon()>=40?3:hon()<=-40?-3:0)-(S.exc?6:0)-(S.army.leva?.n>=4&&S.day-(S.l40||1)>45?2:0);
const trasX=(k,f)=>{const v=X[k];if(v)X[k]=function(...a){const r=v.apply(X,a);if(S)f(...a);return r}};
trasX('soltar',()=>honra(6,'Liberas a un cautivo'));trasX('saqueo',()=>honra(-12,'Quemar una aldea no se olvida'));trasX('renegar',()=>honra(-20,'Has roto un juramento'));trasX('romper',()=>honra(-5));trasX('venderP',()=>honra(-3));trasX('embosca',()=>honra(-2));
{const v=X.luchar;X.luchar=function(...a){const p=enc?.p;if(p&&NAC.includes(p.f)&&tregD()){S.trR=cal().a;honra(-20,'Rompes la Tregua de Dios')}else if(p&&!hostile(p.f)&&p.f!='salteador')honra(-6,'Atacas a quien no es tu enemigo');return v.apply(X,a)}}
{const v=X.asalto;X.asalto=function(...a){if(tregD()){S.trR=cal().a;honra(-20,'Rompes la Tregua de Dios')}return v.apply(X,a)}}
{const v=ordenL;ordenL=function(p,dt,h){if(tregD()&&!p.sit&&!p.saq&&!p.huye&&!(p.sig>S.day))return true;return v(p,dt,h)}}

/* ---------- cautiverio: a un capitán vencido se le pide rescate ---------- */
const palV=()=>S.pal&&S.pal.r;
{const v=derrota;derrota=function(b){const F0=b?.o?.foe||[],f=F0[0]?.f,c0=S?.coin||0,z=b?.o?.pz;v(b);if(b?.solo||z||!S||S.muerto||!NAC.includes(f)||panel?.t!='Derrota'||S.fama<8)return;S.coin=c0;const no=F0.flatMap(q=>Object.keys(q.a)).find(k=>k.startsWith('l_'))?.slice(2)||pick(LORD[f]);cautivo(f,no)}}
function cautivo(f,no){const R=Math.round((60+S.fama*4+S.lvl*18)/10)*10,j=S.nob.findIndex(q=>q.f==f),pe=cl(.25+(S.sk.atletismo||0)*.05+S.sk.rastreo*.04+(con('jacinto')?.12:0),.2,.8),fuera=(t,...x)=>{for(const k in S.pri)delete S.pri[k];save();habla(persona(no,f),[t,...x],[['Coger el camino',()=>{S.safe=24;closeP()}]])};
 habla(persona(no,f),[`Despiertas en una torre, con la cabeza vendada y una cadena que da para llegar a la ventana. ${no} trae el vino en persona.`,`«A la gente corriente la degollamos. A ti te hemos hecho cuentas: ${pl(R,'dobla','doblas')}. Es un elogio.»`],[
 [`Pagar el rescate (${pl(R,'dobla','doblas')})`,()=>{S.coin-=R;pasaH(20);snd('moneda');fuera('Cuentan las doblas dos veces, te devuelven la espada por la hoja y te acompañan hasta el mojón.')},()=>S.coin<R],
 ['Dar tu palabra de pagar en veinte días',()=>{S.pal={f,n:no,r:R,d:S.day+20};fuera('Te mira un buen rato. Luego manda quitar la cadena.',`«Vale. Puedes entregarlo en cualquier ciudad. Si no llega antes del día ${S.pal.d}, contaré esta historia en todas las mesas.»`)},()=>!!S.pal||hon()<-15],
 ...(j>=0?[[`Canjearte por ${S.nob[j].n}`,()=>{const q=S.nob.splice(j,1)[0];fuera(`Dos jinetes se cruzan en mitad del vado: tú y ${q.n}. Nadie se saluda.`)}]]:[]),
 [`Limar la reja de noche (${Math.round(pe*100)} %)`,()=>{if(rnd()<pe){pasaH(12);S.fama+=3;fuera('La ventana daba a un estercolero. Nunca un olor te pareció tan bueno. Fama +3.')}else{S.hp=Math.max(12,S.hp*.5);const q=Math.min(S.coin,Math.round(R*1.3));S.coin-=q;pasaH(96);fuera(`El perro no dormía. Cuatro días más de cadena y ${pl(q,'dobla','doblas')}: el precio ha subido.`)}}],
 ['Esperar a que alguien pague por ti',()=>{const q=Math.round(Math.min(S.coin*.45,R));S.coin-=q;pasaH(24*7);S.fama=Math.max(0,S.fama-3);fuera(`Una semana mirando la misma piedra. Al final tu gente junta ${pl(q,'dobla','doblas')} de tu propia caja y vienen a buscarte.`)}]])}

/* ---------- pechos, descontento y revuelta ---------- */
const PEC=['Pecho leve','Pecho de costumbre','Pecho gravoso'],desT=n=>n>=75?'<span class="bad">al borde de la revuelta</span>':n>=45?'murmura en la fuente':n>=20?'resignado':'tranquilo',estos=i=>Math.round(S.tw[i].de||0);
const pecho=i=>{const s=S.tw[i];return[.6,1,1.55][s.pe??1]*(S.dz&&s.o=='jugador'?.9:1)*(S.pes?.i===i?.3:1)*(esta()=='invierno'?.85:1)};
function senorH(i){const s=S.tw[i];return`<h3>Señorío</h3><p>El pueblo está ${desT(s.de||0)}. Con pechos gravosos ganas más, pero se acaban levantando.</p><div class="tabs">${PEC.map((t,j)=>bt('pecho',t,j,0,(s.pe??1)==j?'on':'')).join('')}</div>`+(s.ju?li('Hay un pleito esperando','Solo el señor de la plaza puede sentenciar',bt('juz','Sentarse a juzgar','',0,'go')):'')}
const de=(i,n)=>{const s=S.tw[i];s.de=cl((s.de||0)+n,0,100)};
const CASOS=[
 ['Viuda con harina en las mangas',1,['Molí en casa, señoría. Con dos piedras. El molino queda a media jornada y se queda con un saco de cada diez.','El molinero, a su lado, asiente a todo: es la ley.'],[['Que pague la multa',i=>{S.coin+=20;de(i,6);return'Paga las 20 doblas en cobre, de una en una.'}],['Perdonársela',i=>{de(i,-8);honra(2);return'El molinero se va sin despedirse. La viuda deja un pan en tu puerta.'}],['Que muela cada cual donde quiera (60 doblas al molinero)',i=>{S.coin-=60;de(i,-16);honra(4);return'Lo escriben en el fuero de la villa. Dentro de cien años nadie sabrá quién fuiste, pero seguirán moliendo en casa.'},()=>S.coin<60]]],
 ['Furtivo con las manos atadas',0,['Una gacela, señoría. En vuestro coto. No voy a decir que no, porque todavía la llevo al hombro.','La costumbre manda cortarle la mano.'],[['Cumplir la costumbre',i=>{de(i,12);honra(-10);return'Se hace en la plaza, a mediodía. Nadie mira. Todos lo oyen.'}],['Un mes de trabajo en la muralla',i=>{de(i,-2);honra(1);return'Trabaja bien. Los domingos caza, y tú decides no enterarte.'}],['Que tire para ti',i=>{if(size(S.army)<cap())suma(S.army,'arquero');de(i,-5);return'Cuelga el arco viejo, prueba uno tuyo y rompe la diana. Ganas un arquero.'}]]],
 ['Dos hermanos y un mojón',0,['El mojón estaba ahí. No, estaba allí. Nuestro padre lo movía según con quién se enfadaba.'],[['Partir la tierra por la mitad',i=>{de(i,-3);honra(2);return'Los dos se van convencidos de que ha ganado el otro.'}],['Todo al mayor, como es costumbre',i=>{de(i,3);if(size(S.army)<cap())suma(S.army,'leva');return'El pequeño se presenta esa tarde en tu campamento con un hatillo. Ganas una leva.'}],['Que la tierra sea del concejo',i=>{de(i,-8);honra(-1);return'Por primera vez en años, los hermanos están de acuerdo en algo: en odiarte.'}]]],
 ['Partera acusada de hechicera',1,['Murieron tres niños este invierno y yo estaba en los tres partos. También estuve en los cuarenta que viven, pero de esos no habla nadie.','La gente ha traído leña.'],[['Entregarla',i=>{de(i,-5);honra(-20);return'Arde deprisa. En primavera no hay quien ayude a parir a nadie.'}],['Exigir testigos y pruebas',i=>{de(i,6);honra(8);return'No aparece ni uno. La partera se queda. La leña, también, por si acaso.'}],['Llevártela con la compañía',i=>{de(i,1);honra(4);S.ven=(S.ven||0)+3;return'Cose mejor que ningún barbero. Te deja tres vendas limpias y se queda en la primera ciudad.'}]]],
 ['Siervo con un papel doblado',0,['He vivido un año y un día dentro de estas murallas. Lo dice el papel. No sé leer, pero lo dice.','El mayoral de su antiguo señor espera en la puerta con dos caballos.'],[['El aire de la ciudad hace libre',i=>{de(i,-8);honra(6);return'El mayoral escupe y se marcha. El hombre pregunta qué se hace ahora, si uno es libre.'}],['Devolverlo a su señor (te dan 40 doblas)',i=>{S.coin+=40;de(i,8);honra(-8);return'No grita. Dobla el papel con mucho cuidado y se lo guarda.'}]]],
 ['Panadero de balanza corta',0,['Las pesas se gastan, señoría. Se gastan siempre hacia el mismo lado, es verdad.'],[['A la picota, con el pan al cuello',i=>{de(i,-8);return'Tres horas. Los niños no fallan ni una.'}],['Multa de 50 doblas',i=>{S.coin+=50;return'Paga sin rechistar, lo que hace pensar que era poco.'}],['Dejarlo en un aviso',i=>{de(i,8);return'Al día siguiente el pan pesa todavía menos.'}]]],
 ['Aldeana y uno de tus soldados',1,['Este se llevó mi cabra, señoría. Y cuando fui a por ella, me empujó.','El soldado mira al suelo. Lleva pelos blancos en la manga.'],[['Diez azotes delante de todos',i=>{de(i,-10);S.animo=Math.min(S.animo||0,-3);honra(4);return'La tropa cena en silencio, pero nadie vuelve a tocar una cabra.'}],['Pagar la cabra al doble (30 doblas)',i=>{S.coin-=30;de(i,-4);return'La aldeana cuenta las doblas y pregunta si le roban otra mañana.'},()=>S.coin<30],['Era una cabra',i=>{de(i,12);honra(-6);return'La aldeana no dice nada más. Eso es lo que dicen todos después.'}]]],
 ['Hidalgo con sangre en la capa',0,['Le maté, sí. De frente. Y no reconozco más juez que Dios: pido juicio por combate. Con quien se atreva a sostener la acusación.'],[['Sostenerla tú',null],['Negárselo: que hablen los testigos',i=>{de(i,-6);honra(2);return'Hablan once. El hidalgo acaba remando en la ría.'}],['Que pague a la familia (te quedas 60 doblas)',i=>{S.coin+=60;de(i,7);honra(-3);return'Se paga en plata lo que no se puede pagar. El hidalgo se va silbando.'}]]]];
function juzga(i){const s=S.tw[i],n=(s.ju-1)%CASOS.length,q=CASOS[n],cr=cara(q[0],'libre',80+n,{mujer:q[1],h:q[1]?0:-1}),fin=t=>{s.ju=0;save();habla({n:'Sentencia',r:cr.r},[t],[['Levantar la sesión',()=>{cur=i;tab='gob';pTown()}]])};habla(cr,q[2],q[3].map(o=>[o[0],o[1]?()=>fin(o[1](i)):()=>reta({n:'Suero de Velilla',f:NAC.includes(TW[i].f)?TW[i].f:'garza'},w=>{cur=i;if(w){de(i,-12);honra(8);S.fama+=5;fin('Dios ha hablado, dice el cura, y tú te limpias la sangre de la cara. Fama +5.')}else{S.hp=Math.max(14,S.hp*.4);de(i,5);fin('El hidalgo tiene la razón, según las reglas. Te cosen la frente y le devuelven el caballo.')}}),o[2]]))}
function pRev(){const i=S.rev;S.rev=null;const s=S.tw[i];if(s?.o!='jugador')return;const ce=hyp(TW[i].x-S.x,TW[i].y-S.y)<700,n=Math.round(cl(14+S.day/7,14,42)),pier=()=>{s.o=NAC.includes(TW[i].f)&&!S.pre?TW[i].f:'libre';s.ga=A_({campesino:12,arquero:5});s.de=10;delete S.tal[i];log(`Pierdes ${TW[i].n}: han abierto las puertas a otro señor`)}
  if(S.est.jus>=5&&S.est.jus<10)log('Tu justicia empieza a parecer justa. Van a ser a tu casa cuando lo necesiten');else if(S.est.jus>=10)log('La plaza cuenta con tus sentencias. Ya no tienen que pedirte la justicia');else if(S.est.jus==1)log('Primera sentencia en tu señorío. Los de ${TW[i].n} la contarán en la plaza, aunque con rebaño');
 habla(cara('Portavoz del concejo','libre',91,{h:0}),[`En ${TW[i].n} han quemado los libros de cuentas y tocan a rebato. Son ${n}, con hoces, horcas y dos ballestas de tu armería.`,'No queremos tu cabeza. Queremos comer en febrero.'],[
 ['Perdonar los pechos de este año',()=>{s.pe=0;s.de=25;honra(5,'Escuchas a los tuyos');save();closeP()}],
 [ce?'Cargar contra ellos':'Estás demasiado lejos para ir',()=>{const a=deHombres(n,{campesino:.7,hondero:.15,leva:.15}),fp=pw(a);closeP();startBattle({tipo:'campo',mine:[{a:S.army,f:'jugador',me:1}],foe:[{a,f:'libre'}],heroes:heroes(),kind:kindAt(TW[i].x,TW[i].y),hora:S.hr,clima:climaB(),moral:moralB()-6,moralE:-8,end(w,b,fl){honra(-12);if(w){s.de=40;const r=victoria(fp,'libre',b,{rich:.2});save();show('La revuelta se acaba',TW[i].n,r+'<p>Nadie de los tuyos presume de esta.</p><div class="acts">'+bt('cerrar','Marcharse','',0,'go')+'</div>',false)}else{pier();if(fl){aplicaBajas(b);save();closeP()}else derrota(b)}}})},()=>!ce],
 [`Que salga la guarnición (${size(s.ga)})`,()=>{honra(-8);if(pw(s.ga)>n*1.1*R(.7,1.3)){hurt(s.ga,.2);s.de=40;log(`La guarnición despeja la plaza de ${TW[i].n}`)}else pier();save();closeP()}],['Dejarles la plaza',()=>{pier();honra(2);save();closeP()}]])}

/* ---------- peste ---------- */
{const v=enterTown;enterTown=function(i){const q=S.pes;if(!q||q.i!==i||q.ok==S.day)return v(i);const mia=S.tw[i].o=='jugador';habla(cara('Guardia con un pañuelo en la boca','libre',95,{h:2,t:'malla'}),[`Trapos negros en la puerta de ${TW[i].n}. Dentro hay peste.`,`Quedará para ${pl(q.d-S.day+1,'día','días')}, dicen los físicos, que son los primeros que se han ido.`],[['Dar media vuelta',()=>{S.x=TW[i].x;S.y=TW[i].y+120;closeP()}],['Entrar de todas formas',()=>{q.ok=S.day;let n=0;for(const k in S.army){const u=S.army[k],m=Math.min(u.n-(u.h||0),Math.round(u.n*R(.05,.22)));u.h=(u.h||0)+m;n+=m}S.hp=Math.max(12,S.hp-RI(5,22));if(n)log(`${pl(n,'soldado cae enfermo','soldados caen enfermos')} de peste`);v(i)}],...(mia&&!q.cu?[['Cerrar las puertas: cuarentena (150 doblas)',()=>{S.coin-=150;q.cu=1;q.d=Math.min(q.d,S.day+4);de(i,6);honra(2);save();closeP()},()=>S.coin<150]]:[])])}}

/* ---------- la Iglesia ---------- */
const ADV=['San Millán','Santa Marina','San Lorenzo','Santa Eulalia','San Frutos','Santa Olalla','San Zoilo','Santa Águeda'];
function pIgl(){const i=cur,h=hon(),mias=S.tw.some(s=>s.o=='jugador'),nc=S.cai||0;show(`Iglesia de ${ADV[i%ADV.length]}`,TW[i].n,`<p class="lead">Frío de piedra, cera y un canónigo que apunta quién entra.</p><p>Honra: <b>${honT()}</b> (${h}).${S.exc?' <span class="bad">Estás en excomunión: 6 menos de moral en cada batalla.</span>':''}</p>`
 +li('Dar limosna','50 doblas para el hospital de pobres. Honra +3',bt('igL',S.igL>S.day?'Ya has dado':'Dar 50','',S.coin<50||S.igL>S.day))
 +(nc?li('Misa por los caídos',`${pl(nc,'nombre','nombres')} desde la última. La tropa lo agradece`,bt('igM',`Pagar ${Math.min(240,nc*5)}`,'',S.coin<Math.min(240,nc*5),'go')):'')
 +(S.exc?li('Levantar la excomunión','Descalzo, en camisa y con 400 doblas para la fábrica de la catedral',bt('igE','Humillarse (400)','',S.coin<400,'go')):h<0?li('Penitencia','Un día a pan y agua ante la puerta. Honra +8',bt('igP',S.igP>S.day?'Aún no te toca':'Cumplirla','',S.igP>S.day)):'')
 +(mias?li('Diezmo de tus tierras',S.dz?'Pagas la décima parte de tus rentas. Honra +1 cada tres días':'No lo pagas, y el canónigo lo tiene apuntado',bt('igD',S.dz?'Dejar de pagarlo':'Pagarlo')):'')
 +(S.per?.to===i?li('Tu peregrinación termina aquí','Has llegado con los pies como panes',bt('igF','Besar la piedra','',0,'go')):S.per?`<p class="mute">Tienes un voto pendiente en ${TW[S.per.to].n}, hasta el día ${S.per.d}.</p>`:li('Hacer voto de peregrinar','A la otra punta de la Cuenca, antes de quince días. Honra +12 y fama',bt('igV','Hacer el voto')))
 +`<div class="acts">${bt('volver','Salir a la plaza')}</div>`)}
{const v=plazaMas;plazaMas=function(i){let h='';if(S.pal)h+=li(`Le debes ${pl(S.pal.r,'dobla','doblas')} a ${S.pal.n}`,`Diste tu palabra de pagar antes del día ${S.pal.d}`,bt('palP','Pagar','',S.coin<S.pal.r,'go'));if(S.tw[i].ju&&S.tw[i].o=='jugador')h+=li('Hay un pleito esperando','Solo el señor de la plaza puede sentenciar',bt('juz','Sentarse a juzgar','',0,'go'));if(TW[i].k=='c')h+=li(`Iglesia de ${ADV[i%ADV.length]}`,S.exc?'Al verte, alguien cierra media puerta':'Limosna, penitencia y noticias de Roma, que llegan tarde',bt('igl','Entrar'));return h+v(i)}}

/* ---------- los muertos ---------- */
{const v=aplicaBajas;aplicaBajas=function(b){const r=v(b);if(S)S.cai=(S.cai||0)+r[0];return r}}
{const v=victoria;victoria=function(fp,foe,b,ex){const c0=S.cai||0;let r=v(fp,foe,b,ex);const n=(S.cai||0)-c0,en=Object.values(b.down||{}).reduce((a,x)=>a+x,0);if(!b.solo&&(n>1||en>7)){S.desp=Math.round(fp*1.6);r+=`<div class="acts">${bt('entie','Enterrar a todos (3 horas)')}${bt('despo','Despojar a los muertos')}</div>`}return r}}

/* ---------- sucesos de la época ---------- */
const lev=()=>(S.army.leva?.n||0)+(S.army.campesino?.n||0);
EV.push(
 ['cuarenta',cara('Sargento de levas','jugador',71,{h:1}),['Han cumplido los cuarenta días que deben al año. La mies está alta y en casa solo quedan viejos.','Se quieren ir. Con educación, de momento.'],[['Pagarles para que sigan (6 por cabeza)',()=>{S.coin-=lev()*6;S.l40=S.day;return'Mandan el dinero a casa con un arriero. Otros cuarenta días.'},()=>S.coin<lev()*6],['Que vayan a segar',()=>{const n=lev();delete S.army.leva;delete S.army.campesino;S.l40=S.day;honra(8);return`Se marchan ${n}, y cada uno te da la mano. La próxima aldea lo sabrá antes de que llegues. Honra +8.`}],['Nadie se mueve',()=>{S.l40=S.day-20;S.animo=-8;honra(-8);return'Se quedan. Te miran distinto. Honra −8.'}]],()=>lev()>=4&&S.day-(S.l40||1)>=40],
 ['reliquia',cara('Buhonero de reliquias','ocre',72,{h:0,barba:'#8b857f'}),['Un dedo de San Lorenzo. Auténtico. Tengo otros tres, si os gusta.'],[['Comprar uno (40 doblas)',()=>{S.coin-=40;S.animo=6;return'Es de cordero. Pero la tropa lo besa uno por uno, y esa noche nadie tiene miedo.'},()=>S.coin<40],['Tirarle los dedos al río',()=>{honra(2);return'Corre detrás de ellos gritando sus nombres. Honra +2.'}]]],
 ['leproso',cara('Alguien con una campanilla','libre',73,{h:0}),['No os acerquéis. Solo quiero que alguien me diga qué día es.'],[['Dejarle comida en una piedra',()=>{S.g.grano=Math.max(0,S.g.grano-1);honra(4);return'Espera a que os vayáis para recogerla. Honra +4.'}],['Decirle la fecha y seguir',()=>`«${fecha()}», dices. «Entonces fue ayer», contesta, y no explica el qué.`]]],
 ['mesta',cara('Mayoral de la trashumancia','espino',74,{h:0}),['Cuatro mil ovejas, y la cañada pasa por donde estáis acampados. La cañada estaba antes.'],[['Apartarse',()=>{S.hr+=3;S.g.pano+=1;return'Tres horas de ovejas. Te dejan un fardo de lana por la paciencia.'}],['Cobrarles paso (45 doblas)',()=>{S.coin+=45;honra(-2);return'Pagan, y le cuentan a todo el mundo quién cobró. Honra −2.'}]],()=>['primavera','otoño'].includes(esta())],
 ['lobos',cara('Centinela sin aliento','jugador',75,{h:1}),['Lobos. Muchos. Han olido las mulas. Con este frío no van a irse por las buenas.'],[['Encender todo lo que arda',()=>{S.hr+=4;return'Noche en blanco, pero nadie falta al recuento.'}],['Salir a por ellos',()=>{if(rnd()<.6){S.bag.push('cuero');return'Siete pieles y un mordisco en una bota. Con las pieles sale una buena protección.'}S.hp=Math.max(12,S.hp-16);return'Eran más de los que parecían. Pierdes 16 de vida.'}]],()=>esta()=='invierno'],
 ['frio',cara('Ranchera del campamento','jugador',76,{mujer:1,h:0}),['Se ha helado el agua en los odres. Tres no sienten los pies. O compramos leña o quemamos los carros.'],[['Comprar leña (60 doblas)',()=>{S.coin-=60;return'Arde toda la noche. Los tres vuelven a sentir los pies y a quejarse de ellos.'},()=>S.coin<60],['Apretarse y aguantar',()=>{let n=0;for(const k in S.army){const u=S.army[k],m=Math.min(u.n-(u.h||0),Math.ceil(u.n*.12));u.h=(u.h||0)+m;n+=m}return`Amanecen ${n} con fiebre.`}]],()=>esta()=='invierno'&&size(S.army)>7],
 ['flujo',cara('Barbero de la compañía','jugador',77,{h:0,barba:'#3b2417'}),['Flujo de vientre. Empezó por los que bebieron de la charca. Si seguimos andando, lo cogen todos.'],[['Parar un día y hervir el agua',()=>{S.hr+=24;return'Un día entero oliendo a caldo. Funciona.'}],['Seguir la marcha',()=>{let n=0;for(const k in S.army){const u=S.army[k],m=Math.min(u.n-(u.h||0),Math.round(u.n*R(.12,.3)));u.h=(u.h||0)+m;n+=m}return`Por la tarde hay ${n} que no pueden tenerse en pie.`}],['Sangrarlos a todos, como dicen los libros',()=>{let n=0;for(const k in S.army){const u=S.army[k],m=Math.min(u.n-(u.h||0),Math.round(u.n*.2));u.h=(u.h||0)+m;n+=m}return`El barbero disfruta. Ahora hay ${n} enfermos y pálidos.`}]],()=>size(S.army)>=18],
 ['flagela',cara('Procesión de flagelantes','libre',78,{h:0}),['¡Es por nuestros pecados! ¡Por los vuestros también!','Llevan andando desde donde hay peste. Alguno tose.'],[['Rezar con ellos desde lejos',()=>{honra(3);return'Un padrenuestro a cincuenta pasos. Honra +3.'}],['Cambiar de camino',()=>{S.hr+=5;return'Cinco horas de rodeo. Nadie protesta.'}]],()=>!!S.pes],
 ['copista',cara('Monje con los dedos negros','garza',79,{h:-1}),['Copio una crónica de la Cuenca. Voy por este año y necesito saber cómo os llamáis, por si acaso.'],[['Contarle la verdad',()=>{honra(4);return`Escribe: «En ${fecha()} pasó ${esc(S.name)} con ${size(S.army)} hombres y no hizo daño». Honra +4.`}],['Contarle algo mejor',()=>{S.fama+=5;return'Hay un dragón. El monje levanta una ceja, pero moja la pluma. Fama +5.'}]]],
 ['ahorcado',cara('Verdugo de camino','ocre',81,{h:0}),['Este es inocente, creo. Pero me han pagado por él y la rama es buena. Si alguien pagara lo mismo por bajarlo…'],[['Pagar 35 doblas',()=>{S.coin-=35;honra(6);if(size(S.army)<cap())suma(S.army,'leva');return'Tarda un rato en poder hablar. Luego pregunta dónde se firma. Ganas una leva. Honra +6.'},()=>S.coin<35],['No es asunto tuyo',()=>{honra(-3);return'La cuerda cruje bastante rato. Honra −3.'}]]],
 ['parto',cara('Hombre blanco como la cal','espino',82,{h:-1}),['Mi mujer. En el carro. Ya. ¿Alguien sabe…? ¿Alguien?'],[['Parar y ayudar',()=>{S.hr+=6;honra(5);S.animo=5;return'Seis horas. Es una niña. Le ponen el nombre de tu estandarte, que no es un nombre. Honra +5.'}],['Dejarles una manta',()=>'La cogen sin mirarte. Se oye al niño cuando ya estáis lejos.']]],
 ['volunt',cara('Tres mozos con lanzas nuevas','libre',83,{h:0}),['Dicen que contigo se cobra, se entierra a los muertos y no se queman casas. Queremos ir.'],[['Bienvenidos',()=>{const n=Math.min(4,Math.max(0,cap()-size(S.army)));if(n)suma(S.army,'infante',n);return n?`Ganas ${n} infantes.`:'No tienes sitio. Prometen volver.'}]],()=>hon()>=35],
 ['venganza',cara('Vieja en mitad del camino','libre',84,{mujer:1,vieja:1,h:0}),['Mi casa estaba ahí. Donde está lo negro. ¿Te acuerdas?'],[['Darle 80 doblas',()=>{S.coin-=80;honra(5);return'Las coge. No dice gracias. Honra +5.'},()=>S.coin<80],['Apartarla',()=>{S.hp=Math.max(12,S.hp-RI(10,24));return'Tenía dos hijos detrás del muro, con hondas. Una piedra te abre la ceja.'}]],()=>hon()<=-30],
 ['censo',cara('Escribano con prisas','garza',85,{h:0}),['Según mi libro debéis el portazgo de tres puentes, dos ferias y un entierro.'],[['Pagar 25 doblas',()=>{S.coin-=25;return'Te da un recibo tan bonito que lo guardas.'},()=>S.coin<25],['Leer el libro',()=>{gainXp(20);return'Está al revés. El escribano también se da cuenta y se va muy digno. Experiencia +20.'}]]]);

/* ---------- pulso ---------- */
{const v=daily;daily=function(){v();fiesta();if(S.lev0==null)S.lev0=1;if(!lev())S.l40=S.day;
 if(S.pal&&S.pal.d<S.day){const q=S.pal;S.pal=null;S.rel[q.f]=Math.max(-100,S.rel[q.f]-15);S.fama=Math.max(0,S.fama-8);honra(-25,`${q.n} cuenta en todas las mesas que tu palabra no vale nada`)}
 if(S.per&&S.per.d<S.day){S.per=null;honra(-6,'Se pasa el plazo de tu voto')} if(S.dz&&S.day%3==0&&S.tw.some(s=>s.o=='jugador'))honra(1,'Pagas el diezmo de tus tierras');
 if(S.pes){const s=S.tw[S.pes.i];hurt(s.ga,.05);s.rec=0;if(s.o=='jugador')de(S.pes.i,2);if(S.pes.d<S.day){log(`Quitan los trapos negros de ${TW[S.pes.i].n}. La peste se va como vino`);S.pes=null;S.pesN=S.day+30}}else if(S.day>18&&S.day>(S.pesN||0)&&rnd()<(esta()=='verano'?.035:.018)){const i=RI(0,TW.length-1);S.pes={i,d:S.day+RI(8,13)};log(`Peste en ${TW[i].n}. Nadie que pueda irse se queda`)}
 S.tw.forEach((s,i)=>{if(s.o!='jugador')return;de(i,[-4,-1,4][s.pe??1]+(esta()=='invierno'&&(s.pe??1)>1?1:0)-(hon()>=25?1:0));if(!s.ju&&rnd()<.09){s.ju=RI(1,CASOS.length);log(`En ${TW[i].n} esperan que hagas justicia`)}if(s.de>=85&&S.rev==null&&rnd()<.3)S.rev=i})}}
{const v=daily;daily=function(){v();if(!S)return;const e=esta();if(!S.estaT){S.estaT=e;return}if(S.estaT!=e){S.estaT=e;aviso(`Cambia la estación: ${e}. ${{invierno:'Caminos lentos, grano caro y la comida escasa; los pechos bajan la quinta parte',primavera:'Los caminos vuelven a andar y empieza la campaña; hay comida y el grano se abarata.',verano:'Calima y odres vacíos: se come menos y la peste corre; la siega está cerca.',otoño:'Graneros llenos: el grano se abarata y las rentas se cobran mejor.'}[e]}`)}}}
{const v=mapTick;mapTick=function(dt){if(S.rev!=null&&!S.nemC)return pRev();v(dt)}}
const EST11=['invierno','primavera','verano','otoño'];
const estStrip11=()=>{const n=S.day-1+20,lims=[20,50,80,110],sigD=lims.find(x=>x>n)||140,dias=sigD-n,es=esta(),ix=EST11.indexOf(es),sig=EST11[(ix+1)%4];let s='<div style="display:flex;gap:6px;margin:5px 0 8px">';for(const k of EST11){const me=k==es;s+=`<div style="flex:1;border:1px solid #543;border-radius:4px;padding:5px 2px;text-align:center;font-size:10px;color:${me?'#f7c766':'#887'};background:${me?'rgba(247,199,102,.2)':'#141012'}">${k[0].toUpperCase()+k.slice(1)}${me?' ◉':''}</div>`}return s+`</div><div style="font-size:11px;margin-top:3px">Siguiente: ${sig[0].toUpperCase()+sig.slice(1)} en ${dias} día${dias==1?'':'s'}</div>`};
const calH=()=>{const c=cal(),e=esta();let h=`<h3>${fecha()}</h3><p>${e[0].toUpperCase()+e.slice(1)}. ${{invierno:'Se avanza algo más despacio, se come más y el grano está caro.',primavera:'Buen tiempo para empezar campañas. Llueve a menudo.',verano:'Calima y odres vacíos. Vigila el agua.','otoño':'Los graneros están llenos y el grano, barato.'}[e]} Los meses de la Cuenca tienen diez días.</p>`; h+=estStrip11();if(c.d==5)h+=li(`Hoy es ${FIE[c.m][0]}.`,`${FIE[c.m][1]}.`); h+=li(`Honra: ${honT()}`,`${hon()} de 100. Sube si perdonas, cumples y entierras a los muertos. Baja si saqueas, traicionas o rompes treguas. Cambia la moral de los tuyos y quién se te acerca por los caminos.`+barraHonra());if(S.exc)h+=li('En excomunión','6 menos de moral en cada batalla. Se levanta en cualquier iglesia');if(S.pal)h+=li(`Palabra dada a ${S.pal.n}`,`${pl(S.pal.r,'dobla','doblas')} antes del día ${S.pal.d}, en cualquier ciudad`);if(S.pes)h+=li(`Peste en ${TW[S.pes.i].n}`,'Entrar es jugarse la salud de la compañía');if(S.per)h+=li('Voto de peregrinar',`${TW[S.per.to].n}, antes del día ${S.per.d}`);for(const [n,t,v,m,f] of [['Palabra de capitán','Gana 40 de honra',Math.max(0,hon()),40,10],['Pies de peregrino','Cumple un voto',S.est.per||0,1,8],['Buen señor','Dicta cinco sentencias',S.est.jus||0,5,12]])h+=`<p class="mute">${n}: ${t.toLowerCase()}. ${v>=m?'Hecho':`Llevas ${Math.round(v)} de ${m}`}. Da ${f} de fama.</p>`;
  h+='<h3>Fiestas que vienen</h3>';for(let j=0;j<4;j++){const m=(c.m+j+(c.d>5?1:0))%12,d=S.day+(j+(c.d>5?1:0))*10+5-c.d;h+=li(`${FIE[m][0]}, 5 de ${MES[m]}`,`${FIE[m][1]}. ${d==S.day?'Es hoy':'Dentro de '+pl(d-S.day,'día','días')}. Al llegar: ${PIE[m]}`)}return h};

Object.assign(X,{igl:pIgl,pecho(v){S.tw[cur].pe=+v;de(cur,v==0?-4:v==2?5:0);save();pTown()},juz(){juzga(cur)},
 palP(){const q=S.pal;if(!q||S.coin<q.r)return;S.coin-=q.r;S.pal=null;S.rel[q.f]=Math.min(100,S.rel[q.f]+8);honra(10,`Pagas a ${q.n} lo prometido`);snd('moneda');save();pTown()},
 igL(){if(S.coin<50||S.igL>S.day)return;S.coin-=50;S.igL=S.day+3;honra(3,'Das limosna al hospital de pobres');snd('moneda');save();pIgl()},igM(){const c=Math.min(240,(S.cai||0)*5);if(S.coin<c)return;S.coin-=c;S.cai=0;S.animo=6;honra(2,'Rezas por los caídos');pasaH(1);save();pIgl()},igE(){if(S.coin<400)return;S.coin-=400;S.exc=0;S.hon=Math.max(hon(),-20);log('Te levantan la excomunión. Aún llevas la ceniza en el pelo');pasaH(6);save();pIgl()},igP(){if(S.igP>S.day)return;S.igP=S.day+8;honra(8,'Cumples la penitencia ante la puerta de la iglesia');pasaH(24);save();pIgl()},igD(){S.dz=S.dz?0:1;save();pIgl()},
 igV(){const L=cities('garza').concat(...NAC.map(f=>cities(f)));let b=-1,m=0;TW.forEach((t,i)=>{const d=hyp(t.x-S.x,t.y-S.y);if(t.k=='c'&&!hostile(S.tw[i].o)&&d>m){m=d;b=i}});if(b<0||b==cur)return;S.per={to:b,d:S.day+15};log(`Haces voto de llegar a ${TW[b].n}`);save();pIgl()},igF(){S.per=null;S.fama+=6;gainXp(80);honra(12,'Cumples tu voto');save();pIgl()},
  entie(){if(!S.desp)return;S.desp=0;S.hr+=3;if(S.hr>=24){S.hr-=24;S.day++;daily()}S.animo=Math.min(8,(S.animo||0)+4);honra(3,'Enterras a los muertos, tuyos y de ellos');finM('Los entierran juntos, a los tuyos y a los otros. Honra +3')},despo(){if(!S.desp)return;const c=S.desp;S.desp=0;S.coin+=c;honra(-4,'Despojas a los muertos');snd('moneda');finM(`Anillos, botas y dientes: ${pl(c,'dobla','doblas')}. Honra −4`)}});
const finM=t=>{for(const b of document.querySelectorAll('#pn [data-a=entie],#pn [data-a=despo]'))b.disabled=true;aviso(t);save()};
HZ.push(['pal','Palabra de capitán','Gana 40 de honra',()=>hon()>=40,10],['per','Pies de peregrino','Cumple un voto',()=>S.est.per>0,8],['jus','Buen señor','Dicta cinco sentencias',()=>(S.est.jus||0)>=5,12]);
trasX('igF',()=>{S.est.per=(S.est.per||0)+1});trasX('juz',()=>{S.est.jus=(S.est.jus||0)+1});

/* ---------- rango de honra: rótulo grande al subir o bajar ---------- */
const RAN11=['Infame','Mala fama','Como la de cualquiera','De fiar','Sin tacha'],rango11=h=>h<-60?0:h<-25?1:h<25?2:h<60?3:4;
function rotulo11(t,f){if(!document.body)return;const e=document.createElement('div');e.style.cssText='position:fixed;left:50%;top:18%;transform:translate(-50%,-50%) scale(.9);z-index:9999;pointer-events:none;text-align:center;padding:12px 26px;background:linear-gradient(180deg,#3b1c12ee,#1a0d08ee);border:2px solid #e6b450;border-radius:6px;box-shadow:0 0 28px #000c;opacity:0;transition:opacity .35s,transform .35s;max-width:88vw';e.innerHTML=`<b style="display:block;font-family:Georgia,serif;font-size:clamp(20px,4.4vw,34px);color:#ffe2a0;letter-spacing:1px">${t}</b><i style="display:block;font-size:clamp(11px,2vw,15px);color:#f4e3c4;margin-top:5px;line-height:1.3">${f}</i>`;document.body.append(e);requestAnimationFrame(()=>{e.style.opacity='1';e.style.transform='translate(-50%,-50%) scale(1)'});setTimeout(()=>{e.style.opacity='0';setTimeout(()=>e.remove(),400)},3400)}
{const v=honra;honra=function(n,t){const r0=rango11(hon());v(n,t);if(!S)return;const r1=rango11(hon());if(r1===r0)return;
 const tropa={0:'La tropa te esquiva y entra floja al combate',1:'Los tuyos te miran de reojo y pelean con desgana',2:'La tropa te obedece sin entusiasmo',3:'Los tuyos pelean con más ganas',4:'La tropa se parte la cara por ti'}[r1],iglesia={0:'La Iglesia ya te tiene por condenado',1:'El obispo te mira de reojo y las plazas cierran la bolsa',2:'Ni te absuelven ni te condenan',3:'Las plazas te abren las puertas y la Iglesia te escucha',4:'Tu palabra vale más que un sello y la Iglesia te bendice'}[r1];
  rotulo11(`Honra: ${RAN11[r1]}`,`${r1>r0?'Subes':'Bajas'} de rango. ${tropa}. ${iglesia}.`);if(r1>r0)snd('sube');pintarIns11();parpadeaIns11(INS11[r1])}}

/* insignia de rango de honra junto al botón del calendario en el mapa */
const INS11=['#722','#a44','#aa6','#6a6','#2a6'];
let ins11=null;
const pintarIns11=()=>{
  if(!S)return;
  const b=document.querySelector('button[data-a="diario"]');
  if(!b)return;
  if(!ins11){ins11=document.createElement('span');ins11.id='ins11';ins11.style.cssText='display:inline-block;min-width:20px;height:18px;border-radius:9px;border:1px solid rgba(255,255,255,.7);margin-left:6px;vertical-align:middle;font:700 11px/1.2 "Alegreya Sans",sans-serif;text-align:center;color:#fff6ea;box-shadow:0 0 6px rgba(0,0,0,.7);pointer-events:none';b.after(ins11);}
  const h=hon(),r=rango11(h);
  ins11.style.background=INS11[r];
  ins11.textContent=RAN11[r].slice(0,1);
  ins11.title=`Honra: ${RAN11[r]} (${h})`;
};
const parpadeaIns11=(c,n=3)=>{
  const b=document.querySelector('button[data-a="diario"]');
  if(!b)return;
  const o=b.style.background;
  let i=0;
  const f=setInterval(()=>{
    b.style.background=i%2?c:o;
    if(++i>=n*2){clearInterval(f);b.style.background=o;}
  },180);
};
const eh11=new WeakMap();
let ins11v11=null;
const hud11=()=>{
  if(typeof document=='undefined'||!S)return;
  const ok=()=>document.querySelector('button[data-a="diario"]');
  if(!ok())return;
  if(eh11.get(document)!=ok)eh11.set(document,ok);
  const b=ok();
  if(!ins11||!ins11.isConnected){
    ins11=document.createElement('span');
    ins11.id='ins11';
    ins11.style.cssText='display:inline-block;min-width:20px;height:18px;border-radius:9px;border:1px solid rgba(255,255,255,.7);margin-left:6px;vertical-align:middle;font:700 11px/1.2 "Alegreya Sans",sans-serif;text-align:center;color:#fff6ea;box-shadow:0 0 6px rgba(0,0,0,.7);pointer-events:none';
    b.after(ins11);
  }
  const h=hon(),r=rango11(h);
  if(ins11.textContent!=RAN11[r].slice(0,1)||ins11.style.background!=INS11[r]){
    ins11.textContent=RAN11[r].slice(0,1);
    ins11.style.background=INS11[r];
    ins11.title=`Honra: ${RAN11[r]} (${h})`;
  }
};
const vt11=battleTick;
battleTick=function(dt){
  vt11(dt);
  try{hud11();}catch(e){}
};
try{
  addEventListener('load',()=>{
    if(!S)return;
    const b=document.querySelector('button[data-a="diario"]');
    if(!b)return;
    hud11();
    const c2=new MutationObserver(()=>{if(!b.isConnected||document.querySelector('button[data-a="diario"]')!=b)pintarIns11()});
    c2.observe(document.body,{childList:true,subtree:true});
  });
}catch(e){}

/* ---------- la noche de los pozos: el viento cambia en el acto barrios ---------- */
addEventListener('load',()=>{
  if(typeof alActo!='function')return;
  alActo((id,ns)=>{
    if(id!=='barrios'||!B||ns._v11)return;
    ns._v11=1;
    const dir=rnd()<.5?-1:1,hacia=dir>0?'derecha':'izquierda',fav=dir>0?'los tuyos':'la Balanza';
    B.wind=dir*R(70,110);
    cartel('El viento arrecia',`Empuja flechas y humo hacia la ${hacia}. Favorece a ${fav}.`);
    for(let i=0;i<8;i++)parti({x:ns.pozo.x+R(-50,50),y:ns.pozo.y+R(-40,40),z:0,vx:R(-.04,.04)+(B.wind>0?.03:-.03),vy:R(.02,.05),vz:R(-.04,.04),t:0,T:R(2.5,5),r:R(.5,1.1),gr:-.04,g:0,c:[.24,.22,.2],al:.35,ro:rnd()});
  });
  const vt=battleTick;
  battleTick=function(dt){
    vt(dt);
    try{
      const ns=B?.ns;
      if(ns&&ns.id==='barrios'&&!ns._g11&&ns.t>=34){
        ns._g11=1;B.wind=-B.wind;
        const hacia=B.wind>0?'derecha':'izquierda',fav=B.wind>0?'los tuyos':'la Balanza';
        aviso(`El viento gira. Ahora sopla hacia la ${hacia}. Favorece a ${fav}.`);
        for(let i=0;i<8;i++)parti({x:ns.pozo.x+R(-50,50),y:ns.pozo.y+R(-40,40),z:0,vx:R(-.04,.04)+(B.wind>0?.03:-.03),vy:R(.02,.05),vz:R(-.04,.04),t:0,T:R(2.5,5),r:R(.5,1.1),gr:-.04,g:0,c:[.24,.22,.2],al:.35,ro:rnd()});
      }
    }catch(e){}
  };
});

/* viento en pantalla: bajo el marcador de la noche, durante el acto barrios */
addEventListener('load',()=>{
  const force=document.getElementById('force');
  if(!force||typeof alActo!='function')return;
  const s=document.createElement('style');
  s.textContent='#viento11{font:700 11px/1.2 "Grenze Gotisch",serif;letter-spacing:.05em;color:#f7c766;text-shadow:0 1px 4px #000;margin:7px 0 2px}';
  document.head.append(s);
  const e=document.createElement('div');
  e.id='viento11';
  e.style.display='none';
  force.append(e);
  const viento11=()=>{
    const ns=B?.ns;
    if(!ns||ns.id!=='barrios'){e.style.display='none';return;}
    const dir=B.wind>0?'derecha':'izquierda',fav=B.wind>0?'los tuyos':'la Balanza';
    e.innerHTML=`Viento hacia la ${dir} &middot; Favorece a ${fav}`;
    e.style.display='block';
  };
  alActo((id)=>{if(id!=='barrios')e.style.display='none';});
  const vt=battleTick;
  battleTick=function(dt){
    vt(dt);
    try{viento11();}catch(err){}
  };
  const ve=endBattle;
  endBattle=function(w,fl){e.style.display='none';return ve(w,fl);};
});
