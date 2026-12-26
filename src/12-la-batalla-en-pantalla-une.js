/* Lanza y Sal 3D: la batalla en pantalla. Une la simulación con las figuras, la cámara y los efectos */
const usar3D=()=>V3.ok&&V3.listo&&OPT.v3d!==false;
Object.assign(V3,{a:0,pi:0,cd:3.3,fov:60,sac:[0,0],gx:0,gy:0,libres:[]});
/* ---------- filas de huesos ---------- */
function filas0(){V3.libres=[];for(let i=V3.q.filas-1;i>=0;i--)V3.libres.push(i)}
function toma(){if(!V3.libres.length){const c=V3.cad?.shift();if(c)sueltaFig(c)}return V3.libres.length?V3.libres.pop():-1}
function sueltaFig(c){if(c.fi>=0){V3.libres.push(c.fi);const b=V3.bat;if(b&&b.en)b.en=b.en.filter(n=>n.f!=c.fi)}if(c.fq>=0)V3.libres.push(c.fq);c.fi=c.fq=-1}

/* ---------- atuendos ---------- */
const CAL3={};/* moldes por clave */
function atuendo3(k){const t=T[k],q=t.k,o={t:q.t,h:q.h,w:q.w,s:q.s,mujer:q.mujer};if(t.pr=='flecha')o.w='arco';if(t.pr=='virote')o.w='ballesta';if(t.pr=='venablo')o.dist='venablo';if(q.capa)o.capa=lin(q.capa);else if(q.b)o.capa=1;if(q.tur)o.tur=lin(q.tur);return o}
function atuendoYo(){const e=S.eq,w=g(e.arma),h=g(e.casco),d=g(e.arco);return{t:g(e.cuerpo)?.t||'tela',h:h?h.h:-1,w:w.w,s:w.big?null:g(e.escudo)?.f,dist:d?d.w:null,mujer:S.mujer?1:0,capa:[.74,.66,.54],yo:1}}
const molde3=(k,o)=>V3.tr.molde(k,d=>soldado(o,d)),moldeQ=b=>V3.tr.molde('cab'+(b?1:0),d=>caballo3({b},d));
const linC={};const lC=h=>linC[h]||(linC[h]=lin(h));
function coloresFig(f,x={}){const C=F[f]||F.libre,m=x.mujer,ba=x.barba;return{p:lC(C.c),s:x.sec||lC(C.l),fi:Math.max(0,FAI.indexOf(f[1]=='_'?'libre':f)),pi:lC(PIEL[x.piel??1]),ca:m?4:ba?(ba=='#8b857f'?3:2):1,pe:lC(x.pelo||'#2a1d18'),po:x.po??.4,se:x.se??rnd(),sa:0}}
/* crea la figura de una unidad (y su caballo) */
function crea3(u){const q={fi:toma(),fq:-1,r:nuevaR({ya:PI/2-u.a}),D:{},hp:u.hp},v=u.id||0;if(u.pl){q.o=atuendoYo();q.mk=molde3('yo'+JSON.stringify(q.o),q.o);q.c=coloresFig('jugador',{piel:S.piel??1,pelo:S.pelo,mujer:S.mujer,barba:S.mujer||S.barba===0?0:S.barba||'#3b2417',sec:lC('#a3263a'),po:.3})}
 else{const k=T[u.k].k,he=T[u.k].hero;q.o=atuendo3(u.k);q.mk=molde3('u_'+u.k,q.o);const V=VAR[v%4];q.c=coloresFig(u.f,{piel:k.piel??V.piel,mujer:k.mujer,pelo:k.pelo||['#1d1310','#2a1d18','#4a3020','#6d4a2c'][v*7%4],barba:he?k.barba:k.barba||V.barba&&(v%5==4?'#8b857f':V.barba),po:.3+rnd()*.45});if(k.tin){q.c.p=lC(k.tin);q.c.s=lC(k.tin)}}
 if(u.m||u.hor)montaQ(q,u.hor||T[u.k].k,u);tinteFila(V3.tr.d,Math.max(0,q.fi)*TW0*4,q.c);return q}
function montaQ(q,h,u){if(q.fq<0)q.fq=toma();q.rq=q.rq||nuevaR({});q.mq=moldeQ(h.b);const c=CAPA[h.co||0];q.cq=Object.assign({},q.c,{co:lC(c[0]),cr:lC(c[1]),se:rnd()});if(q.fq>=0)tinteFila(V3.tr.d,q.fq*TW0*4,q.cq);q.hd=u.hd??u.a}

/* ---------- montaje de la escena ---------- */
function monta3(o){desmonta3();preparaMundo();escena3('bat');const b={w:B.w,h:B.h,kind:B.tp=='arena'||B.tp=='instruccion'?'arena':o.kind,tp:B.tp,ar:B.tp=='arena'||B.tp=='instruccion',wall:B.wall,dec:B.dec,f:B.tp=='defensa'?'libre':B.tp=='asalto'?o.foe[0].f:'libre'},T0=B.T3||creaTerreno(b),G0=new THREE.Group;V3.bat=b;b.T=T0;b.g=G0;B.v3=b;B.T3=T0;ponLuz(o.hora,o.clima,{sue:T0.B1.sue,nubes:.42+rnd()*.2});V3.uF.uPol.value.set(...T0.B1.pol);G0.add(mallaTerreno(b,T0));siembra(b,T0,G0);b.lu=decorado(b,T0,G0);monta3Maq(b,G0);if(V3.lent>1){V3.esc.add(G0);sinHierba()}for(const m of V3.mats)m.envMapIntensity=V3.amb;V3.esc.add(G0);V3.tr.g.position.set(0,0,0);filas0();V3.cad=[];
 efectos3(b);/* luces de fuego: siempre el mismo número para no recompilar */b.pl=[];if(V3.L.noc>.25)for(let i=0;i<(V3.q.post?4:2);i++){const l=new THREE.PointLight(0xffa860,0,17,1.7);G0.add(l);b.pl.push(l)}
 b.pub3=[];if(b.pub){const n=V3.q.post?Math.min(b.pub.length,V3.cal=='alta'?120:70):26,q=b.pub.sort(()=>rnd()-.5).slice(0,n);for(const p of q){const mu=rnd()<.35,o={t:rnd()<.7?'tela':'cuero',h:rnd()<.7?0:-1,mujer:mu?1:0},fi=toma();if(fi<0)break;const c={p,fi,r:nuevaR({ya:p[3]}),mk:molde3('p'+o.t+o.h+o.mujer,o),vit:rnd()<.4?1:0,n:rnd()*6|0};tinteFila(V3.tr.d,fi*TW0*4,Object.assign(coloresFig(pick(['libre','garza','ocre','espino','salteador','libre']),{piel:RI(0,3),mujer:mu,barba:rnd()<.5?'#2a1d18':0,po:.3}),{p:lC(pick(['#8a6a4e','#a08a68','#6f5a4a','#7c4a34','#4f6a62','#b59c6c','#5d4b50']))}));b.pub3.push(c)}}
 V3.a=P.a;V3.pi=-.05;V3.cd=6;V3.fov=60;V3.t0=B.t;V3.px=null;V3.gx=V3.gy=0;V3.dgo=[];P.hd=0;P.rv=0;P.gesto='d';for(const u of B.u){u.hd=u.a;suelo3(u,0)}$('gl').hidden=false}
function desmonta3(){$('gl').hidden=true;if(!V3.bat)return;const b=V3.bat;V3.esc.remove(b.g);const comp=new Set([...Object.values(GEOM)]);b.g.traverse(o=>{if(o.isMesh){if(!comp.has(o.geometry))o.geometry.dispose();if(o.isInstancedMesh)o.dispose()}});b.pa?.m.dispose();const vivos=new Set([...(V3.fijos||[]),V3.mF[0],V3.mW,V3.mR,...Object.values(V3.mH).map(m=>m[0]),...Object.values(MBA)]);for(const m of V3.mats)if(!vivos.has(m)){for(const u of Object.values(m.userData.u||{}))if(u.value?.isTexture&&!u.value.isDataArrayTexture)u.value.dispose();m.dispose()}V3.mats=V3.mats.filter(m=>vivos.has(m));V3.bat=null;V3.cad=[];for(const[k]of V3.tr.m)if(k.startsWith('yo')){const q=V3.tr.m.get(k);for(const l of q.L){l.g.dispose();V3.tr.g.remove(l.m)}V3.tr.m.delete(k)}V3.tr.empieza();V3.tr.acaba()}

/* ---------- partículas, flechas y manchas ---------- */
function nubes3(gr,n){const g=new THREE.InstancedBufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const A=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(THREE.DynamicDrawUsage),C=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(THREE.DynamicDrawUsage);g.setAttribute('aP',A);g.setAttribute('aC',C);const Q=new THREE.InstancedBufferAttribute(new Float32Array(n),1).setUsage(THREE.DynamicDrawUsage);g.setAttribute('aG',Q);
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:V3.hojas.humo},uL:{value:new THREE.Color},fD:{value:0},fC:{value:new THREE.Color}},vertexShader:'attribute vec4 aP,aC;attribute float aG;varying vec2 v;varying vec4 c;varying float d,s0;void main(){float a=aP.w*7.3+position.z,s=sin(a),k=cos(a);vec4 p=viewMatrix*vec4(aP.xyz,1.);float z=abs(aP.w);bool f=aC.a<0.;vec2 q=f?position.xy:mat2(k,s,-s,k)*position.xy;if(f)q.y=q.y*1.6+.9;p.xy+=q*z;s0=f?1.:clamp((aP.y+q.y*z-aG)/(z*.7+.02),0.,1.);v=position.xy*.5+.5;c=aC;d=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec2 v;varying vec4 c;varying float d,s0;uniform sampler2D t;uniform vec3 uL,fC;uniform float fD;void main(){vec4 x=texture2D(t,v);if(c.a<0.){float e=smoothstep(1.,.0,length((v-vec2(.5,.35))*vec2(2.4,1.7)))*(.5+x.r*.9);float q=smoothstep(.25,.75,e-v.y*.35);gl_FragColor=vec4(mix(vec3(2.6,.55,.08),vec3(5.,2.6,.8),q)*e*1.6,e*-c.a);}else{vec3 k=c.rgb*uL;float f=1.-exp(-fD*fD*d*d);gl_FragColor=vec4(mix(k*x.r,fC,f),x.a*c.a*s0*smoothstep(.15,.9,d));}if(gl_FragColor.a<.004)discard;\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
 const q=new THREE.Mesh(g,m);q.frustumCulled=false;q.renderOrder=8;gr.add(q);return{L:[],A,C,Q,g,m,n}}
function efectos3(b){b.pa=nubes3(b.g,V3.q.part);b.pv=creaPolvoVivo3(b);
 /* flechas en vuelo y clavadas */const G1=new Geo(1);gFlecha(G1,0);const gf=G1.fin();gf.deleteAttribute('aSi');gf.deleteAttribute('aSw');gf.translate(0,0,-.72);const G2=new Geo(0);G2.loft([[-.62,.008],[0,.0105],[.68,.009]].map(q=>({p:[0,0,q[0]],a:q[1],w:pw0})),{nr:2,lin:1,ns:6,la:MU.tabla,c:[.95,.85,.7],fre:[0,1,0]});G2.loft([[.68,.012],[.72,.028],[.9,.001]].map(q=>({p:[0,0,q[0]],a:q[1]*.4,b:q[1],w:pw0})),{nr:2,lin:1,ns:5,la:MU.sillar,c:[.55,.56,.6],fre:[0,1,0]});const gv=G2.fin();gv.deleteAttribute('aSi');gv.deleteAttribute('aSw');gv.translate(0,0,-.8);for(const g of[gf]){const l=g.attributes.aLT;for(let i=0;i<l.count;i++){const c=l.getX(i);l.setX(i,c==CU.acero?MU.sillar:MU.tabla);l.setY(i,0)}}
 const mk=(ge,n)=>{const im=new THREE.InstancedMesh(ge,V3.mW,n);im.count=0;im.frustumCulled=false;im.castShadow=true;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);b.g.add(im);return im};b.fl=[mk(gf,90),mk(gv,40)];b.cl=[mk(gf,V3.q.post?260:90),mk(gv,60)];b.ic=[0,0];b.o3=new THREE.Object3D;b.en=[];b.eim=mk(gf,V3.q.post?90:36);
 /* manchas de sangre pegadas al suelo */const gm=new THREE.CircleGeometry(1,9).rotateX(-PI/2),mm=new THREE.MeshStandardMaterial({color:new THREE.Color(.075,.006,.004),roughness:.82,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});b.ma=new THREE.InstancedMesh(gm,mm,V3.q.post?170:60);b.ma.count=0;b.ma.frustumCulled=false;b.ma.receiveShadow=true;b.ma.renderOrder=1;b.g.add(b.ma);b.im=0;V3.mats.push(mm)}
