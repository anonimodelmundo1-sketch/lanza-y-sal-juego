/* Lanza y Sal: combate automático. Es la misma batalla, con la misma tropa, terreno y reglas, vista como un mapa y a más velocidad */
let SIM=null,solo0=0;
const VSIM=[2,7,18];
/* monta el campo sin gráficos: solo hace falta el terreno */
function montaSim(){const b={w:B.w,h:B.h,kind:B.tp=='arena'?'arena':B.o.kind,tp:B.tp,ar:B.tp=='arena',wall:B.wall,dec:[]};B.v3=b;B.T3=b.T=creaTerreno(b);for(const u of B.u){u.hd=u.a;suelo3(u,0)}}
function batallaSola(o){closeP();SIM={vel:OPT.vsim??1,L:[],cru:[],cam:null,ter:null,fin:0,ev:{},ac:0,top:{}};startBattle(Object.assign({},o,{solo:1}));if(!B){SIM=null;return}SIM.n0=[...B.n];SIM.n0=[0,1].map(s=>B.u.filter(u=>u.side==s&&!u.pl).length+B.rs[s].length);B.n=[...SIM.n0];
 const en=o.foe.map(z=>F[z.f]?.n).filter((x,i,L)=>x&&L.indexOf(x)==i).join(' y '),t=o.tipo=='asalto'?'La tropa asalta sin ti':o.tipo=='guarida'?'La tropa entra sin ti':'La tropa pelea sin ti';
 show(t,`Contra ${en}. Tú miras desde la retaguardia`,`<div class="simf"><div><b id="smA"></b><span id="smMA"></span></div><i><u id="smU"></u></i><div class="r"><b id="smB"></b><span id="smMB"></span></div></div><div class="simg"><div><canvas id="simc" aria-label="Mapa de la batalla"></canvas><p id="smL" aria-live="polite">Las filas se ponen en marcha.</p><p class="simleg" style="font-size:12px;color:var(--mute);margin:4px 0 0">✕ azul: caído de los tuyos · ✕ rojo: caído enemigo</p></div><div><div class="simb"><div class="tabs">${[['cargar','Cargar'],['avanzar','Avanzar'],['aguantar','Aguantar']].map(([k,n])=>bt('simO',n,k)).join('')}</div><div class="tabs">${['Despacio','Normal','Deprisa'].map((n,i)=>bt('simV',n,i)).join('')}</div></div>
 <div class="acts">${usar3D()&&o.mine.some(z=>z.me)?bt('simE','Entrar en la batalla','',0,'go'):''}${bt('simF','Ver el resultado')}${o.mine.some(z=>z.me)?bt('simR','Tocar retirada'):''}</div></div></div>`,false);pintaSimB();dibSim(0)}
const simDi=t=>{if(!SIM)return;const h=B?.t!=null&&typeof h05=='function'?h05(Math.round(B.t))+' · ':'';SIM.L.push(h+t);const e=$('smL');if(e)e.textContent=SIM.L.slice(-2).join('  ')};
function pintaSimB(){if(!B||!SIM)return;document.querySelectorAll('[data-a=simO]').forEach(b=>b.classList.toggle('on',b.dataset.v==B.grp[0].inf.o));document.querySelectorAll('[data-a=simV]').forEach(b=>b.classList.toggle('on',+b.dataset.v==SIM.vel))}
/* avanza la simulación dentro del tiempo que deja cada cuadro */
function pasaSim(real){if(!B?.sim)return;const S0=SIM,t0=performance.now(),lim=S0.fin?30:11;let m=1e9;if(!S0.ev.cho)for(const u of B.u)if(!u.side&&!u.dead&&u.tg)m=Math.min(m,hyp(u.tg.x-u.x,u.tg.y-u.y));const ap=m<1e8&&m>B.E.fr*300&&!B.ar.length?2.2:1;S0.ac=Math.min(S0.fin?1e9:3,S0.ac+Math.min(.1,real)*VSIM[S0.vel]*ap);if(S0.fin)S0.ac=1e9;
 while(S0.ac>.033&&B?.sim&&performance.now()-t0<lim){S0.ac-=.033;battleTick(.033);if(B?.sim)cuentaSim()}if(B?.sim&&SIM==S0)dibSim(real)}
