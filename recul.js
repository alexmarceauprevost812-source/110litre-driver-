/* ---------- Manquer son tour au reculons ----------
   Ton trailer s'en va sur le bord en reculant : appelle la chargeuse AVANT d'être dans l'clos. Elle te redresse dans l'milieu du chemin.
   P.rd : 1 manqué. P.rde : k 1 elle s'en vient, 2 elle tire, 3 elle s'en va */
window.RECUL=(()=>{
const b=$('brd'),dit=(t,d=3)=>window.CAR?CAR.boss(t,d):say(t,d);
const travers=()=>{const h=at(W,P.s,0).h;return P.d-Math.sin(wrap(P.Ht-h))*9};
const libre=()=>!P.vp&&!P.arr&&!P.ch&&!P.clos&&!P.dc&&!P.over&&!P.pou&&!P.tp&&!P.mort&&!(P.chn&&P.chn.k<4);
function manque(){if(P.vire)return P.vire===1&&(P.bois||0)-(P.rdB||0)>.5;return Math.abs(travers())>W.c.half-1.9||Math.abs(wrap(P.H-P.Ht))>.8}
function appel(){if(!P||!P.rd||P.rde)return;P.v=0;P.hold=true;P.rde={k:1,t:0};b.hidden=true;cb(`J'ai manqué mon tour au reculons au ${kmTxt(P.s)}, viens me redresser avant que j'prenne l'clos`,1);P.appT=P.t}
function tick(dt){if(!P||mode!=='play'||V!==CAMION){if(!b.hidden)b.hidden=true;return}const v=P.v,o=P.rde;
 P.rcT=P.gear<0||v<-.2?6:Math.max(0,(P.rcT||0)-dt);
 if(!P.rd&&!o&&!P.gli&&P.rcT>0&&v<.3&&libre()&&manque()){P.rd=1;snd.horn(0);say('T\'as manqué ton tour ! Arrête pis appelle la chargeuse avant d\'être dans l\'clos',4.5)}
 else if(P.rd&&!o&&(!libre()||v>.6&&!P.vire&&Math.abs(travers())<W.c.half-2.3||P.vire&&v>1.5)){P.rd=0;P.rdB=P.bois||0}
 const voir=P.rd&&!o&&libre()&&Math.abs(v)<.5;if(b.hidden===!!voir)b.hidden=!voir;
 if(!o)return;o.t+=dt;if(o.k<3){P.hold=true;P.v=0;P.kL=P.kR=0;P.tv=0;P.tilt*=Math.exp(-dt)}
 if(o.k===1){if(o.t>1.5&&!o.r){o.r=1;dit('10-4, bouge pus ! T\'as ben faite de caller avant',3)}
  if(o.t>2.4&&!o.la){if(!ATTENTE.fait(o,dt)){o.t=2.4;return}o.la=1}
  if(P.vire){if(o.t>4){o.k=4;const f=P,go=()=>{if(P!==f)return;const s=Math.min(W.c.L-20,W.te.s+75),q=at(W,s,0);Object.assign(P,{s,d:0,x:q.x,z:q.z,y:q.y+.05,yt:undefined,H:q.h+PI,Ht:q.h+PI,pitch:-q.p,v:0,st:0,gear:save.easy?1:0,et:0,bois:0,rdB:0,rd:0,rde:null,offT:0,tilt:0,tv:0});if(P.hi)range();knob();P.t+=20;cSnap=true;dit('T\'es redressé. Reprends ton tour, prends ton temps',3)};window.CAR&&CAR.noir?CAR.noir(go):go()}return}
  if(o.t<2.6)return;if(!o.in){o.in=1;W.scene.add(pelle);pelle.scale.setScalar(1)}
  const q=at(W,mix(P.s+80,P.s+15,ss((o.t-2.6)/4)),0);pelle.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);pelle.rotation.set(0,-q.h+PI,0);pelle.poser(0,6,3.4,false);
  if(o.t>7){o.k=2;o.t=0;const s=clamp(P.s+3,20,W.c.L-10);o.a=at(W,s,W.c.main?2.6:0);o.s=P.s;o.de={x:P.x,z:P.z,H:P.H,Ht:P.Ht,y:P.y};snd.thud(.5);dit('Ta chaîne est accrochée, j\'te ramène dans l\'milieu',3)}}
 else if(o.k===2){const k=ss(o.t/4.2),a=o.a,d=o.de;P.x=mix(d.x,a.x,k);P.z=mix(d.z,a.z,k);P.y=mix(d.y,a.y+.05,k);P.yt=undefined;P.H=d.H+wrap(a.h-d.H)*k;P.Ht=d.Ht+wrap(a.h-d.Ht)*k;P.offT=0;P.cloT=0;
  const q=at(W,o.s+15+k*4,0);pelle.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);
  if(o.t>4.3){o.k=3;o.t=0;P.rd=0;P.rcT=0;P.st=0;P.gear=save.easy?1:0;if(P.hi)range();knob();P.t+=20;dit('T\'es drette ! Recule tranquillement, regarde tes miroirs',3)}}
 else if(o.k===3){const e=ss(o.t/3),q=at(W,o.s+19,-e*(W.c.half+4));pelle.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);if(o.t<3)P.hold=true;if(o.t>14||Math.abs(P.s-o.s)>60){W.scene.remove(pelle);P.rde=null}}}
