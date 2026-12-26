/* Lanza y Sal: utilidades, sonido y datos del juego */
const $=i=>document.getElementById(i),TAU=Math.PI*2,PI=Math.PI,rnd=Math.random,hyp=Math.hypot;
const R=(a,b)=>a+rnd()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,pick=a=>a[Math.floor(rnd()*a.length)];
const adiff=(a,b)=>{let d=(a-b)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const seeded=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pl=(n,a,b)=>`${n} ${n==1?a:b}`;

/* ---------- opciones ---------- */
let OPT={son:true,mus:true,vol:.7,dif:'normal',sangre:true,temblor:!calm,v3d:true,cal:'auto',sens:1,ayudas:true};
try{OPT=Object.assign(OPT,JSON.parse(localStorage.getItem('lys-opt2')||'{}'))}catch{}
const saveOpt=()=>{try{localStorage.setItem('lys-opt2',JSON.stringify(OPT))}catch{}};
const DIF={facil:{n:'Escudero',dano:.6,tam:.85,per:.45,tac:.1,sal:1,t:'Recibes menos daño, los enemigos son torpes y las partidas, más pequeñas. Nunca te atacan más de dos a la vez.'},normal:{n:'Veterano',dano:1,tam:1,per:.75,tac:.4,sal:1,t:'Un combate equilibrado, con daño y avisos en pantalla. Nunca te atacan más de dos a la vez.'},real:{per:1.05,tac:.75,sal:1.15,n:'Realista',t:'Uno o dos golpes tumban a un soldado ligero, y entre dos y cuatro te tumban a ti si vas mal protegido. La malla y las láminas protegen de verdad, las heridas pesan y nada en pantalla te avisa de los ataques.',dano:1.6,tam:1,letal:1.9,mal:7},dura:{n:'Leyenda',per:1.3,tac:.95,sal:1.3,dano:1.8,tam:1.3,letal:1.9,mal:7,t:'Como Realista, pero con enemigos expertos, partidas más grandes y soldadas más caras. Para quien busque sufrir.'}};
/* la dificultad realista es la de serie; quien ya jugaba la recibe una vez y puede cambiarla */
if(!DIF[OPT.dif]||(OPT.ver||0)<3){OPT.dif='normal';OPT.ver=3;saveOpt()}
const REAL=()=>OPT.dif=='real'||OPT.dif=='dura';

/* ---------- sonido, todo sintetizado ---------- */
let AC,OUT,NOISE,windG,PAN=0,PNS=[],DST=null;
function wake(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();OUT=AC.createGain();const k=AC.createDynamicsCompressor();OUT.connect(k).connect(AC.destination);DST=OUT;PNS=[-1,-.66,-.33,0,.33,.66,1].map(p=>{if(!p||!AC.createStereoPanner)return OUT;const n=AC.createStereoPanner();n.pan.value=p;n.connect(OUT);return n});
 NOISE=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const a=NOISE.getChannelData(0);let b=0;for(let i=0;i<a.length;i++){const w=rnd()*2-1;b=.97*b+.03*w;a[i]=w*.5+b*3}
 const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=NOISE;s.loop=true;f.type='bandpass';f.frequency.value=380;f.Q.value=.6;windG=AC.createGain();windG.gain.value=0;s.connect(f).connect(windG).connect(OUT);s.start()}
 if(AC.state=='suspended')AC.resume();OUT.gain.value=OPT.son?OPT.vol:0}catch{}}
function tone(f,d,v=.08,ty='triangle',f2=f,w=0,at=.004){if(!AC||!OPT.son||!(v>1e-5))return;v=Math.max(v,2e-4);const t=AC.currentTime+w,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(DST);o.start(t);o.stop(t+d+.02)}
function hiss(d,v,fr,w=0,q=1){if(!AC||!OPT.son||!(v>1e-5))return;v=Math.max(v,2e-4);const t=AC.currentTime+w,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NOISE;f.type='bandpass';f.frequency.value=fr;f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(DST);s.start(t,rnd()*1.4);s.stop(t+d)}
const SFX={
 tajo:v=>hiss(.16,.16*v,R(1300,1900)),
 golpe:v=>{hiss(.1,.4*v,R(380,560));tone(R(110,140),.12,.16*v,'sine',48)},
 metal:v=>{for(const f of[1180,1730,2490])tone(f*R(.94,1.07),R(.12,.3),.035*v,'square',f*.97);hiss(.05,.2*v,4200)},
 madera:v=>{hiss(.09,.34*v,850,0,2);tone(210,.07,.1*v,'triangle',120)},
 rompe:v=>{hiss(.3,.5*v,900);hiss(.2,.3*v,2600,.05)},
 flecha:v=>{hiss(.12,.12*v,2900);tone(330,.06,.05*v,'triangle',170)},
 clava:v=>hiss(.06,.22*v,1400,0,3),
 casco:v=>{hiss(.05,.2*v,R(180,260),0,2)},
 paso:v=>hiss(.05,.075*v,R(420,680),0,1.5),
 trabu:v=>{hiss(.55,.3*v,R(240,320),0,4);tone(130,.5,.06*v,'sawtooth',70);hiss(.5,.26*v,900,.36,1.2)},
 derrumbe:v=>{hiss(.9,.75*v,150,0,.7);tone(58,.7,.3*v,'sine',28);for(let i=0;i<5;i++)hiss(.12,.2*v,R(500,1300),.12+i*.09,2)},
 lluvia:v=>hiss(1.6,.05*v,R(2600,3600),0,.6),
 patada:v=>{hiss(.12,.4*v,300);tone(90,.12,.18*v,'sine',45)},
 relincho:v=>{for(let i=0;i<7;i++)tone(900-i*70+(i%2)*110,.09,.05*v,'sawtooth',760-i*60,i*.07)},
 cuerno:v=>{for(const[f,w,d]of[[147,0,1.1],[220,.05,1.1],[196,.75,1.5],[294,.78,1.5]]){tone(f,d,.07*v,'sawtooth',f*1.01,w,.12);tone(f*2,d,.02*v,'triangle',f*2,w,.12)}},
 arenga:v=>{for(let i=0;i<9;i++)hiss(.7,.1*v,R(420,900),i*.05,5);SFX.cuerno(v*.7)},
 clamor:v=>{for(let i=0;i<12;i++)hiss(R(.8,1.6),.07*v,R(400,1100),i*.06,6)},
 moneda:v=>{for(let i=0;i<3;i++)tone(R(2100,2900),.12,.035*v,'triangle',R(2100,2900),i*.05)},
 sube:v=>[294,370,440,587].forEach((f,i)=>{tone(f,.6,.06*v,'triangle',f,i*.12);tone(f/2,.7,.04*v,'sine',f/2,i*.12)}),
 cae:v=>{tone(98,1.6,.16*v,'sawtooth',49,0,.05);tone(147,1.4,.08*v,'triangle',73,.1,.05)},
 pagina:v=>hiss(.12,.08*v,2400),
 parada:v=>{tone(1760,.5,.055*v,'triangle',1640);tone(2637,.42,.038*v,'triangle',2500);tone(880,.07,.05*v,'square',820);hiss(.22,.2*v,5200,0,1.4);hiss(.05,.18*v,1200)}};