/* parte de lo que va pasando */
function cuentaSim(){const e=SIM.ev,n=B.n,n0=SIM.n0,una=(k,c,t)=>{if(!e[k]&&c){e[k]=1;simDi(t)}};if(!e.fle)una('fle',B.ar.length,pick(['Silban las primeras flechas.','Los tiradores abren el baile.']));if(!e.cho)una('cho',B.u.some(u=>u.st=='wind'&&!u.rs),pick(['Las líneas chocan.','Escudo contra escudo. Ya no hay vuelta atrás.']));una('m1',n[0]<=n0[0]*.6,'Los tuyos ya han perdido a más de un tercio.');una('e1',n[1]<=n0[1]*.6,'El enemigo ha perdido a más de un tercio.');una('m2',n[0]<=n0[0]*.3,'Apenas quedan unos pocos de los tuyos en pie.');una('e2',n[1]<=n0[1]*.3,'Al enemigo le quedan cuatro valientes.');
 /* si nadie se decide, se acaba la luz */if(!B.over&&B.t>200+Math.max(0,B.tot[0]+B.tot[1]-160)*.6){const p=s=>B.u.reduce((a,u)=>a+(u.side==s&&!u.dead&&!u.rout?T[u.k].p*u.hp/u.max:0),0)+B.rs[s].reduce((a,q)=>a+T[q[0]].p,0);B.over=.6;B.win=p(0)>p(1);B.noche=1;simDi('Cae la noche y uno de los bandos cede el campo.')}}
function finSim(win,flee){const b=B,o=b.o;bajasC(b,win);b.solo=1;const lin=resumenSim(b,win,flee);SIM=null;B=null;closeP();o.end(win,b,flee);muestraResumenSim(lin)}
/* el capitán se cansa de mirar: la misma batalla pasa a primera persona, tal como está */
function entraSim(){if(!B?.sim||B.over||!usar3D())return;const o=B.o,m=g(S.eq.montura);SIM=null;closeP();B.sim=0;o.solo=0;const a=centro(0),b=centro(1);P.dead=0;P.fuera=0;P.hp=Math.max(20,S.hp);P.hor=!B.wall&&B.tp!='guarida'&&m?{hp:m.hp,max:m.hp,spd:m.spd*(1+S.sk.monta*.05),co:m.co,b:m.b}:null;if(a&&b){const an=Math.atan2(b[1]-a[1],b[0]-a[0]);P.a=an;P.x=cl(a[0]-Math.cos(an)*330,30,B.w-30);P.y=cl(a[1]-Math.sin(an)*330,30,B.h-30)}if(B.wall&&(P.x<B.wall.x)!=(B.wall.def==1))P.x=B.wall.x+(B.wall.def?-1:1)*200;P.zz=null;B.tot[0]++;for(const u of B.u){u.r3=null;u.zz=null}B.ar=[];mode='batalla';ptr.l=ptr.r=false;monta3(o);B.dep=0;TC.on=0;TC.sel.clear();haceEsq();ui_batalla(true);pideRaton(1);aviso('Entras en la batalla')}

