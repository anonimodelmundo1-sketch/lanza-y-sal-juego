/* Lanza y Sal: maestros de armas, golpes enlazados, capitanes de ala, gente nueva y cuatro nombres más */
/* ---------- maestros: ocho cosas que no se aprenden pegando voces ---------- */
const TEC={media:['Media espada','Agarras la hoja y buscas la junta: tus estocadas a pie atraviesan mucho mejor la malla y las láminas',260,0,'Gómez Pardo','jurado'],guardia:['Guardia de la torre','Tienes casi la mitad más de tiempo para que un bloqueo cuente como parada',220,1,'Isabel Roldán','veterano'],derribo:['Derribo','Una patada a quien esté aturdido lo manda al suelo dos segundos largos, y le duele',240,13,'Ulla la Ancha','huscarle'],ronda:['Tajo de ronda','La réplica, si es un tajo, alcanza a todos los que te rodean',280,18,'Tarkan el Viejo','danzante'],clavar:['Pica en tierra','A pie, con lanza o pica y el escudo o el asta en alto, el caballo que te embiste se ensarta solo',250,2,'Conrado Pfister','alabardero'],pomo:['Golpe de pomo','Con el enemigo encima, tus golpes cargados lo aturden',200,4,'El Manco de Zarzal','degollador'],suelta:['Suelta de los llanos','Tensas el arco un tercio más deprisa',260,17,'Sarnai la Zurda','estepario'],mano:['Abrir la mano','Una réplica bien dada deja la mano del otro inútil: pega la mitad lo que queda de batalla',300,5,'Fray Leandro','espadachin']};
const TEC7U={media:'En plena malla o lámina, a pie: clic izquierdo con el ratón hacia abajo para estocar (con lanza o pica ya sale sola).',guardia:'Para parar un golpe en el último instante: mantén el clic derecho o Mayús mirando al rival.',derribo:'Cuando el enemigo esté aturdido y cerca: pulsa Espacio para la patada y lo tumbas.',ronda:'Justo después de parar un golpe, replica con un tajo: clic izquierdo hacia un lado o arriba, y barre a todos los que te rodean.',clavar:'A pie con lanza o pica y escudo (o el asta en alto), mantén el bloqueo con clic derecho o Mayús cuando un caballo te embista: se ensarta solo.',pomo:'Con el enemigo pegado a ti, mantén el clic izquierdo para cargar el golpe y suéltalo: el pomo lo aturde.',suelta:'Para disparar el arco más deprisa: pulsa Q, mantén el clic izquierdo y suelta al apuntar.',mano:'Tras parar un golpe en el último instante, replica con el clic izquierdo: le dejas la mano inútil y pega la mitad.'};
const tecN=k=>!!S?.tec?.[k]&&!B?.o?.quick;
const tecCount15=()=>Object.keys(S?.tec||{}).length;
const lastTec15=()=>{const k=S?.ultTec15;if(k&&TEC[k]&&S?.tec?.[k])return k;const ks=Object.keys(S?.tec||{});return ks.length?ks[ks.length-1]:null}
Object.assign(G,{u_maestra15:{n:'Hoja Maestra',s:'arma',dmg:52,dt:'c',reach:80,cd:.36,arc:2.1,pr:5000,w:'espada',st:8,uni:1}});
function maesTit15(){if(S?.est?.maesR15&&!/ el Maestro$/.test(S.name||''))S.name=S.name+' el Maestro';return!!S?.est?.maesR15}
function retoMaestro15(i){const h0=S.hp;closeP();startBattle({tipo:'arena',mine:[{a:{},f:'jugador'}],foe:[{a:{espadachin:{n:1,h:0,xp:0}},f:NAC.includes(S.tw[i].o)?S.tw[i].o:'libre'}],kind:'arena',maes:1,hora:cl(S.hr,8,18),clima:'claro',end(w,b,fl){cur=i;S.hp=Math.max(h0*.7,maxHp()*.3);if(w){S.est=S.est||{};S.est.maesR15=1;maesTit15();if(!S.bag.includes('u_maestra15')&&!Object.values(S.eq).includes('u_maestra15'))S.bag.push('u_maestra15');S.fama+=10;gainXp(120);snd('sube');save();return show('El Maestro','Revancha ganada',`<p class="lead">El viejo baja la guardia y asiente, por fin.</p><p>«Ya no te queda nada que aprender de mí.» Desde hoy te llaman <b>${esc(S.name)}</b>.</p><p>Te entrega su arma: <b>Hoja Maestra</b>, una espada única.</p><div class="acts">${bt('volver','Ceñírtela','',0,'go')}</div>`,false)}save();show('Revancha perdida','El maestro',`<p class="lead">«Cinco técnicas no son maestría. Vuelve cuando las lleves en la sangre.»</p><p>Te deja marchar. La revancha sigue en pie.</p><div class="acts">${bt('volver','Tragar saliva','',0,'go')}</div>`,false)}})}
function maestroH(i){return Object.entries(TEC).filter(([k,z])=>z[3]==i&&!S.tec?.[k]).map(([k,z])=>li(`${z[4]}, maestro de armas`,`Enseña <b>${z[0].toLowerCase()}</b>. ${z[1]}. Primero cobra y después te deja intentarlo`,bt('k7m',`Lección (${pl(z[2],'dobla','doblas')})`,k,S.coin<z[2]||S.lvl<3||S.hp<maxHp()*.5,'go'))+(S.lvl<3?'<p class="mute">Solo enseña a gente de nivel 3 o más.</p>':'')).join('')}
{const v=plazaMas;plazaMas=function(i){let r=v(i);const enC=(TW[i].k=='c'&&S.tw[i].o!='jugador'||S.tw[i].o=='jugador');if(enC)r+=maestroH(i);if(enC&&tecCount15()>=5&&!S.est?.maesR15)r+=li('El maestro de armas','«Cinco técnicas llevas. Ya es hora de ver si son tuyas.» Te reta a una revancha en la arena.',bt('k7r','Aceptar la revancha',''+i,0,'go'));return r}}
let kMaes15=null;
function leccion(k){const z=TEC[k],i=cur;S.coin-=z[2];const h0=S.hp;kMaes15=k;closeP();startBattle({tipo:'arena',mine:[{a:{},f:'jugador'}],foe:[{a:{[z[5]]:{n:1,h:0,xp:0}},f:NAC.includes(S.tw[i].o)?S.tw[i].o:'libre'}],kind:'arena',maes:1,hora:cl(S.hr,8,18),clima:'claro',end(w,b,fl){cur=i;S.hp=Math.max(h0*.7,maxHp()*.3);if(w){(S.tec=S.tec||{})[k]=1;S.ultTec15=k;S.fama+=2;gainXp(60);snd('sube');if(tecCount15()>=4&&!S.est?.maes4v){S.est=S.est||{};S.est.maes4v=1;aviso('Maestro consumado: cuatro técnicas. Tus golpes cargados pegan un 8 % más.')}if(tecCount15()>=8&&!S.est?.maes8v15){S.est=S.est||{};S.est.maes8v15=1;aviso('Maestría plena: las ocho técnicas.');snd('campana',.5);snd('sube',.6)}save();return show(z[0],z[4],`<p class="lead">«Otra vez. Otra vez. Otra vez. Ya.» Eso es todo lo que dice, y es bastante.</p><p>Has aprendido <b>${z[0].toLowerCase()}</b>. ${z[1]}.</p><p><b>Cuándo y con qué:</b> ${TEC7U[k]}</p><div class="acts">${bt('volver','Dar las gracias','',0,'go')}</div>`,false)}S.tef=S.tef||{};S.tef[k]=(S.tef[k]||0)+1;S.coin+=Math.round(z[2]*.7);save();show('Lección a medias',z[4],`<p class="lead">«Hoy no. Vuelve cuando te hayas enfadado menos.»</p><p>Te devuelve parte del dinero. Gánale en el patio y te enseñará el resto.</p><div class="acts">${bt('volver','Recoger los dientes','',0,'go')}</div>`,false)}})}
/* quien enseña sabe más que quien aprende */
{const v=startBattle;startBattle=function(o){const r=v(o);if(o.maes&&B&&!B.ma7){B.ma7=1;const m=B.u.find(u=>u.side),q={facil:1.3,normal:1.8,real:2.3,dura:2.7}[OPT.dif]*(1+S.lvl*.025);if(m){m.hp=m.max=Math.max(m.max,105)*q;m.dmg*=1.05+S.lvl*.012;m.per=Math.max(m.per||0,1.25);m.spd*=1.06;m.fat=100}}if(o.maes&&B&&kMaes15){B._kMaes15=kMaes15;kMaes15=null}return r}}
const tecH=()=>`<h3>Lo que te han enseñado</h3>${S?.est?.maesR15?'<p><b>«'+esc(S.name||'Maestro')+'»</b> — los maestros te reconocen.</p>':''}<p>${Object.keys(TEC).filter(k=>S.tec?.[k]).map(k=>`<b>${TEC[k][0]}</b>: ${TEC[k][1].toLowerCase()} <span class="mute">${TEC7U[k]}</span>`).join('. ')||'Nada todavía. Hay maestros de armas en ocho ciudades, y cada uno guarda un solo secreto'}.</p><p class="mute">Maestría: ${tecCount15()}/8${tecCount15()>=4?' · Maestro consumado: golpes cargados +8 %':''}${S?.est?.maesR15?' · Sello completo':''}.</p>`;

