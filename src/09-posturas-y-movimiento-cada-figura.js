/* Lanza y Sal 3D: posturas y movimiento. Cada figura escribe sus huesos en una fila de la textura */
const I9=[1,0,0,0,1,0,0,0,1];
/* matrices de 9: columnas X, Y, Z seguidas */
const rYXZ=(y,x,z)=>{const cy=y?Math.cos(y):1,sy=y?Math.sin(y):0,cx0=x?Math.cos(x):1,sx=x?Math.sin(x):0,cz=z?Math.cos(z):1,sz=z?Math.sin(z):0;return[cy*cz+sy*sx*sz,cx0*sz,-sy*cz+cy*sx*sz,-cy*sz+sy*sx*cz,cx0*cz,sy*sz+cy*sx*cz,sy*cx0,-sx,cy*cx0]};
const ap9=(M,p)=>[M[0]*p[0]+M[3]*p[1]+M[6]*p[2],M[1]*p[0]+M[4]*p[1]+M[7]*p[2],M[2]*p[0]+M[5]*p[1]+M[8]*p[2]];
const mu9=(A,B)=>{const o=new Array(9);for(let c=0;c<3;c++)for(let r=0;r<3;r++)o[c*3+r]=A[r]*B[c*3]+A[3+r]*B[c*3+1]+A[6+r]*B[c*3+2];return o};
const marco=(d,f)=>{let x=d[1]*f[2]-d[2]*f[1],y=d[2]*f[0]-d[0]*f[2],z=d[0]*f[1]-d[1]*f[0],l=Math.hypot(x,y,z);if(l<1e-4){x=1;y=0;z=0;l=1}x/=l;y/=l;z/=l;return[x,y,z,d[0],d[1],d[2],y*d[2]-z*d[1],z*d[0]-x*d[2],x*d[1]-y*d[0]]};
/* articulación intermedia de dos huesos: A->?->C empujada hacia 'polo' */
function codo2(A,C,l1,l2,polo){let d=v3.s(C,A),L=v3.l(d)||1e-4;const m=l1+l2-.002;if(L>m){d=v3.m(d,m/L);L=m;C=v3.a(A,d)}const mn=Math.abs(l1-l2)+.01;if(L<mn){d=v3.m(d,mn/L);L=mn;C=v3.a(A,d)}const n=v3.m(d,1/L),a=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-a*a));let q=v3.s(polo,v3.m(n,v3.d(polo,n)));q=v3.n(q);return[v3.a(v3.a(A,v3.m(n,a)),v3.m(q,h)),C,q]}
/* ---------- escritura de huesos ---------- */
let gM=I9,gP=[0,0,0],fD=null,fO=0;
function hu(b,M,P,BM,BP,e){let a,c,d,f,g0,h,i,j,k;if(BM===I9){a=M[0];c=M[3];d=M[6];f=M[1];g0=M[4];h=M[7];i=M[2];j=M[5];k=M[8]}else{a=M[0]*BM[0]+M[3]*BM[3]+M[6]*BM[6];c=M[0]*BM[1]+M[3]*BM[4]+M[6]*BM[7];d=M[0]*BM[2]+M[3]*BM[5]+M[6]*BM[8];f=M[1]*BM[0]+M[4]*BM[3]+M[7]*BM[6];g0=M[1]*BM[1]+M[4]*BM[4]+M[7]*BM[7];h=M[1]*BM[2]+M[4]*BM[5]+M[7]*BM[8];i=M[2]*BM[0]+M[5]*BM[3]+M[8]*BM[6];j=M[2]*BM[1]+M[5]*BM[4]+M[8]*BM[7];k=M[2]*BM[2]+M[5]*BM[5]+M[8]*BM[8]}
 if(e!=null&&e!==1){a*=e;c*=e;d*=e;f*=e;g0*=e;h*=e;i*=e;j*=e;k*=e}const x=P[0]-(a*BP[0]+c*BP[1]+d*BP[2]),y=P[1]-(f*BP[0]+g0*BP[1]+h*BP[2]),z=P[2]-(i*BP[0]+j*BP[1]+k*BP[2]),G=gM,o=fO+b*12,D=fD;
 D[o]=G[0]*a+G[3]*f+G[6]*i;D[o+1]=G[0]*c+G[3]*g0+G[6]*j;D[o+2]=G[0]*d+G[3]*h+G[6]*k;D[o+3]=G[0]*x+G[3]*y+G[6]*z+gP[0];D[o+4]=G[1]*a+G[4]*f+G[7]*i;D[o+5]=G[1]*c+G[4]*g0+G[7]*j;D[o+6]=G[1]*d+G[4]*h+G[7]*k;D[o+7]=G[1]*x+G[4]*y+G[7]*z+gP[1];D[o+8]=G[2]*a+G[5]*f+G[8]*i;D[o+9]=G[2]*c+G[5]*g0+G[8]*j;D[o+10]=G[2]*d+G[5]*h+G[8]*k;D[o+11]=G[2]*x+G[5]*y+G[8]*z+gP[2]}
const Z0=[0,0,0],DZ=[0,0,1],BA={};for(const[s,k]of[[1,'I'],[-1,'D']]){const d=[s*SA,-CA,0];BA['b'+k]=marco(d,DZ);BA['p1'+k]=marco(v3.n(v3.s(J['ro'+k],J['ca'+k])),DZ);BA['p2'+k]=marco(v3.n(v3.s(J['to'+k],J['ro'+k])),DZ)}
J.muD_=J.muDr;const BQ={};for(const[s,k]of[[1,'I'],[-1,'D']])for(const t of['f','h']){const Q=JQ[t].map(p=>[p[0]*s,p[1],p[2]]),d=i=>v3.n(v3.s(Q[i+1],Q[i]));BQ[t+k]={Q,M:[0,1,2,3].map(i=>marco(d(i),DZ)),l:[0,1,2,3].map(i=>v3.l(v3.s(Q[i+1],Q[i])))}}

/* ---------- posturas clave: mano derecha (x,y,z) y dirección del arma ---------- */
const PZ={
 d:[[-.46,1.5,-.1,-.42,.62,-.66],[-.36,1.4,.4,-.66,.22,.72],[.02,1.18,.58,.52,-.06,.85],[.34,.98,.3,.93,-.3,-.2]],
 i:[[.22,1.42,.14,.72,.55,-.42],[.1,1.36,.5,.72,.2,.66],[-.24,1.22,.6,-.36,.0,.93],[-.56,1.06,.2,-.92,-.14,-.36]],
 a:[[-.2,1.84,-.06,.05,.3,-.95],[-.2,1.8,.3,.03,.9,.42],[-.14,1.36,.6,.02,.02,1],[-.06,.94,.46,.04,-.72,.69]],
 p:[[-.36,1.22,-.14,.1,.06,.99],[-.24,1.3,.34,.07,.04,1],[-.1,1.34,.7,.02,.0,1],[-.22,1.24,.42,.04,.1,.99]],
 l:[[-.34,1.48,-.28,.06,-.03,1],[-.28,1.52,.2,.04,-.05,1],[-.16,1.46,.64,.02,-.09,1],[-.28,1.36,.2,.05,.06,1]],
 k:[[-.24,1.08,-.36,.05,.05,1],[-.22,1.12,.02,.04,.04,1],[-.18,1.18,.36,.03,.02,1],[-.24,1.08,.0,.05,.05,1]],
 q:[[-.42,1.66,-.1,-.3,.6,-.74],[-.52,1.42,.38,-.38,-.02,.93],[-.48,1.05,.44,-.28,-.7,.66],[-.4,1.02,-.14,-.2,-.52,-.83]],
 v:[[-.34,1.62,-.34,.08,.12,1],[-.3,1.72,.16,.05,.05,1],[-.12,1.56,.62,.02,-.12,1],[-.02,1.1,.5,.1,-.7,.7]]};
const GU3={una:[-.3,1.07,.27,.12,.84,.52],hom:[-.24,1.16,.17,-.06,.66,-.75],baja:[-.31,.88,.1,.04,-.22,.97],dos:[-.22,1.24,.18,-.12,.9,-.4],lan:[-.3,1.14,.1,.04,.16,.98],lanV:[-.31,1.16,.14,.0,1,.05],pic:[-.24,1.06,-.12,.05,.05,1],picV:[-.29,1.12,.12,-.02,.995,-.08],cab:[-.3,1.06,.12,-.04,.99,.14],ris:[-.25,1.12,.05,.1,-.05,.99],ven:[-.32,1.18,.06,.03,.55,.83],bal:[-.17,1.38,.13,.0,.0,1]};
const cla=w=>w=='montante'?'dos':w=='lanza'||w=='horca'?'lan':w=='pica'||w=='alabarda'?'pic':w=='venablo'?'ven':w=='ballesta'?'bal':w=='arco'?'arc':'una';
const spl=(K,t)=>{const n=K.length-1,x=cl(t,0,1)*n,i=Math.min(n-1,x|0),u=x-i,o=new Array(6);for(let k=0;k<6;k++){const a=K[Math.max(0,i-1)][k],b=K[i][k],c=K[i+1][k],d=K[Math.min(n,i+2)][k];o[k]=.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u)}return o};
const ease=t=>{t=cl(t,0,1);return t*t*(3-2*t)},eO=t=>1-Math.pow(1-cl(t,0,1),3),frac=x=>x-Math.floor(x);
const an3=a=>{a%=TAU;return a>PI?a-TAU:a<-PI?a+TAU:a};