/* ---------- mapa de la batalla ---------- */
function terrenoSim(){const e=B.w>5000?17:14,M0=500,w=Math.round((B.w+M0*2)/e),h=Math.round((B.h+M0*2)/e),c=mkc(w,h),x=c.getContext('2d'),I=x.createImageData(w,h),A=I.data,T0=B.T3,p=T0.B1.pol,hz=new Float32Array((w+1)*(h+1));for(let j=0;j<=h;j++)for(let i=0;i<=w;i++)hz[j*(w+1)+i]=T0.alt(i*e-M0,j*e-M0);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*(w+1)+i,sx=(hz[k+1]-hz[k])/e,sy=(hz[k+w+1]-hz[k])/e,l=cl(.86-sx*1.5-sy*1.1+(vn(i/3.1,j/3.1)-.5)*.13,.45,1.25),q=(j*w+i)*4,ag=T0.niv>-1e8?cl((T0.niv-5-hz[k])/7+.5,0,1):0,or=ag>0&&ag<1?.8:1;for(let n=0;n<3;n++)A[q+n]=255*Math.pow(cl(mix(p[n]*l*1.12,[.05,.2,.235][n]*(1.05-.3*cl((T0.niv-hz[k])/60,0,1)),ag)*or,0,1),1/2.2);A[q+3]=255}x.putImageData(I,0,0);return{c,e,M0}}
function dibSim(real){const cc=$('simc');if(!cc||!B)return;const dp=Math.min(2,devicePixelRatio||1),w=cc.clientWidth,h=cc.clientHeight;if(!w)return;if(cc.width!=Math.round(w*dp)||cc.height!=Math.round(h*dp)){cc.width=Math.round(w*dp);cc.height=Math.round(h*dp)}const c=cc.getContext('2d'),Q=SIM.ter||(SIM.ter=terrenoSim());
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const u of B.u)if(!u.dead&&!(u.rout&&u.side!=null&&(u.x<0||u.x>B.w))){x0=Math.min(x0,u.x);x1=Math.max(x1,u.x);y0=Math.min(y0,u.y);y1=Math.max(y1,u.y)}if(x0>x1){x0=B.w*.3;x1=B.w*.7;y0=B.h*.4;y1=B.h*.6}const z1=Math.min(w/(x1-x0+520),h/(y1-y0+420),.34),C=SIM.cam||(SIM.cam={x:(x0+x1)/2,y:(y0+y1)/2,z:z1}),k=1-Math.exp(-real*3.2);C.x+=((x0+x1)/2-C.x)*k;C.y+=((y0+y1)/2-C.y)*k;C.z+=(z1-C.z)*k;const z=C.z*dp;c.setTransform(1,0,0,1,0,0);c.fillStyle='#b98d5e';c.fillRect(0,0,cc.width,cc.height);c.setTransform(z,0,0,z,cc.width/2-C.x*z,cc.height/2-C.y*z);c.imageSmoothingEnabled=true;c.drawImage(Q.c,-Q.M0,-Q.M0,Q.c.width*Q.e,Q.c.height*Q.e);
 const px=1/z*dp;/* un píxel de pantalla en unidades del campo */const r=Math.max(15,6.4*px);if(B.wall){c.lineCap='butt';for(const[a,b]of B.wall.p){c.strokeStyle='rgba(40,20,20,.35)';c.lineWidth=66;c.beginPath();c.moveTo(B.wall.x+16,a);c.lineTo(B.wall.x+16,b);c.stroke();c.strokeStyle='#d9c6a4';c.lineWidth=52;c.beginPath();c.moveTo(B.wall.x,a);c.lineTo(B.wall.x,b);c.stroke()}}
 c.lineCap='round';for(const q of SIM.cru){c.strokeStyle=q[2]?'rgba(70,14,14,.55)':'rgba(30,50,60,.6)';c.lineWidth=r*.3;const e=r*.55;c.beginPath();c.moveTo(q[0]-e,q[1]-e);c.lineTo(q[0]+e,q[1]+e);c.moveTo(q[0]+e,q[1]-e);c.lineTo(q[0]-e,q[1]+e);c.stroke()}
 for(const u of [...B.u].sort((a,b)=>a.y-b.y)){if(u.dead||u.pl)continue;const f=FF(u.f),a=u.m?u.hd??u.a:u.a,t=T[u.k];c.save();c.translate(u.x,u.y);c.globalAlpha=u.rout?.55:1;c.fillStyle='rgba(30,10,20,.3)';c.beginPath();c.ellipse(r*.3,r*.45,r*(u.m?1.5:1),r*(u.m?1:.9),0,0,TAU);c.fill();c.rotate(a);if(u.m){c.fillStyle='#5a3a26';c.strokeStyle='#2b1526';c.lineWidth=r*.16;c.beginPath();c.ellipse(0,0,r*1.7,r*.72,0,0,TAU);c.fill();c.stroke()}
  /* arma */const g0=u.st=='wind'?1-cl(u.t/.4,0,1):u.st=='hit'?1:0;if(t.rng&&u.am>0&&!u.m||u.g=='arc'){c.strokeStyle='#3b2417';c.lineWidth=r*.26;c.beginPath();c.arc(r*.35,0,r*1.05,-1.05,1.05);c.stroke()}else{const l=(t.k.w=='pica'||t.k.w=='lanza'?2.7:1.8)*r;c.strokeStyle='#f4ead8';c.lineWidth=r*.24;c.beginPath();const b=u.st=='hit'?.5-u.t*3:u.st=='wind'?-.9*g0:.35;c.moveTo(Math.cos(b)*r*.6,Math.sin(b)*r*.6);c.lineTo(Math.cos(b)*l,Math.sin(b)*l);c.stroke()}
  c.fillStyle=f.c;c.strokeStyle=u.n||t.jefe?'#f7c766':u.side?'#2b1526':'#fdf5ec';c.lineWidth=r*(u.n||t.jefe?.34:.22);c.beginPath();c.arc(0,0,r*.86,0,TAU);c.fill();c.stroke();if(u.es>0){c.strokeStyle=f.l||'#e8d9be';c.lineWidth=r*.36;c.beginPath();c.arc(0,0,r*.98,.25,1.35);c.stroke()}c.restore()}
 for(const m of B.maq||[]){c.save();c.translate(m.x,m.y);c.strokeStyle=m.hp>0?'#4a2e1c':'rgba(60,40,30,.5)';c.lineWidth=r*.5;c.strokeRect(-r*2.4,-r*1.3,r*4.8,r*2.6);c.lineWidth=r*.42;c.beginPath();const a=m.sw<.6?1:-1;c.moveTo(-a*r*1.4,0);c.lineTo(a*r*4.4,0);c.stroke();c.restore()}for(const p of B.pie||[]){c.fillStyle='rgba(30,10,20,.3)';c.beginPath();c.arc(p.x,p.y,r*.5,0,TAU);c.fill();c.fillStyle='#4b3f3a';c.beginPath();c.arc(p.x,p.y-p.z*.4,r*(p.g?.62:.36),0,TAU);c.fill()}
 c.strokeStyle='rgba(43,21,38,.85)';c.lineWidth=1.3*px;c.beginPath();for(const a of B.ar){const l=hyp(a.vx,a.vy)||1;c.moveTo(a.x,a.y-a.z*.4);c.lineTo(a.x-a.vx/l*9*px,a.y-a.z*.4-a.vy/l*9*px)}c.stroke();
 c.setTransform(dp,0,0,dp,0,0);for(const u of B.u)if(!u.dead&&u.n)rotulo(c,u.n.split(' ')[0],((u.x-C.x)*z+cc.width/2)/dp,((u.y-C.y)*z+cc.height/2)/dp-13,13);
 const n=B.n,mo=v=>v>75?'moral alta':v>45?'moral firme':v>28?'vacilan':'rotos',fz=s=>{let x=0;const U=B.u;for(let i=0;i<U.length;i++){const u=U[i];if(u.side==s&&!u.dead&&!u.rout)x+=(T[u.k]?.p||1)*u.hp/(u.max||1)}const R=B.rs?.[s]||[];for(let i=0;i<R.length;i++)x+=(T[R[i][0]]?.p||1)*(R[i][1]??1);return x};const fa=fz(0),fb=fz(1),ft=Math.max(1,fa+fb);$('smA').textContent=`Los tuyos ${n[0]} · fuerza ${Math.round(fa)}`;$('smB').textContent=`${n[1]} ${n[1]==1?'enemigo':'enemigos'} · fuerza ${Math.round(fb)}`;$('smMA').textContent=mo(B.mor[0])+' ('+Math.round(B.mor[0])+')';$('smMB').textContent=mo(B.mor[1])+' ('+Math.round(B.mor[1])+')';$('smU').style.width=100*fa/ft+'%'}

