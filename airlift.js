/* ---------- L'airlift ----------
   La grosse suspension à l'air : save.airl. Le voyage penche moins dans les grosses courbes, les bosses cognent moins, pis tes roues collent mieux en montant.
   20 000 $ en carrière, une fois. Prix donné par quelqu'un du métier, à peu près */
window.AIRL=(()=>{
const PR=20000,b=$('airl'),pr=()=>window.PROP&&PROP.on&&PROP.on()&&window.CAR&&CAR.on&&CAR.on();let sur=0;
const oui=()=>!!save.airl;
function dessine(){const c=pr(),t=c&&!save.pr.airA?(sur?`Sûr ? ${espace(PR)} $ sortent de ta caisse. Pèse encore`:`Airlift avec les essieux : ${espace(PR)} $`):save.airl?'Suspension : airlift avec les essieux':'Suspension : lames d\'origine';b.textContent=t;b.setAttribute('aria-pressed',oui())}
b.onclick=()=>{if(pr()&&!save.pr.airA){if(save.pr.cash<PR){b.textContent=`Y te manque ${espace(Math.ceil(PR-save.pr.cash))} $ pour l'airlift`;sur=0;return}if(!sur){sur=1;dessine();return}save.pr.cash-=PR;save.pr.airA=1;save.airl=1;sur=0;if(save.pr.log){save.pr.log.unshift(`Airlift avec les essieux : ${espace(PR)} $`);save.pr.log.length=Math.min(save.pr.log.length,12)}keep();snd.air();dessine();return}
 save.airl=save.airl?0:1;keep();snd.air();dessine()};
$('bgar').addEventListener('click',()=>{sur=0;dessine()});
const pen=()=>oui()?.66:1,bos=()=>oui()?.55:1,pou=()=>oui()&&P.pitch>.015&&P.logs>LOGS*.3?1.07:1;
return{dessine,pen,bos,pou,oui}})();
