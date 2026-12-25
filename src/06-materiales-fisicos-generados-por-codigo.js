/* Lanza y Sal 3D: materiales físicos generados por código (color, relieve, rugosidad y metal) */
/* ---------- ruido que encaja en mosaico ---------- */
function ruidoT(n,per,seed){const q=seeded(seed),p=Math.max(1,per|0),L=new Float32Array(p*p);for(let i=0;i<L.length;i++)L[i]=q();const o=new Float32Array(n*n),A=new Int32Array(n),B0=new Int32Array(n),FX=new Float32Array(n);
 for(let i=0;i<n;i++){const f=i/n*p,k=f|0,a=f-k;A[i]=k%p;B0[i]=(k+1)%p;FX[i]=a*a*(3-2*a)}
 for(let y=0,k=0;y<n;y++){const r0=A[y]*p,r1=B0[y]*p,b=FX[y];for(let x=0;x<n;x++,k++){const a=FX[x],i=A[x],j=B0[x],u=L[r0+i],v=L[r1+i];const s=u+(L[r0+j]-u)*a,t=v+(L[r1+j]-v)*a;o[k]=s+(t-s)*b}}return o}
function fbmT(n,per,oct,seed,g0=.5){const o=new Float32Array(n*n);let a=1,s=0;for(let k=0;k<oct&&(per<<k)<=n;k++){const r=ruidoT(n,per<<k,seed+k*17);for(let i=0;i<o.length;i++)o[i]+=r[i]*a;s+=a;a*=g0}for(let i=0;i<o.length;i++)o[i]/=s;return o}
/* ruido estirado: px períodos en x, py en y */
function vetaT(n,px,py,oct,seed){const o=new Float32Array(n*n);let a=1,s=0;for(let k=0;k<oct;k++){const X=Math.min(n,px<<k),Y=Math.min(n,py<<k),q=seeded(seed+k*31),L=new Float32Array(X*Y);for(let i=0;i<L.length;i++)L[i]=q();for(let y=0,i=0;y<n;y++){const fy=y/n*Y,j=fy|0,b=fy-j,t=b*b*(3-2*b),r0=(j%Y)*X,r1=((j+1)%Y)*X;for(let x=0;x<n;x++,i++){const fx=x/n*X,m=fx|0,c=fx-m,u=c*c*(3-2*c),e=m%X,f=(m+1)%X;o[i]+=a*((L[r0+e]*(1-u)+L[r0+f]*u)*(1-t)+(L[r1+e]*(1-u)+L[r1+f]*u)*t)}}s+=a;a*=.55}for(let i=0;i<o.length;i++)o[i]/=s;return o}
/* celdas (Worley) en mosaico: distancia al centro, al segundo y número de celda */
function celdaT(n,px,py,seed,jit=.9){const q=seeded(seed),P=new Float32Array(px*py*3);for(let i=0;i<px*py;i++){P[i*3]=.5+(q()-.5)*jit;P[i*3+1]=.5+(q()-.5)*jit;P[i*3+2]=q()}const f1=new Float32Array(n*n),f2=new Float32Array(n*n),id=new Float32Array(n*n);
 for(let y=0,k=0;y<n;y++){const v=y/n*py,j=v|0;for(let x=0;x<n;x++,k++){const u=x/n*px,i=u|0;let a=9,b=9,c=0;for(let m=-1;m<2;m++)for(let l=-1;l<2;l++){const I=(i+l+px)%px,J=(j+m+py)%py,e=(J*px+I)*3,dx=i+l+P[e]-u,dy=j+m+P[e+1]-v,d=dx*dx+dy*dy;if(d<a){b=a;a=d;c=P[e+2]}else if(d<b)b=d}f1[k]=Math.sqrt(a);f2[k]=Math.sqrt(b);id[k]=c}}return{f1,f2,id}}
const sst=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};

/* ---------- una capa: altura + función de color ----------
 col(k,x,y,o) rellena o=[r,g,b,rugosidad 0-1,metal 0-1,alfa 0-255] */
function capaT(n,H0,f,col){const al=new Uint8Array(n*n*4),nr=new Uint8Array(n*n*4),o=[0,0,0,0,0,255],F0=f*n/256;for(let y=0,k=0;y<n;y++){const u=((y+n-1)%n)*n,d=((y+1)%n)*n;for(let x=0;x<n;x++,k++){const l=y*n+(x+n-1)%n,r=y*n+(x+1)%n;let a=0,b=0;if(H0){a=(H0[l]-H0[r])*F0;b=(H0[u+x]-H0[d+x])*F0;const m=1/Math.sqrt(a*a+b*b+1);a*=m;b*=m}o[5]=255;col(k,x,y,o);const i=k*4;al[i]=cl(o[0],0,255);al[i+1]=cl(o[1],0,255);al[i+2]=cl(o[2],0,255);al[i+3]=o[5];nr[i]=127.5+a*127.5;nr[i+1]=127.5+b*127.5;nr[i+2]=cl(o[3],.02,1)*255;nr[i+3]=cl(o[4],0,1)*255}}return{al,nr}}
/* capa pintada con lienzo 2D */
function capaLienzo(n,pinta,rug,met,relieve=0){const c=mkc(n,n),x=c.getContext('2d',{willReadFrequently:true});pinta(x,n);const d=x.getImageData(0,0,n,n).data,H0=new Float32Array(n*n);
 /* fila 0 de la textura = borde inferior */
 const at=(X,Y)=>((n-1-Y)*n+X)*4;for(let y=0;y<n;y++)for(let X=0;X<n;X++){const i=at(X,y);H0[y*n+X]=(d[i]+d[i+1]+d[i+2])/765}
 const fr=typeof rug=='function'?rug:()=>rug,fm=typeof met=='function'?met:()=>met;return capaT(n,relieve?H0:null,relieve,(k,X,Y,o)=>{const i=at(X,Y);o[0]=d[i];o[1]=d[i+1];o[2]=d[i+2];o[5]=d[i+3];o[3]=fr(d,i,X,Y);o[4]=fm(d,i,X,Y)})}

