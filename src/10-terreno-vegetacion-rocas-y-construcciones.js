/* Lanza y Sal 3D: terreno, vegetación, rocas y construcciones */
const ME=38; /* unidades de la simulación por metro */
const BIO={
 duna:{amp:4.2,cap:[MU.arena,MU.arena,MU.pasto,MU.estrato],tin:[1.02,.96,.9],ti2:[.94,.84,.74],hier:.14,mata:.5,pal:3,roc:26,cresta:1,sue:[.5,.36,.24],pol:[.55,.4,.27]},
 oasis:{amp:2.6,cap:[MU.tierra,MU.arena,MU.pasto,MU.roca],tin:[1.02,.95,.86],ti2:[.86,.8,.7],hier:1,mata:1,pal:34,roc:22,agua:.3,sue:[.4,.3,.2],pol:[.42,.3,.2]},
 salar:{amp:.75,cap:[MU.sal,MU.sal,MU.tierra,MU.roca],tin:[1.03,.97,.94],ti2:[.98,.86,.82],hier:.1,mata:.25,pal:0,roc:16,agua:.22,sue:[.6,.5,.45],pol:[.66,.55,.49]},
 roca:{amp:3.6,cap:[MU.tierra,MU.roca,MU.pasto,MU.estrato],tin:[1.05,.86,.76],ti2:[.94,.76,.66],hier:.3,mata:.7,pal:4,roc:78,sue:[.42,.26,.18],pol:[.44,.27,.18]},
 arena:{amp:.12,cap:[MU.tierra,MU.arena,MU.tierra,MU.roca],tin:[1.2,1.12,1],ti2:[1.06,.97,.85],hier:0,mata:0,pal:0,roc:0,sue:[.46,.34,.23],pol:[.5,.37,.25]},
 patio:{amp:.3,cap:[MU.losa,MU.tierra,MU.tierra,MU.sillar],tin:[1,.95,.88],ti2:[.88,.8,.7],hier:.05,mata:.1,pal:6,roc:4,sue:[.42,.32,.23],pol:[.44,.33,.23]}};

/* ---------- plantas y piedras ---------- */
let GEOM={};function geomPlanta(k){if(GEOM[k])return GEOM[k];const G0=new Geo(1),w=[[0,1]];
 const cruz=(n,an,al,inc=0)=>{for(let i=0;i<n;i++){const a=i*PI/n+.3,c=Math.cos(a),s=Math.sin(a);G0.sup(1,2,(u,v)=>{const x=(u-.5)*an,q=inc*v*v;return[c*x-s*q,v*al,s*x+c*q]},{w,uv:(u,v)=>[u,v]})}};
 if(k=='hierba')cruz(3,1.5,1,.16);if(k=='mata')cruz(4,1.25,1,.08);if(k=='junco')cruz(3,.62,1,.06);
 if(k=='fronda'){const q=seeded(77);for(let i=0;i<17;i++){const a=i*2.4+q()*.4,el=mix(1.15,-.25,i/17),l=2.1+q()*.5,c=Math.cos(a),s=Math.sin(a);for(const sd of[-1,1])G0.sup(1,7,(u,v)=>{const r=l*v,h=Math.sin(el)*r-.42*v*v*l*(.55+.45*Math.cos(el)),d=Math.cos(el*.8)*r*(1-.12*v),x=sd*u*.44*(.45+.55*Math.sin(Math.min(1,v*1.25+.12)*PI)),y=6.05+h-u*.16;return[c*d-s*x,y,s*d+c*x]},{w,uv:(u,v)=>[.5+sd*u*.5,v]})}}
 return GEOM[k]=G0.fin()}
function geomTronco(){if(GEOM.tronco)return GEOM.tronco;const G0=new Geo(1),w=[[0,1]],cu=t=>.55*Math.sin(t*1.5);G0.loft(Array.from({length:15},(_,i)=>{const t=i/14;return{p:[cu(t),t*6.05-.15,.12*Math.sin(t*3)],a:mix(.24,.125,Math.pow(t,.6))+(i==0?.09:0)+(i%2?.012:0),w}}),{nr:28,ns:9,la:MU.corteza,ru:2,den:.9});G0.loft([[5.75,.13],[5.95,.21],[6.15,.17],[6.3,.03]].map(q=>({p:[cu(1),q[0],0],a:q[1],w})),{nr:6,ns:9,la:MU.corteza,ru:2,c:[.8,.62,.4]});const q=seeded(5);for(let i=0;i<9;i++){const a=i*.7,p=[cu(1)+Math.cos(a)*.24,5.72-q()*.25,Math.sin(a)*.24];G0.loft([-1,0,1].map(k=>({p:[p[0],p[1]+k*.12,p[2]],a:(1-Math.abs(k))*.1+.01,w})),{nr:4,ns:6,la:MU.corteza,c:[.62,.3,.13]})}
 /* la copa se dibuja centrada en el tronco */return GEOM.tronco=G0.fin()}
function geomRoca(v){const k='roca'+v;if(GEOM[k])return GEOM[k];const g0=new THREE.IcosahedronGeometry(1,V3.q.post?4:3),p=g0.attributes.position,o=v*13.7;const m=new Map(),P=[],I=[];for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const key=x.toFixed(4)+','+y.toFixed(4)+','+z.toFixed(4);if(!m.has(key)){const n=vn(x*1.3+o+9,y*1.3+z*.9+o)*.7+vn(x*3+z*2+o,y*3+o+5)*.24+vn(x*8+o,z*8+y*6)*.09;let r=.55+n*.85;const cx0=Math.round((Math.atan2(z,x)+o)*1.6)/1.6;r*=1-.09*Math.cos((Math.atan2(z,x)+o-cx0)*6);const f=v%3==1?[1.25,.62,.95]:v%3==2?[.85,1.15,.8]:[1,.82,1.1];m.set(key,P.length/3);P.push(x*r*f[0],Math.max(-.35,y*r*f[1]),z*r*f[2])}I.push(m.get(key))}
 const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return GEOM[k]=g}
/* reparte copias: L=[x,y,z,escala,giro,(escala y)] */
function copias(g,m,L,o={}){const im=new THREE.InstancedMesh(g,Array.isArray(m)?m[0]:m,Math.max(1,L.length)),q=new THREE.Object3D;q.rotation.order='YXZ';L.forEach((l,i)=>{q.position.set(l[0],l[1],l[2]);q.scale.set(l[3],l[5]??l[3],l[3]);q.rotation.set(l[6]||0,l[4]||0,l[7]||0);q.updateMatrix();im.setMatrixAt(i,q.matrix);if(l[8])im.setColorAt(i,new THREE.Color(...l[8]))});im.count=L.length;if(Array.isArray(m))im.customDepthMaterial=m[1];im.castShadow=o.som!==false;im.receiveShadow=true;im.computeBoundingSphere();return im}

