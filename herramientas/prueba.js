// Abre el juego en Chrome sin ventana, a tiempo real, y espera el veredicto de vigila.js. NO TOCAR.
const {spawn}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const R=path.resolve(__dirname,'..'),D=fs.mkdtempSync(path.join(os.tmpdir(),'lys-')),MAX=(+process.env.MAXIMO||480)*1000;
const c=spawn('google-chrome',['--headless=new','--no-sandbox','--no-first-run','--mute-audio','--disable-extensions','--disable-background-networking','--allow-file-access-from-files','--enable-unsafe-swiftshader','--window-size=480,270','--user-data-dir='+D,'--remote-debugging-pipe','about:blank'],{detached:true,stdio:['ignore','ignore','ignore','pipe','pipe']});
let id=0,buf='';const E={},t0=Date.now(),di=t=>{console.log(t);try{process.kill(-c.pid,'SIGKILL')}catch{}setTimeout(()=>{try{fs.rmSync(D,{recursive:true,force:true})}catch{}process.exit(0)},400)};
const pide=(method,params={},sessionId)=>new Promise((ok,no)=>{const i=++id;E[i]=[ok,no];c.stdio[3].write(JSON.stringify({id:i,method,params,sessionId})+'\0')});
c.stdio[4].on('data',b=>{buf+=b;let k;while((k=buf.indexOf('\0'))>=0){const m=JSON.parse(buf.slice(0,k));buf=buf.slice(k+1);if(m.id&&E[m.id]){E[m.id][m.error?1:0](m.error||m.result);delete E[m.id]}}});
c.on('error',e=>di('RESULTADO FALLO - no hay Chrome: '+e.message));
(async()=>{const {targetId}=await pide('Target.createTarget',{url:'about:blank'}),{sessionId:s}=await pide('Target.attachToTarget',{targetId,flatten:true});
 await pide('Page.navigate',{url:'file://'+R+'/index.html#prueba'},s);
 for(;;){await new Promise(r=>setTimeout(r,500));
  if(Date.now()-t0>MAX)return di('RESULTADO FALLO - el juego se queda parado');
  const r=await pide('Runtime.evaluate',{expression:"(document.getElementById('resultado-prueba')||{}).textContent||''",returnByValue:true},s).catch(()=>null),t=r&&r.result&&r.result.value;
  if(t)return di(t.split('\n').filter(l=>/^(RESULTADO|PASO|ERROR)/.test(l)).join('\n'))}
})().catch(e=>di('RESULTADO FALLO - '+(e.message||e)));
