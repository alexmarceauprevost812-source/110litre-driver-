/* ---------- L'antenne du CB ----------
   Des fois a tombe dans un trou, des fois y a de l'eau dans l'contact. Tu pognes pus personne, pis y t'entendent pas.
   P.cbM : 1 tombée, 2 de l'eau. save.ant : les antennes de spare dans l'truck */
window.ANTENNE=(()=>{
const b=$('bant'),e=$('cb'),BR='Kssshh… kssh… kssshh',E1=['Dévisse le boutte cassé','Visse ton antenne de spare','Rebranche le fil du CB'],E2=['Débranche le contact de l\'antenne','Souffle l\'eau, essuie-le ben sec','Rebranche-le ben serré'];
const spare=()=>save.ant==null?1:save.ant;let der=null;
function debut(){P.cbM=0;P.antK=0;P.antA=0;P.antS=0;b.hidden=true;if(V!==CAMION)return;if(spare()<1&&(save.antV=(save.antV||0)+1)>=2){save.ant=1;save.antV=0;keep();P.antN=1}
 const p=window.ANT!=null?ANT:W.c.wet?.13:W.c.snow?.09:.06;if(Math.random()<p)P.antS=W.c.L*(.15+Math.random()*.55)}
function brise(k){P.cbM=k;P.antK=0;snd.clunk();window.CAR&&CAR.VX.stop();say(k===1?'Ton antenne de CB vient d\'tomber ! Tu pognes pus personne':'Ton CB griche, y a de l\'eau dans l\'contact de l\'antenne. Tu pognes pus personne',4.2)}
/* Vrai si le CB marche pas : on te le dit, l'appel part pas */
function mort(){if(!P||!P.cbM||P.ch||P.arr||P.dc)return false;
 // pogné pour vrai, pas d'antenne de spare : un gars qui passe appelle pour toi
 if(P.cbM===1&&spare()<1&&(P.clos||P.rd||P.pris||P.pou)){say('Un gars passe, y appelle avec son CB pour toi',2.6);return false}say(Math.abs(P.v)<.25?(P.cbM===1&&spare()<1?'Pus de CB, pis t\'as pus d\'antenne de spare. Vise ben, pis klaxonne dans les courbes':'Ton CB est mort. Arrange ton antenne avant'):'Ton CB est mort, personne t\'entend. Arrête à bonne place pis arrange ton antenne',3);return true}
const L=()=>P.cbM===1?E1:E2;
function clic(){if(!P||!P.cbM||Math.abs(P.v)>.25)return;P.v=0;P.hold=true;P.t+=8;snd.clunk();const m=P.cbM===1?['Le boutte est encore pris dans l\'support','Est ben vissée','']:['Ça coule… c\'était plein','Sec comme du pain',''];if(++P.antK<3){say(m[P.antK-1],1.8);return}
 const k=P.cbM;P.cbM=0;P.antK=0;if(k===1){save.ant=spare()-1;keep()}say(k===1?'Deux minutes, est posée ! Ton CB marche. Achètes-en une autre de spare au moulin':'Contact ben sec, ton CB marche',3.4);const o=P;setTimeout(()=>{if(P===o&&mode==='play'){cb(`On t'entend cinq sur cinq, ${window.RADIO?RADIO.moi():'mon chum'}`)}},2200)}
function tick(dt){if(!P||mode!=='play'){if(!b.hidden)b.hidden=true;return}
 if(P.antS&&!P.cbM&&P.s>P.antS&&P.v>4&&!P.pan&&!P.over){P.antS=0;brise(W.c.wet||W.c.snow?(Math.random()<.65?2:1):1)}
 if(P.antN&&P.run&&P.t>16&&cbT<=0){P.antN=0;say('T\'as racheté une antenne de spare, est en arrière du banc',2.6)}
 if(P.cbM&&!P.ch&&!P.arr&&!P.dc&&cbT>0&&!/^Toi|^CB : Kss/.test(e.textContent))e.textContent='CB : '+BR;
 const v=!!(P.cbM&&Math.abs(P.v)<.25&&!P.ch&&!P.arr&&!P.dc&&!P.over&&!(P.cbM===1&&spare()<1)&&!(P.clos&&P.clos.k));if(b.hidden===v)b.hidden=!v;if(v&&b.textContent!==L()[P.antK])b.textContent=L()[P.antK]}
b.onclick=clic;
// les boutons qui passent par le CB
for(const i of['bpou','brd','bclos','bblo','bniv','bsab'])$(i).addEventListener('click',x=>{if(mort()){x.stopImmediatePropagation();x.preventDefault()}},true);
$('bpan').addEventListener('click',x=>{if(P&&P.pan&&P.pan.k===3&&P.cbM){P.cbM=0;say('Ton CB est mort, mais y t\'prête le sien',2.4)}},true);
return{debut,brise,mort,tick,clic}})();
