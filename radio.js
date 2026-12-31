/* ---------- La jase à la radio : les chauffeurs se parlent, pis toi tu réponds ----------
   Ce qui parle du chemin (glace, trous, pont, camions) vient du vrai chemin en avant de toi. */
window.RADIO=(()=>{
const pige=l=>l[Math.random()*l.length|0],moi=()=>(save.nom||'').trim()||'Alex',VX=()=>window.CAR&&CAR.VX;
const NOS=[112,208,317,404,421,533,612,718,845,907],vu=[];
const camions=()=>W.ents.filter(e=>e.kind==='truck'&&!e.done),numero=e=>e.no||(e.no=NOS[(W.ents.indexOf(e)*7+(W.c.seed||W.ci|0)+(save.car&&save.car.n||0))%NOS.length]),ton=n=>.88+(n*37%10)*.055;
/* A et B : deux gars. Une ligne : [qui, texte], qui = 0 A, 1 B, 2 toi */
const JASE=[
 [[0,'Ça roule-tu à matin ?'],[1,'Ouais, pas pire. Le café est frette par exemple']],
 [[0,'T\'as-tu checké tes roues au bout ?'],[1,'Ouais, deux nuts de slaque sur le trailer'],[0,'Serre ça, sinon tu vas la voir passer']],
 [[0,'Le chargeur est-tu de bonne humeur ?'],[1,'Si tu bouges quand il te le dit, ouais, haha']],
 [[0,'J\'ai changé un hose à matin. Pété net'],[1,'T\'en avais-tu un de spare ?'],[0,'Toujours. Ça, pis des clamps']],
 [[0,'Mon pyro monte pas mal dans la grosse côte'],[1,'Baisse une vitesse, laisse-le respirer'],[0,'10-4']],
 [[0,'Es-tu sur la 6 têtes, toi ?'],[1,'Ouais, mais je joue avec. 4 têtes quand ça brasse']],
 [[0,'As-tu vu mes calottes neuves ?'],[1,'On voit rien que ça ! Tu vas m\'aveugler']],
 [[0,'Combien de tours cette semaine ?'],[1,'Si ça continue de même, j\'pogne le bon tour'],[0,'Rêve encore, haha']],
 [[0,'La virée était serrée en maudit'],[1,'T\'as-tu mis ta lift en pivot ?'],[0,'Pas le choix']],
 [[0,'Vendredi midi, chus à maison'],[1,'Pas avant d\'avoir graissé ton truck']],
 [[0,'La niveleuse a-tu passé ?'],[1,'Ça paraît. Dis-y merci si tu la rencontres']],
 [[0,'Ton block tourne-tu encore ?'],[1,'Y tourne, touche du bois'],[0,'T\'en as plein ton trailer !']]];
const SAISON=[[c=>c.chas,[[0,'As-tu vu l\'orignal, toi ?'],[1,'Rien que des pickups. Y en a un dans chaque détour']]],[c=>c.chas,[[0,'Les chasseurs ont encore pas d\'CB'],[1,'Ouais, faut klaxonner dans les détours']]],[c=>c.chas,[[0,'J\'en ai rencontré un nez à nez à matin'],[1,'T\'as-tu eu d\'la place ?'],[0,'Une chance qu\'y avait du lousse de côté']]],[c=>c.nuit,[[0,'Vois-tu quelque chose, toi ?'],[1,'Avec mes lumières neuves, j\'vois jusqu\'au moulin']]],[c=>c.nuit,[[0,'Garde les yeux ouverts, les orignaux sortent la nuit'],[1,'10-4, j\'ouvre l\'œil']]],[c=>c.snow,[[0,'C\'est glissant icitte'],[1,'Vas-y mollo sur le volant, pis garde ton Jacob bas']]],[c=>c.wet,[[0,'C\'est rendu de la soupe, ce chemin-là'],[1,'Garde ton Jacob, ton devant va moins flotter']]]];
/* Le vrai chemin en avant */
function vrai(){const c=W.c,l=[],s0=P.s+140,pr=P.s+900,num=pige(NOS);
 const p=W.ponts.find(([a])=>a>s0&&a<pr);if(p)l.push(['pont'+(p[0]|0),`Le pont est au ${kmTxt(p[0])}. 30, pis tes béquilles à terre`]);
 if(c.snow){const g=(W.mud||[]).find(([a])=>a>s0&&a<pr);if(g)l.push(['glace'+(g[0]|0),`Fais attention, y a de la glace au ${kmTxt(g[0])}`])}
 const h=W.holes.filter(h=>h.s>s0&&h.s<pr&&h.m.visible);if(h.length>1)l.push(['trou'+(h[0].s|0),`Y a des trous au ${kmTxt(h[0].s)}, ralentis un peu`]);
 const so=camions().find(e=>e.sourd&&!e.face&&!e.vu&&e.s>P.s+260);if(so&&c.car)l.push(['sourd'+numero(so),`Y en a un qui répond pas. J'l'ai vu au ${kmTxt(so.s)}, prends pas de chance`]);
 const ch=W.ents.find(e=>e.kind==='chas'&&!e.done&&!e.on&&e.s>s0+120&&e.s<pr);if(ch)l.push(['chas'+(ch.s|0),`Pickup de chasseurs au ${kmTxt(ch.s)}, y a pas d'CB. Tasse-toi`]);
 const o=(W.insp||[]).find(o=>!o.fait&&o.s>s0&&o.s<pr);if(o)l.push(['insp'+(o.s|0),`Oublie pas de resserrer tes roues au ${kmTxt(o.s)}`]);
 return l.filter(x=>!P.jd.includes(x[0]))}
/* On te parle : deux réponses au choix. ok : ce qui arrive après */
const prochain=()=>camions().filter(e=>e.rond&&!e.sourd&&!e.dem&&!e.tp&&!e.met&&e.s>P.s+150).sort((a,b)=>a.s-b.s)[0];
const QUEST=[
 {id:'ou',q:()=>`${moi()}, t'es rendu à quel kilomètre ?`,r:[[()=>`Au ${kmTxt(P.s)}`,()=>{P.appT=P.t;P.appN=(P.appN||0)+1;ami(1);return'10-4, j\'t\'attends'}],['Attends, je conduis',()=>'Correct, les deux mains sur le volant']]},
 {id:'virée',si:()=>W.c.car&&W.te,q:()=>`${moi()}, comment est la virée à matin ?`,r:[['Une belle virée',()=>W.te.i===0?(ami(1),'Merci, bonne nouvelle !'):'Le chargeur m\'a dit le contraire, haha'],['Trop courte, sors ta lift',()=>W.te.i===2?(ami(1),'Merci, j\'vas prendre mon temps'):'Ah ouais ? L\'autre a dit qu\'elle était correcte']]},
 {id:'bien',q:()=>`Ça va-tu ben, ${moi()} ?`,r:[['Numéro un ! Toi ?',()=>(ami(1),'Pas pire pantoute, ami')],['Un peu fatigué',()=>'Prends-toi un café au moulin. Si tu cognes des clous, parque-toi']]},
 {id:'passe',si:()=>W.c.car&&prochain(),q:()=>`${moi()}, qui c'est qui se tasse, toi ou moi ?`,r:[['Toi, chus chargé',()=>{const e=prochain();if(e)e.toi=0;return'10-4, j\'vas prendre la loupe. Donne-moi ton km'}],['Moi, j\'prends la loupe',()=>{const e=prochain();if(e)e.toi=1;ami(2);return'T\'es un bon gars, merci !'}]]},
 {id:'sourd',si:()=>W.c.car,q:()=>`${moi()}, y en reste-tu un qui écoute pas ?`,r:[['Ouais, fais attention',()=>reste()?(ami(1),'Merci, j\'vas ralentir dans les courbes'):'Ah ? Me semble qu\'ils ont toutes répondu'],['Non, c\'est beau',()=>reste()?'Es-tu sûr ? J\'en ai un qui répond pas':(ami(1),'Parfait, merci')]]},
 {id:'chrome',si:()=>save.at&&(save.at.bum||save.at.cal||save.at.d>1),q:()=>`${moi()}, c'est toi avec le beau truck ?`,r:[['Ouais, chus fier de t\'ça',()=>(ami(1),'T\'as raison, y est beau en maudit')],['Ça m\'a coûté cher !',()=>'Haha, on est toutes pareils']]},
 {id:'aide',q:()=>`${moi()}, as-tu un clamp de spare ? J'ai un hose qui coule`,r:[['Ouais, arrête au moulin',()=>(ami(2),'Tu me sauves la vie. J\'te paye le café')],['J\'en ai pus',()=>'Correct, j\'vas m\'arranger avec du fil']]}];
const reste=()=>camions().some(e=>e.sourd&&e.s>P.s),ami=n=>{P.ami=(P.ami||0)+n};
function dit(n,t,m){const e=$('cb');e.textContent=(m?'Toi':`Le ${n}`)+' : '+t;e.classList.add('on');cbT=Math.max(3.2,t.length*.085+1.2);snd.cb();if(!m&&VX())VX().dit(t,ton(n),1.1,0)}
const presse=()=>P.conc||P.mort||P.perdu||P.wob||P.vire||P.arr||P.ch||P.over||camions().some(e=>e.on&&!e.met&&(e.dem||e.face&&e.fr&&!e.fd||e.s-P.s<230&&e.s-P.s>-25));
let file=[],att=0,q=null;
function cache(){q=null;$('rep').hidden=true}
function demande(){const l=QUEST.filter(x=>!P.jd.includes(x.id)&&!vu.slice(-4).includes(x.id)&&(!x.si||x.si()));if(!l.length)return 0;const x=pige(l),e=pige(camions().filter(e=>!e.sourd&&e.s>P.s))||0;P.jd.push(x.id);vu.push(x.id);const n=e?numero(e):pige(NOS),tq=x.q();q={x,n,t:11,tq};dit(n,tq);const b=$('rep').children;x.r.forEach(([t],i)=>b[i].textContent=typeof t==='function'?t():t);$('rep').hidden=false;return 1}
function repond(i){if(!q||!P)return;const{x,n}=q,[t,f]=x.r[i],tx=$('rep').children[i].textContent;cache();P.jase=(P.jase||0)+1;dit(n,tx,1);const o=P;file=[[1.9,()=>P===o&&dit(n,f())]]}
[...$('rep').children].forEach((b,i)=>b.onclick=()=>repond(i));
addEventListener('keydown',e=>{if(q&&mode==='play'&&!e.repeat&&(e.code==='KeyN'||e.code==='KeyM'))repond(e.code==='KeyN'?0:1)});
let der=null;
function tick(dt){if(!P||mode!=='play'||V!==CAMION)return;if(der!==P){der=P;P.jd=[];file=[];cache();P.jT=9}
 parque();if(presse()){if(q&&P.vire)cache();P.jT=Math.max(P.jT,5);if(file.length&&camions().some(e=>e.face&&e.fr&&!e.fd))file=[];return}
 if(q&&(q.t-=dt)<=0)cache();else if(q&&cbT<.4){$('cb').textContent=`Le ${q.n} : ${q.tq}`;$('cb').classList.add('on');cbT=.6}
 if(file.length){file[0][0]-=dt;if(file[0][0]<=0)file.shift()[1]();return}
 if(q||!P.run||(P.jT-=dt)>0||cbT>.2)return;P.jT=15+Math.random()*13;
 const o=P,h=Math.random(),v=vrai();if(v.length&&h<.42){const[x,t]=pige(v);P.jd.push(x);dit(pige(NOS),t);return}
 if(h>.86&&window.FLOTTE){const m=FLOTTE.gars();if(m){const e=$('cb');e.textContent=m[0]+' : '+m[1];e.classList.add('on');cbT=5;snd.cb();if(VX())VX().dit(m[1],1.02,1.1,0);return}}
 if(h<.72&&demande())return;
 const L=[...JASE,...SAISON.filter(([f])=>f(W.c)).flatMap(([,l])=>[l,l])].filter(l=>!(W.c.wet&&/niveleuse/.test(l[0][1]))).filter(l=>!vu.slice(-14).includes(l[0][1])),l=pige(L.length?L:JASE);vu.push(l[0][1]);if(vu.length>40)vu.splice(0,20);
 const a=pige(NOS),b=pige(NOS.filter(n=>n!==a));let d=0;file=l.map(([w,t],i)=>{const r=[i?d:0,()=>P===o&&dit(w?b:a,t)];d=Math.max(2.8,t.length*.08+1.3);return r})}
/* Celui qui s'en va se parquer te dit d'attendre, pis quand c'est beau */
function parque(){if(!W.c.car)return;for(const e of W.ents){if(!e.rond||e.done||e.met||!e.tp)continue;const r=e.s-e.tp,g=e.s-P.s;if(g<0)continue;
  if(!e.at1&&r>45&&g<430&&r<230){e.at1=1;dit(numero(e),pige([`Attends ${moi()}, chus pas rendu dans mon parking !`,`Slaque un peu, ${moi()}, j'arrive à ma loupe`]))}
  else if(!e.at2&&r<4){e.at2=1;dit(numero(e),pige([`C'est beau, chus parqué. Envoye, ${moi()}`,'Parqué ! Viens pas me faire un face à face, pis c\'est correct, haha']))}}}
const fin=()=>P.jase||P.ami?`<p>${(P.ami||0)>=4?'Les gars aiment ça jaser avec toi. Tu réponds, pis tu les aides.':'T\'as jasé un peu à la radio.'}</p>`:'';
return{tick,fin,numero,moi,dit,ton,get q(){return q},get file(){return file},QUEST,JASE}})();