/* carga de caballería: retumbar de cascos al galope, cuerpo derribado y choque contra picas o escudos */
SFX.galope=v=>{hiss(.1,.34*v,120,0,1.3);tone(64,.16,.2*v,'sine',40,0,.02);hiss(.035,.16*v,R(320,520),0,2)};
SFX.derribo=v=>{hiss(.14,.42*v,240,0,1.4);tone(96,.16,.2*v,'sine',52);hiss(.09,.2*v,1500,.02,2)};
SFX.estrellon=v=>{hiss(.22,.55*v,180,0,1.2);tone(74,.3,.34*v,'sawtooth',38);hiss(.16,.3*v,1700,.03,2.2);hiss(.1,.2*v,3200,.06,3)};
/* huida de un grupo: gritos que se pierden y carreras entre el polvo */
SFX.huida=v=>{for(let i=0;i<5;i++){const f=R(360,540)-i*24;tone(f,.34,.045*v,'sawtooth',f*.6,i*.07,.05)}hiss(.55,.16*v,780,0,2.2);hiss(.3,.08*v,2300,.12,3)};
/* impactos distintos: escudo, malla y carne; y flecha que pasa cerca */
SFX.escudo=v=>{hiss(.08,.38*v,R(520,760),0,1.8);tone(R(150,190),.09,.14*v,'triangle',90);hiss(.03,.12*v,1800,.01,2)};
SFX.malla=v=>{for(const f of[980,1420,2100,3200])tone(f*R(.93,1.08),R(.09,.2),.03*v,'square',f*.96);hiss(.06,.22*v,3600,0,1.2);tone(R(220,280),.06,.05*v,'triangle',160)};
SFX.carne=v=>{hiss(.07,.24*v,R(260,420),0,1.1);tone(R(90,120),.1,.12*v,'sine',55);hiss(.04,.1*v,900,.01,1.6)};
SFX.silba=v=>{hiss(.14,.12*v,R(2600,3800),0,4.5);tone(R(1800,2600),.1,.018*v,'sine',R(1200,1700),0,.01)};
SFX.cuernoCorto=v=>{for(const[f,w,d]of[[196,0,.2],[262,.03,.24],[196,.22,.32]]){tone(f,d,.055*v,'sawtooth',f*1.01,w,.05);tone(f*2,d,.016*v,'triangle',f*2,w,.05)}};
SFX.chapo27=v=>{hiss(.2,.12*v,R(900,1400),0,.9);tone(R(170,250),.16,.045*v,'sine',R(85,125));hiss(.1,.06*v,R(2600,3600),.02,2.4)};
const sLast={};let sndCtx27=null;function snd(k,v=1){const n=performance.now();const p=PAN;PAN=0;if(!(v>.002)||!AC||n-(sLast[k]||0)<55)return;sLast[k]=n;let k2=k;if(sndCtx27){if(k=='madera'&&sndCtx27.blo)k2='escudo';else if(k=='golpe'||k=='metal'||k=='madera')k2=sndCtx27.blo?'escudo':sndCtx27.malla?'malla':'carne';else if(k=='clava'&&sndCtx27.blo)k2='escudo'}DST=PNS[Math.round((p+1)*3)]||OUT;try{SFX[k2]?.(v)}finally{DST=OUT}}
/* música: modo frigio propio, frases al azar sobre un bordón; tambores en combate */
const ESC=[0,1,4,5,7,8,10,12,13,16,17,19,20];let mT=1,mD=4,mB=0,dT=0,dI=0;
function pluck(f,v,w=0){tone(f,1.7,v,'triangle',f,w);tone(f*2.003,.7,v*.35,'sine',f*2,w);hiss(.02,v*.7,f*4,w,3)}
let nsTension27=0, amanece27=false;
function music(dt,modo,int=0){if(windG&&AC){let w=!OPT.son?0:modo=='mapa'?.16+.08*Math.sin(tm*.31):modo=='batalla'?.1:.07;if(modo=='batalla'&&B?.ns){if(B.ns.id=='amanece')w=.03;else w=.1+.04*nsTension27}windG.gain.value+=(w-windG.gain.value)*Math.min(1,dt)}
 if(!AC||!OPT.son||!OPT.mus)return;
 if(modo=='batalla'&&B?.ns&&B.ns.id=='amanece'){if(rnd()<dt*.9){const f=R(1800,3200);tone(f,R(.08,.16),.04,'sine',f*R(1.15,1.35))}return}
 if(modo=='batalla'){const ii=B?.ns?cl(int+nsTension27*.45,0,1):int;dT-=dt;if(dT<0){dT=mix(.27,.19,ii);const p='x..xx.x.x.xx'[dI%12],g=dI%12==0;if(p=='x'){tone(g?62:R(88,96),.24,g?.3:.17,'sine',38);hiss(.05,g?.14:.07,240)}if(dI%24==0)tone(73.4,3,.035,'sawtooth',73.4,0,.4);if(dI%6==3&&rnd()<.5)hiss(.05,.05,5200);dI++}return}
 mT-=dt;if(mT<0){if(mB<=0){mB=RI(4,9);mT=R(1.4,3.4);if(rnd()<.6){tone(73.4,4.5,.03,'sine',73.4,0,.8);tone(110,4.5,.018,'sine',110,0,.8)}return}mB--;mT=pick([.28,.28,.42,.56,.84]);mD=cl(mD+pick([-2,-1,-1,0,1,1,2]),0,12);if(!mB)mD=pick([0,4,7]);const f=146.8*2**(ESC[mD]/12);pluck(f,.05);if(rnd()<.18)pluck(f*.75,.025,.03)}}
let tm=0,touch=matchMedia('(pointer:coarse)').matches;

/* ---------- facciones ---------- */
const F={
 garza:{n:'Casa Garza',c:'#2f6d78',d:'#173f48',l:'#5fa3ab'},ocre:{n:'Liga del Ocre',c:'#b7602c',d:'#6f3414',l:'#e09a62'},espino:{n:'Hermandad del Espino',c:'#74305a',d:'#431733',l:'#ab6390'},
 libre:{n:'Villa franca',c:'#d9cbbb',d:'#94826f',l:'#f4ebdf'},jugador:{n:'Tu compañía',c:'#cf9630',d:'#7f5312',l:'#f0ca7c'},salteador:{n:'Salteadores',c:'#6b5647',d:'#3a2d25',l:'#97806c'},balanza:{n:'La Balanza',c:'#33343c',d:'#17181d',l:'#6d707d'}};
const LAF={garza:'la Casa Garza',ocre:'la Liga del Ocre',espino:'la Hermandad del Espino',libre:'la villa franca',jugador:'tu compañía',salteador:'los salteadores',balanza:'la Balanza'},laF=f=>LAF[f]||f,laM=f=>{const t=laF(f);return t[0].toUpperCase()+t.slice(1)};
const NAC=['garza','ocre','espino'],ESP={garza:'piquero',ocre:'ballestero',espino:'venablo'};

/* ---------- tropas ----------
 dt tipo de daño: c corte, p punta, g golpe. es escudo (aguante). bl habilidad de bloqueo. k aspecto */
