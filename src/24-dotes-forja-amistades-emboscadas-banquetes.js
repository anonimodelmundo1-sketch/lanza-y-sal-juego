/* Lanza y Sal: dotes, forja, amistades, emboscadas, banquetes, hazañas y el final de la conquista */
/* ---------- dotes: una elección cada dos niveles, en tres caminos ---------- */
const DOT={
 g:['Camino de la hoja',[['sangre','Hambre de batalla','Cada enemigo que derribas te devuelve 16 de aliento (tres muertes, casi medio aliento)'],['remate','Sin cuartel','+40 % de daño contra enemigos aturdidos o tumbados (un golpe de 30 sube a 42)'],['astilla','Rompeescudos','Tus golpes destrozan los escudos el triple de rápido (un 100 % más de daño a escudos por golpe)'],['jinete','Centella','+30 % de daño a caballo y al galope (un golpe de 30 sube a 39)'],['curtida','Piel de cuero viejo','Recibes un 15 % menos de daño (de 20 que te hagan, te quedan 17)'],['furia','Sangre caliente','Derribar a tres en doce segundos te da +40 % de daño durante diez (un golpe de 30 pasa a 42)'],['aliento','Cota bien ceñida','Una vez por batalla, un golpe que debía matarte te deja en pie con un tercio de la vida (33 %)']]],
 c:['Camino del mando',[['voz','Voz de hierro','Cada enemigo que derribas sube 2 la moral de los tuyos (diez muertes, +20)'],['forja','Hombres de hierro','Tu tropa tiene un 12 % más de vida (de 100 a 112 por soldado)'],['filo','Acero común','Tu tropa hace un 10 % más de daño (de 20 a 22 por golpe)'],['temor','Nombre temido','El enemigo empieza cada batalla con 12 de moral menos (en 88 en vez de 100)'],['hueste','Hueste numerosa','Doce plazas más en la compañía (doce soldados más en la plantilla)'],['escuela','Escuela de guerra','Cada soldado gana 10 de experiencia al día (en cuatro días, 40)'],['corona','Madera de rey','Dos señores más en tu reino, y ninguno cobra (te dan 36 doblas más al día)']]],
 v:['Camino de la sal',[['saco','Ojo para el botín','+35 % de doblas al vencer (de 100 doblas, 135)'],['arena','Pies de arena','Viajas un 12 % más deprisa (de 100 pasos, 112)'],['hilo','Hilo y vino caliente','La mitad de tus muertos en batalla quedan solo heridos (de cada diez bajas, cinco se levantan)'],['zorro','Zorro de duna','Las emboscadas nunca fallan y siempre puedes escapar (si iban a descubrirte, sales con vida)'],['lengua','Lengua de plata','Los encargos pagan un 40 % más (un pago de 100 doblas da 140) y los señores te aprecian antes'],['yunque','Amigo del yunque','La forja te cuesta la mitad (100 doblas pasan a 50) y admite un cuarto temple'],['arriero','Red de arrieros','Cobras 12 doblas al día por cada ciudad que no te persigue (cinco ciudades, 60 al día)']]]};
