/* ---------- Les 3 chaînes : une par arrime ----------
   Le voyage chargé, tu sors ton p'tit bras en bas du trailer, la chargeuse prend la chaîne pis a passe par-dessus ton bois, tu barres ton tendeur.
   P.chn.a : l'arrime en cours, 0 en avant, 1 dans l'milieu, 2 en arrière. P.chn.k : 1 à attacher, 2 le bras baisse, 3 à serrer, 4 attaché, 5 à ôter, 6 le bras l'ôte, 7 ôtée */
window.CHAINE=(()=>{
const o=new T.Object3D(),N=168;
const or='#ef7a1c',m=ph({shininess:70,specular:0x888888});
const ge=new T.TorusGeometry(.062,.019,5,8);ge.scale(1,1.5,1);const mm=ph({color:0xc3c7cc,shininess:120,specular:0xffffff,vertexColors:false});
const U=[1.6,6.1,10.6].map(Z=>{const G=new T.Group();trailer.g.add(G);
// le p'tit bras, en bas du trailer : plié le long du frame, y sort pour présenter la chaîne
G.add(new T.Mesh(merge([bx(.2,.3,.34,'#33363a',-2.24,1.36,Z),bx(.12,.12,.5,'#4b4e53',-2.08,1.3,Z)]),m));
const bras=new T.Group();bras.position.set(-2.36,1.42,Z);bras.add(new T.Mesh(merge([bx(.1,.12,1.05,or,0,0,.52),bx(.16,.2,.16,'#33363a',0,0,1.05),cy(.05,.05,.26,8,'#d3d6da',0,.14,1.05)]),m));G.add(bras);
const tend=new T.Group();tend.position.set(-2.3,1.95,Z+.02);tend.add(new T.Mesh(merge([bx(.09,.36,.1,'#c9261a',0,0,0),bx(.05,.62,.05,'#2b2c2f',-.06,.32,.1)]),m));G.add(tend);
const im=new T.InstancedMesh(ge,mm,N);im.frustumCulled=false;G.add(im);return{Z,bras,tend,im,fa:-1,ang:0}});
// les mailles
const TR=[[-2.27,1.5],[-2.27,5.95],[-2.02,6.34],[-1.55,6.78],[-.62,7.36],[.62,7.36],[1.55,6.78],[2.02,6.34],[2.27,5.95],[2.27,1.5]];
function mailles(u,f){if(Math.abs(f-u.fa)<.004)return;u.fa=f;const{Z,im}=u;const p=TR.map(([x,y])=>[x,1.5+(y-1.5)*f]);let L=0;const d=p.slice(1).map((q,i)=>{const l=Math.hypot(q[0]-p[i][0],q[1]-p[i][1]);L+=l;return l});let i=0,a=0;for(let k=0;k<N;k++){const s=(k+.5)/N*L;while(i<d.length-1&&s>a+d[i]){a+=d[i];i++}const t=(s-a)/d[i],A=p[i],B=p[i+1];o.position.set(mix(A[0],B[0],t),mix(A[1],B[1],t),Z);o.rotation.set(0,0,Math.atan2(-(B[0]-A[0]),B[1]-A[1]));o.rotation.order='ZYX';if(k%2)o.rotation.y=PI/2;else o.rotation.y=0;o.updateMatrix();im.setMatrixAt(k,o.matrix)}im.instanceMatrix.needsUpdate=true}
const b=$('bchn'),dit=(t,d=3)=>window.CAR?CAR.boss(t,d):say(t,d);const OU=['en avant','dans l\'milieu','en arrière'];
const mise=()=>!!(P&&P.chn&&P.chn.k===4),manque=()=>!!(P&&P.chn&&P.chn.k<4);
function debut(){if(!P||V!==CAMION||!P.logs)return;P.chn={k:1,a:0,t:0,n:0,r:0};P.hold=true;dit('T\'es chargé ! Sors ton p\'tit bras en avant, j\'te passe la chaîne',4)}
function ote(){const c=P.chn;if(c&&c.k===4){c.k=5;c.t=0;dit('Débarre tes trois chaînes, j\'les ôte, après ça j\'te vide',3.4)}return !!c&&(c.k===5||c.k===6)}
function clic(){const c=P&&P.chn;if(!c||Math.abs(P.v)>.25||mode!=='play')return;P.v=0;P.hold=true;
 if(c.k===1){c.k=2;c.t=0;snd.air()}
 else if(c.k===3){c.n++;P.t+=2;snd.grind();shake=Math.max(shake,.1);if(c.n>=2&&c.a<2){c.a++;c.k=1;c.n=0;c.t=0;snd.clunk();dit(`Beau. Sors ton bras ${OU[c.a]}`,2)}else if(c.n>=2){c.k=4;c.t=0;snd.clunk();P.pasA=0;window.PNEU&&PNEU.charge();const e1=W.ents.filter(e=>e.kind==='truck'&&!e.done&&e.s>P.s).sort((x,y)=>x.s-y.s)[0],p0=P;if(e1&&!P.fl)setTimeout(()=>{if(P===p0&&mode==='play'&&!P.over)dit(`Reste concentré en descendant. Y en a un vide au ${kmTxt(e1.s)}, donne ton km pis place-toi avant lui`,4.4)},3600);if(W.c.car&&!c.r){c.r=1;P.t=0;cb('15 minutes, t\'es attaché. Pus un billot dans le chemin, tu peux y aller');$('cb').textContent='Chargeur : 15 minutes, t\'es attaché. Pus un billot dans le chemin, tu peux y aller';window.CAR&&CAR.VX.dit('C\'est beau, t\'es attaché, tu peux y aller',.78)}else {const p=at(W,P.s,0).p;if(p<-.03&&save.easy){P.gear=3;knob()}say('Trois chaînes barrées ! '+(p<-.03?'T\'es dans une descente : décolle en 3, la gravité fait le reste':p>.035?'T\'es dans une côte : décolle en Low, donne-y ça doucement':save.easy?'Pèse sur le gaz pour partir':'Clutch, première, pis bonne route'),3.6)}}else say('Encore un coup, ben raide',1)}
 else if(c.k===5){c.k=6;c.t=0;snd.air()}}
/* Partir sans attacher : ça tombe */
function pasAttache(dt){const c=P.chn,v=Math.abs(P.v);if(v<1.5)return;P.pasA=(P.pasA||0)+dt*(3-c.a)/3*(.35+P.vib*2.2+Math.abs(P.ay)*.14)*Math.min(1,v/7);if(!c.av&&v>2){c.av=1;dit(c.a?`Woh ! Il te manque ${3-c.a>1?'deux chaînes':'une chaîne'} ! Arrête !`:'Woh ! T\'as pas attaché ton voyage ! Arrête !',3.4);snd.horn(1);setTimeout(()=>snd.horn(0),400);avis('Voyage pas attaché','chaine')}if(P.pasA>1.5){P.pasA=0;loseLogs(2);if(msgT<=0)say('Ton bois tombe, y te manque des chaînes ! Arrête pis attache-toi',2.4)}}
/* Le bout de la chaîne, là où la pince la tient */
function tip(q,vis,f){const p=TR.map(([x,y])=>[x,1.5+(y-1.5)*f]);let L=0;const d=p.slice(1).map((r,i)=>{const l=Math.hypot(r[0]-p[i][0],r[1]-p[i][1]);L+=l;return l});let s=L*clamp(vis,0,1),i=0;while(i<d.length-1&&s>d[i]){s-=d[i];i++}const t=clamp(s/d[i],0,1);return trailer.g.localToWorld(new T.Vector3(vis<.02?-3.3:mix(p[i][0],p[i+1][0],t),vis<.02?1.6:mix(p[i][1],p[i+1][1],t)+.35,q.Z))}
/* La chargeuse se tient à côté, un peu en avant de l'arrime, pis c'est elle qui passe les chaînes */
function grue(dt,c,b){if(c.k<4){if(!c.gr){c.gr=1;const q=near(W,pelle.position.x,pelle.position.z,46);c.gd=q&&q.d-P.d>0?1:-1;W.scene.add(pelle)}
  const a=at(W,clamp(P.s-U[c.a].Z+8.5,4,W.c.L),P.d+c.gd*7.2),dx=a.x-pelle.position.x,dz=a.z-pelle.position.z,l=Math.hypot(dx,dz),m=l>.05?Math.min(1,dt*5.5/l):0;pelle.position.x+=dx*m;pelle.position.z+=dz*m;pelle.position.y=groundH(W,pelle.position.x,pelle.position.z)+.05}
 else if(c.k===4){if(c.gr&&Math.abs(P.v)<.3&&(c.gt=(c.gt||0)+dt)<4){const a=at(W,P.s+2,P.d+c.gd*(W.c.half+8.5)),m=Math.min(1,dt*.9);pelle.position.x+=(a.x-pelle.position.x)*m;pelle.position.z+=(a.z-pelle.position.z)*m;pelle.position.y=groundH(W,pelle.position.x,pelle.position.z)+.05;pelle.poser(PI*.9,8,5,false)}return}
 if(c.k>6)return;const w=b||trailer.g.localToWorld(new T.Vector3(c.gd?c.gd*3:-3,7.4,U[c.a].Z)),dx=w.x-pelle.position.x,dz=w.z-pelle.position.z,ra=Math.hypot(dx,dz);if(ra>32)return;const y=wrap(Math.atan2(-dx,-dz)-pelle.rotation.y),h=Math.max(1,w.y-pelle.position.y+.4);
 if(c.gy==null){c.gy=y;c.gx=ra;c.gh=h}const k=Math.min(1,dt*7);c.gy+=wrap(y-c.gy)*k;c.gx+=(ra-c.gx)*k;c.gh+=(h-c.gh)*k;pelle.poser(c.gy,c.gx,c.gh,false)}
function tick(dt){if(!P)return;const c=P.chn,play=mode==='play',ok=P.logs>70,cl=P.clos&&P.clos.k>=3&&P.clos.k<6,f=clamp(P.logs/LOGS,.2,1);
 // le temps avance une fois, après ça chaque arrime se place
 let u=0;if(c&&V===CAMION&&(c.k===2||c.k===6)){c.t+=dt;u=c.t/(c.k===2?4.2:5);if(c.k===2&&c.t>.3&&c.s!==c.a+1){c.s=c.a+1;snd.air()}}
 let bout=null;
 U.forEach((q,i)=>{let but=0,vis=0,la=0;if(V===CAMION&&ok&&!cl){if(!c&&!P.ch&&!P.arr||c&&(c.k===4||c.k===5||c.k<4&&i<c.a||c.k===3&&i===c.a))vis=1;
   else if(c&&c.k===2&&i===c.a){but=ss(u/.12)*(1-ss((u-.88)/.12));vis=ss((u-.26)/.6);la=1}
   else if(c&&c.k===6){const w=clamp(u*3-i,0,1);vis=1-ss((w-.12)/.76);but=w>0&&w<1?1:0;la=w>0&&w<1}}
  q.ang+=(but-q.ang)*Math.min(1,dt*8);q.bras.rotation.y=-PI/2*q.ang;if(vis)mailles(q,.12+.88*f);q.im.visible=vis>0;q.im.count=Math.max(1,Math.round(N*vis));if(la)bout=tip(q,vis,.12+.88*f);
  const s=c&&i===c.a&&c.k===3?.9-c.n*.63:c&&i===c.a&&c.k<3?.9:-.36;q.tend.visible=vis>=1;q.tend.rotation.x+=(s-q.tend.rotation.x)*Math.min(1,dt*9)});
 if(c&&play&&!P.ch&&!P.clos)grue(dt,c,bout);
 if(u>=1){if(c.k===2){c.k=3;c.t=0;snd.thud(.5);dit('Est passée ! Barre ton tendeur, deux coups',2.4)}else{c.k=7;snd.clunk()}}
 let t='';if(play&&c&&!P.ch&&!P.over&&!P.clos&&!P.dc&&Math.abs(P.v)<.25)t=c.k===1?`Chaîne ${c.a+1} sur 3 : sors le p'tit bras`:c.k===3?['Barre ton tendeur','Serre encore'][c.n]:c.k===5?'Débarre tes 3 chaînes':'';
 if(b.hidden!==!t)b.hidden=!t;if(t&&b.textContent!==t)b.textContent=t;
 if(play&&c&&c.k===1&&!P.ch&&Math.abs(P.v)<.25){c.t+=dt;if(c.t>11){c.t=0;dit(`Envoye, sors ton p'tit bras ${OU[c.a]}, j'attends après toi`,2.6)}}
 if(play&&manque()&&!P.ch&&!P.clos&&!P.over&&!P.vire&&!P.arr)pasAttache(dt)}
/* On regarde ça d'en dehors pendant que le bras travaille */
function camera(){const c=P&&P.chn;if(!c||P.clos||P.ch||!(c.k===2||c.k===3||c.k===6)||Math.abs(P.v)>.25)return false;const p=cam.aspect<1?1.45:1,Z=c.k===6?6.1:U[c.a].Z,q=trailer.g.localToWorld(new T.Vector3(-7.4*p,6.2*p,Z+8.6*p)),l=trailer.g.localToWorld(new T.Vector3(-.6,3.6,Z-.6));q.y=Math.max(q.y,groundH(W,q.x,q.z)+2);cam.up.set(0,1,0);cam.position.copy(q);cam.lookAt(l);cSnap=true;return true}
b.onclick=clic;addEventListener('keydown',e=>{if(e.code==='Enter'&&mode==='play'&&!b.hidden&&!e.repeat){e.preventDefault();clic()}});
return{debut,ote,clic,tick,camera,mise,manque}})();
