/* ---------- Le héros ---------- */
window.HEROS=(()=>{const h=$('heros'),L=['Alex','Marceau'];
function dessine(){const n=(save.nom||'').trim()||'Alex';h.innerHTML='<span>Ton héros</span>'+[...L,...(L.includes(n)?[]:[n])].map(x=>{const y=x.replace(/[<>&"]/g,'');return`<button class="alt" data-h="${y}" aria-pressed="${x===n}">${y}</button>`}).join('')}
h.onclick=e=>{const b=e.target.closest('button');if(!b)return;save.nom=b.dataset.h;keep();dessine()};
$('nomr').addEventListener('input',()=>setTimeout(dessine));dessine();return{dessine}})();
/* ---------- Le casque ----------
   Casque ouvert : clique sur le CB (ou Y), parle, pis les gars te répondent. C'est le navigateur qui écrit ce que tu dis.
   CASQUE.entend(texte) fait la job, même sans micro */
window.CASQUE=(()=>{
const SR=window.SpeechRecognition||window.webkitSpeechRecognition,b=$('bcas'),bc=$('bcb'),VX=()=>window.CAR&&CAR.VX;let r=null,on=0,eu=0;
const plat=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’]/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim(),hz=a=>a[Math.random()*a.length|0];
const toi=t=>{const e=$('cb');e.textContent='Toi : '+t;e.classList.add('on');cbT=Math.max(3.4,t.length*.08)};
const JAS=[
 [/merci/,['Y a pas de quoi','C\'est ben correct, on est là pour ça']],
 [/(ca va|comment tu vas|ca roule|ca file)/,['Ça roule numéro un ! Toi ?','Pas pire pantoute, le truck va ben']],
 [/(salut|allo|bonjour|bon matin|hey|heille)/,['Salut mon chum ! Bonne route','Hey, salut ! Ça charge-tu vite en haut ?']],
 [/(orignal|chevreuil|ours)/,['Merci de l\'dire, j\'vas lever le pied','10-4, j\'ouvre l\'œil']],
 [/(flat|pneu|crev)/,['Chaîne ton essieu, sinon tu vas en faire un 2e','Ah ben maudit. Lève ton essieu un peu']],
 [/(glace|glissant|neige|trou|bouette)/,['Merci, j\'vas ralentir là','Ouais, garde ton Jacob bas']],
 [/(cafe|faim|manger|lunch)/,['On s\'arrête au moulin, c\'est toi qui payes','J\'ai deux sandwichs de trop, haha']],
 [/(fatigue|dormir|tanne)/,['Prends une pause, parque-toi si tu cognes des clous','Lâche pas, c\'est quasiment fini']],
 [/(haha|drole|blague|joke)/,['Haha, t\'es un comique toi','Arrête, j\'vas prendre l\'clos !']],
 [/(bye|bonne nuit|bonne route|a plus)/,['Bonne route mon chum','À prochaine, fais attention à toi']]];
function repond(t,l){const n=window.RADIO?RADIO.numero(W.ents.find(e=>e.kind==='truck'&&!e.done)||{no:317}):317,o=P;setTimeout(()=>{if(P===o&&mode==='play')RADIO.dit(n,l)},1100+t.length*12)}
/* Ce que t'as dit fait la même job que le bon bouton */
function entend(t){t=(t||'').trim();if(!t||!P||mode!=='play')return'';if(window.ANTENNE&&ANTENNE.mort()){toi(t);return'mort'}const p=plat(t),fait=f=>{f();toi(t)};
 if(P.clos&&!P.clos.k){fait(()=>CLOS.dis());return'clos'}
 if(/(sable|glissant|glace vive)/.test(p)&&W.sab&&!W.sabP&&!P.sabD){fait(()=>CHEMIN.appelle());return'sable'}
 if(/(defonce|niveleuse|reparer le chemin|magane)/.test(p)&&W.def&&W.def.length&&!P.defD){fait(()=>CHEMIN.dis());return'niveleuse'}
 if(/(bloque|dans l chemin|dans le chemin|tassez|attendez)/.test(p)&&window.ATTENTE&&ATTENTE.averti()){toi(t);return'bloque'}
 if(P.pan&&P.pan.k===3){fait(()=>PANNE.infos());return'panne'}
 if(P.rd&&!P.rde){fait(()=>RECUL.appel());return'recul'}
 if(P.pris&&!P.pou&&!P.rde&&/(pouss|manqu|pris|pogne|charge|aide|viens|monte)/.test(p)){fait(()=>COTE.appel());return'pousse'}
 if(window.JASE&&JASE.entend(t))return'chargeur';
 const q=window.RADIO&&RADIO.q;if(q){const w=[...$('rep').children].map(x=>{const m=plat(x.textContent).split(' ').filter(y=>y.length>2);return m.filter(y=>p.includes(y)).length/Math.max(1,m.length)});const i=/^(non|pas|attend|moi)/.test(p)&&w[0]<=w[1]?1:w[1]>w[0]?1:0;$('rep').children[i].click();toi(t);return'reponse'+i}
 if(/(kilometre|\bkm\b|\bau \d|charge|vide|j m en v|j arrive|je descends|je monte|j monte|tasse)/.test(p)){fait(()=>annonce());return'annonce'}
 toi(t);snd.cb();const j=JAS.find(([x])=>x.test(p));repond(t,j?hz(j[1]):hz(['10-4','Reçu, mon chum','J\'t\'ai mal pogné, répète donc ?','Ouais, c\'est ben vrai ça']));return j?'jase':'10-4'}
function etat(){b.textContent=save.casque&&SR?'Casque : ouvert':'Casque';b.setAttribute('aria-pressed',!!(save.casque&&SR));bc.textContent=on?'Parle…':'CB';bc.classList.toggle('mic',!!on)}
function arrete(){on=0;etat()}
function ecoute(){if(on){try{r.stop()}catch(e){}return}VX()&&VX().stop();const o=P;eu=0;r=new SR();r.lang='fr-CA';r.interimResults=true;r.maxAlternatives=1;r.continuous=false;
 r.onresult=e=>{let t='',f=false;for(const x of e.results){t+=x[0].transcript;f=f||x.isFinal}if(P!==o)return;if(f){eu=1;entend(t)}else toi(t+'…')};
 r.onerror=e=>{if(P!==o)return;if(/not-allowed|service-not-allowed|audio-capture/.test(e.error)){save.casque=0;keep();say(e.error==='audio-capture'?'J\'trouve pas ton micro. Branche ton casque':'Ton micro est bloqué icitte. Donne-lui la permission dans ton navigateur',4.5)}else if(e.error==='network')say('Le micro a besoin d\'internet pour comprendre',3);else if(e.error==='no-speech')say('J\'ai rien entendu. Clique sur le CB pis parle',2.6)};
 r.onend=arrete;try{r.start();on=1;snd.cb();etat()}catch(e){arrete();say('Le micro part pas icitte',3)}}
function clic(){if(save.casque&&SR&&P&&mode==='play'){ecoute();return true}return false}
b.onclick=()=>{if(!SR){say('Ton navigateur comprend pas la voix. Prends Chrome ou Edge',4);return}save.casque=save.casque?0:1;keep();etat();if(save.casque){say('Casque ouvert : clique sur le CB pis parle',3.4);ecoute()}else if(on)r.abort()};
bc.onclick=()=>clic()||annonce();KEY.KeyY=v=>v&&(clic()||annonce());etat();
return{entend,etat,get on(){return on}}})();
