/* ---------- Les 3 chaînes : une par arrime ----------
   Le voyage chargé, le gars de la chargeuse te le dit : tu baisses le p'tit bras, la chaîne passe par-dessus ton bois, tu barres ton tendeur.
   P.chn.a : l'arrime en cours, 0 en avant, 1 dans l'milieu, 2 en arrière. P.chn.k : 1 à attacher, 2 le bras baisse, 3 à serrer, 4 attaché, 5 à ôter, 6 le bras l'ôte, 7 ôtée */
window.CHAINE=(()=>{
const o=new T.Object3D(),PX=-2.44,PY=7.42,N=168;
const or='#ef7a1c',m=ph({shininess:70,specular:0x888888});
const ge=new T.TorusGeometry(.062,.019,5,8);ge.scale(1,1.5,1);const mm=ph({color:0xc3c7cc,shininess:120,specular:0xffffff,vertexColors:false});
const U=[1.6,6.1,10.6].map(Z=>{const G=new T.Group();trailer.g.add(G);
G.add(new T.Mesh(merge([bx(.13,6.1,.13,or,PX,4.35,Z),bx(.5,.1,.2,'#4b4e53',PX+.2,1.4,Z),bx(.26,.26,.24,'#33363a',PX,PY,Z),bx(.05,1.5,.05,'#c9ccd0',PX-.1,6.5,Z)]),m));
const bras=new T.Group();bras.position.set(PX,PY,Z);bras.add(new T.Mesh(merge([bx(.1,4.75,.1,or,0,2.37,0),bx(.07,1.1,.07,or,.2,.62,0,0,0,.35),bx(.16,.2,.2,'#33363a',0,4.78,0),cy(.05,.05,.3,8,'#d3d6da',0,4.78,0,PI/2)]),m));G.add(bras);
const tend=new T.Group();tend.position.set(-2.3,2.5,Z+.02);tend.add(new T.Mesh(merge([bx(.09,.36,.1,'#c9261a',0,0,0),bx(.05,.62,.05,'#2b2c2f',-.06,.32,.1)]),m));G.add(tend);
const im=new T.InstancedMesh(ge,mm,N);im.frustumCulled=false;G.add(im);return{Z,bras,tend,im,fa:-1,ang:.1}});
// les mailles
const TR=[[-2.27,1.5],[-2.27,5.95],[-2.02,6.34],[-1.55,6.78],[-.62,7.36],[.62,7.36],[1.55,6.78],[2.02,6.34],[2.27,5.95],[2.27,1.5]];
function mailles(u,f){if(Math.abs(f-u.fa)<.004)return;u.fa=f;const{Z,im}=u;const p=TR.map(([x,y])=>[x,1.5+(y-1.5)*f]);let L=0;const d=p.slice(1).map((q,i)=>{const l=Math.hypot(q[0]-p[i][0],q[1]-p[i][1]);L+=l;return l});let i=0,a=0;for(let k=0;k<N;k++){const s=(k+.5)/N*L;while(i<d.length-1&&s>a+d[i]){a+=d[i];i++}const t=(s-a)/d[i],A=p[i],B=p[i+1];o.position.set(mix(A[0],B[0],t),mix(A[1],B[1],t),Z);o.rotation.set(0,0,Math.atan2(-(B[0]-A[0]),B[1]-A[1]));o.rotation.order='ZYX';if(k%2)o.rotation.y=PI/2;else o.rotation.y=0;o.updateMatrix();im.setMatrixAt(k,o.matrix)}im.instanceMatrix.needsUpdate=true}
const b=$('bchn'),dit=(t,d=3)=>window.CAR?CAR.boss(t,d):say(t,d);const OU=['en avant','dans l\'milieu','en arrière'];
const mise=()=>!!(P&&P.chn&&P.chn.k===4),manque=()=>!!(P&&P.chn&&P.chn.k<4);
function debut(){if(!P||V!==CAMION||!P.logs)return;P.chn={k:1,a:0,t:0,n:0,r:0};P.hold=true;dit('T\'es chargé ! Trois chaînes, une par arrime. Commence par celle d\'en avant',4)}
function ote(){const c=P.chn;if(c&&c.k===4){c.k=5;c.t=0;dit('Lève tes p\'tits bras, ôte tes trois chaînes, après ça j\'te vide',3.4)}return !!c&&(c.k===5||c.k===6)}
function clic(){const c=P&&P.chn;if(!c||Math.abs(P.v)>.25||mode!=='play')return;P.v=0;P.hold=true;
 if(c.k===1){c.k=2;c.t=0;snd.air()}
 else if(c.k===3){c.n++;P.t+=2;snd.grind();shake=Math.max(shake,.1);if(c.n>=2&&c.a<2){c.a++;c.k=1;c.n=0;c.t=0;snd.clunk();say(`Celle-là est barrée. Passe à l'arrime ${OU[c.a]}`,2.4)}else if(c.n>=2){c.k=4;c.t=0;snd.clunk();P.pasA=0;window.PNEU&&PNEU.charge();const e1=W.ents.filter(e=>e.kind==='truck'&&!e.done&&e.s>P.s).sort((x,y)=>x.s-y.s)[0],p0=P;if(e1&&!P.fl)setTimeout(()=>{if(P===p0&&mode==='play'&&!P.over)dit(`Reste concentré en descendant. Y en a un vide au ${kmTxt(e1.s)}, donne ton km pis place-toi avant lui`,4.4)},3600);if(W.c.car&&!c.r){c.r=1;P.t=0;cb('15 minutes, t\'es attaché. Pus un billot dans le chemin, tu peux y aller');$('cb').textContent='Chargeur : 15 minutes, t\'es attaché. Pus un billot dans le chemin, tu peux y aller';window.CAR&&CAR.VX.dit('C\'est beau, t\'es attaché, tu peux y aller',.78)}else say('Trois chaînes barrées ! Ton voyage est attaché. '+(save.easy?'Pèse sur le gaz pour partir':'Clutch, première, pis bonne route'),3.4)}else say('Encore un coup, ben raide',1)}
 else if(c.k===5){c.k=6;c.t=0;snd.air()}}
/* Partir sans attacher : ça tombe */
function pasAttache(dt){const c=P.chn,v=Math.abs(P.v);if(v<1.5)return;P.pasA=(P.pasA||0)+dt*(3-c.a)/3*(.35+P.vib*2.2+Math.abs(P.ay)*.14)*Math.min(1,v/7);if(!c.av&&v>2){c.av=1;dit(c.a?`Woh ! Il te manque ${3-c.a>1?'deux chaînes':'une chaîne'} ! Arrête !`:'Woh ! T\'as pas attaché ton voyage ! Arrête !',3.4);snd.horn(1);setTimeout(()=>snd.horn(0),400);avis('Voyage pas attaché','chaine')}if(P.pasA>1.5){P.pasA=0;loseLogs(2);if(msgT<=0)say('Ton bois tombe, y te manque des chaînes ! Arrête pis attache-toi',2.4)}}
function tick(dt){if(!P)return;const c=P.chn,play=mode==='play',ok=P.logs>70,cl=P.clos&&P.clos.k>=3&&P.clos.k<6,f=clamp(P.logs/LOGS,.2,1);
 // le temps avance une fois, après ça chaque arrime se place
 let u=0;if(c&&V===CAMION&&(c.k===2||c.k===6)){c.t+=dt;u=c.t/(c.k===2?2.8:3.6);if(c.k===2&&c.t>.4&&c.s!==c.a+1){c.s=c.a+1;snd.air()}}
 U.forEach((q,i)=>{let but=.1,vis=0;if(V===CAMION&&ok&&!cl){if(!c&&!P.ch&&!P.arr||c&&(c.k===4||c.k===5||c.k<4&&i<c.a||c.k===3&&i===c.a))vis=1;
   else if(c&&c.k===2&&i===c.a){but=mix(.1,-PI/2,ss(u/.62));vis=clamp((u-.12)/.8,0,1)}
   else if(c&&c.k===6){const w=clamp(u*1.5-i*.25,0,1);but=-PI/2*Math.sin(w*PI);vis=1-clamp((w-.2)/.65,0,1)}}
  q.ang+=(but-q.ang)*Math.min(1,dt*(c&&(c.k===2||c.k===6)?14:2.6));q.bras.rotation.z=q.ang;if(vis)mailles(q,.12+.88*f);q.im.visible=vis>0;q.im.count=Math.max(1,Math.round(N*vis));
  const s=c&&i===c.a&&c.k===3?.9-c.n*.63:c&&i===c.a&&c.k<3?.9:-.36;q.tend.visible=vis>=1;q.tend.rotation.x+=(s-q.tend.rotation.x)*Math.min(1,dt*9)});
 if(u>=1){if(c.k===2){c.k=3;c.t=0;snd.thud(.5);say('La chaîne est passée. Barre ton tendeur, deux coups',2.4)}else{c.k=7;snd.clunk()}}
 let t='';if(play&&c&&!P.ch&&!P.over&&!P.clos&&!P.dc&&Math.abs(P.v)<.25)t=c.k===1?`Chaîne ${c.a+1} sur 3 : baisse le bras`:c.k===3?['Barre ton tendeur','Serre encore'][c.n]:c.k===5?'Ôte tes 3 chaînes':'';
 if(b.hidden!==!t)b.hidden=!t;if(t&&b.textContent!==t)b.textContent=t;
 if(play&&c&&c.k===1&&!P.ch&&Math.abs(P.v)<.25){c.t+=dt;if(c.t>11){c.t=0;dit(`Envoye, passe ta chaîne ${OU[c.a]}`,2.6)}}
 if(play&&manque()&&!P.ch&&!P.clos&&!P.over&&!P.vire&&!P.arr)pasAttache(dt)}
/* On regarde ça d'en dehors pendant que le bras travaille */
function camera(){const c=P&&P.chn;if(!c||P.clos||P.ch||!(c.k===2||c.k===3||c.k===6)||Math.abs(P.v)>.25)return false;const p=cam.aspect<1?1.45:1,Z=c.k===6?6.1:U[c.a].Z,q=trailer.g.localToWorld(new T.Vector3(-8.2*p,9*p,Z+5.4*p)),l=trailer.g.localToWorld(new T.Vector3(.3,5.4,Z-.3));q.y=Math.max(q.y,groundH(W,q.x,q.z)+2);cam.up.set(0,1,0);cam.position.copy(q);cam.lookAt(l);cSnap=true;return true}
b.onclick=clic;addEventListener('keydown',e=>{if(e.code==='Enter'&&mode==='play'&&!b.hidden&&!e.repeat){e.preventDefault();clic()}});
return{debut,ote,clic,tick,camera,mise,manque}})();