const T={
 leva:{n:'Leva',hp:46,dmg:13,dt:'p',arm:1,spd:92,reach:82,cd:1.25,p:1,sal:1,xp:14,up:['infante','arquero'],bl:.08,k:{t:'tela',h:0,w:'lanza'}},
 infante:{n:'Infante',hp:68,dmg:19,dt:'c',arm:6,spd:92,reach:56,cd:1.05,p:2,sal:3,cu:35,xp:34,up:['guardia','piquero','jinete'],es:70,bl:.3,k:{t:'cuero',h:1,w:'espada',s:'redondo'}},
 arquero:{n:'Arquero',hp:50,dmg:19,dt:'p',arm:2,spd:94,reach:46,cd:2.1,p:2,sal:3,cu:35,xp:34,up:['tirador','ballestero','venablo'],rng:560,am:26,pr:'flecha',k:{t:'tela',h:0,w:'arco'}},
 guardia:{n:'Guardia de escudo',hp:104,dmg:25,dt:'c',arm:16,spd:86,reach:56,cd:1,p:4,sal:6,cu:80,es:130,bl:.5,k:{t:'malla',h:2,w:'hacha',s:'largo'}},
 piquero:{n:'Piquero',hp:84,dmg:26,dt:'p',arm:11,spd:84,reach:126,cd:1.35,p:3.6,sal:6,cu:80,bl:.12,ac:1,k:{t:'cuero',h:4,w:'pica'}},
 tirador:{n:'Tirador de caña',hp:66,dmg:32,dt:'p',arm:6,spd:96,reach:46,cd:1.6,p:3.6,sal:6,cu:80,rng:660,am:32,pr:'flecha',k:{t:'cuero',h:1,w:'arco'}},
 ballestero:{n:'Ballestero',hp:72,dmg:52,dt:'p',arm:9,spd:84,reach:46,cd:3.6,p:3.8,sal:6,cu:85,rng:620,am:18,pr:'virote',k:{t:'cuero',h:4,w:'ballesta'}},
 venablo:{n:'Hostigador',hp:76,dmg:42,dt:'p',arm:6,spd:108,reach:58,cd:2,p:3.6,sal:6,cu:80,rng:290,am:4,pr:'venablo',es:60,bl:.3,k:{t:'tela',h:1,w:'espada',s:'redondo'}},
 jinete:{n:'Jinete ligero',hp:86,dmg:25,dt:'c',arm:8,spd:225,reach:66,cd:1.1,p:4,sal:8,cu:140,xp:70,up:['coraza'],m:95,bl:.15,k:{t:'cuero',h:1,w:'alfanje',co:1}},
 coraza:{n:'Lancero de coraza',hp:130,dmg:39,dt:'p',arm:22,spd:212,reach:100,cd:1.3,p:7,sal:14,cu:260,m:165,bl:.15,k:{t:'laminas',h:3,w:'lanza',co:0,b:1}},
 bandido:{n:'Salteador',hp:48,dmg:14,dt:'c',arm:2,spd:96,reach:54,cd:1.15,p:1.2,bl:.1,k:{t:'tela',h:0,w:'hacha'}},
 hondero:{n:'Arquero furtivo',hp:42,dmg:15,dt:'p',arm:1,spd:96,reach:46,cd:2.4,p:1.4,rng:480,am:18,pr:'flecha',k:{t:'tela',h:0,w:'arco'}},
 flechero:{n:'Arquero a caballo',hp:78,dmg:18,dt:'p',arm:4,spd:224,reach:58,cd:1.9,p:4.2,sal:9,m:80,rng:430,am:24,pr:'flecha',bl:.1,per:.6,k:{t:'cuero',h:0,w:'arco',co:2}},
 batidor:{n:'Batidor montado',hp:72,dmg:20,dt:'c',arm:4,spd:228,reach:66,cd:1.2,p:3,m:75,bl:.1,k:{t:'tela',h:0,w:'alfanje',co:2}},
 cabecilla:{per:.85,n:'Cabecilla',hp:175,dmg:30,dt:'c',arm:13,spd:100,reach:62,cd:1,p:5,es:90,bl:.45,jefe:1,k:{t:'malla',h:2,w:'hacha',s:'redondo'}},
 sayon:{n:'Sayón de la Balanza',hp:98,dmg:27,dt:'g',arm:15,spd:90,reach:56,cd:1.05,p:4,es:110,bl:.42,k:{t:'laminas',h:2,w:'maza',s:'largo'}},
 virote:{n:'Virotero de la Balanza',hp:70,dmg:50,dt:'p',arm:9,spd:86,reach:46,cd:3.4,p:3.7,rng:620,am:18,pr:'virote',k:{t:'cuero',h:4,w:'ballesta'}},
 maestre:{per:1.05,n:'Maestre Ulpiano Reta',hp:380,dmg:44,dt:'c',arm:26,spd:112,reach:82,cd:.95,p:16,bl:.5,jefe:1,hero:1,k:{t:'laminas',h:3,w:'montante',capa:'#7a1f2d'}},
 monigote:{n:'Monigote',hp:60,dmg:4,dt:'g',arm:0,spd:70,reach:50,cd:2.4,p:.2,bl:0,k:{t:'tela',h:0,w:'espada'}}};
/* cada señor pelea en persona, con las armas de su casa */
const MUJ=/^(Ilena|Bruna|Sira|Dama|Madre|Sigrun|Altani|Nieves|Oda|Irene|Clara|Violante|Ingrid|Sarnai|Tomasa|Nuria|Casilda|Yusra|Zaida)/;
const tSenor=(n,f)=>{const k='l_'+n;if(!T[k]){const mu=MUJ.test(n),q={garza:{w:'lanza',dt:'p',reach:104,m:190,co:0,b:1,spd:214,dmg:38,es:120,s:'adarga'},ocre:{w:'montante',dt:'c',reach:86,dmg:45,spd:104},espino:{w:'maza',dt:'g',reach:62,dmg:36,spd:104,es:190,s:'largo'},jarl:{w:'hacha',dt:'c',reach:84,dmg:50,spd:100},kanato:{w:'lanza',dt:'p',reach:106,m:180,co:2,spd:228,dmg:40,es:100,s:'redondo'},jugador:{w:'espada',dt:'c',reach:68,m:160,co:1,spd:216,dmg:38,es:150,s:'adarga'}}[f]||{w:'hacha',dt:'c',reach:64,dmg:38,spd:102,es:150,s:'redondo'};T[k]={n,hp:230,dmg:q.dmg,dt:q.dt,arm:23,spd:q.spd,reach:q.reach,cd:.92,p:11,bl:.55,per:.95,jefe:1,hero:1,es:q.es,m:q.m,k:{t:'laminas',h:3,w:q.w,s:q.s,co:q.co,b:q.b,mujer:mu?1:0,piel:1,pelo:'#2a1d18',barba:mu?undefined:'#3b2417',capa:F[f].l}}}return k};
/* compañeros: rol y vida propia */
const CO={
 tomasa:{n:'Tomasa Briz',a:'la Zurda',rol:'Sargenta',bon:'La tropa gana un 40 % más de experiencia',pr:0,u:{hp:125,dmg:28,dt:'c',arm:14,spd:98,reach:58,cd:.95,p:5,es:120,bl:.5,k:{t:'malla',h:1,w:'espada',s:'redondo',piel:1,pelo:'#8b857f',mujer:1}},
  frase:'Tu tía me debía dos soldadas. Me las cobraré viendo cómo no te matan.'},
 amaro:{n:'Amaro Lienzo',a:'el Hilandero',rol:'Cirujano',bon:'Muchos más caídos quedan en heridos y sanan antes',pr:280,u:{hp:92,dmg:20,dt:'g',arm:8,spd:96,reach:54,cd:1.1,p:3,bl:.2,k:{t:'cuero',h:0,w:'maza',piel:3,barba:'#2a1d18'}},
  frase:'Coso telas, velas y tripas. Lo último paga mejor, pero huele peor.'},
 nuria:{n:'Nuria Cobre',a:'Tenazas',rol:'Herrera',bon:'+10 % de daño y armadura para la tropa',pr:420,u:{hp:135,dmg:36,dt:'g',arm:16,spd:90,reach:56,cd:1.1,p:5,bl:.3,k:{t:'laminas',h:-1,w:'maza',piel:2,pelo:'#a34d22',mujer:1}},
  frase:'Si me traes hierro bueno, no te cobro el sudor. El malo te lo tiro a la cabeza.'},
 jacinto:{n:'Jacinto Pardal',a:'Dos Vientos',rol:'Rastreador',bon:'Ves más lejos y viajas un 10 % más rápido',pr:320,u:{hp:88,dmg:40,dt:'p',arm:7,spd:106,reach:50,cd:1.35,p:5,rng:720,am:40,pr:'flecha',k:{t:'cuero',h:0,w:'arco',piel:1,barba:'#6d4a2c'}},
  frase:'El desierto habla claro. Lo que pasa es que la gente va gritando encima.'},
 lope:{n:'Lope Ferrán',a:'Medio Escudo',rol:'Alférez',bon:'+12 de moral en cada batalla',pr:650,u:{hp:150,dmg:42,dt:'p',arm:24,spd:220,reach:100,cd:1.2,p:8,m:170,bl:.3,k:{t:'laminas',h:3,w:'lanza',co:3,b:1,piel:1}},
  frase:'Dejé la Liga cuando me ordenaron cegar un pozo con gente dentro. Pregunta lo que quieras. Contestaré la mitad.'},
 casilda:{n:'Casilda Rueda',a:'Cuentasclaras',rol:'Intendente',bon:'+30 fardos, mejores precios y un 15 % menos de soldada',pr:360,u:{hp:80,dmg:18,dt:'p',arm:6,spd:98,reach:50,cd:1,p:2.5,bl:.2,k:{t:'tela',h:0,w:'espada',piel:2,pelo:'#1d1412',mujer:1}},
  frase:'Tú pon las cicatrices. Yo pondré los números, que duelen más.'}};
