/* ---------- Le jeu plus beau : les douze mots ----------
   Procedural noise, normal maps, roughness map, ambient occlusion, HDRI sky, soft shadows, planar reflection, subsurface scattering, particles, volumetric light, motion blur, color grade.
   save.beau : 0 simple, 1 moyen, 2 au boutte, rien = ça s'ajuste tout seul à ton ordi. Chargé avant jeu.js : y remplace la matière mate par une qui a du grain. */
window.BEAU=(()=>{
const TH=THREE,U={b:{value:1},soN:{value:new TH.Vector3(0,1,0)},soC:{value:new TH.Color(1,1,1)},mou:{value:0}};
const gros=matchMedia('(pointer:coarse)').matches;let auto=gros?1:2,panne=0;
/* ---- 1, 2, 3 et 8 : le grain, le relief, ce qui brille, la neige qui s'illumine ---- */
const BRUIT=`float bH(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float bN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(bH(i),bH(i+vec3(1,0,0)),f.x),mix(bH(i+vec3(0,1,0)),bH(i+vec3(1,1,0)),f.x),f.y),mix(mix(bH(i+vec3(0,0,1)),bH(i+vec3(1,0,1)),f.x),mix(bH(i+vec3(0,1,1)),bH(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const compile=function(s){s.uniforms.uB=U.b;s.uniforms.uSoN=U.soN;s.uniforms.uSoC=U.soC;s.uniforms.uMou=U.mou;
 s.vertexShader='varying vec3 vBL;\n'+s.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\nvBL=transformed;\n#ifdef USE_INSTANCING\nvBL+=instanceMatrix[3].xyz*.37;\n#endif\n#ifdef BMONDE\nvBL=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif');
 s.fragmentShader='varying vec3 vBL;uniform float uB,uMou;uniform vec3 uSoN,uSoC;\n'+BRUIT+'\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 float bNei=0.,bGl=0.,bUp=0.;
 if(uB>.5){float d=length(vViewPosition),pr=1.-smoothstep(14.,70.,d);vec3 nW=inverseTransformDirection(normal,viewMatrix);bUp=smoothstep(.2,.7,nW.y);
  float lu=dot(diffuseColor.rgb,vec3(.3,.59,.11)),sa=max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b)-min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b);
  bNei=smoothstep(.56,.76,lu)*(1.-smoothstep(.16,.34,sa))*smoothstep(.0,.45,nW.y);
  float gr=bN(vBL*.42),mo=bN(vBL*1.9),fi=pr>.01?bN(vBL*7.3):.5;
  diffuseColor.rgb*=1.+((gr-.5)*.30+(mo-.5)*.20+(fi-.5)*.26*pr)*mix(1.,.34,bNei);
  #ifdef BMONDE
  float ma=bN(vBL*.085+3.),pe=d<34.?bN(vBL*21.):.5,p2=1.-smoothstep(9.,34.,d);
  diffuseColor.rgb*=1.+((ma-.5)*.42+(gr-.5)*.34+(mo-.5)*.26+(pe-.5)*.42*p2)*mix(1.,.2,bNei)*BFORCE;
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,1.02,.74),smoothstep(.5,.78,gr*.45+ma*.55)*(1.-bNei)*.75*BFORCE);
  #endif
  if(pr>.01){float h=(mo*.075+fi*.03+bN(vBL*17.)*.011*step(d,22.))*pr*mix(1.,1.5,bNei);vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float de=dot(px,r1);vec3 g=sign(de)*(dFdx(h)*r1+dFdy(h)*r2);normal=normalize(abs(de)*normal-g);}
  bGl=max(bNei*smoothstep(.58,.78,bN(vBL*.9+7.)),uMou*bUp*smoothstep(.42,.7,gr*.5+mo*.5));
 }`).replace('#include <lights_phong_fragment>',`#include <lights_phong_fragment>
 if(uB>.5){material.specularColor=mix(material.specularColor,vec3(.34),bGl);material.specularShininess=mix(max(material.specularShininess,8.),70.,bGl);material.specularStrength=1.;}`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 if(uB>.5){float tr=pow(clamp(dot(-normalize(vViewPosition),uSoN)*.5+.5,0.,1.),3.);reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.86,.96,1.17),bNei);
  reflectedLight.directDiffuse+=diffuseColor.rgb*uSoC*(bNei*(.05+.17*tr)+(1.-bNei)*.06*tr);
  float et=step(.9965,bH(floor(vBL*26.)+floor(normalize(vViewPosition)*9.)))*bNei*(1.-smoothstep(6.,26.,length(vViewPosition)));reflectedLight.directSpecular+=et*(uSoC*1.4+.12);}`)};
const M0=TH.MeshPhongMaterial;class Mat extends M0{constructor(p){super(Object.assign({specular:0x000000,shininess:8},p));this.defines=Object.assign({},this.defines,{BEAU:1})}}
Mat.prototype.onBeforeCompile=compile;const grain=(m,f)=>{m.defines=Object.assign({},m.defines,{BEAU:1,BMONDE:1,BFORCE:(f||1).toFixed(2)});m.onBeforeCompile=compile;return m};TH.MeshLambertMaterial=Mat;
/* ---- L'image finale : ambient occlusion, volumetric light, motion blur, color grade ---- */
let rt=null,fs=null,fc=null,fm=null,pv=new TH.Matrix4(),pp=new TH.Vector3(),pret=0,cur=null,ombre=0;
const FRAG=`precision highp float;uniform sampler2D tC;uniform highp sampler2D tD;uniform mat4 uI,uP;uniform vec3 uCa,uT,uSp,uSd,uSc,uSo,uSoC,uTe;uniform vec2 uR,uNF,uSe,uF1,uF2;uniform float uT0,uAO,uMB,uVo,uRa,uNu,uSat;varying vec2 v;
float lin(float d){float z=d*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 mon(vec2 u,float d){vec4 q=uI*vec4(u*2.-1.,d*2.-1.,1.);return q.xyz/q.w;}
float seg(vec2 p,vec2 a,vec2 b){vec2 e=b-a;return length(p-a-e*clamp(dot(p-a,e)/dot(e,e),0.,1.));}
float truck(vec3 w){vec2 f1=uF1,f2=uF2;float d=min(seg(w.xz,uT.xz+f1*8.,uT.xz),seg(w.xz,uT.xz,uT.xz-f2*14.));return (1.-smoothstep(1.9,2.7,d))*smoothstep(.15,.5,w.y-uT.y);}
void main(){float d=texture2D(tD,v).x,z=lin(d),j=ign(gl_FragCoord.xy);vec3 c=texture2D(tC,v).rgb,w=mon(v,d);vec3 vd=normalize(w-uCa);bool ciel=d>.99999;
#ifdef TOUT
 if(uMB>0.&&!ciel){vec4 q=uP*vec4(w,1.);vec2 pu=q.xy/q.w*.5+.5,ve=(v-pu)*uMB;float l=length(ve);ve*=min(1.,.045/max(l,1e-5));float k=(1.-truck(w))*smoothstep(1.8,3.4,z);if(l*k>.0012){vec3 s=c;float n=1.;for(int i=1;i<8;i++){vec2 u=v+ve*((float(i)+j)/8.-.55);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)continue;float dd=texture2D(tD,u).x;if(lin(dd)<z*.55)continue;s+=texture2D(tC,u).rgb;n+=1.;}c=mix(c,s/n,k);}}
 if(uAO>0.&&z<75.&&z>.9){float iz=1./z,oc=0.,a=j*6.2832;for(int i=0;i<7;i++){float r=(.18+.82*float(i)/6.)*1.15,b=a+float(i)*2.4;vec2 o=vec2(cos(b),sin(b)*uR.x/uR.y)*min(r*.62/z,.09);float z1=lin(texture2D(tD,v+o).x),z2=lin(texture2D(tD,v-o).x);float m=.5*(1./z1+1./z2);float df=(m-iz)*z*z;oc+=clamp((df-.05-r*.10)/(r*.62),0.,1.)*(1.-smoothstep(.9,2.4,df));}
  c*=1.-uAO*(oc/7.)*.86*(1.-smoothstep(45.,75.,z));}
#endif
 if(uVo>0.){float mx=min(z,58.),st=mx/float(PAS),s=0.;vec3 e=vd*(z>0.?1.:1.);for(int i=0;i<PAS;i++){vec3 p=uCa+e*(float(i)+j)*st,l=p-uSp;float dl=length(l),co=dot(l/max(dl,.01),uSd);s+=smoothstep(.83,.965,co)*smoothstep(.3,2.5,dl)/(1.+dl*dl*.012);}c+=uSc*uVo*s*st*.0125;}
 if(uRa>0.){vec4 q=vec4(uSe,0.,0.);float so=max(dot(vd,uSo),0.);
  if(ciel)c+=uSoC*(pow(so,900.)*1.1+pow(so,90.)*.28+pow(so,9.)*.10)*min(1.,uRa*2.);
  vec2 dv=(uSe-v)/14.;float s=0.;vec2 u=v+dv*j;if(so>.05){for(int i=0;i<13;i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)s+=step(.99999,texture2D(tD,u).x);u+=dv;}c+=uSoC*uRa*(s/13.)*pow(so,5.)*.34;}}
 // color grade : ombres frettes, lumières chaudes, un peu plus de punch
 float lu=dot(c,vec3(.299,.587,.114));c=mix(vec3(lu),c,uSat)*uTe;c=c/(1.+max(vec3(0.),c-.72)*.9);vec3 k=clamp(c,0.,1.);c=mix(c,k*k*(3.-2.*k),.2);
 c=mix(c,c*mix(vec3(.90,.97,1.12),vec3(1.07,1.01,.92),smoothstep(.12,.72,lu)),uNu);
 vec2 q=v-.5;c*=1.-dot(q,q)*.3;c+=(ign(gl_FragCoord.xy+fract(uT0)*61.)-.5)*.014;gl_FragColor=vec4(c,1.);}`;
function post(){fs=new TH.Scene();fc=new TH.OrthographicCamera(-1,1,1,-1,0,1);const u={};for(const k of['tC','tD'])u[k]={value:null};for(const k of['uI','uP'])u[k]={value:new TH.Matrix4()};for(const k of['uCa','uT','uSp','uSd','uSc','uSo','uSoC','uTe'])u[k]={value:new TH.Vector3()};for(const k of['uR','uNF','uSe','uF1','uF2'])u[k]={value:new TH.Vector2()};for(const k of['uT0','uAO','uMB','uVo','uRa','uNu','uSat'])u[k]={value:0};
 fm=[1,2].map(n=>new TH.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:(n===2?'#define TOUT\n#define PAS 14\n':'#define PAS 7\n')+FRAG,depthTest:false,depthWrite:false}));const m=new TH.Mesh(new TH.PlaneGeometry(2,2),fm[0]);m.frustumCulled=false;fs.add(m);fs.m=m;fs.u=u}
const tz=new TH.Vector2();
function cible(){R.getDrawingBufferSize(tz);if(rt&&rt.width===tz.x&&rt.height===tz.y)return;if(rt){rt.depthTexture.dispose();rt.dispose()}const o={depthTexture:new TH.DepthTexture(tz.x,tz.y,TH.UnsignedIntType),minFilter:TH.LinearFilter,magFilter:TH.LinearFilter,format:TH.RGBAFormat};rt=R.capabilities.isWebGL2?new TH.WebGLMultisampleRenderTarget(tz.x,tz.y,o):new TH.WebGLRenderTarget(tz.x,tz.y,o);if(R.capabilities.isWebGL2)rt.samples=4;pret=0}
/* ---- 6 : les ombres du soleil suivent le truck ---- */
const petit=o=>{if(o.isInstancedMesh)return true;const g=o.geometry;if(!g)return false;if(!g.boundingSphere)g.computeBoundingSphere();return g.boundingSphere.radius<24};
function marque(o){if(!o.isMesh||o.userData.bo)return;o.userData.bo=1;const m=Array.isArray(o.material)?o.material[0]:o.material;if(!m||m.isMeshBasicMaterial||m.isShaderMaterial)return;o.receiveShadow=true;o.castShadow=!m.transparent&&petit(o)}
/* ---- 5 : l'ciel se reflète su'a peinture pis l'chrome ---- */
const envs=[];
function ciel(){const k=W.c.sky,t=envs[k]||(envs[k]=(s=>{const q=new TH.CanvasTexture(s.image);q.mapping=TH.EquirectangularReflectionMapping;return q})(W.dome.material.map));for(const g of[truck.g,trailer.g])g.traverse(o=>{const m=o.material;if(!o.isMesh||!m||m.defines&&m.defines.BEAU||!m.isMeshPhongMaterial||m.transparent)return;if(m.envMap===t)return;const nu=!m.envMap;m.envMap=t;m.combine=TH.AddOperation;m.reflectivity=(m.shininess>=100?.2:m.shininess>=60?.13:.045)*(W.c.nuit?.4:1);if(nu)m.needsUpdate=true})}
function sansCiel(){for(const g of[truck.g,trailer.g])g.traverse(o=>{if(o.material&&o.material.envMap){o.material.envMap=null;o.material.needsUpdate=true}})}
/* ---- 9 : chaque roue crache, pis les traces de pneus restent ---- */
const NP=520;let pa=null,tr=null;const alea=()=>Math.random()-.5;
function grains(){const g=new TH.BufferGeometry(),p=new Float32Array(NP*3).fill(-9999),a=new Float32Array(NP*2),c=new Float32Array(NP*3);g.setAttribute('position',new TH.BufferAttribute(p,3));g.setAttribute('ga',new TH.BufferAttribute(a,2));g.setAttribute('gc',new TH.BufferAttribute(c,3));
 const m=new TH.ShaderMaterial({uniforms:{k:{value:600}},transparent:true,depthWrite:false,vertexShader:'attribute vec2 ga;attribute vec3 gc;uniform float k;varying vec4 q;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(ga.x*k/max(.5,-m.z),130.);q=vec4(gc,ga.y*smoothstep(.8,3.,-m.z));}',fragmentShader:'varying vec4 q;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(q.rgb,q.a*(1.-smoothstep(.15,1.,r)));}'}),o=new TH.Points(g,m);o.frustumCulled=false;o.renderOrder=3;return{o,p,a,c,v:new Float32Array(NP*3),t:new Float32Array(NP).fill(9),L:new Float32Array(NP).fill(1),s:new Float32Array(NP),al:new Float32Array(NP),i:0}}
const NT=260;function traces(){const g=new TH.BufferGeometry(),p=new Float32Array(NT*2*4*3);g.setAttribute('position',new TH.BufferAttribute(p,3));const I=[];for(let i=0;i<NT*2;i++){const v=i*4;I.push(v,v+1,v+2,v+1,v+3,v+2)}g.setIndex(I);const o=new TH.Mesh(g,new TH.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.2,depthWrite:false,side:TH.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));o.frustumCulled=false;o.renderOrder=1;o.userData.bo=1;return{o,p,i:0,l:null}}
function roues(dt){if(!pa){pa=grains();tr=traces()}if(pa.sc!==W.scene){pa.sc=W.scene;W.scene.add(pa.o,tr.o);pa.t.fill(9);pa.a.fill(0);tr.p.fill(0);tr.l=null;tr.o.geometry.attributes.position.needsUpdate=true}
 const c=W.c,v=Math.abs(P.v),isT=V===CAMION,n2=c.snow?1:0,mou=c.wet?1:0,ok=mode==='play'||mode==='film',H=isT?P.Ht:P.H,sn=Math.sin(H),cs=Math.cos(H),sg=Math.sign(P.v||1);
 if(ok&&v>2.2&&!P.over){pa.n=(pa.n||0)+dt*Math.min(150,v*(n2?8.5:mou?7:4.5))*(niv()===2?1:.5);let k=0;const co=n2?(CHEMIN&&CHEMIN.sable(P.s)?[.62,.55,.47]:[.93,.96,1]):mou?[.4,.35,.29]:null;if(!co)U.rc=U.rc||new TH.Color();if(!co)U.rc.set(W.A.road);
  while(pa.n>1&&k++<9){pa.n-=1;const i=pa.i=(pa.i+1)%NP,s=Math.random()<.5?-1:1,z=isT?[9.2,10.6,12,3.4,4.8][Math.random()*5|0]:1.6,x=(isT?1.02:.8)*s+alea()*.35,j=i*3;pa.p[j]=P.x-sn*z+cs*x;pa.p[j+1]=(z>8&&P.yt!=null?mix(P.y,P.yt,.9):P.y)+.12;pa.p[j+2]=P.z+cs*z+sn*x;
   const f=v*.32*sg;pa.v[j]=sn*f+cs*s*(.5+Math.random()*1.4)+alea();pa.v[j+1]=(n2?1.2:.7)+Math.random()*Math.min(2.6,v*.17);pa.v[j+2]=-cs*f+sn*s*(.5+Math.random()*1.4)+alea();pa.t[i]=0;pa.L[i]=n2?.6+Math.random()*.7:mou?.45+Math.random()*.4:.9+Math.random()*.9;const fin=n2||mou?Math.random()<.45:0;pa.s[i]=fin?.09+Math.random()*.11:n2?.85:mou?.5:1.05;pa.al[i]=(fin?.95:n2?.42:mou?.4:.3)*(c.nuit?.45:1);const q=co||[U.rc.r*.92,U.rc.g*.9,U.rc.b*.86],lu=c.nuit?.35:.92+Math.random()*.1;pa.c[j]=q[0]*lu;pa.c[j+1]=q[1]*lu;pa.c[j+2]=q[2]*lu}}
 for(let i=0;i<NP;i++){if(pa.t[i]>=pa.L[i]){pa.a[i*2+1]=0;continue}const j=i*3,k=(pa.t[i]+=dt)/pa.L[i],gros=pa.s[i]>.2;pa.v[j+1]-=(gros?1.4:7)*dt;const fr=Math.exp(-dt*(gros?1.6:.5));pa.v[j]*=fr;pa.v[j+2]*=fr;pa.p[j]+=pa.v[j]*dt;pa.p[j+1]+=pa.v[j+1]*dt;pa.p[j+2]+=pa.v[j+2]*dt;pa.a[i*2]=pa.s[i]*(gros?1+k*3.2:1);pa.a[i*2+1]=pa.al[i]*Math.min(1,k*9)*(1-k)}
 const g=pa.o.geometry.attributes;g.position.needsUpdate=g.ga.needsUpdate=g.gc.needsUpdate=true;pa.o.material.uniforms.k.value=rt?rt.height*.9:700;
 // les traces, dans la neige pis la bouette
 tr.o.visible=!!(n2||mou);if(tr.o.visible&&ok&&isT&&!P.over){tr.o.material.color.setHex(n2?0x5a6a86:0x1d1611);tr.o.material.opacity=c.nuit?.26:.34;const z=12,X=P.x-sn*z,Z=P.z+cs*z,dd=P.d-sn*0,y=(!P.vire&&Math.abs(dd)<c.half?at(W,Math.max(0,P.s-z),0).y+crown(c.half,Math.min(c.half,Math.abs(dd)+.9)):P.yt!=null?P.yt:P.y)+.07;if(!tr.l){tr.l=[X,Z,y,sn,cs]}else{const d=Math.hypot(X-tr.l[0],Z-tr.l[1]);if(d>6)tr.l=[X,Z,y,sn,cs];else if(d>.7){const l=tr.l;for(const s of[0,1]){const e=s?1:-1,o=((tr.i%NT)*2+s)*12,a=e*.72,b=e*1.28;const w=[[l[0]+l[4]*a,l[2],l[1]+l[3]*a],[l[0]+l[4]*b,l[2],l[1]+l[3]*b],[X+cs*a,y,Z+sn*a],[X+cs*b,y,Z+sn*b]];w.forEach((q,n)=>tr.p.set(q,o+n*3))}tr.i++;tr.l=[X,Z,y,sn,cs];tr.o.geometry.attributes.position.needsUpdate=true}}}}
/* ---- 7 : la rivière devient un miroir ---- */
let ea=null;const pl=new TH.Plane(),v1=new TH.Vector3(),v2=new TH.Vector3(),v3=new TH.Vector3(),v4=new TH.Vector4(),q4=new TH.Vector4(),NO=new TH.Vector3(0,1,0);
function eau(){const L=W.eaux;if(!L||!L.length)return;let b=null,bd=130;for(const m of L){m.getWorldPosition(v1);const d=v1.distanceTo(cam.position);if(d<bd){bd=d;b=m}}if(!b)return;
 if(!ea){const t=new TH.WebGLRenderTarget(768,432,{minFilter:TH.LinearFilter,magFilter:TH.LinearFilter});ea={t,c:new TH.PerspectiveCamera(),m:new TH.Matrix4(),n:0,mat:new TH.ShaderMaterial({uniforms:{t:{value:t.texture},m:{value:null},co:{value:new TH.Color()},fo:{value:new TH.Color()},nf:{value:new TH.Vector2()},te:{value:0},gl:{value:0},so:{value:U.soN.value}},vertexShader:'uniform mat4 m;varying vec4 q;varying vec3 w;varying float z;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;q=m*p;vec4 e=viewMatrix*p;z=-e.z;gl_Position=projectionMatrix*e;}',fragmentShader:BRUIT+'uniform sampler2D t;uniform vec3 co,fo;uniform vec2 nf;uniform float te,gl;varying vec4 q;varying vec3 w;varying float z;void main(){float fa=1.-smoothstep(12.,55.,z);float a=bN(vec3(w.x*1.1,te*.55,w.z*1.1+te*.5)),b=mix(.5,bN(vec3(w.x*3.7+5.,te*.9,w.z*3.7)),fa);a=mix(.5,a,.25+.75*fa);vec2 d=vec2(a-.5+(b-.5)*.5,b-.5)*mix(.055,.012,gl);vec2 u=q.xy/q.w+d;vec3 r=texture2D(t,clamp(u,.002,.998)).rgb;vec3 v=normalize(cameraPosition-w);float f=mix(.42,.95,pow(1.-clamp(v.y,0.,1.),3.));vec3 c=mix(co,r,f*mix(1.,.6,gl))+(b*b*.05*fa);gl_FragColor=vec4(mix(c,fo,smoothstep(nf.x,nf.y,z)),1.);}'})}}
 const u=ea.mat.uniforms;if(b.material!==ea.mat){if(!b.userData.m0)b.userData.m0=b.material;b.material=ea.mat}for(const m of L)if(m!==b&&m.userData.m0)m.material=m.userData.m0;u.co.value.copy(b.userData.m0.color).multiplyScalar(W.c.nuit?.25:.75);u.fo.value.copy(W.scene.fog.color);u.nf.value.set(W.scene.fog.near,W.scene.fog.far);u.te.value=performance.now()/1000;u.gl.value=W.c.snow?1:0;
 if(ea.n++%2&&ea.sc===W.scene)return;ea.sc=W.scene;b.getWorldPosition(v1);const y=v1.y;if(cam.position.y<=y+.2)return;const c=ea.c;cam.updateMatrixWorld();c.projectionMatrix.copy(cam.projectionMatrix);c.near=cam.near;c.far=cam.far;
 cam.getWorldDirection(v2);c.up.set(0,1,0);c.position.set(cam.position.x,2*y-cam.position.y,cam.position.z);v3.set(c.position.x+v2.x,c.position.y-v2.y,c.position.z+v2.z);v4.set(0,0,0,0);NO.set(0,1,0);c.up.copy(cam.up).setY(cam.up.y);c.up.set(-cam.up.x,cam.up.y,-cam.up.z);c.lookAt(v3);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();
 ea.m.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);u.m.value=ea.m;
 // coupe toute ce qui est en d'sous de l'eau
 pl.setFromNormalAndCoplanarPoint(new TH.Vector3(0,1,0),v1);pl.applyMatrix4(c.matrixWorldInverse);v4.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const p=c.projectionMatrix,e=p.elements;q4.x=(Math.sign(v4.x)+e[8])/e[0];q4.y=(Math.sign(v4.y)+e[9])/e[5];q4.z=-1;q4.w=(1+e[10])/e[14];v4.multiplyScalar(2/v4.dot(q4));e[2]=v4.x;e[6]=v4.y;e[10]=v4.z+1-.003;e[14]=v4.w;c.projectionMatrixInverse.copy(p).invert();
 for(const m of L)m.visible=false;const d=W.dome.position.clone();W.dome.position.copy(c.position);R.setRenderTarget(ea.t);R.clear();R.render(W.scene,c);R.setRenderTarget(null);W.dome.position.copy(d);for(const m of L)m.visible=true}
/* ---- Mettre en place une nouvelle scène ---- */
const JOUR={0:[.86,2.7,.55,1.2],2:[.76,2.2,.18,1.06],3:[.92,1.6,.12,1.06],4:[.95,1.4,0,1.12],5:[.86,3.1,.5,1.08],6:[.98,1,0,1],8:[.9,3.2,.5,1.14],1:[1.15,1,0,1.15],7:[1.15,1,0,1.12]};
function scene(){cur=W.scene;const n=niv(),s=W.scene;let su=null,he=null;s.children.forEach(o=>{if(o.isDirectionalLight&&!su)su=o;if(o.isHemisphereLight)he=o});W.soleil=su;const j=JOUR[W.c.sky]||[1,1,0];if(su&&su.i0==null){su.i0=su.intensity;he.i0=he.intensity;su.d0=su.position.clone().normalize()}
 su.intensity=su.i0*(n?j[1]:1);he.intensity=he.i0*(n?j[0]:1);ombre=n&&!W.c.nuit&&su.i0>.1&&![4,6].includes(W.c.sky)?1:0;su.castShadow=!!ombre;if(ombre){const k=n===2?2048:1024;if(su.shadow.mapSize.x!==k){su.shadow.mapSize.set(k,k);if(su.shadow.map){su.shadow.map.dispose();su.shadow.map=null}}const c=su.shadow.camera,l=n===2?62:46;c.left=-l;c.right=l;c.top=l;c.bottom=-l;c.near=1;c.far=330;c.updateProjectionMatrix();su.shadow.bias=-.0009;su.shadow.normalBias=.09;su.shadow.radius=2.2;s.add(su.target)}else if(su.d0)su.position.copy(su.d0);
 U.soC.value.set(W.A.sun[0]).multiplyScalar(W.c.nuit?0:Math.min(1,W.A.sun[1]*2.4));U.mou.value=W.c.wet?.8:0;if(n)ciel();else sansCiel();pret=0;R.shadowMap.enabled=true;R.shadowMap.type=TH.PCFSoftShadowMap;R.shadowMap.autoUpdate=false}
const niv=()=>panne?0:save.beau!=null?save.beau:auto;
let tm=0,nn=0,mk=0,lt=0,lv=-1;
/* Trop dur pour la machine : on baisse d'un cran, tout seul */
function mesure(){const t=performance.now(),d=t-lt;lt=t;if(save.beau!=null||mode!=='play'||d>400||document.hidden)return;tm+=d;if(++nn<150)return;const m=tm/nn;tm=nn=0;if(m>30&&auto>0){auto--;say(auto?'J\'ai baissé la beauté d\'un cran, pour que ça roule ben':'Beauté simple, pour que ça roule ben',2.4)}}
const ve=new TH.Vector3(),PV=new TH.Matrix4(),nc=new TH.Color();
function rend(dt){const n=niv();U.b.value=n?1:0;if(!W)return;mesure();if(cur!==W.scene||lv!==n){lv=n;scene();mk=0}
 if(!n){if(pa){pa.o.visible=tr.o.visible=false}R.render(W.scene,cam);return}
 try{if((mk-=dt)<=0){mk=.8;W.scene.traverse(marque);if(n)ciel()}if(P){roues(dt);pa.o.visible=true}
 const su=W.soleil;cam.updateMatrixWorld();U.soN.value.copy(su.d0).transformDirection(cam.matrixWorldInverse);
 if(ombre){const tx=(n===2?124:92)/su.shadow.mapSize.x*2,l=n===2?26:18,fx=mode==='play'?P.x+Math.sin(P.H)*l:P.x,fz=mode==='play'?P.z-Math.cos(P.H)*l:P.z;su.target.position.set(Math.round(fx/tx)*tx,Math.round(P.y),Math.round(fz/tx)*tx);su.position.copy(su.target.position).addScaledVector(su.d0,150);su.target.updateMatrixWorld();R.shadowMap.needsUpdate=true}
 if(n===2)eau();if(!fs)post();cible();const u=fs.u;R.setRenderTarget(rt);R.clear();R.render(W.scene,cam);R.setRenderTarget(null);
 PV.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);u.tC.value=rt.texture;u.tD.value=rt.depthTexture;u.uI.value.copy(PV).invert();const sa=pp.distanceTo(cam.position);u.uP.value.copy(pret?pv:PV);u.uCa.value.copy(cam.position);u.uR.value.set(rt.width,rt.height);u.uNF.value.set(cam.near,cam.far);u.uT0.value=performance.now()/1000;
 u.uT.value.set(P.x,P.y,P.z);u.uF1.value.set(Math.sin(P.H),-Math.cos(P.H));u.uF2.value.set(Math.sin(P.Ht||P.H),-Math.cos(P.Ht||P.H));u.uAO.value=W.c.snow?.62:.72;u.uMB.value=calm||!pret||sa>4||mode!=='play'?0:.55*Math.min(1.6,.0167/Math.max(.006,dt));
 const s=W.spot;u.uSp.value.copy(s.position);u.uSd.value.copy(s.target.position).sub(s.position).normalize();nc.copy(s.color);u.uSc.value.set(nc.r,nc.g,nc.b);const k=W.c.sky;u.uVo.value=(W.c.nuit?1.15:k===6?.75:k===3?.55:k===4?.5:k===0||k===8||k===5?.35:0)*Math.min(1.4,s.intensity)*(P.mort?0:1);
 u.uSo.value.copy(su.d0);nc.set(W.A.sun[0]);u.uSoC.value.set(nc.r,nc.g,nc.b);u.uRa.value=(JOUR[k]||[0,0,0])[2];ve.copy(cam.position).addScaledVector(su.d0,900).project(cam);u.uSe.value.set(ve.x*.5+.5,ve.y*.5+.5);u.uNu.value=W.c.nuit?.35:.75;u.uSat.value=W.c.nuit?1.05:k===6?.95:1.13;{const g=(JOUR[k]||[])[3]||1.05;u.uTe.value.set(g,g,g)}
 fs.m.material=fm[n-1];const ac=R.autoClear;R.render(fs,fc);R.autoClear=ac;pv.copy(PV);pp.copy(cam.position);pret=1}catch(e){panne=1;window.BEAUE=e.message;R.setRenderTarget(null);console.warn('Beauté :',e);R.render(W.scene,cam)}}
const NOM=['simple','moyenne','au boutte'];
return{grain,roues,rend,niv,nom:()=>save.beau==null?`auto (${NOM[niv()]})`:NOM[niv()],change(){save.beau=save.beau==null?2:save.beau===0?null:save.beau-1;if(save.beau==null){delete save.beau;auto=gros?1:2}keep()},get rt(){return rt},U}})();