/* ---------- materiales de figuras ---------- */
const CU={piel:0,cara:1,/* 1 afeitado, 2 barba oscura, 3 barba cana, 4 mujer */tela:5,acol:6,cuero:7,malla:8,lam:9,acero:10,madera:11,pelo:12,crin:13,escudo:14};
const FAI=['garza','ocre','espino','libre','jugador','salteador','balanza','jarl','kanato'];
function capasFigura(n){const L=[],fino=ruidoT(n,n>>1,5),grano=ruidoT(n,n,6),suc=fbmT(n,3,5,71),mid=fbmT(n,8,4,72);
 // 0 piel
 {const p=celdaT(n,56,56,3,1),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++)H0[i]=sst(0,.5,p.f1[i])*.5+mid[i]*.6;L.push(capaT(n,H0,1.6,(k,x,y,o)=>{const v=232+(mid[k]-.5)*42+(grano[k]-.5)*14;o[0]=v+6;o[1]=v-2;o[2]=v-6;o[3]=.52+(mid[k]-.5)*.24;o[4]=0}))}
 for(let i=0;i<4;i++)L.push(cara3(n,i));
 // 5 tela
 {const m=48,H0=new Float32Array(n*n),hil=vetaT(n,m*2,6,1,12),hi2=vetaT(n,6,m*2,1,13);for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){const u=x/n*m,v=y/n*m,a=Math.abs(Math.sin(u*PI)),b=Math.abs(Math.sin(v*PI)),e=((u|0)+(v|0))&1;H0[k]=(e?a*.6+b*.3:b*.6+a*.3)+(hil[k]+hi2[k]-1)*.35+mid[k]*.28}
  L.push(capaT(n,H0,1.7,(k,x,y,o)=>{const v=212+(H0[k]-.6)*30+(suc[k]-.5)*30+(hil[k]-.5)*18;o[0]=v+3;o[1]=v;o[2]=v-5;o[3]=.9+(grano[k]-.5)*.1;o[4]=0}))}
 // 6 acolchado
 {const m=6,H0=new Float32Array(n*n),tr=vetaT(n,40,40,2,14);for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){const u=(x/n*m)%1,s=Math.sin(u*PI),pun=Math.abs(Math.sin(y/n*m*4*PI)),fr=1-sst(0,.16,Math.min(u,1-u));H0[k]=Math.pow(s,.5)*3.2-fr*pun*.5+mid[k]*1.1+tr[k]*.35}
  L.push(capaT(n,H0,1.25,(k,x,y,o)=>{const u=(x/n*m)%1,c=sst(0,.12,Math.min(u,1-u)),v=(150+c*66)+(suc[k]-.5)*64+(tr[k]-.5)*30;o[0]=v+3;o[1]=v;o[2]=v-6;o[3]=.93;o[4]=0}))}
 // 7 cuero
 {const p=celdaT(n,34,34,21,1),q=celdaT(n,90,90,22,1),ar=fbmT(n,5,4,23),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++){const w=1-Math.abs(ar[i]*2-1)*3;H0[i]=sst(0,.22,p.f2[i]-p.f1[i])*.8+sst(0,.3,q.f2[i]-q.f1[i])*.35-Math.max(0,w)*.7}
  L.push(capaT(n,H0,1.3,(k,x,y,o)=>{const v=176+(H0[k]-.6)*46+(suc[k]-.5)*96,g0=sst(.58,.8,suc[k])*28;o[0]=v+8+g0;o[1]=v+g0*.9;o[2]=v-6+g0*.7;o[3]=.62+(mid[k]-.5)*.34;o[4]=0}))}
 // 8 cota de malla: cada anilla pasa por sus vecinas
 {const m=18,H0=new Float32Array(n*n),MA=new Float32Array(n*n);for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){const u=x/n*m,v=y/n*m*1.24;let h=0;const J=Math.round(v);for(let j=J-1;j<=J+1;j++){const s=((j%2)+2)%2,I=Math.round(u-s*.5);for(let i=I-1;i<=I+1;i++){const dx=u-(i+s*.5),dy=(v-j),d=Math.sqrt(dx*dx+dy*dy*.92),e=.155*.155-(d-.52)*(d-.52);if(e>0){const z=Math.sqrt(e)*4.2+(s?dx:-dx)*.55+.42;if(z>h)h=z}}}H0[k]=h;MA[k]=h>0?1:0}
  L.push(capaT(n,H0,1.9,(k,x,y,o)=>{const a=MA[k],ox=sst(.6,.82,suc[k])*a,v=a?118+H0[k]*74+(grano[k]-.5)*20:22;o[0]=mix(v,v*1.02,ox)+ox*8;o[1]=mix(v,v*.8,ox);o[2]=mix(v+3,v*.62,ox);o[3]=a?.36+ox*.34+(mid[k]-.5)*.2:.95;o[4]=a*(.95-ox*.3)}))}
 // 9 láminas atadas con cordón
 {const cx0=8,cy0=6,H0=new Float32Array(n*n),TI=new Float32Array(n*n),q=seeded(33),va=Array.from({length:64},()=>q());for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){const V=y/n*cy0,j=V|0,v=V-j,U=x/n*cx0+(j&1)*.5,i=Math.floor(U),u=U-i,ed=Math.min(u,1-u),bo=Math.min(1-v,1),red=v>.0?sst(0,.09,ed)*sst(0,.1,v+(.08-Math.abs(u-.5)*Math.abs(u-.5)*.32)):0,cor=(Math.abs(u-.3)<.055||Math.abs(u-.7)<.055)&&v>.52&&v<.86;H0[k]=red*2.2+(1-v)*1.5+Math.sin(u*PI)*.7+(cor?1.1:0);TI[k]=cor?2:red>.35?1+va[((i%cx0)+cx0+j*cx0)%64]*.5:0}
  L.push(capaT(n,H0,1.5,(k,x,y,o)=>{const t=TI[k];if(t==2){o[0]=92;o[1]=44;o[2]=34;o[3]=.85;o[4]=0;return}if(!t){o[0]=26;o[1]=22;o[2]=22;o[3]=.9;o[4]=.1;return}const ox=sst(.62,.84,suc[k]),v=138+(t-1)*54+(fino[k]-.5)*22;o[0]=v+ox*14;o[1]=v-ox*22;o[2]=v+4-ox*52;o[3]=.34+ox*.36+(mid[k]-.5)*.26;o[4]=1-ox*.45}))}
 // 10 acero
 {const ab=fbmT(n,7,2,41),ra=vetaT(n,5,n>>1,2,42),rb=vetaT(n,n>>1,7,2,43),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++)H0[i]=ab[i]*2.4+(ra[i]-.5)*.16+(rb[i]-.5)*.08+mid[i]*.5;
  L.push(capaT(n,H0,.7,(k,x,y,o)=>{const ox=sst(.66,.86,suc[k])*.8,v=196+(ra[k]-.5)*34+(mid[k]-.5)*30;o[0]=v-ox*46;o[1]=v-ox*80;o[2]=v+5-ox*110;o[3]=.31+(ra[k]-.5)*.2+ox*.42+(mid[k]-.5)*.26;o[4]=1-ox*.6}))}
 // 11 madera
 {const v0=vetaT(n,22,2,4,51),v1=vetaT(n,70,4,2,52),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++)H0[i]=Math.abs(Math.sin(v0[i]*19))*.7+v1[i]*.8;L.push(capaT(n,H0,1.1,(k,x,y,o)=>{const v=150+H0[k]*62+(suc[k]-.5)*50;o[0]=v+10;o[1]=v-4;o[2]=v-20;o[3]=.72+(v1[k]-.5)*.24;o[4]=0}))}
 // 12 pelo corto de caballo
 {const a=vetaT(n,n>>2,14,3,61),b=vetaT(n,n>>1,30,2,62),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++)H0[i]=a[i]*.9+b[i]*.6;L.push(capaT(n,H0,.38,(k,x,y,o)=>{const v=216+(a[k]-.5)*24+(suc[k]-.5)*38+(b[k]-.5)*14;o[0]=v+3;o[1]=v;o[2]=v-4;o[3]=.5+(a[k]-.5)*.26;o[4]=0}))}
 // 13 crin: mechones con transparencia hacia la punta (v=1)
 {const a=vetaT(n,40,2,3,63),b=vetaT(n,90,3,2,64),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++)H0[i]=a[i]+b[i]*.5;L.push(capaT(n,H0,1.8,(k,x,y,o)=>{const t=y/n,v=150+(a[k]-.5)*150+(b[k]-.5)*70,e=(a[k]*.6+b[k]*.4)-.22-t*t*.42;o[0]=v+4;o[1]=v;o[2]=v-4;o[3]=.5;o[4]=0;o[5]=cl(.5+e*5,0,1)*255}))}
 for(const f of FAI)L.push(escudoT(n,f));return L}