/* ---------- piezas de construcción (Geo con materiales del mundo) ---------- */
const pw0=[[0,1]];
function lugarT(x,y,z,ro=0,e=1){const c=Math.cos(ro)*e,s=Math.sin(ro)*e;return p=>[x+c*p[0]+s*p[2],y+p[1]*e,z-s*p[0]+c*p[2]]}
const LZ=[]; /* luces de ventanas y antorchas del decorado en curso */
const OBR={
 caja(G0,T0,x,y,z,sx,sy,sz,la,c=[1,1,1],den=.4,ti=0){G0.caja(x,y+sy/2,z,sx,sy,sz,{tr:T0,la,c,den,ti,w:pw0})},
 /* hueco con jamba y luz por la noche */
 ventana(G0,T0,x,y,z,ax,an=.5,al=.8,luz=1){const d=.06,q=ax=='x'?[d,al,an]:[an,al,d];OBR.caja(G0,T0,x,y,z,q[0],al,q[2],luz?50:MU.tabla,[.12,.08,.06]);const m=ax=='x'?[.1,.12,an+.3]:[an+.3,.12,.1];OBR.caja(G0,T0,x,y+al,z,m[0],.13,m[2],MU.tabla,[.8,.75,.7],.7);OBR.caja(G0,T0,x,y-.1,z,m[0]*1.3,.1,m[2],MU.sillar,[1,1,1],.6)},
 puerta(G0,T0,x,y,z,ax,an=1.1,al=2.05){const d=.09;OBR.caja(G0,T0,x,y,z,ax=='x'?d:an,al,ax=='x'?an:d,MU.tabla,[.62,.52,.44],.9);OBR.caja(G0,T0,x,y+al,z,ax=='x'?.16:an+.4,.2,ax=='x'?an+.4:.16,MU.tabla,[.8,.72,.66],.7)},
 vigas(G0,T0,sx,y,z,n){for(let i=0;i<n;i++){const x=-sx/2+.4+i*(sx-.8)/Math.max(1,n-1);G0.loft([{p:[x,y,z-.1],a:.07,w:pw0},{p:[x,y,z+.42],a:.065,w:pw0}],{nr:1,lin:1,ns:6,tr:T0,la:MU.corteza,c:[.8,.72,.66],tapa:[1,1],fre:[0,1,0]})}},
 casa(G0,x,y,z,ro,q,o={}){const T0=lugarT(x,y,z,ro),sx=o.sx||4.5+q()*3.5,sz=o.sz||4+q()*2.5,h=o.h||3+q()*1.2,t=.86+q()*.24,c=o.c||[t,t*(.93+q()*.05),t*(.82+q()*.1)],pis=o.pisos??(q()<.45?1:0);const cu=(cx0,cz,w,d,y0,al)=>{OBR.caja(G0,T0,cx0,y0,cz,w,al,d,MU.adobe,c,.33);/* pretil */for(const[a,b,e,f]of[[0,d/2-.12,w+.08,.26],[0,-d/2+.12,w+.08,.26],[w/2-.12,0,.26,d-.4],[-w/2+.12,0,.26,d-.4]])OBR.caja(G0,T0,cx0+a,y0+al,cz+b,e,.42,f,MU.adobe,c.map(k=>k*1.04),.33)};cu(0,0,sx,sz,-1.2,h+1.2);OBR.vigas(G0,T0,sx,h-.35,sz/2,Math.round(sx/.9));OBR.puerta(G0,T0,-sx*.2+q()*.5,0,sz/2+.03,'z');const nv=1+(q()*2|0);for(let i=0;i<nv;i++)OBR.ventana(G0,T0,sx*(.12+i*.22),1.25,sz/2+.02,'z',.55,.75,q()<.7);for(const s of[-1,1])if(q()<.7)OBR.ventana(G0,T0,s*(sx/2+.02),1.3,(q()-.5)*sz*.4,'x',.5,.7,q()<.6);
  if(pis){const w2=sx*(.45+q()*.25),d2=sz*(.6+q()*.25),ox=(sx-w2)/2*(q()<.5?-1:1),oz=-(sz-d2)/2,h2=2.4+q()*.6;cu(ox,oz,w2,d2,h,h2);OBR.ventana(G0,T0,ox,h+.8,oz+d2/2+.02,'z',.55,.8,q()<.8);if(q()<.35&&o.C)OBR.cupula(G0,T0,ox,h+h2+.1,oz,Math.min(w2,d2)*.36,o.C)}else if(q()<.3&&o.C)OBR.cupula(G0,T0,0,h,0,Math.min(sx,sz)*.32,o.C);
  if(q()<(o.tol??.55)){/* toldo */const w=1.9+q()*1.4,X=-sx*.2,co=o.C&&q()<.6?o.C:[[.72,.5,.34],[.62,.3,.2],[.78,.7,.54]][q()*3|0];G0.sup(6,3,(u,v)=>T0([X+(u-.5)*w,2.5-v*.62-Math.sin(u*PI)*.1*(.4+v),sz/2+.05+v*1.7]),{la:MU.lona,c:co,ru:w*.5,rv:.8,w:pw0,ti:1.25});for(const s of[-1,1])G0.loft([{p:[X+s*w*.47,-.4,sz/2+1.72],a:.045,w:pw0},{p:[X+s*w*.47,1.93,sz/2+1.72],a:.04,w:pw0}],{nr:1,lin:1,ns:6,la:MU.corteza,c:[.7,.6,.5],tr:T0});const i0=G0.P.length;}
  if(q()<.6)for(let i=0;i<2+(q()*3|0);i++)OBR.tinaja(G0,T0,sx/2*(q()<.5?-1:1)*(.55+q()*.3),0,sz/2+.45+q()*.4,.5+q()*.4,q);LZ.push([...T0([sx*.12,1.6,sz/2+.5]),.7])},
 tinaja(G0,T0,x,y,z,e,q){const c=[.86,.5,.32].map(k=>k*(.8+q()*.35));G0.loft([[0,.17],[.12,.3],[.4,.4],[.7,.3],[.86,.16],[.95,.17],[1,.2]].map(k=>({p:[x,y+k[0]*e,z],a:k[1]*e,w:pw0})),{nr:12,ns:12,la:MU.adobe,c,tr:T0,ru:1})},
 cupula(G0,T0,x,y,z,r,C){G0.loft([[0,1.04],[.12,1.04],[.13,.98],[.35,1.0],[.62,.9],[.9,.7],[1.15,.42],[1.32,.17],[1.42,.03]].map((k,i)=>({p:[x,y+k[0]*r,z],a:k[1]*r,w:pw0})),{nr:22,ns:20,la:MU.teja,c:C,tr:T0,ru:3});G0.loft([[1.36,.06],[1.5,.035],[1.56,.085],[1.66,.05],[1.95,.008]].map(k=>({p:[x,y+k[0]*r,z],a:k[1]*r+.012,w:pw0})),{nr:8,ns:8,la:MU.teja,c:[1,.72,.28],tr:T0,ru:1})},
 almenas(G0,T0,x0,x1,y,z,gr,la,c,den){const L=x1-x0,n=Math.max(1,Math.round(L/1.35)),p=L/n;for(let i=0;i<n;i++)OBR.caja(G0,T0,x0+p*(i+.5),y,z,p*.62,.95,gr,la,c,den)},
 torre(G0,x,y,z,ro,o){const T0=lugarT(x,y,z,ro),{an=4.2,al=8,c=[1,1,1],la=MU.sillar}=o;OBR.caja(G0,T0,0,-2,0,an+.7,2.6,an+.7,la,c.map(k=>k*.94),.4);OBR.caja(G0,T0,0,0,0,an,al,an,la,c,.4);OBR.caja(G0,T0,0,al-.05,0,an+.7,.55,an+.7,la,c.map(k=>k*1.04),.4);for(const s of[-1,1]){OBR.almenas(G0,T0,-an/2-.35,an/2+.35,al+.5,s*(an/2+.12),.42,la,c,.4);const T1=lugarT(...T0([s*(an/2+.12),0,0]),ro+PI/2);OBR.almenas(G0,T1,-an/2-.05,an/2+.05,al+.5,0,.42,la,c,.4);for(const h of[al*.38,al*.7]){OBR.ventana(G0,T0,s*(an/2+.02),h,0,'x',.3,1.1,1);OBR.ventana(G0,T0,0,h,s*(an/2+.02),'z',.3,1.1,1)}}if(o.C)OBR.cupula(G0,T0,0,al+.4,0,an*.36,o.C);if(o.ban)OBR.asta(G0,T0,0,al+.5,0,4.2,o.ban)},
 asta(G0,T0,x,y,z,h){G0.loft([{p:[x,y,z],a:.06,w:pw0},{p:[x,y+h,z],a:.04,w:pw0}],{nr:1,lin:1,ns:6,la:MU.tabla,c:[.8,.7,.6],tr:T0});G0.loft([[0,.03],[.06,.08],[.14,.06],[.24,.006]].map(k=>({p:[x,y+h+k[0],z],a:k[1],w:pw0})),{nr:5,ns:7,la:MU.teja,c:[1,.74,.3],tr:T0})},
 antorcha(G0,T0,x,y,z,dz=.0){G0.loft([{p:[x,y,z],a:.035,w:pw0},{p:[x,y+.7,z+dz],a:.05,w:pw0}],{nr:1,lin:1,ns:6,la:MU.tabla,c:[.6,.5,.4],tr:T0});const p=T0([x,y+.85,z+dz]);LZ.push([...p,2])},
 tienda(G0,x,y,z,ro,e,c){const T0=lugarT(x,y,z,ro,e);G0.sup(20,8,(u,v)=>{const a=u*TAU+.18,r=mix(2.3,.05,Math.pow(v,.72)),f=1+.06*Math.cos(a*8)*(1-v),h=1.0*Math.min(1,v*3.2)*.62+Math.pow(v,1.25)*1.75;return[Math.cos(a)*r*f*1.15,h,Math.sin(a)*r*f]},{cu:1,la:MU.lona,c,ru:6,rv:1.6,w:pw0,ti:1.05,hueco:(u,v)=>v<.4&&u>.205&&u<.255});const i0=G0;OBR._tr(G0,T0,21*9);OBR.asta(G0,T0,0,2.2,0,.7)},
 _tr(G0,T0,n){const a=G0.P.length/3-n;for(let i=a;i<G0.P.length/3;i++){const p=T0([G0.P[i*3],G0.P[i*3+1],G0.P[i*3+2]]),o=T0([0,0,0]),m=T0([G0.N[i*3],G0.N[i*3+1],G0.N[i*3+2]]),n0=v3.n(v3.s(m,o));G0.P[i*3]=p[0];G0.P[i*3+1]=p[1];G0.P[i*3+2]=p[2];G0.N[i*3]=n0[0];G0.N[i*3+1]=n0[1];G0.N[i*3+2]=n0[2]}},
 rueda(G0,T0,x,y,z,r){const n=10;for(let i=0;i<n;i++){const a=i*TAU/n,b=(i+1)*TAU/n;G0.loft([{p:[x+Math.cos(a)*r,y+Math.sin(a)*r,z],a:.045,b:.06,w:pw0},{p:[x+Math.cos(b)*r,y+Math.sin(b)*r,z],a:.045,b:.06,w:pw0}],{nr:1,lin:1,ns:5,la:MU.tabla,c:[.7,.6,.5],tr:T0,lado:[0,0,1]});if(i%2==0)G0.loft([{p:[x,y,z],a:.035,w:pw0},{p:[x+Math.cos(a)*r,y+Math.sin(a)*r,z],a:.03,w:pw0}],{nr:1,lin:1,ns:5,la:MU.tabla,c:[.8,.7,.6],tr:T0,lado:[0,0,1]})}G0.loft([{p:[x,y,z-.12],a:.09,w:pw0},{p:[x,y,z+.12],a:.09,w:pw0}],{nr:1,lin:1,ns:8,la:MU.tabla,tr:T0,tapa:[1,1],fre:[0,1,0]})},
 carro(G0,x,y,z,ro,q){const T0=lugarT(x,y,z,ro);OBR.caja(G0,T0,0,.72,0,2.9,.1,1.35,MU.tabla,[.9,.85,.8],.7);for(const s of[-1,1]){OBR.caja(G0,T0,0,.82,s*.66,2.9,.5,.06,MU.tabla,[.85,.78,.7],.7);OBR.rueda(G0,T0,-.85,.62,s*.86,.6);OBR.rueda(G0,T0,.9,.62,s*.86,.6)}G0.loft([{p:[1.4,.74,0],a:.05,w:pw0},{p:[3.2,.2,0],a:.045,w:pw0}],{nr:1,lin:1,ns:6,la:MU.tabla,tr:T0});for(let i=0;i<6;i++)G0.loft([[0,.2],[.12,.34],[.4,.36],[.62,.22],[.7,.06]].map(k=>({p:[-1+(i%3)*.85,.82+k[0],(i>2?.3:-.3)],a:k[1],b:k[1]*.85,w:pw0})),{nr:8,ns:9,la:MU.lona,c:[.66,.52,.36].map(k=>k*(.85+q()*.3)),tr:T0,ru:1,tapa:[0,1]})},
 valla(G0,a,b,al){const L=v3.l(v3.s(b,a)),n=Math.max(1,Math.round(L/2.2));for(let i=0;i<=n;i++){const p=v3.i(a,b,i/n);G0.loft([{p:[p[0],p[1]-.5,p[2]],a:.085,w:pw0},{p:[p[0],p[1]+al+.16,p[2]],a:.07,w:pw0}],{nr:1,lin:1,ns:7,la:MU.corteza,c:[.86,.76,.64],tapa:[0,1]})}for(const h of[.42,.8,1.16]){if(h>al)break;G0.loft([{p:[a[0],a[1]+h,a[2]],a:.055,w:pw0},{p:[b[0],b[1]+h,b[2]],a:.05,w:pw0}],{nr:1,lin:1,ns:6,la:MU.corteza,c:[.92,.82,.7],den:.8})}},
 brasero(G0,x,y,z){const T0=lugarT(x,y,z);for(let i=0;i<7;i++){const a=i*.9,c=Math.cos(a),s=Math.sin(a);G0.loft([{p:[c*.62,.03,s*.62],a:.06,w:pw0},{p:[-c*.1,.36,-s*.1],a:.045,w:pw0}],{nr:1,lin:1,ns:6,la:MU.corteza,c:[.3,.24,.2],tr:T0,tapa:[1,1]})}for(let i=0;i<9;i++){const a=i*TAU/9;OBR.caja(G0,lugarT(x+Math.cos(a)*.82,y,z+Math.sin(a)*.82,a),0,-.06,0,.3,.24,.22,MU.roca,[.8,.76,.72],1)}LZ.push([x,y+.45,z,3])}};
function mallaObra(G0,som=true){if(!G0.P.length)return null;const g=G0.fin();g.deleteAttribute('aSi');g.deleteAttribute('aSw');const m=new THREE.Mesh(g,V3.mW);m.castShadow=som;m.receiveShadow=true;return m}
/* paños con emblema que ondean */
let TXB={};function texBandera(f){if(TXB[f])return TXB[f];const c=mkc(256,192),x=c.getContext('2d'),C=F[f];x.fillStyle=lg(x,0,0,256,0,C.c,C.l,C.c);x.fillRect(0,0,256,192);x.fillStyle=C.d;x.fillRect(0,0,256,16);x.fillRect(0,176,256,16);x.save();x.translate(120,96);emblema(x,f,7.4);x.restore();x.globalAlpha=.2;for(let i=0;i<500;i++){x.fillStyle=i%2?'#000':'#fff';x.fillRect(rnd()*256,rnd()*192,1,2+rnd()*6)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return TXB[f]=t}
const MBA={};function matBandera(f){if(MBA[f])return MBA[f];const m=new THREE.MeshStandardMaterial({map:texBandera(f),side:THREE.DoubleSide,roughness:.9});const p=s=>{s.uniforms.uT=V3.u.uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>',`#include <begin_vertex>\n{vec3 o=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;float k=uv.x,f=uT*5.2+o.x+o.z*1.7;transformed.z+=(sin(k*6.-f)*.16+sin(k*11.-f*1.6+uv.y*2.)*.06)*k*length(vec2(1.));transformed.y-=k*k*.16;}`)};m.onBeforeCompile=p;m.customProgramCacheKey=()=>'ban';m.envMapIntensity=V3.amb||1;V3.mats.push(m);return MBA[f]=m}
function bandera3(x,y,z,f,e=1,ro=0){const g=GEOM.ban||(GEOM.ban=(()=>{const p=new THREE.PlaneGeometry(1.5,1,14,6);p.translate(.75,0,0);const a=p.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i)/1.5;if(u>.7)a.setX(i,a.getX(i)-Math.max(0,(.5-Math.abs(a.getY(i))*1)*(u-.7)*1.1))}return p})()),m=new THREE.Mesh(g,matBandera(f));m.position.set(x,y,z);m.scale.setScalar(e);m.rotation.y=ro;m.castShadow=true;return m}

/* ---------- terreno de una batalla ---------- */
const WH=125; /* altura del adarve en unidades */
function creaTerreno(b){const B1=BIO[b.kind]||BIO.duna,sx=rnd()*180+20,sy=rnd()*180+20,w=b.w,h=b.h,W0=b.wall,ar=b.ar,amp=B1.amp*ME,niv=B1.agua&&!W0&&!ar?(B1.agua-.5)*2*amp:-1e9;
 const base=(x,y)=>{let n=vn(x/1150+sx,y/980+sy)*.62+vn(x/430+sy,y/400+sx)*.27+vn(x/150+sx*2,y/150)*.11;if(B1.cresta){const r=vn(x/900+sx+(y/2600),y/520+sy);n=n*.4+(1-Math.abs(r*2-1))*.6}return(n-.5)*2*amp};
 const alt=(x,y)=>{let a=base(x,y);if(ar){const d=Math.max(Math.abs(x-w/2)/(w/2),Math.abs(y-h/2)/(h/2));return a*sst(1.6,3,d)*3}if(W0){const dx=x-W0.x,ad=Math.abs(dx),k=sst(420,1300,ad)*(dx*(W0.def?1:-1)>0?.35:1);a*=k;for(const q of W0.gaps){const c=(q[0]+q[1])/2,hw=(q[1]-q[0])/2,dy=Math.max(0,Math.abs(y-c)-hw+6);if(dy>150)continue;const lat=1-sst(0,q[1]-q[0]<130?78:60,dy);if(q[1]-q[0]<130){const L=(dx<0)==(W0.def==1)?270:215,r=1-sst(26,26+L,ad)*1;const lin0=cl(1-(ad-26)/L,0,1);a=Math.max(a,mix(a,WH*lin0,lat))}else if(W0.br=='trabuquete')a+=lat*(1-sst(30,170,ad))*(16+22*vn(x/26,y/26))}}return a};
 const lejos=(X,Z)=>{/* metros desde el centro: colinas y mesetas del horizonte */const d=Math.hypot(X,Z),k=sst(150,420,d);if(k<=0)return 0;const n=vn(X/210+sx,Z/210+sy)*.7+vn(X/80+sy,Z/80)*.3,m=sst(.55,.6,n)*(34+46*vn(X/330+3,Z/330+sx))+sst(.62,.66,n)*24,c=(vn(X/95+sx,Z/95+sy)-.45)*18;return k*(m*sst(230,520,d)+c)};
 return{B1,alt,niv,agua:(x,y)=>alt(x,y)<niv-7,ay:(X,Z)=>alt(X*ME+w/2,Z*ME+h/2)/ME+lejos(X,Z),sx,sy}}
let G2m;function mallaTerreno(b,T0){const B1=T0.B1,w=b.w/ME,h=b.h/ME,mg=b.ar?46:72,X0=-w/2-mg,Z0q=-h/2-mg,LX=w+mg*2,LZ0=h+mg*2,pa=V3.q.post?(b.wall?.78:1.05):1.7,nx=Math.round(LX/pa),nz=Math.round(LZ0/pa),g=new THREE.PlaneGeometry(LX,LZ0,nx,nz).rotateX(-PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i),bo=Math.abs(X)>LX/2-.01||Math.abs(Z)>LZ0/2-.01;p.setY(i,T0.ay(X,Z)-(bo?3:0))}g.computeVertexNormals();
 /* reparto de materiales */const n=256,D=new Uint8Array(n*n*4);for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++,k+=4){const X=X0+(i+.5)/n*LX,Z=Z0q+(j+.5)/n*LZ0,x=X*ME+b.w/2,y=Z*ME+b.h/2,a=vn(X/11+T0.sx,Z/11+T0.sy)*.6+vn(X/4+T0.sy,Z/4)*.4,c=vn(X/17+40,Z/17+T0.sx)*.65+vn(X/5,Z/5+70)*.35,al=T0.alt(x,y),hu=T0.niv>-1e8?1-sst(T0.niv+4,T0.niv+58,al):0;let r=sst(.46,.62,a),v=sst(.56,.7,c)*(B1.hier>.5?.95:B1.hier*2.4);v=Math.max(v,hu*(b.kind=='oasis'?.9:.2));let ro=b.kind=='roca'?sst(.6,.7,vn(X/8+9,Z/8+2)):b.kind=='duna'?0:sst(.72,.8,vn(X/7+9,Z/7+2))*.7;if(b.wall){const d=Math.abs(x-b.wall.x),de=(x-b.wall.x)*(b.wall.def?1:-1)>0;if(de&&d<900){r=1;v*=.2}if(d<190&&b.wall.br=='trabuquete'&&b.wall.gaps.some(q=>y>q[0]-50&&y<q[1]+50))ro=Math.max(ro,.8)}if(b.ar){v=0;ro=0;r=b.losa?b.losa(X,Z):sst(.58,.74,a)*.45}D[k]=r*255;D[k+1]=cl(v,0,1)*255;D[k+2]=cl(ro,0,1)*255;D[k+3]=(vn(X/26+T0.sy,Z/26+T0.sx)*.7+a*.3)*255}
 const t=new THREE.DataTexture(D,n,n);t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;const m=matSuelo({rep:t,capas:B1.cap,rect:[X0,Z0q,1/LX,1/LZ0],nivel:T0.niv/ME,tinte:B1.tin,tinte2:B1.ti2,esc:b.losa?.56:b.kind=='duna'?.42:.4}),A=new THREE.Mesh(g,m);A.receiveShadow=true;A.castShadow=B1.amp>1;
 /* anillo lejano */const R=1500,N0=V3.q.post?150:92,cx0=LX/2-6,cz=LZ0/2-6,g2=new THREE.PlaneGeometry(2,2,N0,N0).rotateX(-PI/2),q=g2.attributes.position;const curva=v=>Math.sign(v)*(Math.abs(v)*.16+Math.pow(Math.abs(v),2.6)*.84)*R;for(let i=0;i<q.count;i++){const X=curva(q.getX(i)),Z=curva(q.getZ(i));q.setXYZ(i,X,T0.ay(X,Z)-(Math.abs(X)<cx0+9&&Math.abs(Z)<cz+9?2.4:.25),Z)}const I=[],ix=g2.index.array;for(let i=0;i<ix.length;i+=3){let de=1;for(let k=0;k<3;k++){const v=ix[i+k];if(Math.abs(q.getX(v))>cx0||Math.abs(q.getZ(v))>cz)de=0}if(!de)I.push(ix[i],ix[i+1],ix[i+2])}g2.setIndex(I);g2.computeVertexNormals();const m2=matSuelo({rep:t,capas:[B1.cap[0],B1.cap[0],B1.cap[0],MU.estrato],rect:[X0*9,Z0q*9,1/LX/9,1/LZ0/9],tinte:B1.tin,tinte2:B1.ti2,esc:.11});V3.mats.push(m2);G2m=m2;const L=new THREE.Mesh(g2,m2);L.receiveShadow=false;L.frustumCulled=false;const G0=new THREE.Group;G0.add(A,L);G0.userData.m=m;
 if(T0.niv>-1e8){const f=new Float32Array(n*n*4);/* profundidad para la orilla */for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++,k+=4){const X=X0+(i+.5)/n*LX,Z=Z0q+(j+.5)/n*LZ0;f[k]=(T0.alt(X*ME+b.w/2,Z*ME+b.h/2)-T0.niv)/ME;f[k+3]=1}const tf=new THREE.DataTexture(f,n,n,THREE.RGBAFormat,THREE.FloatType);tf.magFilter=tf.minFilter=THREE.NearestFilter;if(V3.r.extensions.has('OES_texture_float_linear'))tf.magFilter=tf.minFilter=THREE.LinearFilter;tf.needsUpdate=true;const ag=matAgua({fondo:tf,rect:[X0,Z0q,1/LX,1/LZ0],esc:1,col:b.kind=='salar'?[.12,.16,.15]:[.012,.06,.062]}),pl=new THREE.Mesh(new THREE.PlaneGeometry(LX,LZ0).rotateX(-PI/2),ag);pl.position.y=T0.niv/ME;pl.receiveShadow=true;pl.renderOrder=2;G0.add(pl);V3.mats.push(ag)}
 V3.mats.push(m);return G0}
