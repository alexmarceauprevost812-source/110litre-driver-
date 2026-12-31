/* ---------- Le plein, le diesel qui fige pis l'block heater ----------
   save.fl : les litres dans tes tanks, 1 200 au max. Le fuel est déjà compté dans la paye du voyage : l'plein coûte pas deux fois.
   save.blk : 1, le truck est branché. save.flA : l'antigel est bon jusqu'à ce voyage-là.
   Prix vus su'l web en décembre 2026, avant taxes : antigel à diesel 31,99 $ et antigel d'urgence 19,99 $ (Canadian Tire), rallonge à grand froid 15 m 56,99 $ (Canac), block heater 1500 W 137,54 $ (Maxim) */
window.PLEIN=(()=>{
/* Le moulin vend son fuel moins cher que l'dépanneur. Le rabais, 10 %, c'est une estimation */
const MOU=()=>PRIX.moulin||.9,pump=()=>save.pr&&save.pr.r&&save.pr.r.diesel||PRIX.diesel,pmo=()=>pump()*MOU(),d2=v=>v.toFixed(2).replace('.',',');
const TK=1200,PX={anti:31.99,urg:19.99,corde:56.99,blk:137.54},b=$('bfue'),hz=a=>a[Math.random()*a.length|0],hv=()=>save.hv||0;
const paye=p=>window.PROP&&PROP.on()?PROP.brk(p):0,car=()=>!!(save.car&&save.car.on);
const fl=()=>{if(save.fl==null){save.fl=900;keep()}return save.fl},pct=()=>Math.round(fl()/TK*100),tour=()=>save.pr&&save.pr.r&&save.pr.r.litres||400;
/* Combien ce chemin-là boit */
const bois0=c=>c.nord?1130:c.film||c.a50?tour()*.4:c.car?tour()*.2:car()?tour()*.4:Math.round(Math.min(tour(),tour()*c.L/3000)),temp=()=>car()?CALEN.temp():W.temp;
/* Quand tu regardes l'animation, l'truck boit pareil */
function compte(){const c=save.car;if(!c||!c.on)return;if(save.flN==null||save.flN>c.n){save.flN=c.n;save.flU=0}if(c.n>save.flN){save.fl=Math.max(40,fl()-Math.max(0,tour()*(c.n-save.flN)-(save.flU||0)));save.flN=c.n;save.flU=0;save.blk=0;keep()}}
const manque=()=>{compte();return fl()<(car()?tour():bois0(W.c))+50};
/* ---------- Su'l chemin ---------- */
const VI=[['Appelle un chum au CB','« Panne de fuel ? » Y rit tellement qu\'y est pus capable de parler'],['Vide les deux chaudières de diesel','Tu t\'en mets partout, comme de raison'],['Prime ton filtre à fuel','Pompe, pompe, pompe'],['Crinque-lé','Y tousse… y tousse… pis y part !']],
 FI=[['Vide l\'antigel d\'urgence dans tes tanks','Laisse-lé descendre un peu'],['Dévisse ton filtre à fuel','C\'est plein d\'cire, on dirait d\'la graisse'],['Visse le filtre neuf, plein d\'diesel clair','Frotte un peu d\'huile su\'l joint'],['Prime ton filtre','Ça durcit, c\'est bon signe'],['Crinque-lé','Y part ! Laisse-lé réchauffer deux minutes']];
function debut(){P.plK=0;P.figS=0;P.figT=0;P.flM=0;P.re=0;b.hidden=true;if(V!==CAMION)return;fl();const t=W.temp;if(t>-23||(save.flA||0)>hv()||P.fil||P.alt||P.gelS||W.c.car)return;if(Math.random()<(window.FIGE!=null?FIGE:.1+(-23-t)*.022))P.figS=W.c.L*(.15+Math.random()*.4)}
function arrete(k){P.plK=k;if(k===1)P.flM=2;P.mort=1;P.etp=(k===1?VI:FI).map(x=>x[0]);P.fait=0;P.gear=0;P.vm=0;knob();$('bfil').hidden=true}
function suite(){const L=P.plK===1?VI:FI,m=L[P.fait][1];P.t+=P.fait?12:P.plK===1?W.c.nord?160:50:10;P.fait===2||P.fait===3?snd.air():snd.clunk();if(++P.fait<L.length){say(m,2.6);$('bfil').textContent=P.etp[P.fait];return}
 const k=P.plK;P.plK=0;P.etp=null;P.figT=0;P.figS=0;crinq();if(k===1){save.fl=Math.max(fl(),170);P.flM=2}else{save.flA=hv()+2;const c=paye(PX.urg);m2(c)}keep();repart();say(k===1?'Y repart ! T\'as 170 litres, va pas t\'promener':m,3.4)}
const m2=c=>{if(c)setTimeout(()=>msgT<=.4&&say(`Antigel d'urgence : ${espace(c)} $`,2),3600)};
const crinq=()=>{for(let i=0;i<5;i++)setTimeout(()=>{snd.thud(.28);snd.clunk()},i*150)};
function tick(dt){const ok=P&&W&&V===CAMION&&mode==='play';if(!ok){if(!b.hidden)b.hidden=true;return}const c=W.c,v=Math.abs(P.v),pr=window.NORD&&NORD.pres()&&v<.25&&!P.ch&&!P.over;
 // y boit
 if(P.run&&!P.mort&&!P.ch&&!P.pan&&!P.clos){const u=bois0(c)/c.L*v*dt*(inp.gaz?1.18:.55)*(1+.06*(save.tune|0))+.0006*dt*60/10;save.fl=Math.max(0,fl()-u);if(car())save.flU=(save.flU||0)+u}
 if((P.plG=(P.plG||0)+dt)>5){P.plG=0;keep()}
 if(P.flM<1&&fl()<190&&msgT<=0){P.flM=1;say(`T'es su'a réserve : ${Math.round(fl())} litres`,3)}else if(P.flM<2&&fl()<60&&msgT<=0){P.flM=2;say('Ta tank est quasiment vide ! Slaque ton gaz, ménage-la',3)}
 if(fl()<=0&&!P.mort&&!P.over&&!P.vire&&!P.arr){arrete(1);snd.thud(.6);say('Pus une goutte de fuel ! Le moteur est mort. Freine, tiens ton volant',4)}
 // le diesel vient comme d'la cire
 if(P.figS&&!P.figT&&P.s>P.figS&&P.v>4&&!P.mort&&!P.altK&&!P.gel){P.figT=.01;say(`Y fait −${-W.temp}, ton diesel fige ! Ton moteur manque de fuel`,4)}
 if(P.figT&&!P.mort){P.figT+=dt;P.vib=Math.max(P.vib,.08+.05*Math.sin(P.t*17));if(P.figT>12&&!P.figA){P.figA=1;say('Y tousse. Arrête à bonne place pis dégèle ton fuel',3)}if(P.figT>55){arrete(2);snd.thud(.6);say('Ton diesel est figé ben dur, le moteur est mort ! Freine, tiens ton volant',4)}}
 const a=P.figT&&!P.mort&&v<.25&&!P.over&&!P.ch,t=a?'Dégèle ton diesel':pr?P.re?`Arrête la pompe : ${pct()} %`:fl()>TK-20?'':'Fais l\'plein au relais':'';if(b.hidden!==!t)b.hidden=!t;if(t&&b.textContent!==t)b.textContent=t;
 if(P.re){if(!pr){P.re=0;return}P.v=0;P.hold=true;save.fl=Math.min(TK,fl()+dt*190);if((P.reT=(P.reT||0)+dt)>.5){P.reT=0;snd.bip&&snd.bip(.25)}if(fl()>=TK){snd.clunk();fr()}}}
/* Au relais, tu payes le prix d'la pompe : la différence avec l'moulin sort de ta poche */
function fr(){const l=Math.round(fl()-(P.re0||0));P.re=0;P.flM=0;if(l>0){paye(l*(pump()-pmo())/PRIX.taxes);say(`${fl()>=TK?'Clac ! C\'est plein. ':''}${espace(l)} litres à ${d2(pump())} $ : ${espace(Math.round(l*pump()))} $. Au moulin, t'aurais sauvé ${espace(Math.round(l*(pump()-pmo())))} $`,4.5)}keep()}
b.onclick=()=>{if(!P||Math.abs(P.v)>.25)return;if(P.figT&&!P.mort){arrete(2);say('Tu fermes le moteur. Du diesel figé, c\'est d\'la cire',2.4);return}if(window.NORD&&NORD.pres()){snd.clunk();if(P.re)fr();else{P.re=1;P.re0=fl();P.t+=30}}};
const force=()=>P&&P.figT?Math.max(.3,1-P.figT/50):1,arr=()=>P.plK===1?'Panne sèche. Appelle un chum':'Du diesel figé, ça s\'dégèle. Commence par l\'antigel';
/* ---------- Avant d'partir : la feuille du départ ---------- */
const S=$('dep'),B=$('depb');let go=null,E=null,ra=0;
function ouvre(k,f){go=f||null;E={k,n:0,ch:0,bat:0,on:0,l0:fl(),m:''};S.hidden=false;dess(1)}
function ferme(){cancelAnimationFrame(ra);S.hidden=true;E=null}
const fini=()=>{const g=go;ferme();go=null;if(g)g();else if(car())CAR.dessine();else garage()};
function dess(foc){if(!E)return;const t=temp(),tt=t<0?'−'+-t:t;let h='';
 if(E.k==='plein'){const l=Math.round(fl()),d=Math.round(fl()-E.l0),fr=t<=-12||window.CALEN&&CALEN.hiver();h=`<h2>Fais l'plein au moulin</h2><div class="pmp" role="img" aria-label="${l} litres dans tes tanks"><i style="transform:scaleX(${fl()/TK})"></i></div><p><b>${espace(l)}</b> litres dans tes deux tanks, su' 1 200.${d>0?` T'en as mis ${espace(d)}. Au prix du moulin, ${d2(pmo())} $ du litre, ça fait ${espace(Math.round(d*pmo()))} $. Au dépanneur, à ${d2(pump())} $, t'aurais payé ${espace(Math.round(d*(pump()-pmo())))} $ de plus. C'est compté dans tes voyages.`:manque()?' T\'en as pas assez pour c\'voyage-là.':''}</p>${E.m?`<p class="ga" role="status">${E.m}</p>`:''}
 <button class="${fl()>TK-5?'alt':'go'}" data-pl="pompe"${fl()>TK-5?' disabled':''}>${E.on?'Lâche la poignée':fl()>TK-5?'C\'est plein':'Pèse su\'a poignée'}</button>${fr?`<button class="alt" data-pl="anti"${(save.flA||0)>hv()?' disabled':''}>${(save.flA||0)>hv()?'T\'as d\'l\'antigel dans ton fuel':`Mets d'l'antigel à diesel, ${Math.round(PX.anti)} $`}</button>`:''}<button class="${fl()>TK-5?'go':'alt'}" data-pl="ok">${go?'Embarque':'C\'est beau'}</button>`}
 else if(E.k==='corde')h=`<h2>Ton truck est branché</h2><p>Y fait ${tt}. Ton moteur est chaud, y va partir drette là. Oublie pas ta corde.</p><button class="go" data-pl="debr">Débranche pis roule ta corde</button><button class="alt" data-pl="arrache">Pars tout d'suite, chus pressé</button>`;
 else h=`<h2>Y fait ${tt} à matin</h2><p>${E.m||'Ton truck a passé la nuit dehors, pas branché. L\'huile est comme d\'la mélasse.'}</p>${E.bat>=1?`<button class="go" data-pl="booste">Booste-lé avec l'truck à un chum</button>`:`<button class="go" data-pl="crinque">Crinque-lé</button>`}${E.ch?'':`<button class="alt" data-pl="chauffe">Branche le block heater, attends deux heures</button>`}`;
 B.innerHTML=h;if(foc){const n=B.querySelector('button:not([disabled])');n&&n.focus({preventScroll:true})}}
function pompe(){let l=performance.now(),s=0;const f=t=>{if(!E||!E.on)return;const d=Math.min(.1,Math.max(0,(t-l)/1000));l=t;save.fl=Math.min(TK,fl()+d*230);if((s+=d)>.45){s=0;snd.bip&&snd.bip(.2)}if(save.fl>=TK){E.on=0;snd.clunk();E.m='Clac ! La pompe a lâché tu-seule, c\'est plein.';keep();dess(1);return}const i=B.querySelector('.pmp i'),q=B.querySelector('p b');if(i)i.style.transform=`scaleX(${fl()/TK})`;if(q)q.textContent=espace(Math.round(fl()));ra=requestAnimationFrame(f)};ra=requestAnimationFrame(f)}
const part1=()=>{snd.grind();setTimeout(()=>snd.thud(.9),120)};
B.addEventListener('click',e=>{const q=e.target.closest('[data-pl]');if(!q||!E)return;const a=q.dataset.pl;snd.init();
 if(a==='pompe'){E.on=E.on?0:1;snd.clunk();if(E.on){E.m='';dess(1);pompe()}else{keep();dess(1)}}
 else if(a==='anti'){save.flA=hv()+4;const c=paye(PX.anti);keep();snd.air();E.m=`Antigel dans tes tanks, bon pour quatre voyages.${c?` ${espace(c)} $.`:''}`;dess(1)}
 else if(a==='ok'){E.on=0;keep();if(go&&manque()&&!E.av){E.av=1;E.m='T\'es sûr ? T\'en as pas assez pour t\'rendre.';dess(1);return}const g=go;if(g){ferme();if(!frette(g))g()}else fini()}
 else if(a==='debr'){save.blk=0;keep();snd.clunk();fini()}
 else if(a==='arrache'){save.blk=0;const c=paye(PX.corde);keep();snd.thud(.8);snd.grind();const g=go;ferme();go=null;if(g)g();setTimeout(()=>{if(mode==='play')say(`T'es parti avec la corde après l'truck ! ${c?`Une neuve, ${espace(c)} $`:'Est arrachée'}`,3.6);else VIEt(`T'es parti avec la corde après l'truck ! Est arrachée.${c?` Une neuve, ${espace(c)} $.`:''}`)},900)}
 else if(a==='crinque'){E.n++;crinq();q.disabled=true;const t=temp(),p=E.ch?1:Math.max(.05,.3+(t+15)*.018),ok=(window.CRK!=null?CRK:Math.random())<p||E.ch;const o=E;setTimeout(()=>{if(E!==o)return;if(ok){part1();save.fat=Math.min(1,(save.fat||0)+(E.ch?.08:.02));fume();E.m='';setTimeout(()=>E===o&&fini(),700);return}E.m=E.n>=4?(E.bat=1,'Clic… clic… clic. Tes batteries sont à terre.'):hz(['Rrr… rrr… rrr… Y veut rien savoir.','Rrr… rrr… Y a toussé, mais y est pas parti.','Rrrr… rrrr… Y vire lentement en titi.']);dess(1)},900)}
 else if(a==='chauffe'){E.ch=1;E.bat=0;snd.clunk();E.m='Deux heures pis deux cafés plus tard, l\'eau est chaude dans l\'block. T\'as pardu l\'début d\'ta journée.';dess(1)}
 else if(a==='booste'){E.bat=0;E.n=1;E.ch=1;snd.grind();E.m='Les câbles sont après, l\'autre truck vire à 1 200 tours. Essaye.';dess(1)}});
/* La boucane blanche du moteur frette */
function fume(){if(!P||V!==CAMION)return;for(let i=0;i<12;i++)setTimeout(()=>{if(!P)return;for(const s of[-1,1]){const n=boucane(P.x+Math.sin(P.H)*2.4+Math.cos(P.H)*s*1.1,P.y+4.75,P.z-Math.cos(P.H)*2.4+Math.sin(P.H)*s*1.1,.5);if(n){n.no=1;n.m.material.color.set('#eef2f5')}}},i*110)}
const VIEt=t=>{const m=$('msg');say(t,3)};
/* Rend vrai si y a d'quoi à régler avant d'partir */
function frette(f){if(window.FRT===0)return false;const t=temp();if(t>-12)return false;if(save.blk){ouvre('corde',f);return true}const p=window.FRT!=null?FRT:t>-15?0:Math.min(.9,.25+(-15-t)*.04)*(car()?1:.5);if(Math.random()>=p)return false;ouvre('crinque',f);return true}
function part(f,chaud){if(!car()&&(!W||W.c.v!==CAMION))return false;if(window.FRT!==0&&manque()){ouvre('plein',f);return true}return chaud?false:frette(f)}
/* ---------- La carte : garage pis carrière ---------- */
function branche(){save.blk=save.blk?0:1;keep();snd.clunk();corde()}
const boutons=()=>{const h=temp()<=-12||window.CALEN&&car()&&CALEN.hiver();return`<button class="${manque()?'go':'alt'}" data-pc="plein">Fais l'plein, y t'reste ${pct()} %</button>${h?`<button class="alt" data-pc="blk" aria-pressed="${!!save.blk}">${save.blk?'Block heater branché pour la nuit':'Branche ton block heater pour la nuit'}</button>`:''}`};
const carte=()=>`<div class="plb">${boutons()}</div>`;
function garage(){const g=$('plng');if(g)g.innerHTML=car()?'':boutons()}
document.addEventListener('click',e=>{const q=e.target.closest('[data-pc]');if(!q){if(e.target.closest('#bgar'))setTimeout(garage,0);return}snd.init();if(q.dataset.pc==='plein')ouvre('plein');else{branche();if(q.closest('#carriere')){CAR.dessine();const n=document.querySelector('#carriere [data-pc=blk]');n&&n.focus({preventScroll:true})}else garage()}});
/* La corde orange, du poteau au moteur. On la voit quand y est parqué */
let C=null;function corde(){if(!save.blk&&!C)return;if(!C){C=new T.Group();const cu=new T.CatmullRomCurve3([[1.05,1.3,-5.4],[1.7,.35,-5.7],[2.6,.06,-5.2],[3.6,.07,-6],[4.4,.1,-5.4],[4.75,.9,-5.6],[4.75,1.5,-5.6]].map(a=>new T.Vector3(...a)));C.add(new T.Mesh(new T.TubeGeometry(cu,48,.035,6),new T.MeshLambertMaterial({color:0xff6a12})),new T.Mesh(merge([bx(.16,1.9,.16,'#6b5340',4.85,.95,-5.6),bx(.2,.3,.24,'#9aa0a6',4.74,1.55,-5.6)]),lam()))}C.visible=!!save.blk&&mode==='menu'&&V===CAMION;if(C.parent!==truck.g)truck.g.add(C)}
function maj(){if(save.blk||C)corde()}
return{part,debut,tick,suite,arr,force,carte,maj,pct,frette,compte,txt:()=>V===CAMION?` &nbsp; <span${fl()<190?' style="color:#ff8a66"':''}>Fuel ${pct()} %</span>`:'',plein:()=>{save.fl=TK;keep()},TK,get E(){return E},ouvre}})();
