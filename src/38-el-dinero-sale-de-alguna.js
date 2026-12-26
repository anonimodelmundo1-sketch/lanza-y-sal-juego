/* Lanza y Sal: el dinero sale de alguna parte. Bolsas de los caídos, despojos que hay que cargar y vender, rentas que viajan, cambistas y portazgos */
const caid10=b=>Object.entries(b?.down||{}).filter(e=>e[1]>0&&T[e[0]]&&!T[e[0]].hero),nob10=t=>t.p>=6.5&&t.arm>=14;
/* cada caído lleva lo suyo: un salteador, calderilla; un caballero, un anillo */
function bolsa10(fp,foe,b,ex={}){const r=ex.rich||1,L=caid10(b);if(fac9()||!b?.r9||!L.length)return fp*R(5,8)*r;let c=0;const po=foe=='salteador'?1:1.5;for(const[k,n]of L){const t=T[k];for(let i=0;i<Math.min(n,400);i++)c+=t.jefe?R(50,130):nob10(t)?t.p*R(3,8):rnd()<.15?0:t.p*R(1.6,5)*po}return Math.min(c,fp*9)+Math.max(0,r-1)*fp*4}
const ARM10={espada:['daga','espadon'],alfanje:['sable'],hacha:['hacha'],maza:['maza'],lanza:['lanza','pica'],montante:['mandoble'],arco:['arcocaza','arcocurvo'],ballesta:['ballesta']},ESC10={redondo:'rodela',adarga:'adarga',largo:'paves'},CAS10={1:'capacete',4:'capelina',2:'nasal',3:'celada'},CUE10={tela:'camisa',cuero:'cuero',malla:'malla',laminas:'laminas'};
/* lo que recoges es lo que llevaban puesto, con sus golpes */
function botin10(fp,ric,b){const L=caid10(b);if(fac9()||!L.length)return botin(fp,ric);const z=L.flatMap(([k,n])=>Array(Math.min(n,8)).fill(k)),k=pick(z),t=T[k],f=t.k||{},c=[...(ARM10[f.w]||[]),ESC10[f.s],CAS10[f.h],CUE10[f.t],t.m?'jamelgo':null,t.m&&t.p>6?'corcel':null].filter(q=>q&&G[q]&&G[q].pr<=t.p*170+120);if(!c.length)return botin(fp,ric);const q=rnd();return pick(c)+(t.jefe||nob10(t)&&q>.85?':2':q<.72?':1':'')}
/* ---------- despojos: pesan, ocupan y se venden mal ---------- */
const dp10=()=>S.dp10??={v:0,w:0,c:0},carga10=()=>S?.dp10?Math.ceil(S.dp10.w):0,vd10=()=>Math.round(dp10().v*.6),VC10=38;
function despoja10(b,ex,foe){if(fac9()||!b?.r9||b.d10)return'';b.d10=1;const L=caid10(b),d=dp10();let v=0,n=0,c=0;for(const[k,m]of L){const t=T[k];n+=m;v+=m*(t.arm*4+t.p*6)*R(.45,.7);if(t.m)for(let i=0;i<Math.min(m,60);i++)if(rnd()<.24)c++}if(!n)return'';const w=n/3,li9=Math.max(0,cargoMax()-cargo()),q=Math.min(1,li9/w);let ro='';if(foe=='salteador'&&n>4&&!ex.good&&rnd()<.5){const k=pick(['sal','pano','vino','aceite','cobre','datiles']),m=Math.min(Math.max(1,Math.round(n/5)),Math.max(0,Math.floor(li9)));if(m>0){S.g[k]+=m;ro=` Entre sus cosas hay género robado: ${m} de ${M[k][0].toLowerCase()}.`}}d.v+=v*q;d.w+=w*q;const cc=Math.min(c,Math.max(1,Math.round(size(S.army)/3)));d.c+=cc;S.hr+=Math.min(3,n/14);return`<p>${q<.05?'No os cabe ni una correa más: los despojos se quedan en el campo.':`Recogéis armas y correas: ${pl(Math.ceil(w*q),'fardo','fardos')} que un armero pagaría a unas ${Math.round(v*q*.6)} doblas.${q<.97?' El resto no cabe.':''}`}${cc?` Y ${pl(cc,'caballo sin dueño','caballos sin dueño')}.`:''}${ro}</p>`}
{const v=victoria;victoria=function(fp,foe,b,ex={}){return v(fp,foe,b,ex)+despoja10(b,ex,foe)}}
function despH10(i){const d=S.dp10;let h='';if(d?.w>0){const c=cj9(i),p=vd10(),n=Math.min(p,c),w=wages?wages():0,dias=w>0?Math.floor(n/w):0;h+=li('Despojos del campo',`${pl(Math.ceil(d.w),'fardo','fardos')} de hierro, cuero y correas.${n>0&&w>0?` Cubren ${pl(dias,'día','días')} de soldada.`:''} ${c<p?`Al comprador solo le quedan ${pl(c,'dobla','doblas')}. ${c9Hacia(p,i)}`:'Los compran a peso'}`,bt('d10v',`Vender por ${pl(n,'dobla','doblas')}`,i,n<1)+(size(S.army)&&eqT9()<97?bt('d10a','Rearmar a la tropa',i):''))}if(d?.c>0)h+=li('Caballos sin dueño',`${pl(d.c,'animal','animales')}. Mientras los lleves, comen`,bt('d10c',`Vender uno por ${pl(VC10,'dobla','doblas')}`,i,cj9(i)<VC10));return h}
{const v=forjaH;forjaH=function(){return despH10(cur)+v()}}
/* ---------- quien encarga, paga; y paga donde encargó ---------- */
{const v=X.aceptar;X.aceptar=function(...a){const q=S.tw[cur].q;if(q&&q.k=='caza')q.de10=cur;v(...a)}}
{const v=done;done=function(q){if(q.k!='caza'||q.de10==null||fac9())return v(q);q.ok=1;(S.cob10??=[]).push({i:q.de10,q:{k:'cobro',r:q.r,f:q.f}});log(`Encargo cumplido. Te esperan con el dinero en ${TW[q.de10].n}`)}}
{const v=done;done=function(q){v(q);if(q?.k=='cobro'&&q.r>0){const r=q.r,w=wages?wages():0,dias=w>0?Math.floor(r/w):0;aviso(`Cobras el encargo: ${pl(r,'dobla','doblas')}. Cubre ${pl(dias,'día','días')} de soldada.`)}}}
/* ---------- rentas, talleres y soldadas de señor: llegan cuando llegan ---------- */
function paga10(k,n){if(fac9()||paz7||!n)return n;const P0=S.pg10??={};P0[k]=(P0[k]||0)+n;return 0}
function cobra10(){const p=S.pg10;if(!p)return;const pro=TW.some((t,i)=>S.tw[i].o=='jugador'&&hyp(t.x-S.x,t.y-S.y)<130);for(const k of Object.keys(p)){const n=Math.round(p[k]);if(n<1)continue;const casa=k=='ren';if(casa?!(pro||S.day%5==0):S.day%5!=0)continue;if(!casa&&rnd()<.1){log(`${k=='tal'?'Los talleres':'Tu señor'} se ${k=='tal'?'retrasan':'retrasa'} con el pago`);continue}delete p[k];if(casa&&!pro&&rnd()<.09){const q=Math.round(n*R(.4,.9)),rec=n-q,w=wages?wages():0,dias=w>0?Math.floor(rec/w):0;S.coin+=rec;log(`Asaltan a tu recaudador: se pierden ${pl(q,'dobla','doblas')} de tus rentas. Recibes ${pl(rec,'dobla','doblas')}, que cubren ${pl(dias,'día','días')} de soldada`);continue}S.coin+=n;const w=wages?wages():0,dias=w>0?Math.floor(n/w):0;log(`${{ren:pro?'Recoges las rentas de tus plazas':'Llega el recaudador con tus rentas',tal:'Llegan las cuentas de los talleres',mer:'Cobras el contrato',vas:'Llega la asignación de vasallo'}[k]}: ${pl(n,'dobla','doblas')}. Cubren ${pl(dias,'día','días')} de soldada.`)}}
const penH10=()=>{const p=Object.entries(S.pg10||{}).filter(e=>e[1]>=1),N={ren:'Rentas',tal:'Talleres',mer:'Contrato',vas:'Asignación'};return(p.length?`<h3>Por cobrar</h3><p>${p.map(([k,n])=>`${N[k]}: ${Math.round(n)}`).join('. ')}. Se paga cada cinco días; las rentas, también si pasas por una de tus plazas.</p>`:'')+(S.cob10?.length?`<p>Te deben encargos en ${listaY([...new Set(S.cob10.map(c=>TW[c.i].n))])}.</p>`:'')+(S.ban10?`<p>En manos del cambista: ${pl(S.ban10,'dobla','doblas')}.</p>`:'')};
/* ---------- el cambista y el portazgo ---------- */
const camH10=i=>TW[i].k!='c'?'':li('El cambista',`${S.ban10?`Te guarda ${pl(S.ban10,'dobla','doblas')} con carta sellada. `:''}Cobra tres de cada cien por guardar. Lo que lleves encima se pierde si te derrotan; lo suyo, no`,(S.coin>=100?bt('b10','Dejar 100',100)+(S.coin>=600?bt('b10','Dejar 500',500):''):bt('b10','Dejar 100',100,1))+(S.ban10?bt('b10s','Sacar 200 o lo que haya'):''));
{const v=plazaMas;plazaMas=function(i){return(TW[i].k!='c'?despH10(i):'')+v(i)+camH10(i)}}
{const v=pTown;pTown=function(){const i=cur,L=(S.cob10||[]).filter(c=>c.i==i);if(L.length&&!hostile(S.tw[i].o)){S.cob10=S.cob10.filter(c=>c.i!=i);for(const c of L)done(c.q)}return v()}}
{const v=enterTown;enterTown=function(i){const o=S.tw[i].o,n=MK.reduce((a,k)=>a+(S.g[k]||0)*(FOOD.includes(k)?0:M[k][1]),0);if(!fac9()&&TW[i].k=='c'&&o!='jugador'&&!hostile(o)&&S.vas!=o&&n>120&&S.pt10!=i+'-'+S.day){S.pt10=i+'-'+S.day;const p=Math.min(S.coin,Math.round(n*.04));if(p){S.coin-=p;aviso(`Portazgo en ${TW[i].n}: ${pl(p,'dobla','doblas')}`)}}v(i);if(!fac9()&&TW[i].k=='c'&&!hostile(o)&&(dp10().w>0||dp10().c>0)&&S.dp19!=i+'-'+S.day){S.dp19=i+'-'+S.day;const d=dp10(),partes=[];if(d.w>0)partes.push(pl(Math.ceil(d.w),'fardo de despojos','fardos de despojos'));if(d.c>0)partes.push(pl(d.c,'caballo sin dueño','caballos sin dueño'));aviso(`Llevas ${listaY(partes)} en las mulas. En la fragua de ${TW[i].n} te los pagan.`)}}}
{const v=X.venderP;X.venderP=function(){const c=S.coin,m=cj9(cur);v();if(fac9())return;const p=S.coin-c;if(TW[cur].k!='c')S.tw[cur].cj9=Math.max(0,m-p);if(p>m){S.coin=c+m;aviso(`El corregidor solo tenía ${pl(m,'dobla','doblas')} y se las ha gastado todas. ${c9Hacia(p,cur)}`)}pTown()}}
{const v=X.vendeE;X.vendeE=function(i){const c0=S.coin;v(i);if(fac9())return;const gan=S.coin-c0;if(gan>0){const w=wages?wages():0,dias=w>0?Math.floor(gan/w):0;aviso(`Botín vendido: ${pl(gan,'dobla','doblas')}. Cubre ${pl(dias,'día','días')} de soldada. En la bolsa quedan ${pl(S.coin,'dobla','doblas')}.`)}}}
{const v=X.vender;X.vender=function(k){const c0=S.coin;v(k);if(fac9())return;const gan=S.coin-c0;if(gan>0){const w=wages?wages():0,dias=w>0?Math.floor(gan/w):0;aviso(`Mercancía vendida: ${pl(gan,'dobla','doblas')}. Cubre ${pl(dias,'día','días')} de soldada. En la bolsa quedan ${pl(S.coin,'dobla','doblas')}.`)}}}
{const v=X.comprar;X.comprar=function(k){const c0=S.coin;v(k);if(fac9())return;const g=c0-S.coin;if(g>0)aviso(`Compras ${M[k][0].toLowerCase()} por ${pl(g,'dobla','doblas')}. En la bolsa quedan ${pl(S.coin,'dobla','doblas')}.`)}}
{const v=X.compraE;X.compraE=function(k){const c0=S.coin;v(k);if(fac9())return;const g=c0-S.coin;if(g>0)aviso(`Equipo comprado por ${pl(g,'dobla','doblas')}. En la bolsa quedan ${pl(S.coin,'dobla','doblas')}.`)}}
{const v=daily;daily=function(){v();if(!S)return;cobra10();const d=S.dp10;if(d?.c&&!fac9()&&rnd()<.03){d.c--;log('Uno de los caballos sin dueño se suelta por la noche')}}}
Object.assign(X,{d10v(i){const d=dp10(),p=vd10(),c=cj9(+i),n=Math.min(p,c);if(n<1)return;const f=n/p;S.coin+=n;S.tw[+i].cj9-=n;d.v*=1-f;d.w*=1-f;if(d.v<4)d.v=d.w=0;snd('moneda');save();pTown()},d10a(){const d=dp10(),t=Object.entries(S.army).reduce((a,[k,u])=>a+u.n*T[k].p,0)||1,ne=(100-eqT9())/100*t*6,u=Math.min(d.v,ne),f=u/(d.v||1);S.eqT9=Math.min(100,eqT9()+u/(t*6)*100);d.v*=1-f;d.w*=1-f;if(d.v<4)d.v=d.w=0;snd('metal',.6);save();pTown()},d10c(i){const d=dp10();if(!d.c||cj9(+i)<VC10)return;d.c--;S.coin+=VC10;S.tw[+i].cj9-=VC10;aviso(`Vendes un caballo sin dueño por ${pl(VC10,'dobla','doblas')}.${d.c?` Te quedan ${pl(d.c,'animal','animales')}.`:' Era el último.'} En la bolsa quedan ${pl(S.coin,'dobla','doblas')}.`);snd('moneda');save();pTown()},b10(n){n=+n;if(S.coin<n)return;S.coin-=n;const g=Math.round(n*.97),com=n-g;S.ban10=(S.ban10||0)+g;aviso(`El cambista guarda ${pl(g,'dobla','doblas')} y se queda ${pl(com,'dobla','doblas')} de comisión. En la bolsa quedan ${pl(S.coin,'dobla','doblas')}.`);snd('moneda');save();pTown()},b10s(){const n=Math.min(200,S.ban10||0);S.ban10-=n;S.coin+=n;snd('moneda');save();pTown()}});
{const v=X.d10v;X.d10v=function(i){const c0=S.coin;v(i);if(fac9())return;const gan=S.coin-c0;if(gan>0){const w=wages?wages():0,dias=w>0?Math.floor(gan/w):0;aviso(`Despojos vendidos: ${pl(gan,'dobla','doblas')}. Cubren ${pl(dias,'día','días')} de soldada. En la bolsa quedan ${pl(S.coin,'dobla','doblas')}.`)}}}
/* aceite hirviendo en las brechas de la noche de los pozos */
function aceite19Tick(dt){
  if(!B||B.over||!B.ns||!B.wall||!B.wall.gaps)return;
  if(!B.caldera19){
    B.caldera19=B.wall.gaps.map((g,i)=>({i,tipped:false,x:B.wall.x,y:(g[0]+g[1])/2,r:74}));
    B.aceite19Activo=!!(B.o&&B.o.quick)||(!!S&&!!(S.hist&&S.hist.aceite19));
  }
  if(!B.aceite19Activo)return;
  for(const c of B.caldera19){
    if(c.tipped)continue;
    const L=B.u.filter(u=>u.side&&!u.dead&&!u.rout&&hyp(u.x-c.x,u.y-c.y)<c.r);
    if(L.length<5)continue;
    c.tipped=true;
    for(const u of B.u){
      if(!u.side||u.dead)continue;
      const d=hyp(u.x-c.x,u.y-c.y);
      if(d>150)continue;
      const dmg=d<80?48:26;
      u.hp-=dmg;
      u.stun=Math.max(u.stun||0,.95);
      const a=Math.atan2(u.y-c.y,u.x-c.x);
      u.vx+=Math.cos(a)*230;u.vy+=Math.sin(a)*230;
      if(!B.sim)letra(u,'¡Aceite!','#ffb070');
      if(u.hp<=0)die(u,{x:c.x,y:c.y,stun:0});
    }
    if(!B.sim){polvo(c.x,c.y,B.v3?18:13,'#dde7ea',1.7);aviso('Vuelcan el aceite hirviendo en una brecha')}
    snd('rompe',.85);
    B.mor[1]=Math.max(0,(B.mor[1]||0)-6);
  }
}
{const v=battleTick;battleTick=function(dt){v(dt);try{aceite19Tick(dt)}catch(e){}}}

