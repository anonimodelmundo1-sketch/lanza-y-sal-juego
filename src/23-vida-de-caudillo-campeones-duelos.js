/* Lanza y Sal: vida de caudillo. Campeones, duelos, carteles, hordas, torneos, cortejo, campamento y reino propio */
const pasaH=h=>{S.hr+=h;while(S.hr>=24){S.hr-=24;S.day++;daily()}},diasM=v=>Math.max(1,(v=='trabuquete'?3:1)-(con('zaida')?1:0)-((S.sk.ingenio||0)>=4?1:0));
const recK=i=>({jarl:['leva','bondi'],kanato:['leva','estepario']}[TW[i].f]||['leva','infante'])[TW[i].k=='c'?1:0];
const RANGO=[[0,'Nadie todavía'],[15,'Nombre que suena en las tabernas'],[40,'Capitán de fortuna'],[80,'Azote de los caminos'],[140,'Señor de la guerra'],[220,'Leyenda de la Cuenca'],[340,'El nombre que hace callar a los reyes']];
const rango=()=>S.rei?`${S.mujer?'Señora':'Señor'} de ${S.rei.n}`:RANGO.filter(r=>S.fama>=r[0]).at(-1)[1];

/* ---------- en batalla: campeones, parte de bajas y rachas ---------- */
const APO=['Gonzalo Media Cara','Iñigo Sinmiedo','Rolf Cuatro Hachas','Burcu el Alto','Sancho Quebranta','Arnau el Frío','Toro Bermejo','Munio Dientes','Skarde el Viudo','Tarik Sombra','Bernal Puño','Lucio Tizón'];
function campeon(u,t){const tp=B.tp;if(!u.side||t.hero||t.jefe||t.p<3||tp=='arena'||tp=='instruccion'||rnd()>.014+DIF[OPT.dif].tac*.016)return;u.camp=1;u.hp=u.max=u.max*1.6;u.dmg*=1.18;u.per=Math.min(1.3,u.per+.25);u.n=pick(APO)}
const nomU=u=>u.pl?'Tú':u.n||T[u.k]?.n||'';
function parteK(t,c=''){if(touch||B.sim)return;const L=$('kf'),p=document.createElement('p');p.textContent=t;p.className=c;L.append(p);while(L.children.length>6)L.firstChild.remove();setTimeout(()=>p.remove(),5200)}
function cartel08(t,f){const e=document.createElement('div');e.style.cssText='position:fixed;left:50%;top:20%;transform:translate(-50%,-50%) scale(.92);z-index:9999;pointer-events:none;text-align:center;padding:10px 22px;background:linear-gradient(180deg,#3b1c12ee,#1a0d08ee);border:2px solid #e6b450;border-radius:6px;box-shadow:0 0 26px #000c;opacity:0;transition:opacity .35s,transform .35s;max-width:88vw';e.innerHTML=`<b style="display:block;font-family:Georgia,serif;font-size:clamp(20px,4.4vw,34px);color:#ffe2a0;letter-spacing:1px">${t}</b><i style="display:block;font-size:clamp(11px,2vw,15px);color:#f4e3c4;margin-top:4px">${f}</i>`;document.body.append(e);requestAnimationFrame(()=>{e.style.opacity='1';e.style.transform='translate(-50%,-50%) scale(1)'});setTimeout(()=>{e.style.opacity='0';setTimeout(()=>e.remove(),400)},2600)}
{const v=die;die=function(e,from){if(e.dead)return;v(e,from);if(!e.dead||!B)return;const q=from.pl?P:from.by||(from.k&&from.hp!=null?from:null);if(B.sim)return;parteK(q?`${nomU(q)} derriba a ${nomU(e)}`:`Cae ${nomU(e)}`,from.pl?'y':e.side?'':'m');
 if(from.pl&&e.side){const n=B.kills;if(n&&n%5==0){letra(P,`¡Racha de ${n}!`,'#ffe2a0');B.mor[0]=Math.min(110,B.mor[0]+4);snd('clamor',.35)}if(e.camp){letra(P,'¡Cae su campeón!','#ffe2a0');B.mor[1]-=8;if(!B.o.quick)S.fama++}
  if(B.o.foso){if(n<14&&n%3==0){letra(P,n==12?'¡El público enloquece!':`¡Ruge el público! ${n} tumbados`,'#ffe2a0');parteK(`El público ruge: ${n} tumbados`,'y');snd('clamor',.5)}else if(n>=14&&!B.glo08){B.glo08=1;cartel08('¡Gloria en el foso!','Catorce tumbados: el público se pone en pie y grita tu nombre.');letra(P,'¡GLORIA!','#ffe2a0');snd('clamor',.8)}}}}}
{const v=ui_batalla;ui_batalla=function(on){v(on);$('kf').replaceChildren()}}

/* ---------- retos: duelo antes de la batalla y justa amistosa ---------- */
const ESTDUE={duelo:['Espada y escudo, de esgrima paciente','No corras: aguanta su amago y respóndele cuando abra la guarda.'],furia:['Furia ciega: pega más cuanto más sangra','No le aguantes de frente: esquiva su primera embestida y castígalo cuando resopla.'],quiebra:['Maza y yunque: rompe escudos y rodillas','No levantes el escudo: cámbiale de lado y golpea antes de que cargue el brazo.'],barre:['Montante que siega en arco','Es lento al cargar: entra por el costado antes de que complete el tajo.'],acecha:['Alfanje de ratero: busca la espalda','No le des la espalda; plántale cara y ciérrale la distancia.'],mando:['Espada de capitán: los suyos no huyen mientras vive','Ve primero a por él: si cae, su hueste se encoge.'],baila:['Danza y escudo: escurridiza como anguila','No persigas sus quiebros: pisa firme y espera a que se canse de bailar.'],mangual:['Mangual de cadena: pega de lejos y a destiempo','Llégate tarde y por dentro, que la cadena no perdona a quien se confía.'],fanatico:['Fanático: no sabe huir ni retroceder','Hazle gastar los primeros golpes y luego cierra por un costado.'],terco:['Terco: aguanta como una tapia','No le canses a golpes: amaga, cámbiale de lado y busca el hueco de la pierna.']},
 estDuelo=k=>{const t=T[k]||{},c=ESTDUE[t.con],w=t.k?.w,n={espada:'espada',alfanje:'alfanje',lanza:'lanza',hacha:'hacha',maza:'maza',montante:'montante'}[w]||'arma';return c||[`${n[0].toUpperCase()+n.slice(1)} de campesino, sin oficio conocido`,'No conoce tus quiebros: amaga por un lado y entra por el otro.']};
function tDuelo(k){const q='d_'+k;if(!T[q])T[q]=Object.assign({},T[k],{m:undefined,rng:undefined,pr:undefined,am:0,spd:Math.min(T[k].spd,118),reach:T[k].rng?56:Math.min(T[k].reach,96),k:Object.assign({},T[k].k,{co:undefined,b:undefined,w:T[k].rng?'espada':T[k].k.w})});return q}
function reta(p,fin){const k=p.jf?'j_'+p.jf:tSenor(p.n,p.f);closeP();startBattle({tipo:'arena',mine:[{a:{},f:'jugador'}],foe:[{a:{[tDuelo(k)]:{n:1,h:0,xp:0}},f:p.f}],kind:'arena',hora:cl(S.hr,7,19),clima:'claro',end:fin})}
const jefeMuerto=(k,p)=>{if(k.startsWith('nm'))return nemCae(k,p);(S.jm=S.jm||{})[k]=S.day;const o=JEFES[k];S.bag.push(o.u);S.fama+=12;for(const q of S.q)if(q.k=='busca'&&q.jf==k)done(q);S.q=S.q.filter(q=>!q.ok);log(`${T['j_'+k].n} ya no cobrará más. Te quedas con ${g(o.u).n}`)};
/* ---------- carteles de «Se busca» ---------- */
const jfLibres=()=>Object.keys(JEFES).filter(k=>!S.jm?.[k]&&!S.pt.some(p=>p.jf==k));
function deHombres(n,a){const q={};for(const k in a)q[k]=Math.max(1,n*a[k]);return A_(q)}
function deTropas(m,a){const q={};for(const k in a)q[k]=Math.max(1,m*a[k]/T[k].p);return A_(q)}
function plazaMas(i){const c=TW[i].k=='c';let h='';if(c){const L=jfLibres();if(L.length){const k=L[(i+Math.floor(S.day/4))%L.length],q=JEFES[k],r=450+T['j_'+k].p*22;h+=li(`Se busca: ${T['j_'+k].n}`,`${q.l[0].toUpperCase()+q.l.slice(1)}. Paga ${pl(r,'dobla','doblas')}, y lo que lleve encima es tuyo`,bt('busca','Arrancar el cartel',k+','+r,S.q.length>=5,'go'),'u|j_'+k+'|salteador')}}
 else if(S.tw[i].o!='jugador'&&!(S.vel?.[i]>S.day)&&(i*7+S.day)%5<2)h+=li('Los vecinos piden ayuda','Una banda de salteadores ha prometido volver esta noche. Si aguantas, te dan lo que tienen y cuatro mozos se alistan',bt('vela','Pasar la noche en vela con ellos','',size(S.army)-herid(S.army)<3,'go'));return h}