/* ---------- después ---------- */
/* las bajas del enemigo cuentan aunque te retires o pierdas: parte se recupera, el resto no vuelve */
function mengua(L,c,fr=.62){for(const k in c||{}){let n=Math.round(c[k]*fr);for(const q of L){const u=q.a?.[k];if(!u||n<=0)continue;const m=Math.min(n,u.n);u.n-=m;n-=m;u.h=Math.min(u.h||0,u.n);if(u.n<=0)delete q.a[k]}}}
/* la tropa vuelve rota, pero tú no estabas en el campo: nadie te recoge medio muerto en la sal */
function rota(b){S.est.bat++;const[d,h]=aplicaBajas(b),q0=size(S.army);hurt(S.army,.12);const d1=q0-size(S.army),l=Math.round(S.coin*.1);S.coin-=l;S.fama=Math.max(0,S.fama-3);S.animo=-8;S.safe=7;save();const n=size(S.army);show('Derrota','La tropa vuelve rota',`<div class="res"><div><b>${d}</b>${d==1?'muerto':'muertos'}</div><div><b>${h}</b>${d==1?'herido':'heridos'}</div><div><b>${d1}</b>${d1==1?'se marcha':'se marchan'}</div><div><b>${n}</b>${n==1?'sigue contigo':'siguen contigo'}</div></div><p>${l?`En la huida se pierden ${pl(l,'dobla','doblas')} del carro. `:''}${n?'Os perdéis entre las dunas antes de que cierren el paso.':'Recoges el estandarte y te alejas a solas.'}</p><div class="acts">${bt('cerrar','Continuar','',0,'go')}</div>`,false)}

