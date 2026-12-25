// Elige qué agentes trabajan en esta ronda. Van rotando según el número de ronda.
const fs=require('fs'),L=fs.readdirSync('agentes').filter(f=>/^\d\d-.*\.md$/.test(f)).sort().map(f=>f.slice(0,-3));
const n=Math.min(L.length,Math.max(1,parseInt(process.env.CUANTOS)||2)),r=(parseInt(process.env.RONDA)||1)-1;
const uno=(process.env.AGENTE||'').trim(),pide=uno?L.filter(x=>x.startsWith(uno.padStart(2,'0'))):[];
const e=pide.length?pide:Array.from({length:n},(_,i)=>L[(r*n+i)%L.length]);
fs.appendFileSync(process.env.GITHUB_OUTPUT||'/dev/stdout','agentes='+JSON.stringify(e)+'\n');