/* ---------- riña del foso y torneo ---------- */
T.t_campeon=Object.assign({},T.j_gemela,{n:'Campeón de la plaza',hp:210,dmg:34,con:'duelo',k:{t:'laminas',h:3,w:'espada',s:'adarga',piel:1,capa:'#c9a24a'},es:180});
const TORN=[[{infante:2},{infante:3}],[{infante:2},{infante:2,espadachin:1}],[{guardia:1,espadachin:1},{guardia:2,espadachin:1}],[{hombrearmas:1,espadachin:1},{hombrearmas:1,mandoblero:1,doncella:1}],[{veterano:1},{veterano:1,t_campeon:1}]],TPR=[60,110,190,320,700];
let apu=0;
function pTorneo(){const rivalT=m=>Object.entries(m).map(([k,n])=>n>1?`${n} × ${T[k].n}`:T[k].n).join(', '),cuad=TORN.map((r,i)=>li(`Ronda ${i+1}: ${rivalT(r[1])}`,`Paga ${pl(TPR[i],'dobla','doblas')}${i==4?' y la pieza de la armería del señor':''}`)).join(''),total=TPR.reduce((a,b)=>a+b,0);show('Torneo de '+TW[cur].n,'Cinco rondas, sin muertos',`<p>Entras con dos compañeros por sorteo. Este es el cuadro y lo que paga cada ronda:</p>${cuad}<p class="mute">Si vences las cinco rondas cobras ${pl(total,'dobla','doblas')} en premios, además de la pieza del señor. La apuesta va aparte.</p><h3>Apostar por ti</h3><div class="tabs">${[0,50,150,400].map(n=>bt('apu',n?`${pl(n,'dobla','doblas')}`:'Nada',n,S.coin<50+n,apu==n?'on':'')).join('')}</div><p class="mute">Si ganas las cinco rondas, la apuesta se paga cuatro a uno.</p><div class="acts">${bt('torE','Entrar en la arena (50 doblas)','',S.coin<50+apu,'go')}${bt('volver','Volver a la plaza')}</div>`)}
ronda=function(n,gan){const c=cur,[m,f]=TORN[n-1];closeP();startBattle({tipo:'arena',mine:[{a:A_(m),f:'jugador'}],foe:[{a:A_(f),f:pick(NAC)}],kind:'arena',hora:cl(S.hr,8,18),clima:'claro',end(w,b){cur=c;const pr0=TPR[n-1],me=b?.u?.find(u=>u.pl),rasg=w&&me&&!me.dead&&me.hp>me.max/2,pr=rasg?pr0*2:pr0;if(w){S.coin+=pr;S.fama+=n*2;gainXp(16*n+b.kills*6);snd('clamor');    if(rasg){const t='¡Sin un rasguño!',f='El señor dobla la paga';typeof cartel=='function'?cartel(t,f):cartel08(t,f)}
    if(w&&me&&!me.dead&&me.hp<=me.max/4){const t='¡Por los pelos!',f='La grada te tira 10 doblas';typeof cartel=='function'?cartel(t,f):cartel08(t,f);S.coin+=10}}
 if(w&&n<5){save();return show(`Ronda ${n} superada`,'Torneo de '+TW[c].n,`<p>Cobras ${pl(pr,'dobla','doblas')}${rasg?' y la plaza te despide a gritos: no te han rozado':''}. ${['El público empieza a preguntar tu nombre.','Un niño te imita con un palo.','Ya nadie pregunta tu nombre: lo gritan.','Queda uno, y hace años que no pierde.'][n-1]}</p><div class="acts">${bt('op',`Pelear la ronda ${n+1}`,opi(()=>ronda(n+1,gan+pr)),0,'go')}${bt('volver','Retirarse con lo ganado')}</div>`,false)}
 let ex='';if(w){const k=botin(60,2).split(':')[0]+':3';S.bag.push(k);if(apu){S.coin+=apu*4;ex+=`<p>La apuesta te deja ${apu*4} doblas.</p>`}ex+=`<p>El señor de la plaza te entrega <b>${g(k).n.toLowerCase()}</b>${rasg?` y, de su propia bolsa, dobla la paga: ${pl(pr,'dobla','doblas')}`:''}.</p>`}const o=S.tw[c].o,D=w&&PRET[o]&&!S.esp?PRET[o].map(q=>bt('op',`Dedicar la victoria a ${q}`,opi(()=>{amor(q).a=Math.min(100,amor(q).a+15);log(`${q} recoge la palma que le lanzas`);pTown()}))).join(''):'';apu=0;save();
 show(w?'Campeón del torneo':'Fuera del torneo','Torneo de '+TW[c].n,`<p>${w?`Cobras ${pl(pr,'dobla','doblas')}${rasg?' sin un rasguño, y el señor dobla la paga':''} y te llevas la palma. En total has ganado ${gan+pr}.`:`Muerdes el polvo en la ronda ${n}. ${gan?`Te quedas con ${pl(gan,'dobla','doblas')}.`:'Al menos nadie sale malherido.'}`}</p>${ex}<div class="acts">${D}${bt('volver','Volver a la ciudad','',0,D?'':'go')}</div>`,false)}})};
function rina(){const c=cur;if(S.rinD==S.day)return show('La riña del foso',TW[c].n,`<p>El foso está lleno de serrín nuevo. Por hoy ya has dado bastante espectáculo: vuelve mañana.</p><div class="acts">${bt('volver','Volver a la plaza','',0,'go')}</div>`);
 show('La riña del foso',TW[c].n,`<p>Tú contra catorce. Salen de tres en tres y nadie viene a ayudarte. Doce doblas por cada uno que tumbes, y trescientas más si no queda ninguno.</p><div class="acts">${bt('op','Bajar al foso',opi(()=>{S.rinD=S.day;closeP();startBattle({foso:1,tipo:'arena',cupo:3,mine:[{a:{},f:'jugador'}],foe:[{a:A_({bandido:5,campesino:2,infante:3,pirata:2,mangualero:1,berserker:1}),f:'salteador'}],kind:'arena',hora:cl(S.hr,8,18),clima:'claro',end(w,b){cur=c;const n=b.kills||0,m=n*12+(w?300:0);S.coin+=m;S.fama+=w?6:n>5?2:0;gainXp(n*9);if(w)snd('clamor');save();show(w?'El foso es tuyo':'Te sacan del foso',TW[c].n,`<div class="res"><div><b>${n}</b>${n==1?'tumbado':'tumbados'}</div><div><b>${m}</b>doblas</div></div><p>${w?'Catorce. Alguien tendrá que limpiar esto.':n>5?'El público te aplaude mientras te arrastran por los pies.':'Un cubo de agua y a la calle.'}</p><div class="acts">${bt('volver','Volver a la plaza','',0,'go')}</div>`,false)}})}),0,'go')}${bt('volver','Mejor no')}</div>`)}