/* ---------- parte de la batalla: tres líneas al acabar ---------- */
/* lleva la cuenta de derribos por bando y oficio para poder decir quién destacó */
let cron05Ult=null,ns05Ult=null,parteFinal05Txt='';
const h05=t=>{t=Math.max(0,t|0);return 'H+'+((t/60)|0)+':'+String(t%60).padStart(2,'0')};
function asegCron05(ns){if(!ns.cron)ns.cron=['','','','','',''];while(ns.cron.length<6)ns.cron.push('');ns.t05=ns.t05||0;if(!ns.k05)ns.k05={};if(!ns.k05e)ns.k05e={};ns.bp05=ns.bp05||0;ns.cp05=ns.cp05||0;ns.pz05=ns.pz05||0;return ns.cron}
function actIdx05(id){return{antorchas:0,muro:1,barrios:2,capitan:3,amanece:4}[id]??0}
function top05(ns){const e=Object.entries(ns.k05||{}).sort((a,b)=>b[1]-a[1])[0];if(!e)return 'sin nombre señalado';const[k,n]=e;const nom=k=='jugador'?(typeof S!='undefined'&&S?.name||'Tú'):(T[k]?.n||'soldado');return esc(nom)+' ('+n+' '+(n==1?'derribo':'derribos')+')'}
function mejor05(ns){const e0=Object.entries(ns.k05||{}).sort((a,b)=>b[1]-a[1])[0];const e1=Object.entries(ns.k05e||{}).sort((a,b)=>b[1]-a[1])[0];const c0=e0?e0[1]:0,c1=e1?e1[1]:0;if(!c0&&!c1)return null;if(c0>=c1){const[k,n]=e0;const nom=k=='jugador'?(typeof S!='undefined'&&S?.name||'Tú'):(T[k]?.n||'soldado');return{side:0,nom:esc(nom),n}}const[k,n]=e1;const nom=k=='jugador'?(typeof S!='undefined'&&S?.name||'Tú'):(T[k]?.n||'soldado');return{side:1,nom:esc(nom),n}}
function ponCron05(ns,i,txt){const c=asegCron05(ns);if(!c[i])c[i]=txt;cron05Ult=c.slice();return c}
function setCron05(ns,i,txt){const c=asegCron05(ns);c[i]=txt;cron05Ult=c.slice();return c}
function marcaBar05(ns){const perd=(ns.bar||[]).filter(z=>z.perdido);if(perd.length<=(ns.bp05||0))return;const primero=!ns.bp05;ns.bp05=perd.length;const i=actIdx05(ns.id),c=asegCron05(ns);if(primero)ns.bar05t=h05(ns.t05||0);if(!Array.isArray(ns.bp05n)){ns.bp05n=[];ns.bp05t=[];if(c[i]){const m=c[i].match(/Barrio caído:\s*([^.]*)\.?/);if(m)for(const p of m[1].split(',').map(z=>z.trim()).filter(Boolean)){const mm=p.match(/^(.*?)(?:\s*\(a\s+([^)]*)\))?$/);ns.bp05n.push(mm[1]);ns.bp05t.push(mm[2]||ns.bar05t||h05(ns.t05||0))}}}const nuevos=perd.filter(z=>!ns.bp05n.includes(z.n));if(!nuevos.length){cron05Ult=c.slice();return}const nom=nuevos.map(z=>{const k=ns.bp05n.indexOf(z.n);return z.n+' ('+(ns.bp05t[k]||h05(ns.t05||0))+')'}).join(', ');const txt=' Barrio caído: '+nom+'.';if(c[i])c[i]+=txt;else c[i]=h05(ns.t05||0)+' · Barrios: '+txt;cron05Ult=c.slice()}
function marcaCap05(ns){if(!ns.capDown||ns.cp05)return;ns.cp05=1;const i=actIdx05('capitan'),c=asegCron05(ns),q=ns.capMat?(' a manos de '+esc(ns.capMat)):'';
 const txt=' El Cabeza de la Balanza cae'+q+'.';
 if(c[i]){if(!/Cabeza/.test(c[i]))c[i]+=txt;else if(ns.capMat&&!/a manos de/.test(c[i]))c[i]=c[i].replace(/\.*$/,'')+q+'.'}
 else c[i]=h05(ns.t05||0)+' · Capitán:'+txt;
 cron05Ult=c.slice()}