/* cara desplegada: u da la vuelta a la cabeza (frente en .5), v va de la nuca baja a la coronilla */
function cara3(n,t){return capaLienzo(n,(c,N)=>{const s=N/512,q=seeded(90+t),X=u=>u*N,Y=v=>(1-v)*N;c.fillStyle='#f2ebe6';c.fillRect(0,0,N,N);
  const man=(u,v,a,b,col,al)=>{const g0=c.createRadialGradient(0,0,0,0,0,1);g0.addColorStop(0,col.replace('A',al));g0.addColorStop(1,col.replace('A',0));c.save();c.translate(X(u),Y(v));c.scale(a*N,b*N);c.fillStyle=g0;c.fillRect(-1,-1,2,2);c.restore()};
  for(let i=0;i<260;i++)man(q(),q(),.01+q()*.03,.01+q()*.03,q()<.5?'rgba(196,120,96,A)':'rgba(255,250,244,A)',.12);
  for(const k of[-1,1]){man(.5+k*.095,.45,.05,.045,'rgba(206,92,74,A)',.36);man(.5+k*.062,.535,.042,.03,'rgba(120,62,56,A)',.6);man(.5+k*.13,.36,.04,.09,'rgba(120,70,60,A)',.24)}
  man(.5,.47,.018,.03,'rgba(206,92,74,A)',.4);man(.5,.395,.05,.012,'rgba(110,50,46,A)',.42);
  /* labios */c.fillStyle=t==3?'#c46a62':'#c98a7c';c.beginPath();c.moveTo(X(.458),Y(.376));c.quadraticCurveTo(X(.482),Y(.392),X(.5),Y(.385));c.quadraticCurveTo(X(.518),Y(.392),X(.542),Y(.376));c.quadraticCurveTo(X(.5),Y(t==3?.342:.35),X(.458),Y(.376));c.fill();c.strokeStyle='rgba(70,24,24,.85)';c.lineWidth=2.4*s;c.beginPath();c.moveTo(X(.456),Y(.375));c.quadraticCurveTo(X(.5),Y(.366),X(.544),Y(.375));c.stroke();
  /* párpados y pestañas */for(const k of[-1,1]){c.strokeStyle='rgba(40,20,18,.9)';c.lineWidth=(t==3?4.4:3)*s;c.beginPath();c.moveTo(X(.5+k*.036),Y(.527));c.quadraticCurveTo(X(.5+k*.062),Y(.55),X(.5+k*.092),Y(.526));c.stroke();c.strokeStyle='rgba(90,46,40,.55)';c.lineWidth=2*s;c.beginPath();c.moveTo(X(.5+k*.036),Y(.524));c.quadraticCurveTo(X(.5+k*.062),Y(.508),X(.5+k*.092),Y(.525));c.stroke();c.beginPath();c.moveTo(X(.5+k*.034),Y(.542));c.quadraticCurveTo(X(.5+k*.062),Y(.57),X(.5+k*.096),Y(.54));c.stroke()}
  /* cejas pelo a pelo */const cj=['#35231a','#241812','#8d857c','#3a251a'][t];for(const k of[-1,1])for(let i=0;i<90;i++){const e=q(),u=.5+k*(.028+e*.078),v=.578+Math.sin(e*2.4)*.018+(q()-.5)*(t==3?.008:.018);c.strokeStyle=cj;c.globalAlpha=.75;c.lineWidth=1.6*s;c.beginPath();c.moveTo(X(u),Y(v));c.lineTo(X(u+k*.013),Y(v+.006*(1-e)));c.stroke()}c.globalAlpha=1;
  /* arrugas */c.strokeStyle='rgba(110,60,50,.28)';c.lineWidth=2*s;for(const v of[.62,.64])if(t!=3){c.beginPath();c.moveTo(X(.43),Y(v));c.quadraticCurveTo(X(.5),Y(v+.008),X(.57),Y(v));c.stroke()}for(const k of[-1,1]){c.beginPath();c.moveTo(X(.5+k*.034),Y(.44));c.quadraticCurveTo(X(.5+k*.056),Y(.41),X(.5+k*.056),Y(.37));c.stroke()}
  /* barba */if(t<3){const col=['rgba(60,44,38,A)','#241711','#9a9188'][t];const nB=t==0?5200:15000;for(let i=0;i<nB;i++){const e=(q()-.5)*2,u=.5+e*.2,lim=.40+Math.pow(Math.abs(e),2.2)*.13,v=.2+q()*(lim-.2);const bo=((u-.5)/.052)**2+((v-.371)/.021)**2;if(bo<1+q()*.35)continue;if(v>.412&&Math.abs(u-.5)<.05)continue;if(q()<sst(.80,1,Math.abs(e))*.92||q()<sst(lim-.03,lim,v)*.8)continue;c.strokeStyle=t==0?col.replace('A',.3):col;c.globalAlpha=t==0?1:.5+q()*.4;c.lineWidth=(t?1.5:1.1)*s;c.beginPath();c.moveTo(X(u),Y(v));c.lineTo(X(u+(q()-.5)*.006),Y(v-(t?.018+q()*.014:.004)));c.stroke()}
   for(const k of[-1,1])for(let i=0;i<(t?1300:240);i++){const e=q(),u=.5+k*(.004+e*.052),v=.414-e*e*.03+(q()-.5)*.018;c.strokeStyle=t?col:col.replace('A',.34);c.globalAlpha=t?.7:1;c.lineWidth=1.5*s;c.beginPath();c.moveTo(X(u),Y(v));c.lineTo(X(u+k*.008),Y(v-.012));c.stroke()}c.globalAlpha=1}
  /* pelo por detrás y arriba */const ph=['#2a1d16','#1c120e','#8b847b','#2b1b14'][t];for(let i=0;i<9000;i++){const u=q(),d=Math.abs(u-.5),lim=d<.17?.725+d*.1:d<.23?.60:.34;const v=lim+q()*(1.02-lim);c.strokeStyle=ph;c.globalAlpha=.55+q()*.4;c.lineWidth=1.8*s;c.beginPath();c.moveTo(X(u),Y(v));c.lineTo(X(u+(q()-.5)*.02),Y(v-.022));c.stroke()}c.globalAlpha=1},(d,i)=>d[i]<120?.72:.5,0,.55)}