const dot=k=>!!S?.dt?.[k],dotN=()=>Object.keys(S.dt||{}).length,dotP=()=>Math.floor(S.lvl/2)-dotN();
const doteArma=k=>{const a=g(S?.eq?.arma);if(!a||k=='')return '';let p='',ok;switch(k){case 'remate':p=a.st>=11?' (daño alto)':'',ok=a.st>=11;break;case 'astilla':p=a.rom||a.tm=='p'?' (rompeescudos)':'',ok=!!(a.rom||a.tm=='p');break;case 'jinete':p=!!S.eq.montura?' (a caballo)':'',ok=!!S.eq.montura;break;case 'sangre':p=a.tm=='s'||a.dt=='c'?' (sangre)':'',ok=a.tm=='s'||a.dt=='c';break;default:return'';}return ok?` <span style="color:var(--teal);font-weight:700">Encaja con tu ${a.n.toLowerCase()}${p}</span>`:''}
const dotesH=()=>{const p=dotP(),t=dotN(),l=p>0?(DOT.g[1][0]||DOT.g[1][1]):null;return`<h3>Dotes${p>0?` (${pl(p,'elección pendiente','elecciones pendientes')})`:''}</h3><div class="gu"><small>Resumen</small><b>${t} dotes en el registro</b><small>${p>0?`te faltan ${p} para la siguiente elección; esta es <b>${l[0]}</b> y ${l[2].split(',')[0]}.`:`no te queda ninguna elección pendiente`}</small></div><p class="mute">Ganas una cada dos niveles. En cada camino las dos primeras están libres; cada una de las siguientes pide haber aprendido tantas como tiene por delante.</p>`+Object.entries(DOT).map(([r,[n,L]])=>{const m=L.filter(d=>dot(d[0])).length;return`<h3>${n} <small class="mute">(${m} de ${L.length})</small></h3>`+L.map((d,i)=>{const ab=i<2||m>=i,ap=dot(d[0]);return li(d[1],d[2]+doteArma(d[0])+(ap?'':'')+(ab||ap?'':` <span class="mute">Pide ${i} aprendidas en este camino; llevas ${m}.</span>`),ap?'<b style="color:var(--teal)">Aprendida</b>':bt('dote',ab?'Aprender':'Cerrada',d[0],p<1||!ab,p>0&&ab?'go':''))}).join('')}).join('')}
/* ---------- temples de la forja ---------- */
const TEM={s:['Puño equilibrado','Cada enemigo derribado te devuelve 10 de aliento (golpes)'],p:['Temple de plomo','Rompe escudos el doble de rápido (escudos)'],l:['Temple ligero','Golpea un 14 % más deprisa (golpes)'],a:['Temple en salmuera','+12 % de daño (daño)']},hierroP=q=>[2,1,3,5,9][q]||9;
{const v=g;g=function(id){const o=v(id);if(o&&!o.tk){o.tk=1;const t=String(id).split(':')[2];if(t&&TEM[t]){o.tm=t;o.n+=', '+TEM[t][0].toLowerCase();if(t=='l')o.cd*=.86;if(t=='a')o.dmg=Math.round(o.dmg*1.12);o.pr=Math.round(o.pr*1.3/5)*5}}return o}}
const forP=k=>{const o=g(k),b=G[k.split(':')[0]],q=o.q,n=q==1?0:q==0?2:q+1;return n>4?null:[n,hierroP(n),Math.round((60+b.pr*[.3,0,.45,.8,1.6][n])*(dot('yunque')?.5:1)/5)*5]};
function forjaH(){const L=['arma','arco','escudo','casco','cuerpo'].filter(s=>S.eq[s]);let h='<h3>La forja</h3><p class="mute">La herrera trabaja sobre lo que llevas puesto. Pone las manos; tú pones el hierro y las doblas. Llevas '+S.g.hierro+' de hierro.</p>';for(const s of L){const k=S.eq[s],f=forP(k);h+=li(g(k).n,gi(g(k)),f?bt('forjar',`Dejarlo ${f[0]?MODS[f[0]][0]:'como nuevo'}: ${f[1]} de hierro y ${pl(f[2],'dobla','doblas')}`,s,S.g.hierro<f[1]||S.coin<f[2]):'<b>No se puede mejorar más</b>','w|'+k);const o=g(k),b=G[k.split(':')[0]],q=o.q,n=q==1?0:q==0?2:q+1,bp=b?b.pr:0;const currentP=Math.round((60+bp*[.3,0,.45,.8,1.6][q])*(dot('yunque')?.5:1)/5)*5;const improvedP=Math.round((60+bp*[.3,0,.45,.8,1.6][n])*(dot('yunque')?.5:1)/5)*5;const tm=TEM[o.tm]?TEM[o.tm][0]:'';const warn=S.g.hierro<f[1]||S.coin<f[2]?' <span style="color:red">Falta hierro o doblas</span>':'';h+='<div class="gu"><small>Poder</small><b>'+currentP+(tm?' ('+tm+')':'')+'</b>'+warn+' → <span style="color:green">'+improvedP+(tm?' ('+tm+')':'')+'</span></div>'
}
 const a=g(S.eq.arma);if(a.q>=2&&!a.tm)h+='<h3>Templar la hoja</h3><p class="mute">Solo una vez por arma. 4 de hierro y '+(dot('yunque')?250:500)+' doblas. Cada temple cambia la hoja:</p>';else h+='<h3>Templar la hoja</h3><p class="mute">Tu hoja ya lleva un temple. Lo que hace ahora es: <b>'+(a.tm?TEM[a.tm][1]:'nada aún')+'</b>.</p>';h+='<div class="gu"><small>El botón de templar</small><b>'+TEM.a[0]+'</b><small>sobre la hoja:Puño equilibrado no cambia la hoja; sin templar, la forja ofrece la otra opción (un temple de doble hierro).</small></div>'+Object.entries(TEM).filter(([t])=>t!='a'||dot('yunque')).map(([t,q])=>{const d=q[1]+' <span class="mute">(sobre la hoja)</span>';if(a.tm)return t==a.tm?li(q[0],d,'<b style="color:var(--teal)">En la hoja</b>'):li(q[0],d,'<span class="mute">Ya templada</span>');return li(q[0],d,bt('templar',t=='a'?'Puño equilibrado':'Templar',t,S.g.hierro<4||S.coin<(dot('yunque')?250:500)))}).join('');return h+'<h3>En los estantes</h3>'}
