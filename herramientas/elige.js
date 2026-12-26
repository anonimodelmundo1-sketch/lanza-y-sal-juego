// Reparte los agentes y los modelos de esta ronda. Regla: como mucho un agente por modelo a la vez, para no saturar a ninguno.
const fs=require('fs'),L=fs.readdirSync('agentes').filter(f=>/^\d\d-.*\.md$/.test(f)&&!f.startsWith('90-')/* el revisor va aparte, al final */).sort().map(f=>f.slice(0,-3));
const r=parseInt(process.env.RONDA)||0,n=parseInt(process.env.CUANTOS)||L.length,pide=(process.env.AGENTE||'').trim();
const FUERTE='kilo/particle-ai/particle-1:free',DS='opencode/deepseek-v4.1-flash-free#max';
const RESTO=['kilo/reflection/beam-contributor','kilo/upstage/solar-mini-4-5-free','kilo/stealth/glyph-cluster','kilo/nvidia/nemotron-3.5-super-vl:free','kilo/kilo-auto/free','kilo/nvidia/nemotron-3.5-lightning:free'];
const IMP=['31','23','29','25','12','21','08','28','26']; // los encargos grandes, con los mejores modelos y más tiempo
const num=x=>x.slice(0,2),gira=(a,k)=>a.length?a.map((_,i)=>a[(i+k)%a.length]):a;
let V=L;if(pide){const q=new Set(pide.split(',').flatMap(t=>{const [a,b]=t.split('-').map(Number);return Array.from({length:(b||a)-a+1},(_,i)=>String(a+i).padStart(2,'0'))}));V=L.filter(x=>q.has(num(x)))}
const G=gira(V.filter(x=>IMP.includes(num(x))),r),P=gira(V.filter(x=>!IMP.includes(num(x))),r*7),o=[];
let g=0,p=0;while(g<G.length||p<P.length){if(g<G.length)o.push({agente:G[g],modelo:g?FUERTE:DS,minutos:38}),g++;for(let k=0;k<RESTO.length&&p<P.length;k++,p++)o.push({agente:P[p],modelo:RESTO[(k+r)%RESTO.length],minutos:25})}
// si quedan juntos dos del mismo modelo, el segundo pasa a otro que esté libre
o.forEach((x,i)=>{const cerca=o.slice(Math.max(0,i-6),i).map(y=>y.modelo);if(cerca.includes(x.modelo))x.modelo=[FUERTE,...RESTO].find(z=>!cerca.includes(z))||x.modelo});
const m=o.length?JSON.stringify({include:o.slice(0,n)}):'';
fs.appendFileSync(process.env.GITHUB_OUTPUT||'/dev/stdout','matriz='+m+'\n');