function escudoT(n,f){const C=F[f],q=seeded(f.length*77+3);return capaLienzo(n,(c,N)=>{const s=N/512;c.fillStyle=C.c;c.fillRect(0,0,N,N);for(let i=0;i<9;i++){const x=i*N/9;c.fillStyle=`rgba(${i%2?'0,0,0':'255,255,255'},${.03+q()*.07})`;c.fillRect(x,0,N/9,N);c.fillStyle='rgba(12,6,4,.75)';c.fillRect(x-1.4*s,0,2.8*s,N);c.fillStyle='rgba(255,240,220,.16)';c.fillRect(x+1.6*s,0,1.6*s,N)}
  for(let i=0;i<900;i++){const x=q()*N,y=q()*N;c.strokeStyle=`rgba(${q()<.5?'20,10,6':'255,236,210'},${q()*.13})`;c.lineWidth=s*(.6+q());c.beginPath();c.moveTo(x,y);c.lineTo(x+(q()-.5)*4*s,y+q()*60*s);c.stroke()}
  c.save();c.translate(N/2,N/2);c.fillStyle=C.d;c.globalAlpha=.55;c.beginPath();c.arc(0,0,N*.31,0,TAU);c.fill();c.globalAlpha=1;c.lineWidth=5*s;c.strokeStyle=C.l;c.stroke();emblema(c,f,N/512*20);c.restore();
  /* desgaste, tajos y barro */for(let i=0;i<46;i++){const x=q()*N,y=q()*N,a=q()*TAU,l=(8+q()*46)*s;c.strokeStyle='rgba(214,180,140,.75)';c.lineWidth=(1+q()*2.4)*s;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke();c.strokeStyle='rgba(16,8,6,.6)';c.lineWidth=1.3*s;c.beginPath();c.moveTo(x+2*s,y+2*s);c.lineTo(x+2*s+Math.cos(a)*l,y+2*s+Math.sin(a)*l);c.stroke()}
  const g0=c.createLinearGradient(0,N*.55,0,N);g0.addColorStop(0,'rgba(120,88,62,0)');g0.addColorStop(1,'rgba(120,88,62,.5)');c.fillStyle=g0;c.fillRect(0,0,N,N)},.62,0,1.1)}