for(const k in CO)T['h_'+k]=Object.assign({n:CO[k].n,hero:1,sal:0},CO[k].u);

/* ---------- objetos ---------- */
const G={
 daga:{n:'Espada corta',s:'arma',dmg:25,dt:'c',reach:58,cd:.42,arc:1.8,pr:60,w:'espada',st:8},
 sable:{n:'Alfanje de jinete',s:'arma',dmg:32,dt:'c',reach:66,cd:.46,arc:2,pr:260,w:'alfanje',st:9},
 espadon:{n:'Espada de armas',s:'arma',dmg:38,dt:'c',reach:70,cd:.48,arc:1.9,pr:640,w:'espada',st:10},
 maza:{n:'Maza de aletas',s:'arma',dmg:34,dt:'g',reach:56,cd:.56,arc:1.6,pr:480,w:'maza',st:11},
 hacha:{n:'Hacha de salinero',s:'arma',dmg:44,dt:'c',reach:62,cd:.66,arc:1.6,pr:420,w:'hacha',st:12,rom:2},
 lanza:{n:'Lanza de fresno',s:'arma',dmg:30,dt:'p',reach:104,cd:.6,arc:.6,pr:220,w:'lanza',st:9},
 pica:{n:'Lanza de guerra',s:'arma',dmg:42,dt:'p',reach:116,cd:.66,arc:.6,pr:820,w:'lanza',st:11},
 mandoble:{n:'Montante',s:'arma',dmg:56,dt:'c',reach:86,cd:.82,arc:2.4,pr:1250,w:'montante',st:16,big:1,rom:1.6},
 arcocaza:{n:'Arco de caza',s:'arco',dmg:30,pr:150,w:'arco',vel:700,am:30},arcocurvo:{n:'Arco curvo',s:'arco',dmg:44,pr:620,w:'arco',vel:820,am:30},ballesta:{n:'Ballesta de cranequín',s:'arco',dmg:78,pr:980,w:'ballesta',vel:980,am:18,rec:2.4},venablos:{n:'Haz de venablos',s:'arco',dmg:62,pr:240,w:'venablo',vel:560,am:6},
 rodela:{n:'Rodela',s:'escudo',v:.8,hp:90,pr:80,f:'redondo'},adarga:{n:'Adarga de cuero doble',s:'escudo',v:.9,hp:150,pr:380,f:'adarga'},paves:{n:'Escudo largo de hierro',s:'escudo',v:.95,hp:260,pr:860,f:'largo'},
 panuelo:{n:'Pañuelo de salinero',s:'casco',v:1,pr:15,h:0},capacete:{n:'Casquete de cuero',s:'casco',v:4,pr:90,h:1},capelina:{n:'Capelina',s:'casco',v:7,pr:260,h:4},nasal:{n:'Yelmo con nasal',s:'casco',v:10,pr:520,h:2},celada:{n:'Celada con penacho',s:'casco',v:14,pr:1200,h:3},
 camisa:{n:'Camisa acolchada',s:'cuerpo',v:4,pr:50,t:'tela'},cuero:{n:'Coleto de cuero',s:'cuerpo',v:10,pr:280,t:'cuero'},malla:{n:'Cota de malla',s:'cuerpo',v:18,pr:900,t:'malla'},laminas:{n:'Coraza de láminas',s:'cuerpo',v:27,pr:2100,t:'laminas'},
 jamelgo:{n:'Jamelgo',s:'montura',spd:265,hp:95,pr:180,co:2},corcel:{n:'Corcel de la Cuenca',s:'montura',spd:335,hp:120,pr:760,co:0},palafren:{n:'Palafrén de guerra',s:'montura',spd:310,hp:165,pr:1250,co:1},destrero:{n:'Destrero bardado',s:'montura',spd:290,hp:240,pr:2300,co:3,b:1}};
const MODS=[['',1,1],['de segunda mano',.85,.5],['de buena factura',1.12,1.6],['de maestro',1.26,2.8],['de reliquia',1.42,5]];
const gc={};function g(id){if(!id)return null;if(gc[id])return gc[id];const[k,m]=id.split(':'),b=G[k];if(!b)return null;const q=MODS[m|0]||MODS[0],o=Object.assign({},b,{id,q:m|0,n:b.n+(q[0]?' '+q[0]:''),pr:Math.round(b.pr*q[2]/5)*5});for(const f of['dmg','v','hp'])if(b[f])o[f]=b.s=='escudo'&&f=='v'?b[f]:Math.round(b[f]*q[1]);return gc[id]=o}
const SL={arma:'Arma',arco:'A distancia',escudo:'Escudo',casco:'Casco',cuerpo:'Armadura',montura:'Montura'};
const DT={c:'corte',p:'punta',g:'golpe'};
const gi=o=>o.s=='arma'?`daño ${o.dmg} de ${DT[o.dt]}, alcance ${o.reach}${o.big?', a dos manos':''}`:o.s=='arco'?`daño ${o.dmg}, ${pl(o.am,'tiro','tiros')}`:o.s=='escudo'?`aguanta ${o.hp} puntos`:o.s=='cuerpo'||o.s=='casco'?`protección ${o.v}`:`velocidad ${o.spd}, vida ${o.hp}`;
const PROF={espada:'Espada',alfanje:'Espada',montante:'Espada',hacha:'Hacha y maza',maza:'Hacha y maza',lanza:'Lanza',arco:'Tiro',ballesta:'Tiro',venablo:'Tiro'};
const M={sal:['Sal rosa',28],grano:['Grano',4],legumbre:['Legumbre',4],datiles:['Dátiles',5],pescado:['Pescado seco',6],queso:['Queso curado',8],cecina:['Cecina',9],pano:['Paño',55],hierro:['Hierro',76],vino:['Vino',46],aceite:['Aceite',38],cobre:['Cobre',64]};
const MK=Object.keys(M),FOOD=['grano','legumbre','datiles','pescado','queso','cecina'];
const SK={fuerza:['Fuerza','+7 % de daño cuerpo a cuerpo'],vigor:['Vigor','+14 de vida'],aguante:['Aguante','+12 de aguante'],tiro:['Tiro','+8 % de daño y mejor puntería'],monta:['Monta','+5 % de velocidad a caballo y mejores embestidas'],mando:['Mando','+5 plazas en la compañía'],tactica:['Táctica','+5 de moral y mejores resultados al delegar'],trato:['Trato','mejores precios'],cura:['Cirugía','más heridos sobreviven'],rastreo:['Rastreo','ves más lejos y viajas más deprisa']};