const pX=x=>(x-B.w/2)/ME,pZ=y=>(y-B.h/2)/ME,pY=(x,y,h=0)=>(B.T3.alt(x,y)+h)/ME;
function parti(o){const p=V3.bat?.pa||V3.pa;if(!p)return;if(p.L.length>=p.n)p.L.shift();p.L.push(o)}
function polvo3(x,y,n,s=1,h=3){if(B?.sim||!V3.bat)return;const c=V3.bat.T.B1.pol,s0=pY(x,y,h)-.04;for(let i=0;i<n;i++)parti({s0,x:pX(x)+R(-.25,.25),y:pY(x,y,h)+rnd()*.12,z:pZ(y)+R(-.25,.25),vx:R(-.7,.7)*s,vy:R(.15,.85)*s,vz:R(-.7,.7)*s,t:0,T:R(.8,1.7)*(.7+s*.4),r:R(.14,.3)*s,g:.95*s,c,al:.34*Math.min(1.2,s),ro:rnd()});anotaPolvoVivo3(x,y,Math.min(12,n*s*.6))}
function sangre3(x,y,h,dx,dy,n){if(B.sim)return;if(!OPT.sangre)return;for(let i=0;i<n;i++)parti({x:pX(x),y:pY(x,y,h),z:pZ(y),vx:dx*R(.4,1.8)+R(-.5,.5),vy:R(.1,1.5),vz:dy*R(.4,1.8)+R(-.5,.5),gr:7,t:0,T:R(.2,.42),r:R(.012,.042),g:.1,c:[.17,.01,.008],al:.8,ro:rnd()})}
function chispa3(x,y,h,n){if(B.sim)return;for(let i=0;i<n;i++)parti({x:pX(x),y:pY(x,y,h),z:pZ(y),vx:R(-2.6,2.6),vy:R(-.6,2.6),vz:R(-2.6,2.6),gr:9,t:0,T:R(.12,.3),r:R(.008,.02),g:0,c:[14,8,3],al:1,ro:0})}
function mancha3(x,y,r){const b=V3.bat;if(!b||!OPT.sangre)return;const m=b.ma,o=b.o3,n=m.instanceMatrix.count;const e=20,s1=(B.T3.alt(x+e,y)-B.T3.alt(x-e,y))/(2*e),s2=(B.T3.alt(x,y+e)-B.T3.alt(x,y-e))/(2*e);o.position.set(pX(x),pY(x,y)+.012,pZ(y));o.rotation.set(Math.atan(s2),rnd()*6,-Math.atan(s1));o.scale.set(r*R(.035,.075),1,r*R(.025,.06));o.updateMatrix();m.setMatrixAt(b.im%n,o.matrix);b.im++;m.count=Math.min(n,b.im);m.instanceMatrix.needsUpdate=true}
/* una flecha que entra en un escudo o en un cuerpo se queda en ese hueso y se mueve con él */
function hincada3(q,fila,a,e,blo,z){const b=V3.bat;if(!b?.en||fila<0||a.q=='venablo')return;const n={f:fila,h:0,x:null,d:null};if(blo){n.h=HB.esc;n.x=[R(-.2,.2),R(-.26,.26),.02];n.d=v3.n([R(-.22,.22),R(-.3,.05),-1]);if(rnd()<.35)polvo3(e.x,e.y,1,.3,4)}else{const l=Math.hypot(a.vx,a.vy,a.vz),d=[a.vx/l,a.vz/l,a.vy/l],m=e.m||e.hor,h=m?z-44:z;n.h=h>57?HB.cab:h>36?HB.pec:h>25?HB.pel:rnd()<.5?HB.muI:HB.muD;const D=V3.tr.d,o=fila*TW0*4+n.h*12,W0=[pX(e.x)-d[0]*.03,(zU(e)+z)/ME,pZ(e.y)-d[2]*.03],T0=[D[o+3],D[o+7],D[o+11]],r=v3.s(W0,T0),ro=v=>[D[o]*v[0]+D[o+4]*v[1]+D[o+8]*v[2],D[o+1]*v[0]+D[o+5]*v[1]+D[o+9]*v[2],D[o+2]*v[0]+D[o+6]*v[1]+D[o+10]*v[2]];if(v3.l(r)>3)return;n.x=ro(r);n.d=ro(d)}b.en.push(n);if(b.en.length>b.eim.instanceMatrix.count)b.en.shift()}
function pintaHincadas(b){const D=V3.tr.d;let c=0;for(const n of b.en){const o=n.f*TW0*4+n.h*12;if(hyp(D[o],D[o+1])+Math.abs(D[o+2])<.2)continue;const ap=v=>[D[o]*v[0]+D[o+1]*v[1]+D[o+2]*v[2],D[o+4]*v[0]+D[o+5]*v[1]+D[o+6]*v[2],D[o+8]*v[0]+D[o+9]*v[1]+D[o+10]*v[2]],p=ap(n.x),d=ap(n.d);ponFlecha(b.eim,c++,p[0]+D[o+3],p[1]+D[o+7],p[2]+D[o+11],...d)}b.eim.count=c;b.eim.instanceMatrix.needsUpdate=true}
/* flecha con la punta en (x,y,z) y dirección d */
function ponFlecha(im,i,x,y,z,dx,dy,dz){const o=V3.bat.o3;o.position.set(x,y,z);o.scale.setScalar(1);o.up.set(0,1,0);o.lookAt(x+dx,y+dy,z+dz);o.updateMatrix();im.setMatrixAt(i,o.matrix)}
function clavada3(a){if(a.q=='tinaja')return arde(a.x,a.y,a.s);if(B.sim)return;const b=V3.bat,k=MANO[a.q]?1:0,im=b.cl[k],n=im.instanceMatrix.count,l=Math.hypot(a.vx,a.vy,a.vz),d=[a.vx/l,a.vz/l,a.vy/l];const id=b.ic[k]%n;B.clv=B.clv.filter(c=>c.k!=k||c.i!=id);if(a.z<=B.T3.alt(a.x,a.y)+20&&!(B.wall&&Math.abs(a.x-B.wall.x)<60))B.clv.push({x:a.x,y:a.y,q:a.q,k,i:id});ponFlecha(im,id,pX(a.x)+d[0]*.12,a.z/ME+d[1]*.12,pZ(a.y)+d[2]*.12,...d);b.ic[k]++;im.count=Math.min(n,b.ic[k]);im.instanceMatrix.needsUpdate=true;if(rnd()<.5)polvo3(a.x,a.y,2,.35,1)}
V3.paso=(r,s,q)=>{if(mode=='paseo'){if(!q&&PS.yo&&r==PS.yo.r)snd('paso',.5+Math.min(.5,s*.12));return}if(!V3.bat||!r.wx)return;if(q){if(s>3){/* al galope levanta más polvo y los cascos suenan más fuerte cuanto más cerca están */const g=cl((s-4.5)/4,0,1);polvo3(r.wx,r.wy,1,(.8+s*.06)*(1+g*.45),1+g*.55);if(g>.25&&rnd()<.5)polvo3(r.wx,r.wy,1,.65+s*.07,1.2);if(rnd()<.8)snd('casco',r.vo*(.55+.45*cl(s/9,0,1)))}}else if(s>2.4&&rnd()<.4)polvo3(r.wx,r.wy,1,.5)};
/* ---------- la carga se siente venir: polvo, temblor y cascos que crecen al acercarse (2D y 3D) ---------- */
{const v=battleTick;let cgP=0,cgD=0;
 battleTick=function(dt0){v(dt0);try{estandartesTick23(dt0)}catch(e){}if(!B||B.sim||B.over||!dt0)return;
  const v3=!!B.v3,R0=v3?1300:860;let fmax=0,vm=0,kn=0;cgD-=dt0;const d2=cgD<=0;if(d2)cgD=.075;
  for(const u of B.u){if(u.dead||u.rout||!enGalope(u))continue;const dx=cam.x-u.x,dy=cam.y-u.y,d=hyp(dx,dy)||1,k=cl(1-d/R0,0,1);if(k<=0)continue;const sp=hyp(u.vx,u.vy),hacia=cl((u.vx*dx+u.vy*dy)/(d*Math.max(1,sp)),-1,1),ac=hacia>0?.6+.4*hacia:.6+.25*hacia,prop=u.pl?.55:1,vel=u.m?cl(sp/(u.spd||1),0,1.1):cl(sp/((u.hor?.spd||1)*(v3?1.32:1)),0,1.1);kn++;
   const golpe=k*k*vel*ac*prop;if(golpe>fmax){fmax=golpe;vm=k*(.5+.5*vel)*ac*prop}
   if(d2&&!v3)polvo(u.x-Math.cos(u.a)*12,u.y,1,B.o.kind=='salar'?'#efe4d8':'#d8b490',1.25+k*.55);
   else if(d2&&v3&&k>.28&&rnd()<.35)polvo(u.x-Math.cos(u.a)*14,u.y,1,'#d8b490',1.1+k*.7)}
  if(!kn){cgP=0;return}
  /* retumbar del suelo: cuanto más cerca y más de frente, más tiembla la cámara (si no está en calma) */
  if(fmax>.02){const t=Math.min(v3?5.6:7,fmax*(v3?5.4:6.8));if(t>.4)B.shake=Math.max(B.shake,t)}
  /* redoble de cascos: ritmo y volumen suben al acercarse */
  cgP+=dt0*(2.2+fmax*3.4);
  if(cgP>=1){cgP=Math.min(cgP-1,.6);const vol=cl(vm,0,1);snd('galope',vol);if(fmax>.18)snd('casco',vol*.9)}}
}

/* ---------- sucesos de la simulación ---------- */
/* un golpe empuja el cuerpo; at: dirección mundo del atacante hacia la víctima */
function sacude3(e,dx,dy,f){if(B.sim)return;const q=e.r3;if(!q)return;const l=hyp(dx,dy)||1,X=dx/l,Zv=dy/l,ya=q.r.ya;q.r.vx+=(X*Math.cos(ya)-Zv*Math.sin(ya))*f;q.r.vz+=(X*Math.sin(ya)+Zv*Math.cos(ya))*f;if(OPT.sangre)q.c.sa=Math.min(.8,q.c.sa+.1);q.sucia=1}
function muere3(e,from){const q=e.r3||(e.r3=crea3(e));if(q.fi<0)return;const X=e.x-from.x,Z=e.y-from.y,l=hyp(X,Z)||1,ya=q.r.ya,fx=(X*Math.cos(ya)-Z*Math.sin(ya))/l,fz=(X*Math.sin(ya)+Z*Math.cos(ya))/l,mt=(e.m&&e.hh>0||e.hor)?1:0;q.c.sa=Math.min(1,q.c.sa+.45);tinteFila(V3.tr.d,q.fi*TW0*4,q.c);const c={r:q.r,o:q.o,mk:q.mk,fi:q.fi,fq:-1,D:q.D,x:e.x,y:e.y,vx:e.vx*.5+X/l*50,vy:e.vy*.5+Z/l*50,mz:e.mz||0,fijo:(e.mz||0)>90,w:q.D.w,mue:{t:0,d:Math.atan2(fx,fz)+R(-.35,.35),g:R(-.5,.5),ro:R(-1,1),p1:rnd(),p2:rnd(),p3:rnd(),y0:mt?1.02:0}};V3.cad.push(c);
 if(mt){/* caballo sin jinete */B.sue.push({x:e.x,y:e.y,vx:Math.cos(e.hd??e.a)*260,vy:Math.sin(e.hd??e.a)*260,ph:0,s3:{fi:-1,fq:q.fq,rq:q.rq,mq:q.mq},hd:e.hd??e.a,sal:e.side?1:-1});q.fq=-1}q.fi=-1;e.r3=null}
function caeCab3(e){if(B.sim)return;const q=e.r3;if(!q||q.fq<0)return;if(OPT.sangre)q.cq.sa=.6;tinteFila(V3.tr.d,q.fq*TW0*4,q.cq);V3.cad.push({r:null,rq:q.rq,mq:q.mq,fi:-1,fq:q.fq,x:e.x,y:e.y,vx:e.vx*.6,vy:e.vy*.6,mz:0,hd:e.hd??e.a,mueQ:{t:0,l:rnd()<.5?1:-1}});q.fq=-1;q.rq=null;polvo3(e.x,e.y,9,2);if(e.pl||!e.dead){q.r.gz+=.4;q.r.vz+=3}}

/* ---------- cámara ---------- */
const FW=()=>{const c=Math.cos(V3.pi);return[Math.cos(V3.a)*c,Math.sin(V3.pi),Math.sin(V3.a)*c]};
function camara3(dt){const k=x=>1-Math.exp(-dt*x),c=V3.cam,b=V3.bat;let u=P;if(P.dead){if(!B.seg||B.seg.dead)B.seg=B.u.find(q=>!q.side&&!q.dead&&!q.pl)||null;const tr=B.t-(B.tm??=B.t);if(tr>2.2&&B.seg)u=B.seg}
 const mt=u.hor||u.m,ap=u==P&&P.bow&&P.hold>0,ca=u==P&&!P.bow&&P.hold>0,vel=hyp(u.vx,u.vy)/ME,X=pX(u.x),Z=pZ(u.y),Y=pY(u.x,u.y,u.mz||0),h=(P.dead&&u==P?.9:mt?2.42:1.66);V3.px=V3.px?[V3.px[0]+(X-V3.px[0])*k(22),V3.px[1]+(Y+h-V3.px[1])*k(9),V3.px[2]+(Z-V3.px[2])*k(22)]:[X,Y+h,Z];
 const dq=(P.dead?6.2:ap?(mt?3:1.75):mt?5+vel*.09:3.05-(ca?.25:0))/uz;V3.cd+=(dq-V3.cd)*k(ap?9:5);V3.fov+=((ap?44:60+(mt?Math.min(9,vel*.8):0))*(c.aspect<.8?1.22:1)-V3.fov)*k(7);const f=FW(),rx=-Math.sin(V3.a),rz=Math.cos(V3.a),ho=(ap?.5:.44)*Math.min(1.5,V3.cd/3)*Math.min(1,c.aspect*.9),up=ap?.12:.3+V3.cd*.045;let x=V3.px[0]-f[0]*V3.cd+rx*ho,y=V3.px[1]-f[1]*V3.cd+up,z=V3.px[2]-f[2]*V3.cd+rz*ho;
 const w=B.wall;if(w){const wx=pX(w.x),s=Math.sign(V3.px[0]-wx);if((x-wx)*s<1.1&&!w.gaps.some(q=>P.y>q[0]&&P.y<q[1])&&y<WH/ME+1.6)x=wx+s*1.1}
 const suelo=b.T.ay(x,z)+.32;if(y<suelo)y=suelo;if(b.T.niv>-1e8)y=Math.max(y,b.T.niv/ME+.3);const te=OPT.temblor?B.shake*.0042:0,ga=mt&&u==P&&OPT.temblor?Math.sin((u.r3?.rq?.fa||0)*TAU)*.02*Math.min(1,vel/8):0;c.position.set(x+R(-te,te),y+R(-te,te)+ga,z+R(-te,te));c.up.set(0,1,0);c.lookAt(x+f[0]*10,y+f[1]*10,z+f[2]*10);if(Math.abs(c.fov-V3.fov)>.05){c.fov=V3.fov;c.updateProjectionMatrix()}c.updateMatrixWorld();V3.C=[x,y,z];V3.F=f}
/* a dónde apunta la mira: enemigo o suelo, en unidades de la simulación */
function mira3(max=120){const f=FW(),c=V3.C||[0,0,0],b=V3.bat;let best=max,E=null;for(const e of B.u){if(e.dead||e.side==0)continue;const X=pX(e.x)-c[0],Z=pZ(e.y)-c[2],a=f[0]*f[0]+f[2]*f[2],t=(X*f[0]+Z*f[2])/a;if(t<1||t>best)continue;const dx=X-f[0]*t,dz=Z-f[2]*t,m=e.m?.75:.42;if(dx*dx+dz*dz>m*m)continue;const y=c[1]+f[1]*t-pY(e.x,e.y,e.mz||0);if(y<-.1||y>(e.m?2.6:1.95))continue;best=t;E=e}
 let t=1;for(;t<best;t+=t<20?.5:1.5){const x=c[0]+f[0]*t,y=c[1]+f[1]*t,z=c[2]+f[2]*t;if(y<b.T.ay(x,z)){best=t;E=null;break}}const x=c[0]+f[0]*best,y=c[1]+f[1]*best,z=c[2]+f[2]*best;return{x:x*ME+B.w/2,y:z*ME+B.h/2,z:y*ME,d:best,e:E}}