/* ---------- efectos en batalla ---------- */
{const v=dmgTo;dmgTo=function(e,raw,from,q={}){if(S&&!B.o.quick){if(from.pl){if(e.stun>0&&dot('remate'))raw*=1.4;if(B.fur>B.t)raw*=1.4;if(P.hor&&hyp(P.vx,P.vy)>150&&dot('jinete'))raw*=1.3;const r=(dot('astilla')?3:1)*(!from.q&&g(S.eq.arma)?.tm=='p'?2:1);if(r>1)q=Object.assign({},q,{rom:(q.rom||1)*r})}else if(e.pl&&dot('curtida')){raw*=.85;cu09++;if(e&&!e.dead)letra(e,'Curtida','#bfe6c4');const n=performance.now();if(n-tc09>2e3){tc09=n;aviso('Curtida: '+cu09+' golpe'+(cu09>1?'s':'')+' amortiguado'+(cu09>1?'s':'')+', 15 % menos.')}}}return v(e,raw,from,q)}}
{const v=die;die=function(e,from){if(e.dead||!S||B.o.quick)return v(e,from);const ar=B.tp=='arena'||B.tp=='instruccion';if(e.pl&&!B.sim&&!ar&&dot('aliento')&&!B.ult){B.ult=1;e.hp=e.max*.34;e.stun=0;for(const u of B.u)if(u.side&&!u.dead&&hyp(u.x-e.x,u.y-e.y)<120)u.stun=1.1;letra(e,'¡Todavía no!','#ffe2a0');snd('cuerno');return}
 v(e,from);if(e.dead&&from.pl&&e.side&&!P.dead){const c=(dot('sangre')?10:0)+(g(S.eq.arma)?.tm=='s'?6:0);if(c)P.sta=Math.min(P.smax,P.sta+c*1.6);if(dot('voz')&&!ar)B.mor[0]=Math.min(110,B.mor[0]+2);if(dot('furia')){B.ult3=(B.ult3||[]).filter(t=>B.t-t<12);B.ult3.push(B.t);if(B.ult3.length>=3&&!(B.fur>B.t)){B.fur=B.t+10;B.ult3=[];letra(P,'¡Sangre caliente!','#ff9d86')}}}}}
{const v=alta;alta=function(q,...z){const u=v(q,...z);if(q[2]&&S&&!B.o.quick){if(dot('forja')){u.hp*=1.12;u.max*=1.12}if(dot('filo'))u.dmg*=1.1}return u}}
let EMB=0;
let cu09=0,tc09=0;
{const v=startBattle;startBattle=function(o){if(S&&!o.quick&&o.tipo!='arena'&&o.tipo!='instruccion'){if(dot('temor'))o.moralE=(o.moralE||0)-12;if(EMB){EMB=0;o.hora=23;o.sinD=1;o.cupo=Math.max(6,Math.ceil(o.foe.reduce((a,q)=>a+size(q.a),0)*.38));setTimeout(()=>{if(B)aviso('Dormían. Van saliendo de las tiendas a medio vestir')},900)}}return v(o)}}
{const v=aplicaBajas;aplicaBajas=function(b){let r=0;const A=dot('hilo')?Object.fromEntries(Object.entries(S.army).map(([k,u])=>[k,u.n])):null,[d,h]=v(b);if(A)for(const k in A){const m=A[k]-(S.army[k]?.n||0),s=Math.floor(m/2+rnd());for(let i=0;i<Math.min(s,m);i++){suma(S.army,k,1);S.army[k].h=(S.army[k].h||0)+1;r++}}return[d-r,h+r]}}
{const v=victoria;victoria=function(fp,foe,b,ex={}){const c=S.coin,r=v(fp,foe,b,ex);let t='';if(dot('saco')){const m=Math.round((S.coin-c)*.35);if(m>0){S.coin+=m;t=`<p>Tu gente sabe dónde se cosen las bolsas: ${pl(m,'dobla','doblas')} más.</p>`}}S.est.max=Math.max(S.est.max||0,b.kills||0);if(foe!='salteador')S.est.gue=(S.est.gue||0)+1;return r+t+miraHz()}}
{const v=done;done=function(q){if(dot('lengua')&&q.r)q.r=Math.round(q.r*1.4);S.est.enc=(S.est.enc||0)+1;v(q)}}
/* ---------- amistad con los señores ---------- */
const am=n=>S.am?.[n]||0,ponAm=(n,d)=>{S.am=S.am||{};S.am[n]=cl(am(n)+d*(d>0&&dot('lengua')?1.4:1),-100,100)},gen=n=>[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%4;
const TEMP=['Habla de honor como otros hablan del tiempo','Cuenta las doblas antes que las lanzas','Se ríe de todo, sobre todo de sí','Solo escucha a quien ha sangrado'],amT=n=>{const a=am(n);return a>=60?'Te llama por el nombre de pila':a>=30?'Te guarda sitio junto al fuego':a>=8?'Te saluda antes que tú':a<=-20?'Mastica tu nombre como arena':'Te mide con la mirada'};
const TEMAS=[['La campaña va lenta. ¿Tú qué harías?',['Mantener la palabra dada, aunque cueste','Cortar los caminos: sin rentas no hay guerra','Invitarles a cenar y envenenar solo el postre','Ir delante. El resto viene detrás']],['Anoche uno de los míos robó a otro. ¿Qué castigo le darías?',['Que devuelva el doble y pida perdón en voz alta','Que lo pague de su soldada. Con intereses','Que cocine él un mes. Sufrirán todos','Que forme en primera línea. Ahí se arregla']],['Dicen que mandas a gente que nadie quería.',['Todos merecen una bandera','Salen más baratos','Yo tampoco me quería, y aquí estoy','Pregúntales cuántos siguen vivos a mi lado']]];
function hablaSen(id){const p=deId(+id);if(!p)return closeP();const n=p.n,ya=p.hb>S.day,q=[...S.pt].filter(x=>x.jf||x.cr==1)[0];habla(persona(n,p.f),[`${TEMP[gen(n)]}. ${amT(n)}.`],[['Hablar de la guerra',()=>{const t=pick(TEMAS);p.hb=S.day+2;habla(persona(n,p.f),[t[0]],t[1].map((r,i)=>[r,()=>{const d=i==gen(n)?14:(i+2)%4==gen(n)?-5:4;ponAm(n,d);if(d>10)S.rel[p.f]=Math.min(100,S.rel[p.f]+1);save();habla(persona(n,p.f),[d>10?'Eso mismo habría dicho yo. Siéntate, que esto va para largo.':d>0?'Puede ser. He oído cosas peores en consejos con más plata en la mesa.':'Ya. Tengo caballos que atender.'],[['Seguir hablando',()=>hablaSen(id)],['Despedirse',closeP]])}]))},()=>ya],
 ['Compartir 2 de vino',()=>{S.g.vino-=2;p.vi=S.day+3;ponAm(n,gen(n)==1||gen(n)==2?11:7);save();hablaSen(id)},()=>S.g.vino<2||p.vi>S.day],
 ['¿Qué se cuenta por los caminos?',()=>{habla(persona(n,p.f),[q?`${q.n} anda cerca de ${lugarDe(q.x,q.y).n}, con ${size(q.a)} detrás. Yo no iría con menos de ${Math.round(size(q.a)*.8)}.`:'Nada que merezca bajarse del caballo. Eso me preocupa.'],[['Volver',()=>hablaSen(id)]])}],
 ...(S.rei&&(S.vasa||[]).length<maxV()?[['Te ofrezco tierras. Jura mi bandera',()=>{const pr=cl((am(n)-35)/80+(S.sk.labia||0)*.04+cities('jugador').length*.05-(cities(p.f).length>2?.1:0),0,.92);p.jr=S.day+6;if(rnd()<pr){S.vasa.push({n,f:p.f});S.rel[p.f]=Math.max(-100,S.rel[p.f]-25);const o=p.f;p.f='jugador';p.li=-1;p.sit=p.saq=0;p.ob=null;p.ev=null;p.t=-1;ponAm(n,10);log(`${n} abandona a ${laF(o)} y jura tu bandera con ${size(p.a)} soldados`);save();closeP()}else{ponAm(n,-4);habla(persona(n,p.f),['Me ofreces un reino que cabe en una alforja. Pregúntame otra vez cuando haya crecido.'],[['Despedirse',closeP]])}},()=>am(n)<40||p.jr>S.day]]:[]),
 ['Seguir camino',closeP]])}
{const v=vecinos;vecinos=function(p){const r=v(p);for(const q of S.pt)if(q!=p&&q.k=='lord'&&q.f!='jugador'&&q.f!=p.f&&am(q.n)>=50&&!hostile(q.f)&&!q.bt&&hyp(q.x-S.x,q.y-S.y)<150&&!r.al.includes(q)&&!r.en.includes(q))r.al.push(q);return r}}
{const v=finCombate;finCombate=function(p,z){const f=v(p,z);return(w,b,fl)=>{if(w)for(const q of z.al)if(q.k=='lord')ponAm(q.n,9);if(p.k=='lord')ponAm(p.n,w?-6:2);f(w,b,fl)}}}
{const v=X.soltar;X.soltar=function(i){const q=S.nob[+i];if(q)ponAm(q.n,35);v(i)}}{const v=X.justa;X.justa=function(){ponAm(enc.p.n,8);v()}}
/* ---------- banquetes ---------- */
const banq=()=>S.coin>=400&&S.g.vino>=4&&!(S.bq>S.day);
{const v=corte;corte=function(o){return li('Dar un banquete en palacio','400 doblas y 4 de vino. Vienen los señores de la casa y se habla de más. Una vez cada diez días',bt('banq',S.bq>S.day?'Todavía se recogen platos':'Invitar a todos',o,!banq()))+v(o)}}
function banquete(o){const L=o=='jugador'?S.pt.filter(p=>p.k=='lord'&&!hostile(p.f)).map(p=>p.n):LORD[o].filter(n=>!S.nob.some(q=>q.n==n));S.coin-=400;S.g.vino-=4;S.bq=S.day+10;S.est.bq=(S.est.bq||0)+1;pasaH(5);const fin=(t,d,r)=>()=>{for(const n of L)ponAm(n,d+R(-2,4));if(S.rel[o]!=null)S.rel[o]=Math.min(100,S.rel[o]+r);S.animo=6;S.fama+=3;save();show('Fin de fiesta',`Día ${S.day}`,`<p class="lead">${t}</p><p>${listaY(L.slice(0,4))} se van con mejor opinión de ti.</p>${miraHz()}<div class="acts">${bt('cerrar','A dormir','',0,'go')}</div>`,false)};show('Banquete',`${pl(L.length,'señor invitado','señores invitados')}`,`<p class="lead">Se ha hecho ese silencio en que todos te miran. Tienes una copa en la mano y hay que decir algo.</p><div class="ops">${bt('op','Brindar por los que no han vuelto',opi(fin('Nadie bebe hasta que alguien dice el primer nombre. Luego se dicen todos. Es de día cuando se acaban.',14,3)))}${bt('op','Contar la vez que tu mula ganó una batalla',opi(fin('A la mitad, un señor de setenta años está debajo de la mesa de tanto reír. Nadie sabe si la mula existió.',12,5)))}${bt('op','Hablar de rentas, tierras y repartos',opi(fin('Las sillas se acercan. Se habla bajo, se firma poco y se promete mucho.',9,8)))}</div>`,false)}
/* ---------- emboscada nocturna ---------- */
const embP=()=>dot('zorro')?1:cl(.5+S.sk.rastreo*.05-size(S.army)*.003+(con('jacinto')?.12:0),.2,.95);
{const v=X.huir;X.huir=function(){if(dot('zorro')){S.safe=9;log('Dejáis atrás a los perseguidores');return closeP()}v()}}
/* ---------- hazañas ---------- */
const HZ=[['pri','Bautismo de sangre','Gana una batalla',()=>S.est.win>0,3],['seg','Segador','Derriba a diez en una sola batalla',()=>(S.est.max||0)>=10,6],['mat','Uno contra todos','Derriba a veinticinco en una sola batalla',()=>(S.est.max||0)>=25,12,1],['cie','Cien nombres menos','Derriba a cien enemigos',()=>S.est.kill>=100,10,1],['cam','Campaña larga','Gana veinticinco batallas',()=>S.est.win>=25,10,1],['caz','Cazador de cabezas','Acaba con tres jefes de los carteles',()=>Object.keys(S.jm||{}).length>=3,10,1],['tod','No queda cartel','Acaba con los seis jefes',()=>Object.keys(JEFES).every(k=>S.jm?.[k]),25,2],['hor','Rompehordas','Mata a quien dirige una horda',()=>[...S.bag,...Object.values(S.eq)].some(k=>k&&/^u_(corona|quilla|ceniza|testamento)/.test(k)),15,1],['con','Hombre de palabra','Cumple diez encargos',()=>(S.est.enc||0)>=10,8],['ami','Buena compañía','Gánate la amistad de tres señores',()=>Object.values(S.am||{}).filter(a=>a>=50).length>=3,10,1],['bod','Hasta que la sal nos separe','Cásate',()=>!!S.esp,8],['ciu','Llaves de hierro','Toma una ciudad',()=>cities('jugador').length>0,12,1],['rei','Una bandera nueva','Funda un reino',()=>!!S.rei,12,1],['ric','Arca llena','Reúne diez mil doblas',()=>S.coin>=1e4,8],['mae','Obra de reliquia','Lleva un arma de reliquia',()=>g(S.eq.arma)?.q==4,10],['vet','Escuela dura','Ten veinte soldados de élite',()=>Object.entries(S.army).reduce((a,[k,u])=>a+(T[k].p>=4?u.n:0),0)>=20,10,1]];
function miraHz(){S.hz=S.hz||{};let t='';for(const[k,n,,f,fa,p]of HZ)if(!S.hz[k]&&f()){S.hz[k]=S.day;S.fama+=fa;S.pts+=p||0;t+=`<p class="lead">Hazaña: <b>${n}</b>. Fama +${fa}${p?`, ${pl(p,'punto','puntos')} para tus habilidades`:''}.</p>`;log(`Hazaña: ${n}`)}return t}
const hzP09=k=>{const n=(a,b)=>`Llevas ${a} de ${b}`;
 if(k=='pri')return '';
 if(k=='seg'||k=='mat')return n(S.est?.max||0,k=='seg'?10:25);
 if(k=='cie')return n(S.est?.kill||0,100);
 if(k=='cam')return n(S.est?.win||0,25);
 if(k=='caz')return n(Object.keys(S.jm||{}).length,3);
 if(k=='tod')return n(Object.keys(JEFES).filter(j=>S.jm?.[j]).length,6);
 if(k=='hor')return '';
 if(k=='con')return n(S.est?.enc||0,10);
 if(k=='ami')return n(Object.values(S.am||{}).filter(a=>a>=50).length,3);
 if(k=='bod')return '';
 if(k=='ciu')return n(cities('jugador').length,1);
 if(k=='rei')return '';
 if(k=='ric')return n(S.coin,10000);
 if(k=='mae')return n(g(S.eq.arma)?.q==4?1:0,1);
 if(k=='vet')return n(Object.entries(S.army).reduce((a,[t,u])=>a+(T[t].p>=4?u.n:0),0),20);
 return '';
};
function hazH(){return `<p>${Object.keys(S.hz||{}).length} de ${HZ.length}. Dan fama y, las grandes, puntos para tus habilidades.</p>`+HZ.map(([k,n,d,f,fa,p])=>{const pr=hzP09(k);return li(n,d+(S.hz?.[k]?'':(pr?' <span class="mute">'+pr+'.</span>':'')+` <span class="mute">Da fama +${fa}${p?`, ${pl(p,'punto','puntos')}`:''}.</span>`),S.hz?.[k]?`<b style="color:var(--teal)">Día ${S.hz[k]}</b>`:'<span class="mute">Pendiente</span>')}).join('')}
/* ---------- el final de la conquista ---------- */
const CIUT=TW.filter(t=>t.k=='c').length,CIUF=Math.ceil(CIUT*.75);
function epilogo(){S.unif=S.day;snd('clamor');save();const V=S.vasa||[];show('Una sola bandera',`Día ${S.day} de ${esc(S.name)}`,`<p class="lead">Ya no hay fronteras que dibujar. ${cities('jugador').length} ciudades pagan a la misma arca, y los niños de ${TW[pick(cities('jugador'))].n} juegan a ser tú. Ninguno quiere hacer de los otros.</p><p>${V.length?`${listaY(V.map(q=>q.n))} ${V.length>1?'gobiernan':'gobierna'} en tu nombre. `:''}${S.esp?`${S.esp.n} ha mandado quitar los tapices de guerra del salón. Has fingido no darte cuenta. `:''}Alguien pregunta qué harás mañana, y por primera vez no sabes qué contestar.</p><div class="res"><div><b>${S.est.win}</b>batallas ganadas</div><div><b>${S.est.kill}</b>derribados por ti</div><div><b>${Object.keys(S.hz||{}).length}</b>hazañas</div><div><b>${S.fama}</b>de fama</div></div><div class="acts">${bt('cerrar','Seguir reinando','',0,'go')}</div>`,false,null,'t|'+cities('jugador')[0])}
{const v=mapTick;mapTick=function(dt){if(S.unifP){S.unifP=0;return epilogo()}v(dt)}}
{const v=daily;daily=function(){v();let e=0;if(dot('arriero'))e+=12*TW.filter((t,i)=>t.k=='c'&&!hostile(S.tw[i].o)).length;if(dot('corona')&&S.vasa)e+=S.vasa.length*18;if(e){S.cue.push(['Dotes',e]);S.coin+=e}if(dot('escuela'))for(const k in S.army)S.army[k].xp+=10*S.army[k].n;for(const n in S.am||{})if(S.am[n]>0&&S.day%4==0)S.am[n]--;miraHz();if(!S.unif&&cities('jugador').length>=CIUF)S.unifP=1}}
/* ---------- acciones ---------- */
Object.assign(X,{dote(k){if(dotP()<1)return;(S.dt=S.dt||{})[k]=S.day;snd('sube');save();pComp()},
 forjar(s){const k=S.eq[s],f=forP(k);if(!f||S.g.hierro<f[1]||S.coin<f[2])return;S.g.hierro-=f[1];S.coin-=f[2];const z=k.split(':');S.eq[s]=z[0]+(f[0]||z[2]?':'+f[0]:'')+(z[2]?':'+z[2]:'');if(s=='arma')filo().v=100;snd('metal');log(`Sale de la forja: ${g(S.eq[s]).n.toLowerCase()}`);save();pTown()},
 templar(t){if(g(S.eq.arma)?.tm)return;const c=dot('yunque')?250:500;if(S.g.hierro<4||S.coin<c)return;S.g.hierro-=4;S.coin-=c;const z=S.eq.arma.split(':');S.eq.arma=z[0]+':'+(z[1]||0)+':'+t;filo().v=100;snd('metal');log(`${TEM[t][0]} en tu ${g(z[0]).n.toLowerCase()}`);save();pTown()},
 hablaS:hablaSen,banq(o){if(banq())banquete(o)},
 embosca(){const{p}=enc;p.em=S.day+2;const ok=rnd()<embP();pasaH(((23-S.hr)%24+24)%24);if(!S.pt.includes(p)||p.dead)return closeP();enc.v=vecinos(p);S.x=p.x;S.y=p.y;if(ok){p.dm=Math.max(p.dm||0,0)+12;EMB=1;log('Los centinelas miran al fuego, no a la oscuridad');X.luchar()}else{p.dm=Math.min(p.dm||0,0)-6;log('Un perro ladra. Os estaban esperando');X.luchar()}}});
/* ---------- agente 09: premios de la noche de los pozos ---------- */
let kl09=0,bo09=0,av09=0,na09=0;
function aviso09(t){if(av09<3){av09++;if('aviso' in X)X.aviso(t)}else aviso(t)}
addEventListener('load',()=>alActo((id,ns)=>{
  if(!B?.ns||!P)return;
  if(id==='antorchas'){kl09=(B.kills||0);bo09=B.ns.bar.length;na09=0;return;}
  const perdidos=ns.bar.filter(z=>z.perdido).length;
  if(ns.bar.length!==bo09)bo09=ns.bar.length;
  const ba=(B.kills||0)-(kl09||0);
  kl09=(B.kills||0);
  const fuego=ns.pozo.perdido?1:0;
  if(ba>0)B.gc09=B.t+15;
  if(!av09&&(fuego||perdidos>0)){na09=1;aviso09('El pozo '+(fuego?'no se apaga: tú puedes tirarle los hilos.':'sigue en pie, y tú puedes apagarlo.'+(perdidos>1?' Ya han caído dos barrios.':' Los barrios siguen en pie.')))}
  let fr=[];
  if(perdidos===0){
    for(const u of B.u)if(!u.side&&!u.pl&&!u.dead&&!u.rout){u.sta=u.smax;letra(u,'Aliento','#8fd68f');}
    fr.push('Tus hombres recuperan el aliento.');
  }
  if(ba>0){
    letra(P,'Golpe antes','#f7c766');
    fr.push('Tu próximo golpe carga antes.');
  }
  if(fr.length)aviso09('Acto '+id+' superado. '+fr.join(' '));
}));
{const v=battleTick;battleTick=function(dt){
  v(dt);
  if(B&&P&&!P.dead&&B.gc09>B.t)P.cd=Math.max(0,P.cd-dt*1.5);
}}
{const v=golpear;golpear=function(u,d,reach,arc,mx,q){
  const r=v(u,d,reach,arc,mx,q);
  if(u===P&&B.gc09>B.t){B.gc09=0;letra(P,'¡Cargado!','#f7c766');}
  return r;
}}
/* ---------- agente 09: la dote aprendida se anuncia ---------- */
{const v09=X.dote;X.dote=function(k){
  if(dotP()<1)return;
  const d=Object.values(DOT).flatMap(([n,L])=>L).find(q=>q[0]==k);
  const r=v09(k);
  if(dot(k)&&d)aviso(`Dote aprendida: ${d[1]}. ${d[2]}`);
  return r;
}}
