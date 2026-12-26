/* Lanza y Sal: la mala vida. Robar, asaltar, pasar contrabando, pedir rescate y vivir con precio */
const mal8=()=>S.mal??={t:0,b:{},c:{},bo:0,re:[],ap:0,v:{},n:0},RAN8=[[0,'Gente de paso'],[10,'Ratero'],[25,'Salteador'],[45,'Bandolero'],[70,'Capitán de bandoleros'],[90,'Rey del camino']],ran8=()=>RAN8.filter(r=>mal8().t>=r[0]).at(-1)[1],pre8=()=>Math.round(Object.values(mal8().b).reduce((a,n)=>a+n,0)),ley8=()=>{const i=lugarDe(S.x,S.y),o=S.tw[TW.indexOf(i)]?.o;return o&&o!='jugador'?o:'libre'},nT8=i=>S.tw[i].o=='jugador'?'libre':S.tw[i].o,dm8=()=>({facil:.75,normal:1,real:1.15,dura:1.35})[OPT.dif]||1,bv8=(t='Seguir')=>`<div class="acts">${bt('cerrar',t,'',0,'go')}</div>`,op8=(t,f,d,c)=>bt('op',t,opi(f),d,c);
/* cada delito: temor que da, precio que pone y honra que quita */
function del8(o,t,b,h){const m=mal8();m.t=cl(m.t+t,0,100);m.n++;m.ul=S.day;S.est.del8=(S.est.del8||0)+1;if(b>0){const n=b*(1-Math.min(.4,m.ap/100));m.b[o]=Math.round((m.b[o]||0)+n);if(NAC.includes(o))S.rel[o]=Math.max(-100,S.rel[o]-Math.min(8,Math.ceil(n/14)))}if(h)honra(-h)}
const cin8=q=>{const m={};for(const z of Object.keys(S.army).filter(z=>!T[z].m).sort((x,y)=>T[y].p-T[x].p)){const c=Math.min(q,S.army[z].n-(S.army[z].h||0));if(c>0){m[z]={n:c,h:0,xp:0};q-=c}}return m};
function lid8(a,o,gana,x={}){const fp=pw(a);closeP();startBattle(Object.assign({tipo:'campo',mine:[{a:x.cin?cin8(5):S.army,f:'jugador',me:1}],foe:[{a,f:o}],heroes:x.cin?[]:heroes(),kind:kindAt(S.x,S.y),hora:S.hr,clima:climaB(),moral:moralB(),end:fin7(fp,o,gana,()=>{if(x.ley)luego(()=>preso8(o))})},x.b||{}))}
const guar8=(n,o)=>deHombres(Math.max(3,Math.round(n*dm8())),{infante:.4,guardia:.25,ballestero:.2,[NAC.includes(o)?ESP[o]:'veterano']:.15});
const esc8=(n,o)=>S.day>55?guar8(n,o):deHombres(Math.max(2,Math.round(n*Math.sqrt(dm8()))),{leva:.55-S.day*.007,infante:.3,ballestero:.12,guardia:.03+S.day*.005});/* al principio los mercaderes contratan lo que pueden */
/* ---------- la justicia ---------- */
function preso8(o){const m=mal8(),b=Math.round(m.b[o]||0);if(b<30)return;const d=Math.round(cl(b/14,4,24));show('Preso',laF(o)[0].toUpperCase()+laF(o).slice(1),`<p class="lead">${b>300?'Te leen la sentencia en voz alta: la horca, el día de mercado. El juez añade que lo siente, pero está mirando la comida.':'Una celda, una manta y un vecino que canta. Hay cosas peores, y casi todas están en la celda de al lado.'}</p><p>Tu cabeza valía ${pl(b,'dobla','doblas')}.</p><div class="ops">${op8(`Pagar ${pl(Math.round(b*1.6),'dobla','doblas')}`,()=>{S.coin-=Math.round(b*1.6);m.b[o]=0;save();closeP()},S.coin<b*1.6)}${op8(`Cumplir ${d} días`,()=>{S.day+=d;m.b[o]=0;m.bo=0;m.t=Math.max(0,m.t-8);S.coin=Math.round(S.coin*(b>300?.3:.6));hurt(S.army,b>300?.35:.15);save();show('En la calle',fecha(S.day),`<p class="lead">${b>300?'Alguien pagó para que la soga estuviera podrida. Se ha llevado casi todo lo que teníais, pero respiras.':'Te devuelven las botas. No son las tuyas.'}</p><p>Parte de la tropa se ha cansado de esperar.</p>${bv8()}`,false)})}${op8('Limar los barrotes',()=>{if(rnd()<.38+trato()){m.t=Math.min(100,m.t+6);m.b[o]=b+40;save();return show('Fugado','Antes del alba',`<p class="lead">El último barrote cae hacia fuera. En la plaza ya hay quien te hace una copla.</p>${bv8()}`,false)}S.day+=d+6;m.b[o]=0;m.bo=0;S.hp=maxHp()*.3;S.coin=Math.round(S.coin*.4);hurt(S.army,.3);save();show('Casi','Con un pie fuera',`<p class="lead">El carcelero te esperaba sentado. Son ${d+6} días, y sin manta.</p>${bv8('Salir por fin')}`,false)})}</div>`,false)}
function pillado8(o,mu,n){const m=mal8();show('¡Alto ahí!',TW[cur].n,`<p class="lead">Una mano en el hombro. Luego, cuatro más.</p><div class="ops">${op8(`Pagar la multa (${pl(mu,'dobla','doblas')})`,()=>{S.coin-=mu;honra(-2);save();closeP()},S.coin<mu)}${op8('Correr por los callejones',()=>{const ok=rnd()<.42+(S.hr>21||S.hr<6?.18:0)+(S.sk.vigor||0)*.02;del8(o,1,mu*.7,0);if(ok){save();return show('Lejos',TW[cur].n,`<p class="lead">Dos tapias, un corral y una señora muy enfadada. Los has perdido.</p>${bv8('Salir de la ciudad')}`,false)}S.hp=Math.max(12,S.hp-maxHp()*.2);m.b[o]=Math.max(m.b[o]||0,60);preso8(o)})}${op8('Echar mano a la espada, tú y cinco más',()=>{del8(o,5,mu+60,8);lid8(guar8(n,o),o,r=>show('Os abrís paso',TW[cur].n,r+`<p class="lead">La campana sigue tocando cuando ya no veis las murallas.</p>`+bv8(),false),{cin:1,ley:1,b:{hora:S.hr}})},size(cin8(5))<1)}${op8('Entregarte',()=>{m.b[o]=Math.max(m.b[o]||0,40);preso8(o)})}</div>`,false)}
{const v=enterTown;enterTown=function(i){const o=nT8(i),m=S.mal,b=m?.b[o]||0,no=S.hr>21||S.hr<6;if(!m||TW[i].k!='c'||S.tw[i].o=='jugador'||m.v[i]==S.day||!(b>=60||m.bo>150))return v(i);m.v[i]=S.day;if(rnd()>Math.min(.75,b/380+(m.bo>150?.15:0))*(no?.4:1))return v(i);cur=i;const c=Math.round(Math.max(40,b*.35));show('En la puerta',TW[i].n,`<p class="lead">Junto al portazgo hay un pregón con tu cara. El dibujo es malo, pero el guardia es bueno.</p><p>${laF(o)[0].toUpperCase()+laF(o).slice(1)} ofrece ${pl(b,'dobla','doblas')} por ti.</p><div class="ops">${op8(`Untarle la mano (${pl(c,'dobla','doblas')})`,()=>{S.coin-=c;closeP();v(i)},S.coin<c)}${op8('Taparte y pasar con las mulas',()=>{if(rnd()<.45+trato()*.8){closeP();return v(i)}pillado8(o,Math.max(60,b),9+b/40)})}${op8('Dar media vuelta',()=>{S.y+=40;S.safe=4;closeP()},0,'go')}</div>`,false)}}
/* ---------- los bajos fondos ---------- */
const GRE8=[['bolsas','Cortar bolsas en el mercado',()=>.66,()=>RI(18,55),1,14,1,30,6],['casa','Entrar en una casa rica',()=>.4,()=>RI(130,300),3,60,3,130,8],['aduana','Vaciar el almacén de la aduana',()=>.27,()=>RI(300,560),5,130,2,240,12],['cepillo','El tesoro de la iglesia',()=>.46,()=>RI(180,340),2,80,18,200,7]];
const pro9=(q,i)=>{const m=mal8(),no=S.hr>21||S.hr<6;return cl(q[2]()+(q[0]=='bolsas'?(no?-.2:0):no?.2:-.14)+trato()*.5+(S.sk.saqueo||0)*.025+(m.ga?.15:0)-(m.c[i]||0)*.13-(RH()?.05:0),.05,.92)};
function fondos8(i){cur=i;const m=mal8(),o=nT8(i),b=Math.round(m.b[o]||0),c=m.co;show('Los bajos fondos',TW[i].n,`<p class="lead">Una taberna sin letrero. Aquí nadie te pregunta el nombre, porque ya lo saben. Para casas y almacenes, mejor de noche.</p><p>Te llaman <b>${ran8()}</b>. ${b?`Aquí tu cabeza vale ${pl(b,'dobla','doblas')}.`:'Aquí no te busca nadie.'} ${(m.c[i]||0)>1?'Hay ronda doble por tu culpa.':''}</p><h3>Trabajos</h3>${GRE8.map(q=>{const p=pro9(q,i),g=q[3](),pc=Math.round(p*100),r8=pc>=65?'poco riesgo':pc>=45?'riesgo medio':pc>=30?'mucho riesgo':'casi una temeridad',gan=q[0]=='bolsas'?`unos ${pl(g,'dobla','doblas')}`:`unas ${pl(Math.round(g*.45),'dobla','doblas')} y género por valor de ${Math.round(g*.75)}`;return li(q[1],`${pc} % de que salga bien: ${r8}. Si sale, ${gan}; si te pillan, multa de ${pl(q[7],'dobla','doblas')} y ${pl(q[8],'guardia','guardias')} en la puerta`,op8('Hacerlo',()=>{m.c[i]=(m.c[i]||0)+1;S.hr+=q[0]=='bolsas'?1:2;if(rnd()<p){const n=g;if(q[0]=='bolsas')S.coin+=n;else{S.coin+=Math.round(n*.45);m.bo+=Math.round(n*.75)}del8(o,q[4],rnd()<.35?q[5]:q[5]*.25,q[6]);gainXp(n/6);save();snd('moneda');return show('Limpio',TW[i].n,`<p class="lead">${q[0]=='bolsas'?`${pl(n,'dobla','doblas')} y un pañuelo bordado.`:`${pl(Math.round(n*.45),'dobla','doblas')} en mano y género robado para vender.`}</p><div class="acts">${op8('Volver a la taberna',()=>fondos8(i),0,'go')}${bt('cerrar','Marcharse')}</div>`,false)}pillado8(o,q[7],q[8])}))}).join('')}${(m.c[i]||0)>0.5?li('La ronda anda lista',`Tus trabajos salen peor: ${Math.round((m.c[i]||0)*13)} % menos. Por ${pl(45,'dobla','doblas')} el alguacil mira para otro lado`,op8('Sobornar al alguacil (45 doblas)',()=>{if(S.coin<45)return;S.coin-=45;m.c[i]=0;log(`Unas doblas cambian de mano en ${TW[i].n}. La ronda ya no te vio`);snd('moneda');save();fondos8(i)},S.coin<45)):''}<h3>Tratos</h3>${li('El perista',m.bo?`Llevas género robado por valor de ${m.bo}. Paga seis de cada diez`:'No llevas nada robado',op8('Vender',()=>{const n=Math.round(m.bo*.6);S.coin+=n;m.bo=0;log(`El perista te paga ${pl(n,'dobla','doblas')}`);save();fondos8(i)},!m.bo))}${c?li('Contrabando',c.to==i?'Es aquí donde lo esperan':`Llévalo a ${TW[c.to].n} antes del día ${c.d}. Pagan ${pl(c.p,'dobla','doblas')}`,op8('Entregar',()=>{S.coin+=c.p;m.co=null;del8(o,3,0,1);log(`Contrabando entregado: ${pl(c.p,'dobla','doblas')}`);save();fondos8(i)},c.to!=i)):li('Contrabando','Unos fardos que no han pagado portazgo. Pides fiado y cobras en destino',op8('Aceptar',()=>{const L=cityAll8().filter(j=>j!=i),to=pick(L),d=hyp(TW[to].x-TW[i].x,TW[to].y-TW[i].y);m.co={to,d:S.day+Math.ceil(d/160)+3,p:Math.round(70+d*.16)};save();fondos8(i)}))}${li('Gente sin oficio','Tres hombres que no preguntan el sueldo, sino el reparto',op8('Contratar (45 doblas)',()=>{S.coin-=45;suma(S.army,pick(['bandido','cortabolsas','degollador']),3);save();fondos8(i)},S.coin<45||cap()-size(S.army)<3))}${b?li('Comprar el perdón',`${laF(o)[0].toUpperCase()+laF(o).slice(1)} rompe el pregón y tú rompes con la mala vida, por ahora`,op8(`${Math.round(b*1.5)} doblas`,()=>{S.coin-=Math.round(b*1.5);m.b[o]=0;m.t=Math.max(0,m.t-6);save();fondos8(i)},S.coin<b*1.5)):''}<div class="acts">${bt('volver','Volver a la plaza')}</div>`,true)}
const cityAll8=()=>TW.map((t,i)=>i).filter(i=>TW[i].k=='c');
{const v=plazaMas;plazaMas=function(i){if(S.tw[i].o=='jugador')return v(i);if(TW[i].k=='c')return v(i)+li('Los bajos fondos','Hurtos, contrabando y gente que compra sin mirar',bt('m8f','Bajar',i));const m=mal8(),ya=(m.v['a'+i]||0)>S.day;return v(i)+li('Cobrar protección',ya?`Ya han pagado. Vuelve el día ${m.v['a'+i]}`:'Que paguen por que no les pase nada. Tampoco les pasaba nada antes',bt('m8p','Exigir',i,ya))+(m.n?li('Repartir entre los pobres','Los que comen de tu mano no te han visto nunca. Tu precio subirá menos',bt('m8r','Dar 60 doblas',i,S.coin<60)):'')}}
/* ---------- el camino ---------- */
const VIA8=[{k:'arriero',n:'Un arriero y sus mulas',t:'Lleva sal, un perro viejo y más miedo que carga.',g:[2,4],o:[15,45],b:[40,110],w:4,h:3},{k:'mercader',n:'Mercaderes de paño',t:'Tres carros con toldo. La escolta va hablando de otra cosa.',g:[7,13],o:[90,190],b:[160,360],w:4,h:3},{k:'recaudador',n:'El recaudador y su arca',t:'El arca va encadenada al carro, y el recaudador, casi.',g:[13,21],o:[340,620],b:[0,0],w:2,h:0},{k:'correo',n:'Un correo con el sello real',t:'Cabalga sin mirar atrás. Lleva una valija más cara que el caballo.',g:[2,4],o:[70,140],b:[60,120],w:2,h:2},{k:'noble',n:'Un segundón de buena casa',t:'Viaja con halcón, laúd y seis hombres. Su padre pagaría por verlo entero.',g:[6,10],o:[60,130],b:[40,90],w:2,h:4,re:1},{k:'peregrinos',n:'Peregrinos',t:'Conchas, bastones y ampollas. Os ofrecen pan.',g:[0,0],o:[4,14],b:[0,0],w:2,h:14}];
function acecha8(){const m=mal8();S.hr+=RI(3,7);S.safe=0;const o=ley8(),r=rnd(),pr=m.b[o]||0;if(r<.16)return show('Nadie','El camino vacío',`<p class="lead">Horas tumbados entre las piedras. Pasa un zorro. Os mira con lástima profesional.</p>${bv8()}`,false);if(rnd()<Math.min(.22,pr/1600)){const a=guar8(Math.min(46,10+size(S.army)*.7),o);return show('Carros demasiado pesados','Una trampa',`<p class="lead">Bajo los toldos no hay paño: hay soldados de ${laF(o)}, y llevan todo el día con calor.</p><p>Son ${size(a)}: ${listArmy(a)}.</p><div class="acts">${op8('A las armas',()=>lid8(a,o,rr=>{del8(o,5,50,0);show('Les salió mal','El camino',rr+bv8(),false)},{ley:1}),0,'go')}</div>`,false)}
 const L=VIA8.flatMap(q=>Array(q.w).fill(q)),q=pick(L),n=q.g[1]?RI(...q.g)+Math.round(S.day/14):0,a=n?esc8(Math.min(n,34),o):null;asalta8(q,a,o)}
