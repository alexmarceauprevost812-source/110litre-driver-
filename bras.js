/* ---------- Le vrai bras ----------
   Dans la cabine : le bras de vitesse au plancher, la switch du Jacob dans le dash, l'auxiliaire. On les pogne avec la souris ou le doigt. */
window.BRAS=(()=>{
const cr=ph({shininess:140,specular:0xffffff}),noir=ph({shininess:60,specular:0x777777}),B=o=>new T.MeshBasicMaterial(Object.assign({fog:false},o));
// le bras : soufflet, tige chromée croche, pommeau avec sa languette de basse-haute
const L=new T.Group(),t=new T.Group();
const tige=new T.CatmullRomCurve3([[0,0,0],[0,.2,.012],[0,.4,.03],[0,.56,0],[0,.66,0]].map(a=>new T.Vector3(...a)));
t.add(new T.Mesh(merge([[new T.TubeGeometry(tige,30,.0095,10),'#d3d6da',0,0,0]]),cr));
t.add(new T.Mesh(merge([[new T.CylinderGeometry(.024,.03,.05,18),'#141315',0,.665,0],[new T.SphereGeometry(.031,20,14),'#1a181b',0,.7,0],[new T.CylinderGeometry(.013,.013,.05,10),'#2a282c',0,.625,0]]),noir));
const cap=document.createElement('canvas');cap.width=cap.height=128;const capT=new T.CanvasTexture(cap),pas=new T.Mesh(new T.CircleGeometry(.0235,26),B({map:capT}));pas.position.set(0,.7272,.0182);pas.rotation.x=-.98;t.add(pas);
const lang=new T.Mesh(merge([bx(.017,.03,.014,'#3a393d',0,0,0),bx(.012,.004,.016,'#8a8d92',0,0,0)]),cr);lang.position.set(0,.668,.031);t.add(lang);
const btM=ph({shininess:90,specular:0xaaaaaa}),bt=new T.Group();bt.add(new T.Mesh(new T.BoxGeometry(.016,.03,.021),btM));bt.position.set(-.0315,.696,.014);t.add(bt);const couleur=()=>{const c=save.bo===13?'#d3261a':'#a3a7ad';btM.color.set(c);btM.emissive.set(c).multiplyScalar(.55)};couleur();
const souf=new T.Mesh(merge([0,1,2,3,4].map(i=>[new T.CylinderGeometry(.03+.014*(4-i)*.9,.045+.014*(4-i),.035,18),i%2?'#1c1a1c':'#121113',0,.01+i*.033,0])),noir);L.add(t,souf);poste.add(L);
// la plaque dans le dash : la grille de vitesses, pis les deux switchs du Jacob
const D=new T.Group(),pc=document.createElement('canvas');pc.width=512;pc.height=300;const pT=new T.CanvasTexture(pc);pT.anisotropy=4;
D.add(new T.Mesh(merge([bx(.236,.142,.012,'#0e0d0f',0,0,-.004)]),noir));const pl=new T.Mesh(new T.PlaneGeometry(.226,.1324),B({map:pT}));pl.position.z=.0032;D.add(pl);
const sw=x=>{const g=new T.Group();g.add(new T.Mesh(merge([bx(.034,.05,.016,'#29272b',0,0,.004),bx(.024,.004,.018,'#8a8d92',0,.017,.0045),bx(.024,.004,.018,'#8a8d92',0,-.017,.0045)]),noir));g.position.set(x,-.012,.009);D.add(g);return g},s1=sw(.027),s2=sw(.082);poste.add(D);
let sig='',capS='',vis=0;
function peins(){const n=!!W.c.nuit,g=pc.getContext('2d'),j=inp.jk|0,a=[P.gear,P.hi,j,n,V.split,demiL()].join();if(a===sig)return;sig=a;const f='"Barlow Condensed",sans-serif',enc=n?'#ffb27a':'#f1ede6';g.fillStyle=n?'#120d0c':'#1d1a1b';g.fillRect(0,0,512,300);g.strokeStyle='#4a4549';g.lineWidth=4;g.strokeRect(5,5,502,290);g.beginPath();g.moveTo(258,20);g.lineTo(258,280);g.stroke();g.textAlign='center';g.textBaseline='middle';
 // grille
 const X=c=>132+c*74;g.strokeStyle=n?'#7a4632':'#8b858a';g.lineWidth=7;g.beginPath();g.moveTo(X(-1),128);g.lineTo(X(1),128);for(const c of[-1,0,1]){g.moveTo(X(c),76);g.lineTo(X(c),180)}g.stroke();const cur=P.gear?slotOf(P.gear):null;
 for(const s of V.slots){const o=s===cur,x=X(s[0]),y=s[1]<0?44:212,v=s[2]<0?'R':s[2]===.5?'Low':s[2]+(P.hi?V.split:0);if(o){g.fillStyle='#ff7a2f';g.beginPath();g.arc(x,y,28,0,7);g.fill()}g.fillStyle=o?'#1a0d06':enc;g.font=`700 ${v==='Low'?30:44}px ${f}`;g.fillText(v,x,y+2)}
 g.fillStyle=P.hi?'#ff7a2f':enc;g.font='700 30px '+f;g.fillText((P.hi?'HAUTE':'BASSE')+(demiL()?' · L':' · H'),132,266);
 // jacob
 g.fillStyle=j?'#ffb02e':enc;g.font='700 40px '+f;g.fillText('JACOB',384,40);if(j){g.fillStyle='#ffb02e';g.beginPath();g.arc(478,40,9,0,7);g.fill()}
 g.fillStyle=enc;g.font='600 27px '+f;g.fillText(j?'ON':'OFF',318,266);for(const k of[1,2,3]){g.fillStyle=j===k?'#ffb02e':n?'#7a5a48':'#8f898d';g.font=(j===k?'700 36px ':'600 28px ')+f;g.fillText(k*2,442+(k-2)*42,266)}pT.needsUpdate=true}
function pomme(){const n=!!W.c.nuit,a=gn(P.gear)+n;if(a===capS)return;capS=a;const g=cap.getContext('2d');g.fillStyle='#2a272b';g.fillRect(0,0,128,128);g.strokeStyle='#c9ccd0';g.lineWidth=7;g.beginPath();g.arc(64,64,56,0,7);g.stroke();g.fillStyle=n?'#ff6a3a':'#f4efe8';g.textAlign='center';g.textBaseline='middle';const v=String(gn(P.gear));g.font=`700 ${v.length>1?52:80}px "Barlow Condensed",sans-serif`;g.fillText(v,64,68);capT.needsUpdate=true}
/* Où ça va dans la cabine, selon l'écran */
let po=null;function placeB(){const p=cam.aspect<.8;if(p===po)return;po=p;if(p){L.position.set(.165,-1.09,-.7);D.position.set(.262,-.437,-1.187);D.scale.setScalar(.98)}else{L.position.set(.56,-.985,-.79);D.position.set(.522,-.592,-1.187);D.scale.setScalar(1.12)}if(poste.ax)poste.ax.position.set(p?.05:.73,p?-1.05:-.85,p?-.62:-.84)}
const RX=.17,RZ=.15;
function tick(dt){vis=1;placeB();const vb=calm?0:P.vib,jx=(Math.random()-.5)*vb*.05,jy=(Math.random()-.5)*vb*.05,k=Math.min(1,dt*(K.held?30:16));t.rotation.z+=(-K.x*RX+jx-t.rotation.z)*k;t.rotation.x+=(K.y*RZ+jy-t.rotation.x)*k;bt.rotation.z+=((P.sp===0?.2:-.2)-bt.rotation.z)*Math.min(1,dt*20);lang.position.y+=((P.hi?.684:.655)-lang.position.y)*Math.min(1,dt*18);
 const j=inp.jk|0;s1.rotation.x+=((j?-.3:.3)-s1.rotation.x)*Math.min(1,dt*20);s2.rotation.x+=((j?(2-j)*.3:.3)-s2.rotation.x)*Math.min(1,dt*20);peins();pomme()}
/* ---------- Pogner ---------- */
const v3=new T.Vector3(),ecr=(o,x,y,z)=>{v3.set(x,y,z);o.localToWorld(v3);v3.project(cam);return v3.z>1?null:[(v3.x+1)/2*innerWidth,(1-v3.y)/2*innerHeight]};
const actif=()=>mode==='play'&&P&&V===CAMION&&poste.visible&&!P.clos&&!(P.ch&&P.ch.ar&&!P.ch.fini&&!P.ch.cab);
const pres=(a,x,y,r)=>a&&Math.hypot(a[0]-x,a[1]-y)<r;
function vise(x,y,tac){if(!actif())return null;const m=tac?1.35:1,k=ecr(t,0,.7,0),b=ecr(t,0,.6,0);if(pres(k,x,y,42*m)||pres(b,x,y,30*m))return'bras';if(poste.ax.visible&&pres(ecr(poste.ax,0,.43,0),x,y,40*m))return'aux';
 const a=ecr(D,.002,.066,0),c=ecr(D,.113,-.066,0);if(a&&c&&x>a[0]-6&&x<c[0]+10&&y>a[1]-8&&y<c[1]+10)return x<(a[0]+c[0])/2?'jon':'jnb';return null}
let id=null,q='',x0=0,y0=0,k0=[0,0],ux=60,uy=50,tot=0;
const bouton=e=>e.target.closest&&e.target.closest('button,input,a,label,#menu,#film');
addEventListener('pointerdown',e=>{if(!actif()||id!==null||bouton(e))return;const z=vise(e.clientX,e.clientY,e.pointerType==='touch');if(!z)return;e.preventDefault();e.stopPropagation();
 if(z==='jon'){const j=inp.jk|0;if(j)BR.der=j;jac(j?0:BR.der||3);return}
 if(z==='jnb'){const j=inp.jk|0;jac(j?j%3+1:BR.der||3);return}
 if(e.button===2){if(z==='bras')range();return}
 id=e.pointerId;q=z;x0=e.clientX;y0=e.clientY;tot=0;k0=[K.x,K.y];try{e.target.setPointerCapture(id)}catch(_){}
 if(z==='bras'){const r=t.rotation.clone();t.rotation.set(0,0,-RX);t.updateMatrixWorld();const a=ecr(t,0,.7,0);t.rotation.set(0,0,RX);t.updateMatrixWorld();const b=ecr(t,0,.7,0);ux=Math.max(38,Math.abs(a[0]-b[0])/2);t.rotation.set(RZ,0,0);t.updateMatrixWorld();const c=ecr(t,0,.7,0);t.rotation.set(-RZ,0,0);t.updateMatrixWorld();const d=ecr(t,0,.7,0);uy=Math.max(38,Math.abs(c[1]-d[1])/2);t.rotation.copy(r);t.updateMatrixWorld();if(!save.easy){K.held=true;K.tx=K.x;K.ty=K.y}}
 document.body.style.cursor='grabbing'},true);
addEventListener('pointermove',e=>{if(id===null){if(e.pointerType==='mouse'){const z=!bouton(e)&&vise(e.clientX,e.clientY);document.body.style.cursor=z==='bras'||z==='aux'?'grab':z?'pointer':''}return}if(e.pointerId!==id)return;e.stopPropagation();const dx=e.clientX-x0,dy=e.clientY-y0;tot=Math.max(tot,Math.hypot(dx,dy));if(q==='bras'&&!save.easy){K.tx=k0[0]+dx/ux;K.ty=k0[1]+dy/uy}},true);
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId!==id)return;e.stopPropagation();const dy=e.clientY-y0,z=q;id=null;q='';document.body.style.cursor='';
 if(z==='bras'){if(!save.easy)leverDrop();if(n==='pointerup'){if(tot<8){const c=ecr(t,0,.7,0),b=ecr(t,-.0315,.696,.014);if(c&&b&&x0<(c[0]+b[0])/2)demi();else range()}else if(save.easy&&Math.abs(dy)>16)shift(dy<0?1:-1)}}
 else if(z==='aux'&&n==='pointerup'){if(tot<8)aux((P.ax+1)%3);else if(Math.abs(dy)>12)aux(P.ax+(dy<0?1:-1))}},true);
/* ---------- Les pédales à l'écran : juste sur un téléphone, ou si tu les demandes ---------- */
const doigt=matchMedia('(pointer:coarse)').matches,ped=()=>save.ped==null?doigt:!!save.ped;
function mets(){const h=$('hud').classList;h.toggle('sansped',!ped());h.toggle('vrai',V===CAMION&&!!V.cams[camI%V.cams.length].p);if($('gp'))$('gp').textContent='Pédales à l\'écran : '+(ped()?'oui':'non, au clavier')}
$('gp').onclick=()=>{save.ped=ped()?0:1;keep();mets()};mets();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{sig=capS=''});
const BR={couleur,tick,mets,vise,ecr,t,D,ped,der:3,refais(){sig=capS=''}};return BR})();