/* ---------- materiales del mundo ---------- */
const MU={arena:0,sal:1,tierra:2,roca:3,pasto:4,losa:5,adobe:6,sillar:7,tabla:8,lona:9,corteza:10,estrato:11,teja:12};
function capasMundo(n){const L=[],grano=ruidoT(n,n,206),fino=ruidoT(n,n>>1,205),suc=fbmT(n,2,6,271),mid=fbmT(n,8,5,272);
 // arena rizada
 {const w=fbmT(n,3,4,301),H0=new Float32Array(n*n);for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){const f=(y/n*13+(w[k]-.5)*4.2)%1,g0=f<0?f+1:f,r=g0<.72?g0/.72:1-(g0-.72)/.28;H0[k]=r*r*(3-2*r)*1.05*(.25+suc[k]*1.1)+(grano[k]-.5)*.55+(fino[k]-.5)*.3}
  L.push(capaT(n,H0,1.25,(k,x,y,o)=>{const v=(H0[k]-.8)*22+(suc[k]-.5)*30+(grano[k]-.5)*30,b=grano[k]>.93?-42:0;o[0]=212+v+b;o[1]=174+v*.95+b;o[2]=134+v*.85+b*.8;o[3]=.95;o[4]=0}))}
 // costra de sal: polígonos con reborde
 {const c=celdaT(n,6,6,311,.95),w=fbmT(n,10,4,312),d=celdaT(n,38,38,313,1),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++){const e=c.f2[i]-c.f1[i]+(w[i]-.5)*.09;H0[i]=(1-sst(0,.1,e))*2.6+sst(.0,.02,e)*0+(1-c.f1[i])*.5+mid[i]*1.1+(1-sst(0,.25,d.f2[i]-d.f1[i]))*.25+(grano[i]-.5)*.35}
  L.push(capaT(n,H0,1.35,(k,x,y,o)=>{const e=c.f2[k]-c.f1[k]+(w[k]-.5)*.09,r=1-sst(.0,.13,e),t=sst(.45,.75,suc[k]),v=(mid[k]-.5)*46+(grano[k]-.5)*20;o[0]=mix(224,247,r*.75)+v-t*14;o[1]=mix(207,240,r*.75)+v-t*26;o[2]=mix(196,232,r*.75)+v-t*30;o[3]=.82-r*.24+(fino[k]-.5)*.12;o[4]=0}))}
 // tierra seca con guijarros
 {const c=celdaT(n,26,26,321,1),e=celdaT(n,9,9,322,1),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++){const a=c.id[i]>.7?Math.max(0,.36-c.f1[i])*7:0,b=e.id[i]>.72?Math.max(0,.24-e.f1[i])*12:0;H0[i]=mid[i]*2.2+suc[i]*1.4+Math.max(a,b)+(grano[i]-.5)*.6}
  L.push(capaT(n,H0,1.3,(k,x,y,o)=>{const p=(c.id[k]>.7&&c.f1[k]<.33)||(e.id[k]>.72&&e.f1[k]<.23),v=(mid[k]-.5)*74+(grano[k]-.5)*34;if(p){const z=(c.id[k]*7%1)*40-10;o[0]=176+z+v*.4;o[1]=146+z+v*.4;o[2]=122+z+v*.4;o[3]=.78}else{o[0]=172+v;o[1]=141+v*.95;o[2]=112+v*.86;o[3]=.95}o[4]=0}))}
 // roca arenisca
 {const a=fbmT(n,4,6,331,.56),b=fbmT(n,7,5,332),es=vetaT(n,3,22,3,333),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++){const r=1-Math.abs(b[i]*2-1);H0[i]=a[i]*4.2+es[i]*1.5-Math.pow(r,9)*1.7}L.push(capaT(n,H0,1.7,(k,x,y,o)=>{const r=Math.pow(1-Math.abs(b[k]*2-1),9),v=(a[k]-.5)*88+(es[k]-.5)*46+(grano[k]-.5)*20-r*50;o[0]=184+v;o[1]=140+v*.9;o[2]=114+v*.82;o[3]=.88;o[4]=0}))}
 // pasto seco pisado
 L.push(capaLienzo(n,(c,N)=>{const q=seeded(341),s=N/512;c.fillStyle='#8f7450';c.fillRect(0,0,N,N);const C0=['#a3966a','#b8a878','#7f7a4c','#928551','#c4b283','#6b6440'];for(let i=0;i<7600;i++){const x=q()*N,y=q()*N,a=q()*TAU,l=(8+q()*26)*s;c.strokeStyle=C0[q()*6|0];c.globalAlpha=.55+q()*.45;c.lineWidth=(.8+q()*1.3)*s;for(const[i0,j0]of[[0,0],[N,0],[0,N],[-N,0],[0,-N]]){const X=x+i0,Y=y+j0;if(X<-40||Y<-40||X>N+40||Y>N+40)continue;c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+Math.cos(a)*l*.5+3*s,Y+Math.sin(a)*l*.5,X+Math.cos(a)*l,Y+Math.sin(a)*l);c.stroke()}}},.95,0,1.6));
 // losas gastadas
 {const c=celdaT(n,7,7,351,.8),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++)H0[i]=sst(.02,.2,c.f2[i]-c.f1[i])*2.8+mid[i]*1.4+(grano[i]-.5)*.4;L.push(capaT(n,H0,1.4,(k,x,y,o)=>{const j=sst(.02,.13,c.f2[k]-c.f1[k]),t=(c.id[k]-.5)*38,v=(mid[k]-.5)*54+(grano[k]-.5)*18;o[0]=mix(116,176+t,j)+v;o[1]=mix(90,150+t,j)+v;o[2]=mix(68,128+t,j)+v*.9;o[3]=mix(.96,.74,j);o[4]=0}))}
 // adobe enlucido
 {const b=fbmT(n,5,5,361),pj=vetaT(n,60,60,1,362),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++){const r=1-Math.abs(b[i]*2-1);H0[i]=mid[i]*2-Math.pow(r,26)*1.1+(pj[i]-.5)*.7}L.push(capaT(n,H0,1.05,(k,x,y,o)=>{const r=Math.pow(1-Math.abs(b[k]*2-1),26),v=(suc[k]-.5)*40+(mid[k]-.5)*30+(pj[k]-.5)*20-r*26;o[0]=219+v;o[1]=184+v*.95;o[2]=149+v*.88;o[3]=.93;o[4]=0}))}
 // sillares
 {const fi=8,co=4,H0=new Float32Array(n*n),BL=new Float32Array(n*n),q=seeded(371),va=Array.from({length:64},()=>q());for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){const V=y/n*fi,j=V|0,v=V-j,U=x/n*co+(j&1)*.5+(va[j]-.5)*.2,i=Math.floor(U),u=U-i,d=Math.min(Math.min(u,1-u)*2,Math.min(v,1-v));const e=sst(.015,.11,d+(mid[k]-.5)*.05);H0[k]=e*2.6+mid[k]*1.8+(grano[k]-.5)*.4;BL[k]=e*(1+va[(((i%co)+co)%co)+j*co])}
  L.push(capaT(n,H0,1.35,(k,x,y,o)=>{const b=BL[k],e=Math.min(1,b),t=(b-e)*46-20,v=(mid[k]-.5)*50+(suc[k]-.5)*36+(grano[k]-.5)*16;o[0]=mix(132,206+t,e)+v;o[1]=mix(104,176+t,e)+v*.95;o[2]=mix(80,144+t*.9,e)+v*.88;o[3]=.9;o[4]=0}))}
 // tablas
 {const m=5,ve=vetaT(n,36,2,4,381),H0=new Float32Array(n*n),q=seeded(382),va=Array.from({length:m},()=>q());for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){const U=x/n*m,i=U|0,u=U-i,d=Math.min(u,1-u);H0[k]=sst(0,.05,d)*2.4+Math.abs(Math.sin(ve[k]*17+i*2))*.8}L.push(capaT(n,H0,1.3,(k,x,y,o)=>{const U=x/n*m,i=U|0,u=U-i,d=sst(0,.045,Math.min(u,1-u)),v=(ve[k]-.5)*70+(va[i]-.5)*40+(suc[k]-.5)*34;o[0]=mix(30,134+v,d);o[1]=mix(20,98+v*.9,d);o[2]=mix(14,68+v*.75,d);o[3]=.82;o[4]=0}))}
 // lona
 {const m=70,H0=new Float32Array(n*n);for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++)H0[k]=Math.abs(Math.sin(x/n*m*PI))*.4+Math.abs(Math.sin(y/n*m*PI))*.4+mid[k]*2.2;L.push(capaT(n,H0,.9,(k,x,y,o)=>{const v=(suc[k]-.5)*64+(mid[k]-.5)*30+(H0[k]-1.4)*10;o[0]=222+v;o[1]=204+v;o[2]=176+v*.9;o[3]=.92;o[4]=0}))}
 // corteza de palmera
 {const H0=new Float32Array(n*n),fi=8,co=6;for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){const V=y/n*fi+(mid[k]-.5)*.5,j=Math.floor(V),v=V-j,U=x/n*co+(((j%2)+2)%2)*.5,u=U-Math.floor(U);H0[k]=(1-v)*2.2*(1-Math.pow(Math.abs(u-.5)*2,3)*.6)+(fino[k]-.5)*.8}L.push(capaT(n,H0,1.7,(k,x,y,o)=>{const v=(H0[k]-1)*42+(mid[k]-.5)*44;o[0]=132+v;o[1]=100+v*.92;o[2]=74+v*.82;o[3]=.94;o[4]=0}))}
 // estratos de mesa
 {const e=vetaT(n,2,14,4,391),f=vetaT(n,3,40,2,392),gr=vetaT(n,24,2,3,393),H0=new Float32Array(n*n);for(let i=0;i<H0.length;i++)H0[i]=Math.round(e[i]*9)/9*4+f[i]*1.5+gr[i]*2.2+mid[i]*1.6;L.push(capaT(n,H0,1.6,(k,x,y,o)=>{const b=e[k],v=(gr[k]-.5)*34+(f[k]-.5)*24+(mid[k]-.5)*34,t=sst(.36,.66,b);o[0]=mix(172,203,t)+v;o[1]=mix(121,151,t)+v*.9;o[2]=mix(95,119,t)+v*.82;o[3]=.9;o[4]=0}))}
 // teja vidriada (se tiñe con el color de la bandera)
 {const H0=new Float32Array(n*n),TO=new Float32Array(n*n),q=seeded(399),va=Array.from({length:97},()=>q());for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){const V=y/n*14,j=V|0,v=V-j,U=x/n*14+(j&1)*.5,i=Math.floor(U),u=U-i;H0[k]=(1-v)*1.4+Math.sin(u*PI)*.9*sst(0,.12,Math.min(u,1-u));TO[k]=va[(i*31+j*17+97)%97]}L.push(capaT(n,H0,1.3,(k,x,y,o)=>{const v=190+(TO[k]-.5)*70+(H0[k]-1)*20+(suc[k]-.5)*36;o[0]=v;o[1]=v;o[2]=v;o[3]=.3+(1-TO[k])*.25;o[4]=0}))}
 return L}