function asalta8(q,a,o){const m=mal8(),f=a?pw(a):0,me=ppow(),p=a?cl(.12+(me/f-1)*.3+m.t/220,.04,.93):1,gan=`${pl(q.o[0],'dobla','doblas')} a ${q.o[1]}${q.b[1]?` y género por valor de ${q.b[0]} a ${q.b[1]}`:''}${q.re?', y un rehén por el que pedir rescate':''}`,r8=!a?'No llevan escolta: el riesgo es que alguien mire por la ventana.':p>=.6?'Poca escolta y poca maña: se asustan con facilidad.':p>=.35?'La escolta impone, pero no son de hierro.':p>=.15?'La escolta es seria; más les vale que os crean.':'Os sacan los dientes. Solo la suerte os salvaría.',pe=!a?'':me>f*1.2?' Si se ponen tercos, podéis con ellos.':me>f*.8?' Si se ponen tercos, la cosa está reñida.':' Si se ponen tercos, os sacan la piel a tiras.';show(q.n,`En tierras de ${laF(o)}`,`<p class="lead">${q.t}</p><p>Podríais sacar ${gan}. ${r8}${pe}</p><p>${a?`Escolta: ${listArmy(a)}.`:'No llevan escolta.'}</p><div class="ops">${op8(`«¡La bolsa o la vida!» (${Math.round(p*100)} % de que se plieguen)`,()=>{if(rnd()<p)return bot9(q,o,0);show('No se asustan',q.n,`<p class="lead">El que manda la escolta escupe, se cala el casco y dice que probéis.</p><div class="acts">${op8('Probar',()=>lid8(a,o,r=>bot9(q,o,1,r),{ley:1}),0,'go')}${op8('Reírse y marcharse',()=>{m.t=Math.max(0,m.t-2);closeP()})}</div>`,false)},0,'go')}${a?op8('Caerles encima sin avisar',()=>lid8(a,o,r=>bot9(q,o,1,r),{ley:1,b:{moral:moralB()+14,moralE:-12}})):''}${a?op8('Cobrarles un peaje y dejarlos ir',()=>{const n=Math.round(q.o[1]*.25);S.coin+=n;del8(o,1,8,0);log(`Peaje en el camino: ${pl(n,'dobla','doblas')}`);save();closeP()},me<f):''}${bt('cerrar','Dejarlos pasar')}</div>`,false)}
function bot9(q,o,s,r=''){const m=mal8(),n=RI(...q.o),b=RI(...q.b);S.coin+=n;m.bo+=b;gainXp(12+n/12);const B0=(q.k=='recaudador'?130:q.re?110:q.k=='correo'?70:q.k=='mercader'?60:22)+(s?45:0),F1=(t,pb,h,tx,le)=>()=>{del8(o,t,B0*pb,q.h+h);if(le)for(const k in S.co)masL(k,le);if(s||q.k=='mercader'||q.k=='recaudador')S.est.asa8=(S.est.asa8||0)+1;save();show('Al monte otra vez',q.n,`<p class="lead">${tx}</p>${bv8()}`,false)};show('El reparto',q.n,r+`<p>${pl(n,'dobla','doblas')}${b?` y género por valor de ${b}`:''}.</p><p class="lead">Quedan los que lo han visto todo.</p><div class="ops">${op8('Dejarlos ir a pie',F1(3,1,0,'Se van sin correr, que es lo que hace la gente con dignidad. Contarán lo que han visto.'),0,'go')}${op8('Atarlos y ganar tiempo',F1(3,.55,3,'Los encontrarán mañana. Para entonces seréis un rumor.'))}${op8('Que no quede nadie para contarlo',F1(7,.1,16,'Nadie habla en el camino de vuelta. Hay cosas que no se reparten.',-9))}${q.re?op8('Llevártelo y pedir rescate',()=>{const v=RI(260,520);m.re.push({n:pick(['Don Álvaro','Don Gonzalo','Don Rodrigo','Don Beltrán'])+' '+pick(['de Lara','Osorio','de Haro','Manrique']),v,d:S.day+RI(5,10),o});F1(5,1.2,6,'No para de quejarse de la comida. Habéis mandado la carta a su padre, con un mechón de pelo y buena letra.')()},m.re.length>2):''}</div>`,false)}
/* ---------- guarida, cazadores y rescates ---------- */
const cer8=()=>S.mal?.gu&&hyp(S.mal.gu.x-S.x,S.mal.gu.y-S.y)<190,don8=q=>{const t=lugarDe(q.x,q.y),dx=q.x-t.x,dy=q.y-t.y;return`${Math.abs(dy)>Math.abs(dx)?dy<0?'al norte':'al sur':dx>0?'al este':'al oeste'} de ${t.n}`};
function diaM8(){const m=S.mal;if(!m)return;for(const o in m.b){m.b[o]=Math.max(0,m.b[o]-2);if(!m.b[o])delete m.b[o]}for(const i in m.c)if((m.c[i]-=.22)<=0)delete m.c[i];if(S.day-(m.ul||0)>10)m.t=Math.max(0,m.t-.4);if(S.day%5==0)m.ap=Math.max(0,m.ap-1);  if(m.co&&m.co.d<S.day){m.co=null;S.coin=Math.max(0,S.coin-90);log('Los del contrabando se cansan de esperar y se cobran 90 doblas')}
  if(m.t>=45&&!S.mal.bandolero){S.mal.bandolero=1;S.coin=Math.max(0,S.coin+50);aviso('Bandolero','Has alcanzado el rango de Bandolero. Cuidado en los caminos. +50 doblas.');}
 for(const r of[...m.re])if(r.d<=S.day){m.re.splice(m.re.indexOf(r),1);luego(()=>resc8(r))}
 const g=m.gu;if(g){if(S.day%2==0&&size(g.ga)<8+g.n*8&&rnd()<.4+m.t/160)suma(g.ga,pick(['bandido','bandido','hondero','degollador','cortabolsas']),1);if(!g.at&&pre8()>220&&rnd()<.035){const o=Object.keys(m.b).sort((a,b)=>m.b[b]-m.b[a])[0];g.at={d:S.day+3,o};log(`Han encontrado tu guarida. En tres días llegan los de ${laF(o)}`)}else if(g.at&&g.at.d<=S.day){const o=g.at.o;g.at=null;if(cer8())luego(()=>{const a=guar8(Math.min(60,16+pre8()/22),o);show('Vienen a por la guarida',don8(g),`<p class="lead">Suben en fila, con antorchas. Alguien les ha enseñado el camino.</p><p>Son ${size(a)}. En las peñas están los tuyos y ${pl(size(g.ga),'hombre','hombres')} de la guarida.</p><div class="acts">${op8('Defender las peñas',()=>{const G9=g.ga;g.ga=A_({});for(const k in G9)suma(S.army,k,G9[k].n);lid8(a,o,r=>{del8(o,8,40,0);show('La guarida aguanta',don8(g),r+bv8(),false)},{ley:1,b:{kind:'roca'}})},0,'go')}${op8('Dejarlo todo y huir',()=>{m.gu=null;m.t=Math.max(0,m.t-10);save();closeP()})}</div>`,false)});else{g.n--;hurt(g.ga,.6);log('Han quemado parte de la guarida mientras no estabas');if(g.n<1){m.gu=null;log('Te has quedado sin guarida')}}}}
 const P9=pre8();if(P9>=60&&rnd()<Math.min(.16,P9/3200)*(1-Math.min(.5,m.ap/100))&&S.day-(m.cz||0)>4){m.cz=S.day;const o=Object.keys(m.b).sort((a,b)=>m.b[b]-m.b[a])[0];luego(()=>caza8(o))}}