function marcaPozo05(ns){if(!ns.pozo||ns.pz05||!ns.pozo.perdido)return;ns.pz05=1;ns.pz05t=h05(ns.t05||0);const c=asegCron05(ns),i=actIdx05(ns.id),txt=' El pozo se cae a las '+ns.pz05t+' y se agota.';if(c[i])c[i]+=txt;else c[i]=h05(ns.t05||0)+' · Pozo: '+txt;cron05Ult=c.slice()}
function cron05Tick(){if(!B?.ns)return;const ns=B.ns;asegCron05(ns);marcaBar05(ns);marcaCap05(ns);marcaPozo05(ns)}
function nom05(u){if(!u)return 'mano anónima';if(u.pl)return(typeof S!='undefined'&&S?.name||'Tú');return T[u.k]?.n||'soldado'}
const dieSim0=die;
die=function(e,from){if(B?.sim&&SIM&&from&&from.side!=null&&!e.dead&&(from.k||from.pl)){const k=from.pl?'jugador':from.k;SIM.top[from.side+'|'+k]=(SIM.top[from.side+'|'+k]||0)+1}if(B?.ns&&from&&from.side===0&&!e.dead&&(from.k||from.pl)){const ns=B.ns;asegCron05(ns);const k=from.pl?'jugador':from.k;ns.k05[k]=(ns.k05[k]||0)+1;cron05Ult=ns.cron.slice()}if(B?.ns&&from&&from.side===1&&!e.dead&&(from.k||from.pl)){const ns=B.ns;asegCron05(ns);const k=from.pl?'jugador':from.k;ns.k05e[k]=(ns.k05e[k]||0)+1;cron05Ult=ns.cron.slice()}if(B?.ns&&!e.dead&&e===B.ns.cap&&!B.ns.capMat){B.ns.capMat=nom05(from);B.ns.capMatSide=from?.side??null}return dieSim0(e,from)};
function resumenSim(b,win,flee){let d;if(flee)d='La retirada decidió el campo: los tuyos dejaron de pelear.';else if(b.noche)d=win?'Cayó la noche y el enemigo cedió el campo.':'Cayó la noche y el enemigo aguantó el campo.';else{const mf=win?b.mor[1]:b.mor[0];if(mf<36)d=win?'Se quebró la moral enemiga antes que sus filas.':'Se quebró la moral de los tuyos antes que sus filas.';else d=win?'El empuje de los tuyos rompió la línea enemiga.':'El empuje enemigo rompió la línea de los tuyos.'}
 const top=Object.entries(SIM?.top||{}).sort((a,b)=>b[1]-a[1])[0];let q;if(top){const[lado,k]=top[0].split('|'),n=k=='jugador'?S.name:(T[k]?.n||'soldado');q=lado=='0'?`Destacó ${esc(n)} con ${pl(top[1],'derribo','derribos')}.`:`Del enemigo destacó ${esc(n)} con ${pl(top[1],'derribo','derribos')}.`}else q='Nadie tuvo tiempo de destacar.';const bajas=Object.values(b.cas||{}).reduce((a,n)=>a+n,0);let p=!bajas?'No se perdió a nadie de los tuyos.':`Se perdió a ${bajas} ${bajas==1?'hombre':'hombres'} de los tuyos.`;if(!win)p+=' Se perdió el campo.';return[d,q,p]}
function muestraResumenSim(lin){const p=$('pn');if(!p)return;const c=p.querySelector('.in'),e=document.createElement('div');e.className='simres';e.style.cssText='margin:10px 0 14px;padding:10px 12px;border-left:3px solid #b9975b;background:rgba(185,151,91,.13)';e.innerHTML=lin.map(t=>`<p style="margin:2px 0">${t}</p>`).join('');c?c.insertBefore(e,c.firstChild):p.insertBefore(e,p.firstChild)}