/* ---------- palacio: cortejo y boda ---------- */
const PRET={garza:['Irene Vadal','Rodrigo Tare'],ocre:['Clara Roque','Andrés Cantal'],espino:['Violante Moncal','Hernán Udría'],jarl:['Ingrid Manorroja','Erik Halla'],kanato:['Sarnai Ceniza','Temuge Sur']};
const amor=n=>(S.amor=S.amor||{})[n]||(S.amor[n]={a:0,d:0,g:0}),gusto=n=>[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%3;
const CHARLA=[['¿Es verdad que duermes en el suelo, con tus soldados?',['Alguien tiene que roncar en el centro','Donde duermen ellos caigo yo','El suelo guarda el calor del día, como una mano']],['Mi familia dice que los mercenarios no tienen casa.',['Tenemos muchas. Todas ajenas','La mía la defiendo cada mañana','Mi casa es lo que se ve desde la silla al amanecer']],['¿A qué le tienes miedo?',['A las cuentas de Casilda','A llegar tarde a quien me espera','Al silencio que queda cuando cesan los tambores']],['Cuéntame la última batalla. Sin adornos.',['Gané. Mi caballo opina otra cosa','Fui el primero en entrar y el último en salir','Había garzas en la orilla. No se movieron en toda la mañana']]];
function corte(o){if(S.esp)return S.esp.f==o?li(`${S.esp.n}, tu familia`,'Lleva tus cuentas en palacio: 30 doblas al día y mejor oído que nadie',''):'';if(!PRET[o])return'';return'<h3>En los jardines</h3>'+PRET[o].map((n,j)=>{const q=amor(n),r=rti(persona(n,o).r()),a=Math.round(q.a);return li(n,a>=70?'Te busca con la mirada cuando entras':a>=40?'Se ríe antes de que termines la frase':a>=15?'Recuerda tu nombre':'Te saluda con educación, que es una forma de distancia',bt('corteja','Conversar',o+','+j,q.d>S.day)+bt('agasaja','Regalar 2 de paño',o+','+j,S.g.pano<2||q.g>S.day)+(a>=70?bt('pide','Pedir matrimonio',o+','+j,S.rel[o]<20||S.fama<80,'go'):''),'r|'+r)}).join('')+'<p class="mute">Para una boda hacen falta su cariño, relación 20 con la casa y 80 de fama. Ganar un torneo y dedicarlo ayuda mucho.</p>'}
function corteja(o,j){const n=PRET[o][j],q=amor(n),C=pick(CHARLA),gu=gusto(n);q.d=S.day+2;habla(persona(n,o),[C[0]],C[1].map((t,i)=>[t,()=>{const d=i==gu?14:(i+1)%3==gu?5:-3;q.a=cl(q.a+d,0,100);save();habla(persona(n,o),[d>10?pick(['Eso no me lo esperaba. Quédate un rato más.','Sigue. Los demás solo hablan de impuestos.']):d>0?'Una respuesta correcta. He oído muchas.':'Ya. Creo que me llaman dentro.'],[['Despedirse',()=>pTown()]])}]))}
function boda(o,j){const n=PRET[o][j],e=MUJ.test(n);habla(persona(n,o),['Mi padre dirá que no tienes tierras. Mi madre dirá que tienes demasiadas cicatrices.','Yo digo que sí.'],[['Celebrar la boda',()=>{S.esp={n,f:o,d:S.day};S.rel[o]=Math.min(100,S.rel[o]+30);S.coin+=1200;S.fama+=20;S.animo=8;pasaH(12);save();snd('sube');show('Boda en '+TW[cur].n,`Día ${S.day}`,`<p class="lead">Tres señores enemigos comparten mesa y nadie saca un cuchillo hasta los postres. ${n} baila con toda la compañía, uno por uno, y se queda con el último baile.</p><p>Dote de 1200 doblas. Relación con ${laF(o)} +30, fama +20. ${e?'Tu esposa':'Tu esposo'} llevará tus cuentas: 30 doblas más al día.</p><div class="acts">${bt('volver','Brindar una vez más','',0,'go')}</div>`,false,null,'t|'+cur)}]])}

/* ---------- mejoras de aldea ---------- */
const EDA={molino:['Molino',350,'+18 doblas al día y grano para la compañía'],escuela:['Escuela',420,'Más reclutas, y mejores: a veces salen infantes'],empalizada:['Empalizada',380,'Las hordas y los saqueadores pasan de largo']};
const aldeaMas=i=>Object.entries({noria:ED.noria,...EDA}).map(([k,e])=>li(e[0],e[2],S.tw[i].ed[k]?'<b>Construido</b>':bt('edificar',`${pl(e[1],'dobla','doblas')}`,k,S.coin<e[1]))).join('');

/* ---------- campamento ---------- */
function pCampa(){const c=S.cam?.d==S.day?S.cam:S.cam={d:S.day},he=herid(S.army),cu=he*4;show('Campamento','Lonas, humo y botas al sol',li('Instruir a la tropa',`Cuatro horas de palos y gritos. Cada soldado gana ${10+(S.sk.instruccion||0)*4} de experiencia`,bt('camI',c.i?'Hecho por hoy':'Instruir','',c.i||!size(S.army),'go'))
 +li('Salir a cazar','Tres horas. Con suerte, cena; con Jacinto o buen rastreo, mucha más suerte',bt('camC',c.c?'Hecho por hoy':'Cazar','',c.c))
 +li('Cena de compañía','2 de vino. Sube el ánimo para la próxima batalla',bt('camV',c.v?'Todavía hay resaca':'Celebrar','',c.v||S.g.vino<2))
 +li('Atender a los heridos',he?`${pl(he,'herido','heridos')}. Seis horas y ${pl(cu,'dobla','doblas')} en hilo y vendas: se recupera la mitad`:'Nadie herido',bt('camH','Curar','',!he||S.coin<cu))+`<div class="acts">${bt('comp','Volver a la compañía')}${bt('cerrar','Levantar el campamento')}</div>`,true,pCampa)}

/* ---------- reino propio ---------- */
const ponRei=()=>{F.jugador.n=S?.rei?S.rei.n:'Tu compañía';LAF.jugador=S?.rei?/^reino\b/i.test(S.rei.n)?'el reino'+S.rei.n.slice(5):S.rei.n:'tu compañía'},maxV=()=>1+cities('jugador').length*2+(S.dt?.corona?2:0);
{const v=goMap;goMap=function(){ponRei();v()}}
const LEY={comercio:['Fuero de mercaderes','Un tercio más de rentas'],leva:['Leva general','Tus plazas dan más reclutas y tus señores llenan antes sus filas'],honor:['Ley de armas','+6 de moral en cada batalla']};
function reinoH(){return S.rei?`<div class="acts">${bt('reino','Gobernar '+S.rei.n,'',0,'go')}</div>`:cities('jugador').length?`<div class="acts">${bt('fundar','Fundar un reino','',S.fama<60||!!S.vas||!!S.merc,'go')}</div><p class="mute">Hacen falta 60 de fama y no servir a nadie.</p>`:''}
function pReino(){const V=S.vasa||(S.vasa=[]),cu=V.length*18;show(S.rei.n,`Desde el día ${S.rei.d}. ${pl(cities('jugador').length,'ciudad','ciudades')}, ${pl(plazas('jugador').length-cities('jugador').length,'aldea','aldeas')}`,
 `<h3>Tus señores (${V.length} de ${maxV()})</h3><p>Reclutan solos, patrullan tus plazas y acuden a tus sitios. Cuestan 18 doblas al día cada uno${cu?`, ${cu} en total`:''}.</p>`+V.map((q,j)=>{const p=S.pt.find(p=>p.f=='jugador'&&p.n==q.n);return li(q.n,p?`${size(p.a)} soldados, cerca de ${lugarDe(p.x,p.y).n}`:S.cau.some(c=>c.n==q.n)?'Prisionero del enemigo':'Rehaciendo su hueste',(p?bt('irG','Alcanzarlo',`${Math.round(p.x)},${Math.round(p.y)}`)+bt('vSig','Que venga conmigo',p.id):'')+bt('vFue','Relevar',j))}).join('')
 +(V.length<maxV()&&plazas('jugador').length?Object.keys(S.co).map(k=>li(CO[k].n,'Deja la compañía y sus ventajas a cambio de su propia hueste',bt('vCo','Nombrar señor',k))).join('')+S.nob.map((q,j)=>li(q.n,`Prisionero de ${laF(q.f)}. Puede jurarte lealtad, o reírse`,bt('vNo','Ofrecerle tierras',j))).join(''):'')
 +`<h3>Ley del reino</h3><div class="tabs">${Object.entries(LEY).map(([k,l])=>bt('ley',l[0],k,0,S.rei.ley==k?'on':'')).join('')}</div><p class="mute">${LEY[S.rei.ley][1]}.</p><h3>Guerra y paz</h3>`
 +NAC.filter(f=>plazas(f).length).map(f=>{const h=hostile(f);return li(F[f].n,`${h?'<span class="bad">En guerra contigo</span>':'En paz'}. Relación ${Math.round(S.rel[f])}, ${fuerzaF(f)} soldados`,h?bt('rPaz',`Firmar la paz (${pazC(f)*3} doblas)`,f,S.coin<pazC(f)*3):bt('rGue','Declarar la guerra',f)+bt('rPac','Embajada (200 doblas)',f,S.coin<200))}).join('')
 +`<h3>Campaña</h3>${S.pla.jugador?`<p>Tus señores ${S.pla.jugador.k=='reunir'?'se reúnen para ir contra':'marchan contra'} <b>${TW[S.pla.jugador.i].n}</b>.</p>`:TW.map((t,i)=>i).filter(i=>TW[i].k=='c'&&hostile(S.tw[i].o)&&!S.tw[i].sit).map(i=>li(TW[i].n,`${F[S.tw[i].o].n}, ${size(S.tw[i].ga)} defensores`,bt('propon','Marchar contra ella','jugador,'+i,!senores('jugador').some(p=>size(p.a)>12)))).join('')||'<p>No estás en guerra con nadie que tenga murallas.</p>'}<div class="acts">${bt('rAuto','Que mis señores decidan la guerra: '+(S.rei.auto?'sí':'no'))}${bt('guerra','Ver todos los frentes')}</div>`,true,pReino)}
function alzaV(q){const c=plazas('jugador');if(!c.length)return;const t=TW[pick(cities('jugador').length?cities('jugador'):c)],d=Math.min(1.3,S.day/60);P0({k:'lord',f:'jugador',li:-1,n:q.n,x:t.x+R(-20,20),y:t.y+60,a:A_({infante:9+d*7,arquero:6+d*5,guardia:3+d*6,jinete:3+d*5,piquero:1+d*5,hombrearmas:d*4,coraza:d*4,veterano:d*2})})}
function pVasallo(p){const q=S.vasa?.find(v=>v.n==p.n);habla(q?.co?{n:p.n,r:()=>rCo(q.co)}:persona(p.n,'jugador'),[pick(['Las plazas siguen en pie y los hombres comen. Pide lo que quieras.','He visto polvo al este. Puede ser ganado. Suele no serlo.']),`Llevo ${size(p.a)}: ${listArmy(p.a)}.`],[['Cabalga conmigo tres días',()=>{p.sig=S.day+3;p.t=-1;log(`${p.n} cabalga contigo`);closeP()}],['Vuelve a guardar las plazas',()=>{p.sig=0;p.t=-1;closeP()}],['Seguir camino',closeP]])}
{const v=encounter;encounter=function(p){if(p.f=='jugador')return pVasallo(p);if(p.cv)return habla({n:p.n,r:()=>({s:51,F:FF(p.f),h:0})},['Vamos detrás de ti. No corras tanto, que las mulas no saben de plazos.'],[['Seguir',closeP]]);v(p)}}

/* ---------- hordas: algo grande entra en la Cuenca cada cierto tiempo ---------- */
const HORDAS=[{b:'corona',u:'u_corona',n:'El Rey Sin Corona',t:'Alguien ha reunido a todas las bandas bajo un trapo dorado. Se llama a sí mismo rey, y ya cobra impuestos.',a:{bandido:.24,hondero:.12,degollador:.1,cuatrero:.12,quebrantahuesos:.12,pirata:.12,veterano:.08}},
 {b:'hielo',u:'u_quilla',n:'La Flota del Hielo',t:'Cuarenta quillas negras han aparecido varadas en la sal. Los propios Jarls cierran las puertas: esta gente no obedece a nadie.',a:{bondi:.26,berserker:.2,huscarle:.16,hachero:.16,escaldo:.05,doncella:.08}},
 {b:'profeta',u:'u_ceniza',n:'La Procesión de Ceniza',t:'Una procesión baja de las mesetas. Rezan, queman lo que tocan y no saben huir.',a:{penitente:.3,monje:.22,campesino:.14,tinajero:.08,segador:.12,curandero:.06}},
 {b:'albacea',u:'u_testamento',n:'Los Acreedores',t:'La Balanza ha vendido sus deudas a alguien peor. Vienen a cobrarlas casa por casa.',a:{sayon:.28,virote:.18,verdugo:.14,cuchillo:.14,boticario:.08,quebrantahuesos:.08}}];
function horda(){const n=(S.hn||0)%HORDAS.length,q=HORDAS[n],m=Math.min(230,(62+S.day*1.15)*DIF[OPT.dif].tam),L=LAIR.filter(l=>hyp(l[0]-S.x,l[1]-S.y)>620),[x,y]=pick(L.length?L:LAIR);S.hn=(S.hn||0)+1;S.cris={i:n,h:S.day+22,q:0};
 for(let j=0;j<3;j++){const a=deHombres(m*(j?.45:1),q.a);if(!j)a['j_'+q.b]={n:1,h:0,xp:0};P0({k:'bandido',f:'salteador',cr:j?2:1,n:j?`${q.n}, avanzada`:q.n,x:x+(j==1?90:j?-90:0),y:y+(j?60:0),hx:x,hy:y,a})}
 S.avi={n:q.n,s:`Día ${S.day}, cerca de ${lugarDe(x,y).n}`,t:q.t,u:'j_'+q.b};log(`${q.n} entra en la Cuenca`)}
{const v=party;party=function(p,dt,h){if(!p.cr||p.bt||p.dead)return v(p,dt,h);const d=hyp(p.x-S.x,p.y-S.y);if(S.safe<=0&&d<200&&pw(p.a)>ppow()*.6)return step(p,S.x,S.y,88,dt);
 if(p.qm>0){p.qm-=h;if(p.qm<=0&&p.ob!=null){const s=S.tw[p.ob];s.quem=S.day+RI(8,12);s.rec=0;s.q=null;S.cris&&S.cris.q++;cronica(`${p.n} deja ${TW[p.ob].n} en brasas`,TW[p.ob].x,TW[p.ob].y,[s.o]);suma(p.a,Object.keys(p.a).find(k=>!T[k].hero)||'bandido',3);p.ob=null}return}
 if(p.ob==null||S.tw[p.ob].quem>S.day){const L=TW.map((t,i)=>i).filter(i=>TW[i].k=='v'&&!(S.tw[i].quem>S.day)&&!S.tw[i].ed.empalizada);if(!L.length)return;p.ob=L.sort((a,b)=>hyp(TW[a].x-p.x,TW[a].y-p.y)-hyp(TW[b].x-p.x,TW[b].y-p.y))[p.cr==1?0:Math.min(L.length-1,1)]}
 const t=TW[p.ob];if(step(p,t.x+20,t.y+36,62,dt)){p.qm=11;cronica(`${p.n} cae sobre ${t.n}`,t.x,t.y,[S.tw[p.ob].o])}}}
{const v=mapTick;mapTick=function(dt){if(S.avi){const q=S.avi;S.avi=null;snd('cuerno');return show(q.n,q.s,`<div class="dlg"><canvas width="300" height="380" data-ic="u|${q.u}|salteador"></canvas><div><p class="lead">${q.t}</p><p>Son tres huestes que van quemando aldeas. Los reinos les saldrán al paso, pero solo se acabará cuando caiga ${T[q.u].n}. Lo que lleve encima será de quien lo derribe.</p></div></div><div class="acts">${bt('cerrar','Que vengan','',0,'go')}</div>`,false)}v(dt)}}
/* los premios de jefes y hordas se cobran al vencer */
{const v=historiaVictoria;historiaVictoria=function(p){if(p.jf&&!S.jm?.[p.jf])jefeMuerto(p.jf,p);if(p.cr==1&&S.cris){const q=HORDAS[S.cris.i];S.bag.push(q.u);S.fama+=30;S.coin+=900;for(const f of[...NAC,'libre'])S.rel[f]=Math.min(100,(S.rel[f]||0)+8);finHorda();log(`Cae ${T['j_'+q.b].n}. Las cinco banderas te deben una. Te quedas con ${g(q.u).n} y 900 doblas`)}return v(p)}}
function finHorda(){S.cris=null;S.hd=S.day+RI(16,24);for(const p of S.pt)if(p.cr){p.cr=0;p.qm=0;p.tx=null;hurt(p.a,.4)}}

/* ---------- encargos nuevos ---------- */
{const v=mkQuest;mkQuest=function(i){const z=rnd();if(z<.14){const c=RI(3,5);return{k:'presos',c,to:i,n:`Trae ${c} prisioneros a ${TW[i].n}`,r:90+c*32,pl:14}}if(z<.28){const c=RI(3,5),t=recK(TW[i].k=='c'?i:0);return{k:'gente',g:t,c,to:i,n:`Entrega ${c} ${tropas(t,c)} a la guarnición de ${TW[i].n}`,r:c*78+40,pl:12}}
 if(z<.44){const L=TW.map((t,j)=>j).filter(j=>j!=i&&TW[j].k=='c'&&!hostile(S.tw[j].o)&&hyp(TW[j].x-TW[i].x,TW[j].y-TW[i].y)>420);if(L.length){const j=pick(L),d=hyp(TW[i].x-TW[j].x,TW[i].y-TW[j].y);return{k:'convoy',to:j,de:i,n:`Escolta una caravana hasta ${TW[j].n}`,r:Math.round(130+d*.2),pl:Math.ceil(d/300)+5}}}return v(i)}}
{const v=enterTown;enterTown=function(i){cur=i;for(const q of S.q){if(q.to!=i)continue;if(q.k=='presos'&&Object.values(S.pri).reduce((a,b)=>a+b,0)>=q.c){let n=q.c;for(const k in S.pri){const m=Math.min(n,S.pri[k]);S.pri[k]-=m;n-=m;if(!S.pri[k])delete S.pri[k]}done(q)}
 if(q.k=='gente'&&(S.army[q.g]?.n||0)-(S.army[q.g]?.h||0)>=q.c){for(let j=0;j<q.c;j++)quita(S.army,q.g);if(TW[i].k=='c')suma(S.tw[i].ga,q.g,q.c);done(q)}
 if(q.k=='convoy'){const p=deId(q.pid);if(p&&hyp(p.x-S.x,p.y-S.y)<280){done(q);p.cv=0;p.sig=0;p.t=-1}}}S.q=S.q.filter(q=>!q.ok);v(i)}}
{const v=guerraTick;guerraTick=function(h){v(h);for(const q of S.q)if(q.k=='convoy'){const p=deId(q.pid);if(!p){q.d=S.day-1;continue}const T0=TW[q.to],D=hyp(TW[q.de].x-T0.x,TW[q.de].y-T0.y);if(!q.emb&&hyp(p.x-T0.x,p.y-T0.y)<D*.55){q.emb=1;const a=rnd()*TAU,x=cl(S.x+Math.cos(a)*230,40,MW-40),y=cl(S.y+Math.sin(a)*230,40,MH-40);P0({k:'bandido',f:'salteador',cz:1,n:'Asaltantes de caravanas',x,y,hx:x,hy:y,a:deTropas(ppow()*R(.55,.8)*DIF[OPT.dif].tam,{bandido:.4,hondero:.2,cuatrero:.2,pirata:.2})});log('Jinetes en la loma. Vienen a por la caravana')}}}}
{const v=derrota;derrota=function(b){for(const q of S.q)if(q.k=='convoy'){const p=deId(q.pid);if(p)p.dead=1}S.pt=S.pt.filter(p=>!p.dead);S.q=S.q.filter(q=>q.k!='convoy');v(b)}}
{const v=objetivo;objetivo=function(){const L=v()||[];for(const q of S.q)if(q.k=='busca'){const p=deId(q.pid);if(p)L.push({x:p.x,y:p.y})}return L}}
function vela(){const i=cur,o=S.tw[i].o,f=deTropas(cl(ppow()*R(.8,1.05),9,140)*DIF[OPT.dif].tam,{bandido:.34,hondero:.16,pirata:.16,degollador:.12,quebrantahuesos:.12,segador:.1}),fp=pw(f);(S.vel=S.vel||{})[i]=S.day+9;closeP();startBattle({tipo:'campo',mine:[{a:S.army,f:'jugador',me:1},{a:A_({campesino:7,leva:3,hondero:2}),f:o}],foe:[{a:f,f:'salteador'}],heroes:heroes(),kind:kindAt(TW[i].x,TW[i].y),hora:22,clima:climaB(),moral:moralB()+5,end(w,b,fl){cur=i;if(w){const r=victoria(fp,'salteador',b);if(S.rel[o]!=null)S.rel[o]=Math.min(100,S.rel[o]+8);S.fama+=5;S.tw[i].rec=Math.min(12,S.tw[i].rec+4);suma(S.army,'leva',4);S.hr=6;S.day++;daily();save();show('Amanece en '+TW[i].n,'La aldea sigue en pie',r+`<p>Os sacan pan, queso y una cabra que nadie sabe a quién devolver. <b>Cuatro mozos se alistan contigo:</b> +4 levas.</p><div class="acts">${bt('volver','Desayunar en la aldea','',0,'go')}</div>`,false)}else{S.tw[i].quem=S.day+9;S.tw[i].rec=0;if(fl){aplicaBajas(b);hurt(S.army,.15);S.safe=8;save();show('Retirada',TW[i].n,`<p>Desde la loma se ve arder el molino. Nadie habla en toda la noche.</p><div class="acts">${bt('cerrar','Seguir','',0,'go')}</div>`,false)}else derrota(b)}}})}
/* a veces, entre los carros del vencido hay gente atada */
{const v=victoria;victoria=function(fp,foe,b,ex={}){let r=v(fp,foe,b,ex);if(fp>14&&rnd()<.34){const n=Math.min(cap()-size(S.army),RI(1,2+Math.min(4,fp/40|0))),k=pick(['infante','arquero','bondi','estepario','piquero','guardia','jinete']);if(n>0){suma(S.army,k,n);r+=`<p>Entre los carros había gente atada. Se ${n==1?'queda':'quedan'} contigo: <b>${n} ${tropas(k,n)}</b>.</p>`}}return r}}

/* ---------- cada amanecer ---------- */
{const v=daily;daily=function(){v();let e=0;const J=plazas('jugador');for(const i of J){const d=S.tw[i].ed;if(TW[i].k!='c'){if(d.molino){e+=18;S.g.grano=Math.min(S.g.grano+1,Math.max(S.g.grano,60))}if(d.noria)e+=0;if(d.escuela){S.tw[i].rec=Math.min(12,S.tw[i].rec+1)}if(S.rei?.ley=='leva')S.tw[i].rec=Math.min(12,S.tw[i].rec+1)}}
 if(S.rei?.ley=='comercio')e+=J.reduce((a,i)=>a+(TW[i].k=='c'?25:11),0);if(S.esp)e+=30;if(e){S.cue.push(['Casa y fueros',e]);S.coin+=e}
 const ki=S.sk.instruccion||0;if(ki)for(const k in S.army)S.army[k].xp+=ki*4*S.army[k].n;
 if(S.rei){const V=S.vasa||(S.vasa=[]),c=V.length*18;if(c){S.cue.push(['Tus señores',-c]);S.coin=Math.max(0,S.coin-c)}for(const p of S.pt)if(p.f=='jugador'&&p.k=='lord'&&!p.bt&&size(p.a)<34+Math.min(90,S.day*.8))for(let i=S.rei.ley=='leva'?4:2;i--;)suma(p.a,pick(['infante','arquero','guardia','piquero','jinete','hombrearmas']),1);
  for(const i of cities('jugador'))if(!S.tw[i].sit&&size(S.tw[i].ga)<52+Math.min(40,S.day*.35))suma(S.tw[i].ga,pick(['infante','arquero','guardia','piquero']),2);
  if(J.length)for(const q of V)if(!S.pt.some(p=>p.f=='jugador'&&p.n==q.n)&&!S.cau.some(x=>x.n==q.n)&&rnd()<(S.rei.ley=='leva'?.4:.22)){alzaV(q);log(`${q.n} vuelve a levantar hueste`)}
  if(S.pla.jugador||S.rei.auto||J.some(i=>S.tw[i].sit)){const a=S.pla.jugador;estrategia('jugador');if(!S.rei.auto&&S.pla.jugador!=a&&S.pla.jugador?.k!='socorro')dejaPlan('jugador')}}
 for(const q of S.q)if(q.k=='busca'&&!deId(q.pid))q.d=S.day-1;for(const p of S.pt)if(p.cv&&!S.q.some(q=>q.pid==p.id)){p.cv=0;p.sig=0;p.t=-1}
 if(S.cris){if(!S.pt.some(p=>p.cr==1)){log(`Otros han acabado con ${T['j_'+HORDAS[S.cris.i].b].n}. La horda se deshace`);finHorda()}else if(S.day>S.cris.h){log(`${HORDAS[S.cris.i].n} se marcha con lo robado: ${pl(S.cris.q,'aldea quemada','aldeas quemadas')}`);S.pt=S.pt.filter(p=>!p.cr||p.bt);finHorda()}}
 else if(S.day>=(S.hd??(S.hd=Math.max(18,S.day+4)))&&S.hist.c!=6)horda()}}

/* ---------- acciones ---------- */
Object.assign(X,{campa:pCampa,torneo:pTorneo,apu(n){apu=+n;pTorneo()},torE(){S.coin-=50+apu;ronda(1,0)},rina,vela,reino:pReino,
 ascT(v){const[k,n,c]=v.split(',');for(let i=0;i<+c;i++){const u=S.army[k];if(!u||u.xp<T[k].xp||S.coin<T[n].cu)break;u.xp-=T[k].xp;S.coin-=T[n].cu;const he=u.h>=u.n;quita(S.army,k);const w=suma(S.army,n);if(he)w.h++}snd('sube');pComp()},
 edificar(k){const e=ED[k]||EDA[k];if(S.coin<e[1])return;S.coin-=e[1];S.tw[cur].ed[k]=1;snd('madera');log(`${e[0]} en ${TW[cur].n}`);pTown()},
 busca(v){const[k,r]=v.split(','),L=LAIR.filter(l=>{const d=hyp(l[0]-S.x,l[1]-S.y);return d>260&&d<1300}),[x,y]=pick(L.length?L:LAIR),a=deTropas(cl(9+S.day*.42+S.lvl*1.6,10,70)*DIF[OPT.dif].tam,JEFES[k].a);a['j_'+k]={n:1,h:0,xp:0};const p=P0({k:'bandido',f:'salteador',jf:k,n:T['j_'+k].n,x,y,hx:x,hy:y,a});S.q.push({k:'busca',jf:k,pid:p.id,f:S.tw[cur].o,n:`Se busca: ${p.n}`,r:+r,pl:25,d:S.day+25});log(`${p.n} anda cerca de ${lugarDe(x,y).n}. El rombo dorado marca su rastro`);save();pTown()},
  duelo(){const{p}=enc,k=p.jf?'j_'+p.jf:tSenor(p.n,p.f),[e,t]=estDuelo(k);show(`Ficha de ${p.n}`,'Duelo delante de las filas',`<div class="dlg"><canvas width="220" height="260" data-ic="u|${k}|salteador"></canvas><div><p class="lead">${p.n} te espera en el ruedo${p.a?` con ${size(p.a)} hombres a la espalda`:''}.</p><p><b>Su estilo:</b> ${e}.</p><p><b>Consejo:</b> ${t}</p><p class="mute">Míralo bien antes de desenvainar. Si lo derribas, los suyos pelearán encogidos. Si caes, te arrastran a tus filas.</p></div></div><div class="acts">${bt('dueloS','Desenvainar','',0,'go')}${bt('volver','Pensarlo mejor')}</div>`)},
 dueloS(){const{p}=enc;p.du=S.day+1;reta(p,w=>{if(w){S.fama+=6;gainXp(60);if(p.jf){const k=p.jf;delete p.a['j_'+k];jefeMuerto(k,p);p.jf=0;p.n='Banda sin jefe';hurt(p.a,.35)}else{p.sd=S.day+3;log(`Derribas a ${p.n} delante de los suyos`)}p.dm=16;if(!size(p.a))p.a=A_({bandido:1})}else{S.hp=Math.max(14,S.hp*.35);S.fama=Math.max(0,S.fama-3);p.dm=-10;log('Te devuelven a tus filas en unas parihuelas')}save();encounter(p)})},
  justa(){const{p}=enc,k=tSenor(p.n,p.f),[e,t]=estDuelo(k);show(`Ficha de ${p.n}`,'Justa amistosa',`<div class="dlg"><canvas width="220" height="260" data-ic="u|${k}|infante"></canvas><div><p class="lead">${p.n} de ${F[p.f].n} acepta tu reto en el campo.</p><p><b>Su estilo:</b> ${e}.</p><p><b>Consejo:</b> ${t}</p><p class="mute">Es una justa de honor: nadie muere, pero el público mira.</p></div></div><div class="acts">${bt('justaS08','Salir al campo','',0,'go')}${bt('volver','Pensarlo mejor')}</div>`)},
  justaS08(){const{p}=enc;p.du=S.day+3;reta(p,w=>{if(w){S.fama+=3;S.rel[p.f]=Math.min(100,S.rel[p.f]+4);gainXp(35);log(`${p.n} te da la mano. Le tiembla un poco`)}else{S.rel[p.f]=Math.min(100,S.rel[p.f]+1);log(`${p.n} te ayuda a levantarte`)}pasaH(1);save();encounter(p)})},
 corteja(v){const[o,j]=v.split(',');corteja(o,+j)},agasaja(v){const[o,j]=v.split(','),q=amor(PRET[o][j]);if(S.g.pano<2)return;S.g.pano-=2;q.g=S.day+3;q.a=Math.min(100,q.a+7);snd('moneda');pTown()},pide(v){const[o,j]=v.split(',');boda(o,+j)},
 camI(){S.cam.i=1;const x=10+(S.sk.instruccion||0)*4;for(const k in S.army)S.army[k].xp+=x*S.army[k].n;const c=S.cam;pasaH(4);if(c.d!=S.day)c.d=S.day;S.cam=c;snd('madera');log('La tropa suda y mejora');pCampa()},
 camC(){const c=S.cam;c.c=1;const n=RI(1,4)+(con('jacinto')?3:0)+Math.floor((S.sk.rastreo||0)*.8);pasaH(3);S.g.datiles+=0;S.g.grano+=n;S.cam=Object.assign(c,{d:S.day});log(`Vuelven con carne para ${pl(n,'saco','sacos')} de provisiones`);pCampa()},
 camV(){S.g.vino-=2;S.cam.v=1;S.animo=Math.min(9,Math.max(0,S.animo||0)+6);snd('clamor',.5);log('Se canta hasta tarde. El ánimo sube');pCampa()},
 camH(){const he=herid(S.army);S.coin-=he*4;for(const k in S.army)S.army[k].h=Math.floor((S.army[k].h||0)/2);pasaH(6);pCampa()},
 fundar(){show('Fundar un reino','Una bandera nueva en la Cuenca',`<label for="rName">Nombre del reino<input id="rName" maxlength="28" value="Reino de ${esc(S.name)}" autocomplete="off"></label><p>Los demás tendrán que aprender a escribirlo. Podrás nombrar señores, dictar leyes y declarar la guerra. Veintiocho voluntarios reforzarán cada ciudad tuya.</p><div class="acts">${bt('fundaS','Alzar la bandera','',0,'go')}${bt('guerra','Todavía no')}</div>`)},
 fundaS(){const n=($('rName')?.value||'').replace(/[<>&"'`]/g,'').trim()||'Reino de la Sal';S.rei={n:n[0].toUpperCase()+n.slice(1),d:S.day,ley:'comercio'};S.vasa=S.vasa||[];S.fama+=15;for(const i of cities('jugador')){suma(S.tw[i].ga,'guardia',10);suma(S.tw[i].ga,'arquero',10);suma(S.tw[i].ga,'piquero',8)}ponRei();snd('sube');log(`Nace un reino: ${S.rei.n}`);save();pReino()},
 ley(k){S.rei.ley=k;pReino()},rAuto(){S.rei.auto=S.rei.auto?0:1;pReino()},rGue(f){S.rel[f]=Math.min(-60,S.rel[f]-40);snd('cuerno');log(`Declaras la guerra a ${laF(f)}`);save();pReino()},rPaz(f){const c=pazC(f)*3;if(S.coin<c)return;S.coin-=c;S.rel[f]=0;for(let i=0;i<TW.length;i++){const s=S.tw[i];if(s.sit&&(s.sit.f==f&&s.o=='jugador'||s.sit.f=='jugador'&&s.o==f))levanta(i)}if(S.pla.jugador&&S.tw[S.pla.jugador.i].o==f)dejaPlan('jugador');log(`Paz con ${laF(f)}`);save();pReino()},rPac(f){if(S.coin<200)return;S.coin-=200;S.rel[f]=Math.min(100,S.rel[f]+8+(S.sk.labia||0));pReino()},
 vCo(k){const q={n:CO[k].n,co:k};delete S.co[k];S.vasa.push(q);alzaV(q);log(`${q.n} jura delante de todos y se lleva media cocina`);save();pReino()},
 vNo(j){const q=S.nob[+j];if(rnd()<.3+(S.sk.labia||0)*.07+S.fama/500){S.nob.splice(+j,1);S.vasa.push({n:q.n,f:q.f});alzaV(q);log(`${q.n} cambia de bandera y te jura lealtad`)}else{S.rel[q.f]=Math.max(-100,S.rel[q.f]-3);log(`${q.n} escupe al suelo. Inténtalo otro día`);q.no=S.day;S.nob.splice(+j,1);S.cau.push({n:q.n,f:q.f,por:'jugador',d:S.day+3})}save();pReino()},
 vFue(j){const q=S.vasa.splice(+j,1)[0];S.pt=S.pt.filter(p=>!(p.f=='jugador'&&p.n==q.n&&!p.bt));if(q.co)S.co[q.co]={d:S.day,ko:0,ev:1};log(`${q.n} entrega su hueste${q.co?' y vuelve a la compañía':''}`);save();pReino()},
 vSig(id){const p=deId(+id);if(p){p.sig=S.day+3;p.t=-1;log(`${p.n} viene a tu encuentro`)}pReino()}});
{const v=X.aceptar;X.aceptar=function(){const q=S.tw[cur].q;if(q?.k=='convoy'){const o=S.tw[cur].o,p=P0({k:'caravana',cv:1,f:o,n:'Caravana a tu cargo',x:S.x+30,y:S.y+10,sig:S.day+q.pl+1,a:A_({infante:3,arquero:2})});q.pid=p.id}v()}}
{const v=X.guardar;X.guardar=function(){v();ponRei()}}
/* sucesos propios de los compañeros nuevos */
Object.assign(CEV,{
 yusra:[['Hoy es la noche en que mi gente cuenta sus caballos en voz alta. Yo me quedé en uno.','¿Cuentas algo tú, antes de dormir?'],[['Cuento a los que faltan',()=>{S.animo=6;S.sk.tiro++;return'Asiente. Al alba te corrige la postura del codo sin decir por qué. Tiro +1.'}],['Doblas',()=>{S.sk.monta++;return'Se ríe por primera vez en semanas y te enseña a montar sin estribos. Monta +1.'}]]],
 haldor:[['Sobre lo del puente. No lo defendí yo solo. Éramos dos.','El otro no sale en la canción.'],[['¿Cómo se llamaba?',()=>{S.fama+=4;S.sk.vigor++;return'«Arne.» Esa noche la compañía canta la canción con dos nombres. Vigor +1, fama +4.'}],['Las canciones mienten',()=>{S.sk.fuerza++;return'«Todas», dice, y parte un tronco de un golpe. Fuerza +1.'}]]],
 zaida:[['He dibujado un trabuquete que se monta en la mitad de tiempo. También se cae en la mitad de tiempo.','Con 150 doblas de hierro dejaría de caerse.'],[['Pagar el hierro (150 doblas)',()=>{S.coin-=150;S.sk.ingenio=(S.sk.ingenio||0)+2;return'Lo prueba contra una letrina. Un éxito, según para quién. Ingeniería +2.'},()=>S.coin<150],['Enséñame el dibujo',()=>{S.sk.ingenio=(S.sk.ingenio||0)+1;return'Te lo explica tres veces. A la tercera finges entender. Ingeniería +1.'}]]],
 martin:[['Los muchachos me piden que bendiga las lanzas. Yo ya no sé si eso vale.','¿Lo hago igual?'],[['Hazlo. Les vale a ellos',()=>{S.animo=8;S.sk.mando++;return'Bendice lanzas, ollas y a un perro que pasaba. Mando +1.'}],['No mientas por mí',()=>{S.sk.labia=(S.sk.labia||0)+1;return'Les dice la verdad, y le quieren más por eso. Persuasión +1.'}]]]});
{const v=hiere;hiere=function(e,d,z,dt,from){v(e,d,z,dt,from);if(from.k&&T[from.k]?.ven&&dt=='c'||from.pl&&!from.bow&&S&&g(S.eq.arma)?.ven)envenena(e,.9,from)}}
Object.assign(REYR,{jarl:REYR.jarl||REYR.ocre,kanato:REYR.kanato||REYR.garza});
/* «de el» y «a el» se contraen */
const contrae=t=>typeof t=='string'?t.replace(/\b([dD]e|[aA]) el (reino|Reino)\b/g,(m,a,c)=>(a[0]=='d'?'del ':a[0]=='D'?'Del ':a=='a'?'al ':'Al ')+c):t;
{const v=log;log=function(t){v(contrae(t))}}{const v=show;show=function(t,s,h,...z){v(t,contrae(s),contrae(h),...z)}}

const MOV08=[
 {t:'¡La Balanza cae!',col:'#ffb37a',w:1.05,r:155,d:30,aoe:0,dash:0,cd:5.2},
 {t:'¡Quita de en medio!',col:'#ff9d86',w:.9,r:120,d:26,aoe:0,dash:1,cd:6},
 {t:'¡Que nadie se acerque!',col:'#f7c766',w:1.15,r:205,d:20,aoe:1,dash:0,cd:6.8}
];
let disc08=null,aro08=null;
const GRITO08=['¡Nadie entra!','A solas con él','¡Él es el nuestro!','Nadie se meta!','¡La plaza mira!'];
function creaAviso08(){
 if(typeof THREE=='undefined'||!B?.v3?.g)return;
 if(!disc08){
  const m=col=>new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false});
  disc08=new THREE.Mesh(new THREE.CircleGeometry(1,40),m(0xffb37a));
  aro08=new THREE.Mesh(new THREE.RingGeometry(.9,1,52),m(0xffb37a));
  disc08.rotation.x=aro08.rotation.x=-PI/2;
  disc08.renderOrder=aro08.renderOrder=9;
 }
 if(disc08.parent!==B.v3.g){B.v3.g.add(disc08);B.v3.g.add(aro08)}
 disc08.visible=aro08.visible=false;
}
function pintaAviso08(c,m,k){
 if(!disc08||!B?.v3?.g)return;
 const kk=cl(k,0,1);
 const o=centroAro08(c,m);
 const cx=o.x,cy=o.y;
 const r=Math.max(30,m.r)/38*(1.28-.28*kk);
 const y=pY(cx,cy,3);
 disc08.position.set(pX(cx),y,pZ(cy));aro08.position.copy(disc08.position);
 disc08.scale.set(r,r,1);aro08.scale.set(r,r,1);
 const col=m.aoe?0xf7c766:m.dash?0xff9d86:0xffb37a;
 disc08.material.color.setHex(col);aro08.material.color.setHex(col);
 disc08.material.opacity=.06+.24*kk;aro08.material.opacity=.35+.55*kk;
 disc08.visible=aro08.visible=true;
}
function apagaAviso08(){if(disc08)disc08.visible=false;if(aro08)aro08.visible=false}
let barra08=null,barra08hp=0;
function pintaBarra08(c,s){
 if(!c)return;
 if(!barra08){
  barra08=document.createElement('div');
  barra08.style.cssText='position:fixed;left:8px;top:8px;z-index:9998;pointer-events:none;width:min(36vw,170px);font-family:Georgia,serif;transition:transform .08s';
  barra08.innerHTML='<div id="barra08n" style="font-size:11px;color:#ffe2a0;text-shadow:0 1px 2px #000;letter-spacing:.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">El Cabeza de la Balanza</div><div style="height:9px;background:#1a0d08cc;border:1px solid #e6b450;border-radius:4px;overflow:hidden"><i id="barra08f" style="display:block;height:100%;width:100%;background:#ffb37a;transition:width .15s"></i></div>';
  document.body.append(barra08);
  barra08hp=c.hp;
 }
 const f=barra08.querySelector('#barra08f'),n=barra08.querySelector('#barra08n');
 f.style.width=Math.max(0,Math.min(100,c.hp/c.max*100))+'%';
 f.style.background=s.f2?'#ff6a5a':'#ffb37a';
 n.textContent='El Cabeza de la Balanza'+(s.f2?' — ¡torbellino!':'');
 if(c.hp<barra08hp-0.5){barra08.style.transform='translate(3px,1px)';setTimeout(()=>{if(barra08)barra08.style.transform='translate(0,0)'},90)}
 barra08hp=c.hp;
}
function quitaBarra08(){if(barra08){barra08.remove();barra08=null}}
function centroAro08(c,m){return {x:m.aoe||!m.dash?c.x:(P&&!P.dead?P.x:c.x),y:m.aoe||!m.dash?c.y:(P&&!P.dead?P.y:c.y)}}
function empiezaCap08(ns){
 creaAviso08();
 const c=ns.cap;
 if(!c||ns.cap08)return;
 const p0=P&&!P.dead?P:null,d=p0?hyp(p0.x-c.x,p0.y-c.y):0;
 const cx=p0&&d>24&&d<430?(p0.x+c.x)/2:c.x,cy=p0&&d>24&&d<430?(p0.y+c.y)/2:c.y;
 const r=Math.max(120,Math.min(220,d/2+70));
 const L=B.u.filter(u=>u.side==1&&!u.dead&&!u.rout&&u!==c);
 L.forEach((u,i)=>{
  const a=i/L.length*PI*2+.4;
  u.x=cl(cx+Math.cos(a)*r,18,B.w-18);
  u.y=cl(cy+Math.sin(a)*r,18,B.h-18);
  u.vx=0;u.vy=0;
  u.a=Math.atan2(cy-u.y,cx-u.x);
  u.stun=999;u.st='idle';u.tg=null;
  u.dmg08=u.dmg;u.dmg=0;u.corro08=1;
   setTimeout(()=>{if(!u.dead&&typeof B!=='undefined'&&B)letra(u,pick(GRITO08),'#f7c766')},i*350);
  });
    ns.cap08={cd:1.8,move:-1,cast:0,f2:0,hecho:0};
    c.x=cl(cx,24,B.w-24);c.y=cl(cy,24,B.h-24);c.vx=0;c.vy=0;c.tg=null;c.st='idle';
    letra(c,'¡A solas!','#ffb37a');
    cartel('El Cabeza te reta','Los suyos abren un corro. Tú y él, a solas.');
}
function eligeMov08(c,s){
 if(!P||P.dead)return -1;
 const d=hyp(P.x-c.x,P.y-c.y);
 const L=(s.f2?[2,1,0]:[0,1]).filter(i=>{const m=MOV08[i];return m.dash?d<440:d<=m.r+90});
 return L.length?pick(L):-1;
}
function golpea08(c,m){
 if(!B||c.dead)return;
 if(m.dash&&P&&!P.dead){
  const dx=P.x-c.x,dy=P.y-c.y,D=hyp(dx,dy)||1,st=Math.min(Math.max(0,D-42),230);
  if(st>0){c.x=cl(c.x+dx/D*st,24,B.w-24);c.y=cl(c.y+dy/D*st,24,B.h-24)}
  c.a=Math.atan2(P.y-c.y,P.x-c.x);
 }
 snd('tajo',.75);
 if(m.aoe){
  for(const u of B.u){
   if(u.dead||u.rout||u.side)continue;
   if(hyp(u.x-c.x,u.y-c.y)<=m.r)dmgTo(u,m.d,c,{dt:'c',qb:1});
  }
 }else{
  let tg=null,bd=m.r;
  for(const u of B.u){
   if(u.dead||u.rout||u.side)continue;
   const d=hyp(u.x-c.x,u.y-c.y);
   if(d<=bd){bd=d;tg=u}
  }
  if(tg)dmgTo(tg,m.d,c,{dt:'c',qb:1});
 }
 B.shake=Math.max(B.shake||0,m.aoe?7:5);
}
function letreroRojo08(t,f){const e=document.createElement('div');e.style.cssText='position:fixed;left:50%;top:22%;transform:translate(-50%,-50%) scale(.9);z-index:9999;pointer-events:none;text-align:center;padding:10px 24px;background:linear-gradient(180deg,#6a1410ee,#2a0705ee);border:2px solid #ff5a3c;border-radius:6px;box-shadow:0 0 28px #ff3b1a88;opacity:0;transition:opacity .3s,transform .3s;max-width:88vw';e.innerHTML=`<b style="display:block;font-family:Georgia,serif;font-size:clamp(20px,4.4vw,34px);color:#ffd6cc;letter-spacing:1px">${t}</b><i style="display:block;font-size:clamp(11px,2vw,15px);color:#ffb3a6;margin-top:4px">${f}</i>`;document.body.append(e);requestAnimationFrame(()=>{e.style.opacity='1';e.style.transform='translate(-50%,-50%) scale(1)'});setTimeout(()=>{e.style.opacity='0';setTimeout(()=>e.remove(),350)},2400)}
function vaciaBarra08(c,s){
 pintaBarra08(c,s);
 if(!barra08)return;
 const f=barra08.querySelector('#barra08f'),n=barra08.querySelector('#barra08n');
 if(f){f.style.width='0%';f.style.background='#ff3b1a'}
 if(n){n.textContent='El Cabeza ha caído';n.style.color='#ff7a66'}
 barra08.style.transition='opacity .5s';
 setTimeout(()=>{if(barra08){barra08.style.opacity='0';setTimeout(quitaBarra08,500)}},1300);
}
function tickCap08(dt){
 const ns=B?.ns;
 if(!ns||ns.id!='capitan'){apagaAviso08();quitaBarra08();return}
 const s=ns.cap08,c=ns.cap;
 if(!s||!c){quitaBarra08();return}
 if(s.hecho)return;
  if(!c.dead&&c.hp>0){
   pintaBarra08(c,s);
   if(!s.f2&&c.hp<=c.max*.5){
    s.f2=1;c.dmg*=1.28;c.spd*=1.14;c.reach+=12;c.arm+=2;c.cd=Math.min(c.cd,.2);
    letra(c,'¡Cambio de baile!','#ffcf7a');
    aviso('El Cabeza suelta el hacha: ahora gira y barre como un torbellino');
    cartel('¡Cambio de baile!','Suelta el hacha y barre en torbellino: no te quedes en su aro.');
    s.ritmo=1.1;s.ritN=0;
    s.move=-1;s.cd=.7;apagaAviso08();
   }
   if(s.ritmo>0){
    s.ritmo-=dt;
    if(s.ritmo<=0&&s.ritN<3){
     s.ritN++;s.ritmo=.38;B.shake=Math.max(B.shake||0,3);
     let n=0;
     for(const u of B.u){
      if(u.dead||u.side!=1||u===c||!u.corro08)continue;
      u.howl=Math.max(u.howl||0,.35);
      if(n<4){letra(u,'¡Thum!','#f7c766');if(typeof polvo3==='function')polvo3(u.x,u.y,2,.5,2)}
      n++;
     }
     if(s.ritN>=3)s.ritmo=0;
    }
   }
  if(P&&!P.dead){c.tg=P;c.re=Math.max(c.re,.35)}
  if(s.move<0){
   s.cd-=dt;
   if(s.cd<=0){
    const i=eligeMov08(c,s);
    if(i>=0){s.move=i;s.cast=MOV08[i].w;letra(c,MOV08[i].t,MOV08[i].col);const m=MOV08[i],o=centroAro08(c,m);B.fx.push({x:o.x+R(-10,10),y0:o.y,z0:18,y:o.y-72,vx:0,vy:-26,t:1.2,s:m.t,c:m.col=='#ffb37a'?'#ffd08a':m.col=='#ff9d86'?'#ffb6a8':'#ffe18a'})}
    else{s.cd=.35;apagaAviso08()}
   }
  }else{
   const m=MOV08[s.move];
   pintaAviso08(c,m,1-s.cast/m.w);
   s.cast-=dt;
   if(s.cast<=0){
    s.move=-1;s.cd=(s.f2?.72:1)*m.cd;apagaAviso08();
    if(!B.over)golpea08(c,m);
   }
  }
 }else if(c.dead){
  s.hecho=1;apagaAviso08();
  c.tumbado=1;c.x=B.w/2;c.y=B.h/2;
  vaciaBarra08(c,s);
  let n=0;
  for(const u of B.u){
   if(u.dead||u.side!=1||u===c)continue;
   u.kneel=1;u.rout=1;u.stun=Math.min(u.stun||0,.2);u.dmg=u.dmg08??u.dmg;
   if(n++<3)letra(u,pick(['¡Nos rendimos!','¡Basta!','¡Tira el arma!']),'#f7c766');
   if(typeof polvo3==='function'){const uu=u;setTimeout(()=>{if(typeof B!=='undefined'&&B&&!uu.dead)polvo3(uu.x,uu.y,3,.7,2)},80+n*140)}
  }
  letra(c,'El Cabeza de la Balanza yace','#ffb37a');
  letreroRojo08('¡El Cabeza ha caído!','La Balanza hinca la rodilla entre el polvo y suelta las armas.');
  aviso('El Cabeza cae: los suyos tiran las armas y se rinden');
 }
}
{
 const v=dmgTo;
 dmgTo=function(e,raw,from,q){
  if(e&&e.corro08)return false;
  if(e&&B?.ns?.id=='capitan'&&e===B.ns.cap&&B.ns.cap08&&!B.ns.cap08.hecho&&from&&!from.pl)return false;
  return v(e,raw,from,q);
 };
}
{
 const v=battleTick;
 battleTick=function(dt){
  v(dt);
  tickCap08(dt);
 };
}
addEventListener('load',()=>alActo((id,ns)=>{if(id=='capitan')empiezaCap08(ns);else if(id=='amanece'&&ns?.cap08?.hecho)cartel('El Cruce te lleva en hombros','La Balanza deposita las armas: El Cabeza yace en el corro y su gente se rinde.');}));

/* ---------- antes de cada ronda del torneo: el rival, su estilo y la paga ---------- */
const ESTTOR08={infante:'Lanza y escudo: aguanta su primera embestida y contesta.',guardia:'Lancero en formación: no le entres de frente, rodéalo.',espadachin:'Espada y escudo: espera su amago y respóndele al abrir la guarda.',hombrearmas:'Coraza y maza: cánsale el brazo y busca la corva.',mandoblero:'Montante que siega en arco: entra por el costado mientras carga.',doncella:'Danza y escudo: escurridiza como anguila; pisa firme y espera a que se canse.',veterano:'Veterano curtido: amaga, cámbiale de lado y castiga su paso atrás.',t_campeon:'El campeón de la plaza: espada y adarga, de esgrima paciente; no corras y respóndele cuando abra la guarda.'};
{
 const v08=ronda;
 ronda=function(n,gan){
  if(typeof B!=='undefined'&&B||typeof S==='undefined'||!TW[cur])return v08(n,gan);
  const f=TORN[Math.min(n,5)-1][1];
  const L=Object.entries(f).sort((a,b)=>(T[b[0]].p||0)-(T[a[0]].p||0));
  const jefe=L[0][0],lista=L.map(([k,c])=>c>1?`${c} × ${T[k].n}`:T[k].n).join(', ');
  const bolsa=apu>0&&n==5?apu*4:0;
  if(bolsa){const t='¡La bolsa o la vergüenza!',fr=`${pl(apu,'dobla','doblas')} apostadas: te juegas ${pl(bolsa,'dobla','doblas')}`;typeof cartel=='function'?cartel(t,fr):cartel08(t,fr);try{snd('cuerno',.45)}catch{}}
  show(`Ronda ${n}: ${T[jefe].n}`,`Torneo de ${TW[cur].n}`,
   `<div class="dlg"><canvas width="220" height="260" data-ic="u|${jefe}|salteador"></canvas><div><p class="lead">Te esperan: <b>${lista}</b>.</p><p><b>Su estilo:</b> ${ESTTOR08[jefe]||estDuelo(jefe)[0]}.</p>${bolsa?`<p><b>La grada ruge:</b> llevas ${pl(apu,'dobla','doblas')} en juego. Si ganas la final, la bolsa te paga ${pl(bolsa,'dobla','doblas')}.</p>`:''}<p class="mute">Paga de la ronda: ${pl(TPR[n-1],'dobla','doblas')}. Si caes no hay muerte, pero vuelves a casa sin la palma.</p></div></div><div class="acts">${bt('op','Salir a la arena',opi(()=>v08(n,gan)),0,'go')}${bt('volver','Retirarse con lo ganado')}</div>`,false);
  };
}

/* ---------- el fanfarrón de la plaza ---------- */
T.fanfarron08=Object.assign({},T.infante,{n:'Fanfarrón de plaza',hp:124,dmg:25,dt:'c',arm:7,spd:106,reach:64,cd:.95,p:4,sal:5,cu:70,xp:45,es:130,bl:.45,con:'duelo',k:{t:'cuero',h:0,w:'espada',s:'redondo',capa:'#8a2b22'}});
const FAN08=['Bruto de la Herradura','Tuerto Malasangre','El Rosco de la Taberna','Matasiete','Perro Viejo','Cara de Bronce','El Chulo del Mercado','Manos de Mantequilla'];
const FAN08DIC=[
 '«¿Este es el que dicen que mata dragones? ¡Traedme una silla, que me da la risa!»',
 '«Con un ojo veo lo justo para tumbarte. El otro lo guardo para contar las doblas.»',
 '«Me he tomado tres jarras. Mala cosa para ti: cuando bebo, pego más fuerte.»',
 '«Siete hombres han pasado por mi espada esta semana. Tú serás el octavo.»',
 '«Ya he enterrado a más chulos que tú. Anda, no me hagas esperar.»',
 '«Ni una sola cicatriz me ha dejado nadie. Hoy estrenaré la primera contigo.»',
 '«En este mercado nadie estornuda sin que yo diga salud. Tú menos que nadie.»',
 '«Me llaman Manos de Mantequilla, pero mira qué firmes van a tus costillas.»'
];
function fichaFan08(i,n){
 if(!TW[i]||TW[i].k!='c'||S.tw[i].o=='jugador'||(S.fan08||{})[i]==S.day)return;
 const k='fanfarron08',[e,t]=estDuelo(k),d=FAN08DIC[i%FAN08DIC.length];
 show(`Se jacta ${n}`,`Plaza de ${TW[i].n}, corro abierto`,`<div class="dlg"><canvas width="220" height="260" data-ic="u|${k}|${TW[i].f}"></canvas><div><p class="lead">${d}</p><p><b>Su estilo:</b> ${e}.</p><p><b>Consejo:</b> ${t}</p><p class="mute">La plaza apuesta por él. En juego: 25 doblas y tu fama. Si caes, te despluma delante de todos.</p></div></div><div class="acts">${bt('op','Salir al ruedo',opi(()=>dueloFan08(i,n)),0,'go')}${bt('volver','Dejarlo pasar')}</div>`,false);
}
function dueloFan08(i,n){
 if(!TW[i]||TW[i].k!='c'||S.tw[i].o=='jugador'||(S.fan08||{})[i]==S.day)return;
 const k=tDuelo('fanfarron08');
 closeP();
 startBattle({tipo:'arena',mine:[{a:{},f:'jugador'}],foe:[{a:{[k]:{n:1,h:0,xp:0}},f:TW[i].f}],kind:'arena',hora:cl(S.hr,7,19),clima:'claro',end(w,b){
  const hero=b?.u?.find(u=>u.pl);
  S.fan08=S.fan08||{};
  S.fan08[i]=S.day;
  if(w){
   const lim=hero&&hero.hp>hero.max*.6;
   S.fama+=lim?4:2;S.coin+=25;gainXp(30);snd('clamor');
   cartel08(lim?'¡A hombros por la plaza!':'¡Venciste al fanfarrón!',lim?`${n} muerde el polvo sin tocarte: la plaza corea tu nombre. +4 de fama y 25 doblas.`:`${n} se arrastra hasta la taberna. +2 de fama y 25 doblas.`);
  }else{
   S.fama=Math.max(0,S.fama-1);S.hp=Math.max(14,S.hp*.5);
   cartel08('Te desplumó el fanfarrón',`${n} se queda con tu bolsa y con la plaza. Vuelve otro día.`);
  }
  save();pTown();
 }});
}
{
 const v=plazaMas;
 plazaMas=function(i){
  let h=v(i);
  if(TW[i].k=='c'&&S.tw[i].o!='jugador'){
   const ya=(S.fan08||{})[i]==S.day,n=FAN08[i%FAN08.length];
   h+=ya?li('El fanfarrón de la plaza',`${n} te mira de reojo y no dice ni una palabra`,''):li(`Se jacta ${n}`,'Dice que aquí no hay hombre que le aguante tres golpes. Público delante.',bt('op','Desafiarlo a duelo',opi(()=>fichaFan08(i,n)),0,'go'));
  }
  return h;
 };
}

/* ---------- el clamor del público en la riña del foso ---------- */
let barraFoso08=null;
function creaBarraFoso08(){
 if(!document.getElementById('cssFoso08')){
  const s=document.createElement('style');
  s.id='cssFoso08';
  s.textContent='#foso08{position:fixed;left:12px;top:58px;z-index:9996;pointer-events:none;width:min(176px,42vw);padding:5px 8px 6px;border-radius:7px;background:rgba(28,12,22,.78);border:1px solid rgba(247,199,102,.5);box-shadow:0 2px 10px rgba(0,0,0,.35);color:#fdf5ec;font:700 11px/1.1 Georgia,serif;letter-spacing:.03em;display:none}#foso08 b{display:block;margin-bottom:3px;color:#ffe2a0;font-size:11px;text-shadow:0 1px 2px #000}#foso08 .b08{height:8px;border-radius:4px;background:#3a1c2a;overflow:hidden;border:1px solid rgba(247,199,102,.4)}#foso08 .b08 i{display:block;height:100%;width:30%;border-radius:3px;background:linear-gradient(90deg,#8a5a2a,#f7c766);transition:width .2s linear}#foso08.hi .b08 i{background:linear-gradient(90deg,#f7c766,#ff9d3a)}#foso08.top .b08 i{background:linear-gradient(90deg,#ff9d3a,#fff2b0);box-shadow:0 0 8px #ffd76a}#foso08.top{animation:foso08p .55s ease-in-out infinite alternate}#foso08 span{display:block;text-align:right;margin-top:2px;color:#ffd6a0;font-size:10px}@keyframes foso08p{to{transform:scale(1.03)}}#doblas08{position:fixed;inset:0;pointer-events:none;z-index:9995;overflow:hidden}#doblas08 i{position:absolute;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff4b8,#f7c766 48%,#b4842c);box-shadow:0 0 7px rgba(255,214,106,.85);opacity:0;animation:dobla08 1.05s ease-out forwards}@keyframes dobla08{0%{opacity:0;transform:translate(0,0) scale(.5) rotate(0)}12%{opacity:1}100%{opacity:0;transform:translate(var(--dx,0),var(--dy,-110px)) scale(1.15) rotate(260deg)}}';
  (document.head||document.documentElement).appendChild(s);
 }
 if(!barraFoso08){
  barraFoso08=document.createElement('div');
  barraFoso08.id='foso08';
  barraFoso08.innerHTML='<b>Clamor del público</b><div class="b08"><i></i></div><span>30</span>';
  document.body.appendChild(barraFoso08);
 }
 barraFoso08.style.display='block';
}
function estadoFoso08(){
 if(typeof B=='undefined'||!B||!B.o||!B.o.foso)return null;
 let st=B.foso08;
 if(!st){
  st=B.foso08={clamor:30,ultimo:B.t||0,racha:0,ruge:0,delirio:0,pagos:0,vista:''};
  try{creaBarraFoso08();pintaBarraFoso08(st,1);}catch(e){}
 }
 return st;
}
function pintaBarraFoso08(st,fuerza){
 if(!barraFoso08||!st)return;
 const v=Math.round(st.clamor),hi=v>=60,top=v>=90,key=v+'|'+(hi?1:0)+'|'+(top?1:0);
 if(!fuerza&&st.vista===key)return;
 st.vista=key;
 const i=barraFoso08.querySelector('.b08 i'),n=barraFoso08.querySelector('span');
 if(i)i.style.width=v+'%';
 if(n)n.textContent=v+(hi?' · ruge':'');
 barraFoso08.classList.toggle('hi',hi);
 barraFoso08.classList.toggle('top',top);
}
function lluviaDoblas08(n){
 try{
  let box=document.getElementById('doblas08');
  if(!box){box=document.createElement('div');box.id='doblas08';document.body.appendChild(box);}
  const w=innerWidth||480,h=innerHeight||270;
  let sx=w*.5,sy=h*.6;
  if(B&&B.v3&&P&&typeof proy=='function'&&typeof pX=='function'){
   const q=proy(pX(P.x),pY(P.x,P.y)+1.3,pZ(P.y));
   if(q&&isFinite(q[0])&&isFinite(q[1])){sx=cl(q[0],40,w-40);sy=cl(q[1],40,h-50);}
  }
  const num=Math.min(8,Math.max(3,n));
  for(let i=0;i<num;i++){
   const d=document.createElement('i');
   d.style.left=(sx+R(-26,26)).toFixed(0)+'px';
   d.style.top=(sy+R(-8,12)).toFixed(0)+'px';
   d.style.setProperty('--dx',R(-70,70).toFixed(0)+'px');
   d.style.setProperty('--dy',R(-150,-80).toFixed(0)+'px');
   d.style.animationDelay=R(0,.16).toFixed(2)+'s';
   box.appendChild(d);
   setTimeout(()=>d.remove(),1500);
  }
 }catch(e){}
}
function fosoMata08(e,from){
 if(typeof B=='undefined'||!B||B.over)return;
 const st=estadoFoso08();
 if(!st||!from||!from.pl||!e||e.side!=1)return;
 const t=B.t||0;
 st.racha=t-(st.ultimo||0)<4.5?Math.min(5,(st.racha||0)+1):0;
 st.ultimo=t;
 st.clamor=Math.min(100,st.clamor+8+st.racha*2+(st.racha>=3?2:0));
 const v=Math.round(st.clamor);
 if(v>=60&&!st.ruge){
  st.ruge=1;
  if(typeof letra=='function'&&P&&!P.dead)letra(P,'¡Ruge la grada!','#ffe2a0');
  aviso('La grada se enciende: el público ruge y empieza a tirar doblas al foso');
  snd('clamor',.45);
 }
 if(v>=90&&!st.delirio){
  st.delirio=1;
  if(typeof letra=='function'&&P&&!P.dead)letra(P,'¡Corean tu nombre!','#ffe2a0');
  snd('clamor',.6);
 }
 if(v>=60&&typeof S!=='undefined'&&S){
  const d=3+Math.floor(v/16);
  S.coin+=d;
  st.pagos=(st.pagos||0)+1;
  if(typeof letra=='function'&&P&&!P.dead)letra(P,`+${d} doblas`,'#ffd27a');
  lluviaDoblas08(d);
  if(st.pagos==1||(B.kills||0)%3==0)try{snd('moneda',.22)}catch(err){}
  if(B.v3&&!B.sim&&typeof parti=='function'&&P&&typeof pX=='function'){
   try{
    for(let i=0;i<3;i++)parti({x:pX(P.x)+R(-.7,.7),y:pY(P.x,P.y)+R(.85,1.8),z:pZ(P.y)+R(-.7,.7),vx:R(-.5,.5),vy:R(1.1,2.1),vz:R(-.5,.5),t:0,T:R(.5,.9),r:R(.07,.14),g:.25,fu:1,c:[1,.82,.35],al:-.4,ro:0});
   }catch(err){}
  }
 }
 pintaBarraFoso08(st);
}
function tickFoso08(dt){
 if(typeof B=='undefined'||!B||!B.o||!B.o.foso){
  if(barraFoso08&&barraFoso08.style.display!='none')barraFoso08.style.display='none';
  return;
 }
 const st=estadoFoso08();
 if(!st)return;
 if(B.over||typeof P=='undefined'||!P||P.dead)return;
 if(dt>0){
  const t=B.t||0;
  if(t-st.ultimo>3.5)st.clamor=Math.max(15,st.clamor-dt*2.4);
  pintaBarraFoso08(st);
 }
}
function apagaFoso08(){
 if(barraFoso08){barraFoso08.style.display='none';barraFoso08.classList.remove('hi','top');}
 const box=document.getElementById('doblas08');
 if(box)box.textContent='';
}
{
 const v=die;
 die=function(e,from){
  v(e,from);
  try{fosoMata08(e,from)}catch(err){}
 };
}
{
 const v=endBattle;
 endBattle=function(w,fl){
  try{apagaFoso08()}catch(e){}
  return v(w,fl);
 };
}
{
 const v=battleTick;
 battleTick=function(dt){
  v(dt);
  tickFoso08(dt);
 };
}

/* ---------- torneo: coraje al caer dejando al rival más fuerte casi vencido ---------- */
let enTorneo08=0;
{
 const v08ronda=ronda;
 ronda=function(n,gan){
  const n0=typeof OPS!=='undefined'?OPS.length:0;
  const r=v08ronda(n,gan);
  if(typeof OPS!=='undefined'&&OPS.length>n0){
   const act=OPS[OPS.length-1];
   if(typeof act==='function'){
    OPS[OPS.length-1]=function(){
     enTorneo08++;
     try{return act.apply(this,arguments)}finally{enTorneo08--}
    };
   }
  }
  return r;
 };
}
{
 const v08sb=startBattle;
 startBattle=function(o){
  if(!enTorneo08||!o||typeof o.end!=='function')return v08sb(o);
  const fin=o.end;
  o=Object.assign({},o,{end:function(w,b,fl){
   let coraje=false;
   if(!w&&typeof S!=='undefined'&&S){
    const L=(b&&b.u?b.u:[]).filter(u=>u&&u.side&&!u.pl&&!u.m);
    let jefe=null,mejor=-1;
    for(const u of L){
     const p=((typeof T!=='undefined'&&T[u.k]&&T[u.k].p)||0)*1000+(u.max||0);
     if(p>mejor){mejor=p;jefe=u}
    }
    const hp=jefe?Math.max(0,jefe.dead?0:(jefe.hp||0)):0;
    coraje=!!(jefe&&jefe.max>0&&hp<jefe.max*.25);
   }
   if(coraje)S.coin=(S.coin||0)+20;
   const r=fin(w,b,fl);
   if(coraje){
    try{
     const t='¡Abucheos al juez!',f='La grada abuchea al juez; el señor te devuelve 20 doblas por el coraje.';
     typeof cartel==='function'?cartel(t,f):cartel08(t,f);
     try{snd('moneda',.3)}catch(e){}
     const in8=document.querySelector('#pn .in');
     if(in8){
      const p8=document.createElement('p');
      p8.className='coraje08';
      p8.innerHTML='<b>Coraje:</b> la grada abuchea al juez y el señor te devuelve <b>20 doblas</b> por no dar la ronda por perdida.';
      const a8=in8.querySelector('.acts');
      if(a8)a8.before(p8);else in8.append(p8);
     }
    }catch(e){}
   }
   return r;
  }});
  return v08sb(o);
 };
}
