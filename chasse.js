/* ---------- Le temps d'la chasse ----------
   L'automne, les chemins sont pleins de pickups de chasseurs. La plupart ont pas d'CB : tu les vois rendu dans l'détour, pis ça passe proche.
   c.chas : 1 c'est l'temps d'la chasse. e.kind 'chas' : e.g1 0 y roule vite au milieu, 1 y regarde dans l'bois ben tranquille, 2 y est arrêté su'l bord */
window.CHASSE=(()=>{
const COU=[0x3f4a38,0x7b1d1a,0xd9d9d6,0x23262b,0x2c4560,0x8a8d90,0x6b5a40],hz=a=>a[Math.random()*a.length|0];
/* Le stock dans la boîte : quatre-roues, glacière, dossards orange, pis des fois un panache */
function camion(r,own,i){const m=makePickup(COU[i%COU.length]),o='#ff6a13',l=[bx(.34,.42,.3,o,-.38,1.42,-.35),bx(.34,.42,.3,o,.38,1.42,-.35),bx(.22,.22,.22,'#d8a888',-.38,1.7,-.35),bx(.22,.22,.22,'#d8a888',.38,1.7,-.35)];
 if(i%3===0)l.push(bx(.8,.35,1.5,'#2f5a38',0,1.62,1.75),bx(.5,.16,.7,'#17181a',0,1.86,1.95),bx(.9,.06,.08,'#17181a',0,2.05,1.25),...[-1,1].flatMap(x=>[1.2,2.3].map(z=>bx(.2,.46,.46,'#151516',x*.46,1.46,z))));
 else l.push(bx(.7,.42,.5,'#e9ecef',-.4,1.45,1.2),bx(.7,.08,.52,'#2a6fb0',-.4,1.7,1.2),bx(.9,.34,.7,'#5a6a3c',.25,1.42,2.1));
 if(i%3===1)for(const x of[-1,1])l.push(bx(.6,.07,.36,'#b59a76',x*.42,2.02,.1,0,0,x*.4),bx(.06,.26,.06,'#b59a76',x*.66,2.24,0),bx(.06,.24,.06,'#b59a76',x*.42,2.16,-.06));
 const g=merge(l);own.push(g);m.g.add(new T.Mesh(g,lam()));return m.g}
function batir(w,ent,r0){const c=w.c;if(!c.chas||c.v!==CAMION||c.trail||c.tf===0||c.film&&!c.bout||c.vd)return;const r=rngOf((c.seed||31)*5+(c.car?Math.random()*999|0:3)),R=(a,b)=>a+r()*(b-a),cour=s=>Math.abs(wrap(at(w,s+26,0).h-at(w,s-26,0).h));let i=r()*7|0;
 for(let s=c.car?430:360;s<c.L-170;s+=c.car?R(330,520):c.main?R(230,390):R(300,460),i++){
  // y aiment ça arriver dans les détours
  let b=s;for(let u=-40;u<=70;u+=10)if(cour(s+u)>cour(b)+.03)b=s+u;const x=r(),k=x<.62?0:x<.85?1:2;
  if(w.ponts.some(([p,q])=>b>p-60&&b<q+60)||w.a50!=null&&Math.abs(b-w.a50)<120||(w.cal||[]).some(z=>b>z.a-140&&b<z.b+60)||w.te&&b<w.te.s+90)continue;
  const s0=k===2?b:b+(k?20:75);if(s0>c.L-60)continue;
  ent('chas',s0,camion(r,w.own,i),{hw:.98,f:2.9,b:2.9,g1:k,v:k===2?0:k?R(4.5,6.5):c.car?R(12,15):R(16,21),sourd:r()<.82?1:0,dos:R(-.9,.1),re:R(.15,.6),mg:R(.25,1.5),pro:0})}}
/* Au départ d'un voyage */
function pose(e){const h=W.c.half;e.u=e.v;e.rT=0;e.voit=0;e.pas=9;e.d=e.g1===2?-(h-.55):e.dos;e.cb=e.sourd?1:0;e.ec=e.bo=e.pen=e.yw=0;if(e.cap)e.cap.visible=false}
/* ---------- Y a pris l'bois pour pas te frapper ----------
   P.bo : {k 1 dans l'bois, 2 tu poses la p'tite chaîne, 3 tu tires, 4 sorti} */
const b=document.getElementById('bpch'),nu=(t,q='Le chasseur',v=1.05)=>{cb(t);$('cb').textContent=q+' : '+t;window.CAR&&CAR.VX.dit(t,v)};
let im=null;const NL=46,ob=new THREE.Object3D();
const cul1=()=>[P.x-Math.sin(P.Ht)*12.9,P.y+.95,P.z+Math.cos(P.Ht)*12.9];
function chaine(e){if(!im||im.parent!==W.scene){const g=new T.TorusGeometry(.085,.028,5,8);g.scale(1,1.6,1);const m=ph({color:0xc3c7cc,shininess:120,specular:0xffffff,vertexColors:false});W.own.push(g,m);im=new T.InstancedMesh(g,m,NL);im.frustumCulled=false;W.scene.add(im)}
 const o=P.bo;im.visible=o.k===2&&o.t>.8||o.k===3;if(!im.visible)return;const A=cul1(),p=e.g.position,a=e.g.rotation.y,B=[p.x+Math.sin(a)*2.85,p.y+.62,p.z+Math.cos(a)*2.85],fl=o.k===3?.12*(1-clamp(o.ten||0,0,1))+.04:.85,n=o.k===2?Math.ceil(NL*ss((o.t-.8)/2)):NL;
 const yw=Math.atan2(B[0]-A[0],B[2]-A[2]),pt=Math.atan2(A[1]-B[1],Math.hypot(B[0]-A[0],B[2]-A[2]));
 for(let i=0;i<NL;i++){const u=i/(NL-1);ob.position.set(mix(A[0],B[0],u),0,mix(A[2],B[2],u));ob.position.y=Math.max(mix(A[1],B[1],u)-fl*4*u*(1-u),groundH(W,ob.position.x,ob.position.z)+.1);ob.rotation.order='YXZ';ob.rotation.set(pt+PI/2,yw,i%2?PI/2:0);ob.rotation.order='YXZ';ob.scale.setScalar(i<n?1:.0001);ob.updateMatrix();im.setMatrixAt(i,ob.matrix)}im.instanceMatrix.needsUpdate=true}
/* Des fois y évite l'face à face, mais y fesse un arbre ou une roche : le pickup est fini */
function obstacle(e){const o=P.bo,h=hAt(W,e.s),ds=Math.max(5,e.u*e.u/15*.8),s=Math.max(5,e.s-ds-3.4),q=at(W,s,-(h+3.9)),ro=o.ro=(window.ROCHE!=null?ROCHE:Math.random())<.4,g=ro?rockG:spruceG,m=new T.Mesh(g,lam());m.position.set(q.x,groundH(W,q.x,q.z)-(ro?.2:0),q.z);m.scale.setScalar(ro?1.5:1.1);W.scene.add(m);o.sx=s;o.mesh=m}
function fesse(e){const o=P.bo;o.tot=1;e.u=0;snd.thud(1);snd.grind();shake=Math.max(shake,.3);if(!e.cap){const g=merge([bx(1.75,.09,1.2,'#2c2c2f',0,1.62,-1.75,.62),bx(1.9,.5,.3,'#1a1a1c',0,.85,-2.75,.35)]);W.own.push(g);e.cap=new T.Mesh(g,lam());e.g.add(e.cap)}e.cap.visible=true;say(`Y a évité l'face à face, mais y a fessé ${o.ro?'une roche':'un arbre'} ! L'pickup est fini`,3.6)}
function bois(e,dt){const o=P.bo,c=W.c,gap=e.s-P.s;o.t+=dt;const h=hAt(W,e.s);
 if(o.k===1){const f=h+3.7;e.u=Math.max(0,e.u-dt*7.5);e.s-=e.u*dt;e.d+=clamp(-f-e.d,-dt*(o.ob?7:4.6),0);if(o.ob&&!o.tot&&(e.s-2.9<=o.sx+.5||e.u<.05)){fesse(e)}e.yw=mix(e.yw||0,e.u>.4?-.3:-.42,Math.min(1,dt*5));e.pen=mix(e.pen||0,1,Math.min(1,dt*2.5));
  if(e.d<-h-1&&!o.a&&!o.ob){o.a=1;snd.thud(.6);say(hz(['Y a pris l\'bois pour pas te frapper ! Arrête-toi','Y s\'est tiré dans l\'bois ! Arrête, y est pogné']),3)}
  if(o.t>3.5&&!o.b&&gap<0){o.b=1;nu(o.tot?'Tout l\'monde est correct, mais mon pickup est fini ! Peux-tu m\'sortir du bois pareil ?':e.sourd?'Heille ! J\'suis correct, mais chus pogné icitte. T\'aurais-tu une chaîne ?':'Chus pogné dans l\'bois, mon chum. Peux-tu m\'sortir ?')}
  if(gap<0&&gap>-190&&Math.abs(P.v)>.6&&o.t>7&&msgT<=0&&!o.c){o.c=1;say('Arrête en avant de lui, tu vas l\'sortir avec ta p\'tite chaîne',2.6)}
  if(gap<-230){P.bo=null;say('T\'as laissé l\'pickup dans l\'bois. L\'prochain va l\'sortir',2.6);e.done=1;e.g.visible=false;return}}
 else if(o.k===2){P.hold=true;P.v=0;if(o.t>.8&&!o.d){o.d=1;snd.clunk&&snd.clunk()}if(o.t>3.2){o.k=3;o.t=0;o.x0=P.s;o.d0=e.d;o.s0=e.s;const l=Math.abs(P.d-e.d);o.L=Math.hypot(P.s-12.9-(e.s+2.85),l);P.hold=false;snd.thud(.3);say('La p\'tite chaîne est après l\'trailer. En Low, tire ben doucement',4)}}
 else if(o.k===3){const x=Math.max(0,P.s-o.x0);o.mx=Math.max(o.mx||0,x);const k=ss(Math.max(0,o.mx-.7)/14);o.ten=Math.min(1,o.mx/.7);const nd=mix(o.d0,-1.6,k),l=Math.abs(P.d-nd),ns=P.s-12.9-2.85-Math.sqrt(Math.max(9,o.L*o.L-l*l));e.d=nd;if(ns>e.s)e.s=ns;e.yw=-.42*(1-k);e.pen=1-k;
  if(o.ten>=1&&k<.97){P.v-=Math.sign(P.v)*Math.min(Math.abs(P.v),dt*.22);P.vib=Math.max(P.vib,.14)}
  if(P.v>2.5&&msgT<=.4&&k<.97)say('Doucement ! Tu vas casser ta p\'tite chaîne',1.2);
  if(P.v>3.7&&k<.95){o.k=1;o.t=8;o.a=o.b=o.c=1;o.cas=(o.cas||0)+1;snd.clunk&&snd.clunk();shake=Math.max(shake,.3);say('Paf ! La p\'tite chaîne a cassé. T\'en as une autre dans l\'coffre, arrête pis recommence',3.6);e.d=Math.min(e.d,-h-.8)}
  else if(k>=.97){o.k=4;o.t=0;P.chS=(P.chS||0)+1;e.pen=0;say('Y est sorti ! Tu ramasses ta p\'tite chaîne',2.6)}}
 else{if(o.t>1.6&&!o.m){o.m=1;nu(o.tot?hz(['Merci ben. Y est bon pour la scrap, mais on est en vie. La towing s\'en vient','Merci mon chum. La chasse est finie pour nous autres, la towing s\'en vient']):hz(['Merci mon chum ! Si on tue, on t\'garde un rôti d\'orignal','T\'es un vrai, toi ! J\'m\'en va m\'acheter un CB, promis','Ouf, merci ! J\'vas tenir mon bord, asteure']))}if(o.t>2.4&&!o.tot){e.u=Math.min(9,e.u+dt*1.6);e.s-=e.u*dt;e.d+=clamp(-(h-1.3)-e.d,-dt*1.2,dt*1.2);e.yw=0}if(o.t>13&&!o.tot||gap<-110){P.bo=null;e.done=1;e.g.visible=false}}
 if(o.tot&&gap>-160&&Math.random()<dt*9){const p=e.g.position,a=e.g.rotation.y;boucane(p.x-Math.sin(a)*2.1,p.y+1.5,p.z-Math.cos(a)*2.1,.22)}
 chaine(e)}
function pogne(){const o=P&&P.bo;if(!o||o.k!==1||Math.abs(P.v)>.7)return;const e=o.e,go=()=>{o.k=2;o.t=0;o.d=0;o.mx=0;P.hold=true;cb('Bouge pas, j\'sors ma p\'tite chaîne',1)},g=P.s-e.s;b.hidden=true;
 if(g>18.5&&g<27)return go();
 // trop loin : tu recules tranquillement jusqu'à lui
 const p=P;$('noir').classList.add('on');setTimeout(()=>{if(P===p&&P.bo===o){const s=Math.min(W.c.L-20,e.s+21.5),d=W.c.car?.2:clamp(P.d,.6,2.4),q=at(W,s,d);Object.assign(P,{s,d,x:q.x,z:q.z,y:q.y+.05,H:q.h,Ht:q.h,pitch:q.p,yt:undefined,v:0,tilt:0,tv:0,kR:0,kL:0,pris:0});cSnap=true;go()}setTimeout(()=>$('noir').classList.remove('on'),140)},380)}
b.onclick=pogne;
function bouge(e,gap,v,dt){if(P.bo&&P.bo.e===e){bois(e,dt);return!!e.done}const h=hAt(W,e.s),pl=e.g1===2?-(h+.95):Math.max(-(h+1),Math.min(-1.2,P.d-2.3-e.mg)),c=W.c;
 // y t'voit juste quand le chemin est drette entre vous deux
 const dh=Math.abs(wrap(at(W,e.s,0).h-at(W,P.s,0).h))+Math.abs(wrap(at(W,(e.s+P.s)/2,0).h-at(W,P.s,0).h)),vue=e.g1===1?78:mix(118,66,clamp(dh*2.2,0,1))*(c.nuit?1.15:1);
 if(gap>0&&!e.voit&&(gap<vue||e.flee&&gap<130)){e.voit=1;if(e.g1===0&&!P.chB&&gap>32&&!P.pris&&!P.gli&&(window.BOIS!=null?BOIS:Math.random())<.3)e.bo=1;if(gap<125&&msgT<=.5&&!P.over){msgT=0;say(e.g1===2?'Pickup arrêté su\'l bord, y guettent l\'orignal !':e.g1?'Un pickup qui niaise, le nez dans l\'bois ! Klaxonne':'Pickup dans l\'milieu ! Garde ta droite !',1.8)}}
 let cib=e.v,td=e.g1===2?-(h-.55):e.dos;
 if(e.voit&&gap>-14){e.rT+=dt*(e.flee?2.2:1);if(e.bo&&e.rT>.25&&!P.bo){P.chB=1;P.bo={k:1,t:0,e,ob:(window.ARBRE!=null?ARBRE:Math.random())<.4?1:0};if(P.bo.ob)obstacle(e)}if(e.rT>e.re+(e.g1===1?.9:0)){td=pl;cib=e.g1===2?0:gap>0?Math.min(e.v,gap<40?3.5:7):4}}
 else if(gap<=-14)td=-(h*.45);if(gap<9&&gap>-15)td=Math.min(td,e.d);
 // un autre truck en avant de lui : y l'suit
 for(const o of W.ents)if(o!==e&&o.on&&!o.done&&o.s<e.s&&e.s-o.s<30&&o.kind!=='moose')cib=Math.min(cib,Math.max(0,(e.s-o.s-17)*.6));
 e.u+=clamp(cib-e.u,-dt*6.5,dt*2);if(e.g1!==2)e.s-=e.u*dt;const lat=clamp(td-e.d,-dt*3.1,dt*1.6);e.d+=lat;e.yw=mix(e.yw||0,clamp(lat/dt/Math.max(5,e.u),-.32,.32),Math.min(1,dt*8));
 // la poussière
 if(!c.wet&&!c.snow&&e.u>6&&(e.po=(e.po||0)+dt*e.u*.7)>1&&gap<220){e.po=0;const n=nuee.find(n=>n.t>=n.L);if(n){const q=at(W,e.s+3.5,e.d+(Math.random()-.5)*1.6);n.t=0;n.L=2.2;n.a=c.nuit?.16:.3;n.m.material.color.set(c.nuit?'#7d8894':W.A.road);n.m.position.set(q.x,q.y+.8,q.z);n.v.set(Math.random()-.5,.7,Math.random()-.5);n.m.visible=true}}
 // l'espace qui restait entre vous deux, tout l'long du truck
 if(gap<9&&gap>-14){const q=at(W,P.s,0),dd=gap<0?P.d-Math.sin(wrap(P.Ht-q.h))*Math.max(0,-gap):P.d;e.pas=Math.min(e.pas,Math.abs(dd-e.d)-1.3-e.hw)}
 if(!e.met&&gap<-16){e.met=1;P.meets++;if(!e.hitT&&!e.ec&&e.g1!==2){const p=Math.max(0,e.pas)*3.28;P.chN=(P.chN||0)+1;P.chM=Math.min(P.chM??99,p);if(p<4.5){say(`Ouf ! Passé à ${p<1?'même pas un pied':(Math.round(p)||1)+(p<1.5?' pied':' pieds')} d'lui. Une chance qu'y avait du lousse de côté`,3);shake=Math.max(shake,.12);if(e.sourd)setTimeout(()=>mode==='play'&&cbT<=0&&cb(hz(['Attention en arrière, un pickup de chasseurs qui s\'en vient, pas d\'CB','Les gars, y a un chasseur qui roule dans l\'milieu, y écoute pas']),1),2600)}else if(msgT<=0)say('Belle rencontre',.9)}
  else if(e.g1===2&&msgT<=0)say('Y t\'envoyent la main',1.2)}
 if(gap<-90||e.s<8){e.done=1;e.g.visible=false;return true}return false}
const frappe=e=>{e.ec=1;e.v=0;bang('Face à face avec un pickup ! Tout l\'monde est correct, une chance',.35,18)};
function tick(dt){{const o=P&&P.bo,vb=!!(o&&o.k===1&&o.t>2&&mode==='play'&&!P.over&&!P.clos&&P.s-o.e.s>6&&Math.abs(P.v)<.6);if(b.hidden===vb)b.hidden=!vb;if(im&&(!o||o.k===4||o.k===1))im.visible=false}if(!P||!W||!W.c.chas||mode!=='play'||V!==CAMION||P.chI||P.vire||P.arr||P.ch||!P.run)return;if(P.t>5&&msgT<=0&&P.v>2){P.chI=1;say('C\'est l\'temps d\'la chasse. Des pickups partout, pis la plupart ont pas d\'CB. Garde ta droite dans les détours',4.5)}}
return{batir,pose,bouge,frappe,tick}})();
