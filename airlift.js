/* ---------- Les airlifts ----------
   La grosse suspension à l'air avec les essieux. Un trailer de 110 000 livres en prend 2 : save.airl, 0, 1 ou 2.
   Le voyage penche moins dans les grosses courbes, ça cogne moins, les pneus chauffent moins, pis ça pousse mieux en montant.
   20 000 $ chaque en carrière (save.pr.airA : combien t'en as payé). Prix donné par quelqu'un du métier, à peu près */
window.AIRL=(()=>{
const PR=20000,b=$('airl'),pr=()=>window.PROP&&PROP.on&&PROP.on()&&window.CAR&&CAR.on&&CAR.on();let sur=0;
const n=()=>save.airl|0,eu=()=>save.pr.airA|0;
// ceux qui l'ont acheté quand y en avait rien qu'un : y ont les deux
if(!save.airV){save.airV=1;if(save.airl)save.airl=2;if(save.pr&&save.pr.airA)save.pr.airA=2;for(const k of['cfg','libre'])if(save.car&&save.car[k]&&save.car[k].airl)save.car[k].airl=2;keep()}
// les ballounes, une paire par airlift, en d'sous du trailer
const m=ph({shininess:30,specular:0x444444}),V2=[5.85,10.45].map(z=>{const g=new T.Mesh(merge([-1,1].flatMap(s=>[cy(.2,.2,.13,14,'#17171a',s*.62,.98,z),cy(.225,.225,.12,14,'#202024',s*.62,.86,z),cy(.2,.2,.13,14,'#17171a',s*.62,.74,z),bx(.34,.05,.34,'#b9bdc2',s*.62,1.07,z),bx(.34,.05,.34,'#b9bdc2',s*.62,.65,z)])),m);trailer.g.add(g);return g});
function montre(){V2.forEach((g,i)=>g.visible=n()>i)}
const TX=['Suspension : lames d\'origine','Suspension : 1 airlift sur 2','Suspension : 2 airlifts, le kit au complet'];
function dessine(){const c=pr();b.textContent=c&&eu()<2?(sur?`Sûr ? ${espace(PR)} $ sortent de ta caisse. Pèse encore`:`${eu()?'2e':'1er'} airlift avec les essieux : ${espace(PR)} $`):TX[n()];b.setAttribute('aria-pressed',n()>0);montre()}
b.onclick=()=>{if(pr()&&eu()<2){if(save.pr.cash<PR){b.textContent=`Y te manque ${espace(Math.ceil(PR-save.pr.cash))} $ pour ton ${eu()?'2e':'1er'} airlift`;sur=0;return}if(!sur){sur=1;dessine();return}
  save.pr.cash-=PR;save.pr.airA=eu()+1;save.airl=save.pr.airA;sur=0;if(save.pr.log){save.pr.log.unshift(`${save.pr.airA===2?'2e':'1er'} airlift avec les essieux : ${espace(PR)} $`);save.pr.log.length=Math.min(save.pr.log.length,12)}keep();snd.air();dessine();return}
 save.airl=pr()?(n()?0:2):(n()+1)%3;keep();snd.air();dessine()};
$('bgar').addEventListener('click',()=>{sur=0;dessine()});montre();
const pen=()=>[1,.82,.66][n()],bos=()=>[1,.77,.55][n()],pou=()=>n()&&P.pitch>.015&&P.logs>LOGS*.3?1+.035*n():1,vite=()=>[60,68,75][n()],chau=()=>[.05,.04,.032][n()];
return{dessine,pen,bos,pou,vite,chau,oui:()=>n()>0}})();