/* ---------- golpes enlazados ---------- */
const enl=u=>u.cT>B.t?Math.min(3,u.cN||0):0;
{const v=drawBattle;drawBattle=function(dt){v(dt);if(!B||B.v3)return;const u=P;if(!u||u.dead)return;const n=enl(u);if(n>0&&u.cT>B.t){const sx=(u.x-cam.x)*Z+W/2,sy=(u.y-cam.y)*Z+HV/2;const t=n>=2?'¡Tercero: cambia de golpe!':'Cadena 1/3';cx.save();cx.font=`bold ${Math.round(13*Z)}px serif`;cx.textAlign='center';cx.fillStyle=n>=2?'rgba(255,212,90,.95)':'rgba(255,226,160,.9)';cx.fillText(t,sx,sy-52*Z);cx.restore()}const nc=tecCount15();if(nc>0){const sx=(u.x-cam.x)*Z+W/2,sy=(u.y-cam.y)*Z+HV/2,cx0=cx;cx0.save();cx0.strokeStyle=nc>=8?'rgba(255,232,120,.95)':'rgba(255,212,90,.7)';cx0.lineWidth=(nc>=8?3:2)*Z;cx0.beginPath();cx0.arc(sx,sy,(u.m?46:34)*Z,0,TAU*nc/8);cx0.stroke();cx0.fillStyle='rgba(255,236,200,.9)';cx0.font=`bold ${Math.round(9*Z)}px serif`;cx0.textAlign='center';const lt15=lastTec15();cx0.fillText(`${nc}/8${lt15?' · '+TEC[lt15][0]:''}`,sx,sy-(u.m?58:46)*Z);cx0.restore()}}}
{const v=daGolpe;daGolpe=function(u,d,reach,arc,max,q={}){if(u.pl&&q.dir){const n=enl(u),lz=q.dir=='p'&&u.cD=='p'&&g(S.eq.arma)?.dt=='p',ot=u.cD!=q.dir||lz;u.cM=n&&ot?1+n*(lz?.07:.12):1;u.cP=q.dir;u.cH=0;if(tecN('ronda')&&u.rep>B.t&&q.dir!='p'&&!u.hor){arc=TAU;max=7;letra(u,'¡En ronda!','#ffe2a0')}if(n==3&&ot)q=Object.assign({},q,{rom:(q.rom||1)*1.7})}return v(u,d,reach,arc,max,q)}}
{const v=dmgTo;dmgTo=function(e,raw,from,q={}){if(!B||B.over||e.dead)return v(e,raw,from,q);
 if(from.pl&&!q.fle&&q.dir){raw*=from.cM||1;if(tecCount15()>=4)raw*=1.08;if(q.dir=='p'&&tecN('media')&&!from.hor&&e.arm>5)raw*=1+Math.min(.55,e.arm*.026)}
 if(q.fle&&!e.pl){/* detrás de un mantelete no se ve el sol, ni las flechas */if(!(e.k&&T[e.k].con=='cubre'))for(const o of B.u)if(o.side==e.side&&!o.dead&&o.k&&T[o.k].con=='cubre'&&!o.rout&&hyp(o.x-e.x,o.y-e.y)<120){if(rnd()<.5){snd('clava',vol(e));return false}break}}
 if(from.k&&e.pl&&T[from.k].con=='cal'&&!q.fle&&e.blk>0&&!(e.blk<.22)){e.blk=0;e.stun=Math.max(e.stun,.4);vinet=1;letra(e,'¡Cal en los ojos!','#fff3df')}
 const rp=from.pl&&from.rep>B.t,preH15=from?.hueco||0,r=v(e,raw,from,q);
 if(e.pl&&from&&from.k&&!q.fle&&!q.pat&&(from.hueco||0)>B.t&&preH15<=B.t){const g15=tecN('guardia');letra(e,g15?'¡Guardia de la torre!':'¡Parada maestra!','#ffe2a0');snd('campana',.35);e.sta=Math.min(e.smax||100,(e.sta||0)+(g15?14:8));if(g15)B.shake=Math.max(B.shake||0,3);masIm(6)}
  if(from.pl&&r&&q.dir&&!q.fle&&!from.cH){from.cH=1;const n=enl(from),lz=q.dir=='p'&&from.cD=='p'&&g(S.eq.arma)?.dt=='p';from.cN=n&&(from.cD!=q.dir||lz)?Math.min(3,n+1):1;from.cD=q.dir;from.cT=B.t+2.4;if(from.cN>1){if(from.cN==3){letra(from,'¡TRES SEGUIDOS!','#ffd45a');snd('acero',.9);snd('golpe',.7);B.shake=Math.max(B.shake||0,4);if(S?.est&&!S.est.en7v3){S.est.en7v3=1;aviso('Tres seguidos: tres golpes distintos y el último pega con más fuerza.')}}else{letra(from,'¡Enlazas! 2/3','#ffe2a0');if(S?.est&&!S.est.en7v){S.est.en7v=1;aviso('Enlaza golpes: cambia de dirección (lado, arriba o estocada) antes de que se apague la cadena.')}}from.sta=Math.min(from.smax,from.sta+4*from.cN);if(from.cN==3){B.t3g=(B.t3g||0)+1;masIm(8)}}} if(from.pl&&r&&!q.fle&&!e.dead&&!e.pl){if(rp&&tecN('mano')&&!e.man){e.man=1;e.dmg*=.5;letra(e,'¡Le abres la mano!','#ffd98a')}if(tecN('pomo')&&q.dir&&raw>g(S.eq.arma).dmg*1.15&&!e.m&&hyp(e.x-from.x,e.y-from.y)<52*B.E.al&&!((e.pom||0)>B.t)){e.pom=B.t+4;e.stun=Math.max(e.stun,.85);letra(e,'¡Pomo!','#ffd98a')}}
  if(e.pl&&r&&!q.fle&&raw>8){if((e.cN||0)>1&&e.cT>B.t)letra(e,'Cadena rota','#d8b090');e.cN=0;}
 if(r&&from.k&&T[from.k].con=='roba'&&e.pl&&!q.fle&&!B.o.quick&&S.coin>20&&!from.rob){const n=Math.min(60,Math.ceil(S.coin*.05));S.coin-=n;from.rob=n;from.rout=1;from.st='idle';letra(e,`¡Te corta la bolsa: ${pl(n,'dobla','doblas')}!`,'#ff9d86');snd('moneda')}
 return r}}
{const v=ACC.patada;ACC.patada=function(){const u=P;if(!B||!u||u.dead||u.hor||u.stun>0||!tecN('derribo')||(u.pk||0)>B.t||u.sta<14)return v();const e=foesOf(u).find(e=>e.k&&!e.m&&e.stun>=.28&&!((e.dbo||0)>B.t)&&hyp(e.x-u.x,e.y-u.y)<62*B.E.al&&Math.abs(adiff(Math.atan2(e.y-u.y,e.x-u.x),u.a))<.9);v();if(e&&!e.dead){const j=T[e.k].jefe;e.dbo=B.t+(j?14:7);e.stun=Math.max(e.stun,j?1.4:2.3);e.st='idle';dmgTo(e,16,u,{pat:1,dt:'g'});letra(e,'¡Al suelo!','#ffd98a');if(!e.dead)e.stun=Math.max(e.stun,j?1.4:2.3)}}}
{const v=player3;player3=function(u,dt){if(tecN('guardia')&&u.blk>0&&u.blk<.22)u.blk=Math.max(.001,u.blk-dt*.32);if(tecN('suelta')&&u.bow&&u.hold>0&&ptr.l)u.hold+=dt*.34;if(tecN('clavar')&&u.blk>0&&!u.hor&&!u.bow&&g(S.eq.arma)?.dt=='p'&&!((u.cla||0)>B.t))for(const e of foesOf(u)){const d=hyp(e.x-u.x,e.y-u.y);if(d>u.reach+46)continue;if(e.m&&hyp(e.vx,e.vy)>150&&Math.abs(adiff(Math.atan2(e.y-u.y,e.x-u.x),u.a))<.8){u.cla=B.t+1.1;u.sta=Math.max(0,u.sta-9);e.tr=B.t+1.7;dmgTo(e,g(S.eq.arma).dmg*2.1,u,{dt:'p',ac:1,hz:.8});if(!e.dead){e.vx*=.15;e.vy*=.15;e.stun=Math.max(e.stun,.8)}letra(e,'¡Clavado!','#ffd98a');B.shake=8;break}}return v(u,dt)}}

