/* Comprobador automático. NO TOCAR. Actúa solo si la dirección acaba en #prueba, #foto-mapa, #foto-inicio o #foto-batalla */
if(/^#(prueba|foto-)/.test(location.hash)){
 const H=location.hash,FO=H.startsWith('#foto-'),E=[],V=[],t0=Date.now();
 addEventListener('error',e=>E.push((e.message||'no carga '+((e.target||{}).src||(e.target||{}).href))+' @ '+(e.filename||'').split('/').pop()+':'+(e.lineno||0)),true);
 addEventListener('unhandledrejection',e=>E.push('promesa: '+((e.reason&&e.reason.message)||e.reason)));
 const pausa=ms=>new Promise(r=>setTimeout(r,ms));
 const espera=async(f,q,ms)=>{const t=Date.now();while(!f()){if(Date.now()-t>ms)throw Error('no llega a: '+q);await pausa(200)}};
 const pulsa=s=>{const b=document.querySelector(s);if(!b)throw Error('falta el botón '+s);b.click()};
 const fin=(ok,q)=>{const p=document.createElement('pre');p.id='resultado-prueba';p.textContent='\nRESULTADO '+(ok?'BIEN':'FALLO')+' - '+q+'\n'+V.map(x=>'PASO '+x).join('\n')+'\n'+E.slice(0,12).map(x=>'ERROR '+x).join('\n')+'\nFIN-PRUEBA\n';document.body.innerHTML='';document.body.appendChild(p)};
 const menu=()=>espera(()=>{const m=document.querySelector('#menu');return m&&!m.hidden},'menú',100000);
 /* hace avanzar el combate de verdad, sin depender de lo rápido que vaya el ordenador */
 const juega=async seg=>{const b=B;if(!b)return;b.dep=0;const h=b.t+seg;const d=drawBattle;drawBattle=()=>{};/* sin dibujar va mucho más rápido; al final se dibuja de verdad */try{for(let i=0;i<seg*60&&B==b&&!b.over&&b.t<h;i++){battleTick(.033);if(i%60==59)await pausa(0)}}finally{drawBattle=d}await pausa(300)};
 const ganar=async()=>{await pausa(2500);if(B)endBattle(true,false);await espera(()=>!B,'fin de batalla',15000);await pausa(500)};
 /* pasa diálogos y batallas del comienzo, sean los que sean, hasta quedarse quieto en el mapa */
 const alMapa=async()=>{let quieto=0,n=0,bat=0;while(quieto<6){if(++n>150)throw Error('la campaña nueva no llega al mapa');if(mode=='batalla'){bat++;await ganar();quieto=0;continue}if(panel){const b=document.querySelector('#pn [data-a=op]:not([disabled])');b?b.click():closeP();quieto=0}else if(mode=='mapa')quieto++;await pausa(300)}return bat};
 (async()=>{let q='menú';try{
  await menu();V.push('menú');
  if(document.querySelector('#menu [data-a=noche]')&&(!FO||H.startsWith('#foto-noche'))){q='la noche de los pozos';pulsa('#menu [data-a=noche]');await espera(()=>mode=='batalla'&&B?.ns,'la noche de los pozos',90000);const hasta=FO?+H.slice(-1)||0:4;if(FO)await pausa(5000);else await juega(6);for(let i=0;i<hasta&&B&&!B.over;i++){pasaActo();q='la noche, acto '+B.ns.id;if(FO)await pausa(4000);else await juega(6)}if(!FO&&(!B||B.ns.id!='amanece'))throw Error('la noche no llega al último acto');V.push('la noche de los pozos, cinco actos');if(FO)return;await ganar();if(panel)closeP();await pausa(500)}
  if(!FO||H=='#foto-batalla'){q='batalla a medida';pulsa('#menu [data-a=rapida]');await pausa(300);pulsa('#pn [data-v="tam,corta"]');await pausa(200);pulsa('#pn [data-a=qgo]');await espera(()=>mode=='batalla','batalla a medida',20000);if(FO)await pausa(6000);else await juega(25);if(!FO&&B&&V3?.esc){/* fugas: dibujar no puede ir dejando objetos en la escena, porque el juego va cada vez más lento */q='dibujar sin dejar objetos en la escena';const cu=()=>{let n=0;V3.esc.traverse(()=>n++);return n},rr=V3.r.render;V3.r.render=()=>{};try{drawBattle(.03);const a=cu();for(let i=0;i<80&&B;i++)drawBattle(.03);const b=cu();if(b-a>40)throw Error('la escena crece en cada imagen: '+a+' -> '+b)}finally{V3.r.render=rr}}V.push('batalla a medida');if(FO)return;await ganar();if(panel)closeP();await pausa(500)}
  q='campaña nueva';pNew();await pausa(300);pulsa('#pn [data-a=empezar]');await pausa(FO?7000:1500);if(H=='#foto-inicio')return;
  const b=await alMapa();V.push('campaña nueva, '+b+' batallas de comienzo');if(!S||!(S.hist.c>=1))throw Error('la historia no avanza tras el comienzo');
  if(FO){await pausa(3000);return}
  for(const a of ['comp','equipo','diario','guerra','ayuda','ajustes']){q='panel '+a;pulsa('#bar [data-a='+a+']');await pausa(250);if(!panel)throw Error('no se abre el panel '+a);closeP();await pausa(100)}V.push('paneles del mapa');
  /* ciudades, noches y días de campaña: aquí se ven los fallos que no salen en una batalla */
  const cierra=async()=>{for(let i=0;i<20&&(panel||B);i++){if(B){await ganar();continue}const b=document.querySelector('#pn [data-a=op]:not([disabled])');b?b.click():closeP();await pausa(30)}};
  for(let i=0;i<TW.length;i+=2){q='ciudad '+TW[i].n;S.x=TW[i].x;S.y=TW[i].y;cur=i;pTown();await pausa(30);const n=[...document.querySelectorAll('#pn [data-a=tab]')].map(b=>b.dataset.v);for(const v of n){q='ciudad '+TW[i].n+', pestaña '+v;X.tab(v);await pausa(20);for(const z of [...document.querySelectorAll('#pn [data-a=m8f],#pn [data-a=c7f]')].map(b=>[b.dataset.a,b.dataset.v])){q='ciudad '+TW[i].n+', botón '+z[0];X[z[0]](z[1]);await pausa(20);pTown();X.tab(v)}const t=document.querySelector('#pn').innerText;if(/undefined|NaN|\[object/.test(t))throw Error('texto roto en pantalla')}for(const k of ['m8f','c7f'])if(X[k]&&document.querySelector('#pn')){const b=[...document.querySelectorAll('#pn [data-a='+k+']')][0];if(b){q='ciudad '+TW[i].n+', botón '+k;X[k](b.dataset.v);await pausa(20)}}await cierra()}
  V.push('ciudades');
  for(let d=0;d<40;d++){q='pasar el día '+S.day;S.day++;daily();guerraTick(12);guerraTick(12);await cierra();if(!S||mode!='mapa')throw Error('la campaña se corta')}
  V.push('cuarenta días de campaña');
  q='guardar y cargar';save();if(!load(ranura))throw Error('la partida guardada no se puede leer');V.push('guardar y cargar');
  fin(!E.length,E.length?'hay errores de JavaScript':'menú, batalla, campaña nueva, paneles y guardado funcionan');
 }catch(e){E.push(e.message);if(!FO)fin(false,'se rompe en: '+q)}})();
}