/* vegetación y rocas sueltas */
function siembra(b,T0,G0){const B1=T0.B1,w=b.w/ME,h=b.h/ME,Q=V3.q.hierba,al=(X,Z)=>T0.ay(X,Z),agu=(X,Z)=>T0.agua(X*ME+b.w/2,Z*ME+b.h/2)||al(X,Z)<T0.niv/ME+.03,mu=(X,m=3)=>b.wall&&Math.abs(X-(b.wall.x-b.w/2)/ME)<m,den=(X,Z)=>X>(b.wall?.def?(b.wall.x-b.w/2)/ME:1e9),R1=(a)=>(rnd()-.5)*a,L={h:[],m:[],j:[],p:[],r:[[],[],[]]},alc=b.ar?0:1;
 const cen=(n)=>{const c=[];for(let i=0;i<n;i++)c.push([R1(w+90),R1(h+90)]);return c},gr=cen(Math.round(Q/26*B1.hier));for(const[x,z]of gr)for(let i=0;i<26;i++){const a=rnd()*TAU,r=Math.pow(rnd(),.7)*4.2,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;if(agu(X,Z)||mu(X)||den(X,Z))continue;const e=.26+rnd()*.34,t=.62+rnd()*.42;L.h.push([X,al(X,Z)-.03,Z,e,rnd()*6,e*(.8+rnd()*.7),0,0,[t,t*(.94+rnd()*.1),t*.88]])}
 for(let i=0;i<Q/18*B1.mata;i++){const X=R1(w+130),Z=R1(h+130);if(agu(X,Z)||mu(X,5)||den(X,Z))continue;const e=.45+rnd()*.75,t=.8+rnd()*.4;L.m.push([X,al(X,Z)-.05,Z,e,rnd()*6,e*(.8+rnd()*.4),0,0,[t,t,t*.92]])}
 if(T0.niv>-1e8)for(let i=0;i<Q/3&&L.j.length<Q/(b.kind=='salar'?26:13);i++){const X=R1(w+60),Z=R1(h+60),a=al(X,Z)-T0.niv/ME;if(a>-.32&&a<.12){const e=.9+rnd()*.7;L.j.push([X,al(X,Z)-.05,Z,e,rnd()*6,e*(.8+rnd()*.5)])}}
 const np=Math.round(B1.pal*(V3.q.post?1:.5));for(let i=0;i<np*8&&L.p.length<np;i++){const X=R1(w+120),Z=R1(h+110),a=al(X,Z)-T0.niv/ME;if(agu(X,Z)||mu(X,8)||den(X,Z)&&rnd()<.6||T0.niv>-1e8&&a>1.7&&rnd()<.75)continue;L.p.push([X,al(X,Z)-.1,Z,.72+rnd()*.5,rnd()*6,(.72+rnd()*.5)*(1+rnd()*.15),R1(.12),R1(.12)])}
 for(let i=0;i<B1.roc*(V3.q.post?1:.55);i++){const X=R1(w+150),Z=R1(h+150);if(mu(X,6)||den(X,Z))continue;const f=Math.abs(X)<w/2&&Math.abs(Z)<h/2,e=(f?.2+Math.pow(rnd(),3)*.9:.4+Math.pow(rnd(),2)*3.2),t=.82+rnd()*.3;L.r[i%3].push([X,al(X,Z)-e*.18,Z,e,rnd()*6,e*(.7+rnd()*.5),R1(.4),R1(.4),[t,t*.98,t*.95]]);if(rnd()<.6)for(let k=0;k<4;k++){const X2=X+R1(e*5),Z2=Z+R1(e*5),e2=e*(.1+rnd()*.25);L.r[(i+k)%3].push([X2,al(X2,Z2)-e2*.2,Z2,e2,rnd()*6,e2*.8,R1(1),R1(1),[t,t,t]])}}
 if(L.h.length)G0.add(copias(geomPlanta('hierba'),V3.mH.hierba,L.h,{som:false}));if(L.m.length)G0.add(copias(geomPlanta('mata'),V3.mH.mata,L.m));if(L.j.length)G0.add(copias(geomPlanta('junco'),V3.mH.junco,L.j,{som:V3.q.post==1}));if(L.p.length)palmas(G0,L.p);L.r.forEach((l,i)=>l.length&&G0.add(copias(geomRoca(i),V3.mR,l)));return L}
function palmas(G0,L){G0.add(copias(geomTronco(),V3.mW,L));/* la copa sigue la curva del tronco */const M=L.map(l=>{const c=l.slice(),e=l[3],a=l[4],o=.55*Math.sin(1.5)*e;c[0]+=Math.cos(a)*o;c[2]-=Math.sin(a)*o;c[4]=a+1;return c});G0.add(copias(geomPlanta('fronda'),V3.mH.fronda,M))}
/* materiales compartidos del mundo */
function preparaMundo(){if(V3.mW)return;V3.mW=matMundo({doble:1});V3.mR=matMundo({tri:1,capa:MU.roca,esc:.34});V3.mH={hierba:matHoja(V3.hojas.hierba,{alto:1,vien:.09}),mata:matHoja(V3.hojas.mata,{alto:1,vien:.045,at:.45}),junco:matHoja(V3.hojas.junco,{alto:1,vien:.12}),fronda:matHoja(V3.hojas.fronda,{alto:7,vien:.22,at:.42})};V3.mats.push(V3.mW,V3.mR,...Object.values(V3.mH).map(m=>m[0]))}