/* junta capas en dos texturas de array: color y (relieve, rugosidad, metal) */
function empaqueta(n,L){const d=L.length,m=n*n*4,A=new Uint8Array(m*d),N0=new Uint8Array(m*d);L.forEach((l,i)=>{A.set(l.al,i*m);N0.set(l.nr,i*m)});const mk=(D,srgb)=>{const t=new THREE.DataArrayTexture(D,n,n,d);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=touch?2:8;t.needsUpdate=true;return t};return{a:mk(A,1),n:mk(N0,0)}}

/* ---------- hojas con transparencia ---------- */
function hojaTex(w,h,pinta){const c=mkc(w,h),x=c.getContext('2d');pinta(x,w,h);
 /* sangra el color bajo el borde para que los mipmaps no salgan oscuros */
 const im=x.getImageData(0,0,w,h),d=im.data;let r=0,g0=0,b=0,k=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){r+=d[i];g0+=d[i+1];b+=d[i+2];k++}if(k)for(let i=0;i<d.length;i+=4){const a=d[i+3]/255;d[i]=mix(r/k,d[i],a>.02?1:0);d[i+1]=mix(g0/k,d[i+1],a>.02?1:0);d[i+2]=mix(b/k,d[i+2],a>.02?1:0)}
 const t=new THREE.DataTexture(new Uint8Array(d.buffer.slice(0)),w,h);t.colorSpace=THREE.SRGBColorSpace;t.flipY=true;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=touch?1:4;t.needsUpdate=true;return t}