/* ---------- La noche de los pozos: crónica de cinco líneas ---------- */
function cron05Cierra(ns,win){if(!ns)return;const c=asegCron05(ns),t=h05(ns.t05||0);marcaBar05(ns);marcaCap05(ns);marcaPozo05(ns);ns05Ult=ns;try{const vivos=(ns.bar||[]).filter(z=>!z.perdido).map(z=>z.n);const pz=ns.pozo?.perdido?'perdido':'salvado';let mat='';if(ns.capDown&&ns.capMat)mat='<p class="mat05" style="margin:4px 0 6px;padding:4px 8px;background:rgba(160,90,40,.18);border-left:3px solid #c48a3a;font-weight:700">'+esc(ns.capMat)+' derribó al Cabeza de la Balanza.</p>';parteFinal05Txt='<p class="parte05" style="margin:2px 0 8px;font-weight:600">Barrios que aguantaron: '+(vivos.length?vivos.join(', '):'ninguno')+'. Pozo: '+pz+'.</p>'+mat}catch(e){parteFinal05Txt=''}
 if(!c[0])c[0]=h05(0)+' · Antorchas: El Cruce enciende fuegos y aguanta la primera embestida.';
 if(!c[1])c[1]=h05(ns.t05||0)+' · Muro: la Balanza prueba la brecha.';
 if(!c[2]){const perd=(ns.bar||[]).filter(z=>z.perdido).map(z=>z.n);c[2]=h05(ns.t05||0)+' · Barrios: '+(perd.length?'cae '+perd.join(', ')+'.':'los barrios resisten.');}
 if(!c[3])c[3]=h05(ns.t05||0)+' · Capitán: '+(ns.capDown?'el Cabeza cae'+(ns.capMat?' a manos de '+esc(ns.capMat):'')+' ante la muralla.':'el Cabeza no llega a caer.');
  const pz=ns.pozo?.perdido?'aunque el pozo se cayó a las '+(ns.pz05t||'antes del amanecer'):'y el pozo sigue en pie';
  c[4]=t+' · Amanece: '+(win?'El Cruce aguanta':'la defensa cede antes del alba')+' '+pz+'. Más derribos: '+top05(ns)+'.';
  const ma05=mejor05(ns);if(ma05){const et=ma05.side===0?'Héroe de la noche':'Azote de la noche';c[5]=t+' · '+et+': '+ma05.nom+' ('+ma05.n+' '+(ma05.n==1?'derribo':'derribos')+').'}else c[5]='';
  cron05Ult=c.slice();return c}
