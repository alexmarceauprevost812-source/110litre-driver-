/* ---------- Les airlifts ----------
   La grosse suspension à l'air avec les essieux. Un trailer de 110 000 livres en prend 2 : save.airl = [en avant, en arrière].
   0 tes lames, 1 le moins cher, 2 le gros. Le voyage penche moins dans les grosses courbes, ça cogne moins, les pneus chauffent moins, pis ça pousse mieux en montant.
   save.pr.airO : c'que t'as payé en carrière. Le gros : 20 000 $, prix d'un gars du métier. Le moins cher : 11 000 $, estimation pour le jeu */
window.AIRL=(()=>{
const PR=[0,11000,20000],NM=['Lames','Moins cher','Le gros'],FO=[0,.65,1],box=$('airl'),pr=()=>window.PROP&&PROP.on&&PROP.on()&&window.CAR&&CAR.on&&CAR.on();let sur='',avis='';
// le plus gros va toujours en avant, en premier
const conv=v=>Array.isArray(v)?v[1]>v[0]?[v[1],v[0]]:v:v?[2,v>1?2:0]:[0,0];
save.airl=conv(save.airl);for(const k of['cfg','libre'])if(save.car&&save.car[k]&&save.car[k].airl!==undefined)save.car[k].airl=conv(save.car[k].airl);
const T2=()=>save.airl=conv(save.airl),eu=()=>{const s=save.pr;if(!s.airO)s.airO=[s.airA>0?4:0,s.airA>1?4:0];return s.airO};
// les ballounes, une paire par airlift, en d'sous du trailer
const m=ph({shininess:30,specular:0x444444}),V2=[5.85,10.45].map(z=>{const g=new T.Mesh(merge([-1,1].flatMap(s=>[cy(.2,.2,.13,14,'#17171a',s*.62,.98,z),cy(.225,.225,.12,14,'#202024',s*.62,.86,z),cy(.2,.2,.13,14,'#17171a',s*.62,.74,z),bx(.34,.05,.34,'#b9bdc2',s*.62,1.07,z),bx(.34,.05,.34,'#b9bdc2',s*.62,.65,z)])),m);trailer.g.add(g);return g});
const montre=()=>V2.forEach((g,i)=>{g.visible=T2()[i]>0;const k=T2()[i]===1?.86:1;g.scale.set(k,1,1)});
function dessine(){const c=pr(),a=T2(),o=c?eu():null;box.innerHTML=[0,1].map(i=>`<p class="pt" style="margin:8px 0 4px">${i?'2e airlift, en arrière : le plus petit':'1er airlift, en avant : le plus gros'}</p><div class="deux" id="air${i}" role="group" aria-label="${i?'2e':'1er'} airlift">${[0,1,2].map(k=>`<button data-i="${i}" data-k="${k}" aria-pressed="${a[i]===k}">${NM[k]}${c&&k&&!(o[i]&1<<k)?`<br>${sur===i+'-'+k?'Sûr ? Pèse encore':espace(PR[k])+' $'}`:''}</button>`).join('')}</div>`).join('')+(avis?`<p class="pt" role="status">${avis}</p>`:'');montre()}
box.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,k=+b.dataset.k,a=T2().slice();avis='';
 if(pr()&&k&&!(eu()[i]&1<<k)){const s=save.pr;if(s.cash<PR[k]){avis=`Y te manque ${espace(Math.ceil(PR[k]-s.cash))} $.`;sur='';dessine();return}if(sur!==i+'-'+k){sur=i+'-'+k;dessine();return}s.cash-=PR[k];eu()[i]|=1<<k;if(s.log){s.log.unshift(`${i?'2e':'1er'} airlift avec les essieux : ${espace(PR[k])} $`);s.log.length=Math.min(s.log.length,12)}}
 sur='';a[i]=k;if(a[1]>a[0]){a.reverse();if(pr())eu().reverse();avis=a[1]?'Le plus gros va toujours en avant : j\'les ai changés de place.':'Le premier va toujours en avant.'}save.airl=a;keep();snd.air();dessine()};
$('bgar').addEventListener('click',()=>{sur=avis='';dessine()});dessine();
const x=()=>{if(window.GEL&&GEL.lift())return 0;const a=T2();return(FO[a[0]]+FO[a[1]])/2};
const pen=()=>1-.34*x(),bos=()=>1-.45*x(),pou=()=>x()&&P.pitch>.015&&P.logs>LOGS*.3?1+.07*x():1,vite=()=>Math.round(60+15*x()),chau=()=>.05-.018*x();
/* Le moins cher fait la job, mais des fois une balloune perce */
function bris(sem){const n=T2().filter(k=>k===1).length;if(!n||Math.random()>1-Math.pow(1-.09*n,sem))return[];save.pr.cash-=340;return[['Balloune d\'airlift percée',-340]]}
/* Le gros en avant du trailer lève la charge : moins de poids su'l camion, ses pneus pis ses lames durent plus longtemps */
const poids=k=>k==='lame'||k==='pt'||k==='pd'?1-.25*FO[T2()[0]]:1;
return{poids,dessine,pen,bos,pou,vite,chau,bris,oui:()=>x()>0,eu:()=>T2()[0]>0}})();
