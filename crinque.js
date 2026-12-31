/* ---------- Le moteur monté ----------
   Crinqué, y vire pas égal à bas régime : ça boite, ça tremble. Pis quand tu pèses su'l fuel, ça crache noir le temps qu'le turbo se réveille.
   save.tune : 0 d'origine, 1 crinqué, 2 au boutte. P.boit : combien y boite, 0 à 1 */
window.CRINQ=(()=>{
let av=0,ph=0,s=1;
function tick(dt){if(!P||V!==CAMION||mode!=='play'&&mode!=='film'){return}const tu=save.tune|0,vit=!P.mort&&P.stall<=0;
 const bas=clamp((.62-P.rpm)/.3,0,1);P.boit=vit&&tu?[0,.55,1][tu]*bas*(inp.gaz?.55:1):0;
 // l'aiguille du RPM pis la cabine suivent
 ph+=dt;P.wob=P.boit*(.011*Math.sin(ph*9.7)+.009*Math.sin(ph*5.3+1)+.006*Math.sin(ph*17.1));if(P.boit>.05&&Math.abs(P.v)<3)P.vib=Math.max(P.vib,.075*P.boit*(1+.6*Math.sin(ph*11)));
 // pèse su'l fuel : la grosse fumée noire
 const g=inp.gaz&&vit&&!isU()?1:0;if(g&&!av&&(P.bst<.55))P.crT=[.5,1.25,1.9][tu];av=g;if(!g)P.crT=Math.min(P.crT||0,.12);
 if(P.crT>0){P.crT-=dt;P.crN=(P.crN||0)+dt*[9,30,46][tu];let k=0;while(P.crN>1&&k++<3){P.crN-=1;s=-s;const z=-2.4,sn=Math.sin(P.H),cs=Math.cos(P.H),n=boucane(P.x-sn*z+cs*s*1.1,P.y+4.7,P.z+cs*z+sn*s*1.1,[.22,.5,.68][tu]);if(n){n.no=[1,1.5,1.95][tu];n.L=1.7+Math.random()*.9;n.v.set((Math.random()-.5)*1.5+Math.sin(P.H)*P.v*.35,3+Math.random()*1.6,(Math.random()-.5)*1.5-Math.cos(P.H)*P.v*.35)}}}}
return{tick}})();
