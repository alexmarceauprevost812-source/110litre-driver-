/* ---------- Pris dans la virée, pis virer à deux ----------
   Ton trailer va au fond du fossé de la virée : tu grouilles pus. C'est la chargeuse, ou ben un autre truck, qui te sort.
   Quand la virée est assez longue, on vire à deux : l'autre est déjà dedans, tu te places à côté. P.vp : k 1 pris, 2 ça s'en vient, 3 ça tire, 4 ça s'en va */
window.PRIS=(()=>{
const b=$('bpris'),boss=(t,d=3.4)=>CAR.boss(t,d),ligne=(q,t)=>{const e=$('cb');e.textContent=q+' : '+t;e.classList.add('on');cbT=5;snd.cb();window.CAR&&CAR.VX.dit(t,.9,1.05)};let autr=null;
/* p : de combien de mètres le trailer dépasse le bord */
function frotte(dt,p){if(P.vp||p<3.1)return;P.vpT=(P.vpT||0)+dt*(p>4.2?1.6:1);if(P.vpT<(window.VPT||2.6))return;P.vpT=-6;P.vp={k:1,t:0,de:{x:P.x,z:P.z,H:P.H,Ht:P.Ht,y:P.y}};P.v=0;inp.gaz=0;P.hold=true;snd.thud(.9);shake=Math.max(shake,.4);P.rd=0;say('T\'es pris ! Ton trailer est au fond du fossé, ça grouille pus',4.5);b.textContent='Appelle, chus pris dans la virée';b.hidden=false}
function clic(){const o=P&&P.vp;if(!o||o.k!==1||o.ap)return;o.ap=1;o.t=0;b.hidden=true;cb(`J'su' pris dans la virée au ${kmTxt(P.s)}, viens m'sortir de d'là`,1);P.appT=P.t;o.q=window.VPQ||(Math.random()<.5?'truck':'loader');const f=P;setTimeout(()=>{if(P===f&&P.vp===o)o.q==='truck'?ligne('Le 317','Bouge pas, chus juste en arrière. J\'ai ma chaîne, j\'te sors de d\'là'):boss('10-4, j\'lâche ma pile pis j\'arrive te sortir')},1500)}
const cache=()=>{if(autr){W.scene.remove(autr.g)}};
function truck(){if(!autr||autr.w!==W)autr={w:W,g:autre(rngOf(31),W.own,0).g};W.scene.add(autr.g);return autr.g}
/* Le truck qui aide : son derrière est à s, y regarde vers les s qui montent */
function poseT(g,s){const q=at(W,s+13,0);g.position.set(q.x,q.y+.05,q.z);g.rotation.order='YXZ';g.rotation.set(q.p,-q.h,0)}
function poseL(s){const q=at(W,s,0);pelle.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);pelle.rotation.set(0,-q.h,0);pelle.poser(0,6,3.2,false)}
const chez=()=>{const S=-W.te.sd,p=at(W,TS0+36,S*7.6);pelle.position.set(p.x,groundH(W,p.x,p.z)+.05,p.z);pelle.rotation.set(0,-p.h+(S>0?PI/2:-PI/2),0);pelle.poser(PI*.75,9,6,false)};
function tick(dt){const o=P&&P.vp;if(!o){if(!b.hidden)b.hidden=true;deux();return}if(mode!=='play'||!P.vire){P.vp=null;cache();return}
 if(o.k<4){P.v=0;P.hold=true;P.rd=0;P.tv=0;P.offT=0;P.kL=P.kR=0}o.t+=dt;const sR=W.te.s+38,arr=sR+13.5;
 if(o.k===1){if(o.ap&&o.t>3.4){o.k=2;o.t=0;P.t+=25}}
 else if(o.k===2){const k=ss(o.t/6);o.q==='truck'?poseT(truck(),mix(arr+95,arr+4,k)):poseL(mix(arr+70,arr+7,k));if(o.t>7){o.k=3;o.t=0;snd.clunk();o.a=at(W,sR,0);o.q==='truck'?ligne('Le 317','A l\'est accrochée. Tiens ton volant drette, j\'tire'):boss('Ta chaîne est accrochée. Tiens ton volant drette, j\'tire')}}
 else if(o.k===3){const k=ss(o.t/7),d=o.de,a=o.a;P.x=mix(d.x,a.x,k);P.z=mix(d.z,a.z,k);P.y=mix(d.y,a.y+.05,k);P.yt=undefined;P.H=d.H+wrap(a.h+PI-d.H)*ss(k*1.1);P.Ht=d.Ht+wrap(a.h+PI-d.Ht)*Math.min(1,ss(k*1.4));P.bump=Math.max(P.bump,.1*Math.sin(o.t*5));if((o.b=(o.b||0)-dt)<=0){o.b=.5;boucane(P.x-Math.sin(P.Ht)*12,P.y+.6,P.z+Math.cos(P.Ht)*12,.3)}
  o.q==='truck'?poseT(autr.g,arr+4+ss((o.t-1)/6)*9):poseL(arr+7+ss((o.t-1)/6)*7);
  if(o.t>7.3){o.k=4;o.t=0;Object.assign(P,{et:0,bois:0,rdB:0,vpT:0,st:0,pitch:0,tilt:0,H:o.a.h+PI,Ht:o.a.h+PI,gear:save.easy?1:0});if(P.hi)range();knob();P.t+=20;P.nvp=(P.nvp||0)+1;o.s0=arr+13;o.q==='truck'?ligne('Le 317','T\'es sorti ! Prends plus large, vas-y tranquille'):boss('T\'es sorti ! Prends plus large, pense à ton trailer')}}
 else{if(o.q==='truck'){poseT(autr.g,o.s0+o.t*o.t*.7);if(o.t>11){cache();P.vp=null}}else{const k=ss(o.t/4);poseL(o.s0+k*45);if(o.t>4.4){chez();P.vp=null}}}}
/* Virer à deux : l'autre truck est déjà reculé dans la virée, collé d'un bord */
let D=null;
function pose2(){D=null;const t=W.te;if(!t||!t.deux||!P.vire)return;const g=autre(rngOf(57+(t.sd>0?1:0)),W.own,0).g;W.scene.add(g);const s=t.s-t.w+2.1,q=at(W,s,t.sd*(W.c.half+t.len-15.2)),h=q.h-t.sd*PI/2;g.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);g.rotation.order='YXZ';g.rotation.set(0,-h,0);D={g,w:W,s,h,v:0,k:0,t};
 for(let o=-6;o<=12.5;o+=2.4){const x=q.x-Math.sin(h)*o,z=q.z+Math.cos(h)*o,k=Math.floor(x/12)*4096+Math.floor(z/12),e={x,z,r:1.15,rock:0};(D.so=D.so||[]).push([k,e]);const a=W.solid.get(k);a?a.push(e):W.solid.set(k,[e])}}
function ote2(){if(!D)return;for(const[k,e]of D.so){const a=D.w.solid.get(k),i=a?a.indexOf(e):-1;if(i>=0)a.splice(i,1)}D.w.scene.remove(D.g);D=null}
function deux(){if(D&&(D.w!==W||mode!=='play'&&mode!=='menu')){D=null;return}if(!D||!P)return;if(!P.vire){ote2();const f=P;setTimeout(()=>{if(P===f&&mode==='play')ligne('Le 208','Beau, t\'es sorti. J\'passe en arrière de toi')},1200);return}
 if(!D.c&&P.s<W.te.s+105){D.c=1;ligne('Le 208','Chus déjà dans la virée, est longue assez, on vire à deux. Place-toi à côté d\'moi')}
 if(D.c===1&&P.et>=3){D.c=2;ligne('Le 208','Parfait, t\'es ben placé. Sors en premier, j\'te suis')}}
return{frotte,tick,pose2,clic,get deuxS(){return D?1.9:0},b:b.onclick=clic}})();