/* ---------- postura de cada unidad ---------- */
let par3=0;function posa3(u,dt){const q=u.r3||(u.r3=crea3(u));if(q.fi<0){q.fi=toma();if(q.fi<0)return;tinteFila(V3.tr.d,q.fi*TW0*4,q.c)}const r=q.r,D=q.D,t=u.k?T[u.k]:null,X=pX(u.x),Z=pZ(u.y),mt=u.hor||u.m,k=x=>1-Math.exp(-dt*x);const Y=pY(u.x,u.y,u.mz||0);
 if(q.ox==null){q.ox=X;q.oz=Z;q.y=Y;q.vX=q.vZ=0}if(dt>0){q.vX+=(cl((X-q.ox)/dt,-15,15)-q.vX)*k(14);q.vZ+=(cl((Z-q.oz)/dt,-15,15)-q.vZ)*k(14);q.ox=X;q.oz=Z;q.y+=(Y-q.y)*k(16)}
 const C=V3.C,dx=X-C[0],dz=Z-C[2],dc=hyp(dx,dz),de=dx*V3.F[0]+dz*V3.F[2],ve=u.pl||de>-3||dc<7;r.wx=u.x;r.wy=u.y;r.vo=cl(1-dc/40,.03,1);if(!ve){r.fa=frac(r.fa+dt);q.h=0;return}
 const det=u.pl||V3.q.post&&dc<(V3.cal=='alta'?17:11);q.det=det;q.n=(q.n||0)+1;const lej=!det&&dc>(V3.lent>0?9:V3.q.lod)?2:0,cad=B.u.length>320?3:B.u.length>220?2:B.u.length>130?1:0;q.lej=lej;if(!u.pl&&q.n>2&&(q.n+(u.id||0))%(dc>62?3+cad:dc>34||cad&&dc>20?2+(cad&&dc>40?1:0):1)){q.da=(q.da||0)+dt;V3.tr.pon(q.mk,lej,q.fi);if(q.fq>=0&&mt)V3.tr.pon(q.mq,lej,q.fq);return}dt+=q.da||0;q.da=0;
 if(q.sucia){q.sucia=0;tinteFila(V3.tr.d,q.fi*TW0*4,q.c)}
 /* golpes: la simulación marca el estado, aquí se alarga el gesto */if(u.st!=q.st){if(u.st=='hit'&&u.at!='tiro'&&u.at!='patada'){q.qt=0;if(u.pl){r.atk=u.at=='patada'?r.atk:mt?(q.o.w=='lanza'?'p':u.gesto=='a'?'a':'q'):{alto:'a',punta:cla(q.o.w)=='lan'?'l':'p',tajo:u.gesto=='i'?'i':'d'}[u.at]||'d'}}if(u.st=='wind'&&!u.rs){const c=cla(q.o.w=='arco'||q.o.w=='ballesta'?'espada':q.o.w),z=rnd();r.atk=c=='lan'?(mt?'p':'l'):c=='pic'?'k':mt?'q':q.o.w=='hacha'||q.o.w=='maza'?(z<.5?'a':z<.8?'d':'i'):z<.4?'d':z<.68?'i':z<.88?'a':'p'}q.st=u.st}
 if(q.qt!=null){q.qt+=dt;if(q.qt>.46)q.qt=null}const vf0=mt?0:q.vX*Math.sin(r.ya)+q.vZ*Math.cos(r.ya),vs0=mt?0:q.vX*Math.cos(r.ya)-q.vZ*Math.sin(r.ya);
 const ob=PI/2-(u.pl?V3.a:u.a),da=an3(ob-r.ya),gi=mt?0:cl(da*(u.pl?22:9),-9,9);if(!mt){const o=r.ya;r.ya=an3(r.ya+da*k(u.pl?20:9));r.om+=((dt>0?an3(r.ya-o)/dt:0)-r.om)*k(10)}
 const W0=q.o.w,ran=t&&t.rng&&u.am>0,arq=W0=='arco'||W0=='ballesta',ene=u.pl?B.cerca:u.tg&&!u.tg.dead?hyp(u.tg.x-u.x,u.tg.y-u.y):1e9;
 D.vf=vf0;D.vs=vs0;D.w=W0;D.esc=q.o.s&&(u.pl?(u.es?1:0):u.es>0?1:0);D.st=u.st;D.k=0;D.q=-1;D.bl=u.blk>0;D.stu=u.stun>99?0:Math.min(1,Math.max(0,u.stun||0)*1.6);D.comb=ene<560||u.st!='idle'||B.t<0;D.ten=0;D.alt=0;D.vac=0;D.rel=0;D.bajo=0;D.espalda=0;D.pit=0;D.vit=B.over&&B.win===!u.side&&!u.pl?1:u.pl?0:0;D.tw=0;D.m=null;D.ris=0;D.muro=!u.pl&&!mt&&u.es>0&&B.grp[u.side][u.g]?.f=='muro'&&B.grp[u.side][u.g].o!='cargar'&&ene<1300;if(u.aren>0||u.pl&&B.aren>0)D.vit=1;
 if(q.qt!=null)D.q=q.qt/.27;else if(u.pl){if(u.hold>0&&!u.bow){D.k=Math.min(1.4,u.hold/.34);r.atk=mt?(W0=='lanza'?'p':u.gesto=='a'?'a':'q'):cla(W0)=='lan'?'l':u.gesto||'d'}}else if(u.st=='wind'&&!u.rs)D.k=1-cl(u.t/(u.m?.18:.4),0,1);
 if(mt&&W0=='lanza'){D.ris=u.pl?u.hold>0||q.qt!=null:ene<900&&hyp(q.vX,q.vZ)>3;if(D.ris&&!u.pl)D.k=0}
 if(u.pl&&u.bow){const w=q.o.dist;D.ten=u.hold>0?cl(u.hold/.75,.12,1):0;D.pit=V3.pi;if(w=='arco'){D.w='arco';D.esc=0}else{D.w=w;D.alt=1;D.vac=u.arr<=0||u.cd>.35&&w=='venablo';D.rel=w=='ballesta'&&u.cd>.5?1:0;if(w=='ballesta'){D.esc=0;D.ten=1}else if(u.hold>0){D.k=Math.min(1,u.hold/.4);r.atk='v'}else if(u.st=='hit'||q.qt!=null){r.atk='v'}}if(D.esc===0&&q.o.s)D.esc=0}
 else if(q.o.dist=='arco')D.espalda=1;
 if(!u.pl&&t.rng){const w1=u.st=='wind'&&u.rs;if(t.pr=='venablo'){if(u.am>0){D.w='venablo';D.alt=1;D.vac=u.cd>t.cd*.55;if(w1){D.k=1-cl(u.t/.62,0,1);r.atk='v'}else if(u.st=='hit'&&q.st=='hit'&&u.rs)r.atk='v'}}else if(u.am>0){D.ten=w1?(t.pr=='virote'?1:1-cl(u.t/.62,0,1)):t.pr=='virote'&&ene<t.rng*B.fr?.5:0;D.comb=D.comb||ene<t.rng*B.fr;D.pit=u.tg?cl((ene/ME-8)*.0042+Math.atan2(pY(u.tg.x,u.tg.y,u.tg.mz||0)-Y,ene/ME)*.7,-.6,.5):0;D.rel=t.pr=='virote'&&u.cd>.5?1:0;D.vac=u.am<=0;if(u.rs&&u.st=='hit'){D.q=-1}}if(u.rs&&t.pr!='venablo')q.qt=null}
 const d3=V3.tr.d;if(mt){if(!q.rq||q.fq<0){montaQ(q,u.hor||t.k,u);if(q.fq<0)return}const hd=PI/2-(u.hd??u.a),sp=hyp(q.vX,q.vZ),og=q.gh==null?hd:q.gh;q.gh=an3(og+an3(hd-og)*k(12));const om=dt>0?an3(q.gh-og)/dt:0;const e=26,ch=Math.sin(q.gh),cw=Math.cos(q.gh),al=(a)=>B.T3.alt(u.x+ch*a,u.y+cw*a),pt=Math.atan2(al(-e)-al(e),2*e);q.pt=(q.pt||0)+(cl(pt,-.45,.45)-(q.pt||0))*k(8);const Mh=rYXZ(q.gh,q.pt,0);gM=Mh;gP=[X,q.y,Z];fD=d3;fO=q.fq*TW0*4;q.rq.wx=u.x;q.rq.wy=u.y;q.rq.vo=r.vo;poseQ(q.rq,{s:sp,gi:om,enc:Math.max(0,u.enc||0)},dt);V3.tr.pon(q.mq,lej||det,q.fq);
  const rq=q.rq;r.ya=q.gh;D.m=1;D.vm=sp;D.tw=cl(an3(ob-q.gh),-1.75,1.75);D.vf=D.vs=0;gM=mu9(Mh,rYXZ(0,rq.sc*.45-q.pt*.6,-(rq.inc||0)*.6));gP=v3.a([X,q.y,Z],ap9(Mh,[0,rq.sP[1]-1.15,rq.sP[2]]))}
 else{gM=rYXZ(r.ya,0,0);if(t?.tam)gM=gM.map(v=>v*t.tam);gP=[X,q.y,Z]}
 D.pat=(D.pat||0)+((u.at=='patada'&&u.st=='hit'?1:0)-(D.pat||0))*k(u.at=='patada'&&u.st=='hit'?26:12);if(u.at=='patada'&&u.st=='hit'){D.q=-1;D.k=0;q.qt=null}
 if(!u.pl&&!mt&&!u.dead&&!u.rout&&u.hp>0&&u.hp<u.max*.35&&W0!='arco'&&W0!='ballesta'&&Math.hypot(vf0,vs0)<12&&!q.qt&&(u.st=='idle'||!u.st)){D.apoy23=1;D.pit=.42;D.stu=Math.max(D.stu||0,.16);D.k=0;D.q=-1;D.bl=0}
 fD=d3;fO=q.fi*TW0*4;poseH(r,D,Math.max(dt,1e-4));V3.tr.pon(q.mk,lej||det,q.fi)}
function posaCaidos(dt){for(let i=V3.cad.length-1;i>=0;i--){const c=V3.cad[i],X=pX(c.x),Z=pZ(c.y),dc=hyp(X-V3.C[0],Z-V3.C[2]),de=(X-V3.C[0])*V3.F[0]+(Z-V3.C[2])*V3.F[2];const vis=de>-3||dc<5,det=V3.q.post&&dc<9,m=c.mue||c.mueQ;if(m.t<1.7||!c.hecho){if(m.t<.7){c.x=cl(c.x+c.vx*dt,20,B.w-20);c.y=cl(c.y+c.vy*dt,20,B.h-20);const f=Math.exp(-dt*3.4);c.vx*=f;c.vy*=f}if(c.mz>0&&!c.fijo)c.mz=Math.max(0,c.mz-dt*420);const a0=m.t;m.t+=dt;if(a0<.6&&m.t>=.6){polvo3(c.x,c.y,c.mueQ?8:3,c.mueQ?1.8:.9);if(c.mue)for(let j=0;j<4;j++)mancha3(c.x+R(-18,18),c.y+R(-18,18),R(3,9))}
   const e=16,s1=Math.atan2(B.T3.alt(c.x+e,c.y)-B.T3.alt(c.x-e,c.y),2*e),s2=Math.atan2(B.T3.alt(c.x,c.y+e)-B.T3.alt(c.x,c.y-e),2*e),ya=c.mue?c.r.ya:PI/2-c.hd,ki=cl(m.t*1.6,0,1),In=mu9(rYXZ(0,-s2*ki,0),rYXZ(0,0,s1*ki));gM=mu9(In,rYXZ(ya,0,0));gP=[X,pY(c.x,c.y,c.mz),Z];fD=V3.tr.d;if(c.mue){fO=c.fi*TW0*4;c.D.mue=c.mue;c.D.m=null;c.D.vf=c.D.vs=0;c.D.k=0;c.D.q=-1;c.D.bl=0;c.D.ten=0;c.D.vit=0;poseH(c.r,c.D,Math.max(dt,1e-4))}else{fO=c.fq*TW0*4;poseQ(c.rq,{s:0,gi:0,mue:c.mueQ},Math.max(dt,1e-4))}if(m.t>=1.7)c.hecho=1}
  if(vis)V3.tr.pon(c.mue?c.mk:c.mq,det,c.mue?c.fi:c.fq)}}
function posaSueltos(dt){const L=B.cab?[...B.sue,B.cab]:B.sue;for(const h of L){if(!h.s3){const c=CAPA[h.hor.co||0];h.s3={fi:-1,fq:toma(),rq:nuevaR({}),mq:moldeQ(h.hor.b)};h.hd??=V3.a;h.vx=h.vy=0;if(h.s3.fq<0)continue;tinteFila(V3.tr.d,h.s3.fq*TW0*4,Object.assign(coloresFig('jugador',{sec:lC('#a3263a')}),{co:lC(c[0]),cr:lC(c[1])}))}const s=h.s3;if(s.fq<0)continue;const X=pX(h.x),Z=pZ(h.y);gM=rYXZ(PI/2-h.hd,0,0);gP=[X,pY(h.x,h.y),Z];fD=V3.tr.d;fO=s.fq*TW0*4;s.rq.wx=h.x;s.rq.wy=h.y;s.rq.vo=.2;poseQ(s.rq,{s:hyp(h.vx,h.vy)/ME,gi:0,pas:h==B.cab?1:0},Math.max(dt,1e-4));V3.tr.pon(s.mq,hyp(X-V3.C[0],Z-V3.C[2])<12&&V3.q.post,s.fq)}}

/* lluvia y tormenta de arena a la vista */
function clima3(b,dt){const k=B.o.clima;if(k=='lluvia'){if(!b.llu){b.llu=lluvia3();b.g.add(b.llu)}mueveLluvia(b.llu);if(rnd()<dt*1.4)snd('lluvia');const C=V3.C;for(let i=0;i<3;i++){const X=C[0]+V3.F[0]*6+R(-7,7),Z=C[2]+V3.F[2]*6+R(-7,7);parti({x:X,y:b.T.ay(X,Z)+.03,z:Z,vx:0,vy:R(.4,.9),vz:0,gr:5,t:0,T:.22,r:R(.02,.05),g:.07,c:[.6,.66,.7],al:.4,ro:rnd()})}}else if(k=='calima'&&rnd()<dt*13){const C=V3.C,F0=V3.F,d=R(3,26),l=R(-15,15),X=C[0]+F0[0]*d-F0[2]*l-6,Z=C[2]+F0[2]*d+F0[0]*l,Y=b.T.ay(X,Z);parti({s0:Y-.1,x:X,y:Y+R(.2,2.6),z:Z,vx:R(6,10),vy:R(-.1,.3),vz:R(-.8,.8),t:0,T:R(1.6,2.8),r:R(.8,1.6),g:1.7,c:b.T.B1.pol,al:R(.1,.2),ro:rnd()})}}

/* ---------- cuadro ---------- */
function batalla3D(dtR){const b=V3.bat,dt=B.dep?dtR:Math.min(.1,Math.max(0,B.t-V3.t0));V3.t0=B.t;V3.t+=dtR;B.cerca=1e9;if(!P.dead)for(const e of B.u)if(e.side&&!e.dead){const d=hyp(e.x-P.x,e.y-P.y);if(d<B.cerca)B.cerca=d}
 if(V3.libre&&!touch&&!panel&&ptr.den&&!TC.on){const m=.13,x=ptr.x/W,q=x<m?-(m-x)/m:x>1-m?(x-1+m)/m:0;V3.a=an3(V3.a+q*dtR*2.8)}camaraB(dtR);cam.x=V3.C[0]*ME+B.w/2;cam.y=V3.C[2]*ME+B.h/2;const T0=V3.tr;T0.empieza();for(const u of B.u)if(!u.dead)posa3(u,dt);posaCaidos(dt);posaSueltos(dt);pintaEst();if(b.pub3.length){par3++;for(const c of b.pub3){if((c.n+par3)%6==0||!c.h){c.h=1;gM=rYXZ(c.p[3],0,0);gP=[c.p[0],c.p[1],c.p[2]];fD=T0.d;fO=c.fi*TW0*4;poseH(c.r,{vf:0,vs:0,w:'',esc:0,k:0,q:-1,stu:0,ten:0,comb:0,vit:c.vit*(B.over?1:.5+.5*Math.sin(V3.t*.6+c.n*2)>.45?1:0)},.1)}T0.pon(c.mk,0,c.fi)}}T0.acaba();
 /* flechas */const cn=[0,0];for(const a of B.ar){if(a.q=='tinaja'){if(dt>0)vuelaT(a);continue}const k=MANO[a.q]?1:0,im=b.fl[k];if(cn[k]>=im.instanceMatrix.count)continue;const l=Math.hypot(a.vx,a.vy,a.vz);ponFlecha(im,cn[k]++,pX(a.x),a.z/ME,pZ(a.y),a.vx/l,a.vz/l,a.vy/l)}for(const k of[0,1]){b.fl[k].count=cn[k];b.fl[k].instanceMatrix.needsUpdate=true}pinta3Maq(b,dtR);{/* estandarte clavado donde has mandado formar */const m=B.mar;if(m&&m.t>B.t){if(!b.mar){b.mar=new THREE.Group;const O=new Geo(0);OBR.asta(O,lugarT(0,0,0),0,0,0,4.4);b.mar.add(mallaObra(O),bandera3(0,3.8,0,'jugador',1.2,0));b.g.add(b.mar)}b.mar.visible=true;b.mar.position.set(pX(m.x),pY(m.x,m.y)-.06,pZ(m.y));b.mar.rotation.y=PI/2-V3.a}else if(b.mar)b.mar.visible=false}pintaHincadas(b);clima3(b,dtR);
 fuego3(b,dtR);partis3(b,dtR);polvoVivo3(b,dtR);if(TC.on)siguesol(TC.x,b.T.ay(TC.x,TC.z),TC.z,cl(TC.d*.62,19,46),92);else{const pj=V3.px;siguesol(pj[0]+V3.F[0]*9,pj[1]-1,pj[2]+V3.F[2]*9,V3.cal=='alta'?19:17,78)}if(V3.post){const f=V3.post.fin.uniforms;f.hd.value=vinet;f.sat.value=.9-(P.dead?.45:0)-(P.hp<P.max*.25&&!P.dead?.2:0)}pinta3D();if(TC.on)return hudTac(dtR);if(!P.dead&&(V3.nm=(V3.nm||0)+1)%3==0)V3.obj=mira3(P.bow?110:26).e;hud3(dtR)}
