/* ---------- Manquer sa vitesse dans une grosse côte ----------
   Chargé, à pic, arrêté : tu redécolles pas. La chargeuse vient te pousser juste pour décoller, se tasse à côté pis arrête ; toi tu donnes le full. Ou ben tu recules en bas pis tu reprends ton élan.
   P.pris : 1 pogné. P.pou : k 1 elle s'en vient, 2 elle pousse, 3 elle se tasse pis arrête */
window.COTE=(()=>{
const b=$('bpou'),dit=(t,d=3)=>window.CAR?CAR.boss(t,d):say(t,d),AR=20.6;
const lim=()=>(W.c.snow?.07:.085)+(save.aux&&P.ax===0?.02:0)+(W.c.snow&&window.CHEMIN&&CHEMIN.sable(P.s)?CHEMIN.noire(P.s)?.026:.015:0);
function place(s,h,r,e=0){const q=at(W,s,P.d*.8-e);pelle.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);pelle.rotation.order='YXZ';pelle.rotation.set(q.p*.9,-q.h,0);pelle.poser(0,r,h,false)}
function appel(){if(!P||!P.pris||P.pou||P.rde||P.clos||P.ch||P.dc||P.over)return;P.pou={k:1,t:0,s0:P.s};b.hidden=true;cb(`J'ai manqué ma vitesse dans la côte au ${kmTxt(P.s)}, viens me pousser !`,1);P.appT=P.t}
function fini(){P.pou.k=3;P.pou.t=0;P.pris=0;dit('T\'es décollé, j\'me tasse ! Donne du full, lâche pas !',3.4)}
/* Un autre truck t'a forcé d'arrêter (face à face, nez à nez) : c'est pas toi qui as manqué ton coup. Tu peux redécoller, jusqu'en haut de la côte. P.lib : où t'as arrêté */
const aide=()=>P.lib!=null&&P.s>P.lib-25&&P.s<P.lib+700&&(P.s<P.lib+40||at(W,P.s,0).p>.03);
function force1(){if(P.vire||P.arr||P.ch||Math.abs(P.v)>.5||P.lib!=null&&Math.abs(P.s-P.lib)<6)return;const e=W.ents.find(e=>(e.kind==='truck'||e.kind==='niv')&&e.on&&!e.done&&e.s>P.s&&e.s-P.s<115);if(!e)return;P.lib=P.s;P.pris=0;P.libM=0}
function tick(dt){if(!P||mode!=='play'||V!==CAMION){if(!b.hidden)b.hidden=true;return}const v=P.v,o=P.pou,libre=!P.mort&&!P.vire&&!P.arr&&!P.ch&&!P.clos&&!P.dc&&!P.over&&!(P.chn&&P.chn.k<4);
 force1();if(P.lib!=null&&!aide()&&P.s>P.lib+40)P.lib=null;
 if(P.lib!=null&&!P.libM&&pe0()>.045&&P.logs>LOGS*.45&&Math.abs(v)<.4&&!W.ents.some(e=>e.on&&!e.done&&e.kind==='truck'&&e.s>P.s&&e.s-P.s<34)&&msgT<=0){P.libM=1;say('Le chemin est libre. Décolle en Low ou en 1, pis monte tes vitesses',3.4)}
 // le nez dans la côte : on regarde la pente du chemin, pas juste celle du truck
 const pe=at(W,P.s,0).p;
 if(!P.pris&&!P.gli&&!(P.gbkT>0)&&!o&&libre&&!aide()&&!(window.CALO&&CALO.actif())&&P.run&&P.logs>LOGS*.45&&v<.35&&v>-1.2&&P.gear>=0&&pe>lim()&&P.pitch>.05){P.priT=(P.priT||0)+dt;if(P.priT>.5){P.priT=0;P.pris=1;P.priN=(P.priN||0)+1;snd.grind();say('T\'as manqué ton coup ! Trop à pic pour redécoller. Appelle la chargeuse, ou recule en bas',5)}}else if(!P.pris)P.priT=0;
 if(P.pris&&!o){P.priM=(P.priM||0)-dt;if(pe<.04&&P.pitch<.05&&libre){P.pris=0;say('Là t\'es beau. Prends ton élan, pis manque pas ta vitesse',3)}
  else if(P.gear>0&&inp.gaz&&!inp.clu&&v<.6){P.vib=Math.max(P.vib,.45);P.cluP=(P.cluP||0)+dt;if(P.cluP>1.2){P.cluP=0;P.cc=(P.cc||0)+.5}if(P.priM<=0){P.priM=5;say('Ça lève pas ! Ta clutch force pour rien',2)}}}
 const voir=P.pris&&!o&&libre&&!P.rd&&!P.rde;if(b.hidden===!!voir)b.hidden=!voir;
 if(!o)return;o.t+=dt;
 if(o.k===1){P.hold=true;P.v=0;if(o.t>1.6&&!o.r){o.r=1;dit('10-4, bouge pas, j\'m\'en viens te pousser au cul',3)}if(o.t>3.2&&!o.la){if(!ATTENTE.fait(o,dt)){o.t=3.2;return}o.la=1}if(o.t<4)return;if(!o.in){o.in=1;W.scene.add(pelle);pelle.scale.setScalar(1)}const k=ss((o.t-4)/5);place(mix(P.s-95,P.s-AR,k),3.2,6);if(o.t>9){o.k=2;o.t=0;snd.thud(.6);shake=Math.max(shake,.25);window.PROP&&PROP.clos&&PROP.clos(0);dit('J\'te tiens ! Mets-toi en Low pis donne du gaz',3.4)}}
 else if(o.k===2){place(P.s-AR+Math.sin(o.t*7)*.03,2.6,6.4);o.m=(o.m||0)-dt;if(!(P.gear>0&&inp.gaz)&&Math.abs(v)<.3&&o.m<=0&&o.t>4){o.m=5;say(P.gear>0?'Donne du gaz, elle te pousse':'Rentre ta Low pis donne du gaz',2)}if(P.s>o.s0+16&&v>2.2)fini();else if(P.s<o.s0-25||!libre)fini()}
 else{if(o.fs==null)o.fs=P.s-AR;o.fs+=dt*2.6*Math.max(0,1-o.t/2.4);place(o.fs,mix(2.6,5,ss(o.t/2)),7,ss(o.t/2.4)*4.6);if(o.t>3.5&&Math.abs(v)<.3)P.pou=null;else if(o.t>6&&P.s-o.fs>90){W.scene.remove(pelle);P.pou=null}}}
/* La force : pogné, le gaz fait rien. Poussé, elle te monte à 9 km/h */
const pe0=()=>at(W,P.s,0).p;
const force=(a,g,gz)=>!P.pris&&!P.pou&&aide()?(g>0&&g<=4&&gz?Math.max(a,(topOf(g)*.97-P.v)*(P.v<1?.9:.6)):a):P.pou&&P.pou.k===2&&g>0&&gz?Math.max(a,(2.8-P.v)*1.4):P.pris&&g>0&&gz?(P.v>.05?-.8:P.v<-.05?.6:0):a;
b.onclick=appel;return{aide,appel,tick,force,lim}})();
