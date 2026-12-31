/* ---------- Jaser avec le gars de la chargeuse ----------
   Pendant qu'il te charge ou qu'il te vide : une joke, sa fin de semaine, pis il te demande la tienne. N et M pour répondre, ou parle dans ton casque */
window.JASE=(()=>{
const box=$('jas'),B=[...box.children],plat=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’]/g,' '),nom=()=>window.RADIO?RADIO.moi():'Alex';
const vus={};function pige(k,l){const v=vus[k]=vus[k]||[];let r=l.map((_,i)=>i).filter(i=>!v.includes(i));if(!r.length){v.length=0;r=l.map((_,i)=>i)}const i=r[Math.random()*r.length|0];v.push(i);return l[i]}
/* Une joke : la question, pis le punch */
const JOKES=[
 ['Sais-tu la différence entre mon café pis ton huile à moteur ?','Ton huile, toi, tu la changes !'],
 ['Comment tu reconnais un gars de pickup dans l\'bois ?','Inquiète-toi pas, y va te l\'dire lui-même'],
 ['Pourquoi les orignaux ont pas de CB ?','Y répondraient pas pareil, comme la moitié des chauffeurs'],
 ['Mon docteur veut que j\'lève plus de poids','J\'y ai dit : 110 000 livres par voyage, c\'est-tu assez ?'],
 ['Ma blonde m\'a dit : c\'est moi ou ta chargeuse','A m\'manque des fois, haha'],
 ['Sais-tu c\'est quoi le comble d\'un billot ?','Se lever du bon pied pis finir en deux-par-quatre'],
 ['J\'ai demandé une augmentation au boss','Y m\'a monté mon banc de deux pouces'],
 ['Pourquoi le nouveau recule toujours croche ?','Y dit qu\'y va drette, c\'est l\'chemin qui est pas vis-à-vis'],
 ['Connais-tu celle du truck à 18 vitesses ?','Laisse faire, tu l\'as manquée en montant, haha'],
 ['Mon lunch pis ma chargeuse ont la même affaire','Les deux coulent dans l\'fond de la boîte']];
/* Sa fin de semaine. si : la saison */
const WE=[
 {si:()=>W.c.snow,l:['Chus allé à pêche su\'a glace samedi','J\'ai pogné un rhume, pis c\'est toute']},
 {si:()=>W.c.snow,l:['J\'ai sorti l\'skidoo samedi. Beau trail','Y a roulé vingt minutes, pis moi j\'ai marché deux heures']},
 {si:()=>!W.c.snow,l:['Chus allé à pêche au lac','Une truite, trois coups de soleil, pis mille mouches noires']},
 {si:()=>!W.c.snow,l:['J\'ai fait du quatre-roues avec le beau-frère','On a passé plus de temps à l\'sortir d\'la bouette qu\'à rouler']},
 {l:['On a fait un gros feu samedi. Le beau-frère a voulu fendre le bois','C\'est le bois qui a gagné']},
 {l:['J\'ai joué au hockey avec les vieux','J\'ai compté un but. Dans mon net, mais ça compte pareil']},
 {l:['La belle-mère est venue souper','J\'ai mangé trois morceaux de tourtière, j\'passe pus dans porte de la chargeuse']},
 {l:['Ma fin de semaine ? J\'ai réparé mon pickup','Y me reste quatre bolts dans les mains, mais y part']},
 {l:['J\'ai rien faite, chus resté su\'l divan','Meilleure fin de semaine de l\'année']}];
/* Y te demande ça : tu réponds, y répond */
const QUEST=[
 ['Pis toi, ta fin de semaine ?',['Tranquille à maison','Chanceux. Le lundi arrive vite pareil, hein ?'],['J\'ai travaillé su\'mon truck','Un gars de truck, ça décroche jamais, haha']],
 ['As-tu une bonne joke, toi ?',['Ouais, mes horaires !','Haha ! Arrête, tu vas me faire échapper mon billot'],['Pas à matin','Correct, j\'en ai pour deux']],
 ['Comment est le chemin en bas ?',['Beau, ben gratté','Dis-y à gars de la niveleuse, ça va y faire plaisir'],['Plein de trous','Vas-y mollo, casse pas mes belles arrimes']],
 ['As-tu mangé, toi ?',['Un sandwich en roulant','Faut manger plus que ça, on a une grosse journée'],['Pas encore','J\'ai un muffin de trop, y date de mardi par exemple']],
 ['Y roule-tu ben, ton truck ?',['Numéro un','Ça paraît. Y sonne ben en maudit'],['Y force dans les côtes','Baisse une vitesse avant qu\'y meure, pis lâche pas']]];
