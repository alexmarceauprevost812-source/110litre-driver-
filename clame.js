/* ---------- La chargeuse brise ----------
   Des fois un tuyau hydraulique pète sur la clame : débarque, va aider le gars. Plus rare : son turbo lâche.
   Là, a vaut pus rien : tu l'embarques, pis vous allez chercher la chargeuse de spare dans l'autre chemin. P.cl : k 1 l'hose, 2 le turbo */
window.CLAME=(()=>{
const b=$('bcla'),dit=(t,d=3.4)=>window.CAR?CAR.boss(t,d):say(t,d),pc=new T.Vector3(),pl=new T.Vector3();
const ET=[['Va l\'aider avec ton coffre','Merci mon chum ! Moé j\'ferme le moteur, pis j\'lâche la pression'],['Mets la chaudière en d\'sous','L\'huile coule dedans, pas dans l\'bois'],['Dévisse les 2 bouts de l\'hose','T\'en as jusqu\'aux coudes, mais y sont lousses'],['Passe-lui l\'hose neuf','C\'est la bonne longueur, une chance qu\'y en avait un de spare'],['Visse les 2 bouts, ben serré','Un, deux. Ça bougera pus'],['Remets de l\'huile hydraulique','Une chaudière. Le niveau est bon'],['Essuie tes mains','Merci ben, mon homme ! À deux, ça va deux fois plus vite. On continue']];
let fl=null;
function debut(){P.cl=null;b.hidden=true;const p=window.HYD!=null?HYD:.13,t=window.TURB!=null?TURB:.035,r=Math.random();P.clP=r<t&&W.c.car?{k:2,n:5+(Math.random()*2|0)}:r<t+p?{k:1,n:2+(Math.random()*8|0)}:0}
/* Vrai : la chargeuse travaille pas pantoute */
function bloque(dt){const c=P.ch;if(P.clQ!==c&&!P.clV){P.clV=1;debut()}P.clQ=c;let o=P.cl;
 if(!o){const q=P.clP;if(!q||c.fini||c.att||c.n!==q.n||c.t>.12)return false;P.clP=0;o=P.cl={k:q.k,i:0,t:0};snd.thud(1);snd.air();$('bsaute').hidden=$('bassez').hidden=true;
  if(q.k===1){dit('Tabarouette ! J\'viens d\'péter un hose hydraulique su\' ma clame. Viens m\'donner un coup d\'main',5);b.textContent=ET[0][0]}
  else{dit('Entends-tu siler ? Mon turbo vient d\'lâcher ! A l\'est trop brisée, a chargera pus à matin',5);o.loin=window.SPL!=null?SPL:Math.random()<.4;b.textContent=o.loin?'Embarque le gars, la spare est à 40 km':'Embarque le gars, la spare est pas loin'}b.hidden=false}
 o.t+=dt;P.rpm+=(ral()-P.rpm)*Math.min(1,dt*4);
 if(o.k===1){pelle.poser(o.y=o.y||PI*.62,8,2.5+Math.sin(o.t*1.3)*.03,false);if(o.i<3){o.v=(o.v||0)+dt*(o.i?3:9);if(o.v>1){o.v=0;const g=clame(),n=boucane(g.x+(Math.random()-.5)*.8,g.y+.5,g.z+(Math.random()-.5)*.8,.4);if(n){n.no=.5;n.v.y=-.5;n.m.material.color.set('#4a2f14')}}}
  if(o.i===0&&o.t>34){dit('Bon, laisse faire, j\'l\'ai changé tu-seul. Ça a pris une demi-heure',4);P.t+=70;fini(0)}}
 else{pelle.poser(PI*.62,9,4,false);o.v=(o.v||0)+dt*7;if(o.v>1){o.v=0;const q=pelle.localToWorld(pc.set(1.3,4.6,2.4)),n=boucane(q.x,q.y,q.z,.5);if(n){n.no=1.3;n.m.material.color.set(Math.random()<.5?'#dfe3e8':'#3a3a3d')}}}
 return true}
const clame=()=>{pelle.updateMatrixWorld();const U=pelle.children[1],g=U.children[U.children.length-1];return g.getWorldPosition(pl.clone())};
function fini(aide){P.cl=null;b.hidden=true;$('bsaute').hidden=false;P.ch.t=0;if(aide){P.aid=(P.aid||0)+1;P.t+=12}}
function clic(){const o=P&&P.cl;if(!o)return;if(o.k===2){if(o.go)return;o.go=1;b.hidden=true;if(o.loin){dit('Embarque ! J\'monte avec toi. 40 kilomètres su\' l\'grand chemin, on a l\'temps d\'jaser',3);setTimeout(()=>P&&P.cl===o&&CAR.spare(1),1800)}else CAR.spare();return}const m=ET[o.i][1];snd.clunk();if(o.i===2||o.i===4)setTimeout(()=>snd.clunk(),260);if(o.i===0||o.i===ET.length-1)dit(m,3.6);else say(m,2.6);if(++o.i<ET.length)b.textContent=ET[o.i][0];else fini(1)}
function tick(){if(!b.hidden&&(!P||mode!=='play'||!P.cl||!P.ch))b.hidden=true}
function camera(){const o=P&&P.cl;if(!o||!P.ch||o.k===1&&!o.i)return false;const w=cam.aspect<1?1.4:1;if(o.k===1){const g=clame(),d=Math.atan2(P.x-g.x,P.z-g.z);pc.set(g.x+Math.sin(d+.7)*6*w,Math.max(g.y+1.2,groundH(W,g.x,g.z)+2.4),g.z+Math.cos(d+.7)*6*w);pl.set(g.x,g.y-.3,g.z)}else return false;cam.up.set(0,1,0);cam.position.copy(pc);cam.lookAt(pl);cSnap=true;return true}
b.onclick=clic;return{bloque,tick,camera}})();