/* ---------- decorados ---------- */
const cinta=(G0,A)=>{for(const m of A)if(m)G0.add(m)};
function decorado(b,T0,G0){const q=seeded((rnd()*1e6)|0),w=b.w,h=b.h,m=v=>v/ME,PX=x=>(x-w/2)/ME,PZ0=y=>(y-h/2)/ME,al=(X,Z)=>T0.ay(X,Z),O=new Geo(V3.q.post?1:0),f0=b.f||'libre',C=lin(F[f0].c).map(k=>Math.min(1,k*1.5+.06));LZ.length=0;
 if(b.wall){const W1=b.wall,x=PX(W1.x),de=W1.def?1:-1,H1=WH/ME,gr=1.55,lim=h/ME/2+58;/* tramos de muralla entre brechas */let z=-lim;const cs=[...W1.gaps.map(p=>[PZ0(p[0]),PZ0(p[1])]),[lim,lim]];for(const[a,c]of cs){if(a-z>.6){const T1=lugarT(x,0,(z+a)/2,PI/2),L=a-z,n=Math.max(1,Math.round(L/9));for(let i=0;i<n;i++){const u=-L/2+L*(i+.5)/n;OBR.caja(O,T1,u,-3,0,L/n,H1+3,gr,MU.sillar,[1,1,1].map(()=>.95+.0*i),.4);OBR.caja(O,T1,u,-3,-de*(gr/2+.18),L/n,3.9,.5,MU.sillar,[.92,.92,.92],.32)}OBR.caja(O,T1,0,H1-.02,de*1.15*1,L,.16,2.3,MU.tabla,[.85,.8,.74],.55);for(let i=0;i<Math.max(2,L/2.6);i++){const u=-L/2+.3+i*(L-.6)/Math.max(1,Math.ceil(L/2.6)-1);O.loft([{p:[u,-.6,de*2.15],a:.1,w:pw0},{p:[u,H1,de*2.15],a:.09,w:pw0}],{nr:1,lin:1,ns:6,la:MU.corteza,tr:T1})}
   OBR.almenas(O,T1,-L/2,L/2,H1+.12,-de*(gr/2-.2),.42,MU.sillar,[1.03,1.03,1.03],.4);OBR.caja(O,T1,0,H1+.12,-de*(gr/2-.2),L,.42,.42,MU.sillar,[1,1,1],.4);for(let u=-L/2+4;u<L/2-2;u+=11)OBR.antorcha(O,T1,u,H1+.75,de*.1,0);
   const nt=Math.floor(L/26);for(let i=0;i<nt;i++){const u=z+L*(i+.5)/nt;if(Math.abs(u)<h/ME/2+50)OBR.torre(O,x,0,u,0,{an:5,al:H1+4.2,ban:f0}),G0.add(bandera3(x,H1+4.2+4.1,u,f0,1.5,-.6))}}z=c}
  for(const p of W1.gaps){const c=PZ0((p[0]+p[1])/2),hw=m(p[1]-p[0])/2;if(p[1]-p[0]<130){/* rampa de tablones sobre la muralla */for(const s of[-1,1]){const L=(s<0)==(W1.def==1)?270:215;O.sup(1,12,(u,v)=>{const X=x+s*(m(26+L)*v),Zz=c+(u-.5)*hw*2.1;return[X,T0.ay(X,Zz)+.07,Zz]},{la:MU.tabla,c:[.9,.84,.76],uv:(u,v)=>[v*m(L)*.5,u*.8],w:pw0});for(let i=1;i<9;i++){const X=x+s*m(26+L)*i/9;OBR.caja(O,lugarT(X,T0.ay(X,c)+.07,c),0,0,0,.09,.07,hw*2.1,MU.tabla,[.7,.62,.54],.8)}}for(const k of[-1,1])OBR.caja(O,lugarT(x,H1,c+k*(hw+.12)),0,-3,0,gr,4,.3,MU.sillar,[.95,.95,.95],.32)}
   else if(W1.br=='trabuquete'||hw<2.4){for(let i=0;i<(V3.q.post?60:26);i++){const X=x+(q()-.5)*7*(.4+q()),Zz=c+(q()-.5)*hw*2.5,e=.18+q()*.5;O.caja(0,0,0,e*1.6,e,e*1.1,{la:MU.sillar,c:[.95,.93,.9],den:.5,w:pw0,tr:(()=>{const M=rYXZ(q()*6,(q()-.5)*1.4,(q()-.5)*1.4),P=[X,T0.ay(X,Zz)+e*.16,Zz];return p=>v3.a(ap9(M,p),P)})()})}for(const k of[-1,1])for(let i=0;i<5;i++){const e=1.1-i*.15;OBR.caja(O,lugarT(x+(q()-.5)*.3,0,c+k*(hw+.1-i*.34)),0,-1,0,gr*(.9+q()*.2),1+H1*(.86-i*.19)+q()*.3,.5,MU.sillar,[.96,.95,.93],.32)}}
   else{/* puerta forzada por el ariete */for(const k of[-1,1])OBR.torre(O,x,0,c+k*(hw+2.3),0,{an:4.6,al:H1+4,C});const T1=lugarT(x,0,c);OBR.caja(O,T1,0,H1+.9,0,gr+.8,1.7,hw*2+.4,MU.sillar,[1.02,1.02,1.02],.4);O.sup(14,1,(u,v)=>{const a=u*PI,r=hw+.02;return[x+(v-.5)*(gr+.8),H1-1.1+Math.sin(a)*2.05,c-Math.cos(a)*r]},{la:MU.sillar,w:pw0,ru:3,rv:.8});for(const k of[-1,1]){const M=rYXZ(.35*k,-1.48,.12*k),P=[x+de*(2.6+k*.8),.22,c+k*1.4];O.caja(0,1.5,0,2.4,3,.14,{la:MU.tabla,c:[.6,.5,.42],den:.6,w:pw0,tr:p=>v3.a(ap9(M,p),P)})}G0.add(bandera3(x,H1+9.2,c-hw-2.3,f0,1.6,-.6),bandera3(x,H1+9.2,c+hw+2.3,f0,1.6,-.5))}}
  /* barrio detrás de la muralla */const nx=V3.q.post?5:3;for(let i=0;i<nx;i++)for(let j=-6;j<=6;j++){const X=x+de*(m(980)+i*10.5+q()*3),Zz=j*10.8+(q()-.5)*4;if(Math.abs(Zz)<m(h)/2-3&&X*de<m(w)/2*1-4&&(q()<.55||Math.abs(Zz)<9))continue;OBR.casa(O,X,al(X,Zz),Zz,(q()*4|0)*PI/2+(q()-.5)*.2,q,{C:q()<.4?C:null})}
  /* barrios de El Cruce, solo en la noche de los pozos: casas a los lados de cada calle, dentro de la muralla y sin tapar el paso */
  if(B?.o?.noche&&b.wall){const g=b.wall.gaps,c=g.map(p=>(p[0]+p[1])/2);for(const[bx,y,ro]of[[-640,c[1]-330,0],[-640,c[1]+330,PI],[-430,c[0]-190,.1],[-620,c[0]-380,.2],[-430,c[2]+190,PI-.1],[-620,c[2]+380,PI-.2]]){const X=PX(b.wall.x+bx),Zz=PZ0(y);OBR.casa(O,X,al(X,Zz),Zz,ro,q,{C:q()<.5?C:null})}}

let amanece29Timer=null;
function amanece29(){
  if(amanece29Timer) return;
  const t0=performance.now(), dur=2400;
  const step=()=>{
    const k=Math.min(1,(performance.now()-t0)/dur);
    const h=22.5+k*8;
    if(V3 && V3.L && V3.uC){
      const L=horaLuz(h);
      V3.L=L;
      const u=V3.uC;
      u.uCen.value.copy(L.cen);
      u.uHor.value.copy(L.hor);
      u.uBri.value.copy(L.bri);
      u.uDir.value.copy(L.dir);
      V3.u.uNoc.value=L.noc;
      u.uNub.value=.42;
      u.uCal.value=0;
      const sue=V3.bat?.T?.B1?.sue||[.42,.31,.22];
      u.uSue.value.set(...sue).multiplyScalar(mix(1,.16,L.noc));
      for(const l of (V3.sol||[])){l.color.copy(L.luz);l.intensity=L.f}
      V3.exp=L.exp;
      if(!V3.q.post && V3.r) V3.r.toneMappingExposure=V3.exp;
      V3.amb=L.amb*(L.noc>.5?.95:1);
      for(const m of (V3.mats||[])) m.envMapIntensity=V3.amb;
      const f=V3.esc?.fog;
      if(f){f.color.copy(L.hor).lerp(L.cen,.12).multiplyScalar(.94);f.density=.0021}
    }
    if(k<1) amanece29Timer=requestAnimationFrame(step); else amanece29Timer=null;
  };
  step();
}
addEventListener('load',()=>{try{if(typeof alActo==='function')alActo((id,ns)=>{if(id==='amanece')amanece29();});}catch(e){}});
  /* alcázar al fondo */{const X=x+de*(m(w-W1.x)+34),T1=[X,al(X,0),0];for(const[a,c,e]of[[0,-13,11],[0,13,11],[9,0,17],[-4,0,8]])OBR.torre(O,T1[0]+de*a,T1[1],c,0,{an:e>12?9:6.4,al:e,C,ban:f0});OBR.caja(O,lugarT(...T1),de*4,-1,0,12,9,24,MU.sillar,[1,1,1],.4);G0.add(bandera3(T1[0]+de*9,T1[1]+21.6,0,f0,2.6,-.4))}}
 if(b.ar&&b.tp!='paseo'){/* palenque con gradas */const X=m(w)/2+.6,Z=m(h)/2+.4,V=[[-X,-Z],[X,-Z],[X,Z],[-X,Z]];for(let i=0;i<4;i++){const a=V[i],c=V[(i+1)%4];OBR.valla(O,[a[0],al(...a),a[1]],[c[0],al(...c),c[1]],1.25)}
  if(b.tp=='arena'){const P=[];for(const[s,ej]of[[1,0],[-1,0],[1,1],[-1,1]]){const L=(ej?m(h):m(w))*.94,o0=(ej?X:Z)+1.4;for(let k=0;k<4;k++){const T1=ej?lugarT(s*(o0+k*.95+.5),0,0,PI/2):lugarT(0,0,s*(o0+k*.95+.5));OBR.caja(O,T1,0,-.5,0,L,1.05+k*.55,.98,MU.tabla,[.9-.05*k,.84-.05*k,.76-.05*k],.6);const n=Math.floor(L/.82);for(let i=0;i<n;i++)if(q()<.72){const u=-L/2+.5+i*(L-1)/(n-1);P.push(ej?[s*(o0+k*.95+.62),.55+k*.55,u,s>0?-PI/2:PI/2]:[u,.55+k*.55,s*(o0+k*.95+.62),s>0?PI:0])}}
    const nT=Math.floor(L/6.5);for(let i=0;i<nT;i++){const u=-L/2+(i+.5)*L/nT,co=[C,[.78,.68,.5],[.6,.24,.17]][i%3];const pt=(a,h1,d)=>ej?[s*(o0+d),h1,a]:[a,h1,s*(o0+d)];O.sup(6,4,(uu,v)=>pt(u+(uu-.5)*6.1,5.3-v*1.1-Math.sin(uu*PI)*.22*v,4.6-v*4.4),{la:MU.lona,c:co,ru:3,rv:2,w:pw0,ti:1.12});for(const k of[-1,1])for(const[d,h1]of[[4.6,5.3],[.15,4.2]])O.loft([{p:pt(u+k*3,-.4,d),a:.075,w:pw0},{p:pt(u+k*3,h1,d),a:.06,w:pw0}],{nr:1,lin:1,ns:6,la:MU.corteza})}}b.pub=P;for(let i=0;i<4;i++){const a=V[i];OBR.asta(O,lugarT(a[0],0,a[1]),0,0,0,6.4);G0.add(bandera3(a[0],5.8,a[1],[f0,'libre','jugador','libre'][i],1.5,i*1.2))}}
  /* ciudad alrededor */for(let i=0;i<(V3.q.post?30:14);i++){const a=i*TAU/30*(V3.q.post?1:2.1)+q()*.15,r=34+q()*20,Xx=Math.cos(a)*r*1.15,Zz=Math.sin(a)*r;OBR.casa(O,Xx,al(Xx,Zz)-.1,Zz,-a+PI/2+PI*(q()<.5?1:0),q,{C:q()<.35?C:null})}}
 for(const d of b.dec||[]){const X=PX(d[0]),Zz=PZ0(d[1]),y=al(X,Zz);if(d[2]=='tienda')OBR.tienda(O,X,y-.05,Zz,q()*6,1.15,[.82,.7,.52].map(k=>k*(.85+q()*.25)));if(d[2]=='hoguera')OBR.brasero(O,X,y,Zz);if(d[2]=='estaca')for(let i=0;i<9;i++){const z=Zz+(i-4)*.62;O.loft([{p:[X-.5,al(X,z)-.35,z],a:.075,w:pw0},{p:[X+.75+q()*.2,al(X,z)+1.25+q()*.25,z+(q()-.5)*.3],a:.012,w:pw0}],{nr:1,lin:1,ns:6,la:MU.corteza,c:[.86,.76,.64]})}if(d[2]=='carro')OBR.carro(O,X,y,Zz,(q()-.5)*.8,q);if(d[2]=='guarida')peñon(b,T0,G0,O,X,Zz,q)}
 if(b.tp=='guarida')for(let i=0;i<(V3.q.post?46:24);i++){/* cañón: farallones a los lados */const s=i%2?1:-1,u=(i/46*(V3.q.post?1:2)-.5)*(m(w)+60),e=5+q()*7,Zz=s*(m(h)/2+5+q()*9+e*.4);(b.far=b.far||[]).push([u,al(u,Zz)-1.5,Zz,e,q()*6,e*(1.1+q()*.9),(q()-.5)*.2,(q()-.5)*.2,[.95,.86,.8]])}
 if(b.far){const g=[[],[],[]];b.far.forEach((l,i)=>g[i%3].push(l));g.forEach((l,i)=>l.length&&G0.add(copias(geomRoca(i),V3.mR,l)))}
 cinta(G0,[mallaObra(O)]);return LZ.slice()}