function fuego3(b,dt){const L=b.lu;if(!L.length&&!b.pl.length)return;const C=V3.C,no=V3.L.noc,q=L.filter(l=>l[3]>=2).map(l=>[hyp(l[0]-C[0],l[2]-C[2]),l]).sort((a,c)=>a[0]-c[0]);for(const[d,l]of q.slice(0,14)){if(d>70||rnd()>dt*(l[3]==3?20:11))continue;const e=l[3]==3?1:.42;parti({x:l[0]+R(-.18,.18)*e,y:l[1]+R(-.05,.1),z:l[2]+R(-.18,.18)*e,vx:R(-.1,.1),vy:R(.7,1.4)*e,vz:R(-.1,.1),t:0,T:R(.35,.65),r:R(.2,.32)*e,g:-.22*e,fu:1,c:[1,1,1],al:-.8,ro:0});if(l[3]==3&&rnd()<.25)parti({x:l[0],y:l[1]+.9,z:l[2],vx:R(.1,.35),vy:R(.7,1.1),vz:R(-.1,.2),t:0,T:R(2.2,3.6),r:.25,g:.5,c:[.1,.09,.09],al:.2,ro:rnd()})}
 b.pl.forEach((l,i)=>{const f=1+.16*Math.sin(V3.t*11+i*3)+.1*Math.sin(V3.t*23+i);if(i==0&&!P.dead&&V3.px){l.position.set(V3.px[0]+Math.cos(V3.a)*.4,V3.px[1]+.7,V3.px[2]+Math.sin(V3.a)*.4);l.intensity=4.2*no*f;l.distance=13;return}const c=q[i-1];if(c){l.position.set(c[1][0],c[1][1]+.35,c[1][2]);l.intensity=(c[1][3]==3?34:15)*no*f}else l.intensity=0})}
function partis3(b,dt){const p=b.pa,A=p.A.array,C=p.C.array;let n=0;for(const o of p.L){o.t+=dt;if(o.t>=o.T)continue;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;if(o.gr)o.vy-=o.gr*dt;else if(!o.su){const f=Math.exp(-dt*1.6);o.vx*=f;o.vy*=f;o.vz*=f;o.x+=B?.wind?B.wind*dt*.012:0}const k=o.t/o.T,i=n*4;A[i]=o.x;A[i+1]=o.y;A[i+2]=o.z;A[i+3]=Math.max(.004,o.r+o.g*(o.fu?k*o.r*2:Math.sqrt(k)));C[i]=o.c[0];C[i+1]=o.c[1];C[i+2]=o.c[2];const a=o.al*(o.fu?1-k:Math.min(1,k*7)*(1-k));C[i+3]=o.fu?Math.min(-.01,a):a;p.Q.array[n]=o.s0??-1e4;n++}p.L=p.L.filter(o=>o.t<o.T);p.g.instanceCount=n;p.A.needsUpdate=p.C.needsUpdate=p.Q.needsUpdate=true;const u=p.m.uniforms,L=V3.L;u.uL.value.copy(L.luz).multiplyScalar(L.f*.23).addScalar(V3.amb*.42*(1-L.noc*.8));u.fD.value=V3.esc.fog.density;u.fC.value.copy(V3.esc.fog.color)}

/* ---------- capa 2D sobre la escena ---------- */
const vP=typeof THREE!='undefined'?new THREE.Vector3:null;
function proy(X,Y,Z){vP.set(X,Y,Z).project(V3.cam);return vP.z>1||vP.z<-1?null:[(vP.x*.5+.5)*W,(.5-vP.y*.5)*HV]}
function hud3(dt){const c=cx;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,HV);const cxm=W/2,cym=HV/2,ay=OPT.ayudas!==false,av=ay&&!REAL(),pX0=pX(P.x),pZ1=pZ(P.y);let huecoEnPantalla=false;
 for(const u of B.u){if(u.dead||u.pl)continue;const X=pX(u.x),Z=pZ(u.y),d=hyp(X-V3.C[0],Z-V3.C[2]);if(d>75)continue;const Y=(u.r3?.y??pY(u.x,u.y))+(u.m?2.75:2.02),p=proy(X,Y,Z);const wi=avisosAtaque()&&u.side&&u.tg==P&&u.st=='wind'&&!u.rs;if(!p||p[0]<-40||p[0]>W+40){if(wi&&!P.dead)arco3(c,X,Z,'rgba(226,64,48,.9)');continue}const e=cl(1.25-d/60,.42,1);if(u===B.huecoU&&B.t<B.huecoT){const hk=cl((B.huecoT-B.t)/Math.max(.08,B.huecoT-(B.huecoT0??B.huecoT-.5)),0,1);c.save();c.strokeStyle=`rgba(255,228,150,${.7+.3*hk})`;c.lineWidth=3.4;c.shadowColor='#ffcf66';c.shadowBlur=10;c.beginPath();c.ellipse(p[0],p[1]-6*e,30*e,13*e,0,0,TAU);c.stroke();c.strokeStyle='rgba(255,246,214,.95)';c.lineWidth=2.2;c.beginPath();c.ellipse(p[0],p[1]-6*e,21*e,9*e,0,-PI/2,-PI/2+TAU*hk);c.stroke();c.restore();if(ay)rotulo(c,'¡Hueco!',p[0],p[1]-26*e-(1-hk)*8,19,'#ffe6a6','rgba(34,14,24,.9)');huecoEnPantalla=true}if(u.n)rotulo(c,u.n,p[0],p[1]-8,14);else if(!u.side&&ay&&d>2.2){c.globalAlpha=cl(1.1-d/75,.2,.85);c.fillStyle=u.me?'#f3c25a':F[u.f].l;c.beginPath();c.moveTo(p[0]-5*e,p[1]-6*e);c.lineTo(p[0]+5*e,p[1]-6*e);c.lineTo(p[0],p[1]);c.fill();c.globalAlpha=1}
  if(wi){const k=1-cl(u.t/.4,0,1);c.fillStyle=`rgba(232,58,44,${.55+k*.45})`;c.beginPath();c.moveTo(p[0]-8*e,p[1]-15*e);c.lineTo(p[0]+8*e,p[1]-15*e);c.lineTo(p[0],p[1]-3*e);c.fill();if(hyp(p[0]-cxm,0)>W*.36)arco3(c,X,Z,'rgba(226,64,48,.8)')}
  if(av&&u.side&&(u==V3.obj&&d<26||u.vis>B.t)&&d<40){c.fillStyle='rgba(20,8,14,.7)';c.fillRect(p[0]-19*e,p[1]-1,38*e,5);c.fillStyle='#cf4a3e';c.fillRect(p[0]-18*e,p[1],36*e*cl(u.hp/u.max,0,1),3)}if(u.rout&&d<50){c.fillStyle='#fff6e8';c.fillRect(p[0]-1,p[1]-20*e,2,16*e);c.beginPath();c.moveTo(p[0]+1,p[1]-20*e);c.lineTo(p[0]+14*e,p[1]-15*e);c.lineTo(p[0]+1,p[1]-10*e);c.fill()}}
 for(const h of V3.dgo||[]){h.t-=dt;if(h.t>0)arco3(c,h.x,h.z,`rgba(200,30,30,${cl(h.t,0,1)*.9})`)}if(V3.dgo)V3.dgo=V3.dgo.filter(h=>h.t>0);
 if(!P.dead&&!panel){c.strokeStyle='rgba(255,248,232,.92)';c.fillStyle='rgba(255,248,232,.92)';c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=3;c.lineWidth=2;if(P.bow){const r=7+(1-cl(P.hold/.75,0,1))*17+hyp(P.vx,P.vy)*.03;c.beginPath();for(const a of[0,PI/2,PI,PI*1.5]){c.moveTo(cxm+Math.cos(a)*r,cym+Math.sin(a)*r);c.lineTo(cxm+Math.cos(a)*(r+7),cym+Math.sin(a)*(r+7))}c.stroke();c.fillRect(cxm-1.2,cym-1.2,2.4,2.4)}
  else{c.beginPath();c.arc(cxm,cym,2.3,0,TAU);c.fill();if(P.hold>0){const g0=P.gesto||'d',a={d:0,i:PI,a:-PI/2,p:PI/2}[g0],r=24,k=cl(P.hold/.7,0,1);c.strokeStyle=k>=1?'#ffd070':'rgba(255,248,232,.92)';c.lineWidth=3.4;c.beginPath();const X=cxm+Math.cos(a)*r,Y=cym+Math.sin(a)*r;c.moveTo(X+Math.cos(a+2.4)*10,Y+Math.sin(a+2.4)*10);c.lineTo(X,Y);c.lineTo(X+Math.cos(a-2.4)*10,Y+Math.sin(a-2.4)*10);c.stroke();c.lineWidth=2.4;c.beginPath();c.arc(cxm,cym,15,-PI/2,-PI/2+TAU*k);c.stroke()}if(P.blk>0){c.strokeStyle='rgba(190,226,232,.95)';c.lineWidth=3;c.beginPath();c.arc(cxm,cym,15,PI*1.18,PI*1.82);c.stroke()}}c.shadowBlur=0}
 if(!P.dead&&!panel&&B.huecoU&&B.t<B.huecoT){const hk=cl((B.huecoT-B.t)/Math.max(.08,B.huecoT-(B.huecoT0??B.huecoT-.5)),0,1);c.save();c.strokeStyle='#ffe6a6';c.shadowColor='#ffcf66';c.shadowBlur=8;c.lineWidth=4;c.beginPath();c.arc(cxm,cym,30,-PI/2,-PI/2+TAU*hk);c.stroke();c.globalAlpha=.5;c.lineWidth=1.4;c.beginPath();c.arc(cxm,cym,30,0,TAU);c.stroke();c.restore();if(ay&&!huecoEnPantalla)rotulo(c,'¡Hueco!',cxm,cym+64,19,'#ffe6a6','rgba(34,14,24,.9)')}
 if(!touch&&!V3.lk&&!V3.libre&&!panel&&!P.dead)rotulo(c,'Haz clic para mirar con el ratón',cxm,HV*.17,17);
 for(const f of B.fx){if(!f.s)continue;if(!av&&/^\d+$/.test(f.s))continue;const p=proy(pX(f.x),pY(f.x,f.y0??f.y,86+(f.z0||0))+(1-f.t)*.55,pZ(f.y0??f.y));if(!p)continue;c.globalAlpha=cl(f.t*2,0,1);rotulo(c,f.s,p[0],p[1],f.s.length>5?17:19,f.c,'rgba(34,14,24,.85)');c.globalAlpha=1}
 /* brújula de combate */if(av&&!P.dead&&B.tp!='instruccion'&&!(touch&&W<HV)){const y=touch?88:HV-26,wB=Math.min(300,W*.42);c.fillStyle='rgba(30,14,24,.5)';c.beginPath();c.roundRect(cxm-wB/2,y-8,wB,16,8);c.fill();for(const u of B.u){if(u.dead||u.pl||u.rout)continue;const a=an3(Math.atan2(u.y-P.y,u.x-P.x)-V3.a),d=hyp(u.x-P.x,u.y-P.y)/ME;if(Math.abs(a)>1.5)continue;c.fillStyle=u.side?'#e0604f':'#f3c25a';c.globalAlpha=cl(1.2-d/90,.25,1);const q=cxm+a/1.5*(wB/2-8);c.beginPath();c.arc(q,y,d<12?4:2.7,0,TAU);c.fill()}c.globalAlpha=1;c.fillStyle='rgba(255,248,232,.8)';c.fillRect(cxm-.8,y-7,1.6,14)}
 hudBatalla()}
/* señala de dónde viene el peligro alrededor de la mira */
function arco3(c,X,Z,col){const a=Math.atan2(Z-pZ(P.y),X-pX(P.x))-V3.a-PI/2,r=Math.min(W,HV)*.17;c.fillStyle=col;c.beginPath();c.arc(W/2,HV/2,r,a-.3,a+.3);c.arc(W/2,HV/2,r+9,a+.02,a-.02,true);c.fill()}
/* ratón: gira la cámara y elige la dirección del golpe */
function gira3(dx,dy,k=1){const s=(OPT.sens??1)*.0023*k*(V3.fov/60);V3.a=an3(V3.a+dx*s);V3.pi=cl(V3.pi-dy*s*.92,-.95,.8);V3.gx+=dx;V3.gy+=dy}
function gesto3(dt){const f=Math.exp(-dt*9);V3.gx*=f;V3.gy*=f;const x=V3.gx,y=V3.gy;if(Math.max(Math.abs(x),Math.abs(y))<16)return null;return Math.abs(x)>Math.abs(y)*1.15?(x>0?'d':'i'):(y<0?'a':'p')}