/* ---------- lugares ---------- */
const TW=[
 ['Torregarza','c','garza',480,430,{sal:.6,hierro:1.4,aceite:1.2}],['Puerto Salobre','c','garza',1010,300,{sal:.62,vino:1.35,cobre:1.3}],
 ['Almagra','c','ocre',2450,420,{hierro:.62,datiles:1.4,cobre:.68}],['Cal Viva','c','ocre',2620,1080,{pano:.66,sal:1.5,cobre:.8}],
 ['Zarzal','c','espino',820,1640,{vino:.6,pano:1.4,aceite:.7}],['Peñarrosa','c','espino',1780,1690,{pano:.7,sal:1.45,hierro:1.2}],
 ['El Cruce','c','libre',1500,960,{}],
 ['Los Juncos','v','garza',760,740,{datiles:.6}],['Pozo Hondo','v','garza',280,930,{grano:.6,pano:1.3}],
 ['Tres Norias','v','ocre',1960,600,{grano:.58,vino:1.3}],['Las Eras','v','ocre',2260,1380,{grano:.6,hierro:1.3}],
 ['Barro Blanco','v','espino',1240,1420,{sal:.7,datiles:1.3,aceite:.75}],['El Carrizo','v','espino',400,1430,{datiles:.62,sal:1.3}]
].map(([n,k,f,x,y,m])=>({n,k,f,x,y,m}));
const FARO={n:'Faro Seco',x:2130,y:1010};
const GU=[['Cueva del Cuervo Blanco',1170,860],['Garganta de los Ahogados',1860,1190],['Las Tenerías Viejas',620,1190],['Cantera Muda',1400,500],['Pozo de los Perros',2380,1690]].map(([n,x,y])=>({n,x,y}));
const LORD={garza:['Ilena Vadal','Orsino Tare','Fabián Lerma','Ramiro Astorga'],ocre:['Bruna Cantal','Telmo Arrés','Damián Roda','Nuño Cabrales'],espino:['Sira Moncal','Gaspar Udría','Froilán Oria','Tello Mendaro']};
const REY={garza:'Dama Aurelia Garza',ocre:'Síndico Baltasar Roque',espino:'Madre Hilaria Espino'};
const LAIR=[[1200,900],[1850,1130],[640,1140],[2150,900],[1430,480],[2330,1720],[1500,1260]];
const ROADS=[[0,7],[0,1],[7,6],[8,7],[8,12],[12,4],[4,11],[11,6],[11,5],[5,10],[10,3],[3,2],[2,9],[9,6],[1,9]];
const MW=4200,MH=2800;
/* sonido de la noche de los pozos (agente 27) */
function campana27(){if(!AC||!OPT.son)return;tone(880,.9,.13,'sine',880,0,.01);tone(1320,.7,.06,'sine',1320,.02);tone(660,.5,.05,'triangle',660,.04);hiss(.35,.1,2200,0,1.2)}
function tambor27(){if(!AC||!OPT.son)return;let t=0;for(let i=0;i<6;i++){const w=t;tone(56+i*4,.22,.14+i*.03,'sine',40,w);hiss(.09,.1+i*.02,210,w,1.3);t+=.3-.035*i}}
function pajaros27(){if(!AC||!OPT.son)return;for(let i=0;i<3;i++){const f=R(1900,3000),w=i*.18;tone(f,R(.06,.12),.035,'sine',f*R(1.2,1.4),w)}}
function trueno27(){if(!AC||!OPT.son)return;tone(38,.9,.22,'sine',26,0,.05);hiss(.6,.18,180,0,.7);hiss(.25,.08,900,.15,1.4)}
addEventListener('load',()=>{if(typeof alActo!='function')return;alActo((id,ns)=>{if(!ns)return;const acts=['antorchas','muro','barrios','capitan','amanece'];const ix=acts.indexOf(id);if(ix>=0)nsTension27=ix/4;if(id=='antorchas'&&!ns._bell27){ns._bell27=1;campana27()}if(id=='muro'||id=='barrios'||id=='capitan'){if(!ns['_tambor'+id]){ns['_tambor'+id]=1;tambor27()}if(!ns['_trueno'+id]){ns['_trueno'+id]=1;trueno27()}}if(id=='amanece'&&!ns._bird27){ns._bird27=1;pajaros27()}amanece27=(id=='amanece')})})
/* victoria o derrota sonora al acabar una batalla (agente 27) */
function victoria27(){if(!AC||!OPT.son)return;campana27();setTimeout(()=>{try{SFX.cuerno?.(.7)}catch(_){}},110);setTimeout(()=>{try{SFX.sube?.(.55)}catch(_){}},260)}
function derrota27(){if(!AC||!OPT.son)return;hiss(.9,.28,120,0,.8);for(let i=0;i<4;i++){const w=i*.34;tone(48-i*4,.42,.16,'sine',34,w,.05)}}
addEventListener('load',()=>{if(typeof endBattle!='function'||endBattle.v27)return;const v=endBattle;const w=function(win,fl){const r=v(win,fl);try{if(win)victoria27();else derrota27()}catch(_){}return r};w.v27=27;endBattle=w})
setTimeout(()=>{if(typeof endBattle!='function'||endBattle.v27)return;const v=endBattle;const w=function(win,fl){const r=v(win,fl);try{if(win)victoria27();else derrota27()}catch(_){}return r};w.v27=27;endBattle=w},900)

