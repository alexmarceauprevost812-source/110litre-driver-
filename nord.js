/* ---------- Le voyage du Nord ----------
   Une grosse journée : 420 km de montagnes chargé, pas d'réseau. Le soleil se lève, y se couche, tes yeux ferment, ta tank descend.
   c.rel : où est le relais (diesel, soupe, lit). P.hr : l'heure. P.nSl : les heures dormies. Chargé avant jeu.js : rien de T ou $ en haut */
window.NORD=(()=>{
const LA=30,PR=13;let E=null;
const hr=()=>P.hr||5,txt=()=>{const h=hr()%24,m=Math.floor((h%1)*60);return`${h|0} h ${String(m).padStart(2,'0')}`};
/* La cour du relais est au même niveau que l'chemin */
function sol(w,q,a,H,g){if(q.d<=0)return g;const u=Math.abs(q.s-w.rel.s),k=(1-ss((u-LA)/9))*(1-ss((a-H-PR)/4.5))*ss((a-H+.2)/1.2);return k>0?mix(g,q.y-.1,k):g}
const dans=(w,q)=>w.rel&&q.d>0&&Math.abs(q.s-w.rel.s)<LA+4;
function plan(w){w.rel=w.c.rel?{s:w.c.rel}:null}
function mot(t,bg,fg,w,h,own){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=`700 ${c.height*.62|0}px "Barlow Condensed",system-ui,sans-serif`;x.fillText(t,256,c.height*.54,480);const tx=new T.CanvasTexture(c),m=new T.MeshBasicMaterial({map:tx}),g=new T.PlaneGeometry(w,h);own.push(tx,m,g);return new T.Mesh(g,m)}
function batir(){E=null;const w=W;if(!w.c.nord)return;const own=w.own,sc=w.scene,s0=w.rel.s,vm=lam({flatShading:true}),G=new T.Group(),q0=at(w,s0,0),H=hAt(w,s0);own.push(vm);
 const M=l=>{const g=merge(l);own.push(g);return new T.Mesh(g,vm)},sn='#eef3f8';
 // le bâtiment, dans l'sens du chemin : x s'éloigne du chemin, z suit le chemin
 const x=H+9.5;G.add(M([bx(6,3.2,17,'#8a4a34',x+1,1.6,0),bx(6.8,.3,17.8,'#4a4f55',x+1,3.35,0),bx(6.9,.26,17.9,sn,x+1,3.6,0),bx(.12,2.2,1.1,'#d8d4cc',x-2.05,1.15,1.6),bx(1.2,.2,2.4,'#77706a',x-2.7,.1,1.6),
  bx(.5,1.5,.5,'#5a5d61',x+2.4,4.3,-5),cy(.9,.9,3.6,12,'#c9ced3',x+1.2,1.1,11.5,PI/2),bx(1.6,.5,2.6,'#6a6e73',x+1.2,.3,11.5),
  // le toit des pompes
  bx(6.4,.45,11,'#e9ecef',H+3.2,5.3,-15),bx(6.5,.5,.12,'#b3321c',H+3.2,5.3,-20.5),bx(6.5,.5,.12,'#b3321c',H+3.2,5.3,-9.5),bx(.12,.5,11,'#b3321c',H-.05,5.3,-15),bx(6.4,.2,11,sn,H+3.2,5.6,-15),
  bx(.3,5.2,.3,'#8d9196',H+3.2,2.6,-18.6),bx(.3,5.2,.3,'#8d9196',H+3.2,2.6,-11.4),bx(1.5,.25,9,'#9b958c',H+3.2,.12,-15),
  ...[-17,-13].flatMap(z=>[bx(.75,1.9,.95,'#d9dcdf',H+3.2,1.15,z),bx(.8,.35,1,'#b3321c',H+3.2,2.2,z),cy(.035,.035,1.4,6,'#17181a',H+2.7,1.1,z+.3,0,0,.25),bx(.12,.3,.1,'#1f6f3d',H+2.75,1.5,z+.35)]),
  bx(.35,7,.35,'#6d7278',H+1.6,3.5,-26)]));
 const gl=new T.MeshBasicMaterial({color:0xffd890}),fg=merge([...[-6,-3.4,4.6,7].map(z=>bx(.06,1.1,1.7,'#fff',x-2.03,1.95,z)),bx(5.6,.04,9.6,'#fff',H+3.2,5.05,-15)]);own.push(gl,fg);G.add(new T.Mesh(fg,gl));
 {const a=mot('RELAIS DU NORD','#143a5a','#ffffff',4.4,1.1,own),b=mot('DIESEL · SOUPE · LITS','#f2f0ea','#1c1a18',4.4,.75,own);a.position.set(H+1.6,6.9,-25.7);b.position.set(H+1.6,5.9,-25.7);const a2=a.clone(),b2=b.clone();a2.position.z=b2.position.z=-26.3;a2.rotation.y=b2.rotation.y=PI;G.add(a,b,a2,b2)}
 // deux trucks qui dorment en arrière
 const r=rngOf(9),t1=autre(r,own,1,1);t1.g.position.set(H+4.6,.1,12);G.add(t1.g);
 G.position.set(q0.x,q0.y,q0.z);G.rotation.y=-q0.h;sc.add(G);
 const pl=new T.PointLight(0xffe2a8,0,34,1.3);pl.position.set(H+2,4.4,-14);G.add(pl);
 {const k=(z,d,rr)=>{const q=at(w,s0-z,d),i=Math.floor(q.x/12)*4096+Math.floor(q.z/12),e={x:q.x,z:q.z,r:rr,rock:1},a=w.solid.get(i);a?a.push(e):w.solid.set(i,[e])};k(-17,H+3.2,.8);k(-13,H+3.2,.8);k(-26,H+1.6,.4);for(const z of[-7,-3,1,5,8])k(z,x,2.6)}
 E={w,gl,pl,fo:new T.Color(w.A.fog),j:new T.Color('#b4c6da'),n:new T.Color('#05070b'),c:new T.Color('#d98a62'),k:new T.Color()}}
function debut(){P.hr=5;P.nSl=0;P.nMs=0;P.nRe=0}
const pres=()=>!!(P&&W&&W.rel&&Math.abs(P.s-W.rel.s)<46);
const L=[[.03,'Cinq heures du matin, chargé. 420 km de montagnes en avant de toi'],[.11,'Pus d\'réseau. Ton cell sert juste à r\'garder l\'heure, asteure'],[.27,'Le soleil se lève su\'a montagne. C\'est pour ça qu\'on fait c\'te job-là'],[.41,'Le relais est au kilomètre 200, à droite. Y a du diesel, d\'la soupe pis un lit'],[.62,'Pus un truck, pus une lumière. Juste toi, l\'chemin pis tes montagnes'],[.8,'La noirceur est revenue. Surveille tes yeux'],[.93,'Tu vois les lumières de la cour. Seize heures de route, ami']];
const met=(o,f)=>{if(!o)return;if(o.nL===undefined||o.intensity!==o.nL)o.nB=o.intensity;o.intensity=o.nL=o.nB*f};
function tick(){if(!W||!P||!W.c.nord)return;if(!E||E.w!==W)batir();const c=W.c,f=clamp(P.s/c.L,0,1),pl=mode==='play';if(pl)P.hr=5+13.4*f+(P.nSl||0);const h=hr()%24,n=1-ss((h-6.7)/1.6)*(1-ss((h-15.7)/1.7)),ch=Math.max(0,1-Math.abs(h-7.9)/1.3,1-Math.abs(h-16.2)/1.2)*(1-n*.6),A=W.A,F=W.scene.fog;E.nu=n;
 E.k.copy(E.fo).lerp(E.j,ss((h-8.5)/2)*(1-ss((h-14.5)/1.5))).lerp(E.c,ch*.25).lerp(E.n,n);F.color.copy(E.k);if(W.scene.background&&W.scene.background.isColor)W.scene.background.copy(E.k);F.near=mix(A.n,16,n);F.far=mix(A.f,190,n);W.dome.material.color.setRGB(mix(1,.045,n),mix(1-ch*.04,.06,n),mix(1-ch*.1,.1,n));
 if(!W.hemi)W.scene.children.forEach(o=>{if(o.isHemisphereLight)W.hemi=o;else if(o.isDirectionalLight&&!W.sol1)W.sol1=o});met(W.hemi,mix(1,.24,n));met(W.sol1,mix(1,.05,n));W.spot.intensity=mix(A.spot,5.4,n);if(W.flocons)W.flocons.material.opacity=mix(.8,.4,n);
 E.gl.color.setRGB(mix(.75,1,n),mix(.68,.86,n),mix(.5,.56,n));E.pl.intensity=n*1.5;
 if(!pl||!P.run||P.ch)return;const m=L[P.nMs|0];if(m&&f>=m[0]&&msgT<=0&&P.v>1){P.nMs=(P.nMs|0)+1;if(f<m[0]+.08)say(m[1],4)}}
return{plan,sol,dans,batir,debut,tick,pres,txt,nuit:()=>E&&E.w===W?E.nu:0,mot}})();