/* ---------- capitanes de ala ---------- */
const ALA={inf:['Infantería','Aguanta en línea y no persigue; si vienen caballos, cierra el muro'],arc:['Tiradores','Cede terreno cuando se le echan encima y vuelve a su sitio'],cab:['Caballería','Busca el costado y no carga hasta que las líneas se han trabado']};
const capA=()=>S?.cap7||{},capV=g0=>{const k=capA()[g0];return k&&B?.u.find(u=>u.k=='h_'+k&&!u.dead&&!u.rout)};
function capH(){const L=heroes().filter(k=>k!='escud');if(!L.length)return'';return'<h3>Capitanes de ala</h3><p>Un capitán hace que su gente pegue un 7 % más y se asuste menos. Si no das órdenes, las da él.</p>'+Object.entries(ALA).map(([a,z])=>li(z[0],`${z[1]}. Manda: <b>${capA()[a]?CO[capA()[a]].n:'nadie'}</b>`,[...L.filter(k=>capA()[a]!=k).slice(0,6).map(k=>bt('k7c',CO[k].n.replace('Fray ','').split(' ')[0],a+','+k)),capA()[a]?bt('k7c','Nadie',a+','):''].join(''))).join('')}
function capT(){if(B.sim||B.o.quick||!S?.cap7||P.side||['arena','instruccion','guarida'].includes(B.tp)||B.wall)return;const E=B.u.filter(u=>u.side&&!u.dead&&!u.rout);if(!E.length)return;
 for(const a in ALA){const c=capV(a);if(!c)continue;for(const u of B.u)if(!u.side&&!u.dead&&u.g==a&&!u.pl&&!u.cp7){u.cp7=1;u.dmg*=1.07;u.mie=(u.mie||0)-8}if((B.om7?.[a]||0)>B.t)continue;const q=B.grp[0][a],L=B.u.filter(u=>!u.side&&!u.dead&&!u.rout&&!u.pl&&u.g==a);if(!L.length)continue;let x=0,y=0;for(const u of L){x+=u.x;y+=u.y}x/=L.length;y/=L.length;const cer=(X,Y)=>E.reduce((m,e)=>{const d=hyp(e.x-X,e.y-Y);return d<m[0]?[d,e]:m},[1e9,null]),[d,e]=cer(x,y),f=B.E.fd,ord=(o,X,Y)=>{if(q.o!=o)pinta7=1;q.o=o;if(X!=null){q.x=cl(X,60,B.w-60);q.y=cl(Y,90,B.h-60)}};let pinta7=0;
  if(a=='inf'){const cb=E.filter(u=>u.m).length;if(q.o=='cargar'&&d>520*f)ord('avanzar',x,y);const w=cb>E.length*.4&&d<900*f?'muro':q.f=='muro'&&q.c7?'linea':null;if(w&&q.f!=w){q.f=w;q.c7=w=='muro';pinta7=1}}
  if(a=='arc'){if(d<190*f){const b=Math.atan2(y-e.y,x-e.x);ord('aguantar',x+Math.cos(b)*260*f,y+Math.sin(b)*260*f);B.a7=B.t+6}else if(q.o=='cargar'||!((B.a7||0)>B.t)&&d>620*f)ord('avanzar',x,y)}
  if(a=='cab'){const I=E.filter(u=>!u.m),tr=B.u.filter(u=>!u.side&&!u.dead&&u.g=='inf'&&u.tg&&hyp(u.x-u.tg.x,u.y-u.tg.y)<150).length;let ex=0,ey=0;const M=I.length?I:E;for(const u of M){ex+=u.x;ey+=u.y}ex/=M.length;ey/=M.length;if(tr>=3||d<240*f||B.t>75||q.c7g){q.c7g=1;ord('cargar')}else{const b=Math.atan2(y-ey,x-ex),s=(q.s7??=y<ey?-1:1),t=B.t<4?0:1;ord('aguantar',ex+Math.cos(b+s*.9)*560*f*(t||1.4),ey+Math.sin(b+s*.9)*560*f*(t||1.4))}}
  if(pinta7)pintaOrd()}}
{const v=ACC.orden;ACC.orden=function(o){if(B){const L=B.sel=='todos'?['inf','arc','cab']:[B.sel];B.om7=B.om7||{};for(const k of L)B.om7[k]=B.t+40}return v(o)}}