/* impactos: escudo, malla o carne según el blanco; flecha que pasa cerca */
function instalaSon27(){
  if(typeof dmgTo=='function'&&dmgTo._s27!==27){
    const v=dmgTo;const w=function(e,raw,from,q={}){
      const t=e?.k&&T[e.k]?.k?.t;const fr=e?Math.abs(adiff(Math.atan2((from?.y??0)-e.y,(from?.x??0)-e.x),e.a)):9;
      const blo=!!(e&&e.blk>0&&fr<1.25&&!q?.pat&&!((e.hueco||0)>B?.t)&&!(q?.dir&&from?.pl&&!e.pl&&e.gd&&e.gd!=q.dir&&(e.es>0)));
      sndCtx27={blo,malla:t=='malla'||t=='laminas'};try{return v(e,raw,from,q)}finally{sndCtx27=null}
    };w._s27=27;w.p29=dmgTo.p29;dmgTo=w;
  }
  if(typeof battleTick=='function'&&!battleTick._s27){
    const v=battleTick;battleTick=function(dt0){const antes=(!B||B.sim||!B.ar)?[]:B.ar.filter(a=>!a.f).slice();v(dt0);try{if(B&&B.ar){for(const a of antes){if(!a.f||!B)continue;const enAgua=B.v3?B.T3?.agua?.(a.x,a.y): (typeof agua=='function'?agua(a.x,a.y):false);if(enAgua){const vv=typeof vol=='function'?vol(a):.5;PAN=B.v3?PAN:cl((a.x-(typeof cam!='undefined'?cam.x:0))/(B.w/2||1),-1,1);snd('chapo27',Math.max(.05,vv*.45))}}}}catch(_){}try{silba27(dt0);cuernoCarga27(dt0)}catch(_){}};battleTick._s27=1;
  }
}
let silbaT27=0;const silbaV27=new WeakSet();
function silba27(dt){
  if(!B||B.sim||!B.ar||!B.ar.length||!AC||!OPT.son)return;const P0=B.u?.find(u=>u.pl&&!u.dead);if(!P0)return;
  silbaT27-=dt||0;if(silbaT27>0)return;
  for(const a of B.ar){if(a.f||silbaV27.has(a)||a.s==P0.side)continue;const dx=P0.x-a.x,dy=P0.y-a.y,d=hyp(dx,dy);if(d>34&&d<120){const vz=(a.vz||0);if(Math.abs((a.z||0)-(P0.mz||0)-48)>70)continue;silbaV27.add(a);silbaT27=.18;PAN=cl((P0.x-a.x)/120,-1,1);snd('silba',.22+(.9-d/120)*.35);break}}
}
let cuernoCargaT27=0;
function cuernoCarga27(dt){
  if(!B||B.sim||!AC||!OPT.son||B.t<1||B.dep||TC?.on)return;const P0=B.u?.find(u=>u.pl&&!u.dead);if(!P0)return;
  cuernoCargaT27-=dt||0;if(cuernoCargaT27>0)return;
  for(const u of B.u){if(u.dead||u.side==P0.side||u.pl||!u.m&&!u.hor)continue;if(!(u.st=='wind')||(u.reh||0)>B.t)continue;const dx=u.x-P0.x,dy=u.y-P0.y,d=hyp(dx,dy);if(d>620||d<120)continue;const sp=hyp(u.vx||0,u.vy||0);if(sp<(u.spd||120)*.7)continue;const dir=Math.atan2((u.vy||0),(u.vx||0));const ang=Math.atan2(-dy,-dx);if(Math.abs(adiff(dir,ang))>.55)continue;cuernoCargaT27=6;PAN=cl(dx/620,-1,1);snd('cuernoCorto',.32+.18*cl((620-d)/500,0,1));break}
}
addEventListener('load',instalaSon27);setTimeout(instalaSon27,800);