function peñon(b,T0,G0,O,X,Z,q){(b.far=b.far||[]).push([X+7,T0.ay(X,Z)-1,Z-6,8,1,10,0,0,[.95,.86,.8]],[X+7,T0.ay(X,Z)-1,Z+6.5,8,3,9,0,0,[.95,.86,.8]],[X+11,T0.ay(X,Z)-1,Z,10,5,13,0,0,[.9,.8,.74]]);const T1=lugarT(X+2.5,T0.ay(X,Z),Z);OBR.caja(O,T1,0,0,-2,.35,3,.35,MU.tabla);OBR.caja(O,T1,0,0,2,.35,3,.35,MU.tabla);OBR.caja(O,T1,0,3,0,.45,.4,5,MU.tabla);OBR.antorcha(O,T1,-.3,1.4,-2);OBR.antorcha(O,T1,-.3,1.4,2)}
/* suelo pisoteado y manchado donde se pelea (agente 29) */
let piso29=null;
function preparaPiso29(){const b=V3.bat;if(!b||!b.g)return null;if(piso29&&piso29.b===b)return piso29;const max=56,gr=new THREE.Group(),cg=new THREE.CircleGeometry(1,9);cg.rotateX(-PI/2);const mp=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.96,metalness:0,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});const ip=new THREE.InstancedMesh(cg,mp,max);ip.count=0;ip.receiveShadow=true;ip.frustumCulled=false;let it=null;if(V3.mH&&V3.q&&V3.q.hierba>0){it=new THREE.InstancedMesh(geomPlanta('hierba'),V3.mH.hierba[0],max);it.count=0;it.frustumCulled=false;it.receiveShadow=false}gr.add(ip);if(it)gr.add(it);b.g.add(gr);piso29={b,max,gr,ip,it,spots:[],np:0,nh:0};return piso29}
function marca29(x,y,fuerte){if(!B||!B.v3||!B.T3||B.over||B.sim)return;const s=preparaPiso29();if(!s)return;const lx=(x-B.w/2)/ME,lz=(y-B.h/2)/ME;for(const q of s.spots)if(Math.abs(q[0]-lx)<1.2&&Math.abs(q[1]-lz)<1.2)return;const gi=s.np%s.max,r=.55+Math.abs(Math.sin(x*.03+y*.07))*.45,gy=(B.T3.alt(x,y)||0)/ME,o=new THREE.Object3D;o.position.set(lx,gy+.03,lz);o.rotation.set(0,Math.sin(x*.01+y*.02)*3,0);o.scale.set(r,1,r*(.72+.2*Math.abs(Math.sin(x*.02))));o.updateMatrix();s.ip.setMatrixAt(gi,o.matrix);const br=fuerte>14||Math.abs(Math.sin(x*.05))>.55,c=br?[.30,.10,.07]:[.22,.17,.10],v0=.85+((gi*37)%10)*.02;s.ip.setColorAt(gi,new THREE.Color(c[0]*v0,c[1]*v0,c[2]*v0));s.ip.count=Math.min(s.max,s.np+1);s.np++;s.ip.instanceMatrix.needsUpdate=true;if(s.ip.instanceColor)s.ip.instanceColor.needsUpdate=true;if(s.it){const o2=new THREE.Object3D;o2.position.set(lx,gy+.012,lz);o2.rotation.set(.05*Math.sin(x),Math.sin(x*.013+y*.02)*6,.06*Math.cos(y));o2.scale.set(r*1.7,.12+.06*Math.abs(Math.sin(y*.03)),r*1.5);o2.updateMatrix();const gj=s.nh%s.max;s.it.setMatrixAt(gj,o2.matrix);s.it.setColorAt(gj,new THREE.Color(.33,.28,.16));s.it.count=Math.min(s.max,s.nh+1);s.nh++;s.it.instanceMatrix.needsUpdate=true;if(s.it.instanceColor)s.it.instanceColor.needsUpdate=true}s.spots.push([lx,lz]);if(s.spots.length>s.max)s.spots.shift()}
addEventListener('load',()=>{try{if(typeof dmgTo==='function'&&!dmgTo.p29){const v=dmgTo,w=function(e,raw,from,q={}){const r=v(e,raw,from,q);try{if(r&&B&&B.v3&&!B.over&&!B.sim&&e&&raw>0)marca29(e.x+Math.sin(e.x*.07+e.y*.03)*14,e.y+Math.cos(e.y*.05+e.x*.02)*14,raw)}catch(_){}return r};w.p29=1;dmgTo=w}}catch(e){}});
/* aves al claro y luciérnagas al anochecer (agente 29) */
let bicho29=null;
function creaBicho29(){if(bicho29||!V3||!V3.esc)return bicho29;try{const q=seeded(2907),gr=new THREE.Group();const cv=mkc(64,32),x=cv.getContext('2d');x.strokeStyle='#241c1a';x.lineWidth=4.4;x.lineCap='round';x.beginPath();x.moveTo(5,25);x.quadraticCurveTo(19,9,32,19);x.quadraticCurveTo(45,9,59,25);x.stroke();const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const mAv=new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,opacity:.8});const aves=[];for(let i=0;i<8;i++){const s=new THREE.Sprite(mAv);s.scale.set(2.4,1.2,1);gr.add(s);aves.push({s,a:q()*TAU,r:22+q()*36,h:10+q()*16,v:(.09+q()*.07)*(q()<.5?-1:1),ph:q()*TAU,ox:(q()-.5)*30,oz:(q()-.5)*30})}const N=44,pos=new Float32Array(N*3),luces=[];for(let i=0;i<N;i++)luces.push({x:(q()-.5)*20,y:.4+q()*2.4,z:(q()-.5)*20,vx:(q()-.5)*.9,vy:(q()-.5)*.3,vz:(q()-.5)*.9,ph:q()*TAU});const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({map:puntoRed(),color:0xffe08a,size:.17,transparent:true,opacity:.95,depthWrite:false,blending:THREE.AdditiveBlending});const pts=new THREE.Points(ge,pm);pts.frustumCulled=false;pts.visible=false;gr.add(pts);V3.esc.add(gr);bicho29={gr,aves,luces,pts,pos,ge,pm,t:0,ult:0};return bicho29}catch(e){bicho29=null;return null}}
if(typeof pinta3D==='function'&&!pinta3D.p29){const vp=pinta3D;const w=function(){try{const b=creaBicho29();if(b&&V3&&V3.cam){const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));b.ult=ah;b.t+=dt;const t=b.t,noche=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0,cam=V3.cam.position,dia=noche<.42,noch=noche>.55;b.gr.visible=dia||noch;if(dia)for(const a of b.aves){a.a+=a.v*dt;const X=cam.x+a.ox+Math.cos(a.a)*a.r,Z=cam.z+a.oz+Math.sin(a.a)*a.r;a.s.position.set(X,cam.y+a.h+Math.sin(t*.6+a.ph)*1.2,Z);const fl=.5+.5*Math.abs(Math.sin(t*7+a.ph));a.s.scale.set(2.4,1.2*(.35+fl*.9),1)}b.pts.visible=noch;if(noch){const AY=cam.y-1.45;for(let i=0;i<b.luces.length;i++){const l=b.luces[i];l.x+=l.vx*dt;l.y+=l.vy*dt;l.z+=l.vz*dt;if(l.x>10)l.x=-10;else if(l.x<-10)l.x=10;if(l.z>10)l.z=-10;else if(l.z<-10)l.z=10;if(l.y>3)l.y=.3;else if(l.y<.2)l.y=2.6;const j=i*3;b.pos[j]=cam.x+l.x+Math.sin(t*.8+l.ph)*.5;b.pos[j+1]=AY+l.y+Math.sin(t*1.3+l.ph)*.25;b.pos[j+2]=cam.z+l.z+Math.cos(t*.7+l.ph)*.5}b.ge.attributes.position.needsUpdate=true;b.pm.opacity=.6+.35*Math.abs(Math.sin(t*2.3))}}}catch(_){}return vp.apply(this,arguments)};w.p29=1;pinta3D=w}
/* estrellas fugaces en el cielo nocturno y relámpagos lejanos cuando hay tormenta (agente 29) */
let cielo29=null;const rr29=seeded(2921),rl29=seeded(2922);
function creaCielo29(){if(cielo29||!V3||!V3.esc)return cielo29;try{const q=rr29,gr=new THREE.Group(),N=6,est=[];const cv=mkc(72,16),x=cv.getContext('2d');const g=x.createLinearGradient(0,0,72,0);g.addColorStop(0,'rgba(255,255,245,0)');g.addColorStop(.2,'rgba(255,255,235,.9)');g.addColorStop(.5,'#fffbe8');g.addColorStop(.8,'rgba(255,255,235,.9)');g.addColorStop(1,'rgba(255,255,245,0)');x.fillStyle=g;x.fillRect(0,0,72,16);const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const m=new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:0xfff8e8});for(let i=0;i<N;i++){const s=new THREE.Sprite(m);s.scale.set(2.8,.5,1);s.visible=false;gr.add(s);est.push({s,on:0,t:0,T:0,wait:q()*5,vx:0,vy:0,vz:0,px:0,py:0,pz:0})}cielo29={gr,est,ult:0,flashT:0};V3.esc.add(gr);const d=document.createElement('div');d.id='relampago29';d.style.position='fixed';d.style.top='0';d.style.left='0';d.style.width='100%';d.style.height='100%';d.style.pointerEvents='none';d.style.zIndex='60';d.style.display='none';document.body.appendChild(d);cielo29.d=d;return cielo29}catch(e){cielo29=null;return null}}
function cieloTick29(){const b=creaCielo29();if(!b||!V3||!V3.cam)return;const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));b.ult=ah;const q=rr29,cam=V3.cam.position,no=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0,tor=B&&B.o&&B.o.clima==='lluvia';const vis=no>.45;for(const e of b.est){if(!vis&&e.on){e.on=0;e.s.visible=false;e.wait=q()*3;continue}if(!e.on){e.wait-=dt;if(e.wait<=0){if(vis){e.on=1;e.t=0;e.T=.55+q()*1.1;const el=q()*Math.PI/2.6+.15;const a=q()*TAU;const sp=.8+q()*1.7;e.vx=Math.cos(a)*Math.cos(el)*sp;e.vy=-Math.sin(el)*sp*.6;e.vz=Math.sin(a)*Math.cos(el)*sp;e.px=cam.x;e.py=cam.y+40+q()*80;e.pz=cam.z;e.wait=q()*7;e.s.visible=true}}else e.wait=q()*3}if(e.on){e.t+=dt;const k=e.t/e.T;const x=e.px+e.vx*e.t,y=e.py+e.vy*e.t,z=e.pz+e.vz*e.t;e.s.rotation=Math.atan2(e.vz,e.vx);e.s.position.set(x,y,z);const al=Math.sin(k*Math.PI);e.s.material.opacity=al*.85;const sc=1+2.2*k*(1-k);e.s.scale.set(2.8*sc,.5,1);e.px=x;e.py=y;e.pz=z;if(k>=1){e.on=0;e.s.visible=false;e.wait=q()*8;}}}if(tor&&no>.35){if(b.flashT<=0&&Math.random()<dt*.5){b.flashT=ah;b.flashDur=.15+rl29()*.25;b.d.style.display='';}if(b.flashT>0){const k=Math.max(0,1-(ah-b.flashT)/b.flashDur);b.d.style.background=`rgba(240,248,255,${k*.55})`;if(k<=0){b.flashT=0;b.d.style.display='none';}}}else{b.flashT=0;b.d.style.display='none';}}
if(typeof pinta3D==='function'&&!pinta3D.p29c){const vp=pinta3D;pinta3D=function(){cieloTick29();return vp.apply(this,arguments)};pinta3D.p29c=1}

/* humo de las hogueras en la noche de los pozos (agente 29) */
let humo29=null,fue29=null,fueB=null;
function fue29Desde(b,T0){
  if(!b||!b.dec||!T0){fueB=b;fue29=[];return}
  const f=[];
  for(const d of b.dec)if(d[2]==='hoguera'){
    const X=(d[0]-b.w/2)/ME,Z=(d[1]-b.h/2)/ME,y=T0.ay(X,Z);
    if(isFinite(X)&&isFinite(Z)&&isFinite(y))f.push({X,Z,y})
  }
  fueB=b;fue29=f;
}
const vd29=decorado;
decorado=function(b,T0,G0){const r=vd29(b,T0,G0);fue29Desde(b,T0);return r};
function prepaHumo29(){
  if(humo29&&V3&&V3.esc&&V3.esc.children.indexOf(humo29.gr)<0)humo29=null;
  if(humo29||!V3||!V3.esc)return humo29;
  try{
    const q=seeded(2909),cv=mkc(96,96),x=cv.getContext('2d');
    const g=x.createRadialGradient(48,48,2,48,48,46);
    g.addColorStop(0,'rgba(242,238,232,1)');
    g.addColorStop(.35,'rgba(226,221,214,.6)');
    g.addColorStop(.7,'rgba(206,201,194,.16)');
    g.addColorStop(1,'rgba(198,193,186,0)');
    x.fillStyle=g;x.fillRect(0,0,96,96);
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const mat=new THREE.SpriteMaterial({map:tx,transparent:true,opacity:.15,depthWrite:false,color:0xd6cfc2});
    const N=35,ps=[];
    for(let i=0;i<N;i++)ps.push({s:new THREE.Sprite(mat),fi:i%5,ph:q(),sp:.55+q()*.85,wr:.4+q()*1.1,sz:1+q()*1.3,wd:(q()-.5)*.16});
    const gr=new THREE.Group();gr.frustumCulled=false;V3.esc.add(gr);
    humo29={gr,ps,mat,ult:0,t:0};
  }catch(e){humo29=null}
  return humo29;
}
function humoTick29(){
  const b=prepaHumo29();
  if(!b||!V3||!V3.cam)return;
  const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));
  b.ult=ah;b.t+=dt;
  const ns=B&&B.ns&&B.o&&B.o.noche&&!B.over;
  const no=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0;
  const fue=ns&&fueB===B?fue29:[];
  const vis=fue.length>0&&no>.32;
  b.gr.visible=vis;
  if(!vis)return;
  b.mat.opacity=.15*Math.min(1,(no-.25)/.5);
  if(b.mat.opacity<=.01)return;
  const t=b.t;
  for(const p of b.ps){
    const f=fue[p.fi%fue.length];
    const k=(t*p.sp+p.ph)%1;
    const y=f.y+.4+k*(4.5+p.wr*3.5);
    const dx=Math.sin(t*.35+p.ph*9)*.55*(.4+p.wr)+t*p.wd*.3;
    const dz=Math.cos(t*.27+p.ph*7)*.45*(.4+p.wr);
    const r=(.55+p.sz)*(.65+k*2.9);
    p.s.position.set(f.X+dx,y,f.Z+dz);
    p.s.scale.set(r*2.1,r*2.6,1);
    p.s.visible=true;
  }
}
if(typeof pinta3D==='function'&&!pinta3D.p29h){
  const vp=pinta3D;
  const w=function(){humoTick29();return vp.apply(this,arguments)};
  w.p29h=1;pinta3D=w;
}