function caza8(o){const m=mal8(),b=Math.round(m.b[o]||60),a=deTropas(Math.max(9,ppow()*cl(.45+b/900,.45,1.05)*dm8()),{cortabolsas:.2,degollador:.2,ballestero:.2,sargento:.2,lacero:.2}),c=Math.round(b*1.2);show('Cazadores de cabezas','Cobran por pieza',`<p class="lead">«No es personal. Tengo cuatro hijos y ${laF(o)} paga ${pl(b,'dobla','doblas')}.»</p><p>Son ${size(a)}: ${listArmy(a)}.</p><div class="ops">${op8('Pelear',()=>lid8(a,'salteador',r=>{m.t=Math.min(100,m.t+4);show('Ellos también valían algo','El camino',r+bv8(),false)},{ley:1}),0,'go')}${op8(`Pagarles más (${pl(c,'dobla','doblas')})`,()=>{S.coin-=c;save();closeP()},S.coin<c)}${op8('Escapar entre las peñas',()=>{if(rnd()<.5){S.hr+=3;return closeP()}hurt(S.army,.12);S.hr+=3;save();show('Por poco','Entre las peñas',`<p class="lead">Habéis salido, pero no todos.</p>${bv8()}`,false)})}</div>`,false)}
function resc8(r){const m=mal8(),z=rnd();if(z<.62){S.coin+=r.v;log(`Rescate de ${r.n}: ${pl(r.v,'dobla','doblas')}`);save();return show('El rescate',r.n,`<p class="lead">Han pagado: ${pl(r.v,'dobla','doblas')}. ${r.n} se despide de todos por su nombre. Del cocinero, no.</p>${bv8()}`,false)}if(z<.84){const h=Math.round(r.v*.45);return show('El padre regatea',r.n,`<p class="lead">«Tengo otros dos hijos», dice la carta. Ofrece ${pl(h,'dobla','doblas')}.</p><div class="ops">${op8('Aceptar',()=>{S.coin+=h;save();closeP()},0,'go')}${op8('Pedir más y esperar',()=>{r.d=S.day+6;r.v=Math.round(r.v*.9);m.re.push(r);save();closeP()})}${op8('Soltarlo sin cobrar',()=>{honra(8);if(NAC.includes(r.o))S.rel[r.o]=Math.min(100,S.rel[r.o]+4);save();closeP()})}</div>`,false)}const a=guar8(Math.min(40,10+size(S.army)*.6),r.o);show('No traen dinero',r.n,`<p class="lead">El padre ha venido en persona. Con ${size(a)} hombres.</p><div class="ops">${op8('Pelear',()=>lid8(a,r.o,t=>{S.coin+=Math.round(r.v*.6);del8(r.o,6,60,3);show('Cobrado de otra manera',r.n,t+bv8(),false)},{ley:1}),0,'go')}${op8('Devolver al muchacho',()=>{m.t=Math.max(0,m.t-4);save();closeP()})}</div>`,false)}
{const v=daily;daily=function(){v();if(S)diaM8()}}
/* los del oficio te conocen */
{const v=encounter;encounter=function(p){const m=S.mal;if(!m||p.k!='bandido'||p.f!='salteador'||p.jf||p.cv||p.sal8||m.t<25)return v(p);p.sal8=1;const n=Math.min(Math.round(size(p.a)*.5),Math.max(0,cap()-size(S.army))),fz=ppow()>pw(p.a);S.safe=0;show(p.n,'Gente del oficio',`<p class="lead">El que manda te mira la cara, luego el estandarte, y baja la ballesta. «${m.t>69?'Capitán.':'Creí que eras más alto.'}»</p><p>Son ${size(p.a)}: ${listArmy(p.a)}.</p><div class="ops">${op8(`Que se vengan contigo (${n*9} doblas)`,()=>{S.coin-=n*9;let q=n;for(const k in p.a){if(T[k].jefe||T[k].uno)continue;const c=Math.min(q,p.a[k].n);if(c>0){suma(S.army,k,c);q-=c}}p.dead=1;m.t=Math.min(100,m.t+2);log(`Se unen a ti ${pl(n-q,'bandido','bandidos')}`);S.safe=4;save();closeP()},n<1||S.coin<n*9)}${op8('Exigirles tu parte',()=>{if(!fz||rnd()<.25){show('«Ven a buscarla»',p.n,`<p class="lead">Hay profesiones sin ningún compañerismo.</p><div class="acts">${op8('Ir a buscarla',()=>v(p),0,'go')}</div>`,false);return}S.coin+=Math.round(20+pw(p.a)*3);m.t=Math.min(100,m.t+1);S.safe=8;save();closeP()})}${op8('Saludar y seguir',()=>{S.safe=8;closeP()},0,'go')}${op8('Atacarlos',()=>v(p))}</div>`,false)}}
/* el gran golpe */
function gran8(){const a=guar8(58,'garza');suma(a,'hombrearmas',6);show('El convoy de la sal','Doce carros y media hueste',`<p class="lead">La sal de todo un año baja hoy al mar. Nadie la ha robado nunca, y no será porque no lo hayan pensado.</p><p>Son ${size(a)}: ${listArmy(a)}. Contigo, ${size(S.army)}.</p><div class="acts">${op8('Cortar el camino',()=>lid8(a,'garza',r=>{const m=mal8();S.coin+=3500;m.t=100;m.rey=1;S.fama+=60;del8('garza',0,500,0);S.est.rey8=1;log('Has robado el convoy de la sal. Te llaman Rey del camino');save();show('Rey del camino',fecha(S.day),r+`<p class="lead">3500 doblas. Esa noche los niños de cinco aldeas juegan a ser tú, y se pelean por no hacer de guardia.</p>${bv8()}`,false)},{ley:1}),0,'go')}${bt('cerrar','Hoy no')}</div>`,false)}
function malD(){const m=mal8(),g=m.gu,no=TW.every(t=>hyp(t.x-S.x,t.y-S.y)>120);let h=`<h3>${ran8()}</h3><p>Temor <b>${Math.round(m.t)}</b> de 100. ${pre8()?`Precio por tu cabeza: ${Object.keys(m.b).map(o=>`${laF(o)}, ${Math.round(m.b[o])}`).join('; ')}.`:'Nadie te busca.'} ${m.bo?`Llevas género robado por valor de ${m.bo}.`:''} ${m.ap>4?'Los pobres te esconden.':''}</p>`;h+=li('Acechar el camino',no?`Esperar unas horas a ver quién pasa por tierras de ${laF(ley8())}`:'Demasiado cerca de las casas. Aléjate un poco',bt('m8a','Apostarse','',!no||size(S.army)-herid(S.army)<4,'go'));
 if(!g)h+=li('Fundar una guarida',m.t<20?'Hace falta 20 de temor para que alguien te siga':'Aquí mismo. La gente sin ley irá llegando sola',bt('m8g','250 doblas','',!no||m.t<20||S.coin<250));else{h+=li('Tu guarida',`${don8(g)[0].toUpperCase()+don8(g).slice(1)}, nivel ${g.n} de 3${g.n<3?`. Falta ${Math.max(0,g.n*350-S.coin)} doblas para el siguiente nivel.`:''}. Esperan ${pl(size(g.ga),'hombre','hombres')}${size(g.ga)?': '+listArmy(g.ga):''}${g.at?`. La atacan el día ${g.at.d}: estate allí`:''}`,cer8()?bt('m8t','Llevártelos','',!size(g.ga)||cap()<=size(S.army),'go')+bt('m8m',`Ampliar (${g.n*350} doblas)`,'',g.n>2||S.coin<g.n*350)+bt('m8d','Dormir a cubierto'):'<span class="mute">Estás lejos</span>')}
 for(const r of m.re){const q=r.d-S.day,hoy=q<=1;if(hoy&&r.u8!=S.day){r.u8=S.day;aviso(`La respuesta por ${r.n} se juega hoy.`);}const d8=q<=0?'se acaba hoy':hoy?'queda 1 día para la respuesta':`quedan ${q} días para la respuesta`;h+=li(`Rehén: ${r.n}`,`Piden por él ${pl(r.v,'dobla','doblas')}. La respuesta ${d8}.`+(hoy?' <span style="color:#e2a294">¡Último día!</span>':''));}if(m.t>=80&&g&&!m.rey)h+=li('El convoy de la sal','El golpe que nadie ha dado',bt('m8c','Darlo','',!no,'go'));const pr8=pre8();if(pr8>=150)h+=li('Manchar el pregón',`Pagan ${pl(pr8,'dobla','doblas')} por tu cabeza. Por 60 doblas un copista te cambia la cara: el precio baja a la mitad`,bt('m8q','Pagar al copista','',S.coin<60));return h+'<p class="mute">Cada delito sube tu temor y el precio por tu cabeza. El precio baja solo muy despacio. En las ciudades, los bajos fondos venden perdones.</p>'}
