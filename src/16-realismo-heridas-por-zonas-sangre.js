/* Lanza y Sal: realismo. Heridas por zonas, sangre, cansancio, miedo, caballos que se plantan, filo y agua */
const RH=()=>OPT.dif!='facil',ZN={c:'la cabeza',b:'el brazo',p:'la pierna',t:'el costado'};
/* dónde cae el golpe y cuánto protege la armadura ahí */
const zonaDe=(e,q,cab)=>{if(cab)return'c';if(q.pat)return't';const m=e.m||e.hor;if(q.fle&&q.z3!=null&&!m)return q.z3<30?'p':rnd()<.3?'b':'t';const z=rnd();return q.alto?z<.45?'b':z<.94?'t':'p':z<.52?'t':z<.78?'b':'p'},armZ={c:1,t:1.12,b:.76,p:.74};
function hiere(e,d,z,dt,from){if(!RH()||e.dead||B.tp=='instruccion')return;const f=d/e.max;if(f<.14)return;const h=e.her||(e.her={b:0,p:0,s:0,c:0});h.c??=0;if(z=='p')h.p=Math.min(1,h.p+f*1.5);else if(z=='b')h.b=Math.min(1,h.b+f*1.5);else if(z=='c'){e.stun=Math.max(e.stun,.4+(f*.15));h.c=Math.min(1,h.c+f*1.8)}
 if(dt!='g'&&B.tp!='arena'){h.s=Math.min(e.pl?2.4:3,h.s+f*(dt=='p'?4.5:6));h.de={x:from.x,y:from.y,pl:from.pl,bow:from.bow,stun:0}}
 if(e.pl&&f>.16&&!(e.avh>B.t)){e.avh=B.t+3;letra(e,z=='p'?'Cojeas':z=='b'?'Brazo caído':z=='c'?'Visión borrosa':'Sangras','#ff9d86');if(z=='c')vinet=1}
if(z=='b'){snd('quejido',.3);e.stun=Math.max(e.stun,.5);letra(e,'Te hieren en el brazo, quédate quieto para vendarte','#ff9d86');aviso('Te hieren en el brazo, quédate quieto para vendarte')}else if(z=='c'){snd('quejido',.3);e.stun=Math.max(e.stun,.5);letra(e,'Te hieren en la cabeza, quédate quieto para vendarte','#ff9d86');aviso('Te hieren en la cabeza, quédate quieto para vendarte')}else if(z=='t'){snd('quejido',.3);e.stun=Math.max(e.stun,.5);letra(e,'Costado abierto: sangras','#ff9d86');aviso('Costado abierto: sangras');B.shake=5}}
/* freno al andar y fuerza al pegar */
const cojo=u=>1-.4*(u.her?.p||0),flojo=u=>1-.3*(u.her?.b||0),fuelle=u=>u.fat==null?1:.7+.3*Math.min(1,u.fat/42);
/* cada unidad: sangra, se cansa y recupera el aliento */
function cuerpoU(u,dt,s){const h=u.her;if(h&&u.pl&&(h.c||0)>0){vinet=Math.max(vinet,(h.c||0)*.6);h.c=Math.max(0,(h.c||0)-dt*.015)}if(h&&h.s>0&&!B.over){u.hp-=h.s*dt;h.s=Math.max(0,h.s-dt*(u.pl?.035:.17));if(B.v3&&!B.sim&&OPT.sangre&&rnd()<dt*h.s*.9)gota(u.x+R(-6,6),u.y+R(-6,6),R(1,2.2));if(u.hp<=0){die(u,h.de);return}}
 if(h&&u.pl&&h.s>0&&!B.over&&typeof agua==='function'&&agua(u.x|0,u.y|0)){h.s=0;letra(u,'El agua te lava la herida','#bfe6c4');snd('chapo27',.6)}
 if(u.pl){if(u.vend>0){if(u.st!='idle'||u.hold>0||u.blk>0||u.stun>0){u.vend=0;aviso('Sueltas la venda a medio atar')}else if((u.vend-=dt)<=0){u.her.s=0;u.her.p*=.65;u.her.b*=.65;S.ven--;snd('pagina');letra(u,'Herida vendada','#bfe6c4')}}return}
 if(!RH()||u.m)return;const v=s/u.spd,c=1+u.arm*.012+(B.o.clima=='calima'?.2:0)+(B.o.kind=='duna'?.12:0);u.fat=cl((u.fat??100)+dt*(v>.55?-1.05*c:v<.2&&u.st=='idle'?2.1:.25),4,100)}
