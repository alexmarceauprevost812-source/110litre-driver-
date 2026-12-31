/* ---------- Les p'tites jobs de bord de chemin : l'alternateur, pis le tuyau d'antigel ----------
   La lumière de batterie allume, tes lumières baissent. Tu peux le changer dans l'chemin : tasser la strap, 4 bolts, 2 fils. Le tuyau qui fuit : 2 collets pis le tuyau. Le plus long, c'est sortir les outils.
   P.job : laquelle. P.altK : 1 ça vient de lâcher, 2 le hood est levé, 3 réparé */
window.ALTER=(()=>{
const b=$('balt');
const OUT=[['Sors tes outils du coffre','Ta clé de 9/16 est dans l\'fond, en d\'sous d\'la chaîne'],['Cherche encore ta clé','C\'est la 5/8, ça. La 9/16 est jamais là quand t\'en as besoin'],['Cherche la bonne douille','A l\'a roulé en arrière du banc. Tu l\'as !']],
JOB={alt:{b:'Change ton alternateur, 15 minutes',l:[...OUT,['Tasse la strap de sa poulie','La strap est débarquée de l\'alternateur'],['Dévisse les 4 bolts','Un, deux, trois… quatre. Y tient pus'],['Débranche les 2 fils','Deux fils, c\'est toute'],['Mets l\'alternateur neuf, 4 bolts','Y est en place, ben serré'],['Rebranche les 2 fils','Le gros pis le p\'tit, à bonne place'],['Remets la strap su\'a poulie','A tourne drette']],
 bris:'Ta lumière de batterie vient d\'allumer ! Ton alternateur charge pus',avis:'Tes lumières baissent. Arrête à bonne place, ça se change en quinze minutes',meurt:'Batteries à terre, le moteur est mort ! Freine, tiens ton volant',arr:'Quatre bolts, deux fils, une strap. Faut juste trouver les outils',fin:'Y charge ! Quinze minutes : neuf pour sortir les outils, six pour la job, haha',t:80},
tuyau:{b:'Change ton tuyau, 2 collets',l:[['Sors tes outils du coffre','Le tournevis est là. Le tuyau de spare, y est en d\'sous d\'toute'],['Cherche tes 2 collets neufs','Dans l\'boîte à lunch, avec les bolts. Ben oui'],['Laisse-le refroidir un peu','Ouvre jamais ça bouillant, tu vas t\'ébouillanter'],['Dévisse les 2 collets','Les deux sont lousses'],['Ôte le vieux tuyau','Y est fendu d\'un boutte à l\'autre'],['Mets le tuyau neuf','Y rentre ben raide, pousse au fond'],['Serre les 2 collets','Un, deux. Ça coule pus'],['Remplis l\'antigel','Le niveau est bon']],
 bris:'Y a d\'la boucane blanche ! Ton tuyau d\'antigel fuit',avis:'Ton eau monte. Arrête avant qu\'y surchauffe : deux collets pis un tuyau',meurt:'Y a surchauffé, le moteur a coupé ! Freine, tiens ton volant',arr:'Deux collets pis un tuyau, c\'est toute. Faut juste trouver les outils',fin:'Ça fuit pus ! Deux collets, un tuyau. T\'as encore cherché tes outils plus longtemps qu\'autre chose',t:70}};
const J=()=>JOB[P.job||'alt'];
function debut(){P.alt=0;P.altK=0;P.altT=0;P.etp=null;b.hidden=true;if(V!==CAMION||W.c.car)return;const p=window.ALT!=null?ALT:.07;P.job=window.JOBK||(Math.random()<.5?'alt':'tuyau');if(!P.fil&&Math.random()<p)P.alt=W.c.L*(.18+Math.random()*.5)}
function panne(){P.etp=J().l.map(x=>x[0]);P.mort=1;P.fait=0;P.gear=0;P.vm=0;P.altK=2;knob();$('bfil').hidden=true}
function clic(){if(!P||P.altK!==1||Math.abs(P.v)>.25)return;panne();say('Tu fermes le moteur, tu lèves le hood',2)}
/* Une étape de faite. Rend vrai quand c'est fini */
function suite(){const L=J().l,m=L[P.fait][1];P.t+=P.fait<3?18:9;snd.clunk();if(P.job==='alt'&&(P.fait===4||P.fait===6)){for(let i=1;i<4;i++)setTimeout(()=>snd.clunk(),i*170)}say(m,2.4);if(++P.fait<L.length){$('bfil').textContent=P.etp[P.fait];return false}P.altK=3;P.etp=null;const c=P.job==='alt'&&window.PROP&&PROP.alt?PROP.alt():0,f=J().fin;repart();snd.grind();say(`${f}${c?`. ${espace(c)} $`:''}`,5);return true}
function tick(dt){if(!P)return;if(mode==='play'&&P.alt&&!P.altK&&P.s>P.alt&&P.v>4&&!P.mort&&!P.over&&!P.pan){P.altK=1;P.altT=0;say(J().bris,4);b.textContent=J().b;snd.clunk()}
 if(P.altK===1&&mode==='play'){P.altT+=dt;if(P.altT>9&&!P.alM){P.alM=1;say(J().avis,3.4)}
  if(P.altT>J().t&&!P.mort){panne();snd.thud();shake=.3;say(J().meurt,4)}}
 if(P.job==='tuyau'&&mode==='play'&&(P.altK===1||P.altK===2&&P.fait<3)){P.vap=(P.vap||0)+dt*(P.altK===1?7+P.altT*.08:4);if(P.altK===1&&P.degF!=null)P.degF=Math.max(P.degF,Math.min(248,195+P.altT*.8));if(P.vap>1){P.vap=0;const n=boucane(P.x+Math.sin(P.H)*5.2+(Math.random()-.5)*1.4,P.y+1.9,P.z-Math.cos(P.H)*5.2,.42);if(n){n.no=1.25;n.m.material.color.set('#f1f4f6')}}}
 const v=mode==='play'&&P.altK===1&&!P.mort&&Math.abs(P.v)<.25&&!P.ch&&!P.clos&&!P.over;if(b.hidden===v)b.hidden=!v}
const force=()=>P&&V===CAMION?P.altK===1&&P.job==='alt'?1-.7*Math.min(1,P.altT/60):1:1;
const pc=new T.Vector3(),pl=new T.Vector3();
function camera(){if(!P||P.altK!==2||Math.abs(P.v)>.25||!P.etp)return false;const p=cam.aspect<1?1.4:1,o=P.fait<3;truck.g.localToWorld(pc.set((o?-6.4:-3.9)*p,o?2.6:3.1,o?-2.2:-6.9));truck.g.localToWorld(pl.set(o?-1.1:-.2,o?1.1:1.7,o?-2.4:-5.1));pc.y=Math.max(pc.y,groundH(W,pc.x,pc.z)+1);cam.up.set(0,1,0);cam.position.copy(pc);cam.lookAt(pl);cSnap=true;return true}
b.onclick=clic;return{arr:()=>J().arr,debut,suite,tick,force,camera}})();