Object.assign(X,{m8f(i){fondos8(+i)},m8a(){closeP();acecha8()},m8c(){gran8()},m8p(i){i=+i;const m=mal8(),o=nT8(i),me=ppow(),g9=pw(S.tw[i].ga)+4;if(me<g9){aviso('Son más que vosotros, y lo saben');return}const n=Math.round(RI(35,70)+m.t*.6);m.v['a'+i]=S.day+20;del8(o,2,18,5);m.ap=Math.max(0,m.ap-6);if(rnd()<.18-m.t/800){const a=deHombres(RI(12,22),{campesino:.7,leva:.3});return show('Se han hartado',TW[i].n,`<p class="lead">Salen con horcas y hoces. El cura va delante, con un candelabro.</p><div class="ops">${op8('Pelear con ellos',()=>lid8(a,o,r=>{honra(-8);show('Silencio',TW[i].n,r+bv8(),false)},{ley:1}))}${op8('Marcharse',()=>{m.t=Math.max(0,m.t-4);save();closeP()},0,'go')}</div>`,false)}S.coin+=n;log(`${TW[i].n} paga ${pl(n,'dobla','doblas')} de protección`);snd('moneda');save();pTown()},m8r(i){if(S.coin<60)return;const m=mal8();S.coin-=60;m.ap=Math.min(60,m.ap+8);honra(3);log(`Repartes en ${TW[+i].n}. Nadie te ha visto nunca por allí`);save();pTown()},m8g(){const m=mal8();if(m.gu||S.coin<250)return;S.coin-=250;m.gu={x:S.x,y:S.y,n:1,ga:A_({bandido:4})};log(`Guarida fundada ${don8(m.gu)}`);save();pDiary()},m8t(){const g=mal8().gu;let q=cap()-size(S.army);for(const k of Object.keys(g.ga)){const c=Math.min(q,g.ga[k].n);if(c>0){suma(S.army,k,c);g.ga[k].n-=c;q-=c}if(!g.ga[k].n)delete g.ga[k]}save();pDiary()},m8m(){const g=mal8().gu,c=g.n*350;if(S.coin<c||g.n>2)return;S.coin-=c;g.n++;save();aviso('Tu guarida crece: ahora es nivel '+g.n+'.');pDiary()},m8d(){S.hr+=8;S.safe=10;S.hp=Math.min(maxHp(),S.hp+maxHp()*.4);save();closeP()},m8q(){const m=mal8();if(S.coin<60)return;S.coin-=60;for(const o in m.b)m.b[o]=Math.max(0,Math.round(m.b[o]/2));log('Un copista te cambia la cara en el pregón');aviso('La cara del pregón ya no se te parece. Tu precio por tu cabeza baja a la mitad.');snd('moneda');save();pDiary()}});
HZ.push(['del8','Mala gente','Comete quince delitos',()=>(S.est.del8||0)>=15,8,1],['asa8','La bolsa o la vida','Da diez golpes en el camino',()=>(S.est.asa8||0)>=10,14,1],['rey8','Rey del camino','Roba el convoy de la sal',()=>!!S.est.rey8,30,1]);