/* miedo: lo que cada cual ve a su alrededor pesa tanto como lo que manda el capitán */
function miedos(){const r=B.v3?300:170,L=B.u.filter(u=>!u.dead),pa=L.length>90?(B.pam=1-(B.pam||0)):-1;for(const u of L){if(u.pl||pa>=0&&(u.id&1)!=pa)continue;let a=0,e=0,h=0,c=0;for(const o of L){if(o==u||Math.abs(o.x-u.x)>r||Math.abs(o.y-u.y)>r)continue;if(o.side!=u.side){if(!o.rout)e+=o.m||o.hor?1.6:1}else if(o.rout)h++;else{a++;if(o.pl||T[o.k]?.jefe||o.n)c=1}}u.fl=(u.fl||0)*.86;u.mie=cl((e-a-1)*1.5,0,11)+Math.min(12,h*2.6)+u.fl-(c?6:0)-(B.grp[u.side][u.gq||u.g]?.f=='muro'?3:0);
  /* quien huye y se ve a salvo puede volver a la fila */if(u.rout&&!u.vue&&e==0&&(a>1||c)&&B.mor[u.side]>42&&rnd()<.06){u.vue=1;u.rout=0;u.fl=0}}
 B.fla=B.fla.map(v=>v*.9);for(const s of[0,1])if(B.fla[s]>4.5&&!(B.flt[s]>B.t)){B.flt[s]=B.t+22;B.mor[s]-=7;aviso(s?'Los cogéis por el flanco y se descomponen':'¡Os entran por el flanco!');if(!s)snd('cuerno',.5)}}