/* ---------- Les feux d'forêt ----------
   c.feu : [début, fin] du feu su'l bord du chemin. Le garde-feu t'arrête, l'avion largue son eau, pis tu passes vite.
   c.fum : juste d'la boucane qui vient d'ailleurs. En carrière, l'été, des fois les bois ferment au complet */
window.FEU=(()=>{
let E=null;const el=i=>document.getElementById(i);
/* La carrière : ce que ce tour-là te garde. Toujours pareil pour un même tour */
function jour(n){if(window.FEUK)return FEUK;if(!window.CALEN||CALEN.saison(CALEN.jour())!=='ete')return'';const x=rngOf(n*31+17)();return x<.09?'stop':x<.27?'fum':''}
const stop=n=>jour(n)==='stop'&&save.feuA!==n;
const carte=n=>stop(n)?'<div class="ven"><b>Les bois sont fermés</b><p>Y fait trop sec, le danger d\'feu est extrême. Pus une machine a l\'droit de marcher dans l\'bois. Toute l\'monde attend la pluie.</p><button class="go" data-feu="1" style="width:100%">Attends la pluie, une semaine</button></div>':jour(n)==='fum'?'<p>Y a un feu d\'forêt pas loin. La boucane descend dans l\'chemin, tu verras pas loin en avant.</p>':'';
document.addEventListener('click',e=>{const b=e.target.closest('[data-feu]');if(!b||!save.car)return;save.feuA=save.car.n;CALEN.attend();if(window.VIE)VIE.repose();keep();CAR.dessine()});
/* L'avion : jaune pis rouge, y ramasse son eau dans l'lac */
function avion(own){const j='#f2c21a',r='#c22a1c',n='#2a2c30',g=merge([bx(1.9,2,13,j,0,0,0),bx(1.6,1.5,2.6,j,0,-.1,-7.4),bx(1.7,.5,14.5,r,0,-1,-.4),bx(1.5,.8,1.4,n,0,.9,-5.4),bx(22,.3,2.7,j,0,1.7,-1.2),bx(2.6,.32,2.72,r,-9.8,1.71,-1.2),bx(2.6,.32,2.72,r,9.8,1.71,-1.2),bx(1.1,1.1,3.4,r,-3.6,1.9,-2),bx(1.1,1.1,3.4,r,3.6,1.9,-2),bx(.35,3.6,2.4,r,0,2.6,5.7),bx(7.4,.22,1.7,j,0,3.1,5.8),bx(.5,.7,2.6,j,-8.6,.6,-1),bx(.5,.7,2.6,j,8.6,.6,-1)]),m=lam({flatShading:true}),G=new T.Group(),pg=new T.CylinderGeometry(1.7,1.7,.05,20),pm=new T.MeshBasicMaterial({color:0x222428,transparent:true,opacity:.28,depthWrite:false});own.push(g,m,pg,pm);G.add(new T.Mesh(g,m));for(const x of[-3.6,3.6]){const p=new T.Mesh(pg,pm);p.rotation.x=PI/2;p.position.set(x,1.9,-3.8);G.add(p)}G.visible=false;return G}
let fx=null;function flamme(){if(fx)return fx;const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');for(let y=0;y<128;y++){const v=1-y/127,w=30*Math.pow(1-v,.62)*Math.min(1,v*9+.35);if(w<.6)continue;const q=g.createLinearGradient(32-w,0,32+w,0),a=Math.min(1,(1-v)*1.7)*Math.min(1,v*7+.1),k=v<.45?'255,236,150':'255,170,60';q.addColorStop(0,'rgba(255,70,10,0)');q.addColorStop(.3,`rgba(255,110,20,${a*.8})`);q.addColorStop(.5,`rgba(${k},${a})`);q.addColorStop(.7,`rgba(255,110,20,${a*.8})`);q.addColorStop(1,'rgba(255,70,10,0)');g.fillStyle=q;g.fillRect(0,y,64,1)}return fx=new T.CanvasTexture(c)}
function batir(){E=null;const w=W,c=w.c;if(!c.feu&&!c.fum)return;const own=w.own,sc=w.scene,r=rngOf(41),e=E={w,fo:new T.Color(w.A.fog),bo:new T.Color('#a8663c'),k:new T.Color(),f:1,av:avion(own),fl:[],br:[],bu:[]};sc.add(e.av);if(!c.feu)return;const[a,b]=c.feu,tx=flamme();
 const ms=[0,1,2].map(i=>{const m=new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,opacity:.9,color:[0xffffff,0xffc890,0xff9a60][i]});own.push(m);return m});
 for(let s=a;s<b;s+=4.2)for(const sd of[-1,1]){if(r()<.18)continue;const d=sd*(hAt(w,s)+4+r()*r()*17),q=at(w,s+r()*3,d),m=new T.Sprite(ms[e.fl.length%3]);m.center.set(.5,.04);m.position.set(q.x,groundH(w,q.x,q.z)-.1,q.z);sc.add(m);e.fl.push({m,h:1.8+r()*4.6,p:r()*9,v:6+r()*7})}
 // les braises
 {const N=220,p=new Float32Array(N*3);e.pz=[];for(let i=0;i<N;i++){const s=a+r()*(b-a),q=at(w,s,(r()-.5)*46);p.set([q.x,q.y+r()*14,q.z],i*3);e.pz.push([q.y,1.4+r()*2.6])}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({color:0xff9a3a,size:.13,transparent:true,opacity:.95,depthWrite:false,fog:false,blending:T.AdditiveBlending});e.pt=new T.Points(g,m);e.pt.frustumCulled=false;own.push(g,m);sc.add(e.pt)}
 // les colonnes de boucane
 for(let i=0;i<22;i++){const s=a+(b-a)*r(),q=at(w,s,(r()<.5?-1:1)*(12+r()*26)),m=new T.SpriteMaterial({map:smoothTex,transparent:true,depthWrite:false,opacity:0,color:i%3?0x3a2f2a:0x5c4638,fog:false}),o=new T.Sprite(m);own.push(m);o.position.set(q.x,q.y+6,q.z);sc.add(o);e.bu.push({o,m,y:q.y,t:r(),v:.05+r()*.05,g:9+r()*12})}
 e.pl=new T.PointLight(0xff7a2a,0,60,1.1);sc.add(e.pl);
 // le garde-feu, son pickup rouge pis son arrêt
 const sS=e.sS=a-46,H=hAt(w,sS),vm=lam();own.push(vm);const tr=makePickup(0xb01c18);{const q=at(w,sS+4,-(H+.6));tr.g.position.set(q.x,groundH(w,q.x,q.z)+.1,q.z);tr.g.rotation.y=-q.h+.12;sc.add(tr.g);const gy=e.gy=new T.Mesh(new T.CylinderGeometry(.14,.16,.2,10),glow(0xff3a1a));own.push(gy.geometry,gy.material);gy.position.set(0,2.05,-.2);tr.g.add(gy)}
 const g=merge([bx(.42,.75,.26,'#e8b21c',0,1.2,0),bx(.44,.08,.28,'#f4f6f8',0,1.2,0),bx(.38,.85,.24,'#2b3a4a',0,.42,0),bx(.24,.26,.24,'#d9a888',0,1.74,0),bx(.34,.13,.36,'#c22a1c',0,1.93,0),bx(.12,.6,.12,'#e8b21c',-.3,1.32,.12,-.9),bx(.12,.6,.12,'#e8b21c',.3,1.25,0),bx(.05,2.1,.05,'#d9dcdf',-.36,1.3,.42)]);own.push(g);const ho=e.ho=new T.Group();ho.add(new T.Mesh(g,vm));
 const pa=NORD.mot('ARRÊT','#c4161c','#ffffff',.8,.62,own),pb=NORD.mot('LENT','#f0a81c','#17110a',.8,.62,own);for(const p of[pa,pb]){p.position.set(-.36,2.5,.46);ho.add(p)}pb.visible=false;e.pa=pa;e.pb=pb;{const q=at(w,sS+1,-H*.55);ho.position.set(q.x,q.y+crown(H,H*.55),q.z);ho.rotation.y=-q.h;sc.add(ho)}}
function debut(){P.fe={k:0,t:0,v:0};if(E&&E.w===W){E.f=1;E.av.visible=false;if(E.pa){E.pa.visible=true;E.pb.visible=false}}}
/* Y passe d'un bord à l'autre du chemin */
function vole(s,u,ht){const e=E,q=at(W,s,(u-.5)*560),h=at(W,s,0).h;e.av.visible=u>=0&&u<=1;e.av.position.set(q.x,at(W,s,0).y+ht+26*Math.pow(Math.abs(u-.5)*2,2),q.z);e.av.rotation.order='YXZ';e.av.rotation.set((u-.5)*.2,-h-PI/2,Math.sin(u*9)*.05)}
function tick(dt){if(!W||!P||!W.c.feu&&!W.c.fum)return;if(!E||E.w!==W)batir();const e=E,c=W.c,o=P.fe||(P.fe={k:0,t:0,v:0}),A=W.A,F=W.scene.fog,pl=mode==='play',mid=c.feu?(c.feu[0]+c.feu[1])/2:0,D=c.feu?Math.max(0,Math.abs(P.s-mid)-(c.feu[1]-c.feu[0])/2):0,z=c.feu?clamp(1-D/620,0,1):.92,f1=c.feu?ss(clamp(1-D/110,0,1)):0;
 e.k.copy(e.fo).lerp(e.bo,.25+z*.7);F.color.copy(e.k);if(W.scene.background&&W.scene.background.isColor)W.scene.background.copy(e.k);F.near=mix(A.n,4,z);F.far=mix(A.f,150,z)-f1*38;W.dome.material.color.setRGB(1-z*.12,1-z*.42,1-z*.62);
 const t=(e.t=(e.t||0)+dt);
 if(c.fum){if(pl&&P.run&&!P.fuM&&P.s>c.L*.3&&!P.ch&&!P.vire){P.fuM=1;o.v=.001;cb('Les gars, y a un avion d\'eau qui passe au-dessus du chemin')}if(o.v){o.v+=dt/8.5;if(o.a==null)o.a=P.s+90;vole(o.a,o.v,44);if(o.v>1){o.v=0;e.av.visible=false}}return}
 // les flammes
 const am=mix(.16,1,e.f);for(const q of e.fl){const k=q.h*am*(.78+.22*Math.sin(t*q.v+q.p)+.12*Math.sin(t*q.v*2.3+q.p*3));q.m.scale.set(k*.62*(1+.12*Math.sin(t*q.v*1.7)),k,1)}
 {const p=e.pt.geometry.attributes.position,a=p.array;for(let i=0;i<e.pz.length;i++){a[i*3]+=Math.sin(t*1.7+i)*dt*.9;a[i*3+1]+=e.pz[i][1]*dt;if(a[i*3+1]>e.pz[i][0]+15)a[i*3+1]=e.pz[i][0]}p.needsUpdate=true;e.pt.material.opacity=.25+.7*e.f}
 for(const q of e.bu){q.t=(q.t+dt*q.v)%1;q.o.position.y=q.y+3+q.t*62;q.o.scale.setScalar(q.g*(.6+q.t*2.4));q.m.opacity=.5*Math.min(1,q.t*6)*(1-q.t)*mix(.75,1,e.f)}
 {const q=at(W,clamp(P.s+16,c.feu[0],c.feu[1]),t%2<1?9:-9);e.pl.position.set(q.x,q.y+3,q.z);e.pl.intensity=(1.5+.4*Math.sin(t*13)+.3*Math.sin(t*29))*mix(.35,1,e.f)*clamp(1-D/90,0,1)}
 e.gy.material.color.setHex(Math.sin(t*9)>0?0xff3a1a:0x3a0a06);
 if(!pl||P.ch||!P.run)return;o.t+=dt;const g=e.sS-P.s;
 if(!o.m1&&P.s>60&&msgT<=0){o.m1=1;say('Ça sent la boucane. Le feu est rendu au bord du chemin, plus loin',3.6)}
 if(!o.m2&&g<330&&g>60){o.m2=1;cb('Garde-feu au truck qui s\'en vient : arrête à moi, l\'avion va larguer')}
 if(!o.m3&&g<120&&g>14&&P.v>3&&msgT<=0){o.m3=1;say('Arrête au garde-feu, en avant à gauche',2.4)}
 if(o.k===0){if(g<30&&g>-3&&Math.abs(P.v)<.3){o.k=1;o.t=0;P.hold=true;cb('Bouge pas de là, l\'avion s\'en vient par la gauche')}else if(g<-8){o.k=5;o.t=0;cb('Heille ! Où c\'est qu\'tu t\'en vas ? L\'avion a pas largué !');avis('Avis : t\'as passé l\'garde-feu sans arrêter','feu')}}
 else if(o.k===1||o.k===2){if(g<-8){o.k=5;o.t=0;cb('Woh ! J\'t\'ai pas dit d\'passer !')}
  if(o.k===1&&o.t>2.2){o.k=2;o.t=0;o.v=0}else if(o.k===2){o.v+=dt/8.5;vole(mid-(c.feu[1]-c.feu[0])*.3,o.v,30);
   if(o.v>.4&&o.v<.66&&(o.w=(o.w||0)+dt*46)>1){o.w=0;const p=e.av.position;for(let i=0;i<2;i++){const n=boucane(p.x+(Math.random()-.5)*5,p.y-2,p.z+(Math.random()-.5)*5,.95);if(n){n.no=3.2;n.L=2.3;n.v.set((Math.random()-.5)*4,-11-Math.random()*5,(Math.random()-.5)*4);n.m.material.color.set('#eaf3fa')}}if(!o.s){o.s=1;snd.air();setTimeout(()=>snd.air(),200);setTimeout(()=>snd.thud(.7),1500)}}
   if(o.v>.6)e.f=Math.max(.05,e.f-dt*.5);if(o.v>1){o.k=3;o.t=0;e.av.visible=false;e.pa.visible=false;e.pb.visible=true;cb('C\'est beau, envoye ! Passe pis arrête pas là-d\'dans')}}}
 else if(o.k===3){e.f=Math.min(.55,e.f+dt*.011);if(P.s>c.feu[1]+30){o.k=4;say('T\'es passé d\'l\'autre bord. Respire, ami',2.8)}}
 else if(o.k===5){if(D<=0){o.h=(o.h||0)+dt;P.vib=Math.max(P.vib,.06);if(o.h>2&&!o.h1){o.h1=1;say('Ça chauffe en titi ! Ton voyage commence à fumer, sors de d\'là',3)}if(o.h>7&&!o.h2){o.h2=1;loseLogs(4);say('Y a des billots qui ont pris en feu, tu les as pardus',3)}}else if(P.s>c.feu[1]+30){o.k=4;say('T\'es passé, mais c\'était fou raide. La prochaine fois, attends l\'avion',3.4)}}}
return{jour,stop,carte,debut,batir,tick}})();