/* ---------- gente nueva ---------- */
Object.assign(T,{
 terco:{n:'Curtido',hp:104,dmg:30,dt:'g',arm:9,spd:98,reach:62,cd:1,p:5.4,sal:9,cu:140,bl:.25,per:.95,con:'terco',k:{t:'cuero',h:0,w:'maza',barba:'#4a3324'}},
 arcofuego:{n:'Arquero de pez',hp:58,dmg:14,dt:'c',arm:3,spd:104,reach:48,cd:1.9,p:4.8,sal:9,cu:110,rng:640,am:14,pr:'flecha',per:.95,con:'incendia',k:{t:'cuero',h:0,w:'arco',capa:'#3a2a20'}},
 mantelete:{n:'Portamantelete',hp:108,dmg:20,dt:'c',arm:12,spd:84,reach:56,cd:1.2,p:4.6,sal:8,cu:120,es:260,bl:.75,per:.9,con:'cubre',k:{t:'malla',h:1,w:'espada',s:'paves'}},
 cortabolsas:{n:'Cortabolsas',hp:56,dmg:20,dt:'c',arm:2,spd:134,reach:48,cd:.7,p:2.6,bl:.1,per:.95,con:'roba',k:{t:'tela',h:0,w:'daga',tin:'#5a4a3a'}},
 jurado:{n:'Hermano jurado',hp:112,dmg:35,dt:'c',arm:14,spd:102,reach:68,cd:.9,p:6.2,sal:12,cu:180,es:90,bl:.5,per:1.05,con:'jura',k:{t:'malla',h:2,w:'espada',s:'redondo',capa:'#e8e0cc'}},
 cornetero:{n:'Tañedor de cuerno',hp:92,dmg:22,dt:'c',arm:10,spd:96,reach:58,cd:1.1,p:5.2,sal:9,bl:.35,per:.9,con:'cuerno',k:{t:'malla',h:2,w:'espada',capa:'#8d2b2b'}},
 calero:{n:'Calero',hp:84,dmg:24,dt:'g',arm:5,spd:102,reach:56,cd:.95,p:4.2,bl:.15,per:.9,con:'cal',k:{t:'tela',h:-1,w:'maza',tin:'#d8d0bf',capa:'#b9b1a0'}},
 catafracto:{n:'Catafracto',hp:150,dmg:44,dt:'p',arm:21,spd:196,reach:104,cd:1.15,p:11,sal:20,cu:320,m:170,bl:.3,per:1,con:'arrolla',k:{t:'laminas',h:2,w:'lanza',b:1,co:2,capa:'#4a4f57'}},
 j_salinero:jefeT('Bastián Salinero',{hp:270,dmg:44,dt:'g',arm:14,spd:104,reach:70,con:'terco',p:13},{t:'cuero',h:-1,w:'maza',barba:'#d8d0bf',capa:'#b9b1a0'}),
 j_pregonera:jefeT('Guiomar Pregonera',{hp:235,dmg:36,arm:14,spd:104,reach:64,con:'cuerno',p:13},{t:'malla',h:0,w:'espada',mujer:1,pelo:'#6b2f1c',capa:'#8d2b2b'}),
 j_calera:jefeT('Oria la Calera',{hp:225,dmg:40,dt:'g',arm:9,spd:120,reach:62,cd:.7,con:'cal',per:1.15,p:12},{t:'tela',h:-1,w:'maza',mujer:1,pelo:'#e8e0cc',tin:'#d8d0bf',capa:'#efe9dc'}),
 j_ultimo:jefeT('El Último Catafracto',{hp:310,dmg:52,dt:'p',arm:24,spd:205,reach:108,cd:1.05,m:240,con:'arrolla',p:17},{t:'laminas',h:3,w:'lanza',b:1,co:2,capa:'#22262c'})});
