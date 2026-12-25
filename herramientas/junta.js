// Une todo en un solo archivo para jugar: Lanza_y_Sal.html
const fs=require('fs'),l=p=>fs.readFileSync(p,'utf8');let n=0;
let h=l('index.html').replace('<script src="herramientas/vigila.js"></script>','')
 .replace(/<link rel="stylesheet" href="(css\/[^"]+)">/g,(_,p)=>'<style>'+l(p)+'</style>')
 .replace(/<script src="(src\/[^"]+)"><\/script>/g,(_,p)=>{n++;const b=l(p);if(b.includes('</script'))throw Error(p);return '<script>\n'+b+'</script>'});
if(n!==42)throw Error('faltan archivos: '+n);fs.writeFileSync('Lanza_y_Sal.html',h);