function cron05Html(c){if(!c||!c.some(Boolean))return'';const L=c.filter(Boolean).map(x=>`<p style="margin:2px 0">${x}</p>`).join('');return `<div class="cron05" style="margin:10px 0 12px;padding:10px 12px;border-left:3px solid #8a5a2b;background:rgba(120,70,30,.10)"><p style="margin:0 0 6px;font-weight:700">Crónica de la noche</p>${L}</div>`}
function parteFinal05(ns){return parteFinal05Txt||''}
addEventListener('load',()=>{
 if(typeof alActo=='function')alActo((id,ns)=>{
  asegCron05(ns);const t=h05(ns.t05||0);
  if(id=='antorchas')ponCron05(ns,0,t+' · Antorchas: se encienden los fuegos y la Balanza tantea el muro.');
  if(id=='muro')ponCron05(ns,1,t+' · Muro: suben por la brecha y la defensa los contiene a hierro.');
  if(id=='barrios'){const v=(ns.bar||[]).filter(z=>!z.perdido).length;ponCron05(ns,2,t+' · Barrios: la pelea baja a las calles; quedan '+v+' '+(v==1?'barrio':'barrios')+' en pie.');}
  if(id=='capitan')ponCron05(ns,3,t+' · Capitán: el Cabeza de la Balanza entra al campo.');
  if(id=='amanece'){cron05Cierra(ns,true);}
 });
 const bt0=typeof battleTick=='function'?battleTick:null;
 if(bt0)battleTick=function(dt){
  bt0(dt);
  if(B?.ns){const ns=B.ns;asegCron05(ns);ns.t05=(ns.t05||0)+dt;cron05Tick();if(B.over&&B.o?.noche&&!ns._cron05fin){ns._cron05fin=1;cron05Cierra(ns,!!B.win);}}
 };
  const sw=typeof show=='function'?show:null;
  if(sw)show=function(t,s,h,...z){
   try{if(B?.ns?.cron&&/resultado|victoria|derrota|amanece|cruce/i.test(String(t)+' '+String(s))){cron05Cierra(B.ns,!!B.win);h=cron05Html(B.ns.cron)+parteFinal05()+h}else if(!B?.ns&&cron05Ult&&/resultado|victoria|derrota|amanecer|cruce/i.test(String(t)+' '+String(s))){h=cron05Html(cron05Ult)+parteFinal05()+h}}catch(e){}
   return sw(t,s,h,...z);
  };
  setTimeout(()=>{
   if(typeof hudBatalla!='function')return;
   const hb05=hudBatalla;let bar05=null,la05=null,lb05=null,crl05=null,crl05t='',dest05=null,dest05t='',av05=null,av05t='';
   const fuerza05=side=>{let s=0;const U=B.u;for(let i=0;i<U.length;i++){const u=U[i];if(u.side==side&&!u.dead&&!u.rout)s+=(T[u.k]?.p||1)*u.hp/(u.max||1)}const R=B.rs?.[side]||[];for(let i=0;i<R.length;i++)s+=(T[R[i][0]]?.p||1)*(R[i][1]??1);return s};
   hudBatalla=function(){
    hb05();
    if(!B)return;
    const fa=fuerza05(0),fb=fuerza05(1),tot=Math.max(1,fa+fb),pa=100*fa/tot;
    const u=$('fU');if(u){u.style.width=pa+'%';u.style.background='#6ea8dc';u.parentElement.style.background='#c96558'}
    if(!bar05){const f=$('force');if(f&&!f.querySelector('.fz05')){bar05=document.createElement('div');bar05.className='fz05';bar05.style.cssText='display:flex;justify-content:space-between;font-size:11px;line-height:1.2;margin-top:2px;opacity:.92';la05=document.createElement('span');lb05=document.createElement('span');la05.style.color='#a9d4ff';lb05.style.color='#f2b0a6';lb05.style.textAlign='right';bar05.append(la05,lb05);f.appendChild(bar05)}}
    if(!la05||!lb05){const f=$('force');if(f){la05=f.querySelector('.fz05 span');lb05=f.querySelector('.fz05 span:last-child')}}
    if(la05)la05.textContent='Tu fuerza '+Math.round(fa);
    if(lb05)lb05.textContent=Math.round(fb)+' su fuerza';
    if(!crl05){const f=$('force');if(f&&!f.querySelector('.crl05')){crl05=document.createElement('div');crl05.className='crl05';crl05.style.cssText='display:none;margin-top:4px;font-size:10px;line-height:1.25;color:#f0d9b8;opacity:.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%';f.appendChild(crl05)}}
     if(crl05){if(B?.ns){let t='';const c=B.ns.cron||[];for(let i=c.length-1;i>=0;i--)if(c[i]){t=c[i];break}if(!t)t=h05(B.ns.t05||0)+' · La noche comienza.';const vivos=(B.ns.bar||[]).filter(z=>!z.perdido).length,totb=(B.ns.bar||[]).length||3,pz=B.ns.pozo?.perdido?'pozo perdido':'pozo en pie';t='Barrios '+vivos+'/'+totb+' · '+pz+' · '+t;if(t!==crl05t){crl05t=t;crl05.textContent=t}const mal05=B.ns.pozo?.perdido||vivos<totb;crl05.style.color=mal05?'#ff9a8a':'#f0d9b8';crl05.style.fontWeight=mal05?'700':'400';crl05.style.display='block'}else{crl05.style.display='none';crl05t=''}}
    if(!dest05){const f=$('force');if(f&&!f.querySelector('.dest05')){dest05=document.createElement('div');dest05.className='dest05';dest05.style.cssText='margin-top:3px;font-size:10px;line-height:1.25;color:#f0d9b8;opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%';f.appendChild(dest05)}}
    if(dest05){if(B?.ns){const d='Destaca: '+top05(B.ns);if(d!==dest05t){dest05t=d;dest05.textContent=d}dest05.style.display='block'}else{dest05.style.display='none';dest05t=''}}
    if(!av05){const f=$('force');if(f&&!f.querySelector('.av05')){av05=document.createElement('div');av05.className='av05';av05.style.cssText='display:none;margin-top:3px;font-size:10px;line-height:1.25;color:#ffb4a6;opacity:.95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%';f.appendChild(av05)}}
    if(av05){if(B?.ns){let txt='',mal=0;if(B.ns.pozo?.perdido){txt='¡El agua del pozo se ha perdido! ('+(B.ns.pz05t||'antes del amanecer')+')';mal=1}else if(Array.isArray(B.ns.bp05n)&&B.ns.bp05n.length){const k=B.ns.bp05n.length-1;txt='¡Barrio caído: '+B.ns.bp05n[k]+'! ('+(B.ns.bp05t[k]||'')+')';mal=1}if(txt){if(txt!==av05t){av05t=txt;av05.textContent=txt}av05.style.display='block';av05.style.fontWeight='700';av05.style.color=mal?'#ff9a8a':'#f0d9b8'}else{av05.style.display='none';av05t=''}}else{av05.style.display='none';av05t=''}}
   };
  },0);
});
