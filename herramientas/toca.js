// Decide si toca ronda. Se llama cada media hora: solo arranca si no hay otra en marcha y la última de verdad empezó hace rato.
// Si no se puede saber, dice que sí: mejor una ronda de más que el equipo parado.
const MIN=+process.env.CADA||90,yo=+process.env.YO,base=`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/actions`;
// trabajos(id) = cuántos trabajos tuvo esa ronda. Las comprobaciones tienen 3 o menos aunque hayan esperado mucho en la cola.
const decide=async(L,ahora,trabajos)=>{for(const r of L){if(r.id==yo)continue;if(r.status=='in_progress')return false;if(r.status!='completed'||ahora-Date.parse(r.run_started_at||r.created_at)>=MIN*60000)continue;if(await trabajos(r.id)>5)return false}return true};
module.exports=decide;
if(require.main===module)(async()=>{let si=true;const pide=async u=>{const q=await fetch(base+u,{headers:{authorization:'Bearer '+process.env.TOKEN,'user-agent':'equipo'}});if(!q.ok)throw Error('código '+q.status);return q.json()};try{si=await decide((await pide('/workflows/equipo.yml/runs?per_page=30')).workflow_runs||[],Date.now(),async id=>(await pide(`/runs/${id}/jobs?per_page=1`)).total_count)}catch(e){console.error('No lo puedo comprobar: '+e.message)}console.log(si?'si':'no')})();