/* ---------- jugador en tercera persona ---------- */
function player3(u,dt){const E=B.E;u.cd-=dt;u.t-=dt;u.stun=Math.max(0,u.stun-dt);if(u.st=='hit'&&u.t<=0)u.st='idle';let kx=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0)+joy.x,ky=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0)+joy.y;let l=hyp(kx,ky);if(l>1){kx/=l;ky/=l;l=1}
 const w=g(S.eq.arma),bw=g(S.eq.arco),mt=u.hor,atk=ptr.l&&u.stun<=0,bl=(ptr.r||K.shift)&&u.stun<=0,ges=gesto3(dt),lz=w.dt=='p';if(touch)iman3(u,dt,atk||u.hold>0,bl);u.a=V3.a;
 u.blk=bl&&!atk&&u.cd<.1&&!u.bow?u.blk+dt:0;const des=u.sta<12,v=mt?mt.spd*1.32*(u.esp>0?1.3:1):u.spd*E.fp*(des?.8:1)*pesoH(u),sp=hyp(u.vx,u.vy);u.esp=Math.max(0,(u.esp||0)-dt);u.sta=Math.min(u.smax,u.sta+dt*(u.blk>0?5:u.hold>0?4:17)*(REAL()?.78:1));
 const fz=(1+S.sk.fuerza*.07+(S.prof[PROF[w.w]]||0)*.004)*corta(),ago=(des?.62:1)*malH(u),al=w.reach*E.al;u.reach0=u.reach=al;
 if(atk&&u.cd<=0&&(!u.bow||u.arr>0)){if(!u.bow){/* la dirección sale del último gesto del ratón o de hacia dónde te mueves */let q=u.gesto;if(u.hold<=0)q=ges||(kx<-.35?'i':kx>.35?'d':ky<-.35&&!mt?'a':ky>.35?'p':q=='d'?'i':'d');else if(ges&&u.hold<.34)q=ges;if(lz)q='p';else if(q=='p'&&(mt||w.w=='hacha'||w.w=='maza'))q=w.w=='hacha'||w.w=='maza'?'a':'d';u.gesto=q}
   u.hold+=dt;if(mt&&!u.bow&&lz&&sp>v*.5)for(const e of foesOf(u)){const d=hyp(e.x-u.x,e.y-u.y);if(d<(e.m?168:146)&&zD(e,u)<90&&Math.abs(adiff(Math.atan2(e.y-u.y,e.x-u.x),u.a))<.34){dmgTo(e,w.dmg*fz*(1.3+(1.5+S.sk.monta*.08)*sp/v),u,{dt:'p',rom:3});letra(e,'¡Embestida!','#a9e0dd');u.hold=0;u.cd=.8;u.st='hit';u.at='punta';u.t=u.t0=.26;u.sta-=10;B.shake=7;break}}}
 else if(!atk&&u.hold>0){const p=Math.min(u.hold,1);if(u.bow){u.arr--;const rec=bw.rec,dr=rec?1:cl(u.hold/.75,.2,1),T0=mira3(140),er=(rec?.016:.011+(1-dr)*.12)*(mt&&sp>120?2.1:1+sp*.004)*(1-S.sk.tiro*.06)/malH(u)/malH(u);tirar(u,T0.x,T0.y,bw.dmg*(.35+dr*.75)*(1+S.sk.tiro*.08+(S.prof.Tiro||0)*.004),{v:bw.vel*(.55+dr*.45),er:Math.max(.004,er),pr:bw.w=='ballesta'?'virote':bw.w=='venablo'?'venablo':'flecha',tz:T0.z});u.cd=rec||(bw.w=='venablo'?.8:.38);u.at='tiro';u.sta-=4;V3.pi+=.006}
  else{const G0=u.gesto||'d',at=G0=='p'?'punta':G0=='a'?'alto':'tajo',ll=at=='alto'&&p>=.7,hs=mt?1+.55*sp/v:1;u.at=at;
   if(at=='punta')daGolpe(u,w.dmg*(.8+p*.55)*fz*hs*ago,al*(lz?1:1.14),.62,lz?2:1,{dt:'p',dir:'p'});else if(at=='alto')daGolpe(u,w.dmg*(ll?1.55:.78+p*.6)*fz*hs*ago,al+(mt?22:0),.95,w.big?3:1,{dt:w.dt,rom:(w.rom||1)*(ll?2:1.2),alto:1,dir:'a'});else daGolpe(u,w.dmg*(.72+p*.6)*fz*hs*ago,al+(mt?22:0),w.arc,w.big?5:3,{dt:w.dt,rom:w.rom||1,dir:G0});
   u.cd=w.cd*(ll?1.25:1)*(des?1.4:1);u.sta-=w.st*(ll?1.5:1)}u.hold=0;u.st='hit';u.t=u.t0=.24}
 u.sta=Math.max(0,u.sta);/* el atropello y el choque contra picas los lleva `cargaTick` en el motor, igual que a la IA */
 if(u.stun>0){u.rv=0;return[0,0]}
 if(mt){/* caballo: W sigue la mirada; con el arma en alto, la mirada queda libre y A/D llevan las riendas */const apu=u.hold>0||u.blk>0||u.bow;u.rie=0;if(l<.12){u.rv=Math.max(0,(u.rv||0)-dt*150);u.rh=u.hd}else if(ky>.5&&Math.abs(kx)<.5){u.rv=0;u.rh=u.hd;u.fre=1}else if(apu&&!touch){u.rh=u.hd+kx*1.4;u.rv=ky<-.4?v:Math.max(u.rv||0,v*.4);u.rie=1}else{u.rh=V3.a+Math.atan2(kx,-ky);u.rv=v*l}return[0,0]}
 const c=Math.cos(V3.a),s=Math.sin(V3.a),f=-ky*(ky>0?.7:1),r=kx*.88,z=v*(u.blk>0?.5:u.hold>0?(u.bow?.45:.74):1);return[(c*f-s*r)*z,(s*f+c*r)*z]}
/* ayuda de puntería para pantallas táctiles */
function iman3(u,dt,atk,bl){if(OPT.iman===false||V3.dedo!=null&&!atk&&!bl)return;const k=x=>1-Math.exp(-dt*x);if(!u.bow){if(!atk&&!bl)return;const e=near(u,u.hor?300:210);if(e){const d=adiff(Math.atan2(e.y-u.y,e.x-u.x),V3.a);if(Math.abs(d)<1.1)V3.a=an3(V3.a+d*k(V3.dedo!=null?2.4:5.5))}return}if(u.hold<=0)return;let b=null,m=.12;for(const e of foesOf(u)){const X=pX(e.x)-V3.C[0],Z=pZ(e.y)-V3.C[2],d=hyp(X,Z);if(d>60)continue;const a=adiff(Math.atan2(Z,X),V3.a),p=Math.atan2(pY(e.x,e.y,e.mz||0)+(e.m?1.9:1.2)-V3.C[1],d)-V3.pi,q=hyp(a,p);if(q<m){m=q;b=[a,p]}}if(b){V3.a=an3(V3.a+b[0]*k(4.5));V3.pi+=b[1]*k(4.5)}}
/* inercia del caballo: gira con radio y tarda en arrancar y frenar */
function galope3(u,gx,gy,wt,dt){u.hd??=u.pl?V3.a:u.a;const c0=Math.cos(u.hd),s0=Math.sin(u.hd);let sp=u.vx*c0+u.vy*s0,V,H;const lx=u.vx-c0*sp,ly=u.vy-s0*sp;if(u.pl){V=(u.rv||0)*wt;H=u.rh??u.hd}else{V=hyp(gx,gy)*wt;H=V>1?Math.atan2(gy,gx):u.a}const da=adiff(H,u.hd),ad=Math.abs(da),quieto=V<1&&sp<30,ww=quieto?(u.pl?0:1.1):mix(3.4,1.6,cl(sp/420,0,1)),dh=cl(da*4.5,-ww,ww)*dt;u.hd=an3(u.hd+dh);if(ad>1.1)V*=.5;const ac=V>sp?(u.pl?330:300):V<sp*.5?620:260;sp+=cl(V-sp,-ac*dt,ac*dt);const f=Math.exp(-dt*6);u.vx=Math.cos(u.hd)*sp+lx*f;u.vy=Math.sin(u.hd)*sp+ly*f;if(u.pl&&u.rie)V3.a=an3(V3.a+dh)}
/* altura de los pies: terreno, rampas y adarve */
function suelo3(u,dt){const al=B.T3.alt(u.x,u.y),w=B.wall;let fl=al;if(w){const q=(u.x-w.x)*(w.def?1:-1);if(q>0&&q<92&&(u.mur||(u.zz??al)>WH-46)&&!w.gaps.some(p=>u.y>p[0]&&u.y<p[1]&&q<26)){fl=Math.max(al,WH);if(w.br=='ariete'){const g0=w.gaps[1],m=(g0[0]+g0[1])/2,z=(g0[1]-g0[0])/2+192;if(Math.abs(u.y-m)<z&&!u.mur)u.y=m+(u.y<m?-z:z)}}}if(u.zz==null||fl>=u.zz||u.zz-fl<15&&!(u.vc>0)){u.zz=fl;u.vc=0}else{u.vc=(u.vc||0)+B.E.gv*dt;u.zz-=u.vc*dt;if(u.zz<=fl){u.zz=fl;if(u.vc>170&&!u.m){u.stun=Math.max(u.stun,.18);polvo3(u.x,u.y,3,.9)}u.vc=0}}u.mz=u.zz-al}
/* los tiradores del adarve bajan cuando la muralla ya no sirve */
function bajan3(){const w=B.wall,s=w.def;let de=0,suelo=0,arr=0;for(const u of B.u){if(u.dead||u.rout)continue;if(u.side==s){if(u.mur)arr++;else suelo++}else if((u.x-w.x)*(s?1:-1)>60)de++}if(arr&&(suelo+B.rs[s].length<4||de>arr+suelo))for(const u of B.u)if(u.mur&&rnd()<.16){u.mur=0;u.x+=(s?1:-1)*34}}
/* flechas con altura real: chocan con cuerpos, muros y suelo */
function flechas3(dt,L){const g0=B.E.gv,w=B.wall,A3=B.T3,N=5,h=dt/N;for(const a of B.ar){a.vx+=B.wind*dt;for(let q=0;q<N&&!a.f;q++){const x0=a.x;a.x+=a.vx*h;a.y+=a.vy*h;a.z+=a.vz*h;a.vz-=g0*h;if(w&&!a.nw&&(x0<w.x)!=(a.x<w.x)&&a.z<WH+13&&!w.gaps.some(p=>a.y>p[0]&&a.y<p[1])){a.f=1;clavada3(a);snd('clava',vol(a));break}
   for(const e of L){if(e.side==a.s||e.dead)continue;const dx=e.x-a.x,dy=e.y-a.y;if(dx>30||dx<-30||dy>30||dy<-30)continue;const m=e.m||e.hor,z=a.z-zU(e);if(z<0||z>(m?102:71))continue;const d=hyp(dx,dy);if(d>(m&&z<62?26:12.5))continue;a.f=1;for(const z0 of L)if(z0.side==e.side&&!z0.pl&&Math.abs(z0.x-e.x)<150&&Math.abs(z0.y-e.y)<150&&rnd()<.35)z0.fl3=B.t+1.5;if(e.mur&&rnd()<.38){clavada3(a);snd('clava',vol(a));break}const o=a.by,r0=e.r3,f0=r0?r0.fi:-1,blo=e.blk>0&&(e.pl?!!e.es:e.es>0)&&Math.abs(adiff(Math.atan2(-a.vy,-a.vx),e.a))<1.25;if(a.q!='tinaja'&&r0&&!(m&&z<62))hincada3(r0,f0,a,e,blo,z);dmgTo(e,a.d,{pl:o.pl,bow:1,k:null,by:o,x:a.x-a.vx,y:a.y-a.vy,stun:0},{fle:1,dt:'p',z3:z,hz:m?(z<62?1:0):undefined,cab:o.pl?z>(m?88:57)&&d<8:undefined});efectoP(a,e);if(o.pl){B.tfle=1;V3.dio=.18}break}
   if(!a.f&&a.z<=A3.alt(a.x,a.y)){a.f=1;if(a.q=='tinaja')arde(a.x,a.y,a.s);else if(A3.agua(a.x,a.y))for(let i=0;i<4;i++)parti({x:pX(a.x),y:A3.niv/ME,z:pZ(a.y),vx:R(-.4,.4),vy:R(1,2.2),vz:R(-.4,.4),gr:8,t:0,T:R(.3,.5),r:R(.03,.07),g:.1,c:[.7,.8,.82],al:.6,ro:rnd()});else clavada3(a)}}}}
/* montar y desmontar conservan el mismo caballo en pantalla */
function baja3(u){const q=u.r3,h=B.cab;h.hd=u.hd??u.a;h.vx=h.vy=0;if(q&&q.fq>=0){h.s3={fi:-1,fq:q.fq,rq:q.rq,mq:q.mq};q.fq=-1;q.rq=null}u.x+=Math.sin(h.hd)*42;u.y-=Math.cos(h.hd)*42;u.zz=null}
function sube3(u,h){const q=u.r3;u.x=h.x;u.y=h.y;u.hd=h.hd??u.a;u.rh=u.hd;u.rv=0;u.vx=u.vy=0;if(q&&h.s3){q.fq=h.s3.fq;q.rq=h.s3.rq;q.mq=h.s3.mq;q.gh=null}u.zz=null}

/* ---------- ratón capturado ---------- */
function pideRaton(clic){if(touch||!(B?.v3||mode=='paseo')||V3.libre||document.pointerLockElement==cv)return;const f=()=>{if(clic&&performance.now()-(V3.tLk||-9e9)>1700)V3.libre=true};V3.nega=f;try{const p=cv.requestPointerLock?.();if(!cv.requestPointerLock)f();else p?.catch?.(f)}catch{f()}}
function sueltaRaton(){try{if(document.pointerLockElement)document.exitPointerLock()}catch{}}
document.addEventListener('pointerlockerror',()=>V3.nega?.());
document.addEventListener('pointerlockchange',()=>{const q=document.pointerLockElement==cv;if(!q&&V3.lk){V3.tLk=performance.now();if(mode=='batalla'&&B?.v3&&!panel&&!TC.on&&!(B.over&&B.over<1))X.pausa();else if(mode=='paseo'&&!panel)menuPaseo()}V3.lk=q;ptr.l=ptr.r=false});

/* ---------- arranque y ritmo ---------- */
/* compila los materiales y prepara figuras durante la carga, para que la primera batalla no dé tirones */
async function calienta3(av){preparaMundo();envDia();ponLuz(10,'claro');av(.1);await espera0();const ks=Object.keys(T);let n=0;for(const k of V3.q.post?['infante','arquero','guardia','jinete','coraza','leva','bandido','piquero']:['infante','arquero','leva','bandido']){molde3('u_'+k,atuendo3(k));if(T[k].m)moldeQ(T[k].k.b);av(.1+.4*++n/8);await espera0()}V3.listo=true;/* mapa y portada quedan montados y sus materiales compilados antes de empezar */const pre=async(g,p)=>{g.visible=true;try{if(V3.post)V3.r.setRenderTarget(V3.post.A);await Promise.race([V3.r.compileAsync(V3.esc,V3.cam),new Promise(r=>setTimeout(r,7000))])}catch(e){console.warn(e)}V3.r.setRenderTarget(null);g.visible=false;av(p);await espera0()};try{fotoTropa('infante','jugador',112,112);await espera0();fotoTropa('jinete','jugador',112,112);for(const k in FT3)delete FT3[k]}catch(e){console.warn(e)}await espera0();montaPortada();av(.62);await espera0();await pre(M3.t.g,.74);montaMapa();av(.84);await espera0();await pre(M3.g,1)}
/* baja o sube la resolución interna según el tiempo por cuadro */
const sinHierba=()=>V3.esc.traverse(o=>{if(o.isInstancedMesh&&(o.material==V3.mH.hierba[0]||o.material==V3.mH.hierba))o.visible=false});
let rT=0,rN=0,rS=0;function ritmo3(real){if(panel||real>.4)return;rT+=real;rN++;if(rT<1.2)return;const m=rT/rN;rT=rN=0;const e0=V3.escala;if(m>.0265){V3.escala=Math.max(.5,e0*(m>.04?.8:.9));/* si ni así llega, segundo escalón: menos sombras, sin hierba y batallas algo menores */if(e0<=.52&&m>.034&&(V3.apu=(V3.apu||0)+1)>1&&(V3.lent||0)<2){V3.lent=(V3.lent||0)+1;V3.apu=0;if(V3.lent>1)sinHierba()}}else if(m<.0178&&e0<1&&++rS>4){rS=0;V3.escala=Math.min(1,e0*1.08)}if(Math.abs(V3.escala-e0)>.01)tam3D()}

