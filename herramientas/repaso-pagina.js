// Recorre el juego entero dentro de la página: batallas, menús, ciudades, días, historia y salida de cada pelea. Lo lanza repaso.js. NO TOCAR.
async()=>{
const rr0=V3.r&&V3.r.render;if(V3.r)V3.r.render=()=>{};/* sin dibujar en la tarjeta va mucho más rápido */

const out=[],vis=new Set(),err=[];window.addEventListener('error',e=>err.push(e.message+' @'+(e.filename||'').split('/').pop()+':'+e.lineno));
const pausa=ms=>new Promise(r=>setTimeout(r,ms));
const raro=(q)=>{const t=(document.getElementById('pn')?.innerText||'')+' '+(document.getElementById('log')?.innerText||'');const m=t.match(/.{0,50}(undefined|NaN|\[object|null|Infinity|\$\{).{0,50}/);if(m)out.push('TEXTO '+q+': '+m[0].replace(/\n/g,' '))};
const hudRaro=q=>{const t=document.getElementById('bh')?.innerText||'',m=t.match(/.{0,40}(undefined|NaN|\[object|Infinity).{0,40}/);if(m)out.push('TEXTO marcador de '+q+': '+m[0].replace(/\n/g,' '))};
const da=async(q,f)=>{const n=err.length;try{await f()}catch(e){out.push('FALLA '+q+': '+e.message+' '+(e.stack||'').split('\n')[1])}await pausa(60);raro(q);for(let i=n;i<err.length;i++)out.push('ERROR '+q+': '+err[i])};
const sim=(seg)=>{const b=B;if(!b)return;b.dep=0;const d=drawBattle;drawBattle=()=>{};const h=b.t+seg;try{for(let i=0;i<seg*40&&B==b&&!b.over&&b.t<h;i++)battleTick(.033)}finally{drawBattle=d}};
const fin=async()=>{if(B){endBattle(true,false);await pausa(150);raro('resultado')}for(let i=0;i<12&&panel;i++){const b=document.querySelector('#pn [data-a=op]:not([disabled])');if(b)b.click();else closeP();await pausa(40)}};
// batallas a medida: todas las combinaciones de tipo y enemigo
for(const tipo of QO.tipo.map(x=>x[0]))for(const ene of QO.ene.map(x=>x[0]))await da('batalla '+tipo+'/'+ene,async()=>{X.rapida();Q0.tipo=tipo;Q0.ene=ene;Q0.tam='corta';X.qgo();await pausa(150);sim(14);drawBattle(.03);if(typeof hudBatalla=='function'){hbT=0;hudBatalla()}hudRaro(tipo);if(B)endBattle(true,false);await pausa(100);closeP()});
out.push('batallas hechas');
for(const a of ['cron','col','coronas','dest'])0;
// menú: todos los botones menos los que ya probamos
for(const b of [...document.querySelectorAll('#menu button')].map(b=>b.dataset.a))if(!['seguir','rapida','noche'].includes(b))await da('menú '+b,async()=>{document.querySelector('#menu [data-a='+b+']').click();await pausa(300);if(B){sim(5);await fin()}if(panel)closeP();if(mode!='titulo'){S=null;inicio()}});
for(let i=0;i<(typeof CRO!='undefined'?CRO.length:0);i++)await da('crónica '+i,async()=>{vaCron(i);await pausa(150);sim(12);if(B)endBattle(true,false);await pausa(100);closeP()});
// campaña
await da('campaña',async()=>{pNew();await pausa(100);document.querySelector('#pn [data-a=empezar]').click();await pausa(600);for(let i=0;i<60&&(B||panel||mode!='mapa');i++){if(B)await fin();else if(panel){const b=document.querySelector('#pn [data-a=op]:not([disabled])');b?b.click():closeP()}await pausa(80)}});
out.push('campaña en modo '+mode+', capítulo '+S?.hist?.c);
S.coin=9000;S.fama=120;S.lvl=8;S.pts=5;S.army=A_({infante:14,arquero:8,guardia:5,jinete:4});
const copia=JSON.stringify(S);
const explora=async(q,abre,prof=1)=>{await da(q,abre);if(!panel)return;const K=[...document.querySelectorAll('#pn button[data-a]')].filter(b=>!b.disabled&&!['cerrar','op'].includes(b.dataset.a)).map(b=>[b.dataset.a,b.dataset.v||'']);for(const[a,v]of K){const k=q.split(' ')[0]+a+(/^(t|tab)/.test(a)?v:'');if(vis.has(k))continue;vis.add(k);S=JSON.parse(copia);if(typeof migra=='function')S=migra(S)||S;mode='mapa';await da(q+' (abrir otra vez)',abre);await da(q+' > '+a+' '+v,async()=>{X[a]?X[a](v,document.querySelector('#pn button[data-a="'+a+'"]')):0;await pausa(60);if(mode=='paseo')salePaseo();if(B){sim(6);await fin()}});if(prof&&panel)await explora(q+' > '+a,()=>{X[a]&&X[a](v,document.querySelector('#pn button[data-a="'+a+'"]'))},prof-1);if(mode=='titulo'||!S){S=JSON.parse(copia);goMap()}}};
for(const a of ['comp','equipo','diario','guerra','ayuda','ajustes'])await explora(a,()=>X[a](),1);
for(let i=0;i<TW.length;i++)await explora('ciudad'+(i<9?i:'')+' '+TW[i].n,()=>{closeP();S.x=TW[i].x;S.y=TW[i].y;cur=i;pTown()},i<9?1:0);
// tiempo: 60 días de mapa
await da('60 días',async()=>{S=migra(JSON.parse(copia));closeP();mode='mapa';for(let d=0;d<60;d++){S.day++;daily();for(let h=0;h<24;h+=2)guerraTick(2);if(panel){raro('día '+d);const b=document.querySelector('#pn [data-a=op]:not([disabled])');b?b.click():closeP();if(B)await fin()}if(d%10==0)await pausa(10)}});
for(let i=0;i<TW.length;i+=3)await da('paseo '+TW[i].n,async()=>{closeP();S.x=TW[i].x;S.y=TW[i].y;cur=i;entraPaseo(i);await pausa(400);if(mode=='paseo')salePaseo();closeP()});
await da('capítulos',async()=>{for(let c=1;c<=8;c++){S=migra(JSON.parse(copia));S.hist.c=c;S.hist.lado='garza';for(let i=0;i<9;i++){cur=i;if(historiaLlegada(i)){raro('cap '+c);for(let k=0;k<6&&panel;k++){const b=[...document.querySelectorAll('#pn [data-a=op]:not([disabled])')];if(!b.length)break;b[0].click();await pausa(40);if(B){sim(5);await fin()}}}closeP()}}});
await da('guardar',async()=>{ranura=1;save();if(!load(1))throw Error('no carga')});

/* salir de cada pelea del mapa, ganando y perdiendo: ningún botón puede dejar encerrado al jugador */
for(const k of [Object.keys(JEFES)[0],''])for(const gana of [1,0])for(let ai=0;ai<2;ai++)await da('pelea '+(k?'con jefe con recompensa':'con salteadores')+(gana?', ganando':', perdiendo'),async()=>{S=migra(JSON.parse(copia))||S;mode='mapa';B=null;closeP();
 const a=A_({bandido:6,hondero:3});if(k)a['j_'+k]={n:1,h:0,xp:0};const p=P0({k:'bandido',f:'salteador',...(k?{jf:k}:{}),n:'Prueba',x:S.x+20,y:S.y,hx:S.x,hy:S.y,a});if(k)S.q.push({k:'busca',jf:k,pid:p.id,f:'garza',n:'Se busca',r:300,pl:25,d:S.day+25});
 encounter(p);const bs=[...document.querySelectorAll('#pn button:not([disabled])')].filter(b=>['luchar','auto'].includes(b.dataset.a));if(!bs[ai])return;bs[ai].click();await pausa(60);
 if(B){const b=B;b.dep=0;const d=drawBattle;drawBattle=()=>{};try{for(let i=0;i<30&&B==b;i++)battleTick(.033);if(B==b){const s=gana?1:0;b.rs[s].length=0;for(const u of [...b.u])if(u.side==s&&!u.dead){u.hp=0;die(u,b.u.find(z=>z.side!=s&&!z.dead))}for(let i=0;i<3000&&B==b;i++)battleTick(.033);if(B==b)throw Error('la batalla no termina')}}finally{drawBattle=d}}
 await pausa(150);for(let i=0;i<20&&panel;i++){const b=[...document.querySelectorAll('#pn button:not([disabled])')].find(b=>['cerrar','op'].includes(b.dataset.a))||document.querySelector('#pn button:not([disabled])');if(!b)break;b.click();await pausa(30);if(B)break}
 if(panel&&!B)out.push('ENCERRADO tras la pelea: no se puede cerrar «'+panel.t+'»');if(B)endBattle(true,false);closeP()});
/* fugas: objetos que se quedan en la escena o en la página */
const cu=()=>{let n=0;V3.esc?.traverse(()=>n++);return n};
const datos={};await da('fugas',async()=>{if(S)S=null;mode='titulo';closeP();for(let k=0;k<2;k++){X.rapida();Q0.tipo='campo';Q0.tam='media';X.qgo();for(let i=0;i<100&&!B;i++)await pausa(100);B.dep=0;for(let i=0;i<40;i++){battleTick(.033);drawBattle(.033)}const a=cu(),d=document.querySelectorAll('*').length;for(let i=0;i<150&&B&&!B.over;i++){battleTick(.033);drawBattle(.033)}const e=cu(),f=document.querySelectorAll('*').length;if(e-a>60)out.push('FUGA la escena 3D crece '+(e-a)+' objetos en 150 imágenes: algo se crea en cada imagen y no se quita');if(f-d>80)out.push('FUGA la página crece '+(f-d)+' elementos en 150 imágenes');if(!k){endBattle(true,false);closeP()}}});
if(B){const m=[],n=[];for(let i=0;i<120&&B&&!B.over;i++){let t=performance.now();battleTick(.033);m.push(performance.now()-t);t=performance.now();drawBattle(.033);n.push(performance.now()-t)}const q=L=>+(L.sort((a,b)=>a-b)[L.length>>1]||0).toFixed(2);datos.calculo=q(m);datos.dibujo=q(n)}
return JSON.stringify({fallos:[...new Set(out)].filter(x=>/^(TEXTO|FALLA|ERROR|ENCERRADO|FUGA)/.test(x)).slice(0,30),botones:vis.size,datos})}