let file=[],q=null,der=null,wt=0,tour=0;
const la=()=>P&&mode==='play'&&V===CAMION&&(P.ch&&!P.ch.fini||P.dc);
const lon=t=>Math.max(2.1,t.length*.068+.9);
function parle(t,m){const e=$('cb');e.textContent=(m?'Toi':'Chargeur')+' : '+t;e.classList.add('on');cbT=lon(t)+.6;snd.cb();if(!m&&window.CAR)CAR.VX.dit(t,.78,1.08)}
/* Les lignes sortent une après l'autre */
function dis(l,d=.2){let x=d;for(const[t,m]of l){file.push([x,t,m]);x=lon(t)}file.push([x,null]);cache()}
function cache(){box.hidden=true}
function montre(a,b){B[0].textContent=a;B[1].textContent=b;box.hidden=false}
const joke=(m)=>{const[j,p]=pige('j',JOKES);dis([...(m?[[m,1]]:[]),[j],[p]])},we=(m)=>{const x=pige('w',WE.filter(x=>!x.si||x.si())).l;dis([...(m?[[m,1]]:[]),[x[0]],[x[1]]])};
function demande(){q=pige('q',QUEST);parle(q[0]);montre(q[1][0],q[2][0]);wt=9}
function repond(i){if(!la()||file.length)return;if(q){const r=q[i+1];q=null;dis([[r[0],1],[r[1]]]);return}i?we('Pis ta fin de semaine ?'):joke('Conte-moi une joke')}
B.forEach((b,i)=>b.onclick=()=>repond(i));
addEventListener('keydown',e=>{if(!box.hidden&&mode==='play'&&!e.repeat&&(e.code==='KeyN'||e.code==='KeyM'))repond(e.code==='KeyN'?0:1)});
function tick(dt){if(P!==der){der=P;file=[];q=null;wt=1.6;tour=0;cache()}
 if(file.length&&P&&mode==='play'&&!P.over&&!P.clos){file[0][0]-=dt;if(file[0][0]<=0){const[,t,m]=file.shift();if(t)parle(t,m);else wt=2.2}return}
 if(!la()){if(!box.hidden)cache();q=null;return}
 if((wt-=dt)>0){if(!q&&box.hidden&&wt<1.4)montre('Conte-moi une joke','Pis ta fin de semaine ?');return}
 if(q){q=null;parle('T\'es ben tranquille à matin, haha');wt=3.4;cache();return}
 // t'as fait ton ouvrage au lieu de rester assis : y l'a remarqué
 if((P.net||0)>=2&&!P.netD){P.netD=1;dis([[pige('n',['Y en a qui restent assis à rien faire, pis y gagnent l\'même salaire','J\'en vois qui débarquent jamais d\'leur truck, même paye que toi'])],[`Toi ${nom()}, tu fais ton ouvrage. Ça paraît, ton truck est propre`],['J\'aime ça quand c\'est propre',1]]);return}
 // tu dis rien : c'est lui qui part la jase
 const k=tour++%3;k===0?dis([[`Heille ${nom()}, en attendant`],...pige('j',JOKES).map(t=>[t])]):k===1?demande():we()}
/* Ce que tu dis dans ton casque pendant qu'il charge */
function entend(t){if(!la())return false;const p=plat(t);file=[];cache();
 if(/(joke|blague|drole|rire|farce)/.test(p)){q=null;joke(t);return true}
 if(q){const m=[1,2].map(i=>plat(q[i][0]).split(/\W+/).filter(w=>w.length>3&&p.includes(w)).length),r=q[m[1]>m[0]?2:1];q=null;dis([[t,1],[r[1]]]);return true}
 if(/(fin de semaine|samedi|dimanche|weekend|week end|conge)/.test(p)){we(t);return true}
 dis([[t,1],[pige('r',['Haha, t\'as ben raison','Ouais, c\'est d\'même que ça marche','Mets-en ! Bouge pas, j\'te finis ça','Ah ben, contes-en une autre'])]]);return true}
return{tick,entend,occupe:()=>file.length>0,repond,get q(){return q}}})();