/* ---------- polvo vivo: se acumula donde se pelea y se queda flotando; en calidad baja, menos cantidad ---------- */
const PV3={cel:110,N:128};
function calPolvoVivo(){const c=(typeof OPT!='undefined'&&OPT.cal&&OPT.cal!='auto')?OPT.cal:(V3&&V3.cal)||'media';return c=='baja'?{n:40,v:.38}:c=='media'?{n:80,v:.68}:{n:120,v:1}}
function creaPolvoVivo3(b){const p=nubes3(b.g,PV3.N);p.gw=Math.max(1,Math.ceil(b.w/PV3.cel));p.gh=Math.max(1,Math.ceil(b.h/PV3.cel));p.heat=new Float32Array(p.gw*p.gh);p.acc=0;p.tot=0;V3.mats.push(p.m);return p}
function anotaPolvoVivo3(x,y,h){const p=V3.bat?.pv;if(!p||!(h>0))return;const i=cl(Math.floor(x/PV3.cel),0,p.gw-1),j=cl(Math.floor(y/PV3.cel),0,p.gh-1);p.heat[j*p.gw+i]=Math.min(28,p.heat[j*p.gw+i]+h)}
function nacePolvoVivo3(b,p,q,cam){
 const gw=p.gw,gh=p.gh,h=p.heat,cel=PV3.cel;let tot=0;
 for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const v=h[j*gw+i];if(v<.12)continue;const dx=pX((i+.5)*cel)-cam[0],dz=pZ((j+.5)*cel)-cam[2];tot+=v*(1+2.2/(1+(dx*dx+dz*dz)*.018))}
 if(tot<=0)return;
 let r=rnd()*tot,bi=0,bj=0,buscar=1;
 for(let j=0;j<gh&&buscar;j++)for(let i=0;i<gw;i++){const v=h[j*gw+i];if(v<.12)continue;const dx=pX((i+.5)*cel)-cam[0],dz=pZ((j+.5)*cel)-cam[2];r-=v*(1+2.2/(1+(dx*dx+dz*dz)*.018));if(r<=0){bi=i;bj=j;buscar=0;break}}
 const x=cl((bi+.1+rnd()*.8)*cel,10,b.w-10),y=cl((bj+.1+rnd()*.8)*cel,10,b.h-10),gy=pY(x,y),pol=b.T.B1.pol,r0=R(.3,.62);
 p.L.push({x:pX(x)+R(-12,12)/ME,y:gy+R(.12,.58),z:pZ(y)+R(-12,12)/ME,s0:gy-.08,r:r0,r1:r0*R(1.9,3.1),a:R(.11,.19),T:R(16,30),t:0,vx:R(-.07,.07),vy:R(.012,.045),vz:R(-.07,.07),ph:R(0,TAU),c:[cl(pol[0]*R(.94,1.08),0,1),cl(pol[1]*R(.94,1.08),0,1),cl(pol[2]*R(.94,1.08),0,1)]});
}
function polvoVivo3(b,dtR){
 const p=b.pv;if(!p)return;const dt=Math.min(.1,Math.max(0,dtR)),q=calPolvoVivo(),h=p.heat,gw=p.gw,gh=p.gh,cel=PV3.cel;
 const dec=Math.exp(-dt/12);let tot=0;
 for(let k=0;k<h.length;k++){const v=h[k]*dec;h[k]=v;tot+=v}
 if(B?.u&&dt>0)for(const u of B.u){if(u.dead||u.rout)continue;const pelea=u.st=='wind'||u.st=='hit'||u.blk>0||u.stun>0;if(!pelea)continue;const w=(u.rs ? .12 : 1)*(u.stun>0 ? .65 : 1)*(u.blk>0 ? .8 : 1),i=cl(Math.floor(u.x/cel),0,gw-1),j=cl(Math.floor(u.y/cel),0,gh-1),k=j*gw+i,nv=Math.min(30,h[k]+dt*8*w);tot+=nv-h[k];h[k]=nv}
 p.tot=tot;
 if(dt>0&&tot>.7){p.acc+=dt*(2.1+Math.min(11,tot*.13))*q.v;const cam=V3.C||[0,0,0];let ns=0;while(p.acc>=1&&ns<4){p.acc-=1;ns++;if(p.L.length<Math.min(p.n,q.n))nacePolvoVivo3(b,p,q,cam)}if(p.acc>2)p.acc=2}else if(p.acc>0)p.acc=Math.max(0,p.acc-dt*q.v);
 const A=p.A.array,C=p.C.array,Q=p.Q.array;let n=0;
 for(const o of p.L){
  o.t+=dt;if(o.t>=o.T)continue;
  o.x+=(o.vx+(B?.wind||0)*.012)*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;
  const crece=1-Math.exp(-o.t*.62),r=o.r+(o.r1-o.r)*crece,ai=Math.min(1,o.t/1.5),ao=cl((o.T-o.t)/(o.T*.3),0,1),a=o.a*ai*ao*(.88+.12*Math.sin(o.ph+o.t*.8)),i=n*4;
  A[i]=o.x;A[i+1]=o.y+Math.sin(o.ph+o.t*.5)*.045;A[i+2]=o.z;A[i+3]=Math.max(.004,r);
  C[i]=o.c[0];C[i+1]=o.c[1];C[i+2]=o.c[2];C[i+3]=a;Q[n]=o.s0;n++;
}
  p.L=p.L.filter(o=>o.t<o.T);p.g.instanceCount=n;p.A.needsUpdate=p.C.needsUpdate=p.Q.needsUpdate=true;
  const u=p.m.uniforms,L=V3.L;u.uL.value.copy(L.luz).multiplyScalar(L.f*.23).addScalar(V3.amb*.42*(1-L.noc*.8));u.fD.value=V3.esc.fog.density;u.fC.value.copy(V3.esc.fog.color);
}
/* fuego de la noche de los pozos (agente 23) */
function cal23(){const c=(typeof OPT!=='undefined'&&OPT.cal&&OPT.cal!=='auto')?OPT.cal:(V3&&V3.cal)||'media';return c}
function fuego23(dt){
  if(!B||B.sim||!B.ns||B.over||!V3.bat) return;
  const b=V3.bat,p=b.pa;
  if(!p) return;
  const cal=cal23(),low=cal==='baja',fac=low?.5:1;
  if(dt>0){
    for(const u of B.u){
      if(u.dead||u.rout||u.side!==1) continue;
      u._t23=(u._t23||0)-dt;
      if(u._t23>0) continue;
      u._t23=(low?.22:.12)+rnd()*.08;
      const n=low?1:2;
      for(let i=0;i<n;i++) parti({x:pX(u.x)+R(-.04,.04),y:pY(u.x,u.y,1.15)+R(0,.12),z:pZ(u.y)+R(-.04,.04),vx:R(-.12,.12),vy:R(.55,1.1),vz:R(-.12,.12),t:0,T:R(.28,.5),r:R(.09,.15),g:-.16,fu:1,c:[1,1,1],al:-.75,ro:0});
      if(rnd()<.3*fac) parti({x:pX(u.x)+R(-.06,.06),y:pY(u.x,u.y,1.3)+R(0,.15),z:pZ(u.y)+R(-.06,.06),vx:R(-.18,.18),vy:R(.35,.7),vz:R(-.18,.18),t:0,T:R(1,2),r:.16,g:.35,c:[.12,.1,.1],al:.18,ro:rnd()});
      if(rnd()<(low?.05:.12)) chispa3(u.x,u.y,1.25,low?1:2);
    }
    const F23=B.ns.tor23;
    if(F23&&F23.length){
      for(const f of F23){
        f.t+=dt;
        if(f.t<f.T){
          f._a=(f._a||0)+dt*(low?6:12);
          let gl=0;
          while(f._a>=1&&gl<3){f._a-=1;gl++;
            parti({x:pX(f.x)+R(-.06,.06),y:pY(f.x,f.y,.06)+R(0,.1),z:pZ(f.y)+R(-.06,.06),vx:R(-.08,.08),vy:R(.45,.9),vz:R(-.08,.08),t:0,T:R(.24,.44),r:R(.1,.16),g:-.1,fu:1,c:[1,1,1],al:-.72,ro:0});
          }
          if(rnd()<dt*(low?2.5:5)) chispa3(f.x,f.y,.22,1);
          if(rnd()<dt*.8*fac) parti({x:pX(f.x)+R(-.05,.05),y:pY(f.x,f.y,.5)+R(0,.12),z:pZ(f.y)+R(-.05,.05),vx:R(-.15,.15),vy:R(.4,.8),vz:R(-.15,.15),t:0,T:R(1.1,2),r:.18,g:.3,c:[.1,.09,.09],al:.17,ro:rnd()});
        } else if(!f.smoked){
          f.smoked=1;
          for(let i=0;i<(low?4:6);i++) parti({x:pX(f.x)+R(-.1,.1),y:pY(f.x,f.y,.2)+R(0,.18),z:pZ(f.y)+R(-.1,.1),vx:R(-.15,.15),vy:R(.7,1.5),vz:R(-.15,.15),t:0,T:R(1.8,3.2),r:R(.24,.4),g:.42,c:[.13,.115,.11],al:.28,ro:rnd()});
        }
      }
      B.ns.tor23=F23.filter(f=>f.t<f.T+2.4);
    }
  }
  for(const z of B.ns.bar){
    if(!z.perdido){z._a23=0;z._burn23=0;z._humo23=0;continue}
    if(!z._humo23){z._humo23=1;try{aviso('El humo de '+z.n+' se ve desde lejos')}catch(e){}}
    z._a23=(z._a23||0)+dt*(low?6:12)*fac;
    let guard=0;
    while(z._a23>=1&&guard<4){z._a23-=1;guard++;
      parti({x:pX(z.x)+R(-1.2,1.2),y:pY(z.x,z.y,.2)+R(0,1.2),z:pZ(z.y)+R(-1.2,1.2),vx:R(-.25,.25),vy:R(.15,.55),vz:R(-.25,.25),t:0,T:R(2.5,5),r:R(.35,.7),g:-.08,c:[.11,.095,.09],al:.12,ro:rnd()});
      if(rnd()<.45)parti({x:pX(z.x)+R(-.8,.8),y:pY(z.x,z.y,.4)+R(.3,1),z:pZ(z.y)+R(-.8,.8),vx:R(-.5,.5),vy:R(.4,.9),vz:R(-.5,.5),t:0,T:R(1,2.2),r:R(.18,.35),g:.35,c:[.22,.2,.18],al:.28,ro:rnd()});
    }
  }
}
/* (agent 23 estandartes) */
function caeEstandarte23(e){
  if(!B||!e) return;
  B.estCaidos=B.estCaidos||[];
  const item={x:e.x,y:e.y,side:e.side,f:e.f||'libre',mesh:null,picked:false};
  if(!B.sim && V3.bat){
    const b=V3.bat;
    const g0=new THREE.Group;
    const O=new Geo(0);
    OBR.asta(O,lugarT(0,0,0),0,0,0,3.5);
    g0.add(mallaObra(O),bandera3(0,3,0,item.f,.9,0));
    g0.position.set(pX(e.x),pY(e.x,e.y),pZ(e.y));
    g0.rotation.set(1.2,0,0);
    b.g.add(g0);
    item.mesh=g0;
  }
  B.estCaidos.push(item);
}
function estandartesTick23(dt){
  if(!B||B.over) return;
  const drops=B.estCaidos; if(!drops||!drops.length) return;
  for(const d of drops){
    if(d.picked) continue;
    let best=null,bd=1e9;
    for(const u of B.u){
      if(u.dead||u.rout||u.side!==d.side) continue;
      if(u._est23) continue;
      if(u.k&&T[u.k]&&T[u.k].con=='mando') continue;
      const dist=hyp(u.x-d.x,u.y-d.y);
      if(dist<90 && dist<bd){ bd=dist; best=u; }
    }
    if(best){
      d.picked=true;
      d.carrier=best;
      best._est23=true;
      best._estF=d.f;
      if(d.mesh && V3.bat){ try{V3.bat.g.remove(d.mesh)}catch(e){} d.mesh=null; }
      B.mor[best.side]=Math.min(110,(B.mor[best.side]||0)+6);
      if(!B.sim){ try{letra(best,'¡Estandarte alzado!','#ffe2a0')}catch(e){}; try{aviso(best.side?'Recogen su estandarte':'¡Recogen el estandarte!')}catch(e){} }
    }
  }
}
function pintaEst23(){
  const b=V3.bat; if(!b||!B) return;
  for(const u of B.u){
    if(u.dead||u.pl||!u._est23) continue;
    if(!u.est3){
      const g0=new THREE.Group,O=new Geo(0);
      OBR.asta(O,lugarT(0,0,0),0,0,0,3.5);
      g0.add(mallaObra(O),bandera3(0,3,0,u._estF||u.f,.9,0));
      b.g.add(u.est3=g0);
      (b.ests=b.ests||[]).push(u);
    }
    const a=PI/2-u.a,c=Math.cos(a),s=Math.sin(a);
    u.est3.visible=!(u.r3&&u.r3.fi<0);
    u.est3.position.set(pX(u.x)-s*.32,pY(u.x,u.y,u.mz||0)+.02,pZ(u.y)-c*.32);
    u.est3.rotation.set(.05,PI/2-(TC.on?TC.a:V3.a),0);
  }
}
{const v=pintaEst;pintaEst=function(){v();try{pintaEst23()}catch(e){}};}
function sueltaAntorcha23(e){
  if(!B||B.sim||!B.ns||!e||B.over||e.side!==1) return;
  const ns=B.ns;
  ns.tor23=ns.tor23||[];
  if(ns.tor23.length>=20) ns.tor23.shift();
  ns.tor23.push({x:e.x,y:e.y,t:0,T:cal23()==='baja'?2.1:3.3,smoked:0});
}
{const v=die;die=function(e,from){const was=e&&e.dead;const r=v(e,from);try{if(!was && e && e.dead && B){if(e.side===1)sueltaAntorcha23(e);if(((e.k&&T[e.k]&&T[e.k].con=='mando')||e._est23)){if(e._est23)e._est23=false;caeEstandarte23(e,from);}}}catch(err){}return r;};}
const batalla3D23=batalla3D;
batalla3D=function(dtR){try{fuego23(Math.min(.1,Math.max(0,dtR||0)))}catch(e){}try{vicTick23(dtR)}catch(e){}return batalla3D23(dtR)};
/* (agent 23 gritos) */
const GRIT23={
  grito:['¡A ellos!','¡Santiago!','¡Adelante!','¡No pasarán!','¡Cierren filas!','¡Por el rey!'],
  lloro:['¡Ay!','¡Me han herido!','¡Dios mío!','¡Mi madre!','¡No puedo más!'],
  huida:['¡Huyamos!','¡Retirada!','¡Nos matan!','¡Sálvese quien pueda!']
};
let grC23=0,grT23=0;
function grita23(e,tipo){
  if(!B||B.sim||B.over||!e)return;
  if(grC23>0)return;
  const low=cal23()==='baja';
  if(low&&rnd()<.5)return;
  const L=GRIT23[tipo];
  if(!L||!L.length)return;
  grC23=low?1:.45;
  const col=tipo=='grito'?'#ffe3a3':tipo=='huida'?'#d8d2c8':'#ffc4b0';
  try{letra(e,L[(rnd()*L.length)|0],col)}catch(err){}
}
function gritosTick23(dt){
  if(!B||B.sim||B.over||!dt)return;
  if(grC23>0)grC23=Math.max(0,grC23-dt);
  grT23-=dt;
  if(grC23>0)return;
  for(const u of B.u){
    if(u.rout&&!u._gr23){u._gr23=1;grita23(u,'huida');return}
  }
  if(grT23>0)return;
  grT23=rnd()<.5?.9:1.8;
  const L=B.u.filter(u=>!u.dead&&!u.rout);
  if(L.length)grita23(L[(rnd()*L.length)|0],'grito');
}
{const v=die;die=function(e,from){const r=v(e,from);try{if(e&&e.dead&&B&&!B.over&&B.t-(e._grT||-9)>.6){e._grT=B.t;grita23(e,'lloro')}}catch(err){}return r;};}
{const v=battleTick;battleTick=function(dt){v(dt);try{gritosTick23(dt)}catch(e){}};}