Object.assign(INFO,{terco:'cae una vez y se levanta con más ganas',arcofuego:'donde clava la flecha, a veces arde el suelo',mantelete:'quien esté a su lado casi no recibe flechas',cortabolsas:'un toque y echa a correr con tu dinero; si lo tumbas, lo recuperas',jurado:'si cae su hermano, el que queda pega mucho más',cornetero:'si le dejas soplar, llegan cuatro más',calero:'si te cubres mucho rato, te echa cal a los ojos',catafracto:'su carga tumba a cualquiera que no lleve pica'});
Object.assign(G,{u_salmuera:{n:'Salmuera',s:'arma',dmg:58,dt:'g',reach:72,cd:.62,arc:1.8,pr:2900,w:'maza',st:11,uni:1,rom:1.8},u_pregon:{n:'El Pregón',s:'arma',dmg:50,dt:'c',reach:78,cd:.42,arc:2,pr:2900,w:'espada',st:8,uni:1},u_calera:{n:'Manto de la Calera',s:'cuerpo',v:28,pr:3000,t:'cuero',uni:1},u_ultima:{n:'La Última Lanza',s:'arma',dmg:66,dt:'p',reach:140,cd:.7,arc:.6,pr:3300,w:'lanza',st:11,uni:1}});
Object.assign(JEFES,{salinero:{l:'lo han matado tres veces, según se cuente',u:'u_salmuera',a:{terco:.4,bandido:.3,hondero:.15}},pregonera:{l:'anuncia sus robos la víspera, en la plaza, con tambor',u:'u_pregon',a:{cornetero:.12,cortabolsas:.35,bandido:.35}},calera:{l:'vende cal para los muertos y también se ocupa de lo otro',u:'u_calera',a:{calero:.45,degollador:.2,bandido:.2}},ultimo:{l:'su regimiento murió hace cien años y él sigue de guardia',u:'u_ultima',a:{catafracto:.45,jurado:.3}}});
PROPIA.garza.push('jurado','cornetero');PROPIA.ocre.push('mantelete','arcofuego');PROPIA.espino.push('terco');PROPIA.jarl.push('terco','jurado');PROPIA.kanato.push('catafracto','arcofuego');PROPIA.balanza.push('calero');PROPIA.libre?.push('mantelete');
T.guardia.up?.push('jurado');T.infante.up?.push('terco','mantelete');T.sargento.up?.push('catafracto');T.arquero.up?.push('arcofuego');
BANDAS.push(['Cortadores de bolsas',3,{cortabolsas:.4}],['Salineros sin amo',9,{terco:.35}],['Los de la calera',12,{calero:.4,degollador:.1}],['Quemadores de pajares',15,{arcofuego:.3}],['Los que se juraron',19,{jurado:.4}],['Mesnada de cuerno',22,{cornetero:.08,quebrantahuesos:.25,mantelete:.12}],['Guardia de nadie',28,{catafracto:.3,jurado:.2}]);
{const v=refFx;refFx=(f,d)=>{const q=v(f,d);if(d>.2){if(f=='garza'){q.jurado=1+d*3;if(d>.35)q.cornetero=1}if(f=='ocre'){q.mantelete=1+d*3;q.arcofuego=1+d*2}if(f=='espino')q.terco=1+d*4;if(f=='jarl'){q.terco=d*3;q.jurado=d*2}if(f=='kanato'&&d>.4)q.catafracto=d*3.5}return q}}
/* cada maña, su momento */
{const v=die;die=function(e,from){if(e.dead||!B)return v(e,from);const c=e.k&&T[e.k].con;if(c=='terco'&&!e.ter&&!e.rout){e.ter=1;e.hp=e.max*.38;e.her=null;e.stun=.7;e.dmg*=1.18;letra(e,'¡Todavía no!','#ff9d86');snd('arenga',vol(e)*.5);return}v(e,from);if(!e.dead)return;if(e.rob){S.coin+=e.rob;letra(e,`Recuperas ${pl(e.rob,'dobla','doblas')}`,'#ffd98a');e.rob=0}
 if(c=='jura'){let b=null,m=520*B.E.fd;for(const o of B.u)if(o.k==e.k&&o.side==e.side&&!o.dead&&!o.jur){const d=hyp(o.x-e.x,o.y-e.y);if(d<m){m=d;b=o}}if(b){b.jur=1;b.dmg*=1.38;b.hp=Math.min(b.max,b.hp+35);b.rout=0;b.mie=-40;letra(b,'¡Hermano!','#ff9d86')}}}}