const HOJ={
 hierba:()=>hojaTex(256,256,(c,w,h)=>{const q=seeded(501),C0=['#a89660','#8f8350','#b9a672','#7a7044','#9a8a58','#675f3a'];c.lineCap='round';for(let i=0;i<58;i++){const u=(q()-.5),x=w*(.5+u*.24),l=h*(.16+Math.pow(q(),1.7)*.82)*(1-Math.abs(u)*.55),b=(u*1.35+(q()-.5)*.9)*w*.42*(.5+l/h);c.strokeStyle=C0[q()*6|0];c.lineWidth=1.1+q()*1.5;c.beginPath();c.moveTo(x,h+2);c.quadraticCurveTo(x+b*.15,h-l*.6,x+b,h-l);c.stroke();if(q()<.22){c.fillStyle='#d8c690';c.beginPath();c.ellipse(x+b,h-l+5,2.6,9,b*.004,0,TAU);c.fill()}}}),
 mata:()=>hojaTex(256,256,(c,w,h)=>{const q=seeded(511),rama=(x,y,a,l,g0)=>{if(g0<1||l<8)return;const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;c.strokeStyle=g0>3?'#5c4632':'#7a6547';c.lineWidth=g0;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();const m=g0>2.4?3:2;for(let i=0;i<m;i++)rama(X,Y,a+(q()-.5)*1.5,l*(.62+q()*.22),g0*.66);if(g0<2.6)for(let i=0;i<9;i++){c.fillStyle=['#7f8656','#959a68','#6a7046','#a9a878'][q()*4|0];c.beginPath();c.ellipse(X+(q()-.5)*20,Y+(q()-.5)*20,2+q()*2,4+q()*3,q()*3,0,TAU);c.fill()}};c.lineCap='round';for(let i=0;i<6;i++)rama(w/2+(q()-.5)*24,h,-PI/2+(q()-.5)*1.7,h*.27,5)}),
 fronda:()=>hojaTex(128,512,(c,w,h)=>{const q=seeded(521);c.strokeStyle='#8c8a4c';c.lineWidth=7;c.beginPath();c.moveTo(w/2,h);c.lineTo(w/2,8);c.stroke();for(let i=0;i<74;i++){const t=i/74,y=h*(1-t)-6,l=w*.5*Math.pow(Math.sin(Math.min(1,t*1.12+.12)*PI),.55);for(const s of[-1,1]){const a=.35+q()*.2;c.fillStyle=['#5e7a3a','#4b682f','#728c46','#3f5a2a','#86934d'][q()*5|0];c.beginPath();c.moveTo(w/2,y+5);c.quadraticCurveTo(w/2+s*l*.5,y-l*a*.5-4,w/2+s*l*.98,y-l*a*1.1);c.quadraticCurveTo(w/2+s*l*.5,y-l*a*.4+5,w/2,y-3);c.fill()}}}),
 junco:()=>hojaTex(128,256,(c,w,h)=>{const q=seeded(531);c.lineCap='round';for(let i=0;i<15;i++){const x=w*(.5+(q()-.5)*.6),l=h*(.3+q()*.66),b=(q()-.5)*w*.5;c.strokeStyle=['#6d7450','#837f55','#5d6446','#96905f'][q()*4|0];c.lineWidth=1.5+q()*1.7;c.beginPath();c.moveTo(x,h+2);c.quadraticCurveTo(x+b*.1,h-l*.6,x+b,h-l);c.stroke();if(i%6==0){c.strokeStyle='#6e4529';c.lineWidth=7;c.beginPath();c.moveTo(x+b*.92,h-l*.96);c.lineTo(x+b*.8,h-l*.82);c.stroke()}}}),
 humo:()=>{const n=128,D=new Uint8Array(n*n*4),r=fbmT(n,4,5,541);for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){const d=hyp(x-n/2+.5,y-n/2+.5)/(n/2),a=Math.max(0,1-d)*(.35+r[k]*1.1)-.16;D[k*4]=D[k*4+1]=D[k*4+2]=205+r[k]*50;D[k*4+3]=cl(a*1.5,0,1)*255}const t=new THREE.DataTexture(D,n,n);t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t}};