/* (agent 23 rachas) cuando el jugador derriba a varios enemigos seguidos, sus tropas lo vitorean y sube la moral */
const RACHA23={ventana:8,min:3,morMax:14};
const VITOR23=['¡Va por ti, capitán!','¡Así se hace!','¡Bien herido!','¡Eso es valor!','¡Duro con ellos!','¡Honra a los tuyos!'];
function anotaRacha23(e){
  if(!B||B.sim||B.over||!e)return;
  const r=B.r23||(B.r23={n:0,t:-99});
  const t=B.t||0;
  if(t-r.t>RACHA23.ventana)r.n=0;
  r.t=t;r.n++;
  if(r.n<RACHA23.min||r.n%RACHA23.min!==0)return;
  const sube=Math.min(RACHA23.morMax,6+r.n);
  B.mor[0]=Math.min(110,(B.mor[0]||0)+sube);
  const lado=P?.side||0,origen=P&&!P.dead?P:e,R0=700*(B.E?.fd||1),cerca=[];
  for(const u of B.u){
    if(u.dead||u.rout||u.pl||u.side!==lado)continue;
    if(hyp(u.x-origen.x,u.y-origen.y)>R0)continue;
    cerca.push(u);
  }
  const cuantos=cal23()==='baja'?2:3;
  for(let k=0;k<cuantos&&cerca.length;k++){
    const u=cerca.splice((rnd()*cerca.length)|0,1)[0];
    u.mie=(u.mie||0)-3;
    try{letra(u,VITOR23[(rnd()*VITOR23.length)|0],'#ffe2a0')}catch(err){}
  }
  try{aviso(r.n>=6?'¡La tropa enloquece contigo! Moral por las nubes':'¡Te vitorean! Sube la moral')}catch(err){}
  try{snd('clamor',.28+.04*Math.min(6,r.n))}catch(err){}
}
{const v=die;die=function(e,from){const antes=e&&e.dead;const r=v(e,from);try{
  if(!antes&&e&&e.dead&&from&&from.pl&&B&&!B.sim&&!B.over&&e.side&&(!P||e.side!==P.side))anotaRacha23(e);
}catch(err){}return r;};}

const CAIDO23=['¡Cayó su caudillo!','¡Sin jefe!','¡Desfallecen!','¡Se rinden!'];
function caeCaudillo23(e){
  if(!B||B.sim||B.over||!e||e.pl||!e.k||!T[e.k])return;
  const t=T[e.k];
  if(!t.jefe&&!t.hero)return;
  if(B._cap23)return;
  B._cap23=1;
  const s=e.side,lado=P?P.side:e.side===0?1:0;
  B.mor[s]=Math.max(0,(B.mor[s]||0)-18);
  B.mor[lado]=Math.min(110,(B.mor[lado]||0)+10);
  const R0=620*(B.E?.fd||1),low=cal23()==='baja',tuyos=[],enem=[];
  for(const u of B.u){
    if(u.dead)continue;
    const d=hyp(u.x-e.x,u.y-e.y);
    if(u.side===s&&!u.rout&&d<R0)enem.push(u);
    else if(u.side!==s&&!u.rout&&!u.pl&&d<R0)tuyos.push(u);
  }
  const cuantos=low?2:3;
  for(let k=0;k<cuantos&&tuyos.length;k++){
    const u=tuyos.splice((rnd()*tuyos.length)|0,1)[0];
    try{letra(u,CAIDO23[(rnd()*CAIDO23.length)|0],'#ffe2a0')}catch(err){}
  }
  for(const u of enem){
    u.mie=(u.mie||0)+6;
    if(B.mor[s]<42&&enem.length&&rnd()<(low?.16:.28)){try{huye(u)}catch(err){}}
  }
  try{aviso(s===0?'¡Cae vuestro caudillo! La tropa flaquea':'¡Cae el caudillo enemigo! Su tropa se descorazona')}catch(err){}
  try{snd(s===0?'cae':'cuerno',s===0?.7:.55)}catch(err){}
  try{if(s!==0)snd('clamor',.32)}catch(err){}
}
{const v=die;die=function(e,from){const antes=e&&e.dead;const r=v(e,from);try{
  if(!antes&&e&&e.dead&&B&&!B.sim&&!B.over)caeCaudillo23(e);
}catch(err){}return r;};}

/* (agent 23 victoria) al acabar en victoria, los tuyos alzan las armas, saltan entre polvo y clamor */
const VICG23=['¡Victoria!','¡El Cruce resiste!','¡Les hemos ganado!','¡A ellos les dimos!','¡Salve el alba!','¡Aún estamos en pie!'];
let vic23=0;
function saltaVictoria23(){
  if(!B||!B.ns||vic23)return;
  vic23=1;
  try{snd('clamor',.55)}catch(e){}
  const low=cal23()==='baja';
  for(const u of B.u){
    if(u.side||u.dead||u.rout)continue;
    const fl=B.T3?B.T3.alt(u.x,u.y):0;
    u.zz=fl+300;u.vc=0;
    if(rnd()<(low?.35:.6))try{letra(u,VICG23[(rnd()*VICG23.length)|0],'#ffe2a0')}catch(e){}
    polvo3(u.x,u.y,low?2:5,1,1);
  }
  try{aviso('¡Victoria! El Cruce resiste')}catch(e){}
}
function vicTick23(dt){
  if(!vic23||!B||B.sim||!B.ns||B.over<=0)return;
  const ahora=B.t||0,low=cal23()==='baja';
  for(const u of B.u){
    if(u.side||u.dead||u.rout)continue;
    if(!u._vjt23||ahora-(u._vjt23||-9)>1.5){
      u._vjt23=ahora;
      const fl=B.T3?B.T3.alt(u.x,u.y):0;
      u.zz=fl+260;u.vc=0;
      if(rnd()<(low?.3:.5))try{letra(u,VICG23[(rnd()*VICG23.length)|0],'#ffe2a0')}catch(e){}
      polvo3(u.x,u.y,low?2:4,1,1);
    }
  }
}
{const v=endBattle;endBattle=function(w,f){try{if(w&&B)saltaVictoria23()}catch(e){}return v(w,f)};}

/* (agent 23 actos) al empezar cada acto suena el cuerno y los tuyos alzan las armas un instante con el letrero del acto */
const ALZ23={antorchas:'¡Antorchas!',muro:'¡Firmes en el muro!',barrios:'¡Por los barrios!',capitan:'¡Al capitán!',amanece:'¡Aguantad! ¡Amanece!'};
let alzaT23=0;
function alzaArmas23(id,ns){
  if(!B||!ns||B.ns!==ns||B.sim||B.over)return;
  if(ns._alz23===id)return;
  ns._alz23=id;
  const low=cal23()==='baja';
  try{snd('cuerno',id==='amanece'?.7:.6)}catch(e){}
  try{B.aren=Math.max(B.aren||0,1.5)}catch(e){}
  const todos=[];
  for(const u of B.u){
    if(u.dead||u.side||u.rout)continue;
    u.aren=1.5;
    todos.push(u);
  }
  const cuantos=Math.min(todos.length,low?2:4);
  for(let i=0;i<cuantos;i++){
    const u=todos[Math.floor(i*todos.length/cuantos)];
    if(!u)continue;
    try{letra(u,ALZ23[id]||'¡Firmes!','#ffe2a0')}catch(e){}
  }
  alzaT23=1.6;
}
{const v=battleTick;battleTick=function(dt){v(dt);
  if(alzaT23>0&&B&&dt){
    alzaT23-=dt;
    for(const u of B.u)if(u.aren>0)u.aren=Math.max(0,u.aren-dt);
  }
};}
addEventListener('load',()=>{try{if(typeof alActo==='function')alActo((id,ns)=>alzaArmas23(id,ns))}catch(e){}});

/* (agent 23 pozo) cuando el pozo baja de la mitad: campana de alarma, teas en el brocal y los defensores alzan las armas */
let teaA23=0;
function alarmaPozo23(dt){
  if(!B||!B.ns||B.sim||B.over||!V3.bat)return;
  const pz=B.ns.pozo;
  if(!pz)return;
  if(pz.perdido||pz.v>=60){B._alarmaP23=0;return}
  const low=cal23()==='baja',fac=low?.5:1;
  if(!B._alarmaP23&&pz.v<50){
    B._alarmaP23=1;
    try{snd('campana',.5)}catch(e){}
    try{snd('cuerno',.3)}catch(e){}
    try{aviso('¡Por el pozo! ¡Al brocal!')}catch(e){}
    const cerca=[];
    for(const u of B.u){
      if(u.dead||u.rout||u.side)continue;
      if(hyp(u.x-pz.x,u.y-pz.y)>560)continue;
      cerca.push(u);
    }
    const cuantos=Math.min(cerca.length,low?2:4);
    for(let i=0;i<cuantos;i++){
      const u=cerca[Math.floor(i*cerca.length/cuantos)];
      if(!u)continue;
      u.aren=1.6;u._pz23=1.6;
      try{letra(u,i%2?'¡Por el pozo!':'¡Al brocal!','#ffe2a0')}catch(e){}
      try{polvo3(u.x,u.y,low?1:2,.7,1)}catch(e){}
    }
    teaA23=0;
  }
  if(!B._alarmaP23||!(dt>0))return;
  const d=Math.min(.12,dt);
  for(const u of B.u)if(u._pz23>0){u._pz23=Math.max(0,u._pz23-d);if(u._pz23<=0)u.aren=0;}
  teaA23+=d*(low?5:11)*fac;
  let guard=0;
  while(teaA23>=1&&guard<3){
    teaA23-=1;guard++;
    const a=rnd()*Math.PI*2,rr=R(1.05,1.45);
    const X=pX(pz.x)+Math.cos(a)*rr,Z=pZ(pz.y)+Math.sin(a)*rr,Y=pY(pz.x,pz.y)+R(.85,1.25);
    parti({x:X,y:Y,z:Z,vx:R(-.08,.08),vy:R(.55,.95),vz:R(-.08,.08),t:0,T:R(.28,.5),r:R(.1,.17),g:-.18,fu:1,c:[1,1,1],al:-.78,ro:0});
    if(rnd()<.3)parti({x:X,y:Y+.2,z:Z,vx:R(-.12,.12),vy:R(.4,.8),vz:R(-.12,.12),t:0,T:R(.9,1.6),r:.14,g:.3,c:[.1,.09,.08],al:.16,ro:rnd()});
  }
}
{const v=battleTick;battleTick=function(dt){v(dt);try{alarmaPozo23(dt)}catch(e){}};}

/* (agent 23 cuervos) tras la primera caída de la noche, un par de cuervos negros sobrevuelan el campo graznando hasta el amanecer */
let cueT23=0,cueG23=0,cueVis23=0;
function graznido23(){
  try{
    tone(190,.16,.05,'sawtooth',115);
    tone(172,.14,.045,'sawtooth',102,.17);
  }catch(e){}
}
function cajaCuervos23(){
  let box=document.getElementById('cuervos23');
  if(box)return box;
  box=document.createElement('div');
  box.id='cuervos23';
  for(let i=0;i<2;i++){
    const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
    s.setAttribute('viewBox','0 0 64 34');
    s.innerHTML='<g class="av23"><path d="M32 18 Q16 2 2 6 Q14 12 26 20 Z"/><path d="M32 18 Q48 2 62 6 Q50 12 38 20 Z"/></g><ellipse cx="32" cy="18" rx="6" ry="3.6"/><circle cx="38" cy="15.6" r="2.6"/><path d="M40 15 L47.5 16 L40 17.6 Z"/><path d="M26 18 L18 22 L27 21 Z"/>';
    box.append(s);
  }
  document.body.append(box);
  return box;
}
function cuervosTick23(dt){
  if(!B||!B.v3&&B.sim)return;
  const ns=B?.ns;
  if(!ns||B.sim)return;
  if(!ns._cue23||B.over||ns.id==='amanece'){
    if(cueVis23){const box=document.getElementById('cuervos23');if(box)box.style.display='none';cueVis23=0;}
    if(B.over||ns.id==='amanece')ns._cue23=0;
    return;
  }
  if(ns._cueHu23)return;
  const box=cajaCuervos23();
  if(!cueVis23){box.style.display='block';cueVis23=1;cueT23=0;cueG23=.8;}
  const d=Math.min(.1,dt||0),low=cal23()==='baja';
  cueT23+=d;
  const s=box.children,P=performance.now()*.001;
  for(let i=0;i<s.length;i++){
    const ph=P*(i?.27:.31)+i*2.1;
    const x=(.5+Math.sin(ph)*.42)*innerWidth;
    const y=(i?.24:.16+(Math.sin(ph*.7)*.05))*innerHeight;
    const dir=Math.cos(ph)>=0?-1:1;
    const fl=Math.sin(P*(i?.53:.47)+i)*.12;
    s[i]._x23=x-23;s[i]._y23=y-12;
    s[i].style.transform=`translate(${(x-23).toFixed(1)}px,${(y-12).toFixed(1)}px) rotate(${(fl*18).toFixed(1)}deg) scaleX(${dir})`;
  }
  cueG23-=d;
  if(cueG23<=0){
    cueG23=low?9:5.2+rnd()*2.4;
    if(!low||rnd()<.5)graznido23();
  }
}
{const v=die;die=function(e,from){const antes=e&&e.dead;const r=v(e,from);try{
  if(!antes&&e&&e.dead&&B&&B.ns&&!B.sim&&!B.over&&!B.ns._cue23){
    B.ns._cue23=1;
    try{aviso('Grajos negros sobre el campo: mal presagio')}catch(err){}
  }
}catch(err){}return r;};}
{const v=battleTick;battleTick=function(dt){v(dt);try{cuervosTick23(dt)}catch(e){}};}
{
  const s=document.createElement('style');
  s.id='cuervos23css';
  s.textContent='#cuervos23{position:fixed;inset:0;pointer-events:none;z-index:44;overflow:hidden;display:none}#cuervos23 svg{position:absolute;left:0;top:0;width:46px;height:25px;will-change:transform;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}#cuervos23 svg path,#cuervos23 svg ellipse,#cuervos23 svg circle{fill:#0b0a0d}#cuervos23 .av23{transform-origin:32px 18px;animation:av23 .38s ease-in-out infinite alternate}#cuervos23 svg:nth-child(2) .av23{animation-delay:-.19s}@keyframes av23{from{transform:scaleY(1.05)}to{transform:scaleY(-.45)}}';
  document.head.append(s);
  const v=endBattle;
  endBattle=function(w,fl){
    if(cueVis23){const box=document.getElementById('cuervos23');if(box)box.style.display='none';cueVis23=0;}
    return v(w,fl);
  };
}