/* luna sobre la muralla y luz azul en las tres brechas (agente 29) */
let luna29=null,lunaSit=null;
function creaLuna29(){
  if(luna29&&V3&&V3.esc&&V3.esc.children.indexOf(luna29.gr)<0)luna29=null;
  if(luna29||!V3||!V3.esc)return luna29;
  try{
    const cv=mkc(256,256),x=cv.getContext('2d');
    const g=x.createRadialGradient(128,128,16,128,128,126);
    g.addColorStop(0,'rgba(196,220,255,.6)');
    g.addColorStop(.26,'rgba(150,186,255,.28)');
    g.addColorStop(.6,'rgba(110,152,236,.1)');
    g.addColorStop(1,'rgba(90,130,220,0)');
    x.fillStyle=g;x.fillRect(0,0,256,256);
    const d=x.createRadialGradient(122,120,3,128,128,44);
    d.addColorStop(0,'#fffdf0');
    d.addColorStop(.6,'#eef3ff');
    d.addColorStop(.92,'#c6d7f6');
    d.addColorStop(1,'rgba(198,215,246,0)');
    x.fillStyle=d;x.beginPath();x.arc(128,128,42,0,TAU);x.fill();
    x.fillStyle='rgba(148,170,214,.2)';
    for(const m of [[114,118,10,7],[140,128,11,8],[126,144,8,5],[146,110,5,4]]){x.beginPath();x.ellipse(m[0],m[1],m[2],m[3],.45,0,TAU);x.fill()}
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const mat=new THREE.SpriteMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});
    const s=new THREE.Sprite(mat);s.visible=false;s.scale.set(38,38,1);
    const cv2=mkc(96,96),x2=cv2.getContext('2d');
    const g2=x2.createRadialGradient(48,48,2,48,48,46);
    g2.addColorStop(0,'rgba(140,182,255,.55)');
    g2.addColorStop(.45,'rgba(96,140,235,.22)');
    g2.addColorStop(1,'rgba(70,110,210,0)');
    x2.fillStyle=g2;x2.fillRect(0,0,96,96);
    const tx2=new THREE.CanvasTexture(cv2);tx2.colorSpace=THREE.SRGBColorSpace;
    const gm=new THREE.SpriteMaterial({map:tx2,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});
    const luces=[],brillos=[];
    for(let i=0;i<3;i++){
      const l=new THREE.PointLight(0x6fa6ff,0,36,1.6);l.position.set(0,-80,0);luces.push(l);
      const sp=new THREE.Sprite(gm);sp.visible=false;brillos.push(sp);
    }
    const gr=new THREE.Group();gr.frustumCulled=false;gr.add(s,...luces,...brillos);
    V3.esc.add(gr);
    luna29={gr,s,mat,gm,luces,brillos};
  }catch(e){luna29=null}
  return luna29;
}
function lunaTick29(){
  const b=creaLuna29();if(!b||!V3||!V3.cam)return;
  const ns=B&&B.ns&&B.o&&B.o.noche&&!B.over&&B.wall?B.ns:null;
  if(!ns){b.gr.visible=false;b.s.visible=false;b.mat.opacity=0;b.gm.opacity=0;for(const l of b.luces)l.intensity=0;return}
  if(!lunaSit||lunaSit.b!==B){
    const gaps=(B.wall.gaps||[]).slice(0,3);
    if(!gaps.length){b.gr.visible=false;return}
    const wx=(B.wall.x-B.w/2)/ME,mid=gaps[Math.floor(gaps.length/2)];
    lunaSit={b:B,wx,zmid:((mid[0]+mid[1])/2-B.h/2)/ME,zs:gaps.map(q=>((q[0]+q[1])/2-B.h/2)/ME)};
  }
  const S=lunaSit,T=V3.bat&&V3.bat.T,gy=(X,Z)=>T&&T.ay?T.ay(X,Z):0;
  const sy=gy(S.wx,S.zmid);
  const h=typeof hora31==='function'?hora31(ns):5;
  const k=cl((h-4.05)/2.3,0,1),sube=Math.sin(k*PI);
  const vis=cl((h-4.03)/.22,0,1)*cl((6.38-h)/.42,0,1);
  b.gr.visible=true;
  b.s.visible=vis>.01;
  b.s.position.set(S.wx+210,sy+20+108*sube,S.zmid);
  b.mat.opacity=vis*.95;
  const enh=vis*Math.pow(sube,.55);
  for(let i=0;i<3;i++){
    const l=b.luces[i],sp=b.brillos[i];
    if(i>=S.zs.length){l.intensity=0;sp.visible=false;continue}
    const gz=gy(S.wx,S.zs[i]);
    l.position.set(S.wx,gz+4,S.zs[i]);
    l.intensity=22*enh;
    sp.visible=enh>.03;
    sp.position.set(S.wx,gz+1.4,S.zs[i]);
    sp.scale.set(17,11,1);
    b.gm.opacity=.28*enh;
  }
}
if(typeof pinta3D==='function'&&!pinta3D.p29l){
  const vp=pinta3D;
  const w=function(){lunaTick29();return vp.apply(this,arguments)};
  w.p29l=1;pinta3D=w;
}

/* banda dorada y rosa en el horizonte este al alba (agente 29) */
let banda29=null;
function creaBanda29(){
  if(banda29||!V3||!V3.esc)return banda29;
  try{
    const cv=mkc(512,128),x=cv.getContext('2d');
    const g=x.createLinearGradient(0,0,512,128);
    g.addColorStop(0,'rgba(255,196,120,0)');
    g.addColorStop(.18,'rgba(255,178,120,.85)');
    g.addColorStop(.34,'rgba(255,226,168,.95)');
    g.addColorStop(.5,'rgba(255,210,178,.8)');
    g.addColorStop(.68,'rgba(214,150,150,.5)');
    g.addColorStop(.86,'rgba(180,120,160,0)');
    g.addColorStop(1,'rgba(160,110,190,0)');
    x.fillStyle=g;x.fillRect(0,0,512,128);
    x.globalAlpha=.45;
    const d=x.createLinearGradient(0,128,0,0);
    d.addColorStop(0,'rgba(255,214,180,0)');
    d.addColorStop(.6,'rgba(255,224,196,.5)');
    d.addColorStop(1,'rgba(255,240,214,0)');
    x.fillStyle=d;x.fillRect(0,0,512,128);
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const m=new THREE.SpriteMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,depthTest:true,color:0xfff0d8});
    const s=new THREE.Sprite(m);s.visible=false;s.scale.set(260,90,1);
    const gr=new THREE.Group();gr.frustumCulled=false;gr.add(s);
    V3.esc.add(gr);
    banda29={gr,s,mat:m,m,ult:0};
  }catch(e){banda29=null}
  return banda29;
}
function bandaTick29(){
  const b=creaBanda29();if(!b||!V3||!V3.cam)return;
  const h=typeof hora31==='function'&&B&&B.ns&&B.o&&B.o.noche&&!B.over?hora31(B.ns):null;
  const vis=h!=null?cl((h-5.72)/.34,0,1)*cl((6.05-h)/.35,0,1):(no29Norm());
  b.gr.visible=vis>.005;
  if(!b.gr.visible){b.mat.opacity=0;return}
  const cam=V3.cam.position;
  b.gr.position.set(cam.x+230,cam.y+10,cam.z);
  const t=performance.now()*.001;
  b.s.scale.set(260+8*Math.sin(t*.5),90+4*Math.sin(t*.42),1);
  b.mat.opacity=vis*(.55+.45*Math.sin(t*1.7))*(.85+.15*Math.sin(t*.6));
}
function no29Norm(){const u=V3.u&&V3.u.uNoc;return u?1-cl(u.value,0,1):0}
if(typeof pinta3D==='function'&&!pinta3D.p29b){
  const vp=pinta3D;
  const w=function(){bandaTick29();return vp.apply(this,arguments)};
  w.p29b=1;pinta3D=w;
}

/* cielo estrellado fijo al anochecer (agente 29) */
let estrellas29=null;
function creaEstrellas29(){if(estrellas29&&V3&&V3.esc&&V3.esc.children.indexOf(estrellas29.gr)<0)estrellas29=null;if(estrellas29||!V3||!V3.esc)return estrellas29;try{const q=seeded(2931),N=220,dirs=[],pos=new Float32Array(N*3);for(let i=0;i<N;i++){const y=q(),r=Math.sqrt(Math.max(0,1-y*y)),a=q()*TAU;dirs.push([r*Math.cos(a),y,r*Math.sin(a)]);pos[i*3]=dirs[i][0]*260;pos[i*3+1]=dirs[i][1]*260;pos[i*3+2]=dirs[i][2]*260}const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(pos,3));const mat=new THREE.PointsMaterial({map:puntoRed(),color:0xfff6e0,size:.85,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:false});const pts=new THREE.Points(ge,mat);pts.frustumCulled=false;const gr=new THREE.Group();gr.frustumCulled=false;gr.add(pts);V3.esc.add(gr);estrellas29={gr,pts,ge,pos,dirs,mat,ult:0};return estrellas29}catch(e){estrellas29=null;return null}}
function estrellasTick29(){const b=creaEstrellas29();if(!b||!V3||!V3.cam)return;const no=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0;const vis=no>.5?cl((no-.5)/.22,0,1):0;b.gr.visible=vis>.01;if(!b.gr.visible){b.mat.opacity=0;return}const cam=V3.cam.position,R=260;for(let i=0;i<b.dirs.length;i++){const d=b.dirs[i];b.pos[i*3]=cam.x+d[0]*R;b.pos[i*3+1]=cam.y+d[1]*R;b.pos[i*3+2]=cam.z+d[2]*R}b.ge.attributes.position.needsUpdate=true;b.mat.opacity=Math.min(.85,vis*.85)*(.82+.18*Math.abs(Math.sin(performance.now()*.0013)))}
if(typeof pinta3D==='function'&&!pinta3D.p29s){const vp=pinta3D;const w=function(){estrellasTick29();return vp.apply(this,arguments)};w.p29s=1;pinta3D=w}