function nuevaR(x={}){return Object.assign({ya:0,pel:0,fa:rnd(),se:rnd(),H:[-.3,1.07,.27],Wd:[.1,.84,.5],HL:[.3,1.02,.15],EN:[.4,.05,.9],gx:0,gz:0,vx:0,vz:0,cr:0,lp:0,tw:0,ag:0,atk:'d',ten:0,cap:0,cv:0,of:[0,.5,.25,.75],om:0,bl:0,ap:0},x)}
/* trayectoria de un pie: devuelve [avance, altura, cabeceo] con p fase, st apoyo, T recorrido, h altura */
function pie(p,st,T,h,ru){if(p<st){const q=p/st,ta=sst(.62,1,q);return[T*(.5-q),ta*(.05+.07*ru),(q<.16?(1-q/.16)*.32*(1-ru*.4):0)-ta*(.55+.5*ru),1]}const q=(p-st)/(1-st),e=q*q*(3-2*q),pk=Math.pow(Math.sin(PI*Math.pow(q,.72)),1.15);return[T*(-.5+e)-Math.sin(PI*q)*.05*ru,(.05+.07*ru)*(1-q)*(1-q)+h*pk,mix(-.55-.5*ru,.32,Math.pow(q,.8))-Math.sin(PI*q)*.35*ru,0]}

/* 28: reacción de los tuyos al enemigo que huye */
let escB28=null,escT28=-9,escL28=[],gritT28=-9;
/* 28: compañeros recién caídos para el gesto de espanto */
let caidB28=null,caidT28=-9,caidL28=[];

