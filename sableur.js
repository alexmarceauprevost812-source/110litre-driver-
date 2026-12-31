/* ---------- Le sableur au fond du chemin ----------
   L'hiver, des fois le sableur s'en va virer au fond en même temps que toi. Vous vous parlez au CB : qui y va en premier ?
   Tu l'laisses y aller : y vire, y r'sort devant toi pis y sable tout. Tu passes en premier : y est pogné en arrière, pis y peut pus sabler.
   W.sbl : {k 0 y attend ta réponse, 1 y vire en premier, 2 y est en arrière de toi, 3 parti} */
window.SABLEUR=(()=>{
const box=$('sabc'),B=[...box.children],bp=$('bsabp'),qui=(t,ton)=>{cb(t);$('cb').textContent='Sableur : '+t;cbT=5.5;window.CAR&&CAR.VX.dit(t,ton||.86)},hz=a=>a[Math.random()*a.length|0];
function debut(){W.sbl=null;if(!W.c.car||!W.c.snow||!W.sab||W.sabL||!P.vire||W.te&&W.te.deux)return;if((window.SBL!=null?SBL:Math.random())>.5)return;const t=CHEMIN.truck();CHEMIN.rien();W.sabP=0;window.PIT&&PIT.reveille();W.sbl={k:0,t:0,g:t.g,am:t.am,wh:t.wh,s:274,u:0,v:1};W.scene.add(t.g);
 // tasse-toi à droite dès le départ : y a d'la place pour passer
 const q=at(W,P.s,-1.95);P.x=q.x;P.z=q.z;P.d=-1.95;met(274,.4,1);chemin()}
/* Où y passe : une suite de bouts [x, z, y, cap, vitesse] */
let L=null;
function chemin(){const t=W.te,H=W.c.half,p=[],add=(s,d,h,v,y)=>{const q=at(W,s,d);p.push([q.x,q.z,y==null?q.y+crown(H,d):y,q.h+h,v,s])};
 for(let s=274;s>=t.s-11;s-=1.5)add(s,s>256?mix(2.15,.4,ss((s-256)/18)):s>212?2.15:mix(0,2.15,ss((s-194)/18)),PI,s>200?7:s<t.s+14?3.6:10);
 const bez=(a,c,b,rec,v)=>{const A=at(W,...a),C=at(W,...c),E=at(W,...b),y=at(W,t.s,0).y+.05;for(let i=0;i<=22;i++){const u=i/22,x=(1-u)**2*A.x+2*u*(1-u)*C.x+u*u*E.x,z=(1-u)**2*A.z+2*u*(1-u)*C.z+u*u*E.z,dx=2*(1-u)*(C.x-A.x)+2*u*(E.x-C.x),dz=2*(1-u)*(C.z-A.z)+2*u*(E.z-C.z);p.push([x,z,y,Math.atan2(dx,-dz)+(rec?PI:0),v,rec?-1:t.s,rec?1:0])}};
 bez([t.s-11,0],[t.s,0],[t.s,t.sd*(H+11)],1,2.6);bez([t.s,t.sd*(H+11)],[t.s,0],[t.s+15,0],0,4);
 for(let s=t.s+15;s<=560;s+=1.5)add(s,s<205?mix(0,2.15,ss((s-180)/24)):s<262?2.15:mix(2.15,0,ss((s-262)/24)),0,s<175?8:s<262?6:W.sab.some(z=>z.mo&&s>z.z[0]&&s<z.z[1])?4.6:13);L={p,i:0,f:0,w:W}}
function pose(o,x,z,y,h){o.g.position.set(x,y,z);o.g.rotation.order='YXZ';o.g.rotation.set(0,-h,0)}
function met(s,d,sens){const o=W.sbl,q=at(W,s,d);pose(o,q.x,q.z,q.y+crown(W.c.half,d),q.h+(sens?PI:0));o.g.rotation.x=sens?-q.p:q.p}
function roule(o,dt){const p=L.p;let r=o.vit*dt;while(r>0&&L.i<p.length-1){const a=p[L.i],b=p[L.i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||.01,v=a[4];const st=Math.min(r*v,l*(1-L.f));L.f+=st/l;r-=st/v;if(L.f>=.999){L.f=0;L.i++}}const a=p[L.i],b=p[Math.min(p.length-1,L.i+1)],f=L.f,h=a[3]+wrap(b[3]-a[3])*f;pose(o,mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f),h);o.s=a[5];o.rec=!!a[6];o.retour=L.i>p.length*.2&&!a[6]&&Math.cos(h-at(W,Math.max(1,a[5]),0).h)>.3;for(const w of o.wh)w.w.rotation.x-=(o.rec?-1:1)*a[4]*o.vit*dt/w.r;return L.i>=p.length-2}
function choix(n){const o=W&&W.sbl;if(!o||o.k!==0)return;box.hidden=true;o.t=0;const e=$('cb');if(!n){e.textContent='Toi : Vas-y en premier, sable-moi ça comme du monde. J\'attends';cbT=4;o.k=1;o.vit=1;setTimeout(()=>W.sbl===o&&mode==='play'&&qui(hz(['10-4, merci mon chum ! Tasse-toi à droite, j\'passe','C\'est ben smatte ! Bouge pas, j\'passe à côté, pis j\'te sable toute ça en r\'sortant'])),1900)}
 else{e.textContent='Toi : J\'passe en premier, attends-moi';cbT=4;o.k=2;W.sbB=1;setTimeout(()=>W.sbl===o&&mode==='play'&&qui('10-4. Mais là j\'vas être pogné en arrière de toi, j\'pourrai pas sabler'),1900)}e.classList.add('on');snd.cb()}
function tick(dt){const o=W&&W.sbl,ok=o&&P&&mode==='play'&&V===CAMION;const vq=!!(ok&&o.k===0&&o.dem);if(box.hidden===vq)box.hidden=!vq;const vp=!!(ok&&o.k===1);if(bp.hidden===vp)bp.hidden=!vp;if(!ok)return;o.t+=dt;o.am.color.setHex(Math.sin(P.t*8)>0?0xffa11a:0x3a2408);const v=Math.abs(P.v);
 if(o.k===0){if(o.t>3.2&&!o.dem){o.dem=1;qui(hz(['Salut ! Chus en arrière de toi, j\'m\'en va virer au fond moi itou. J\'y va-tu en premier, ou ben tu y vas ?','Hey, on s\'en va à même place ! Me laisses-tu virer en premier, que j\'sable en r\'venant ?']))}
  if(v>1.6){o.dem=1;choix(1)}}
 else if(o.k===1){const f=roule(o,dt);
  // y sable en r'sortant
  if(o.retour){CHEMIN.sableA(o.s-4);if(Math.random()<dt*16){const n=nuee.find(n=>n.t>=n.L);if(n){n.t=0;n.L=.7;n.a=.3;n.no=.7;n.m.material.color.set('#a07c4e');n.m.position.set(o.g.position.x-Math.sin(-o.g.rotation.y)*4+(Math.random()-.5)*3,o.g.position.y+.5,o.g.position.z+Math.cos(-o.g.rotation.y)*4);n.v.set(Math.random()-.5,.3,Math.random()-.5);n.m.visible=true}}}
  if(o.rec&&(o.bi=(o.bi||0)-dt)<=0){o.bi=.95;snd.bip&&snd.bip(.35)}
  if(o.rec&&!o.m1&&cbT<=0){o.m1=1;qui('J\'recule dans virée, ça s\'ra pas long')}
  if(o.retour&&o.s>150&&!o.m2){o.m2=1;qui('J\'r\'sors ! Reste ben à droite, j\'te rencontre')}
  if(o.s>300&&o.retour&&!o.m3){o.m3=1;qui('C\'est à toi, la virée est libre. J\'sable toute jusqu\'au grand chemin, bon voyage !');say('Ton chemin va être sablé. Va virer',3)}
  // y est encore au fond : attends
  if(!o.m3&&v>.4&&P.s<226){P.v*=Math.exp(-dt*5);if(msgT<=0)say('Attends, le sableur est pas sorti',1.8)}
  if(f){W.scene.remove(o.g);o.k=3;CHEMIN.toute();CHEMIN.garde();W.sabP=1;P.sabM=1;if(window.PIT&&PIT.rentre()&&cbT<=0)qui('Ma job est faite, j\'m\'en va m\'reposer au pit. J\'s\'rai dans les jambes à personne')}}
 else if(o.k===2){if(P.vire){o.s+=clamp(Math.max(188,P.s+42)-o.s,-dt*Math.min(6,1+o.t),dt*3);met(o.s,0,1)}
  // y a viré pendant que tu te faisais charger : là, y te suit
  else{const c=Math.max(16,P.s-46);o.s=o.der?o.s+clamp(c-o.s,-dt*4,dt*Math.max(3,P.v+2)):c;o.der=1;o.g.visible=P.s-o.s<230;met(o.s,W.c.car?0:1.6,0);if(!P.ch&&!P.arr&&P.v>4&&!P.sbM&&cbT<=0){P.sbM=1;qui('Ton chemin est pas sablé, chus pogné en arrière. Vas-y mollo dans les côtes')}}}}
B[0].onclick=()=>choix(0);B[1].onclick=()=>choix(1);bp.onclick=()=>{const o=W&&W.sbl;if(o&&o.k===1){o.vit=o.vit>1?1:6}};
return{debut,tick,choix,la:()=>!!(W&&W.sbl)}})();