function flanco(e){B.mor[e.side]-=5/B.tot[e.side];e.fl=Math.min(16,(e.fl||0)+7);B.fla[e.side]++}
/* un caballo no se arroja contra una fila de picas */
function picaDelante(u,a,r){for(const e of B.u){if(e.side==u.side||e.dead||e.rout||!e.k||!T[e.k].ac||e.stun>0)continue;const dx=e.x-u.x,dy=e.y-u.y,d=hyp(dx,dy);if(d<r&&d>24&&Math.abs(adiff(Math.atan2(dy,dx),a))<.5&&Math.abs(adiff(Math.atan2(-dy,-dx),e.a))<.95)return e}return null}
function planta(u){u.reh=B.t+3;u.enc=1;snd('relincho',vol(u));if(u.pl){letra(u,'¡Se planta ante las picas!','#ff9d86');u.rv=0;u.vx*=.12;u.vy*=.12;u.stun=.5;u.sta-=12;B.shake=7}}
/* filo del arma: se mella con cada golpe, más contra el metal */
const filo=()=>{if(!S.fil||S.fil.k!=S.eq.arma)S.fil={k:S.eq.arma,v:100};return S.fil},corta=()=>RH()?.72+.28*filo().v/100:1,mella=n=>{if(RH()&&S&&!B.o.quick&&B.tp!='arena'&&B.tp!='instruccion')filo().v=Math.max(0,filo().v-n)};
const vendar=()=>{const u=P;if(!B||!u||u.dead||panel||!(u.her?.s>0)||u.vend>0)return;if(!(S.ven>0)){letra(u,'No te quedan vendas','#ff9d86');return}u.vend=2.2;letra(u,'Vendando: quédate quieto','#fff3df')};
/* flechas clavadas en el suelo que aún sirven */
function recoge(){const u=P;if(!u||u.dead||!B.clv?.length||!S.eq.arco)return;const w=g(S.eq.arco),t=w.w=='ballesta'?'virote':w.w=='venablo'?'venablo':'flecha';if(u.arr>=w.am)return;const i=B.clv.findIndex(c=>c.q==t&&hyp(c.x-u.x,c.y-u.y)<62);if(i<0)return;const c=B.clv.splice(i,1)[0];if(rnd()<.7){u.arr++;letra(u,'+1','#ffe2a0')}snd('pagina',.4);const im=V3.bat?.cl[c.k];if(im){im.setMatrixAt(c.i,new THREE.Matrix4().makeScale(0,0,0));im.instanceMatrix.needsUpdate=true}}
/* heridas que duran días */
const lesion=()=>S.les||(S.les={b:0,p:0}),lesTxt=()=>{const l=lesion(),L=[];if(l.p>.12)L.push(`cojeas (${pl(Math.ceil(l.p/curaL()),'día','días')})`);if(l.b>.12)L.push(`brazo herido (${pl(Math.ceil(l.b/curaL()),'día','días')})`);return listaY(L)},curaL=()=>.13+S.sk.cura*.03+(con('amaro')?.1:0);
function guardaHeridas(){if(!RH()||!P.her)return;const l=lesion();for(const k of['b','p'])l[k]=Math.min(1,Math.max(l[k],P.her[k]*.9))}
/* agua: los odres dan para tres días, menos con calor */
const MAXA=3;let aT=0;function agua1(h,dt){if(!RH())return;aT-=dt;if(aT<0){aT=.4;let b=TW.some(t=>hyp(t.x-S.x,t.y-S.y)<96);for(let i=0;i<8&&!b;i++)b=hg(S.x+Math.cos(i*PI/4)*38,S.y+Math.sin(i*PI/4)*38)<.455;S.cerA=b?1:0}if(S.cerA){if(S.agua<MAXA-.4)snd('patada',.1);S.agua=MAXA;S.sed=0;return}
 S.agua=Math.max(0,S.agua-h/24*(S.hr>11&&S.hr<17?1.7:.85)*(S.wx.k=='calima'?1.35:S.wx.k=='lluvia'?.4:1));if(S.agua<.7&&!S.avA){S.avA=1;log('Los odres suenan a hueco. Busca un pozo o una orilla')}if(S.agua>1)S.avA=0;if(S.agua<=0){S.sed=(S.sed||0)+h;if(S.sed>9){S.sed=0;S.animo=Math.max(-16,(S.animo||0)-5);S.hp=Math.max(12,S.hp-8);hurt(S.army,.045);if(S.sedD!=S.day){S.sedD=S.day;log('La sed tumba a los más flojos. Hace falta agua ya')}}}}