/* La noche de los pozos: saqueadores de barrios (agente 18) */
const saq18=[];saq18.spawneado=0;
function limpiar18(){for(const r of saq18){if(!r.done){r.done=1;if(r.u&&!r.u.dead)r.u.dead=1;}}}
function sacar18(ns){
  if(saq18.spawneado||!B.wall)return;
  const gaps=B.wall.gaps||[[B.h*.3,B.h*.42],[B.h*.46,B.h*.58],[B.h*.62,B.h*.74]];
  ns.bar.slice(0,3).forEach((bar,i)=>{
    const g=gaps[i%gaps.length]||gaps[0];
    const x=cl(B.wall.x+(B.v3?330:200)+R(0,60),40,B.w-40);
    const y=cl((g[0]+g[1])/2+R(-30,30),40,B.h-40);
    const u=alta(['cortabolsas','balanza',0],1,x,y,1);
    if(!u)return;
    saq18.push({u,bar,loot:RI(60,140),grab:0,done:0});
  });
  saq18.spawneado=1;
  aviso('Saqueadores entran por las brechas con los sacos a cuestas.');
}
{
  const vt=battleTick;
  battleTick=function(dt){
    if(B?.ns&&B.ns.id==='barrios'&&!B.over){
      for(const r of saq18){
        if(r.done)continue;
        const u=r.u;
        if(u.dead){r.done=1;if(r.grab){r.bar.v=100;r.bar.perdido=0;r.bar.grido=0;S.coin=Math.round(S.coin+r.loot);aviso(`Recuperas el saco de ${r.bar.n}: ${pl(r.loot,'dobla','doblas')}. El barrio vuelve a tener brío.`);}continue;}
        if(r.grab){r.bar.grido=0;
          if(u.x<0||u.x>B.w||u.y<0||u.y>B.h){r.done=1;aviso(`El saco de ${r.bar.n} se pierde en la noche.`);}else continue;}
        if(r.grab)continue;
        const d=hyp(u.x-r.bar.x,u.y-r.bar.y);
        if(d<65){r.grab=1;u.spd=u.spd*.5;u.rout=1;u.tg=null;letra(u,'Saco','#f7c766');r.bar.perdido=1;r.bar.grido=1;r.bar.v=Math.max(0,r.bar.v-30);aviso(`Llevan el saco de ${r.bar.n}; su brío baja.`);}
        else{u.x+=(r.bar.x-u.x)/d*u.spd*dt*.55;u.y+=(r.bar.y-u.y)/d*u.spd*dt*.55;}
      }
      terminar18();
    }
    vt(dt);
  };
}
/* Al ganar la noche, el marcador reparte los sacos y avisa si se deja el mapa a medias (agente 18) */
{
  const v18=endBattle;
  endBattle=function(w,fl){
    const ns18=B?.ns;
    const r18=saq18.map(r=>({n:r.bar.n,ok:!!(r.done&&r.grab),perd:!!(r.done&&!r.grab),fin:!!r.done}));
    const res18=v18(w,fl);
    if(ns18&&r18.length){
      const rec18=r18.filter(r=>r.ok),per18=r18.filter(r=>r.perd),pen18=r18.filter(r=>!r.fin);
      const m18=document.getElementById('ns31');
      const av18=pen18.length?' <span class="av18">¡El mapa se deja a mitad: '+pen18.length+' saco'+(pen18.length>1?'s':'')+' de los tres sin recoger!</span>':'';
      if(m18&&w){
        m18.innerHTML+=' · sacos: '+rec18.length+' recuperado'+(rec18.length==1?'':'s')+(rec18.length?' ('+rec18.map(r=>r.n).join(', ')+')':'')+' · '+per18.length+' perdido'+(per18.length==1?'':'s')+(per18.length?' ('+per18.map(r=>r.n).join(', ')+')':'')+av18;
        m18.title='Recuperados: '+(rec18.map(r=>r.n).join(', ')||'ninguno')+'. Perdidos: '+(per18.map(r=>r.n).join(', ')||'ninguno')+'.';
      } else if(m18&&pen18.length) m18.innerHTML+=av18;
      if(w&&pen18.length) aviso('El mapa se deja a mitad: '+pen18.length+' de los tres sacos sin recoger.');
    }
    return res18;
  };
}
{
  const s18=document.createElement('style');
  s18.textContent='#ns31.am31,#ns31.ca31{white-space:normal;overflow:visible;line-height:1.5}#ns31 .av18{color:#ffb58a;font-weight:700}';
  document.head.append(s18);
}
add18=0;
function terminar18(){
  if(add18||!B?.ns||!['barrios','capitan','amanece'].includes(B.ns.id))return;
  if(!saq18.some(r=>!r.done))return;
  add18=1;
  const quedan=saq18.filter(r=>!r.done);
  const perdidos=saq18.filter(r=>r.done&&!r.grab).length;
  const hechos=saq18.filter(r=>r.done&&r.grab);
  cartel('La noche se lleva lo suyo',`Sacamos ${hechos.length} sacos y perdimos ${perdidos}; quedan ${quedan.length} barrios por debajo.`);
  const bajos=saq18.filter(r=>r.done&&!r.grab).map(r=>r.bar.n);
  if(bajos.length)aviso('Sacan las doblas de '+bajos.join(', ')+' y se van con ellas.');
  if(perdidos)aviso(`Han se llevado ${perdidos} saco${perdidos>1?'s':''}; el resto está donde lo dejaste.`);
}
addEventListener('load',()=>alActo((id,ns)=>{
  if(id==='barrios'){sacar18(ns);add18=0;}
  else if(B?.ns&&B.ns.id!=='barrios'){limpiar18();}
}));
/* Ganzúas y capa del cerrajero (agente 18) */
{
  const v=preso8;
  preso8=function(o){if(S.mal&&S.mal.ga){S.mal.ga=0;log('Te quitan las ganzúas en la celda');}return v(o)};
}
{
  const v=plazaMas;
  plazaMas=function(i){
    const h=v(i);
    if(TW[i].k!='c'||S.tw[i].o=='jugador')return h;
    const m=mal8(),tiene=!!m.ga,p=pre8();
    let x=li('El cerrajero',tiene?'Ya llevas ganzúas y capa: los trabajos salen mejor':'Ganzúas y una capa buena: sube un 15 % el éxito en los bajos fondos. Si te meten en la celda, se queda allí',bt('m8x',tiene?'Compradas':'120 doblas',i,tiene||S.coin<120));
    if(p>0){const o=Object.keys(m.b).sort((a,b)=>m.b[b]-m.b[a])[0];x+=li('El pregonero lee tu condena',`Eres ${ran8()}. ${laF(o)} ofrece ${pl(Math.round(m.b[o]||0),'dobla','doblas')} por tu cabeza; ${pl(p,'dobla','doblas')} en total.`,'')}
    return h+x;
  };
}
Object.assign(X,{m8x(i){const m=mal8();if(m.ga||S.coin<120)return;S.coin-=120;m.ga=1;log('Compras ganzúas y una capa que no hace preguntas');snd('moneda');save();pTown()}});
/* El golpe de la campana: trabajo gordo de los bajos fondos (agente 18) */
const camp18=['campana','El golpe de la campana',()=>.24,()=>RI(420,780),9,190,4,320,14];
{
  const v=fondos8;
  fondos8=function(i){
    if(S.mal&&S.mal.t>=25&&!GRE8.some(q=>q[0]=='campana'))GRE8.push(camp18);
    return v(i);
  };
}
/* La copla que te cantan (agente 18) */
function copla18(){
  const t=mal8().t;
  if(t>=90)return '«Del monte al mar la sal es tuya, y los niños juegan a ser tú.»';
  if(t>=70)return '«Manda más por el monte que el rey en su palacio, y no paga diezmo ni a Dios.»';
  if(t>=45)return '«Ni el obispo ni el alcalde pasan de noche por donde el bandolero tiene el nido.»';
  if(t>=25)return '«Por el camino real, quien pasa paga peaje; quien no lo paga, da la capa al salteador.»';
  return '«Del mercado a la plaza, de la plaza al rincón: el ratero de dedos largos se lleva lo que ve.»';
}
{
  const v=malD;
  malD=function(){
    const m=mal8(),h=v();
    if(m.t<50)return h;
    return h+li('La copla que te cantan',`${copla18()} <span class="mute">Con la copla en boca de todos, cada delito te da 1 punto más de temor.</span>`);
  };
}
{
  const v=del8;
  del8=function(o,t,b,h){return v(o,t+(S.mal&&S.mal.t>=50?1:0),b,h);};
}
