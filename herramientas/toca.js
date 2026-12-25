// Decide si toca ronda. Se llama cada media hora: solo arranca si no hay otra en marcha y la última grande empezó hace rato.
// Si no se puede saber, dice que sí: mejor una ronda de más que el equipo parado.
const MIN=+process.env.CADA||110,yo=+process.env.YO,url=process.env.RUNS||`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/actions/workflows/equipo.yml/runs?per_page=40`;
const decide=(L,ahora)=>!L.some(r=>{if(r.id==yo)return false;const i=Date.parse(r.run_started_at||r.created_at);if(r.status!='completed')return r.status=='in_progress';/* las que duran menos de 5 minutos no han trabajado */return Date.parse(r.updated_at)-i>300000&&ahora-i<MIN*60000});
module.exports=decide;
if(require.main===module)(async()=>{let si=true;try{const q=await fetch(url,{headers:{authorization:'Bearer '+process.env.TOKEN,'user-agent':'equipo'}});if(!q.ok)throw Error('código '+q.status);si=decide((await q.json()).workflow_runs||[],Date.now())}catch(e){console.error('No lo puedo comprobar: '+e.message)}console.log(si?'si':'no')})();