setTimeout(()=>{if(typeof hudBatalla==='function'){const _hb=hudBatalla;hudBatalla=function(){_hb();if(B&&P&&!P.dead){const h=P.her;if(h){const L=[];if(h.s>0)L.push('Sangras');if((h.p||0)>.12)L.push('cojeas');if((h.b||0)>.12)L.push('brazo caído');if((h.c||0)>.12)L.push('visión borrosa');const el=$('mH');if(el)el.textContent=L.join(', ')}}}}},0);
/* La noche de los pozos: algunos de los tuyos caen heridos en vez de muertos y se arrastran */
const h24={cuenta:0,w:[]},HER24='her24';
{
  const v=die;
  die=function(e,from){
    if(B?.ns&&!e.dead&&!e.side&&!e.pl&&!e.me&&!e[HER24]&&e.hp<=0&&rnd()<.4){
      e[HER24]={t:2,fase:'suelo'};
      e.hp=Math.max(1,e.max*.12);
      e.stun=9;
      e.kd=1e9;
      e.kdL=e.x<((from&&from.x!=null)?from.x:e.x);
      h24.w.push(e);
      ponerShow24();
      letra(e,'Herido en el suelo','#ff9d86');
      return;
    }
    return v(e,from);
  };
}
{
  const v=battleTick;
  battleTick=function(dt){
    v(dt);
    if(!B||!B.ns||B.over||!h24.w.length)return;
    const p=P,ns=B.ns;
    if(!p||p.dead)return;
    for(let i=h24.w.length;i--;){
      const u=h24.w[i],h=u[HER24];
      if(u.dead){h24.w.splice(i,1);continue;}
      if(h.fase==='suelo'){
        if(hyp(u.x-p.x,u.y-p.y)<110){
          h.t-=dt;
          if(h.t<=0){
            h.fase='pozo';
            u.stun=0;u.kd=0;
            letra(u,'Se levanta y va al pozo','#bfe6c4');
          }else if(rnd()<dt*1.6){
            /* gime y deja una gota en el suelo: en la noche se ve */
            snd('quejido',.14);
            if(B.v3&&typeof parti=='function'){
              parti({x:u.x+R(-10,10),y:1.05,z:u.y+R(-10,10),vx:R(-.1,.1),vy:R(.4,.95),vz:R(-.1,.1),t:0,T:R(.4,.85),r:R(.15,.3),g:-.95,fu:1,c:[.58,.16,.13],al:-.6,ro:0});
            }
          }
        } else if (h.fase === 'pozo') {
          const po = ns.pozo;
          if (po.perdido) { u.dead=1; h24.w.splice(i,1); continue; }
          const dx = po.x-u.x, dy = po.y-u.y, d = hyp(dx,dy)||1;
          if (d<50){
            h.curado=1;
            h24.cuenta++;
            ns.curado24=(ns.curado24||0)+1;
            delete u[HER24];
            u.hp=u.max;u.stun=0;u.kd=0;u.rout=0;
            h24.w.splice(i,1);
            letra(u,'¡Curado! Vuelvo a la fila','#bfe6c4');
            aviso('Un herido llega al pozo y vuelve a la fila');
          } else {
            u.x+=dx/d*36*dt; u.y+=dy/d*36*dt; u.vx=0; u.vy=0;
          }
        }
      }
    }
  };
}
function ponerShow24(){
  if(h24.i)return;
  h24.i=1;
  const v=show;
  show=function(t,s,h,...z){
    if(s==='La noche de los pozos'&&h24.cuenta){
      h+=`<div><b>${h24.cuenta}</b>herido${h24.cuenta!=1?'s':''} curado${h24.cuenta!=1?'s':''} en el pozo</div>`;
      h24.cuenta=0;
    }
    return v(t,s,h,...z);
  };
}
/* Tras la batalla: las heridas que quedan y los días que tardan en curar */
{
  const v = endBattle;
  endBattle = function(win, flee){
    let her = null;
    if (RH() && P && P.her){
      const b = P.her.b||0, p = P.her.p||0, cu = curaL();
      if (b > .12 || p > .12) her = {b, p, cu};
    }
    const r = v(win, flee);
    if (her){
      const box = document.querySelector('#pn .res');
      if (box){
        const L = [];
        if (her.p > .12) L.push(`cojeas (${pl(Math.ceil(her.p/her.cu),'día','días')})`);
        if (her.b > .12) L.push(`brazo herido (${pl(Math.ceil(her.b/her.cu),'día','días')})`);
        if (L.length){
          const d = document.createElement('div');
          d.innerHTML = `<div class="her24fin"><b>Te quedan:</b> ${L.join(' y ')}.</div>`;
          box.append(d);
        }
      }
    }
    return r;
  };
}
/* Rastro de sangre: al sangrar y moverte vas dejando gotas oscuras en el suelo */
const rast24={t:0};
{
  const v = battleTick;
  battleTick = function(dt){
    v(dt);
    if(!B||B.over)return;
    const p = P;
    if(!p||p.dead||!(p.her&&p.her.s>0))return;
    rast24.t -= dt;
    if(rast24.t>0)return;
    if(hyp(p.vx,p.vy)<22)return;
    rast24.t = .26;
    if(B.v3&&typeof parti==='function'){
      parti({x:pX(p.x)+R(-.12,.12),y:pY(p.x,p.y,0)+.02,z:pZ(p.y)+R(-.12,.12),vx:0,vy:0,vz:0,t:0,T:R(1.7,2.6),r:R(.05,.1),g:0,gr:0,fu:1,c:[.24,.02,.015],al:.72,ro:rnd()});
    }
  };
}
/* Nuevo encargo: heridas en pantalla - contador y letrero al ser herido */
const her24c={n:0,el:0};
const flashRojo={el:0};
function flashPonRojo(){
  if(flashRojo.el)return;
  flashRojo.el=document.createElement('div');
  flashRojo.el.id='flashRojo';
  const s=flashRojo.el.style;
  s.position='fixed';s.top=0;s.left=0;s.width='100%';s.height='100%';
  s.background='rgba(255,0,0,.3)';s.pointerEvents='none';s.zIndex=9999;
  s.transition='opacity .3s';
  document.body.append(flashRojo.el);
  flashRojo.el.style.opacity=1;
  setTimeout(()=>{flashRojo.el.style.opacity=0;},100);
  setTimeout(()=>{if(flashRojo.el.parentNode)flashRojo.el.parentNode.removeChild(flashRojo.el);flashRojo.el=0;},300);
}
function herPon24(){
  if(her24c.el)return;
  her24c.el=document.createElement('div');
  her24c.el.id='her24c';
  const s=her24c.el.style;
  s.position='fixed';s.left='10px';s.bottom=touch?'10px':'126px';/* encima de las barras, no sobre ellas */
  s.font='700 14px/1.2 "Grenze Gotisch",serif';s.color='#ffb37a';
  s.textShadow='0 1px 4px #000';s.pointerEvents='none';s.zIndex=40;
  s.padding='6px 10px';s.background='rgba(20,10,10,.7)';s.borderRadius='6px';
  s.border='1px solid rgba(255,179,122,.35)';
  s.transition='color .35s,text-shadow .35s';
  $('bh').append(her24c.el);/* solo se ve en batalla */
  her24c.el.textContent='Heridas: 0';
}
{
  const v=hiere;
  hiere=function(e,d,z,dt,from){
    const antes=e&&e.her?e.her.s:0;
    v(e,d,z,dt,from);
    if(e&&e.pl&&e.her&&e.her.s>antes){
      her24c.n++;
      herPon24();
      her24c.el.textContent='Heridas: '+her24c.n;
      letra(e,'Herido','#ff9d86');
      flashPonRojo();
    }
  };
}
/* Heridos en el suelo marcados: cruz roja y charco bajo los que esperan curarse */
{
  let r24v = 0, box24 = null, cx24 = 0, ly24 = 0;
  function charco24(x, y, t) {
    if (t < r24v) return;
    r24v = t;
    if (typeof lx != 'function') return;
    if (!box24) {
      box24 = document.createElement('div');
      box24.id = 'her24sh';
      box24.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:42;overflow:hidden';
      document.body.append(box24);
    }
    const d = document.createElement('i');
    d.textContent = '\u2716';
    d.style.cssText = `position:absolute;left:${(cx24 + R(-14, 14)).toFixed(1)}px;top:${(ly24 + R(-14, 14)).toFixed(1)}px;font-size:${R(18, 26).toFixed(0)}px;line-height:1;color:#d84a3c;opacity:.85;text-shadow:0 0 6px #000;animation:gota24 .6s linear forwards`;
    box24.append(d);
    setTimeout(() => d.remove(), 700);
    const l = document.createElement('i');
    l.style.cssText = `position:absolute;left:${(cx24 + R(-22, 22)).toFixed(1)}px;top:${(ly24 + R(-10, 10)).toFixed(1)}px;width:${R(8, 16).toFixed(0)}px;height:${R(6, 12).toFixed(0)}px;background:rgba(90,14,10,.4);border-radius:50%`;
    box24.append(l);
    setTimeout(() => l.remove(), 900);
  }
  const v24 = battleTick;
  battleTick = function (dt) {
    v24(dt);
    if (!B || B.over) return;
    const p = P;
    if (!p || p.dead) return;
    const list = h24.w.filter(u => !u.dead);
    if (list.length && B.v3) {
      const q = proy(pX(p.x), pY(p.x, p.y) + 6, pZ(p.y));
      if (q && isFinite(q[0]) && isFinite(q[1])) { cx24 = q[0]; ly24 = q[1]; }
    } else {
      const p0 = p;
      cx24 = p0.x; ly24 = p0.y - 26;
    }
    for (const u of list) {
      if (typeof parti == 'function' && rnd() < dt * .7) {
        parti({ x: pX(u.x) + R(-1, 1), y: pY(u.x, u.y) + .4, z: pZ(u.y) + R(-1, 1), vx: 0, vy: 0, vz: 0, t: 0, T: .5, r: R(.05, .12), g: 0, fu: 1, c: [.2, .05, .04], al: -.8, ro: 0 });
      }
    }
  };
}
/* Vendas a la vista: contador junto a las heridas y aviso al vendar */
const q24={t:0,w:0};
{
  const vh = hiere;
  hiere = function (e, d, z, dt, from) {
    const antes = e && e.her ? e.her.s : 0;
    vh(e, d, z, dt, from);
    if (!B || B.over || B.tp == 'instruccion') return;
    if (e && e.pl && e.her && e.her.s > antes && (z == 'c' || z == 'b' || z == 't')) {
      q24.w++;
      q24.t = B.t + 1.6;
      letra(e, 'Jadeo: quédate quieto a respirar', '#ffd9a0');
    }
  };
}
{
  const vb = battleTick;
  battleTick = function (dt) {
    vb(dt);
    if (q24.t > 0) {
      q24.t -= dt;
      if (q24.t <= 0 && q24.w) { q24.w = 0; if (P && !P.dead) snd('quejido', .5); }
    }
  };
}
/* Vendas a la vista: contador junto a las heridas y aviso al vendar */
const ven24 = { last: null };
{
  const v2 = battleTick;
  battleTick = function (dt) {
    v2(dt);
    if (!B || !P || B.over || B.t < 1) { ven24.last = null; return; }
    const n = (typeof S !== 'undefined' && S && S.ven != null) ? S.ven : 0;
    herPon24();
    if (her24c.el) {
      const t = 'Heridas: ' + her24c.n + ' · Vendas: ' + n;
      if (her24c.el.textContent !== t) her24c.el.textContent = t;
    }
    if (ven24.last != null && n < ven24.last && typeof aviso === 'function') aviso('Venda puesta. Te quedan ' + n);
    ven24.last = n;
  };
}
/* Gotas en el borde: si sangras, resbalan gotas oscuras por la pantalla */
const got24b = { t: 0, el: null, st: 0 };
function got24Pon() {
  if (got24b.st) return;
  got24b.st = 1;
  const st = document.createElement('style');
  st.id = 'got24st';
  st.textContent = '@keyframes got24caer{0%{transform:translateY(-14px);opacity:0}12%{opacity:.9}100%{transform:translateY(46vh);opacity:0}}';
  document.head.append(st);
}
function got24Gota() {
  got24Pon();
  if (!got24b.el) {
    got24b.el = document.createElement('div');
    got24b.el.id = 'got24';
    got24b.el.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:41;overflow:hidden';
    document.body.append(got24b.el);
  }
  if (got24b.el.childElementCount > 14) return;
  const d = document.createElement('i');
  const x = rnd() < .5 ? R(0, 10) : 100 - R(0, 10);
  const s = R(4, 8);
  d.style.cssText = `position:absolute;left:${x.toFixed(1)}%;top:${R(0, 30).toFixed(0)}vh;width:${s.toFixed(0)}px;height:${(s * 1.7).toFixed(0)}px;background:rgba(${R(110, 150).toFixed(0)},${R(8, 20).toFixed(0)},${R(8, 16).toFixed(0)},.85);border-radius:50% 50% 50% 50%/60% 60% 40% 40%;box-shadow:0 0 4px #200;animation:got24caer ${R(1.4, 2.4).toFixed(2)}s linear forwards`;
  got24b.el.append(d);
  setTimeout(() => d.remove(), 2600);
}
{
  const v24g = battleTick;
  battleTick = function (dt) {
    v24g(dt);
    if (!B || B.over) return;
    const p = P;
    if (!p || p.dead || !(p.her && p.her.s > 0)) { got24b.t = 0; return; }
    got24b.t -= dt;
    if (got24b.t > 0) return;
    got24b.t = R(.28, .55);
    got24Gota();
  };
}
