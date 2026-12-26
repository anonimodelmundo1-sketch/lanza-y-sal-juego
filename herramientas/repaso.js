// Repaso a fondo: recorre el juego entero, busca fallos, fugas y lo que más tarda, y deja informe.json y el encargo del revisor.
// node herramientas/repaso.js            -> escribe informe.json y agentes/90-revisor.md
// node herramientas/repaso.js compara    -> repite y sale con 1 si hay más fallos que antes o va bastante más lento. NO TOCAR.
const {spawn}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const R=path.resolve(__dirname,'..'),D=fs.mkdtempSync(path.join(os.tmpdir(),'lys-')),MAX=(+process.env.MAXIMO||1500)*1000;
const c=spawn('google-chrome',['--headless=new','--no-sandbox','--no-first-run','--mute-audio','--disable-extensions','--disable-background-networking','--allow-file-access-from-files','--enable-unsafe-swiftshader','--window-size=480,270','--user-data-dir='+D,'--remote-debugging-pipe','about:blank'],{detached:true,stdio:['ignore','ignore','ignore','pipe','pipe']});
let SAL=0,id=0,buf='';const E={},t0=Date.now(),di=t=>{console.log(t);try{process.kill(-c.pid,'SIGKILL')}catch{}setTimeout(()=>{try{fs.rmSync(D,{recursive:true,force:true})}catch{}process.exit(SAL)},400)};
const pide=(method,params={},sessionId)=>new Promise((ok,no)=>{const i=++id;E[i]=[ok,no];c.stdio[3].write(JSON.stringify({id:i,method,params,sessionId})+'\0')});
c.stdio[4].on('data',b=>{buf+=b;let k;while((k=buf.indexOf('\0'))>=0){const m=JSON.parse(buf.slice(0,k));buf=buf.slice(k+1);if(m.id&&E[m.id]){E[m.id][m.error?1:0](m.error||m.result);delete E[m.id]}}});
c.on('error',e=>di('RESULTADO FALLO - no hay Chrome: '+e.message));

const compara=process.argv[2]=='compara',J='informe.json';
(async()=>{setTimeout(()=>{SAL=compara?1:0;di('El repaso no termina a tiempo.')},MAX);
 const {targetId}=await pide('Target.createTarget',{url:'about:blank'}),{sessionId:s}=await pide('Target.attachToTarget',{targetId,flatten:true});
 const ev=async(expression,awaitPromise=false)=>{const r=await pide('Runtime.evaluate',{expression,awaitPromise,returnByValue:true},s);if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
 await pide('Page.navigate',{url:'file://'+R+'/index.html'},s);
 while(!await ev("!!document.getElementById('menu')&&!document.getElementById('menu').hidden").catch(()=>0))await new Promise(r=>setTimeout(r,500));
 let I;try{I=JSON.parse(await ev('('+fs.readFileSync(path.join(__dirname,'repaso-pagina.js'),'utf8').replace(/^\/\/.*\n/,'')+')()',true))}catch(e){I={fallos:['FALLA el repaso se corta: '+String(e.message).slice(0,300)],datos:{}}}
 // qué funciones gastan más tiempo en una batalla
 try{if(await ev('!!B')){await pide('Profiler.enable',{},s);await pide('Profiler.setSamplingInterval',{interval:200},s);await pide('Profiler.start',{},s);await ev("(()=>{for(let i=0;i<220&&B&&!B.over;i++){battleTick(.033);drawBattle(.033)}})()");
  const {profile:p}=await pide('Profiler.stop',{},s),N={};p.nodes.forEach(n=>N[n.id]=n);const C={};let T=0;p.samples.forEach((k,i)=>{const f=N[k].callFrame,d=p.timeDeltas[i];T+=d;if(!f.url.includes('/src/')||f.url.includes('/01-'))return;const q=`${f.functionName||'(sin nombre)'} en src/${f.url.split('/').pop()}, línea ${f.lineNumber+1}`;C[q]=(C[q]||0)+d});
  I.lentas=Object.entries(C).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,v])=>`${(v*100/T).toFixed(1)} % ${k}`)}}catch(e){I.lentas=[]}
 const corto=x=>x.replace(/file:\/\/\S*\/src\//g,'src/').slice(0,300);I.fallos=I.fallos.map(corto);
 if(compara){const A=JSON.parse(fs.readFileSync(J,'utf8')),a=A.fallos.length,b=I.fallos.length,ta=(A.datos.dibujo||0)+(A.datos.calculo||0),tb=(I.datos.dibujo||0)+(I.datos.calculo||0);const peor=b>a||ta&&tb>ta*1.6+1;SAL=peor?1:0;
  return di(`Fallos: ${a} antes, ${b} ahora. Tiempo por imagen: ${ta.toFixed(2)} ms antes, ${tb.toFixed(2)} ms ahora. ${peor?'PEOR: se descarta.':'Vale.'}\n${I.fallos.join('\n')}`)}
 fs.writeFileSync(J,JSON.stringify(I,null,1));
 const F=fs.readdirSync(path.join(R,'src')).filter(f=>f.endsWith('.js')&&!f.startsWith('01-')).sort(),hay=I.fallos.length,P=path.join(R,'agentes/90-revisor.md'),notas=(fs.existsSync(P)?fs.readFileSync(P,'utf8').split('## Notas')[1]||'':'').trim().split('\n').slice(-12).join('\n');
 fs.writeFileSync(P,`# Agente 90: el revisor\n\nTrabajas cuando los demás han terminado. No añades nada al juego: arreglas lo que falla y haces que vaya más rápido.\n\n## Tus archivos (puedes tocar todos estos, y solo para arreglar)\n${F.map(f=>'- src/'+f).join('\n')}\n\n## Encargos, por orden\n- [ ] ${hay?`Arregla los fallos del informe, hasta cinco: ${I.fallos[0].slice(0,110)}${hay>1?` y ${hay-1} más`:''}`:'Haz más rápida la batalla: una de las funciones que más tardan, sin que cambie nada de lo que se ve'}\n\n## Informe del repaso automático\n${hay?'Fallos encontrados:\n'+I.fallos.map(x=>'- '+x).join('\n'):'No hay fallos.'}\n\nTiempo por imagen en batalla: ${I.datos.calculo??'?'} ms de cálculo y ${I.datos.dibujo??'?'} ms de dibujo.\nLo que más tarda:\n${(I.lentas||[]).map(x=>'- '+x).join('\n')}\n\n## Cómo se hace\n- Cada fallo dice archivo, línea y columna. Lee solo ese trozo y busca la causa: no la escondas con un try/catch vacío.\n- Suele ser una variable que no existe, una línea borrada sin querer, un dato que falta, o algo que se crea en cada imagen y no se quita.\n- No borres contenido ni cambies cómo se juega. Cambios pequeños y seguros.\n- Al acelerar: guarda lo ya calculado, no crees objetos ni lienzos en cada imagen, y sal pronto si no hay nada que hacer.\n- Después de tu turno se repite el repaso: si hay más fallos que antes, tu cambio se tira.\n\n## Notas\n${notas}\n`);
 di(`${hay} fallos. Cálculo ${I.datos.calculo} ms, dibujo ${I.datos.dibujo} ms.\n${I.fallos.join('\n')}\n${(I.lentas||[]).join('\n')}`);
})().catch(e=>{SAL=1;di('El repaso falla: '+(e.message||e))});