/* (agent 23 alba) al llegar el amanecer asoma un resplandor dorado, canta un gallo lejano y los tuyos se yerguen */
let alba23Css=0;
function albaCss23(){
  if(alba23Css)return;
  alba23Css=1;
  const s=document.createElement('style');
  s.id='alba23css';
  s.textContent='#alba23{position:fixed;inset:0;pointer-events:none;z-index:25;opacity:0;background:radial-gradient(120% 62% at 50% 106%,rgba(255,224,150,.95),rgba(255,176,88,.55) 34%,rgba(255,160,90,0) 68%),linear-gradient(to top,rgba(255,210,140,.4),rgba(255,196,126,0) 56%);animation:alba23 7s ease-out forwards}#alba23.baja23{background:radial-gradient(120% 62% at 50% 106%,rgba(255,224,150,.6),rgba(255,176,88,.32) 34%,rgba(255,160,90,0) 68%),linear-gradient(to top,rgba(255,210,140,.25),rgba(255,196,126,0) 56%)}@keyframes alba23{0%{opacity:0}16%{opacity:.9}52%{opacity:.55}100%{opacity:0}}';
  document.head.append(s);
}
function amanecer23(id,ns){
  if(id!=='amanece'||!B||!ns||B.sim)return;
  if(ns._alba23)return;
  ns._alba23=1;
  const low=cal23()==='baja';
  albaCss23();
  let d=document.getElementById('alba23');
  if(!d){d=document.createElement('div');d.id='alba23';document.body.append(d);}
  d.classList.toggle('baja23',low);
  d.style.display='block';d.style.animation='none';void d.offsetWidth;d.style.animation='';
  d.onanimationend=()=>{d.style.display='none';d.onanimationend=null;};
  try{tone(610,.2,.045,'sawtooth',880);tone(880,.26,.045,'sawtooth',650,.2);tone(720,.42,.04,'sawtooth',360,.46)}catch(e){}
  const vivos=[];
  for(const u of B.u)if(!u.dead&&!u.side&&!u.rout)vivos.push(u);
  const n=Math.min(vivos.length,low?2:5);
  for(let i=0;i<n;i++){
    const u=vivos[Math.floor(i*vivos.length/n)];
    if(!u)continue;
    try{letra(u,i%2?'¡Amanece!':'¡Gloria al pozo!','#ffe2a0')}catch(e){}
  }
  try{aviso('Rompe el alba sobre El Cruce')}catch(e){}
}
addEventListener('load',()=>{try{if(typeof alActo==='function')alActo((id,ns)=>amanecer23(id,ns))}catch(e){}});

/* (agent 23 capitan) al caer el Cabeza de la Balanza, los cuervos huyen graznando, salta polvareda y los tuyos cercanos lo celebran */
function huyeCuervos23(){
  const box=document.getElementById('cuervos23');
  if(!box)return;
  if(B?.ns)B.ns._cueHu23=1;
  const s=box.children;
  for(let i=0;i<s.length;i++){
    const el=s[i],x=parseFloat(el._x23||innerWidth*.5),y=parseFloat(el._y23||innerHeight*.2);
    el.style.transition='transform 1.2s ease-in,opacity 1.2s ease-in';
    el.style.transform=`translate(${(x+(i?.35:-35)).toFixed(0)}px,${(-120-i*40).toFixed(0)}px) rotate(-18deg) scale(.9)`;
    el.style.opacity='0';
  }
  setTimeout(()=>{try{box.style.display='none';box.style.transition='';for(const el of box.children){el.style.transition='';el.style.opacity='1';}}catch(e){}},1300);
  cueVis23=0;
}
function caeCapitan23(){
  if(!B||!B.ns||B.sim)return;
  const ns=B.ns;
  if(ns._cap23c)return;
  const cap=ns.cap;
  if(!cap)return;
  if(!(cap.dead||cap.hp<=0||cap.rout))return;
  ns._cap23c=1;
  const low=cal23()==='baja';
  try{graznido23();setTimeout(()=>{try{graznido23()}catch(e){}},220)}catch(e){}
  try{huyeCuervos23()}catch(e){}
  const cx=cap.x,cy=cap.y;
  const n=low?4:9;
  for(let i=0;i<n;i++)try{polvo3(cx+R(-70,70),cy+R(-70,70),low?2:3,1.1,1)}catch(e){}
  if(!low)try{polvo3(cx,cy,4,1.4,2)}catch(e){}
  const vivos=[];
  for(const u of B.u){
    if(u.dead||u.rout||u.side)continue;
    if(hyp(u.x-cx,u.y-cy)>520)continue;
    vivos.push(u);
  }
  const cuantos=Math.min(vivos.length,low?2:4);
  for(let i=0;i<cuantos;i++){
    const u=vivos[Math.floor(i*vivos.length/cuantos)];
    if(!u)continue;
    u.aren=1.5;
    try{letra(u,i%2?'¡Cayó el tirano!':'¡Huye la Balanza!','#ffe2a0')}catch(e){}
  }
}
{const v=battleTick;battleTick=function(dt){v(dt);try{caeCapitan23()}catch(e){}};}

/* (agent 23 heridos) los heridos que siguen en pie se apoyan en el arma y sueltan quejidos cortos */
const QUEJ23=['¡Ay de mí!','¡No puedo más!','¡Me desangro!','¡Dios, apiádaos!','¡Ay, mi pierna!','¡No aguanto más!'];
let queT23=0;
function heridosTick23(dt){
  if(!B||B.sim||B.over||!(dt>0))return;
  queT23-=dt;
  if(queT23>0)return;
  const low=cal23()==='baja';
  queT23=low?4.5+rnd()*2.5:2.2+rnd()*2;
  if(low&&rnd()<.5)return;
  const L=[];
  for(const u of B.u){
    if(u.dead||u.rout||u.pl||u.m||u.hor)continue;
    if(!(u.hp>0&&u.hp<u.max*.35))continue;
    L.push(u);
  }
  if(!L.length)return;
  const u=L[(rnd()*L.length)|0];
  try{letra(u,QUEJ23[(rnd()*QUEJ23.length)|0],'#ffc4b0')}catch(e){}
}
{const v=battleTick;battleTick=function(dt){v(dt);try{heridosTick23(dt)}catch(e){}};}
{
  const v=poseH;
  poseH=function(r,D,dt){
    v(r,D,dt);
    try{
      const quiero=D&&D.apoy23?1:0;
      r.apoyW23=(r.apoyW23||0)+(quiero-(r.apoyW23||0))*(1-Math.exp(-Math.max(0,dt||0)*7));
      const w=r.apoyW23;
      if(w>.02&&fD){
        const o=fO+HB.arm*12;
        const r00=fD[o],r01=fD[o+1],r02=fD[o+2],r10=fD[o+4],r11=fD[o+5],r12=fD[o+6],r20=fD[o+8],r21=fD[o+9],r22=fD[o+10];
        let ox=fD[o+3]-gP[0],oz=fD[o+11]-gP[2],ol=Math.hypot(ox,oz);
        if(ol<.01){ox=0;oz=1;ol=1}
        ox/=ol;oz/=ol;
        const cls=cla(D.w),up=(cls=='lan'||cls=='pic')?1:-1;
        const c0x=up*oz,c0z=-up*ox;
        fD[o]    =r00+(c0x-r00)*w; fD[o+1]=r01+(0-r01)*w;  fD[o+2]=r02+(ox-r02)*w;
        fD[o+4]  =r10+(0-r10)*w;   fD[o+5]=r11+(up-r11)*w; fD[o+6]=r12+(0-r12)*w;
        fD[o+8]  =r20+(c0z-r20)*w; fD[o+9]=r21+(0-r21)*w;  fD[o+10]=r22+(oz-r22)*w;
      }
    }catch(e){}
  };
}

/* (agent 23 barrio arde) noche de los pozos: al perderse un barrio, tañido grave, chispas anaranjadas sobre sus casas y defensores cercanos */
const ARDE23=['¡Arde el barrio!','¡Aguantad!'];
let ardeH23=new Set();
function barrioArde23(){
  if(!B||!B.ns||B.sim||B.over)return;
  const ns=B.ns,low=cal23()==='baja',v3=!!V3.bat;
  for(const z of ns.bar){
    if(!z.perdido||ardeH23.has(z))continue;
    ardeH23.add(z);
    try{tone(70,1.1,.18,'sine',35);tone(55,1.3,.12,'sine',28)}catch(e){}
    try{aviso('Arde '+z.n)}catch(e){}
    if(!v3)continue;
    const n=low?6:14;
    for(let i=0;i<n;i++){
      const a=rnd()*Math.PI*2,rr=R(.5,1.8);
      parti({x:pX(z.x)+Math.cos(a)*rr,y:pY(z.x,z.y,.4)+R(.1,.7),z:pZ(z.y)+Math.sin(a)*rr,vx:R(-.09,.09),vy:R(.35,1.25),vz:R(-.09,.09),t:0,T:R(.7,1.5),r:R(.09,.2),g:.18,c:[1,.45,.03],al:-.62,ro:rnd()});
    }
    const cerca=[];
    for(const u of B.u){
      if(u.dead||u.rout||u.side)continue;
      if(hyp(u.x-z.x,u.y-z.y)>560)continue;
      cerca.push(u);
    }
    const cuantos=Math.min(cerca.length,low?1:2);
    for(let i=0;i<cuantos;i++){
      const u=cerca[Math.floor(i*cerca.length/cuantos)];
      if(!u)continue;
      try{letra(u,ARDE23[(rnd()*ARDE23.length)|0],'#ffc4b0')}catch(e){}
    }
  }
}
{const v=battleTick;battleTick=function(dt){v(dt);try{barrioArde23()}catch(e){}};}

/* (agent 23 brechas) noche de los pozos: al abrirse las brechas del muro, retumba la piedra, saltan cascotes y polvo y los defensores cercanos se cubren */
const BRECHA23=['¡Se abre la brecha!','¡Al muro!','¡Cubríos!'];
function brechaMuro23(){
  if(!B||!B.ns||B.ns.id!=='barrios'||B.sim||B.over)return;
  const ns=B.ns;
  if(ns._brecha23)return;
  ns._brecha23=1;
  const low=cal23()==='baja',w=B.wall;
  try{tone(58,1.1,.2,'sine',30);tone(92,.55,.12,'sawtooth',42)}catch(e){}
  try{aviso('¡Se abren las brechas!')}catch(e){}
  const gaps=(w&&w.gaps)||[];
  const pts=[];
  for(let i=0;i<gaps.length;i++){
    const g=gaps[i],gy=(g[0]+g[1])/2,wx=w?w.x:0;
    pts.push([wx,gy]);
    if(!B.T3)continue;
    const n=low?2:5;
    for(let j=0;j<n;j++)try{polvo3(wx+R(-60,60),gy+R(-40,40),1,low?1.1:1.5,2)}catch(e){}
  }
  if(!pts.length)return;
  const cerca=[];
  for(const u of B.u){
    if(u.dead||u.rout||u.side)continue;
    let dm=1e9;
    for(const p of pts){const d=hyp(u.x-p[0],u.y-p[1]);if(d<dm)dm=d;}
    if(dm<620)cerca.push([dm,u]);
  }
  cerca.sort((a,b)=>a[0]-b[0]);
  const cuantos=Math.min(cerca.length,low?2:4);
  for(let i=0;i<cuantos;i++){
    const u=cerca[i][1];
    if(!u)continue;
    u.aren=1.2;
    try{letra(u,BRECHA23[i%BRECHA23.length],'#ffe2a0')}catch(e){}
  }
}
addEventListener('load',()=>{try{if(typeof alActo==='function')alActo((id,ns)=>{if(id==='barrios')brechaMuro23()})}catch(e){}});

/* (agent 23 hoguera del pozo) noche de los pozos: cuando el pozo baja de un tercio, redoble, hoguera de señal en el brocal y letreros */
let hogT23=0;
const HOG23=['¡Que no se seque!','¡Aguantad el pozo!'];
function hogueraPozo23(dt){
  if(!B||!B.ns||B.sim||B.over||!V3.bat)return;
  const pz=B.ns.pozo;
  if(!pz||pz.perdido){B._hog23=0;return}
  if(pz.v>=34){B._hog23=0;return}
  const low=cal23()==='baja';
  if(!B._hog23){
    B._hog23=1;
    try{tone(60,.18,.22,'sine',42);tone(60,.18,.2,'sine',42,.2);tone(50,.26,.26,'sine',32,.42)}catch(e){}
    try{aviso('¡El pozo se agota! ¡A la hoguera!')}catch(e){}
    try{polvo3(pz.x,pz.y,low?2:5,1.2,1)}catch(e){}
    const cerca=[];
    for(const u of B.u){
      if(u.dead||u.rout||u.side)continue;
      if(hyp(u.x-pz.x,u.y-pz.y)>600)continue;
      cerca.push(u);
    }
    const cuantos=Math.min(cerca.length,low?2:4);
    for(let i=0;i<cuantos;i++){
      const u=cerca[Math.floor(i*cerca.length/cuantos)];
      if(!u)continue;
      u.aren=1.6;
      try{letra(u,HOG23[i%2],'#ffd28a')}catch(e){}
    }
    hogT23=0;
  }
  if(!(dt>0))return;
  const d=Math.min(.12,dt);
  hogT23+=d*(low?7:16);
  let guard=0;
  while(hogT23>=1&&guard<4){
    hogT23-=1;guard++;
    const X=pX(pz.x)+R(-.14,.14),Z=pZ(pz.y)+R(-.14,.14),Y=pY(pz.x,pz.y,.1)+R(.1,.35);
    parti({x:X,y:Y,z:Z,vx:R(-.12,.12),vy:R(.7,1.4),vz:R(-.12,.12),t:0,T:R(.35,.7),r:R(.16,.3),g:-.22,fu:1,c:[1,1,1],al:-.8,ro:0});
    if(rnd()<.35)parti({x:X,y:Y+.3,z:Z,vx:R(-.2,.2),vy:R(1.2,2.4),vz:R(-.2,.2),t:0,T:R(.3,.6),r:R(.015,.03),g:1.2,c:[14,8,3],al:.9,ro:0});
    if(rnd()<.22)parti({x:X,y:Y+.8,z:Z,vx:R(-.12,.12),vy:R(.5,.9),vz:R(-.12,.12),t:0,T:R(1.6,2.6),r:.2,g:.35,c:[.1,.09,.08],al:.18,ro:rnd()});
  }
}
{const v=battleTick;battleTick=function(dt){v(dt);try{hogueraPozo23(dt)}catch(e){}}}

/* (agent 23 empujan) noche de los pozos: en el acto «muro» retumba un golpe sordo, salta polvo de las brechas y los defensores cercanos empujan */
const EMPUJ23=['¡Empujan!','¡Firmes!'];
let empT23=0,empI23=0;
function golpeMuro23(dt){
  if(!B||!B.ns||B.sim||B.over||!V3.bat)return;
  const ns=B.ns;
  if(ns.id!=='muro'){empT23=0;return}
  if(!(dt>0))return;
  empT23-=Math.min(.12,dt);
  if(empT23>0)return;
  const low=cal23()==='baja';
  empT23=low?4.2+rnd()*2.4:2.4+rnd()*1.8;
  try{tone(56,.34,.19,'sine',36);tone(44,.5,.13,'sine',28,.05)}catch(e){}
  const w=B.wall,gaps=((w&&w.gaps)||[]).slice(0,3);
  const pts=[];
  for(let i=0;i<gaps.length;i++){
    const g=gaps[i],gy=(g[0]+g[1])/2,wx=w?w.x:0;
    pts.push([wx,gy]);
    const n=low?1:(i===0?3:2);
    for(let j=0;j<n;j++)try{polvo3(wx+R(-60,60),gy+R(-40,40),1,low?1:1.35,1)}catch(e){}
  }
  if(!pts.length)return;
  const cerca=[];
  for(const u of B.u){
    if(u.dead||u.rout||u.side)continue;
    let dm=1e9;
    for(const p of pts){const d=hyp(u.x-p[0],u.y-p[1]);if(d<dm)dm=d;}
    if(dm<620)cerca.push([dm,u]);
  }
  if(!cerca.length)return;
  cerca.sort((a,b)=>a[0]-b[0]);
  const cuantos=Math.min(cerca.length,low?1:2);
  for(let i=0;i<cuantos;i++){
    const u=cerca[(empI23+i)%Math.min(cerca.length,cuantos+2)][1];
    if(!u)continue;
    u.aren=.9;
    try{letra(u,EMPUJ23[(empI23+i)%2],'#ffe2a0')}catch(e){}
  }
  empI23++;
}
{const v=battleTick;battleTick=function(dt){v(dt);try{golpeMuro23(dt)}catch(e){}};}