var en27=.5,enC27=0,mus27=false;
function energia27(dt,modo){
  let t=modo=='batalla'?0:.5;
  if(modo=='batalla'&&B&&!B.over){
    if(enC27<=0){
      enC27=.2;
      const u=B.u||[];
      for(let i=0;i<u.length;i++){const q=u[i];if(!q.dead&&!q.rout&&q.st=='wind'&&!q.rs){t=.9;break}}
      if(t<.5&&B.n&&B.n[0]&&B.n[1])t=.2;
    }
  }
  en27+=(t-en27)*Math.min(1,dt*(t>en27?3:2.2));
  enC27-=dt;
}
function mus27v(v){return v*(.3+.7*en27)}
function instalarMusica27(){
  if(typeof music!='function'||music.m27)return;
  const m0=music;
  music=function(dt,modo,int=0){
    energia27(dt,modo);
    const t0=tone,p0=pluck,h0=hiss;
    tone=function(f,d,v,ty,f2,w,at){return t0(f,d,mus27?mus27v(v):v,ty,f2,w,at)};
    pluck=function(f,v,w){return p0(f,mus27?mus27v(v):v,w)};
    hiss=function(d,v,fr,w,q){return h0(d,mus27?mus27v(v):v,fr,w,q)};
    const viejo=mus27;mus27=true;
    try{return m0(dt,modo,int)}finally{tone=t0;pluck=p0;hiss=h0;mus27=viejo}
  };
  music.m27=true;
}
instalarMusica27();
addEventListener('load',instalarMusica27);
setInterval(instalarMusica27,1000);
let paso27={t:0};
function marcha27(dt){
  if(!B||B.over||!OPT.son||!AC){paso27.t=0;return}
  paso27.t-=dt;if(paso27.t>0)return;
  paso27.t=.44;
  const u=B.u;if(!u)return;
  let n=0;
  for(let i=0;i<u.length;i++){
    const o=u[i];if(!o||o.dead||o.rout||o.mur||o.m||o.hor)continue;
    if(o.st=='wind'||o.st=='hit')continue;
    const dir=o.side?-1:1,forward=(o.vx||0)*dir;
    if(forward<14||hyp(o.vx||0,o.vy||0)<18)continue;
    n++;if(n>=8)break;
  }
  if(n>=4){snd('paso',.16+Math.min(.1,n*.012));if(n>=7)snd('paso',.07)}
}
function instalarMarcha27(){
  if(typeof battleTick!='function'||battleTick.ma27)return;
  const b0=battleTick;
  battleTick=function(dt){b0(dt);try{marcha27(dt)}catch(_e){}};
  battleTick.ma27=true;
}
addEventListener('load',instalarMarcha27);
setInterval(instalarMarcha27,1000);
function tamborOrden27(){
  if(typeof ACC=='undefined'||!ACC||!ACC.orden||ACC.orden.t27)return;
  const o0=ACC.orden;
  ACC.orden=function(v){
    const r=o0.apply(this,arguments);
    if(B&&!B.over&&OPT.son){tone(90,.09,.05,'saw',70,'t');setTimeout(()=>tone(120,.08,.04,'saw',90,'t'),70)}
    return r;
  };
  ACC.orden.t27=true;
}
addEventListener('load',tamborOrden27);
setInterval(tamborOrden27,1000);
function gritoPerdido27(){if(!AC||!OPT.son)return;tone(320,.45,.18,'saw',220,0,.03);tone(260,.5,.12,'triangle',180,.08,.04);hiss(.35,.12,800,.02,.6)}
function polvoHuida27(u){if(!B||!B.v3||!u)return;try{const x=pX(u.x),y=pY(u.x,u.y),z=pZ(u.y);for(let i=0;i<8;i++)parti({x:x+R(-.6,.6),y:y+R(.1,.5),z:z+R(-.6,.6),vx:R(-.4,.4),vy:R(.3,.8),vz:R(-.4,.4),t:0,T:R(.5,.9),r:R(.12,.22),g:.6,fu:1,c:[.7,.65,.55],al:.55,ro:0})}catch(_){}}
function instalarHuida27(){
  if(typeof huye!='function'||huye.hu27)return;
  const h0=huye;
  huye=function(u){const r=h0.apply(this,arguments);if(r&&u&&u.side===1){try{gritoPerdido27()}catch(_){};try{polvoHuida27(u)}catch(_){}}return r};
  huye.hu27=true;
}
addEventListener('load',instalarHuida27);
setInterval(instalarHuida27,1000);
function campanaGrave27(){if(!AC||!OPT.son)return;tone(130,1.4,.16,'sine',130,0,.02);tone(195,1.1,.08,'sine',195,.03);tone(98,.6,.09,'triangle',98,.06);hiss(.5,.07,420,0,.9)}
function alarmaMor27(){
  if(!B||B.over||!AC||!OPT.son)return;
  if(B._morInit27==null){B._morInit27=1;B._morAlta27=B.mor[0]>=50}
  if(!B._morAlta27||B._morAlarma27)return;
  if(B.mor[0]<50){B._morAlarma27=1;campanaGrave27()}
}
function instalarAlarmaMor27(){
  if(typeof battleTick!='function'||battleTick.am27)return;
  const b0=battleTick;battleTick=function(dt){b0(dt);try{alarmaMor27()}catch(_){}};battleTick.am27=true;
}
addEventListener('load',instalarAlarmaMor27);setInterval(instalarAlarmaMor27,1000);
/* caída de un barrio de El Cruce: golpe de martillo y trueno (agente 27) */
SFX.barro27=v=>{tone(56,1.2,.45*v,'sine',30,0,.03);tone(116,.55,.2*v,'triangle',58,0,.05);hiss(.55,.18*v,240,0,.8);tone(360,.2,.1*v,'sine',130,0,.07);tone(360,.2,.1*v,'sine',130,.3,.07)};
let bar27=null;
function caeBarrio27(){
  if(!B||B.over||B.sim||!B.ns||!B.ns.bar||!B.ns.bar.length)return;
  if(!bar27||bar27._B!==B||bar27.v.length!==B.ns.bar.length){
    bar27={_B:B,v:B.ns.bar.map(b=>b?v:0),hecho:B.ns.bar.map(b=>!b||!b.v||!!b.perdido)};
    return;
  }
  const st=bar27;
  for(let i=0;i<st.v.length;i++){
    const b=B.ns.bar[i];if(!b)continue;
    const prev=st.v[i]||0,v=Math.max(0,b.v||0);
    if(!st.hecho[i]&&prev>0&&(v<=0||b.perdido)){
      st.hecho[i]=1;
      if(AC&&OPT.son){
        const P0=B.u?.find(u=>u.pl&&!u.dead);
        PAN=P0?cl((b.x-P0.x)/(B.w/2||1),-1,1):0;
        snd('barro27',.55);
      }
    }
    st.v[i]=v;
  }
}
function instalarBar27(){
  if(typeof battleTick!='function'||battleTick.bar27)return;
  const b0=battleTick;
  battleTick=function(dt){b0(dt);try{caeBarrio27()}catch(_){}};
  battleTick.bar27=true;
}
addEventListener('load',instalarBar27);
setInterval(instalarBar27,1000);
/* el pozo de El Cruce se abre: corno de agua, eco profundo y gargajo (agente 27) */
function aguaPozo27(){if(!AC||!OPT.son)return;tone(120,1.3,.17,'sine',75,0,.05);tone(180,.9,.09,'triangle',140,.08,.06);tone(62,1.6,.2,'sine',48,.12,.1);hiss(.8,.18,650,.04,1.2);hiss(.5,.12,240,.25,.7);tone(95,.7,.06,'sine',70,.35,.08)}
function agitaPozo27(){
  const b=B,ns=b?.ns,p=ns?.pozo;if(!b||!p)return;
  if(b.v3){for(let i=0;i<12;i++)parti({x:pX(p.x)+R(-1,1),y:pY(p.x,p.y)+R(.7,1.5),z:pZ(p.y)+R(-1,1),vx:R(-.8,.8),vy:R(.2,1),vz:R(-.8,.8),t:0,T:R(.7,1.2),r:R(.14,.28),g:1.2,fu:1,c:[.45,.8,1],al:-.5,ro:0});}
  let box=document.getElementById('garg27');if(!box){box=document.createElement('div');box.id='garg27';box.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden';document.body.append(box);}
  let sx=innerWidth*.5,sy=innerHeight*.48;try{if(b.v3&&typeof proy=='function'){const q=proy(pX(p.x),pY(p.x,p.y)+1.2,pZ(p.y));if(q&&isFinite(q[0])&&isFinite(q[1])){sx=q[0];sy=q[1];}}}catch(_){}
  for(let i=0;i<6;i++){const r=document.createElement('i');r.style.cssText='position:absolute;border:2px solid rgba(120,200,255,.75);border-radius:50%;width:10px;height:10px;transform:translate(-50%,-50%) scale(.2);opacity:.9;animation:garg27 1.1s ease-out forwards';r.style.left=sx.toFixed(1)+'px';r.style.top=sy.toFixed(1)+'px';r.style.animationDelay=(i*.14).toFixed(2)+'s';box.append(r);setTimeout(()=>r.remove(),1500)}
}
let pozoAb27=null;
function abrePozo27(){
  if(!B||B.over||B.sim||!B.ns||!B.ns.pozo)return;
  const p=B.ns.pozo;
  if(!pozoAb27||pozoAb27._B!==B){pozoAb27={_B:B,v:p.v||0,hecho:(p.v<100)||!!p.perdido};return;}
  const prev=pozoAb27.v,v=Math.max(0,p.v||0);
  if(!pozoAb27.hecho&&prev>=100&&v<100&&!p.perdido){
    pozoAb27.hecho=1;
    if(AC&&OPT.son){const P0=B.u?.find(u=>u.pl&&!u.dead);PAN=P0?cl((p.x-P0.x)/(B.w/2||1),-1,1):0;aguaPozo27();}
    try{agitaPozo27()}catch(_){}
    try{if(typeof aviso=='function')aviso('El pozo se abre: el agua gargajea en la piedra.')}catch(_){}
  }
  pozoAb27.v=v;
}
function instalarPozo27(){
  if(typeof battleTick!='function'||battleTick.pozo27)return;
  const b0=battleTick;battleTick=function(dt){b0(dt);try{abrePozo27()}catch(_){}};
  battleTick.pozo27=true;
}
addEventListener('load',()=>{
  instalarPozo27();
  if(!document.getElementById('garg27css')){const st=document.createElement('style');st.id='garg27css';st.textContent='@keyframes garg27{0%{transform:translate(-50%,-50%) scale(.2);opacity:.9}100%{transform:translate(-50%,-50%) scale(4.5);opacity:0}}';document.head.append(st);}
});
setInterval(instalarPozo27,1000);
/* el capitán de la campana cae: tañido roto y lamento metálico (agente 27) */
function campanaRota27(){if(!AC||!OPT.son)return;tone(110,1.1,.18,'sawtooth',70,0,.04);tone(146,.9,.12,'triangle',90,.05,.06);tone(78,1.6,.16,'sine',55,.1,.08);hiss(.7,.12,1800,.02,1.1);hiss(.35,.07,420,.2,.8);tone(92,.5,.08,'sine',60,.45,.06)}
let capCaido27=null;
function caeCapitan27(){
  if(!B||B.over||B.sim||!B.ns||!B.ns.cap)return;
  const c=B.ns.cap;
  if(!capCaido27||capCaido27._B!==B){capCaido27={_B:B,hecho:!!(c.dead||c.rout)};return;}
  if(!capCaido27.hecho&&(c.dead||c.rout)){
    capCaido27.hecho=1;
    if(AC&&OPT.son){const P0=B.u?.find(u=>u.pl&&!u.dead);PAN=P0?cl((c.x-P0.x)/(B.w/2||1),-1,1):0;campanaRota27();}
    try{if(typeof aviso=='function')aviso('La campana enmudece.')}catch(_){}
  }
}
function instalarCap27(){
  if(typeof battleTick!='function'||battleTick.cap27)return;
  const b0=battleTick;battleTick=function(dt){b0(dt);try{caeCapitan27()}catch(_){}};
  battleTick.cap27=true;
}
addEventListener('load',instalarCap27);
setInterval(instalarCap27,1000);
/* cuando un barrio baja de la mitad de su vida: crujido de vigas (agente 27) */
function crujidoVigas27(){if(!AC||!OPT.son)return;tone(420,.18,.1,'sawtooth',190,0,.005);tone(280,.24,.09,'triangle',130,.03,.01);tone(160,.3,.07,'sine',90,.06,.02);hiss(.22,.12,720,0,2.2);hiss(.14,.06,320,.08,1.4)}
let barrioMedio27=null;
function cedeBarrio27(){
  if(!B||B.over||B.sim||!B.ns||!B.ns.bar||!B.ns.bar.length)return;
  if(!barrioMedio27||barrioMedio27._B!==B||barrioMedio27.v.length!==B.ns.bar.length){
    barrioMedio27={_B:B,v:B.ns.bar.map(b=>b?Math.max(0,b.v||0):0),hecho:B.ns.bar.map(b=>!b||(b.v||0)<50||!!b.perdido)};
    return;
  }
  const st=barrioMedio27;
  for(let i=0;i<st.v.length;i++){
    const b=B.ns.bar[i];if(!b)continue;
    const prev=st.v[i]||0,v=Math.max(0,b.v||0);
    if(!st.hecho[i]&&prev>=50&&v<50){
      st.hecho[i]=1;
      if(AC&&OPT.son){const P0=B.u?.find(u=>u.pl&&!u.dead);PAN=P0?cl((b.x-P0.x)/(B.w/2||1),-1,1):0;crujidoVigas27();}
      try{if(typeof aviso=='function')aviso((b.n||'Barrio')+' cede.')}catch(_){}
    }
    st.v[i]=v;
  }
}
function instalarCede27(){
  if(typeof battleTick!='function'||battleTick.cm27)return;
  const b0=battleTick;battleTick=function(dt){b0(dt);try{cedeBarrio27()}catch(_){}};battleTick.cm27=true;
}
addEventListener('load',instalarCede27);
setInterval(instalarCede27,1000);
addEventListener('load',()=>{if(typeof dmgTo!=='function'||dmgTo.golpe27)return;const _dmgTo=dmgTo;dmgTo=function(e,raw,from,q){const r=_dmgTo(e,raw,from,q);try{if(e&&e.pl&&raw>0){tone(180,.22,.12,'square',90);tone(95,.35,.08,'sine',40,.05)}}catch(_){}return r};dmgTo.golpe27=true});
SFX.flechaAliada27=v=>{hiss(.09,.09*v,R(2100,2600),0,3.8);tone(820,.11,.04*v,'sine',1900,0,.008);tone(1300,.08,.03*v,'triangle',2600,.015,.008)};
function instalaFlecha27(){
  if(typeof tirar!='function'||tirar.f27)return;
  const t0=tirar;
  tirar=function(u,tx,ty,d,q){
    const r=t0(u,tx,ty,d,q);
    try{
      if(B&&!B.over&&u&&u.side===0){
        if(OPT.son){const vv=typeof vol=='function'?vol(u):.5;PAN=cl(((u.x||0)-(typeof cam!='undefined'?cam.x:0))/(B.w/2||1),-1,1);snd('flechaAliada27',Math.max(.05,vv*.42));}
        const a=Math.atan2((ty||0)-(u.y||0),(tx||0)-(u.x||0));
        const bx=(u.x||0)+Math.cos(a)*18,by=(u.y||0)+Math.sin(a)*8;
        if(B.fx)for(let i=0;i<4;i++)B.fx.push({x:bx,y:by,vx:Math.cos(a)*R(35,85)+R(-18,18),vy:Math.sin(a)*R(15,40)-R(8,26),t:R(.07,.14),c:i%2?'#f5ecd0':'#fff8da',r:R(.8,2),g:260});
        if(B.v3&&typeof chispa3=='function'){const hz3=(u.mz||0)+((u.m||u.hor)?78:48);chispa3((u.x||0)+Math.cos(a)*14,(u.y||0)+Math.sin(a)*14,hz3,3)}
      }
    }catch(_){ }
    return r;
  };
  tirar.f27=true;
}
addEventListener('load',instalaFlecha27);setInterval(instalaFlecha27,1000);
/* lamento corto y chispa roja cuando cae un soldado aliado (agente 27) */
function lamentoCaida27(e){if(!AC||!OPT.son||!e)return;const P0=B?.u?.find(u=>u.pl&&!u.dead);PAN=P0?cl((e.x-P0.x)/(B.w/2||1),-1,1):0;tone(230,.32,.1,'sine',115,0,.02);tone(174,.45,.07,'triangle',87,.06,.03);hiss(.18,.06,1200,0,1.6)}
function instalarLamento27(){
  if(typeof die!='function'||die.lam27)return;
  const d0=die;
  die=function(e,from){
    const aliadoSoldado=!!(e&&e.side===0&&!e.pl);
    const r=d0(e,from);
    try{if(aliadoSoldado&&!B?.sim){lamentoCaida27(e);if(B?.fx)chispa(e.x,e.y,'#ff5a4a',5)}}catch(_){}
    return r;
  };
  die.lam27=true;
}
addEventListener('load',instalarLamento27);
setInterval(instalarLamento27,1000);
/* capitán de la campana tambalea: tañido agrietado al bajar de la mitad (agente 27) */
function capTambalea27(){if(!AC||!OPT.son)return;tone(96,1.0,.16,'sawtooth',68,0,.04);tone(128,.7,.09,'triangle',86,.05,.05);tone(74,1.2,.12,'sine',52,.12,.08);hiss(.4,.08,1400,.02,1.2)}
let capMitad27=null;
function miraCapMitad27(){
  if(!B||B.over||B.sim||!B.ns||!B.ns.cap)return;
  const c=B.ns.cap,hp=Math.max(0,c.hp||0),mx=Math.max(1,c.maxHp||c.hp||1);
  if(!capMitad27||capMitad27._B!==B){capMitad27={_B:B,hecho:hp<=mx/2||!!(c.dead||c.rout)};return;}
  if(!capMitad27.hecho&&!c.dead&&!c.rout&&hp>0&&hp<=mx/2){
    capMitad27.hecho=1;
    if(AC&&OPT.son){const P0=B.u?.find(u=>u.pl&&!u.dead);PAN=P0?cl((c.x-P0.x)/(B.w/2||1),-1,1):0;capTambalea27();}
    try{if(typeof aviso=='function')aviso('El capitán vacila.')}catch(_){}
  }
}
function instalarCapMitad27(){
  if(typeof battleTick!='function'||battleTick.capm27)return;
  const b0=battleTick;battleTick=function(dt){b0(dt);try{miraCapMitad27()}catch(_){}};
  battleTick.capm27=true;
}
addEventListener('load',instalarCapMitad27);
setInterval(instalarCapMitad27,1000);