/* D: {vf avance m/s, vs hacia su izquierda, w arma, esc escudo, m montado (marco del caballo), st estado, k 0-1 carga, q 0-1 golpe, at tipo, bl bloqueo, comb en guardia, pit puntería vertical, tw giro del torso, stu aturdido, ten tensión, mue muerte, vac sin proyectil, muro, rel recarga} */
let k90dt=NaN,k90v=[],k90o=[];
const k90t=(dt,x)=>{if(dt!==k90dt){k90dt=dt;k90o.length=0}if((x|0)===x&&x>=0&&x<64){let v=k90o[x];if(v===undefined){v=k90v[x]=1-Math.exp(-dt*x);k90o[x]=v}return v}return 1-Math.exp(-dt*x)};
function poseH(r,D,dt){const k=x=>k90t(dt,x),s=Math.hypot(D.vf,D.vs),m=D.m,cm=r.cr+=((D.comb?1:0)-r.cr)*k(5);
 /* 28: tras una caída, el soldado se sacude el polvo y se toca el casco un instante */if(!!D.mue){r.wasMu28=true}else if(r.wasMu28&&!D.mue&&!m){r.lev28=1.35;r.wasMu28=false}if((r.lev28||0)>0){r.lev28=Math.max(0,r.lev28-dt);if(D.m||D.mue)r.lev28=0}const lev28=r.lev28||0;
 /* resorte de impactos */r.vx+=(-r.gx*110-r.vx*13)*dt;r.vz+=(-r.gz*110-r.vz*13)*dt;r.gx=cl(r.gx+r.vx*dt,-.7,.7);r.gz=cl(r.gz+r.vz*dt,-.7,.7);
  const mu=D.mue,av28=!!r.sv28&&!D.mue,W0=av28?'una':cla(D.w),t=V3.t+r.se*40;
  /* 28: al recibir orden de formar, se yergue, junta los talones y alza el arma al hombro */
  {const uu28=r.u28,sq28=uu28&&uu28.sq;if(sq28&&uu28&&!uu28.side&&!uu28.rout&&!uu28.dead){const fk28=(sq28.f||'')+'|'+(sq28.o=='alli'?'1':'0');if(r.fk28===undefined)r.fk28=fk28;else if(fk28!==r.fk28&&!m&&!mu)r.fm28=1.25;r.fk28=fk28}}
  if((r.fm28||0)>0){r.fm28=Math.max(0,r.fm28-dt);if(m||mu)r.fm28=0}const fm28=r.fm28||0,qf28=fm28>0?1-fm28/1.25:0,ef28=fm28>0?cl(qf28*8,0,1)*cl((1-qf28)*4,0,1):0;
  /* 28: bajo la lluvia se encorvan y se cubren */const lluv0=(typeof B!=='undefined'&&B&&B.o&&B.o.clima=='lluvia')?1:0;r.ll28=(r.ll28||0)+((lluv0&&!D.m&&!D.mue?1:0)-r.ll28)*k(3);const ll28=r.ll28;
  /* 28: con la calima, mientras esperan, se secan la frente y se abanican */const cal0=(typeof B!=='undefined'&&B&&B.o&&B.o.clima=='calima')?1:0;r.cal28=(r.cal28||0)+((cal0&&!D.m&&!D.mue?1:0)-r.cal28)*k(3);const cal28=r.cal28;
  const qte=s<.15&&!m&&!mu&&D.q<0&&D.k<=0&&!D.bl&&!D.muro&&!D.pat&&!D.vit;
  /* 28: estiramiento tras largo reposo */r.idle28=(r.idle28||0)+(qte?dt:-dt*2.5);if(r.idle28<0)r.idle28=0;if(r.idle28>12)r.idle28=12;const strT28=qte&&r.idle28>4?cl((r.idle28-4)/3,0,1)*cl((9-r.idle28)/2,0,1):0;r.str28=(r.str28||0)+(strT28-(r.str28||0))*k(strT28>r.str28?5:2);const str28=r.str28;
 /* sin fuerza: se dobla, apoya las manos en las rodillas y jadea antes de volver a moverse */
 const u28=r.u28,aq28=u28&&!m&&!mu&&!u28.dead&&!(u28.stun>0)?cl(1-(u28.sta??100)/28,0,1)*cl(1.6-s,0,1)*(D.bl||D.q>=0||D.k>0?0:1):0;r.ag28=(r.ag28||0)+(aq28-(r.ag28||0))*k(aq28>r.ag28?8:4);const ag28=r.ag28;
 /* heridos: cargan el peso en el lado sano, arrastran el pie malo y se aprietan la herida al parar */
  const hp28=u28&&!m&&!mu&&!u28.dead?cl(u28.her?.p||0,0,1):0,hb28=u28&&!m&&!mu&&!u28.dead?cl(u28.her?.b||0,0,1):0;r.hp28=(r.hp28||0)+(hp28-(r.hp28||0))*k(6);r.hb28=(r.hb28||0)+(hb28-(r.hb28||0))*k(6);const limp28=r.hp28,sano28=r.se>.5?1:-1;
  /* 28: el herido que bebe del pozo se lleva la mano a la frente y suelta el aliento */
  const hv28=u28&&!m&&!mu&&!u28.dead?u28.hp:0;if(r.hv28p>0&&hv28>r.hv28p&&hv28<u28.max&&B&&typeof B.t=='number')r.be28=B.t;r.hv28p=hv28;
 /* 28: golpe cercano, antebrazo al rostro y paso atrás */
 const fl28=u28&&!m&&!mu&&!u28.dead&&u28.fl28!=null&&typeof B!=='undefined'&&B?cl(1-(B.t-u28.fl28)/.55,0,1):0;r.fl28=(r.fl28||0)+(fl28-(r.fl28||0))*k(fl28>r.fl28?16:5);const reco28=r.fl28;
  /* 28: en fuga corre encorvado, con los brazos por delante y mirando de reojo atrás */
  const hy28=u28&&u28.rout&&!u28.dead&&!r.pl28&&!m&&!mu&&!D.vit?1:0;r.hu28=(r.hu28||0)+(hy28-(r.hu28||0))*k(hy28>r.hu28?8:4);const hu28=r.hu28;
 const cel28=!!(typeof B!=='undefined'&&B&&B.over>0&&B.win&&r.side28===0&&!r.pl28&&!mu);let ab28=false,dh28=0,sh28=0;
 if(cel28&&parB28!==B)prepara28(B);
 if(cel28&&r.pareja28&&r.pareja28u&&!r.pareja28u.dead&&!m){const a28=r.pareja28,d28=r.wx==null||a28.wx==null?null:[(a28.wx-r.wx)/ME,(a28.wy-r.wy)/ME];if(d28){dh28=Math.hypot(d28[0],d28[1]);if(dh28>.12&&dh28<4){ab28=true;const ya28=Math.atan2(-d28[0],d28[1]);r.ya=ya28;gM=rYXZ(r.ya,0,0);sh28=cl((dh28-.42)*.44,0,.3);gP=[gP[0]+d28[0]/dh28*sh28,gP[1],gP[2]+d28[1]/dh28*sh28]}}}
 r.cel28=cel28;r.ab28=ab28;
 /* 28: al ver huir al enemigo, los tuyos se giran hacia él, lo señalan con el arma y gritan */
 const b28=(typeof B!=='undefined')?B:null,ub28=r.u28,ok28=!!(b28&&b28.u&&ub28&&ub28.side===0&&!ub28.pl&&!ub28.dead&&!ub28.rout&&!b28.over&&!m&&!mu&&!cel28&&!D.vit&&!D.m&&D.q<0&&D.k<=0&&!D.bl&&D.stu<.55&&ag28<.25);
 /* 28: al ver caer a un compañero muy cerca, se lleva las manos al casco y retrocede */
 let scT28=0;
 if(b28&&b28.u&&typeof b28.t=='number'){if(caidB28!==b28){caidB28=b28;caidT28=-9;caidL28=[]}
  if(b28.t-caidT28>.12||b28.t<caidT28){caidT28=b28.t;const L=[];for(const e of b28.u){if(!e||!e.dead||e.pl||e.huy)continue;if(e.d28==null){e.d28=b28.t;e.n28=0}if(b28.t-e.d28<1.5)L.push(e)}caidL28=L}}
 if(caidL28.length&&u28&&!u28.dead&&!u28.pl&&!u28.rout&&!m&&!mu&&!D.vit&&b28.t>=(r.sch28n||0)){
  for(const e of caidL28){if(e===r.sch28e||e.side!==u28.side)continue;const dx28=e.x-u28.x,dy28=e.y-u28.y;if(dx28*dx28+dy28*dy28<2.9*2.9&&(e.n28||0)<3){e.n28=(e.n28||0)+1;r.sch28=b28.t;r.sch28n=b28.t+6+r.se*2.5;r.sch28e=e;break}}
 }
 if(r.sch28!=null){const q28=b28&&typeof b28.t=='number'?(b28.t-r.sch28)/1.7:1;if(q28>=1)r.sch28=null;else scT28=cl(q28*7,0,1)*cl((1-q28)*3.2,0,1)}
 r.sch28v=(r.sch28v||0)+(scT28-(r.sch28v||0))*k(scT28>r.sch28v?12:6);const sc28=r.sch28v;
 let he28=false;
 if(ok28){
   if(escB28!==b28){escB28=b28;escT28=-9;escL28=[];gritT28=-9}
   const t28=b28.t;
   if(t28>=escT28){escT28=t28+.26;escL28=[];for(const e28 of b28.u)if(e28&&e28.side===1&&!e28.dead&&e28.rout&&!e28.huy)escL28.push(e28)}
   if(escL28.length){
     if(t28>=(r.c28||0)){r.c28=t28+.3+r.se*.18;let bd28=760*760,o28=null;for(const e28 of escL28){if(e28.dead||!e28.rout)continue;const dx28=e28.x-ub28.x,dy28=e28.y-ub28.y,d28=dx28*dx28+dy28*dy28;if(d28<bd28){bd28=d28;o28=e28}}r.o28=o28}
     const e28=r.o28;
     if(e28&&!e28.dead&&e28.rout){const dx28=e28.x-ub28.x,dy28=e28.y-ub28.y;if(dx28*dx28+dy28*dy28<820*820){r.ya28=Math.atan2(dx28,dy28);he28=true}else r.o28=null}
   }else r.o28=null;
 }
 r.fu28=(r.fu28||0)+((he28?1:0)-(r.fu28||0))*k(he28?9:3);
   if(ok28&&r.fu28>.02&&r.ya28!=null){const dy28=an3(r.ya28-r.ya);r.ya=an3(r.ya+dy28*k(9));gM=rYXZ(r.ya,0,0)}
 /* 28: al pasar junto a un compañero caído, baja el arma y se santigua un instante */
 let cruz28=0,cp28=0;
 if(b28&&b28.u&&u28&&!u28.dead&&!m&&!mu){
  const bt28=b28.t;
  if(!u28.rout&&!cel28&&s>.2&&!D.bl&&!(D.q>=0)&&!(D.k>0)&&!D.vit&&ag28<.25&&reco28<.15&&W0!='arc'&&W0!='bal'){
   if(bt28>=(r.c28p||0)){r.c28p=bt28+.38+r.se*.17;
    if(bt28>=(r.cd28t??-99)+1.6){let bd28=3600,ca28=null;for(const e28 of b28.u){if(!e28||e28===u28||!e28.dead||e28.side!==u28.side)continue;const dx28=e28.x-u28.x,dy28=e28.y-u28.y,d28=dx28*dx28+dy28*dy28;if(d28<bd28&&e28!==r.cd28x){bd28=d28;ca28=e28}}if(ca28){r.cd28t=bt28;r.cd28x=ca28}}
   }
  }
  if(r.cd28t!=null){const q28=bt28-r.cd28t;if(q28<1.55){cp28=q28/1.55;cruz28=cl(cp28*8,0,1)*cl((1-cp28)*5,0,1)}}
 }
 r.cd28=(r.cd28||0)+(cruz28-(r.cd28||0))*k(cruz28>r.cd28?10:5);const sag28=r.cd28;
 /* ciclo de piernas */const gi0=Math.min(1,Math.abs(r.om)*.16),se=Math.max(s,gi0),f=se<2?.72+.17*se:1.06+(se-2)*.185,st=se<2?.62:mix(.62,.36,cl((se-2)/2.4,0,1)),ru=cl((se-1.9)/1.6,0,1),w=sst(.08,.7,se),T0=se*st/f;if(!m&&!mu)r.fa=frac(r.fa+f*dt*(D.vf<-.2?-1:1)*(se>.06?1:0));const ph=r.fa*TAU,sg=D.vf<-.2?-1:1;
 r.lp+=((s>.1?D.vf/Math.max(s,.4):0)-r.lp)*k(8);const bob=(.018+.03*ru)*Math.cos(ph*2+.6)*w,cro=mix(0,.055,cm)+(D.bl?.05:0)+(D.muro?.05:0)+D.stu*.18+ag28*.12+limp28*.05*Math.abs(Math.sin(ph)),resp=Math.sin(t*1.7)*.006*(1-w);
 let pP=m?[0,D.asi||1.56,.0]:[Math.sin(ph)*.018*w*(1-ru),.952-cro-.02*ru+bob-ag28*(.1+.018*Math.sin(t*4.6+r.se)),-.01+.03*ru*w],pY=m?0:-.16*cm*(D.esc||W0=='una'?1:.6)*(1-w*.6)+.13*Math.sin(ph)*w*sg,pX=m?.02:.05*ru,pZ=m?0:.045*Math.cos(ph)*w*(1-ru*.4);if(limp28>.01&&!m&&!mu){pP[0]-=limp28*sano28*.035;pP[1]-=limp28*(.02+.03*Math.max(0,Math.sin(ph)))}
 const ya0=D.tw||0,len=m?(D.len||0):.03+.05*cm+.052*Math.max(0,s-1)*Math.max(0,r.lp)-.02*Math.max(0,-D.vf)+(D.q>0?.12:0)*(D.at=='i'||D.at=='d'?1:1.3),ld=m?0:-.03*D.vs;
 /* giro de torso según el golpe */let tw=0,tx=0;const at=r.atk;if(D.q>=0&&D.q<1.6){const e=ease(D.q*1.15),tb={d:[-.62,.5],i:[.55,-.5],a:[-.22,.16],p:[-.62,.34],l:[-.66,.3],k:[-.45,.12],q:[-.4,.3],v:[-.8,.5]}[at]||[0,0];tw=mix(tb[0],tb[1],e);tx=at=='a'?mix(-.2,.34,e):.08*e}else if(D.k>0){const e=ease(D.k*1.6),tb={d:-.62,i:.55,a:-.22,p:-.62,l:-.66,k:-.45,q:-.4,v:-.8}[at]||0;tw=tb*e;tx=at=='a'?-.2*e:0}else if(W0=='arc'||W0=='ven'&&D.ten)tw=mix(-.35,-1.12,r.ten);else if(!m)tw=-.3*cm*(D.esc?1:.55);if(D.bl&&!(D.q>=0&&D.q<1.6))tw=D.esc?-.1:-.25;
 r.tw+=(tw-r.tw)*k(D.q>=0&&D.q<1.2?38:11);r.ag+=(tx-r.ag)*k(16);
 let cY=ya0*(m?1:.8)+r.tw-.1*Math.sin(ph)*w*ru*sg*(D.k>0||D.q>=0?.2:1),cX=len+r.ag+r.gz*.9+D.stu*.34+(D.pit||0)*-.35+resp,cZ=ld+r.gx*-.9+limp28*sano28*.12;if(D.pat>.02&&!m&&!mu)cX-=.3*D.pat;if(D.k>0&&(W0=='lan'||W0=='pic'))cX+=.24*cl(D.k,0,1);if(ab28)cX+=.16;if(ag28>0)cX+=ag28*(.5+.05*Math.sin(t*4.6+r.se));if(ok28&&r.fu28)cX+=.14*r.fu28;if(hu28>0){cX+=hu28*(.26+.025*Math.sin(ph*2));cZ+=hu28*.03*Math.sin(ph+r.se)}if(sag28>0)cX+=sag28*.08;if(ll28>.01){cX+=ll28*(.11+.02*Math.sin(t*1.2+r.se));pP[0]+=ll28*.012*Math.sin(t*13+r.se*5)}if(cal28>.01&&qte&&!D.bl&&!D.vit){cX+=cal28*(.035+.012*Math.sin(t*1.1+r.se));pP[0]+=cal28*.018*Math.sin(t*.8+r.se*2)}
  /* quieto: respira, cambia el peso y mira alrededor, cada cual a su ritmo */const qt=s<.15&&!m&&!mu&&D.q<0&&D.k<=0&&!D.bl&&!D.muro&&!D.pat&&!D.vit;if(qt){const br=Math.sin(t*1.3+r.se)*(.014+.008*Math.sin(t*.7)),pw=Math.sin(t*.9+r.se*2.3)*(.028+.014*Math.cos(t*.5));pP[1]+=br*.7;cX+=br*.5;cZ+=pw*.4;pP[0]+=pw}
  if(sc28>.01&&!m&&!mu){cX-=.09*sc28;pP[2]-=.11*sc28;cZ+=.03*sc28*Math.sin(t*8+r.se)}
  if(reco28>.01&&!m&&!mu){pP[2]-=.14*reco28;pP[1]-=.035*reco28;cZ-=.16*reco28;cX-=.06*reco28}
  if(ef28>.01&&!m&&!mu){pP[1]+=.022*ef28;cX-=.12*ef28;cZ*=(1-.7*ef28);pP[0]*=(1-.7*ef28)}
  let Rp=rYXZ(pY+ya0*(m?0:.2),pX+len*.35+r.gz*.3,pZ+ld*.5),Rc=rYXZ(cY,cX,cZ),Re=rYXZ((cY+pY)*.5,(cX+pX)*.5,(cZ+pZ)*.5);
 if(cel28&&!ab28)pP[1]+=.035*Math.max(0,Math.sin(t*5.2));
 let hI,hD,pI=[.45,-.02,1],pD=[-.45,-.02,1],tI,tD,fI,fDr,HV0=null;
 if(m){tI=[.335,.885,.14];tD=[-.335,.885,.14];const e=D.bot||0;tI[1]+=e*.3;tD[1]+=e*.3;pP[1]+=e;fI=fDr=.12;pI=[.75,.1,.8];pD=[-.75,.1,.8]}
 else{const dx=s>.05?D.vs/s:0,dz=s>.05?D.vf/s:1,Q=[[1,0],[-1,.5]].map(([sd,o])=>{const q=pie(frac((D.vf<-.2?1-r.fa:r.fa)+o),st,T0,.06+.05*se+.13*ru,ru),bx=sd*mix(.1,.075,ru),i0=cm>.5?[sd>0?.12:-.14,sd>0?.15:-.17]:[sd*.105,sd*.03];return{p:[mix(i0[0],bx+q[0]*dx,w),.085+q[1]*w,mix(i0[1]*(D.bl?1.2:1),q[0]*dz-.01+.04*ru,w)],a:q[2]*w*(D.vf<-.2?-.5:1),ap:q[3]}});tI=Q[0].p;tD=Q[1].p;fI=Q[0].a;fDr=Q[1].a;if(V3.paso&&w>.5){const n=(Q[0].ap?1:0)+(Q[1].ap?2:0);if(n&~r.ap)V3.paso(r,s,0);r.ap=n}}
   if(limp28>.01&&!m&&!mu){if(sano28>0){tI[2]-=limp28*.14*Math.max(0,Math.sin(ph));fI*=1-limp28*.6}else{tD[2]-=limp28*.14*Math.max(0,Math.sin(ph));fDr*=1-limp28*.6}}
     if(reco28>.01&&!m&&!mu){tI[2]-=.18*reco28;tI[1]+=.03*Math.sin(reco28*PI);fI*=1-.5*reco28}
   if(D.pat>.02&&!m&&!mu){const e=D.pat;tD=v3.i(tD,[-.1,.78,.74],e);fDr=mix(fDr,.75,e);pD=v3.i(pD,[-.25,.7,1],e);tI=v3.i(tI,[.1,.085,-.06],e);fI=mix(fI,0,e);
  }
   if(!mu&&D.stu>0&&w>.3){tI[1]*=1-D.stu*.35;tD[1]*=1-D.stu*.35}
   /* 28: talones juntos y firmes al recibir la orden */
   if(ef28>.01&&!mu){const kf28=ef28*.7;tI=v3.i(tI,[.048,.085,0],kf28);tD=v3.i(tD,[-.048,.085,0],kf28);fI=mix(fI,0,kf28);fDr=mix(fDr,0,kf28)}
 /* caída */let bz=0;if(mu){const u=mu.t,fz=mu.a||0,e1=ease(u/.62),e2=ease((u-.1)/.72),e3=eO(u/.9),dir=mu.d,A=e2*1.5,ro=mu.ro;const fx=Math.sin(dir),fzz=Math.cos(dir);/* cae hacia (fx,fzz) local */const px=A*fzz,rz=-A*fx;Rp=rYXZ(mu.g*e2,px*1.02,rz);Rc=rYXZ(mu.g*1.4*e2+ro*.15*e2,px*mix(1,1.04,e2)-.12*Math.sin(u*3)*(1-e2),rz*1.02+ro*.1*e2);Re=rYXZ(mu.g*1.2*e2,px,rz);const ha=mix(.93-cro,.13,Math.pow(e1,1.25)),ds=.55*e2;pP=[fx*ds,ha+(mu.y0||0)*Math.max(0,1-(u/.42)*(u/.42))+Math.sin(cl((u-.62)/.3,0,1)*PI)*.035,fzz*ds];tI=v3.i(tI,[-fx*.38*mu.p1+.13+mu.p2*.12,.075,-fzz*.38*mu.p1+.05],e3);tD=v3.i(tD,[-fx*.52*mu.p3-.15,.075,-fzz*.5*mu.p3],e3);if(mu.y0&&u<.42){const h=mu.y0*Math.max(0,1-(u/.42)*(u/.42));tI[1]+=h*.8;tD[1]+=h*.8}pI=v3.i(pI,[.5+mu.p2*.5,.9,fzz*.5],e2);pD=v3.i(pD,[-.6,.8-mu.p2*.5,fzz*.5],e2);fI=mix(fI,-.7+dir*0,e2);fDr=mix(fDr,-.6,e2);bz=e2}
  /* cae según el golpe y la dirección: cada cual rueda, queda boca arriba o de lado a su manera */if(mu){const u=mu.t,e2=ease((u-.1)/.72),dir=mu.d,fx=Math.sin(dir),fzz=Math.cos(dir),rl=(mu.p1-.5)*1.2*e2,rr=(mu.p2-.5)*1.2*e2,rf=mu.p3*.8*e2;pP[0]+=fx*.1*e2;pP[2]+=fzz*.1*e2;const Rq=rYXZ(rf,rl,rr);Rp=mu9(Rq,Rp);Rc=mu9(Rq,Rc);Re=mu9(Rq,Re)}
 hI=v3.a(pP,ap9(Rp,v3.s(J.caI,J.pel)));hD=v3.a(pP,ap9(Rp,v3.s(J.caD,J.pel)));
 hu(HB.pel,Rp,pP,I9,J.pel);const Pe=v3.a(pP,ap9(Rp,v3.s(J.esp,J.pel)));hu(HB.esp,Re,Pe,I9,J.esp);const Pc=v3.a(Pe,ap9(Re,v3.s(J.pec,J.esp)));hu(HB.pec,Rc,Pc,I9,J.pec);
 for(const[H1,T1,po,fp,c,b1,b2,b3]of[[hI,tI,pI,fI,'I',HB.muI,HB.piI,HB.pieI],[hD,tD,pD,fDr,'D',HB.muD,HB.piD,HB.pieD]]){const[B,C,q]=codo2(H1,T1,LP1,LP2,po),d1=v3.n(v3.s(B,H1)),d2=v3.n(v3.s(C,B));hu(b1,marco(d1,q),H1,BA['p1'+c],J['ca'+c]);hu(b2,marco(d2,q),B,BA['p2'+c],J['ro'+c]);const yf=m?(c=='I'?.35:-.35):mix((c=='I'?.16:-.3)*cm*(1-w),0,w);let Mf;if(bz>.5){const b=marco(d2,q);Mf=[b[0],b[1],b[2],-b[3],-b[4],-b[5],b[6],b[7],b[8]];Mf=[-Mf[0],-Mf[1],-Mf[2],Mf[3],Mf[4],Mf[5],Mf[6],Mf[7],Mf[8]]}else Mf=rYXZ(yf+pY*.5,-fp,0);hu(b3,Mf,C,I9,J['to'+c])}
 /* cabeza: mira al frente aunque el torso gire */const Pn=v3.a(Pc,ap9(Rc,v3.s(J.cue,J.pec))),hy=mu?cY*bz+mu.ro*.5*bz:ya0+(D.mir||0)-r.gx*.3+Math.sin(t*.5)*.12*(1-cm)*(1-w),hx=mu?0:-(D.pit||0)*.8+D.stu*.3+r.gz*.5+.03;let Rn=mu?rYXZ(cY,cX,cZ):rYXZ(mix(cY,hy,.5),mix(cX,hx,.5),cZ*.5),Rh=mu?mu.t>.5?mu9(Rc,rYXZ(mu.ro*.9*bz,.12,mu.ro*.35*bz)):Rc:rYXZ(hy,hx,cZ*.3+(D.w=='arco'||W0=='bal'?.14*r.ten:0));hu(HB.cue,Rn,Pn,I9,J.cue);const Ph=v3.a(Pn,ap9(Rn,v3.s(J.cab,J.cue)));hu(HB.cab,Rh,Ph,I9,J.cab);
  if(qt){Rh=mu9(Rh,rYXZ(Math.sin(t*.6+r.se)*(.15+.08*Math.sin(t*.4)),Math.cos(t*.8+r.se*1.7)*(.07+.04*Math.cos(t*.3)),0))}
  if(D.stu>0&&!mu){Rh=mu9(Rh,rYXZ(D.stu*.4,0,0))}
  if(ag28>.01&&!mu)Rh=mu9(Rh,rYXZ(0,ag28*(.46+.05*Math.sin(t*4.6+r.se)),0));
   if(limp28>.01&&!mu)Rh=mu9(Rh,rYXZ(0,limp28*.1,limp28*sano28*.16))
   if(ll28>.01&&!mu)Rh=mu9(Rh,rYXZ(ll28*.26+(qt?ll28*Math.sin(t*11+r.se*7)*.12:0),0,qt?ll28*Math.sin(t*9+r.se*5)*.09:0))
   if(str28>.01&&!mu)Rh=mu9(Rh,rYXZ(-.35*str28,Math.sin(t*.6+r.se)*.08*str28,.04*str28));
   if(reco28>.01&&!mu)Rh=mu9(Rh,rYXZ(reco28*.32,reco28*.12,reco28*.06));
     if(hu28>.01&&!mu)Rh=mu9(Rh,rYXZ(hu28*(.85*Math.sin(t*1.9+r.se*4)+.15),hu28*.2,hu28*.08*Math.sin(t*2.2+r.se)));
     if(sag28>.01&&!mu)Rh=mu9(Rh,rYXZ(sag28*.28,0,0));
      if(ef28>.01&&!mu)Rh=mu9(Rh,rYXZ(-.06*ef28,0,0));
      if(sc28>.01&&!mu)Rh=mu9(Rh,rYXZ(-.18*sc28,sc28*.22*Math.sin(t*3+r.se),sc28*.1*Math.sin(t*2.4)));
 /* capa: cuelga y ondea con la marcha */r.cap+=((m?.42+.045*Math.min(12,D.vm||0):.05+.085*cl(D.vf,0,5.5))-r.cap)*k(4);{const o=.05*Math.sin(t*3.2+r.se*9)*(1+s*.3),a=mu?0:-r.cap-Math.max(0,cX)*.5+o,P1=v3.a(Pc,ap9(Rc,[0,.13,-.1])),R1=mu9(Rc,rYXZ(0,a*.6,0)),P2=v3.a(P1,ap9(R1,[0,-.45,-.05])),R2=mu9(Rc,rYXZ(0,a*1.35+o*.8,.04*Math.sin(t*2.3)));hu(HB.ca1,R1,P1,I9,[0,1.4,-.1]);hu(HB.ca2,R2,P2,I9,[0,.95,-.15])}
 /* ---- brazos ---- */
 const hoI=v3.a(Pc,ap9(Rc,v3.s(J.hoI,J.pec))),hoD=v3.a(Pc,ap9(Rc,v3.s(J.hoD,J.pec)));
 /* marco del tronco sin el giro del golpe: ahí se definen las posturas */const dy=m?pP[1]-.96:pP[1]-.95,Rb=rYXZ(ya0,(len+r.gz*.6+D.stu*.25)*.8-(D.pit||0)*.55,ld),lo=p=>{const q=ap9(Rb,[p[0],p[1]-1.05,p[2]]);return[q[0]+(m?0:pP[0]),q[1]+1.05+dy,q[2]+pP[2]]},di=d=>v3.n(ap9(Rb,d));
 const civ=D.bajo&&!m&&!mu&&!D.vit;let G0,PL=null,act=false;const gol=D.q>=0&&D.q<1.6;const KZ=PZ[at]||PZ.d;
 if(gol){G0=spl(KZ,Math.min(1,D.q));act=true}else if(D.k>0){const e=.02*Math.sin(t*31)*Math.max(0,D.k-1);if(W0=='lan'||W0=='pic'){G0=[-.28,.86+.012*Math.sin(t*44),.4,.02,.3,.95];G0[1]+=e}else{G0=KZ[0].slice();G0[1]+=e}act=true}
 else if(civ){const h=D.hab;/* paisano: brazos sueltos que acompañan el paso, o que hablan */G0=h?[-.17+.06*Math.sin(t*2.1),1.09+.08*Math.sin(t*3.3),.3+.05*Math.cos(t*2.6),0,.5,.8]:[-.262-.02*w,.835+.05*w*Math.abs(Math.sin(ph))+.12*ru,.035+Math.sin(ph)*(.2+.08*ru)*w+.1*ru,0,-.5,.8]}
 else if(W0=='una')G0=D.bl&&!D.esc?[-.3,1.34,.4,.95,.28,.1]:m?(cm>.5?[-.36,1.24,.16,-.05,.92,.38]:GU3.hom):cm>.5?GU3.una:s>1.4||r.se>.5?GU3.hom:GU3.baja;
 else if(W0=='dos')G0=D.bl?[-.26,1.36,.38,.86,.46,.2]:cm>.4||s>1?GU3.dos:[-.2,1.1,.2,-.1,.55,-.83];
 else if(W0=='lan')G0=D.bl&&!D.esc?[-.28,1.3,.36,.8,.58,.1]:m?(D.ris?GU3.ris:GU3.cab):cm>.5||D.muro?GU3.lan:s>1.2?[-.31,1.12,.1,.0,.86,.5]:GU3.lanV;
 else if(W0=='pic')G0=D.bl?[-.26,1.12,-.05,.12,.3,.94]:cm>.5||D.muro?GU3.pic:GU3.picV;else if(W0=='ven')G0=GU3.ven;else if(W0=='bal'){G0=D.rel>0?[-.1,.98,.34,.05,-.8,.6]:cm>.4||D.ten>0?GU3.bal:[-.22,1.08,.16,.42,.3,.86]}
  else G0=[-.3,.95,.1,0,0,1];
  if(qte&&str28>.15&&!act&&!cel28&&!mu&&!m){G0=[.02,1.82+.05*Math.sin(t*2+r.se),.04,0,1,0]}
 if(!act&&w>.2&&!m&&!civ){const a=Math.sin(ph)*w*(.05+.07*ru);G0=G0.slice();G0[2]+=a*(W0=='una'||W0=='lan'?1:.4);G0[1]+=Math.abs(Math.cos(ph))*.03*w}
 if(D.vit>.3&&!act&&W0!='pic')G0=[-.3,1.9-Math.sin(t*7+r.se*9)*.09,.08,.05,.98,.15];
 if(cel28){const bo=Math.max(0,Math.sin(t*5.2));if(ab28){const zh=cl(dh28-2*sh28-.22,.28,.56);G0=[-.19,1.38+.028*Math.sin(t*5+1),zh,.02,.99,.08]}else G0=[-.31,1.9+.1*bo,.03+.05*Math.sin(t*5.2+.6),.06,.985+.02*Math.sin(t*5.2+.6),.12]}
  r.ten+=((D.ten||0)-r.ten)*k((D.ten||0)>r.ten?16:5);const rt=k(gol?60:act?17:cel28?16:10);for(let i=0;i<3;i++){r.H[i]+=(G0[i]-r.H[i])*rt;r.Wd[i]+=(G0[i+3]-r.Wd[i])*rt}let W1=v3.n(r.Wd);r.Wd=W1.slice();let Hd=lo(r.H),Wd=di(W1);
 /* izquierda */let L0,EN=[.4,.05,.92];if(D.esc){if(D.bl){L0=[.1,1.29,.45];EN=[.02,.06,1]}else if(D.muro){L0=[.12,1.2,.43];EN=[-.02,.03,1]}else if(m){L0=[.33,1.24,.26];EN=[.66,.05,.75]}else if(cm>.5||act){L0=gol?[.3,1.14,.2]:[.24,1.18,.34];EN=gol?[.62,.05,.78]:[.3,.04,.95]}else{L0=[.33,1.04,.06+Math.sin(ph)*-.05*w];EN=[.93,.04,.36]}}else if(m)L0=[.09,1.13,.36];else if(gol)L0=[.36,1.02,-.08];else if(civ)L0=[.262+.02*w,.835+.05*w*Math.abs(Math.sin(ph))+.12*ru,.035-Math.sin(ph)*(.2+.08*ru)*w+.1*ru];else L0=[.31,.96+.16*ru+.1*cm,.05+.12*cm+.1*ru+Math.sin(ph)*-.24*w];
  if(qte&&str28>.15&&!act&&!cel28&&!mu&&!m){L0=[-.02,1.82+.05*Math.sin(t*2+r.se*1.3),.04];EN=[.1,.92,.2]}
 if(D.vit&&!act)L0=v3.i(L0,[.3,1.88+Math.sin(t*7+r.se*9)*.09,.08],D.vit);
 if(cel28){const bo=Math.max(0,Math.sin(t*5.2+.9));if(ab28){const zh=cl(dh28-2*sh28-.22,.28,.56);L0=[.19,1.43+.028*Math.sin(t*5+2),zh*.94];EN=[.05,.9,.25]}else{L0=[.3,1.88+.1*bo,.06+.03*Math.cos(t*4.4)];EN=[.24,.92,.22]}}
 const rl=k(cel28?16:D.bl?22:9);for(let i=0;i<3;i++){r.HL[i]+=(L0[i]-r.HL[i])*rl;r.EN[i]+=(EN[i]-r.EN[i])*rl}let Hi=lo(r.HL),En=di(v3.n(r.EN)),mI=null;
 let oA=1,oN=0;/* arma visible, flecha visible */let arcM=null,arcP=null,nM=null,nP=null;
  if(W0=='arc'){const a=ap9(rYXZ(ya0,0,0),[0,Math.sin(D.pit||0),Math.cos(D.pit||0)]),pre=!mu&&!civ&&!D.espalda&&(D.ten>0||cm>.4||s>.15||w>.2),e=r.ten,ed=e<.72?e*1.05:mix(.76,1,cl((e-.72)/.28,0,1)),li=pre||e>.05,al=v3.n(v3.i([.42,-.62,.66],a,li?cl((pre?.35:0)+ed*1.35,0,1):0));Hi=li?v3.a(hoI,v3.m(al,.6)):lo([.3,.98,.3]);const inc=mix(.55,.16,ed),up=v3.n(v3.s([-Math.sin(inc),Math.cos(inc),0],v3.m(al,v3.d([-Math.sin(inc),Math.cos(inc),0],al))));arcM=[...v3.x(up,al),...up,...al];arcP=v3.a(Hi,v3.m(al,.045));const reposo=v3.a(arcP,v3.m(al,-.165)),mej=v3.a(Ph,ap9(Rh,[-.075,.045,.075])),tir=v3.a(arcP,v3.m(al,-(.165+.5*ed)));nP=ed>.03?v3.i(reposo,v3.i(tir,v3.a(mej,[0,-.02,0]),.0),1):reposo;nM=arcM;const tenso=D.ten>0||ed>.08;Hd=tenso?v3.a(nP,v3.m(al,-.02)):D.vac?v3.i(Hd,v3.a(Pc,ap9(Rc,[-.12,.3,-.18])),1):pre?lo([-.18,1.08,.28]):lo([-.26,1.0,.16]);Wd=pre||tenso?v3.x(up,al):Wd;oN=(D.ten>0||pre)&&!D.vac?1:0;mI=pre||tenso?up:mI;oA=0}
 else if(W0=='bal'){Hi=v3.a(Hd,v3.m(Wd,.24))}else if(W0=='dos'){Hi=v3.a(Hd,v3.m(Wd,-.16))}else if(W0=='pic'){Hi=v3.a(Hd,v3.m(Wd,cm>.5||act||D.muro?.62:.22))}else if(D.dist&&D.ten>=0&&D.dist=='arco'){}
 if(D.w=='venablo'&&D.vac)oA=0;if(mu){const e=ease(mu.t/.8),fx=Math.sin(mu.d),fz=Math.cos(mu.d);Hd=v3.i(Hd,v3.a(Pc,ap9(Rc,[-.42-.1*mu.p2,.12+.22*mu.p1,.04])),e);Hd[1]=mix(Hd[1],.05,e);Hi=v3.i(Hi,v3.a(Pc,ap9(Rc,[.36+.16*mu.p1,-.18+.42*mu.p3,.04])),e);Hi[1]=mix(Hi[1],.06,e);Wd=v3.n(v3.i(Wd,[Math.sin(mu.ro*5),.02,Math.cos(mu.ro*5)],e));if(mu.y0&&mu.t<.42){Hd[1]+=.5;Hi[1]+=.5}En=v3.n(v3.i(En,[.1,1,.12],e));oN=0}
 if(cel28){
  if(ab28){const zh=cl(dh28-2*sh28-.22,.28,.56);arcM=null;oA=0;D.espalda=0;Hd=lo([-.19,1.38+.028*Math.sin(t*5+1),zh]);Hi=lo([.19,1.43+.028*Math.sin(t*5+2),zh*.94]);Wd=v3.n([.02,.99,.08]);En=v3.n([.05,.9,.25])}
  else if(W0=='arc'){const p28=lo([-.28,1.94+.09*Math.max(0,Math.sin(t*5.2)),.04]);arcP=p28;arcM=I9;nM=I9;nP=p28;oN=0;oA=0;D.espalda=0;Hd=p28;Hi=lo([.3,1.88+.09*Math.sin(t*5.2+.8),.07]);Wd=[0,1,0]}
 }
 /* 28: bajo la lluvia se cubren la cabeza con el escudo o la mano libre */
 if(ll28>.01&&!mu&&!m&&!act&&!gol&&!D.bl&&!D.vit&&!cel28&&W0!='arc'&&W0!='bal'){const r28=ll28*cl(1-w*.55,0,1),sh28=Math.sin(t*2.1+r.se*3)*.025;if(D.esc){Hi=v3.i(Hi,lo([.1,1.71+sh28,.05]),r28);EN=v3.n(v3.i(EN,[0,.95,.12],r28))}else{Hi=v3.i(Hi,lo([.08+sh28,1.68,.07]),r28);EN=v3.n(v3.i(EN,[.25,.9,.2],r28))}}
 /* 28: con la calima, mientras esperan, se pasan el antebrazo por la frente y se abanican con el yelmo */
 if(cal28>.01&&qte&&!mu&&!m&&!D.bl&&!D.vit&&!cel28&&W0!='arc'&&W0!='bal'){
  const r28=cal28,cyc=((t*.1+r.se*.37)%1+1)%1;
  if(cyc<.34){const u=cyc/.34,e=Math.sin(u*PI),sw=Math.sin(u*PI*2);
   Hd=v3.i(Hd,lo([-.17+.09*sw,1.53+.02*sw,.1]),r28*e);Wd=v3.n(v3.i(Wd,[-.12,.78,.61],r28*e));
   if(!D.esc){Hi=v3.i(Hi,lo([.23,.98,.12]),r28*e*.6);En=v3.n(v3.i(En,[.45,.35,.82],r28*e*.6))}
  }else if(cyc<.76){const u=(cyc-.34)/.42,e=cl(Math.sin(u*PI)*1.6,0,1),sw=Math.sin(u*PI*11),cw=Math.cos(u*PI*11);
   if(D.esc){Hd=v3.i(Hd,lo([-.15+.13*sw,1.35+.03*cw,.28]),r28*e);Wd=v3.n(v3.i(Wd,[-.2,.42,.88],r28*e))}
   else{Hi=v3.i(Hi,lo([.15+.13*sw,1.35+.03*cw,.27]),r28*e);En=v3.n(v3.i(En,[.3,.62,.72],r28*e))}
  }
 }
 /* sin fuerza: las manos van a las rodillas, el arma cuelga y el pecho sube y baja */
 if(ag28>.01&&!mu){const kn28=(x,z)=>v3.a(gP,ap9(gM,[x,.63,z]));Hd=v3.i(Hd,kn28(-.16,.3),ag28);Hi=v3.i(Hi,kn28(.16,.3),ag28);Wd=v3.n(v3.i(Wd,[-.05,-.35,.93],ag28))}
 /* heridos quietos: la mano va a la herida y aprieta */
 if(!mu&&!m&&s<.15&&!D.bl&&!(D.q>=0)&&!(D.k>0)&&!D.vit&&(r.hp28>.02||r.hb28>.02)){const pr=cl(Math.max(r.hp28,r.hb28*.8),0,1),hj=(x,y,z)=>lo([x,y,z]);Hi=v3.i(Hi,hj(.13,.8+.02*Math.sin(t*2.4+r.se),.22),pr);Hd=v3.i(Hd,hj(-.17,.82,.14),pr*.8);if(r.hb28>.05){Hd=v3.i(Hd,hj(-.26,.8,.06),r.hb28);Hi=v3.i(Hi,hj(.06,.98,.2),r.hb28*.85)}}
 /* 28: señalar al que huye con el arma bien alta y el puño en alto */
 if(ok28&&r.fu28>.01&&!mu&&!m&&W0!='arc'&&W0!='bal'){
  const fu28=r.fu28,g28=Math.sin(t*8+r.se*7);
  Hd=v3.i(Hd,lo([-.22+.03*g28,1.5+.045*Math.sin(t*10+r.se*5),.6]),fu28);
  Wd=v3.n(v3.i(Wd,[-.06,.27+.05*g28,.96],fu28));
  if(!D.esc&&(W0=='una'||W0=='ven')){Hi=v3.i(Hi,lo([.36+.02*Math.sin(t*9+r.se),1.6+.06*Math.sin(t*6+r.se*3),.26]),fu28);En=v3.n(v3.i(En,[.3,1,.15],fu28))}
  if(r.fu28>.55&&!b28.sim&&(!r.g28||b28.t>=r.g28)&&(b28.t>=gritT28)){
   r.g28=b28.t+R(3.6,6.4);gritT28=b28.t+.7;
   if(!b28.gr28){b28.gr28=1;snd('arenga',.22)}
   letra(ub28,pick(['¡Huyen! ¡A por ellos!','¡Dad la cara, cobardes!','¡Vuelven la espalda!','¡No os escapáis!','¡Corren como liebres!','¡Mirad cómo huyen!','¡Cobardes! ¡Volved aquí!']),'#ffe2a0');
  }
 }
  /* 28: golpe cercano, el antebrazo sube al rostro */
  if(reco28>.01&&!mu&&!m){Hd=v3.i(Hd,lo([-.15,1.5+.02*Math.sin(t*17+r.se),.17]),reco28);Wd=v3.n(v3.i(Wd,[-.12,.88,.46],reco28));if(!D.esc)Hi=v3.i(Hi,lo([.27,1.18,.22]),reco28*.6)}
  /* 28: en fuga se tapa el rostro con los antebrazos y el arma baja a la espalda */
  if(hu28>.01&&!mu&&!m){const sw28=Math.sin(t*6+r.se*5);Hd=v3.i(Hd,lo([-.13+.02*sw28,1.48+.025*sw28,.26]),hu28);Hi=v3.i(Hi,lo([.2-.02*sw28,1.42+.02*Math.sin(t*6+1+r.se),.17]),hu28);Wd=v3.n(v3.i(Wd,[.16,-.62,.78],hu28));if(!D.esc&&W0!='arc')En=v3.n(v3.i(En,[-.08,.35,.93],hu28))}
  /* 28: al ver caer a un compañero cerca, se lleva ambas manos al casco y retrocede */
  if(sc28>.01&&!mu&&!m){const pu28=Math.sin(t*9+r.se*7)*.012;Hd=v3.i(Hd,lo([-.16,1.67+pu28,.07]),sc28);Hi=v3.i(Hi,lo([.15,1.67-pu28,.09]),sc28);Wd=v3.n(v3.i(Wd,[-.5,.35,.79],sc28));if(!D.esc)En=v3.n(v3.i(En,[.2,.6,.78],sc28))}
  /* 28: se persigna con el arma baja al pasar junto a un caído */
  if(sag28>.01&&!mu&&!m){
   const pr28=cl(cp28/.82,0,1),K28=[[0,-.06,1.08,.2],[.2,-.04,1.72,.16],[.36,.02,1.31,.25],[.5,.22,1.47,.15],[.63,-.2,1.47,.15],[.78,.02,1.31,.25],[.92,-.06,1.08,.2]];let i28=0;while(i28<K28.length-2&&pr28>K28[i28+1][0])i28++;const uu28=cl((pr28-K28[i28][0])/(K28[i28+1][0]-K28[i28][0]),0,1),pt28=[mix(K28[i28][1],K28[i28+1][1],uu28),mix(K28[i28][2],K28[i28+1][2],uu28),mix(K28[i28][3],K28[i28+1][3],uu28)];
   Hd=v3.i(Hd,lo(pt28),sag28);Wd=v3.n(v3.i(Wd,[.06,-.86,.5],sag28));
   if(!D.esc)Hi=v3.i(Hi,lo([.24,.84,.06]),sag28*.8);
  }
   /* 28: el herido que bebe lleva la mano a la frente y echa la cabeza atrás un instante */
   if(r.be28&&B&&typeof B.t=='number'&&!mu&&B.t-r.be28<1.6){const q28=cl((B.t-r.be28)/1.6,0,1);Hd=v3.i(Hd,lo([-.17,1.5+q28*.05,.15]),q28);Wd=v3.n(v3.i(Wd,[-.05,-.4,.95],q28));Rh=mu9(Rh,rYXZ(-q28*.25,0,0))}
   /* 28: tras caer, se sacude el polvo y se toca el casco */
   if(lev28>.01&&!mu&&!m){const q28=cl(lev28/1.35,0,1),e=Math.sin(q28*PI);Hd=v3.i(Hd,lo([-.18,1.52+.04*e,.12]),q28);Hi=v3.i(Hi,lo([.16,1.46+.03*e,.08]),q28*.7);Rh=mu9(Rh,rYXZ(-.22*q28,.12*q28,0));pP[1]+=q28*.012*Math.sin(q28*PI*2)}
   /* 28: alza el arma al hombro un instante al recibir la orden de formar */
   if(ef28>.01&&!mu&&!m&&W0!='arc'&&W0!='bal'&&W0!='dos'){Hd=v3.i(Hd,lo([-.25,1.43+.025*Math.sin(t*7+r.se),.02]),ef28);Wd=v3.n(v3.i(Wd,[-.04,.965,.26],ef28))}
  /* huesos de brazos */
 const brazo=(S0,H1,sd,c,b1,b2,b3,zM)=>{const pol=mu?[sd*.6,.35,-.2]:civ?ap9(Rb,[sd*.3,-.25,-1]):ap9(Rb,D.bl&&sd>0&&D.esc?[.75,-.62,-.1]:act&&sd<0&&(at=='a'||at=='l'||at=='v'||at=='d'||at=='q')&&!gol?[-.95,-.05,-.35]:[sd*.62,-.72,-.32]);const vh=v3.n(v3.s(H1,S0)),mn=v3.a(H1,v3.m(vh,-.066)),[B,C,q]=codo2(S0,mn,LB1,LB2,pol),d1=v3.n(v3.s(B,S0)),d2=v3.n(v3.s(C,B)),fr=v3.m(q,-1),k0=BA['b'+c];hu(b1,marco(d1,fr),S0,k0,J['ho'+c]);hu(b2,marco(d2,fr),B,k0,J['cd'+c]);let M3;if(zM){let y=v3.s(d2,v3.m(zM,v3.d(d2,zM)));if(v3.l(y)<.15)y=v3.s([0,-.4,.9],v3.m(zM,v3.d([0,-.4,.9],zM)));y=v3.n(y);M3=[...v3.x(y,zM),...y,...zM]}else M3=marco(d2,fr);hu(b3,M3,C,k0,c=='I'?J.muI:J.muDr);return[C,M3,d2]};
 const aD=brazo(hoD,Hd,-1,'D',HB.brD,HB.anD,HB.maD,civ?null:Wd),zI=mI||(W0=='bal'||W0=='pic'||W0=='dos'?Wd:D.esc?v3.n(v3.x([0,1,.1],En)):null),aI=brazo(hoI,Hi,1,'I',HB.brI,HB.anI,HB.maI,zI);
 /* arma, escudo, arco y flecha */{let z=v3.s(W0=='bal'?ap9(Rb,[0,1,0]):aD[2],v3.m(Wd,v3.d(W0=='bal'?ap9(Rb,[0,1,0]):aD[2],Wd)));if(v3.l(z)<.1)z=v3.s([0,.3,1],v3.m(Wd,v3.d([0,.3,1],Wd)));z=v3.n(z);if(gol&&(at=='d'||at=='i')){const c0=v3.n(v3.x([0,1,0],Wd)),q=v3.m(c0,at=='d'?1:-1);z=v3.n(v3.i(z,q,.75));z=v3.n(v3.s(z,v3.m(Wd,v3.d(z,Wd))))}const M=[...v3.x(Wd,z),...Wd,...z];r.pA=Hd;r.mA=M;if(D.alt){hu(HB.arm,I9,Z0,I9,Z0,0);r.altM=M;r.altP=Hd;r.altV=oA}else{r.altM=null;hu(HB.arm,M,Hd,I9,Z0,D.bajo?0:oA)}}
 if(D.esc){const U=v3.n(v3.s([-.08,1,0],v3.m(En,v3.d([-.08,1,0],En)))),M=[...v3.x(U,En),...U,...En];hu(HB.esc,M,v3.a(Hi,v3.m(En,.05)),I9,Z0,D.esc===2?0:1)}else hu(HB.esc,I9,Z0,I9,Z0,0);
 if(av28){const M=mu9(Rc,rYXZ(0,0,.78)),P=v3.a(Pc,ap9(Rc,[0,-.03,.175]));hu(HB.arc,M,P,I9,Z0,1);hu(HB.noc,I9,Z0,I9,Z0,0)}else if(r.altM){hu(HB.arc,r.altM,r.altP,I9,Z0,r.altV);hu(HB.noc,I9,Z0,I9,Z0,0)}else if(arcM){hu(HB.arc,arcM,arcP,I9,Z0,mu?1:1);hu(HB.noc,nM,nP,I9,Z0,1);if(!oN){/* esconde la flecha: la cuerda se queda */hu(HB.noc,nM,nP,I9,Z0,.0001)}}else if(D.espalda){const M=mu9(Rc,rYXZ(PI,0,2.5));hu(HB.arc,M,v3.a(Pc,ap9(Rc,[.02,.02,-.2])),I9,Z0,1);hu(HB.noc,M,v3.a(v3.a(Pc,ap9(Rc,[.02,.02,-.2])),ap9(M,[0,0,-.165])),I9,Z0,.0001)}else{hu(HB.arc,I9,Z0,I9,Z0,0);hu(HB.noc,I9,Z0,I9,Z0,0)}
 r.cabeza=Ph}

