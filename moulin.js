/* ---------- La cour du moulin ----------
   Au bout du grand chemin : la barrière, la balance avec sa guérite, les rangées de billots, la grosse pelle qui te vide,
   pis le moulin : convoyeurs, copeaux, séchoirs, planches empaquetées. u : mètres passé la barrière, d : à droite du centre. */
window.MOUL=(()=>{
const HW=30,FIN=236,PES=44,VID=112,oui=c=>!!(c.main&&c.v===CAMION&&!c.rond&&!c.film);
/* Le terrain : on rallonge le chemin tout droit, à plat, pis on l'élargit */
function rallonge(c,p){const st=c.step,n=Math.round(c.L/st),e=p[n];p.length=n+1;for(let i=1;i<=(FIN+34)/st;i++)p.push({x:e.x+Math.sin(e.h)*st*i,z:e.z-Math.cos(e.h)*st*i,h:e.h,k:0})}
function aplat(c,p,hv){const y0=p[Math.round(c.L/c.step)].y;for(let i=0;i<p.length;i++){const s=p[i].s-c.L;p[i].y=mix(p[i].y,y0,ss((s+130)/120));hv[i]+=(HW-c.half)*ss((s-3)/16)*ss((FIN+18-s)/16)}}
const larg=(w,s)=>w.moul&&s>w.c.L+2;
let M=null,led=null;
const texte=(w,h,f)=>{const g=document.createElement('canvas');g.width=w;g.height=h;f(g.getContext('2d'));return new T.CanvasTexture(g)};
function bati(w,sc,own,vm,solidAdd){
 const c=w.c,L=c.L,sn=!!c.snow,H=c.half,o=new T.Object3D(),B=at(w,L,0),G=new T.Group();G.position.set(B.x,B.y,B.z);G.rotation.y=-B.h;sc.add(G);
 // dans G : x = d, z = -u
 const mur=(u0,u1,d0,d1,r=1.6)=>{for(let u=u0;u<=u1;u+=r*1.5)for(const d of[d0,d1]){const q=at(w,L+u,d);solidAdd(q.x,q.z,r,1)}for(let d=d0;d<=d1;d+=r*1.5)for(const u of[u0,u1]){const q=at(w,L+u,d);solidAdd(q.x,q.z,r,1)}};
 const add=(l,m=vm)=>{const g=merge(l),k=new T.Mesh(g,m);G.add(k);own.push(g);return k};
 // la cour : gravelle, écorce pis bouette, par-dessus le chemin
 {const P=[],C=[],I=[],a=new T.Color(sn?'#dfe6ec':c.wet?'#5b4a3c':'#8d7f70'),b=new T.Color(sn?'#b9c4cd':c.wet?'#44372c':'#6b5a49'),k=new T.Color(),nx=30,nz=60;
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const u=20+j/nz*(FIN-20),d=-HW+1+i/nx*(HW-1)*2,q=at(w,L+u,d),x=d,z=-u,H2=hAt(w,L+u),v=Math.min(1,Math.abs(d)/H2),y=v<.5?mix(crown(H,0),crown(H,H*.5),v*2):mix(crown(H,H*.5),.02,v*2-1);P.push(x,y+.03,z);const t=clamp(.5+noise(q.x*3,q.z*3)*.7+(Math.abs(Math.abs(d-2.7)-1)<1.1?.45:0),0,1);k.copy(a).lerp(b,t);C.push(k.r,k.g,k.b)}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const v=j*(nx+1)+i;I.push(v,v+1,v+nx+1,v+1,v+nx+2,v+nx+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();const m=new T.MeshLambertMaterial({vertexColors:true});G.add(new T.Mesh(g,m));own.push(g,m)}
 // clôture et barrière ouverte
 {const l=[],y0=-.3;for(const s of[-1,1]){for(let d=9;d<=HW+4;d+=3)l.push(cy(.06,.06,2.6,5,'#8f959b',s*d,1.1+y0,-14));for(const y of[.5,1.4,2.3])l.push(bx(HW-4,.04,.04,'#a5abb1',s*(HW/2+6.5),y+y0,-14));
   l.push(bx(.5,3.2,.5,'#d8d2c6',s*8.6,1.4,-14),bx(.12,1.6,6,'#c6452b',s*8.4,1.2,-17.4),cy(.08,.08,6,6,'#c6452b',s*8.4,1.5,-17.4,PI/2-.24))}add(l);for(const s of[-1,1]){const q=at(w,L+14,s*8.6);solidAdd(q.x,q.z,.5,1)}}
 // la balance : le deck d'acier, les bordures jaunes, la guérite
 add([bx(4.2,.12,28,'#5c6167',2.7,.16,-PES+1.4),...[0,1,2,3,4,5,6].map(i=>bx(4.2,.02,.1,'#33373b',2.7,.23,-PES+14.4-i*4.35)),bx(.18,.34,28,'#e8b21a',.45,.3,-PES+1.4),bx(.18,.34,28,'#e8b21a',4.95,.3,-PES+1.4),
  bx(3.4,2.9,5,'#e9e3d6',10.2,1.55,-PES-3),bx(3.9,.2,5.6,'#4a4f55',10.2,3.1,-PES-3),bx(.1,1.1,2.6,c.nuit?'#ffd98a':'#28343c',8.46,1.9,-PES-3.4),bx(1,2,.08,'#8b3a2a',10.6,1.1,-PES-.46),bx(1,1.1,.12,'#40464c',8.2,1.4,-PES+.6)]);mur(PES,PES+6,8.8,11.6,1);
 {const g=document.createElement('canvas');g.width=256;g.height=96;const t=new T.CanvasTexture(g),m=new T.MeshBasicMaterial({map:t,fog:false}),ge=new T.PlaneGeometry(4.4,1.65),b=new T.Mesh(ge,m);b.position.set(8.3,4.6,-PES-11);b.rotation.y=-.18;G.add(b);own.push(t,m,ge);led={g,t};add([bx(4.7,1.9,.15,'#17191c',8.32,4.6,-PES-11.12,0,-.18),cy(.09,.09,4.4,6,'#6d7277',7,2,-PES-11.3),cy(.09,.09,4.4,6,'#6d7277',9.6,2,-PES-11)]);for(const d of[7,9.6]){const q=at(w,L+PES+11,d);solidAdd(q.x,q.z,.3,1)}affiche('STOP')}
 // les rangées de billots, des deux bords
 {const rg=rngOf(41),ge=new T.CylinderGeometry(.19,.16,5.2,7);ge.rotateZ(PI/2);const l=[];const rang=(u,d,n,rows)=>{for(let j=0;j<rows;j++)for(let i=0;i<n-j;i++)l.push([d,.25+j*.33,-(u+(i-(n-j)/2)*.39),(rg()-.5)*.06])};
  for(let k=0;k<5;k++)for(const d of[-15.5,-22])rang(70+k*15.5,d,34,13-(k*3+(d<-20?2:0))%4);rang(74,22,26,11);rang(150,24,24,9);
  const m=new T.MeshLambertMaterial({color:0x8a6247}),im=new T.InstancedMesh(ge,m,l.length);im.frustumCulled=false;l.forEach(([x,y,z,r],i)=>{o.position.set(x,y,z);o.rotation.set(0,r,0);o.scale.setScalar(1);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,col.setHSL(.065,.28,.5+rg()*.45))});G.add(im);own.push(im,ge,m);mur(63,139,-24.6,-12.9,2);mur(69,79,19.4,24.6,1.6);mur(145,155,21.4,26.6,1.6);
  if(sn){const nl=[];for(let k=0;k<5;k++)for(const d of[-15.5,-22])nl.push(bx(5,.2,7.6,'#f1f5f9',d,.4+(13-(k*3+(d<-20?2:0))%4)*.33,-(70+k*15.5)));add(nl)}}
 // le moulin
 {const T1='#a9b4ba',T2='#7f8b92',RO=sn?'#eef3f7':'#6f2f26',l=[bx(40,9,17,T1,6,4.5,-196),bx(41,.5,9.4,RO,6,10.1,-191.7,.27),bx(41,.5,9.4,RO,6,10.1,-200.3,-.27),bx(39.6,2.4,.4,T1,6,9.6,-196),
   bx(11,6,11,T2,-19,3,-193),bx(11.6,.4,11.6,RO,-19,6.2,-193),bx(7,14,7,T1,20,7,-206),bx(7.5,.4,7.5,RO,20,14.2,-206)];
  for(let d=-13;d<=25;d+=1.6)l.push(bx(.12,8.6,.1,'#98a4ab',d,4.4,-187.45));
  for(const d of[-9,2,13])l.push(bx(5,5,.12,'#3a4046',d,2.5,-187.4),bx(5.3,.25,.2,'#e8b21a',d,5.1,-187.4));for(let d=-11;d<=23;d+=4.2)l.push(bx(2,.9,.12,c.nuit||c.sky===8?'#ffd98a':'#4d5f6b',d,7.2,-187.4));
  // table à billots pis convoyeur qui monte dans le moulin
  l.push(bx(5,.5,17,'#4d5257',19,2.2,-176,-.12),bx(.25,1.1,17,'#d0861f',16.4,2.7,-176,-.12),bx(.25,1.1,17,'#d0861f',21.6,2.7,-176,-.12));for(const z of[-169,-175,-181])for(const x of[17,21])l.push(bx(.3,2.4,.3,'#4d5257',x,1.1,z));
  for(let i=0;i<9;i++)l.push([(g=>(g.rotateZ(PI/2),g))(new T.CylinderGeometry(.18,.18,4.8,6)),'#9a6e4c',19,2.75+i*.2,-169.5-i*1.7]);
  // les copeaux : convoyeur dans les airs pis la montagne
  l.push(bx(1.5,1.3,27,'#c9762a',-20,11.2,-181,.32),bx(.4,13,.4,'#4d5257',-20.7,6.4,-170),bx(.4,13,.4,'#4d5257',-19.3,6.4,-170));
  l.push([new T.ConeGeometry(9,8.5,18),sn?'#e6d3b3':'#d9b98a',-19,4,-162],[new T.ConeGeometry(5,4,14),'#caa676',-12.5,1.8,-159]);
  // séchoirs, cheminée
  l.push(bx(9,5,8,'#8c979d',-4,2.5,-222),bx(9,5,8,'#8c979d',6,2.5,-222),cy(.8,1,17,10,'#b9bdc0',27.5,8.5,-199),cy(.85,.85,1.4,10,'#b3402a',27.5,16.2,-199),bx(6,5,6,T2,27,2.5,-196));
  const m=add(l);m.material=vm;mur(186,206,-14,26,2.2);mur(187,200,-25,-13,2);mur(168,186,15.6,22.4,1.6);mur(155,168,-26,-10,2.4)}
 // planches empaquetées, prêtes à partir
 {const l=[],rg=rngOf(17);for(let i=0;i<4;i++)for(let j=0;j<2;j++)for(let k=0;k<3;k++){const h=3-(i+j)%2;if(k<h)l.push(bx(3.6,1.05,2.2,k===h-1?'#eceae4':'#e0bd85',-7+i*4.4,.62+k*1.18,-(170+j*3.4)),bx(3.7,.1,.2,'#6b4b37',-7+i*4.4,.06+k*1.18,-(170+j*3.4)))}
  // loader jaune à fourches
  l.push(bx(2,1.2,4.4,'#e0a01e',-2,1.6,-160),bx(1.5,1.5,1.5,'#2a343b',-2,2.9,-159.4),bx(1.6,.1,1.6,'#e0a01e',-2,3.7,-159.4),bx(1.5,.2,1.8,'#33363a',-2,.9,-163));for(const x of[-1,1])for(const z of[-158.6,-161.4])l.push([wheelG.clone(),'#1c1b1b',-2+x*1.1,.62,z]);add(l);mur(168,175,-9,8.4,1.4);mur(157.6,163,-3,-1,1)}
 // poteaux de lumière
 {const l=[],gl=[];for(const[u,d]of[[30,-10],[92,-9.5],[134,11],[165,10.5]]){l.push(cy(.12,.18,12,6,'#7d8388',d,6,-u),bx(2.4,.16,.3,'#7d8388',d,12,-u));for(const k of[-.9,.9])gl.push(bx(.7,.16,.5,'#fff',d+k,11.86,-u));const q=at(w,L+u,d);solidAdd(q.x,q.z,.35,1);if(c.nuit||c.sky===8)if(u===92||u===165){const p=new T.PointLight(0xffdfa8,1.5,58,1.3);p.position.set(d+(d<0?4:-4),11,-u);G.add(p)}}add(l);const m=glow(c.nuit||c.sky===8||c.sky===5?0xfff0c4:0xc9ccd0);add(gl,m);own.push(m)}
 // vapeur : cheminée et séchoirs
 const vap=[...Array(16)].map((_,i)=>{const m=new T.SpriteMaterial({map:smoothTex,color:sn?0xffffff:0xe9e4df,transparent:true,opacity:0,depthWrite:false}),s=new T.Sprite(m);G.add(s);own.push(m);return{s,m,t:i/16,x:i%4?27.5:1,y:i%4?17:5.5,z:i%4?-199:-222}});
 M={G,vap,L};w.moul=1}
function affiche(t){if(!led)return;const k=led.g.getContext('2d');k.fillStyle='#120605';k.fillRect(0,0,256,96);k.fillStyle=t==='VA-T\'EN'||t==='VAS-Y'?'#3dff6a':'#ff3a22';k.font='700 '+(t.length>6?58:70)+'px "Barlow Condensed",monospace';k.textAlign='center';k.textBaseline='middle';k.fillText(t,128,50,240);led.t.needsUpdate=true}
/* La vapeur, à chaque image */
function vapeur(dt){if(!M||!W||!W.moul)return;for(const v of M.vap){v.t+=dt*.16;if(v.t>1)v.t-=1;const a=v.t;v.s.position.set(v.x+a*a*7,v.y+a*13,v.z+Math.sin(a*5+v.x)*1.2);v.s.scale.setScalar(2+a*8);v.m.opacity=.55*Math.min(1,a*6)*(1-a)}}
const dit=(t,d=3)=>{say(t,d);snd.cb();window.CAR&&CAR.VX.dit(t)};
/* 0 on arrive, 1 pesé, 2 on se fait vider, 3 fini */
function tick(dt){
 const u=P.s-W.c.L,v=Math.abs(P.v);P.mo=P.mo||0;P.mh=(P.mh||0)-dt;if(P.tG==null)P.tG=P.t;
 if(P.mo===0){
  if(!P.mA){P.mA=1;affiche('STOP');dit('Bienvenue au moulin. Embarque sur la balance, à droite, pis arrête',3.6);P.mh=6}
  const dedans=Math.abs(u-PES)<4&&Math.abs(P.d-2.7)<1.5;
  if(dedans&&v<.25){P.mT=(P.mT||0)+dt;P.v=0;if(!P.mP){P.mP=1;affiche('----')}if(P.mT>1.6)pesee()}else{P.mT=0;if(P.mP){P.mP=0;affiche('STOP')}
   if(u>PES+16){pesee(1)}
   else if(P.mh<=0&&msgT<=0){P.mh=4;say(Math.abs(P.d-2.7)>=1.5&&u>PES-22?'T\'es à côté de la balance':u<PES-4?'Balance : avance encore':u>PES+4?'Trop loin, recule un peu':v>=.25?'Woh ! Arrête, t\'es dessus':'',2)}}}
 else if(P.mo===1){
  if(P.mh<=0&&msgT<=0){P.mh=7;say(u<VID-4?'Va te placer à côté de la grosse pelle, à droite':u>VID+5?'Trop loin, recule à la hauteur de la pelle':Math.abs(P.d-3)>4?'Approche-toi de la pelle':'C\'est beau, arrête icitte',2.4)}
  if(Math.abs(u-VID)<6&&Math.abs(P.d-3)<4.5&&v<.25){if(!(window.CHAINE&&P.chn&&CHAINE.ote()))vide()}}}
function pesee(vite){const t=livres()+TARE;P.mo=1;P.mh=4;affiche(espace(t));const ex=t-LIMP;if(ex>0&&!P.gc){P.trop=ex;avis('Trop pesant à la balance','poids');if(Math.random()<.08)P.amende+=amendeDe(ex)}
 if(vite&&!P.gc)avis('T\'as pas arrêté sur la balance','balance');setTimeout(()=>{if(W&&W.moul&&mode==='play')dit(vite?'Hey ! La balance, c\'est pour toi aussi. Pesé en roulant':`${espace(t)} livres${ex>0?`, ${espace(ex)} de trop`:''}. Va te faire vider`,4)},120);
 poseP()}
/* La grosse pelle de cour : elle prend une arrime au complet par bouchée */
function poseP(){W.scene.add(pelle);const q=at(W,W.c.L+VID+5.8,13.2);pelle.scale.setScalar(1.45);pelle.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);pelle.rotation.set(0,-q.h+PI/2,0);pelle.poser(-.5,8,5,false)}
function vide(){P.mo=2;P.v=0;P.hold=true;P.gear=0;knob();inp.gaz=0;P.dc={n:0,t:0,v:0,par:P.logs};$('bsaute').textContent='Saute le déchargement';$('bsaute').hidden=false;dit('Bouge pus, j\'te vide',2.4);cSnap=true;size()}
let zero=null;
function ote(b){zero=zero||new T.Matrix4().makeScale(0,0,0);for(let i=0;i<LOGS;i++)if(pan[b].includes(i))trailer.inst.setMatrixAt(i,zero);trailer.inst.instanceMatrix.needsUpdate=true;P.logsV=(P.logsV||0)+1}
function decharge(dt){const c=P.dc,K=1.45,D=4.2;c.t+=dt;P.rpm+=(ral()-P.rpm)*Math.min(1,dt*4);P.bump*=Math.exp(-dt*6);P.vib*=Math.exp(-dt*4);P.st*=Math.exp(-dt*3);
 const to=(x,z)=>{const dx=x-pelle.position.x,dz=z-pelle.position.z;return[wrap(Math.atan2(-dx,-dz)-pelle.rotation.y),Math.hypot(dx,dz)/K]},pi=at(W,W.c.L+VID+16,22),[pa,pr]=to(pi.x,pi.z),b=[1.6,6.1,10.6][2-Math.min(2,c.n)],[ta,tr]=to(P.x-Math.sin(P.Ht)*b,P.z+Math.cos(P.Ht)*b),u=c.t/D;
 let e,ht,car=c.v>0;if(u<.3){e=ss(u/.3);ht=6}else if(u<.45){e=1;ht=mix(6,2.7,ss((u-.3)/.15))}else{if(!c.v){c.v=1;ote(2-c.n);P.bump=.25;shake=Math.max(shake,.25);snd.thud(.9)}car=true;if(u<.6){e=1;ht=mix(2.7,6,ss((u-.45)/.15))}else{e=1-ss((u-.6)/.28);ht=mix(6,2.2,ss((u-.86)/.14))}}
 pelle.poser(pa+wrap(ta-pa)*e,mix(pr,tr,e),ht,car&&u<1);if(u>=1){c.t=0;c.v=0;c.n++;snd.thud(.6);if(c.n>=3)fini()}}
function fini(){if(P.mo===3)return;for(let b=0;b<3;b++)ote(b);P.mo=3;P.dc=null;$('bsaute').hidden=true;$('bsaute').textContent='Saute le chargement';affiche('VAS-Y');pelle.poser(-.5,8,5,false);if(P.tG!=null)P.t=P.tG;const f=P;dit('T\'es vide, mon chum. À prochaine !',2.2);setTimeout(()=>{if(P===f&&mode==='play')finish()},1500)}
return{HW,FIN,PES,VID,oui,rallonge,aplat,larg,bati,vapeur,tick,decharge,fini,affiche,get M(){return M}}})();
