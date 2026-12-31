/* ---------- Dans l'clos ----------
   T'as pris le fossé : tu le dis au CB, la chargeuse vient te vider, elle te sort de là, pis elle te recharge.
   k : 0 pogné, 1 tu l'as dit, 2 elle arrive, 3 elle te vide, 4 elle te sort, 5 elle te recharge, 6 elle s'en va */
window.CLOS=(()=>{
const NB=8;let zero=null;
const voix=(t,ton)=>window.CAR&&CAR.VX.dit(t,ton),nom=()=>window.RADIO?RADIO.moi():'';
const radio=(t,q)=>{cb(t);$('cb').textContent=q+' : '+t;voix(t,q==='Chargeur'?.78:1.12)};
/* Montre juste k billots : les ceux du dessous restent les derniers */
function montre(k){zero=zero||new T.Matrix4().makeScale(0,0,0);const O=P.ord||logOrder;k=clamp(Math.round(k),0,O.length);O.forEach(([id],i)=>trailer.inst.setMatrixAt(id,i>=O.length-k?trailer.mats[id]:zero));trailer.inst.instanceMatrix.needsUpdate=true;P.logs=k}
function pogne(cote,vire,avant){if(P.clos||mode!=='play')return;P.clos={k:0,t:0,h:0,cote,vire:vire?1:0,bois:Math.max(avant||0,P.logs),cam:camI,s:P.s};P.nclos=(P.nclos||0)+1;P.v=0;P.jk=0;inp.gaz=0;P.hold=true;P.gear=0;knob();snd.horn(0);
 if(!vire){P.tilt=cote*.05;P.tv=0;shake=.6;snd.thud(1)}
 $('bclos').hidden=false;$('bclos').textContent='CB : « Chus dans l\'clos ! »';say(vire?'T\'es viré dans l\'clos ! Dis-le au CB':'T\'as pris l\'clos ! T\'es pogné. Dis-le au CB',5);voix('Woh !',.8)}
function dis(){const c=P&&P.clos;if(!c||c.k)return;c.k=1;c.t=0;c.r=0;$('bclos').hidden=true;cb(`Chus dans l'clos au ${kmTxt(P.s)} !`,1);P.appT=P.t}
function pileM(){const c=P.clos;if(c.im)return;const n=90,ge=trailer.inst.geometry,im=new T.InstancedMesh(ge,trailer.inst.material,n),o=new T.Object3D(),q=at(W,c.s-4,-c.cote*(hAt(W,c.s)+3.4)),y=groundH(W,q.x,q.z);im.frustumCulled=false;let k=0;for(let j=0;j<6&&k<n;j++)for(let i=0;i<18-j&&k<n;i++){const u=(i-(17-j)/2)*.36;o.position.set(q.x+Math.sin(q.h)*u,y+.2+j*.31,q.z-Math.cos(q.h)*u);o.rotation.order='YXZ';o.rotation.set(0,-q.h+PI/2,0);o.updateMatrix();im.setMatrixAt(k,o.matrix);im.setColorAt(k,col.setHSL(.07,.2,.6+(k*7%10)*.03));k++}im.count=0;W.scene.add(im);W.own.push(im);c.im=im;c.pq=q}
const to=(x,z)=>{const dx=x-pelle.position.x,dz=z-pelle.position.z;return[wrap(Math.atan2(-dx,-dz)-pelle.rotation.y),Math.hypot(dx,dz)]};
/* Une bouchée. sens 1 : du truck à la pile, -1 : de la pile au truck */
function bouchee(dt,sens){const c=P.clos,D=1.9,u=c.t/D,b=[1.6,6.1,10.6][c.n%3],gt=P.over?c.cote*2.2:0,tx=P.x-Math.sin(P.Ht)*b+Math.cos(P.Ht)*gt,tz=P.z+Math.cos(P.Ht)*b+Math.sin(P.Ht)*gt,A=to(tx,tz),B=to(c.pq.x,c.pq.z),[f,g]=sens>0?[A,B]:[B,A],hf=sens>0?(P.over?1.9:3.4):1.8,hg=sens>0?1.8:3.6,m=ss((u-.32)/.36);
 const ht=u<.16?mix(6.5,hf,ss(u/.16)):u<.34?mix(hf,6.5,ss((u-.18)/.16)):u<.68?6.5:u<.84?mix(6.5,hg,ss((u-.68)/.16)):mix(hg,6.5,ss((u-.84)/.16)),e=u<.84?m:1-ss((u-.84)/.16)*.35;
 pelle.poser(f[0]+wrap(g[0]-f[0])*e,mix(f[1],g[1],e),ht,u>.16&&u<.84);
 const pris=sens>0?u>.16:u>.84;if(pris&&!c.v){c.v=1;const k=sens>0?c.bois0*(1-(c.n+1)/NB):c.bois*(c.n+1)/NB;montre(k);snd.thud(.7);shake=Math.max(shake,.2);if(sens<0)c.im.count=Math.round(90*(1-(c.n+1)/NB))}
 if(sens>0&&u>.84)c.im.count=Math.round(90*(c.n+1)/NB);
 if(u>=1){c.t=0;c.v=0;c.n++;return c.n>=NB}return false}
function etape(k){const c=P.clos;c.k=k;c.t=0;c.n=0;c.v=0;
 if(k===2){if(c.niv){c.ng=makeNiv(W.own);W.scene.add(c.ng)}else W.scene.add(pelle);pelle.scale.setScalar(1);cSnap=true;$('bsaute').textContent='Saute le dépannage';$('bsaute').hidden=false;pileM()}
 if(k===3){c.bois0=P.logs;radio(P.over?'Bon, t\'es pas blessé, c\'est ça l\'important. J\'te vide':'Bouge pus, faut que j\'te vide avant','Chargeur')}
 if(k===4){const q=at(W,clamp(c.s,20,W.c.L-10),W.c.main?2.6:0);c.de={x:P.x,z:P.z,H:P.H,Ht:P.Ht,tilt:P.tilt,y:P.y};c.a=q;c.niv?radio('Ta chaîne est accrochée. Mets-toi au neutre, j\'tire','Niveleuse'):radio(c.vire?'T\'es vide. J\'te remets sur tes roues':'T\'es vide. Accroche ta chaîne, j\'te tire de d\'là','Chargeur')}
 if(k===5)radio('Te v\'là dans l\'chemin. J\'te recharge','Chargeur');
 if(k===6)c.niv?radio('T\'es sorti ! Bonne route, mon chum','Niveleuse'):radio(`C'est beau ${nom()}${c.bois?', t\'es chargé':', t\'es sorti'}. Reste dans l'milieu du chemin, haha`,'Chargeur')}
function remet(){const c=P.clos,q=c.a||at(W,clamp(c.s,20,W.c.L-10),W.c.main?2.6:0);Object.assign(P,{x:q.x,z:q.z,H:q.h,Ht:q.h,y:q.y+.05,yt:undefined,over:0,down:0,tilt:0,tv:0,kL:0,kR:0,ay:0,v:0,offT:0,st:0,roll:0,cloT:0})}
/* La niveleuse, juste quand t'es vide : elle tire par en avant */
function roule(s,d){const g=P.clos.ng,q=at(W,s,d);g.visible=true;g.position.set(q.x,q.y+crown(W.c.half,d),q.z);g.rotation.order='YXZ';g.rotation.set(q.p,-q.h,0);const c=P.clos;if(c.k===4&&c.t>.4){if(!c.ch){const ge=new T.CylinderGeometry(.05,.05,1,6);ge.rotateX(PI/2);const m=new T.MeshLambertMaterial({color:0x9aa0a6});c.ch=new T.Mesh(ge,m);W.scene.add(c.ch);W.own.push(ge,m)}const a=new T.Vector3(P.x+Math.sin(P.H)*6.6,P.y+.9,P.z-Math.cos(P.H)*6.6),e=at(W,s-5,d),b=new T.Vector3(e.x,e.y+.9,e.z);c.ch.position.copy(a).lerp(b,.5);c.ch.scale.z=a.distanceTo(b);c.ch.lookAt(b)}}
function finit(){const c=P.clos;if(!c)return;remet();montre(c.bois);if(c.im)c.im.count=0;W.scene.remove(pelle);if(c.ng)W.scene.remove(c.ng);if(c.ch)W.scene.remove(c.ch);$('bsaute').hidden=$('bclos').hidden=true;$('bsaute').textContent='Saute le chargement';camI=c.cam;P.clos=null;if(P.hi)range();P.gear=save.easy?1:0;P.hold=true;knob();P.t+=60;window.PROP&&PROP.clos&&PROP.clos(c.vire);cSnap=true;vue();size();say('Une minute de perdue. Repars tranquillement',3)}
function saute(){const c=P&&P.clos;if(c)finit()}
function tick(dt){const c=P.clos;c.t+=dt;P.v=0;P.rpm+=((P.over?0:ral())-P.rpm)*Math.min(1,dt*3);P.bump*=Math.exp(-dt*6);P.vib*=Math.exp(-dt*4);
 if(!P.over&&c.k<4){P.tilt+=(c.cote*.3-P.tilt)*Math.min(1,dt*2.5);const y=groundH(W,P.x,P.z);P.y+=(y-P.y)*Math.min(1,dt*4)}
 if(c.k===0){if(c.t>9){c.t=0;say('Prends ton CB : « Chus dans l\'clos ! »',3)}return}
 if(c.k===1){if(c.r===0&&c.t>1.7){c.r=1;c.niv=!P.logs&&!c.vire;c.niv?radio(`10-4 ${nom()}, t'es vide ? Bouge pas, j'te tire de d'là`,'Niveleuse'):radio(`10-4 ${nom()}, touche à rien. ${P.logs?'La niveleuse te sortira pas chargé. ':''}J'm'en viens te ${P.logs?'vider':'sortir'}`,'Chargeur')}
  if(c.r===1&&c.t>5.4){c.r=2;const L=['T\'es-tu correct au moins ?','On attend, prends ton temps','J\'bloque le chemin, y a personne qui passe','Ça arrive à tout l\'monde, fais-toi-z-en pas'];radio(L[Math.random()*L.length|0],'Un chauffeur')}
  if(c.t>7&&!c.la&&!c.niv){if(!ATTENTE.fait(c,dt)){c.t=7;return}c.la=1}if(c.t>8.4)etape(2);return}
 if(c.k===2){if(c.niv){roule(mix(c.s+95,c.s+13,ss(c.t/5)),-c.cote*.4);if(c.t>5.4)etape(4);return}const k=ss(c.t/5),s=mix(c.s+85,c.s-5,k),q=at(W,s,-c.cote*.6);pelle.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);pelle.rotation.set(0,-q.h+PI,0);pelle.poser(0,7,5,false);if(c.t>5.4)etape(P.logs?3:4);return}
 if(c.k===3){if(bouchee(dt,1))etape(4);return}
 if(c.k===4){const D=4.5,k=ss((c.t-1)/(D-1)),r=ss(c.t/2.4),a=c.a,d=c.de;P.over=c.vire&&r<1?P.over:0;P.tilt=d.tilt*(1-(c.vire?r:k));P.x=mix(d.x,a.x,k);P.z=mix(d.z,a.z,k);P.H=d.H+wrap(a.h-d.H)*k;P.Ht=d.Ht+wrap(a.h-d.Ht)*k;P.y=mix(d.y,a.y+.05,k);P.yt=undefined;if(c.niv){roule(c.s+13+k*9,-c.cote*.4*(1-k));if(c.t>D){remet();c.a=null;if(c.ch)c.ch.visible=false;etape(6)}return}const p=to(P.x,P.z),q=at(W,c.s-5+k*9,-c.cote*(.6+k*(hAt(W,c.s)+1.4)));pelle.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);pelle.poser(p[0],Math.min(9,p[1]),4.2,false);if(c.t>D){remet();etape(c.bois?5:6)}return}
 if(c.k===5){if(bouchee(dt,-1))etape(6);return}
 if(c.k===6){pelle.poser(PI*.9,8,5,false);if(c.t>2.2)finit()}}
/* On regarde ça de l'avant, du bord du chemin */
function camera(){const c=P.clos;if(!c||c.k<2)return false;const p=cam.aspect<1?1.5:1,n=c.niv?1:0,q=at(W,c.s+(n?25*p:15*p),n?-c.cote*8:-c.cote*1.5),l=at(W,c.s+(n?5:-4),c.cote*(n?.5:1.5));cam.up.set(0,1,0);cam.position.set(q.x,Math.max(q.y,groundH(W,q.x,q.z))+7.5*p,q.z);cam.lookAt(l.x,l.y+1.6,l.z);cSnap=true;return true}
$('bclos').onclick=dis;
return{pogne,dis,tick,camera,saute,montre}})();