/* ---------- capa 28: parejas de abrazo, capitán más alto y posturas de victoria ---------- */
let parB28=null;
function prepara28(b){parB28=b;const L=[];for(const u of b.u||[]){if(!u||u.side||u.pl||u.dead||u.m||u.hor)continue;const r=u.r3&&u.r3.r;if(!r||r.pl28)continue;r.pareja28=null;r.pareja28u=null;L.push(u)}
 const us=new Set();for(let i=0;i<L.length;i++){const a=L[i];if(us.has(a))continue;let best=null,bd=4900;for(let j=i+1;j<L.length;j++){const c=L[j];if(us.has(c))continue;const dx=a.x-c.x,dy=a.y-c.y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=c}}
  if(best){us.add(a);us.add(best);const ra=a.r3.r,rb=best.r3.r;ra.pareja28=rb;ra.pareja28u=best;rb.pareja28=ra;rb.pareja28u=a}}}
const poseH28=poseH;
poseH=function(r,D,dt){
 poseH28(r,D,dt);
 if(!fD)return;
 if(r.ab28)for(const b of[17,18,19,20]){const o=fO+b*12;for(let i=0;i<12;i++)fD[o+i]=0;fD[o+3]=gP[0];fD[o+7]=gP[1]+1;fD[o+11]=gP[2]}
 if(r.cap28&&!D.mue&&!D.m){const e28=1.16,ax=gP[0],ay=gP[1],az=gP[2];for(let b=0;b<NHB;b++){const o=fO+b*12;for(let i=0;i<12;i++)if(i%4!=3)fD[o+i]*=e28;fD[o+3]=ax+(fD[o+3]-ax)*e28;fD[o+7]=ay+(fD[o+7]-ay)*e28;fD[o+11]=az+(fD[o+11]-az)*e28}}
};
addEventListener('load',()=>{
 const c328=crea3;
 crea3=function(u){const q=c328(u),r=q.r;if(r){r.side28=u.side?1:0;r.pl28=!!u.pl;r.id28=u.id||0;r.u28=u}
  if(u.k=='cabecilla'&&u.f=='balanza'){const o=Object.assign({},q.o,{cap28:1,capa:[.34,.055,.065]});q.o=o;q.mk=molde3('u_cap28',o);q.c=Object.assign({},q.c,{p:[.085,.09,.115],s:[.84,.65,.25],sec:[.84,.65,.25],sa:0});if(q.fi>=0)tinteFila(V3.tr.d,q.fi*TW0*4,q.c);if(r){r.cap28=true;r.capa28=o.capa}}
  return q};
});
/* 28: marca el golpe cercano para que la figura se proteja y dé un paso atrás */
addEventListener('load',()=>{
 if(typeof dmgTo!=='function'||dmgTo.fl28)return;
 const v=dmgTo,w=function(e,raw,from,q={}){const res=v(e,raw,from,q);try{if(raw>0&&e&&!e.dead&&from&&typeof B!=='undefined'&&B&&typeof B.t==='number'&&!q.fle){const a=from.by||from;if(a&&isFinite(a.x)&&isFinite(e.x)&&Math.hypot(a.x-e.x,a.y-e.y)<170)e.fl28=B.t}}catch(_){}return res};w.fl28=1;w.p29=dmgTo.p29;dmgTo=w;
});