/* haces de luz del sol bajo al alba y al ocaso (agente 29) */
let rayos29=null;
function creaRayos29(){
  if(rayos29&&V3&&V3.esc&&V3.esc.children.indexOf(rayos29.gr)<0)rayos29=null;
  if(rayos29||!V3||!V3.esc)return rayos29;
  try{
    const cv=mkc(64,256),x=cv.getContext('2d');
    const gh=x.createLinearGradient(0,0,64,0);
    gh.addColorStop(0,'rgba(255,220,150,0)');
    gh.addColorStop(.3,'rgba(255,228,168,.55)');
    gh.addColorStop(.5,'rgba(255,246,214,1)');
    gh.addColorStop(.7,'rgba(255,228,168,.55)');
    gh.addColorStop(1,'rgba(255,220,150,0)');
    x.fillStyle=gh;x.fillRect(0,0,64,256);
    x.globalCompositeOperation='destination-in';
    const gv=x.createLinearGradient(0,256,0,0);
    gv.addColorStop(0,'rgba(255,255,255,.95)');
    gv.addColorStop(.45,'rgba(255,255,255,.5)');
    gv.addColorStop(1,'rgba(255,255,255,0)');
    x.fillStyle=gv;x.fillRect(0,0,64,256);
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const m=new THREE.SpriteMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,depthTest:true,blending:THREE.AdditiveBlending,color:0xffe6b0});
    const s=[];
    for(let i=0;i<9;i++){const q=new THREE.Sprite(m.clone());q.visible=false;q.scale.set(34,190,1);s.push({s:q,off:(i-4)*17+(i%2?4:-4),w:.8+.4*((i*7)%5)/5,h:.75+.5*((i*3)%4)/4,ph:i*1.7});}
    const gr=new THREE.Group();gr.frustumCulled=false;for(const a of s)gr.add(a.s);
    V3.esc.add(gr);
    rayos29={gr,s,ult:0,dir:new THREE.Vector3(1,0,0),perp:new THREE.Vector3(0,0,1)};
  }catch(e){rayos29=null}
  return rayos29;
}
function rayosTick29(){
  const b=creaRayos29();if(!b||!V3||!V3.cam)return;
  const no=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0;
  const vis=cl((no-.06)/.22,0,1)*cl((.62-no)/.24,0,1);
  if(vis<=.01){b.gr.visible=false;return}
  const cam=V3.cam.position,L=V3.L;
  b.gr.visible=true;
  let dx=L&&L.dir?L.dir.x:1,dz=L&&L.dir?L.dir.z:.2;
  const dl=Math.hypot(dx,dz)||1;dx/=dl;dz/=dl;
  b.dir.set(dx,0,dz);b.perp.set(-dz,0,dx);
  const t=performance.now()*.001;
  for(const a of b.s){
    const s1=Math.sin(t*.35+a.ph),o=a.off+s1*3;
    a.s.position.set(cam.x+dx*185-b.perp.x*o,cam.y+78+a.h*26,cam.z+dz*185-b.perp.z*o);
    a.s.rotation=-dx*.45+o*.006+s1*.02;
    a.s.scale.set(34*a.w,190*a.h*(.94+.06*Math.sin(t*.8+a.ph)),1);
    a.s.material.opacity=vis*(.2+.16*Math.sin(t*.6+a.ph*.7))*(.8+.2*s1);
  }
}
if(typeof pinta3D==='function'&&!pinta3D.p29r){
  const vp=pinta3D;
  const w=function(){rayosTick29();return vp.apply(this,arguments)};
  w.p29r=1;pinta3D=w;
}
let lluvia29=null;
function creaLluvia29(){
  if(lluvia29||!V3||!V3.esc)return lluvia29;
  try{
    const q=seeded(2941),N=240;
    const pos=new Float32Array(N*3),vel=new Float32Array(N*3);
    for(let i=0;i<N;i++){
      pos[i*3]=(q()-.5)*40;pos[i*3+1]=-6+q()*48;pos[i*3+2]=(q()-.5)*40;
      vel[i*3]=(q()-.5)*.5;vel[i*3+1]=-(15+q()*16);vel[i*3+2]=(q()-.5)*.5;
    }
    const ge=new THREE.BufferGeometry();
    ge.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const pm=new THREE.PointsMaterial({map:puntoRed(),color:0xa8b4c0,size:.15,transparent:true,opacity:0,depthWrite:false,sizeAttenuation:false});
    const pts=new THREE.Points(ge,pm);pts.frustumCulled=false;
    const gr=new THREE.Group();gr.frustumCulled=false;gr.add(pts);
    V3.esc.add(gr);
    lluvia29={gr,pts,pos,vel,ge,pm,q,ult:0,t:0};
  }catch(e){lluvia29=null}
  return lluvia29;
}
function lluviaTick29(){
  const b=creaLluvia29();
  if(!b||!V3||!V3.cam)return;
  const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));
  b.ult=ah;b.t+=dt;
  const cam=V3.cam.position,tormenta=B&&B.o&&B.o.clima==='lluvia';
  if(!tormenta){b.gr.visible=false;if(b.pm.opacity>0)b.pm.opacity=0;return}
  const no=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0;
  b.gr.visible=true;b.gr.position.set(cam.x,cam.y-6,cam.z);
  b.pm.opacity=Math.min(.66,.34+.5*no);
  const t=b.t,g=Math.sin(t*1.6)*1.5+Math.sin(t*3.1+1.7)*1.1;
  for(let i=0;i<240;i++){
    const j=i*3;
    b.pos[j]+=b.vel[j]*dt+g*dt*.7;
    b.pos[j+1]+=b.vel[j+1]*dt;
    b.pos[j+2]+=b.vel[j+2]*dt;
    if(b.pos[j+1]<-10||Math.abs(b.pos[j])>42||Math.abs(b.pos[j+2])>42){
      b.pos[j+1]=44;b.pos[j]=(b.q()-.5)*40;b.pos[j+2]=(b.q()-.5)*40;
    }
  }
  b.ge.attributes.position.needsUpdate=true;
}
let nubes29=null;
function creaNubes29(){
  if(nubes29||!V3||!V3.esc)return nubes29;
  try{
    const q=seeded(2942),N=7,cv=mkc(300,150),x=cv.getContext('2d');
    const g=x.createRadialGradient(150,75,24,150,75,145);
    g.addColorStop(0,'rgba(102,110,122,0)');
    g.addColorStop(.3,'rgba(84,92,104,.44)');
    g.addColorStop(.8,'rgba(58,66,78,.64)');
    g.addColorStop(1,'rgba(102,110,122,0)');
    x.fillStyle=g;x.fillRect(0,0,300,150);
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const sprs=[];
    for(let i=0;i<N;i++){
      const m=new THREE.SpriteMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,depthTest:true,color:0x545c6a});
      const s=new THREE.Sprite(m);s.scale.set(240+q()*220,130+q()*120,1);s.visible=false;
      sprs.push({s,m,ox:(q()-.5)*440,oy:85+q()*70,oz:(q()-.5)*440,v:(.09+q()*.2)*(q()<.5?-1:1),ph:q()*TAU,sc:.6+q()*.9});
    }
    const gr=new THREE.Group();gr.frustumCulled=false;
    for(const a of sprs)gr.add(a.s);
    V3.esc.add(gr);
    nubes29={gr,sprs,ult:0,t:0,q};
  }catch(e){nubes29=null}
  return nubes29;
}
function nubesTick29(){
  const b=creaNubes29();
  if(!b||!V3||!V3.cam)return;
  const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));
  b.ult=ah;b.t+=dt;
  const cam=V3.cam.position,tormenta=B&&B.o&&B.o.clima==='lluvia',no=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0;
  if(!tormenta){b.gr.visible=false;for(const a of b.sprs){a.s.visible=false;a.m.opacity=0;}return}
  b.gr.visible=true;b.gr.position.set(cam.x,cam.y+105,cam.z);
  const t=b.t;
  for(const a of b.sprs){
    a.ox+=a.v*dt*(1+.5*Math.sin(t*1.4+a.ph));
    if(a.ox>470)a.ox=-470;else if(a.ox<-470)a.ox=470;
    a.s.position.set(a.ox,a.oy+a.sc*Math.sin(t*.8+a.ph)*9,a.oz);
    const op=(.2+.4*Math.abs(Math.sin(t*.7+a.ph)))*(1-.4*no);
    a.s.visible=true;a.m.opacity=op;
  }
}
if(typeof pinta3D==='function'&&!pinta3D.p29ll){
  const vp=pinta3D;
  const w=function(){lluviaTick29();return vp.apply(this,arguments)};
  w.p29ll=1;pinta3D=w;
}
if(typeof pinta3D==='function'&&!pinta3D.p29nu){
  const vp=pinta3D;
  const w=function(){nubesTick29();return vp.apply(this,arguments)};
  w.p29nu=1;pinta3D=w;
}
let res29=null;
function creaRes29(){
  if(res29||!V3||!V3.esc)return res29;
  try{
    const q=seeded(2943),cv=mkc(64,64),x=cv.getContext('2d');
    const g=x.createRadialGradient(32,32,2,32,32,32);
    g.addColorStop(0,'rgba(255,190,110,.6)');
    g.addColorStop(.55,'rgba(216,136,56,.22)');
    g.addColorStop(1,'rgba(196,104,36,0)');
    x.fillStyle=g;x.fillRect(0,0,64,64);
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const sprs=[];
    for(let i=0;i<5;i++){
      const m=new THREE.SpriteMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,depthTest:true,color:0xffa958});
      const s=new THREE.Sprite(m);s.scale.set(24,24,1);s.visible=false;
      sprs.push({s,m});
    }
    const gr=new THREE.Group();gr.frustumCulled=false;for(const a of sprs)gr.add(a.s);
    V3.esc.add(gr);
    res29={gr,sprs,ult:0,t:0};
  }catch(e){res29=null}
  return res29;
}
function resTick29(){
  const b=creaRes29();
  if(!b||!V3||!V3.cam)return;
  const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));
  b.ult=ah;b.t+=dt;
  const ns=B&&B.ns&&B.o&&B.o.noche&&!B.over?B.ns:null;
  const no=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0;
  const h=typeof hora31==='function'&&ns?hora31(ns):5;
  const vis=ns&&fue29&&fue29.length>0&&no>.35;
  const fade=cl((6.2-h)/.35,0,1);
  b.gr.visible=vis&&fade>.01;
  if(!b.gr.visible){for(const a of b.sprs){a.s.visible=false;a.m.opacity=0;}return}
  const t=b.t;
  for(let i=0;i<b.sprs.length;i++){
    const f=fue29[i];if(!f){b.sprs[i].s.visible=false;continue}
    b.sprs[i].s.position.set(f.X,f.y+.16,f.Z);
    const op=.38*no*fade*(.72+.28*Math.sin(t*2.1+i));
    b.sprs[i].s.visible=true;b.sprs[i].m.opacity=op;
  }
}
if(typeof pinta3D==='function'&&!pinta3D.p29re){
  const vp=pinta3D;
  const w=function(){resTick29();return vp.apply(this,arguments)};
  w.p29re=1;pinta3D=w;
}
/* vapor dorado del brocal del pozo al amanecer (agente 29) */
let vapor29=null;
function creaVapor29(){
  if(vapor29||!V3||!V3.esc)return vapor29;
  try{
    const q=seeded(2951),cv=mkc(64,64),x=cv.getContext('2d');
    const g=x.createRadialGradient(32,32,4,32,32,30);
    g.addColorStop(0,'rgba(255,222,136,.6)');
    g.addColorStop(.4,'rgba(238,176,90,.22)');
    g.addColorStop(1,'rgba(200,138,58,0)');
    x.fillStyle=g;x.fillRect(0,0,64,64);
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const mat=new THREE.SpriteMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,color:0xffd890});
    const N=14,ps=[];
    for(let i=0;i<N;i++)ps.push({s:new THREE.Sprite(mat),k:0,ph:q()*TAU,sp:.13+q()*.2,sv:.22+q()*.4,sz:.85+q()*1.1,wa:(q()-.5)*.06});
    const gr=new THREE.Group();gr.frustumCulled=false;V3.esc.add(gr);
    vapor29={gr,ps,mat,ult:0,t:0,q};
  }catch(e){vapor29=null}
  return vapor29;
}
function vaporTick29(){
  const b=creaVapor29();if(!b||!V3||!V3.cam)return;
  const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));
  b.ult=ah;b.t+=dt;
  const ns=B&&B.ns&&B.o&&B.o.noche&&!B.over?B.ns:null;
  let aman=false,h=null;
  if(ns){aman=ns.id==='amanece';if(typeof hora31==='function'){h=hora31(ns);aman=aman||(h>=6&&h<6.4)}}
  if(!aman){b.gr.visible=false;return}
  const T=V3.bat&&V3.bat.T;
  const X=(ns.pozo.x-B.w/2)/ME,Z=(ns.pozo.y-B.h/2)/ME,gy=T&&T.ay?T.ay(X,Z):0;
  if(!isFinite(gy)){b.gr.visible=false;return}
  b.gr.visible=true;
  const t=b.t;
  for(const p of b.ps){
    p.k=(p.k||0)+dt*(p.sp||.15);
    if(p.k>=1){p.k=0;p.ph=b.q()*TAU;}
    const k=p.k;
    const y=gy+1.05+k*(3.4+p.sv*2.2);
    const dx=Math.sin(t*.5+p.ph)*(.4+p.wa);
    const dz=Math.cos(t*.38+p.ph*1.4)*(.4+p.wa);
    const r=.55+p.sz*(.6+k*2);
    const op=(1-k)*(.5+.4*Math.sin(t*2.2+p.ph));
    p.s.position.set(X+dx,y,Z+dz);
    p.s.scale.set(r*2,r*2.4,1);
    p.s.material.opacity=op;
    p.s.visible=true;
  }
}
if(typeof pinta3D==='function'&&!pinta3D.p29v){
  const vp=pinta3D;
  const w=function(){vaporTick29();return vp.apply(this,arguments)};
  w.p29v=1;pinta3D=w;
}
/* niebla baja del alba en la noche de los pozos (agente 29) */
let niebla29=null;
function creaNiebla29(){
  if(niebla29||!V3||!V3.esc)return niebla29;
  try{
    const q=seeded(2977),cv=mkc(128,128),x=cv.getContext('2d');
    const g=x.createRadialGradient(64,64,8,64,64,62);
    g.addColorStop(0,'rgba(255,236,202,.5)');
    g.addColorStop(.5,'rgba(255,216,164,.2)');
    g.addColorStop(1,'rgba(255,200,140,0)');
    x.fillStyle=g;x.fillRect(0,0,128,128);
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const N=22,ps=[];
    for(let i=0;i<N;i++){
      const mat=new THREE.SpriteMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,color:0xffe4b0});
      const s=new THREE.Sprite(mat);
      ps.push({s,ox:(q()-.5)*48,oz:(q()-.5)*48,vx:.35+q()*.55,vz:(q()-.5)*.3,ph:q()*TAU,sz:7+q()*8,sy:2.4+q()*1.9});
    }
    const gr=new THREE.Group();gr.frustumCulled=false;V3.esc.add(gr);
    for(const p of ps)gr.add(p.s);
    niebla29={gr,ps,ult:0,t:0};
  }catch(e){niebla29=null}
  return niebla29;
}
function nieblaTick29(){
  const b=creaNiebla29();if(!b||!V3||!V3.cam)return;
  const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));
  b.ult=ah;b.t+=dt;
  const ns=B&&B.ns&&B.o&&B.o.noche&&!B.over?B.ns:null;
  let h=null;
  if(ns&&typeof hora31==='function')h=hora31(ns);
  let fuerza=0;
  if(ns&&h!=null)fuerza=cl((h-5.76)/.2,0,1)*cl((6.34-h)/.24,0,1);
  const t=b.t;
  if(!ns||fuerza<=0.001){b.gr.visible=false;return}
  const T=V3.bat&&V3.bat.T,cam=V3.cam,ca=Math.cos(.35),sa=Math.sin(.35);
  if(!T||!T.ay){b.gr.visible=false;return}
  b.gr.visible=true;
  for(let i=0;i<b.ps.length;i++){
    const p=b.ps[i];
    p.ox+=p.vx*dt;
    p.oz+=p.vz*dt;
    if(p.ox>26)p.ox-=52;else if(p.ox<-26)p.ox+=52;
    if(p.oz>26)p.oz-=52;else if(p.oz<-26)p.oz+=52;
    const dx=p.ox*ca-p.oz*sa,dz=p.ox*sa+p.oz*ca;
    const X=cam.x+dx,Z=cam.z+dz;
    const gy=T.ay(X,Z);
    if(!isFinite(gy)){p.s.visible=false;continue}
    p.s.position.set(X,gy+.65+.3*Math.sin(t*.5+p.ph),Z);
    const k=.85+.15*Math.sin(t*.7+p.ph*1.7);
    p.s.scale.set(p.sz*k*2,p.sy,1);
    p.s.material.opacity=fuerza*(.2+.1*Math.sin(t*.9+i))*(.7+.3*cl(h-5.8,0,1));
    p.s.visible=true;
  }
}
if(typeof pinta3D==='function'&&!pinta3D.p29n){
  const vp=pinta3D;
  const w=function(){nieblaTick29();return vp.apply(this,arguments)};
  w.p29n=1;pinta3D=w;
}
/* chispas rojas que saltan de las hogueras en la noche de los pozos (agente 29) */
let chispas29=null;
function creaChispas29(){
  if(chispas29&&V3&&V3.esc&&V3.esc.children.indexOf(chispas29.gr)<0)chispas29=null;
  if(chispas29||!V3||!V3.esc)return chispas29;
  try{
    const q=seeded(2987),N=95;
    const cv=mkc(32,32),x=cv.getContext('2d');
    const g=x.createRadialGradient(16,16,1,16,16,15);
    g.addColorStop(0,'rgba(255,244,206,1)');
    g.addColorStop(.35,'rgba(255,164,72,.9)');
    g.addColorStop(.7,'rgba(255,74,30,.3)');
    g.addColorStop(1,'rgba(255,44,12,0)');
    x.fillStyle=g;x.fillRect(0,0,32,32);
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const pos=new Float32Array(N*3),col=new Float32Array(N*3),ps=[];
    for(let i=0;i<N;i++){
      const vy=1.55+q()*2.5,T=(2*vy/4.6)*(.55+q()*.4);
      ps.push({fi:i%5,ph:q(),T,vx:(q()-.5)*2.1,vy,vz:(q()-.5)*2.1,rx:q()*.45,rz:q()*.45,gr:.26+q()*.3,bl:.04+q()*.08,fl:q()*TAU});
    }
    const ge=new THREE.BufferGeometry();
    ge.setAttribute('position',new THREE.BufferAttribute(pos,3));
    ge.setAttribute('color',new THREE.BufferAttribute(col,3));
    const mat=new THREE.PointsMaterial({map:tx,size:.58,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,vertexColors:true,sizeAttenuation:true});
    const pts=new THREE.Points(ge,mat);pts.frustumCulled=false;
    const gr=new THREE.Group();gr.frustumCulled=false;gr.add(pts);
    V3.esc.add(gr);
    chispas29={gr,pts,ge,pos,col,mat,ps,ult:0,t:0};
  }catch(e){chispas29=null}
  return chispas29;
}
function chispasTick29(){
  const b=creaChispas29();
  if(!b||!V3||!V3.cam)return;
  const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));
  b.ult=ah;b.t+=dt;
  const ns=B&&B.ns&&B.o&&B.o.noche&&!B.over?B.ns:null;
  const no=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0;
  const fue=ns&&fueB===B?fue29:[];
  let h=6;
  if(ns&&typeof hora31==='function')h=hora31(ns);
  const fade=cl((6.12-h)/.3,0,1);
  const vis=!!(fue&&fue.length&&no>.3&&fade>.01);
  b.gr.visible=vis;
  if(!vis){b.mat.opacity=0;return}
  b.mat.opacity=.95*Math.min(1,(no-.25)/.4)*fade;
  const t=b.t;
  for(let i=0;i<b.ps.length;i++){
    const p=b.ps[i],f=fue[p.fi%fue.length];
    p.ph+=dt/p.T;
    if(p.ph>=1)p.ph-=Math.floor(p.ph);
    const k=p.ph,tt=k*p.T,j=i*3;
    b.pos[j]=f.X+p.rx+p.vx*tt+.35*tt*tt;
    b.pos[j+1]=f.y+.55+p.vy*tt-4.6*tt*tt;
    b.pos[j+2]=f.Z+p.rz+p.vz*tt;
    const br=Math.pow(1-k,1.35)*(.72+.28*Math.sin(t*13+p.fl));
    b.col[j]=br;
    b.col[j+1]=br*p.gr;
    b.col[j+2]=br*p.bl;
  }
  b.ge.attributes.position.needsUpdate=true;
  b.ge.attributes.color.needsUpdate=true;
}
if(typeof pinta3D==='function'&&!pinta3D.p29ch){
  const vp=pinta3D;
  const w=function(){chispasTick29();return vp.apply(this,arguments)};
  w.p29ch=1;pinta3D=w;
}
/* pilares de luz dorada del alba en la noche de los pozos (agente 29) */
let pilar29=null;
function creaPilar29(){
  if(pilar29&&V3&&V3.esc&&V3.esc.children.indexOf(pilar29.gr)<0)pilar29=null;
  if(pilar29||!V3||!V3.esc)return pilar29;
  try{
    const cv=mkc(64,256),x=cv.getContext('2d');
    const g=x.createLinearGradient(0,0,0,256);
    g.addColorStop(0,'rgba(255,236,168,0)');
    g.addColorStop(.18,'rgba(255,220,120,.55)');
    g.addColorStop(.5,'rgba(255,200,90,.9)');
    g.addColorStop(.82,'rgba(255,184,74,.55)');
    g.addColorStop(1,'rgba(255,170,60,0)');
    x.fillStyle=g;x.fillRect(0,0,64,256);
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const mat=new THREE.SpriteMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,color:0xffd27a,fog:false});
    const N=4,sprs=[];
    const gr=new THREE.Group();gr.frustumCulled=false;
    for(let i=0;i<N;i++){const s=new THREE.Sprite(mat);s.visible=false;s.scale.set(14,74,1);gr.add(s);sprs.push(s)}
    V3.esc.add(gr);
    pilar29={gr,sprs,mat,ult:0,t:0};
  }catch(e){pilar29=null}
  return pilar29;
}
function pilarTick29(){
  const b=creaPilar29();
  if(!b||!V3||!V3.cam)return;
  const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));
  b.ult=ah;b.t+=dt;
  const ns=B&&B.ns&&B.o&&B.o.noche&&!B.over?B.ns:null;
  const T=V3.bat&&V3.bat.T;
  let h=5.5;
  if(ns&&typeof hora31==='function')h=hora31(ns);
  const vis=ns?cl((h-5.85)/.22,0,1)*cl((6.36-h)/.12,0,1):0;
  b.gr.visible=vis>.01;
  if(vis<=.01){for(const s of b.sprs)s.visible=false;b.mat.opacity=0;return}
  b.mat.opacity=.55*vis*(.85+.15*Math.sin(b.t*1.7));
  const targets=[];
  if(ns){
    targets.push({x:ns.pozo.x,y:ns.pozo.y});
    for(const z of ns.bar||[])targets.push({x:z.x,y:z.y});
  }
  const t=b.t;
  for(let i=0;i<b.sprs.length;i++){
    const s=b.sprs[i];
    if(i>=targets.length){s.visible=false;continue}
    const q=targets[i];
    const X=(q.x-B.w/2)/ME,Z=(q.y-B.h/2)/ME;
    const gy=T&&typeof T.ay==='function'?T.ay(X,Z):0;
    s.position.set(X,(isFinite(gy)?gy:0)+37,Z);
    s.scale.set(12+2*Math.sin(t*2+i),70+6*Math.sin(t*1.3+i),1);
    s.visible=true;
  }
}
if(typeof pinta3D==='function'&&!pinta3D.p29pi){
  const vp=pinta3D;
  const w=function(){pilarTick29();return vp.apply(this,arguments)};
  w.p29pi=1;pinta3D=w;
}
/* Vía Láctea: banda luminosa que cruza el cielo de las noches claras y se apaga al amanecer (agente 29) */
let viaLactea29=null;
function creaViaLactea29(){
  if(viaLactea29&&V3&&V3.esc&&V3.esc.children.indexOf(viaLactea29.gr)<0)viaLactea29=null;
  if(viaLactea29||!V3||!V3.esc)return viaLactea29;
  try{
    const q=seeded(2951),N=360;
    const pos=new Float32Array(N*3),dirs=[],fas=[];
    for(let i=0;i<N;i++){
      const k=i/(N-1),a=k*PI-PI/2,el=Math.sin(a)*1.05+.35,co=Math.cos(el);
      dirs.push([Math.cos(a)*co,Math.sin(el),Math.sin(a)*co]);
      fas.push(.7+q()*1.3);
      pos[i*3]=dirs[i][0]*310;pos[i*3+1]=dirs[i][1]*310+55;pos[i*3+2]=dirs[i][2]*310;
    }
    const ge=new THREE.BufferGeometry();
    ge.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const mat=new THREE.PointsMaterial({map:puntoRed(),color:0xe4eefc,size:1.35,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:false});
    const pts=new THREE.Points(ge,mat);pts.frustumCulled=false;
    const gr=new THREE.Group();gr.frustumCulled=false;gr.add(pts);
    V3.esc.add(gr);
    viaLactea29={gr,pts,ge,pos,dirs,fas,mat,ult:0};
  }catch(e){viaLactea29=null}
  return viaLactea29;
}
function viaLacteaTick29(){
  const b=creaViaLactea29();if(!b||!V3||!V3.cam)return;
  const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));b.ult=ah;
  const cam=V3.cam.position,no=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0;
  const clara=B&&B.o&&B.o.clima==='claro';
  const vis=clara&&no>.42?cl((no-.42)/.35,0,1):0;
  b.gr.visible=vis>.005;
  if(!b.gr.visible){b.mat.opacity=0;return}
  b.gr.position.set(cam.x,cam.y+48,cam.z);
  const t=ah*.001;
  for(let i=0;i<b.dirs.length;i++){
    const d=b.dirs[i];
    const fl=.55+.45*Math.sin(t*2.6+i+b.fas[i]);
    b.pos[i*3]=cam.x+d[0]*310;
    b.pos[i*3+1]=cam.y+48+d[1]*310*fl;
    b.pos[i*3+2]=cam.z+d[2]*310;
  }
  b.ge.attributes.position.needsUpdate=true;
  b.mat.opacity=vis*(.5+.4*Math.sin(t*1.4))*.85;
}
if(typeof pinta3D==='function'&&!pinta3D.p29vl){
  const vp=pinta3D;
  const w=function(){viaLacteaTick29();return vp.apply(this,arguments)};
  w.p29vl=1;pinta3D=w;
}
/* un punto sin textura se ve como un cuadrado: este es redondo y difuminado */
let PTR=null;function puntoRed(){if(PTR)return PTR;const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return PTR=new THREE.CanvasTexture(c)}
/* murciélago que cruza el cielo de la noche de los pozos y se oculta al amanecer (agente 29) */
let murci29=null;
function creaMurci29(){
  if(murci29&&V3&&V3.esc&&V3.esc.children.indexOf(murci29.gr)<0)murci29=null;
  if(murci29||!V3||!V3.esc)return murci29;
  try{
    const cv=mkc(128,64),x=cv.getContext('2d');
    x.fillStyle='#120e18';
    x.beginPath();x.ellipse(64,34,7,12,0,0,TAU);x.fill();
    x.beginPath();x.moveTo(59,24);x.lineTo(56,12);x.lineTo(64,22);x.closePath();x.fill();
    x.beginPath();x.moveTo(69,24);x.lineTo(72,12);x.lineTo(64,22);x.closePath();x.fill();
    x.beginPath();
    x.moveTo(60,30);
    x.bezierCurveTo(46,15,30,7,8,16);
    x.bezierCurveTo(21,22,25,28,23,35);
    x.bezierCurveTo(34,32,40,38,46,45);
    x.bezierCurveTo(50,40,56,40,60,42);
    x.closePath();x.fill();
    x.beginPath();
    x.moveTo(68,30);
    x.bezierCurveTo(82,15,98,7,120,16);
    x.bezierCurveTo(107,22,103,28,105,35);
    x.bezierCurveTo(94,32,88,38,82,45);
    x.bezierCurveTo(78,40,72,40,68,42);
    x.closePath();x.fill();
    const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
    const mat=new THREE.SpriteMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,color:0x2a2036,fog:false});
    const s=new THREE.Sprite(mat);s.visible=false;
    const gr=new THREE.Group();gr.frustumCulled=false;gr.add(s);
    V3.esc.add(gr);
    murci29={gr,s,mat,ult:0,t:0};
  }catch(e){murci29=null}
  return murci29;
}
function murciTick29(){
  const b=creaMurci29();if(!b||!V3||!V3.cam)return;
  const ah=performance.now(),dt=Math.min(.05,Math.max(0,(ah-(b.ult||ah))/1000));
  b.ult=ah;b.t+=dt;
  const ns=B&&B.ns&&B.o&&B.o.noche&&!B.over?B.ns:null;
  const no=V3.u&&V3.u.uNoc?V3.u.uNoc.value:0;
  let h=5,aman=true;
  if(ns){
    if(typeof hora31==='function')h=hora31(ns);
    aman=ns.id==='amanece';
  }
  const oculta=cl((5.72-h)/.32,0,1);
  const vis=!!ns&&!aman&&no>.35&&oculta>.02;
  b.gr.visible=vis;
  if(!vis){b.mat.opacity=0;return}
  const cam=V3.cam.position;
  const T=26,cy=(b.t+8)%T,k=cy/T,dir=(Math.floor((b.t+8)/T)%2===0)?1:-1;
  const X=cam.x+dir*(-34+68*k);
  const Y=cam.y+21+Math.sin(b.t*1.6)*1.3+Math.sin(b.t*.7)*.7;
  const Z=cam.z+28+Math.cos(b.t*.45)*12;
  b.s.position.set(X,Y,Z);
  const fl=.55+.45*Math.abs(Math.sin(b.t*9));
  b.s.scale.set(dir*6.6,3.6*fl,1);
  b.mat.opacity=.92*cl((no-.3)/.35,0,1)*oculta;
}
if(typeof pinta3D==='function'&&!pinta3D.p29mu){
  const vp=pinta3D;
  const w=function(){murciTick29();return vp.apply(this,arguments)};
  w.p29mu=1;pinta3D=w;
}