b.onclick=appel;return{appel,tick,travers}})();
/* ---------- Attendre la chargeuse ----------
   Elle est pas toujours à côté : elle finit de charger un truck, pis elle s'en vient. ATTENTE.fait(o,dt) : vrai quand elle est rendue */
window.ATTENTE=(()=>{
const b=$('batt'),dit=(t,d=3.4)=>window.CAR?CAR.boss(t,d):say(t,d),hz=a=>a[Math.random()*a.length|0];let cur=null;const bl=$('bblo'),qui=(t,q)=>{cb(t);$('cb').textContent=q+' : '+t};
/* T'es dans l'chemin : tu le dis, les autres se tassent pis attendent. Tu le dis pas : y en a un qui arrive su' les freins */
function averti(){const o=cur;if(!o||o.av||o.wo!==P)return false;o.av=1;o.at=o.wt;bl.hidden=true;cb(`Attention, camion bloque le chemin au ${kmTxt(P.s)} ! Tassez-vous, attendez`,1);P.appT=P.t;for(const e of W.ents)if(e.kind!=='moose'&&!e.done&&Math.abs(e.s-P.s)<1200)e.flee=1;return true}
const D=['Chus en train de charger un truck, j\'finis pis j\'arrive','Chus à l\'autre bout du chantier, ça va être un p\'tit bout','J\'mets du fuel pis j\'m\'en viens','Y m\'en reste deux bouchées à mettre, après ça j\'arrive'];
const M=['Chus parti, j\'m\'en viens tranquillement','J\'roule vers toi, ça va pas vite une chargeuse','J\'arrive, prends-toi un café'];
function fait(o,dt){if(o.w==null){o.w=window.ATT0!=null?ATT0:12+Math.random()*26;o.wt=0;o.wo=P}
 if(o.wt>=o.w)return true;cur=o;o.wt+=dt;P.t+=dt*2;
 if(o.wt>3.6&&!o.w1&&o.w>8){o.w1=1;dit(hz(D))}if(o.wt>o.w*.6&&o.wt>8&&!o.w2){o.w2=1;dit(hz(M))}
 if(o.av===1&&o.wt>o.at+1.8){o.av=2;qui(hz(['10-4, j\'me parque dans loupe pis j\'attends','10-4, merci de l\'dire. J\'bouge pas','Reçu, j\'avertis les autres en arrière']),'Un chauffeur')}
 if(!o.av&&o.wt>Math.max(9,o.w*.55)){o.av=3;bl.hidden=true;snd.horn(1);setTimeout(()=>snd.horn(0),700);qui('Woh ! T\'es dans l\'chemin pis tu l\'dis pas ? J\'ai failli te rentrer dedans !','Un chauffeur');avis('Chemin bloqué, pas averti','bloque')}
 const vb=!o.av&&o.wt>.4;if(bl.hidden===vb)bl.hidden=!vb;
 const t='Attends la chargeuse… passe l\'attente';if(b.hidden){b.hidden=false;b.textContent=t}
 if(o.wt>=o.w){cur=null;b.hidden=bl.hidden=true;return true}return false}
b.onclick=()=>{if(cur&&cur.wo===P){cur.wt=cur.w;cur=null}b.hidden=bl.hidden=true};bl.onclick=averti;
return{fait,averti}})();