/* ---------- caballo ---------- */
/* D: {s velocidad m/s, gi giro rad/s, mue, enc encabritado 0-1, com}  Deja en r.sM,r.sP el marco de la silla */
function poseQ(r,D,dt){const k=x=>1-Math.exp(-dt*x),s=D.s,t=V3.t+r.se*40,pas=s<2.3,gal=s>5,f=s<.15?0:pas?.62+.24*s:gal?1.28+.072*s:1.12+.09*s,st=pas?.63:gal?mix(.33,.22,cl((s-5)/6,0,1)):.46,of=pas?[0,.5,.27,.77]:gal?[0,.13,.5,.64]:[0,.5,.5,0];/* tI,tD,dI,dD */for(let i=0;i<4;i++){let d=of[i]-r.of[i];d-=Math.round(d);r.of[i]=frac(r.of[i]+d*k(3.2))}
 r.fa=frac(r.fa+f*dt);const w=sst(.08,.8,s),ph=r.fa*TAU,T0=f?s*st/f:0,mu=D.mue,g1=r.gl=(r.gl||0)+((gal?1:0)-(r.gl||0))*k(4),tr=r.tl=(r.tl||0)+((!pas&&!gal?1:0)-(r.tl||0))*k(4);
 r.inc=(r.inc||0)+(cl(D.gi*s*.035,-.26,.26)-(r.inc||0))*k(5);r.cg=(r.cg||0)+(cl(D.gi*.3,-.42,.42)-(r.cg||0))*k(5);r.vz+=(-r.gz*60-r.vz*9)*dt;r.gz+=r.vz*dt;
 const en=D.enc||0,cab=.075*Math.sin(ph+.9)*g1+.012*Math.sin(ph*2)*w*(1-g1)-en*.62+r.gz*.3,y=1.15+(.055*Math.sin(ph-.4)*g1+.03*Math.cos(ph*2)*tr+.012*Math.cos(ph*2)*w)+en*.22+(s<.15?Math.sin(t*1.3)*.004:0)-.02*g1,rol=-r.inc+.016*Math.sin(ph)*w*(1-g1);
 let Rt=rYXZ(0,cab,rol),Pt=[0,y,en*-.1];const fl=.07*Math.sin(ph-.6)*g1,Rg=mu9(Rt,rYXZ(-r.cg*.25,-fl*1.2,.02*Math.sin(ph)*w)),Rcr=mu9(Rt,rYXZ(r.cg*.25,fl*.7,0)),Pg=v3.a(Pt,ap9(Rt,v3.s(JQ.gru,JQ.tro))),Pk=v3.a(Pt,ap9(Rt,v3.s(JQ.cru,JQ.tro)));
 const baja=mu?.2:s<.15?.09*(1+Math.sin(t*.31))+(D.pas?.75*sst(.1,.8,Math.sin(t*.23)):0):0,n1=(.05*Math.sin(ph*(gal?1:2)+2.2)*w)+.24*g1+.06*tr+baja-en*-.25-r.gz*.4,n2=.06*Math.sin(ph*(gal?1:2)+1.6)*w+.14*g1+baja*.9,n3=-.3*g1-.1*tr-baja*.55+.05*Math.sin(t*.7)*(1-w)+en*.3;
 const R1=mu9(Rcr,rYXZ(r.cg*.4,n1,0)),P1=v3.a(Pk,ap9(Rcr,v3.s(JQ.cu1,JQ.cru))),R2=mu9(R1,rYXZ(r.cg*.4+.05*Math.sin(t*.43)*(1-w),n2,0)),P2=v3.a(P1,ap9(R1,v3.s(JQ.cu2,JQ.cu1))),R3=mu9(R2,rYXZ(r.cg*.3+.08*Math.sin(t*.51)*(1-w),n3,0)),P3=v3.a(P2,ap9(R2,v3.s(JQ.cab,JQ.cu2)));
 let G1=null;const S0=[gM,gP];if(mu){/* cae de lado */const e=ease(mu.t/.95),a=mu.l*1.5*e,h=mix(0,.31,e)-0,M=rYXZ(0,.06*Math.sin(e*PI),a),c=[0,1.15,0],q=ap9(M,c),P=[(0-q[0])*.62,mix(1.15,.33,Math.pow(e,1.4))-q[1]+Math.sin(cl((mu.t-.85)/.3,0,1)*PI)*.03,0];G1=[mu9(gM,M),v3.a(gP,ap9(gM,P))];gM=G1[0];gP=G1[1]}
 hu(QB.tro,Rt,Pt,I9,JQ.tro);hu(QB.gru,Rg,Pg,I9,JQ.gru);hu(QB.cru,Rcr,Pk,I9,JQ.cru);hu(QB.cu1,R1,P1,I9,JQ.cu1);hu(QB.cu2,R2,P2,I9,JQ.cu2);hu(QB.cab,R3,P3,I9,JQ.cab);
 /* cola */const c0=-.32*g1-.12*tr-.05,mo=Math.sin(t*1.9)*.16*(1-w)+Math.sin(ph)*.07*w;let Rk=mu9(Rg,rYXZ(mo-r.cg*.5,-c0,0)),Px=v3.a(Pg,ap9(Rg,v3.s(JQ.co1,JQ.gru)));hu(QB.co1,Rk,Px,I9,JQ.co1);let R4=mu9(Rk,rYXZ(mo*1.4,-c0*.8+.05*Math.sin(ph+1)*w,0)),P4=v3.a(Px,ap9(Rk,v3.s(JQ.co2,JQ.co1)));hu(QB.co2,R4,P4,I9,JQ.co2);let R5=mu9(R4,rYXZ(mo*1.8,.4*c0+.09*Math.sin(ph+.2)*w,0)),P5=v3.a(P4,ap9(R4,v3.s(JQ.co3,JQ.co2)));hu(QB.co3,R5,P5,I9,JQ.co3);
 /* patas */let ap=0;const pata=(tp,c,b,i,RA,PA,JA)=>{const Q=BQ[tp+c],del=tp=='f',p=frac(r.fa+r.of[i]),h=del?mix(.12,.3,g1)+tr*.07:mix(.09,.24,g1)+tr*.06;let q=p<st?[T0*(.5-p/st),0,0,1]:(()=>{const u=(p-st)/(1-st),e=u*u*(3-2*u);return[T0*(-.5+e),h*Math.pow(Math.sin(PI*Math.pow(u,.8)),1.1),Math.sin(PI*Math.pow(u,.7)),0]})();if(q[3]&&w>.4)ap|=1<<i;
  const sd=c=='I'?1:-1,A=v3.a(PA,ap9(RA,v3.s(Q.Q[0],JA))),z0=Q.Q[4][2]+(del?.02:-.02);let T1=[Q.Q[4][0]*mix(1,.72,g1)+sd*-0+(-r.inc*.5),0,z0+q[0]*w],lv=q[1]*w,fx=q[2]*w;if(s<.15&&!mu){const re=(i==(r.se>.5?0:1))?sst(.55,.8,Math.sin(t*.17+r.se*9)):0;T1[2]+=re*.09;lv+=re*.03;fx+=re*.35}if(en&&del){T1=[Q.Q[4][0],0,z0+.5];lv=en*(.95+.12*Math.sin(t*9+i));fx=.9*en;T1[2]=mix(z0,z0+.42,en)}if(mu){T1=[Q.Q[4][0]+sd*.0,.12+.1*(i%2),z0+(del?.24:-.18)+.12*(i%2?1:-1)];lv=.12;fx=.45}
  const pas0=q[3]?(p/st):0,inc=q[3]?mix(.12,-.3,pas0)*w:-fx*(del?1.25:.95),v0=v3.s(Q.Q[4],Q.Q[3]),c1=Math.cos(inc),s1=Math.sin(inc),vh=[v0[0],v0[1]*c1-v0[2]*s1,v0[1]*s1+v0[2]*c1];/* pastern */const men=[T1[0]-vh[0],T1[1]+lv-vh[1],T1[2]-vh[2]];
  const gA=(del?.42:.36)*cl((men[2]-Q.Q[3][2])/.6,-1,1)-(del?.35:-.22)*fx*.5,Ro=mu9(RA,rYXZ(0,-gA,0)),B=v3.a(A,ap9(Ro,v3.s(Q.Q[1],Q.Q[0]))),[E,C1,qq]=codo2(B,men,Q.l[1],Q.l[2],del?[0,.12,1]:[0,.1,-1]),fr=del?qq:v3.m(qq,-1),d=(a,b)=>v3.n(v3.s(b,a));hu(b,marco(d(A,B),ap9(Ro,DZ)),A,Q.M[0],Q.Q[0]);hu(b+1,marco(d(B,E),fr),B,Q.M[1],Q.Q[1]);hu(b+2,marco(d(E,C1),fr),E,Q.M[2],Q.Q[2]);hu(b+3,marco(v3.n(vh),[0,.35,1]),C1,Q.M[3],Q.Q[3])};
 pata('h','I',QB.hI,0,Rg,Pg,JQ.gru);pata('h','D',QB.hD,1,Rg,Pg,JQ.gru);pata('f','I',QB.fI,2,Rcr,Pk,JQ.cru);pata('f','D',QB.fD,3,Rcr,Pk,JQ.cru);if(V3.paso&&(ap&~r.ap))V3.paso(r,s,1);r.ap=ap;
 r.sM=Rt;r.sP=v3.a(Pt,ap9(Rt,[0,0,.02]));r.sy=y-1.15;r.sc=cab;if(G1){gM=S0[0];gP=S0[1]}}
/* tintes y datos de una fila */
function tinteFila(d,o,c){const p=(i,a,x)=>{const k=o+(88+i)*4;d[k]=a[0];d[k+1]=a[1];d[k+2]=a[2];d[k+3]=x};p(0,c.p,c.se||0);p(1,c.s,c.fi||0);p(2,c.pi||[1,1,1],c.ca||1);p(3,c.pe||[.05,.03,.02],c.po??.4);p(4,c.co||[.3,.2,.1],c.sa||0);p(5,c.cr||[.02,.015,.01],1)}
/* 28: arquero sin flechas, arco al pecho y alfanje en mano */
addEventListener('load',()=>{const v=posa3;posa3=function(u,dt){const q=u.r3||(u.r3=crea3(u));const t=u.k&&T[u.k];q.r.sv28=!u.pl&&!!(t&&t.pr=='flecha'&&t.k&&t.k.w=='arco'&&u.am<=0);return v(u,dt)}});
