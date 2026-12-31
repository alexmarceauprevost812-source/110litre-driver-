/* ---------- Boosters, cames de brake, pads pis lumières arrachés ----------
   Dans la virée, ton trailer va trop loin dans l'fossé : ça arrache un booster, ou la came. Répare ça à la chargeuse.
   Sinon : les plaquettes chauffent, le drum casse par la chaleur, pis tes brakes sont finis.
   save.brk : b boosters, c cames, p pads (1 gauche, 2 droite), l lumières (pareil), h la chaleur (0 à 1), d le drum est cassé */
window.BRK=(()=>{
const b=$('bbrk'),dit=(t,d=3.4)=>window.CAR?CAR.boss(t,d):say(t,d),N=()=>save.brk?save.brk.b+save.brk.c:0,NB=x=>(x&1)+(x>>1&1),tout=()=>N()+(save.brk?NB(save.brk.p|0)+NB(save.brk.l|0):0),de=x=>x===1?'de gauche':'de droite';
const DEB=['Barre tes brakes, mets un bloc en arrière d\'une roue','Ton trailer bouge pas'],
 ET={b:[DEB,['Sors ton booster de spare du coffre','Y est ben gras, y est bon'],['Visse le boulon qui barre le ressort','Le gros ressort est barré, c\'est là qu\'on se fait mal'],['Dévisse les 2 nuts, ôte le booster arraché','Y tenait rien que par son hose'],['Pose le booster neuf, 2 nuts','Ben serrées'],['Branche les 2 hoses d\'air','Pas de fuite, tu l\'entends pas siler'],['Débarre le ressort, ajuste ta brake','La brake prend, pis a lâche. T\'es correct']],
 c:[DEB,['Ôte ce qui reste de la came','Est toute croche, a servira pus'],['Rentre la came neuve, graisse-la ben','A tourne à main'],['Remets le bras pis sa pine','La pine est barrée'],['Ajuste ta brake','La brake prend, pis a lâche. T\'es correct']],
 p:[['Dévisse ce qui reste du pad, 2 bolts','Y a pus rien qu\'un boutte de caoutchouc'],['Pose ton pad de spare','Y pend ben drette, y touche pas à terre']],
 l:[['Débranche ta lumière cassée','Le plug est plein de bouette. Souffle dedans'],['Plug la lumière neuve, 2 vis','A allume ! Brake, flasher, toute marche']],
 d:[['Lève ton essieu, ôte tes roues','Le drum est fendu d\'un boutte à l\'autre'],['Ôte le drum cassé pis les plaquettes','Y reste pus rien su\' les plaquettes'],['Pose les plaquettes neuves','Les 2 ressorts sont accrochés'],['Mets le drum neuf, remets tes roues','Serrées en étoile']]};
let L=null,vu=null,tr=0;
const liste=()=>{const s=save.brk,l=[];if(!s)return l;if(s.d)l.push(...ET.d);for(let i=0;i<s.b;i++)l.push(...ET.b);for(let i=0;i<s.c;i++)l.push(...ET.c);for(let i=NB(s.p|0);i--;)l.push(...ET.p);for(let i=NB(s.l|0);i--;)l.push(...ET.l);return l};
function montre(){const s=save.brk||{};for(const i of[0,1]){trailer.pads[i].visible=!((s.p|0)>>i&1);trailer.feux[i].visible=!((s.l|0)>>i&1)}}
/* Le trailer frotte dans l'fossé de la virée. p : de combien y dépasse le bord */
function frotte(dt,p){if(p<2.3||Math.abs(P.v)<.25){return}tr+=Math.abs(P.v)*dt;if(tr<1.6)return;tr=-3;if(Math.random()>(window.BRKP!=null?BRKP:.7))return;const s=save.brk=save.brk||{b:0,c:0,h:0,d:0,p:0,l:0},cu=near(W,P.x-Math.sin(P.Ht)*12.5,P.z+Math.cos(P.Ht)*12.5,46),lib=[];if(N()<2)lib.push('b','b','c');const c0=cu&&Math.sin(P.Ht-cu.h+PI)*cu.d<0?1:2,c1=!((s.p|0)&3)||((s.p|0)&3)!==3?((s.p|0)&c0?3-c0:c0):0,c2=((s.l|0)&3)!==3?((s.l|0)&c0?3-c0:c0):0;if(c1)lib.push('p','p');if(c2)lib.push('l','l');if(!lib.length)return;const k=window.BRKK||lib[Math.random()*lib.length|0];if(k==='p'||k==='l'){const q=k==='p'?c1:c2;if(!q)return;s[k]=(s[k]|0)|q;keep();L=null;montre();snd.thud(.6);snd.grind();shake=Math.max(shake,.35);P.v*=.7;P.brC=0;say(k==='p'?`T'as arraché ton pad ${de(q)} de trailer dans l'fossé`:`T'as cassé ta lumière ${de(q)} d'en arrière dans l'fossé`,4);return}
 s[k]++;keep();L=null;snd.thud(.9);snd.grind();snd.air();shake=Math.max(shake,.6);P.v*=.4;say(k==='b'?'CRAC ! T\'as arraché un booster de brake dans l\'fossé':'CRAC ! T\'as arraché une came de brake dans l\'fossé',4.5)}
function tick(dt){const s=save.brk,ok=P&&mode==='play'&&V===CAMION&&s&&tout();if(vu!==P){vu=P;L=null;tr=0;montre()}
 const arr=ok&&!P.over&&!P.clos&&!P.pou&&!P.cal&&!P.pan&&!P.rde&&!P.mort&&!P.fil&&Math.abs(P.v)<.25&&!inp.gaz&&!(P.vire&&P.vire!==1);if(b.hidden===!!arr)b.hidden=!arr;
 if(!ok)return;if(!arr&&L&&Math.abs(P.v)>1)L=null;if(arr&&!L)b.textContent=s.d?'Change ton drum pis tes plaquettes':s.b?'Répare ton booster de brake':s.c?'Répare ta came de brake':s.p?'Change ton pad de trailer':'Change ta lumière d\'en arrière';
 P.bkT=(P.bkT||0)+dt;if(P.brV>0)P.brV-=dt;
 if(P.ch&&!P.brC&&P.bkT>7&&msgT<=0){P.brC=1;dit(s.d?'Ton drum est cassé, mon homme. Change ça icitte avant de partir':!N()?s.p&&s.l?'T\'as un pad pis une lumière d\'arrachés en arrière. Répare ça avant de partir':s.p?'T\'as pus de pad d\'un bord, tu vas garrocher des roches. Change ça avant de partir':'T\'as une lumière de cassée en arrière. Change ça avant de partir':'T\'as une brake d\'arrachée en arrière. Répare ça icitte, sinon tu vas brûler ton drum',5)}
 if(P.vire||P.ch||P.arr||P.logs<LOGS*.3||P.over)return;const v=Math.abs(P.v),fr=inp.fr||0;
 // pas de pad : tu garroches des roches. Pas de lumière : on te voit pas
 if(v>9){P.brR=(P.brR||0)+dt;if(P.brR>26&&cbT<=0&&!P.brM){if(s.p){P.brM=1;cb('Le chargé, tu garroches des roches ! T\'as pus de pad en arrière');if(W.c.main)avis('Pas de pad en arrière, tu garroches des roches','pad')}else if(s.l){P.brM=1;cb('Le chargé, t\'as une lumière de brûlée en arrière, on te voit mal');if(W.c.main&&(W.c.nuit||W.c.wet))avis('Une lumière de cassée en arrière','feu')}}}
 if(!N())return;
 if(!s.d){s.h=Math.min(1,s.h+N()*((v>2?.0016:0)+fr*v*.0021)*dt);
  if(s.h>.25&&!P.br1){P.br1=1;say('Tes brakes tirent croche. Y en a une d\'arrachée, les autres forcent pour elle',4)}
  if(s.h>.6&&!P.br2){P.br2=1;say('Ça sent la brake chaude ! Tes plaquettes brûlent. Arrête pis répare ça',4)}
  if(s.h>=1){s.d=1;keep();snd.thud(1.3);snd.clunk();shake=Math.max(shake,.7);say('BANG ! Ton drum a cassé par la chaleur. Tes brakes sont finies de c\'bord-là, sers-toi de ton Jacob',5.5)}}
 if(s.h>.5&&v>1){P.brF=(P.brF||0)+dt*(2+s.h*5);if(P.brF>1){P.brF=0;const q=trailer.g.localToWorld(new T.Vector3(1.3*(P.brF2=-(P.brF2||1)),.8,10.4)),n=boucane(q.x,q.y,q.z,.2+s.h*.2);if(n){n.no=1.2;n.m.material.color.set('#b9b4ae')}}}}
/* Ce qui te reste de brakes */
const force=()=>{const s=save.brk;return !s||!N()?1:s.d?.48:Math.max(.72,1-.1*N())*(1-.15*Math.max(0,s.h-.5))};
function clic(){if(!P||!tout()||Math.abs(P.v)>.3)return;P.brV=5;if(!L){L={l:liste(),i:0,P};b.textContent=L.l[0][0];say('Tu débarques avec ton coffre à outils',2);return}
 const m=L.l[L.i][1];P.t+=P.ch||P.vire?4:14;snd.clunk();if(/nuts|étoile/.test(m+L.l[L.i][0]))setTimeout(()=>snd.clunk(),180);if(/air|brakes/.test(L.l[L.i][0]))snd.air();
 if(++L.i<L.l.length){b.textContent=L.l[L.i][0];say(m,2.4);return}const s=save.brk,c=paye();save.brk=null;montre();L=null;keep();P.brV=2;b.hidden=true;say(`${m}${c?`. ${espace(c)} $`:''}`,3.4);if(P.ch&&!s.d&&s.b+s.c)setTimeout(()=>mode==='play'&&dit('C\'est ça. Une brake arrachée, on répare ça tu-suite',3),2600)}
/* Prix estimés : le booster 90, la came 140, le drum pis les plaquettes 420, un pad 25, une lumière 30 */
const paye=()=>{const s=save.brk;return window.PROP&&PROP.brk?PROP.brk(s.b*90+s.c*140+(s.d?420:0)+NB(s.p|0)*25+NB(s.l|0)*30):0};
/* Rendu au moulin sans avoir réparé : le garage le fait, ça coûte plus cher */
function fin(){if(!tout())return;const s=save.brk,f=s.d;if(!N()){paye();save.brk=null;keep();return}avis(f?'T\'as cassé un drum, ta brake était pas réparée':'Brake arrachée, pas réparée à la chargeuse','brake');if(!s.d&&s.h>.6)s.d=1;paye();save.brk=null;keep()}
const pc=new T.Vector3(),pl=new T.Vector3();
function camera(){if(!P||!(P.brV>0)||!L||Math.abs(P.v)>.3)return false;const w=cam.aspect<1?1.4:1,S=P.vire&&W.te?-1:1;trailer.g.localToWorld(pc.set(4.6*w*S,1.9,14.6));trailer.g.localToWorld(pl.set(.9*S,.7,10.4));pc.y=Math.max(pc.y,groundH(W,pc.x,pc.z)+1);cam.up.set(0,1,0);cam.position.copy(pc);cam.lookAt(pl);cSnap=true;return true}
b.onclick=clic;return{frotte,tick,force,fin,camera,n:N}})();