/* ---------- golpe de brecha (noche de los pozos) ---------- */
let bre15={t:0,listo:0,boom:0,gx:0,gy:0,cd:0,av:0};
function brecha15(){
  if(!B||!B.ns||!B.wall?.gaps||!P||P.dead||B.over)return null;
  const w=B.wall,gr=(B.v3?72:52);
  for(const q of w.gaps){
    const c=(q[0]+q[1])/2;
    if(Math.abs(P.x-w.x)<gr+30&&P.y>q[0]-10&&P.y<q[1]+10)return {x:w.x+(w.def?-40:40),y:c,g:q};
  }
  return null;
}
function golpeBrecha15(g){
  if(!B||!P)return;
  const L=foesOf(P).filter(e=>!e.dead&&!e.rout&&!e.m).map(e=>[hyp(e.x-g.x,e.y-g.y),e]).sort((a,b)=>a[0]-b[0]).slice(0,3);
  for(const [d,e] of L){
    const a=Math.atan2(e.y-g.y,e.x-g.x),f=520;
    e.vx+=Math.cos(a)*f;e.vy+=Math.sin(a)*f;
    e.stun=Math.max(e.stun,.75);e.rout&&0;
    dmgTo(e,18+S.lvl*2,P,{dt:'g',pat:1});
    if(!e.dead)letra(e,'¡Atrás!','#ffd98a');
  }
  B.shake=Math.max(B.shake,10);
  snd('golpe',.9);snd('madera',.7);
  letra(P,'¡Golpe de brecha!','#ffe2a0');
  aviso('Golpe de brecha: tres enemigos fuera.');
  bre15.boom=B.t+1.1;bre15.cd=B.t+10;bre15.t=0;bre15.listo=0;bre15.av=0;
}
{const v=startBattle;startBattle=function(o){bre15={t:0,listo:0,boom:0,gx:0,gy:0,cd:0,av:0};if(window.V3)V3.bre15=null;return v(o)}}
{const v=battleTick;battleTick=function(dt){const b=B;v(dt);if(!B||B!=b||B.over||!B.ns)return;
  const g=brecha15();
  if(g){bre15.gx=g.x;bre15.gy=g.y;
    if((bre15.cd||0)<=B.t){bre15.t=Math.min(8,bre15.t+dt);
      if(bre15.t>=4&&!bre15.av){bre15.av=1;aviso('Aguanta la brecha: 4 segundos más para el golpe.');snd('acero',.35)}
      if(bre15.t>=8){golpeBrecha15(g)}}
  }else{bre15.t=Math.max(0,bre15.t-dt*1.5);if(!g)bre15.av=0}
}}
{const v=drawBattle;drawBattle=function(dt){v(dt);if(!B||B.v3||!B.ns||!B.wall?.gaps)return;
  const g=brecha15(),act=g||bre15.t>0.2; if(!act)return;
  const x=bre15.gx||g?.x,y=bre15.gy||g?.y;if(x==null)return;
  const sx=(x-cam.x)*Z+W/2,sy=(y-cam.y)*Z+HV/2,p=cl(bre15.t/8,0,1),R0=58*Z;
  cx.save();cx.translate(sx,sy);
  if((bre15.boom||0)>B.t){const k=(bre15.boom-B.t)/1.1;cx.strokeStyle=`rgba(255,220,140,${.25+k*.35})`;cx.lineWidth=4*Z;cx.beginPath();cx.arc(0,0,R0*(1.8-k*.8),0,TAU);cx.stroke()}
  cx.strokeStyle=g?`rgba(255,226,160,${.35+p*.45})`:'rgba(255,226,160,.18)';cx.lineWidth=3*Z;cx.setLineDash([8*Z,6*Z]);cx.beginPath();cx.arc(0,0,R0,0,TAU);cx.stroke();cx.setLineDash([]);
  if(p>0&&p<1){cx.strokeStyle='rgba(255,210,120,.9)';cx.lineWidth=4*Z;cx.beginPath();cx.arc(0,0,R0+8*Z,-Math.PI/2,-Math.PI/2+TAU*p);cx.stroke()}
  if(g&&p<1){cx.fillStyle='rgba(255,236,200,.92)';cx.font=`${Math.round(11*Z)}px serif`;cx.textAlign='center';cx.fillText(`Aguanta ${Math.max(1,Math.ceil(8-bre15.t))}s`,0,-R0-10*Z)}
  else if(p>=1&&g){cx.fillStyle='rgba(255,226,160,.95)';cx.font=`bold ${Math.round(12*Z)}px serif`;cx.textAlign='center';cx.fillText('¡GOLPE LISTO!',0,-R0-10*Z)}
  cx.restore();
}}
{const v=batalla3D; if(typeof batalla3D=='function'){batalla3D=function(dt){v(dt);if(!B||!B.ns||!B.wall?.gaps||!window.V3?.bat)return;const g=brecha15();const act=g||bre15.t>.2||((bre15.boom||0)>B.t);if(!V3.bre15&&!act)return;const x=bre15.gx||(g&&g.x),y=bre15.gy||(g&&g.y);if(x==null){if(V3.bre15)V3.bre15.visible=false;return}const p=cl(bre15.t/8,0,1),bo=(bre15.boom||0)>B.t;const r=V3.bat.R.ring||(V3.bat.R.ring=new THREE.RingGeometry(.7,1,40));if(!V3.bre15){const m=new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.55,side:2,depthWrite:false});const s=new THREE.Mesh(r,m);s.rotation.x=-Math.PI/2;s.renderOrder=5;V3.bat.gr.add(s);V3.bre15=s}const s=V3.bre15;s.visible=!!act;s.position.set(pX(x),V3.bat.T.ay(pX(x),pZ(y))+.35,pZ(y));s.scale.setScalar(70*(bo?1.5:(.9+p*.4)));s.material.opacity=bo?.75:(g?.25+p*.35:.1);}}}
addEventListener('load',()=>{try{if(typeof alActo=='function')alActo((id,ns)=>{bre15.t=0;bre15.listo=0;bre15.boom=0;bre15.av=0;bre15.cd=0});}catch(e){}});
{const v=efectoP;efectoP=function(a,e){v(a,e);const k=a.by?.k;if(k&&T[k]?.con=='incendia'&&a.q=='flecha'&&rnd()<.24&&!(B.fue?.length>9))arde(a.x,a.y,a.s)}}
function manas7(){for(const u of B.u){if(u.dead||!u.k||u.rout)continue;const c=T[u.k].con;if(c=='cuerno'){const j=T[u.k].jefe;if((u.cue||0)<(j?3:1)&&B.t>(u.cuT??=B.t+R(7,13))&&!(u.stun>0)&&u.tg){u.cue=(u.cue||0)+1;u.cuT=B.t+34;u.stun=1.1;snd('cuerno',.8);letra(u,'¡A mí!','#ff9d86');if(u.side)aviso('Suena un cuerno: les llega gente. Quien lo toca no puede defenderse');const L=u.side?(j?['bandido','bandido','cortabolsas','quebrantahuesos']:['infante','infante','guardia','infante']):['leva','leva','infante'];for(const k of L)if(B.u.filter(o=>o.side==u.side&&!o.dead).length<70)alta([k,u.f,0],u.side,u.side?B.w-24+B.mg*.9:24-B.mg*.9,cl(u.y+R(-200,200),100,B.h-60),1)}}
  else if(c=='arrolla'&&u.m&&hyp(u.vx,u.vy)>125*B.E.fq){u.stun=Math.min(u.stun,.05);for(const e of B.u)if(e.side!=u.side&&!e.dead&&!e.m&&!e.hor&&hyp(e.x-u.x,e.y-u.y)<40&&!((e.arr7||0)>B.t)&&!(e.k&&T[e.k].ac)){e.arr7=B.t+4;e.stun=Math.max(e.stun,e.pl?.65:1.2);dmgTo(e,11,u,{dt:'g',pat:1});if(e.pl)letra(e,'¡Te arrolla!','#ff9d86')}}}}
{const v=battleTick;battleTick=function(dt){const b=B;v(dt);if(!B||B!=b||B.over)return;if((B.t7=(B.t7||0)-dt)<0){B.t7=.35;manas7();if((B.t7c=(B.t7c||0)+1)%4==0)capT()}if(B._kMaes15&&B.t>1.2&&!B._kMaes15v){B._kMaes15v=1;const k=B._kMaes15,z=TEC[k];if(z){aviso('Lección: '+z[0].toLowerCase()+'. '+TEC7U[k]);if(P)letra(P,'¡A la lección!','#ffe2a0');const m=B.u.find(u=>u.side&&!u.dead);if(m)letra(m,'¡Mírame bien!','#ffd98a')}}if(B.do7){for(const u of B.do7);if(B.t<9&&(B.t7d=(B.t7d||0)-dt)<0){B.t7d=1;const u=B.u.find(u=>u.do&&u.stun<=0&&!u.dead);if(u){letra(u,pick(['¡A las armas!','¡Las botas!','¿Quién va?']),'#ffe2a0');u.do=0}}}}}
Object.assign(X,{k7m(k){if(!TEC[k]||S.coin<TEC[k][2]||S.lvl<3)return;leccion(k)},k7c(v){const[a,k]=v.split(',');S.cap7=Object.assign({},capA());for(const z in S.cap7)if(S.cap7[z]==k)delete S.cap7[z];if(k)S.cap7[a]=k;else delete S.cap7[a];save();pComp()},k7r(i){if(tecCount15()<5||S?.est?.maesR15)return;retoMaestro15(+i)}});
{const v=goMap;goMap=function(){v();maesTit15()}}
{const v=newState;newState=function(f){const r=v(f);maesTit15();return r}}
HZ.push(['tec7','Ocho maestros','Aprende cuatro técnicas de los maestros de armas',()=>Object.keys(S.tec||{}).length>=4,14,1],['enl7','Tres seguidos','Enlaza tres golpes distintos cinco veces',()=>(S.est.en7||0)>=5,8]);
{const v=victoria;victoria=function(fp,foe,b,ex={}){S.est.en7=(S.est.en7||0)+(b.t3g||0);return v(fp,foe,b,ex)}}
