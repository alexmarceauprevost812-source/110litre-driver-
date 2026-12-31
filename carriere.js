/* ---------- La carrière : 3 tours, une semaine pleine ----------
   Un tour : tu regardes ton camion rouler vide sur le grand chemin, tu prends le volant au chemin secondaire,
   tu vires ton camion dans la cour de la pelle, tu te fais charger, tu ressors à la radio, pis tu le regardes descendre au moulin. */
window.CAR=(()=>{
const CFG=['mod','mot','tune','fan','rad','aux','vit','airl','aim','sat','pr','roue','mk','at'],TOURS=3;
// ce qui se débarre avec les semaines faites
const DEB=[[1,'Gros radiateur et fan 12 pales'],[2,'Auxiliaire et gears de différentiels vites'],[3,'Code d\'injecteurs crinqué'],[4,'Modèles hors-route et long nez'],[5,'Moteurs Caterpillar et à l\'urée'],[6,'Code d\'injecteurs au boutte']];
// les chemins : le grand pour l'animation, une seule largeur pour conduire
const LIEUX=[[0,'Chemin de coupe du 42',[[0,1,170],[26,110,90],[-40,85,100],[34,100,90],[-28,120,110],[46,80,90],[-36,95,110],[30,110,100],[-44,85,90],[24,120,100],[20,200,400]]],
 [3,'Chemin du lac',[[0,1,170],[-32,100,90],[44,80,100],[-26,120,90],[-38,90,110],[50,75,80],[-30,110,120],[36,90,90],[-46,80,100],[22,200,400]]],
 [8,'Chemin du nord',[[0,1,170],[30,95,100],[36,85,90],[-48,80,100],[28,115,110],[-34,95,90],[42,85,100],[-26,120,110],[38,90,90],[20,200,400]]],
 [5,'Chemin du rang double',[[0,1,170],[30,110,90],[-36,90,100],[28,120,100],[-44,85,100],[38,95,90],[-28,110,110],[42,85,90],[-30,100,100],[22,200,400]],{sky:7,nuit:1}],
 [0,'Chemin des épingles',[[0,1,190],[30,110,110],[-115,26,130],[100,27,140],[-40,80,120],[120,26,140],[-105,27,130],[35,100,130],[-90,29,130],[110,26,140],[-30,110,120],[20,200,400]],{serre:1}],
 [3,'Chemin du p\'tit serpent',[[0,1,190],[-55,45,80],[80,32,90],[-85,30,110],[60,38,100],[-95,28,120],[75,32,100],[-60,40,110],[90,29,120],[-70,34,110],[45,60,120],[20,200,400]],{serre:1}],
 [2,'Chemin de la grosse butte',[[0,1,190],[35,100,120],[-110,27,150],[45,90,120],[95,28,260],[-120,26,150],[30,110,120],[-85,30,140],[105,27,150],[20,200,400]],{serre:1,cal:1,main:1,trail:0,gates:0,v:CAMION,step:2,win:24,half:5.6,L:2250,slope:.08}],
 [5,'Chemin du ruisseau',[[0,1,170],[-28,110,100],[38,90,90],[-42,85,110],[30,105,90],[34,95,100],[-50,80,90],[26,120,110],[-32,100,90],[20,200,400]]]];
/* Chargé, le grand chemin est plus long : une fois et demie, l'autre boutte est à l'envers */
const long=s=>s&&[...s.slice(0,-1),[0,60,60],...s.slice(1,-1).map(([a,b,c])=>[-a,b,c]),s[s.length-1]];
LIEUX.forEach(([k,nom,script,plus],i)=>{const B=Object.assign({},CH[k],plus);CH['c'+i]=Object.assign({},B,{nom,txt:'Une seule largeur',rond:1,car:1,main:0,suit:0,wet:0,half:3.9,L:2100,ech:10000/2100,slope:plus&&plus.serre?.085:.1,win:20,seed:905+i*7,script});
 CH['f'+i]=Object.assign({},B,{film:1,nom:'Grand chemin, vide',bout:1,sortie:B.L-75,ech:60000/B.L,suit:0,seed:300+i});const sl=long(B.script),LG=2*Math.floor(Math.min(B.L*1.6,sl?sl.reduce((n,[a,r,d])=>n+Math.abs(a)*PI/180*r+d,0)-330:B.L*1.6)/2);CH['g'+i]=Object.assign({},B,{nom:'Grand chemin, chargé',L:LG,a50:1,script:long(B.script),ech:60000/LG,suit:0,seed:300+i})});
const C=()=>save.car,on=()=>!!(C()&&C().on),lieu=()=>{const n=C().n,a=window.MORENE?MORENE.alt(n):null,s=window.SAT?SAT.alt(n):null;return a!=null?a:s!=null?s:n%LIEUX.length};
let F=null,cash0=0;
/* La voix : celle du téléphone ou de l'ordinateur, en français d'ici si elle existe */
const VX=(()=>{const S=window.speechSynthesis,ok=!!(S&&window.SpeechSynthesisUtterance);let v=null;
 const cherche=()=>{if(!ok)return;const l=S.getVoices().filter(x=>/^fr/i.test(x.lang)),n=x=>(/ca/i.test(x.lang.slice(3))?4:0)+(/claude|antoine|jean|thierry|nicolas|thomas|henri|male|homme/i.test(x.name)&&!/female/i.test(x.name)?2:0)+(x.localService?1:0);v=l.sort((a,b)=>n(b)-n(a))[0]||null};if(ok){cherche();S.addEventListener&&S.addEventListener('voiceschanged',cherche)}
 const mots=t=>t.replace(/Chus/g,"J'suis").replace(/chus/g,"j'suis").replace(/\bpis\b/g,'pi').replace(/Woh/g,'Wo').replace(/[«»]/g,'').replace(/(\d),(\d)/g,'$1 virgule $2'),non=()=>!ok||save.muet;
 return{ok,get v(){return v},prete(){if(non())return;const u=new SpeechSynthesisUtterance(' ');u.volume=0;S.speak(u)},
  dit(t,ton=.78,vite=1.08,force=1){if(non()||document.hidden||P&&P.cbM&&mode==='play'&&!P.ch&&!P.arr&&!P.dc)return;if(force)S.cancel();else if(S.speaking||S.pending)return;const u=new SpeechSynthesisUtterance(mots(t));u.lang=v?v.lang:'fr-CA';if(v)u.voice=v;u.pitch=ton;u.rate=vite;u.volume=1;S.speak(u)},stop(){ok&&S.cancel()}}})();
const volTxt=()=>'Grand chemin, vide : '+(save.vol?'je conduis':'je regarde l\'animation'),volC=()=>save.volC!==0,volCTxt=()=>'Chargé, jusqu\'au moulin : '+(volC()?'je conduis':'je regarde l\'animation');
const vxTxt=()=>!VX.ok?'Voix : pas disponible ici':save.muet?'Voix à la radio : fermées':'Voix à la radio : ouvertes';
/* Trois sortes de virées. Dans la vraie vie, des fois elles sont de la marde */
const VIR=[{n:'Une belle virée, t\'as de la place',w:4.7,len:27,fl:9,room:46},{n:'Une p\'tite virée. Fais ta loupe comme du monde',w:4,len:22,fl:7,room:39},{n:'Une virée de la marde, vraiment trop courte ! Mets ta lift en pivot',w:3.7,len:18,fl:6,room:27}];
/* Le camion de carrière et ton camion libre se mélangent pas */
function echange(vers){const c=C(),prend=o=>{for(const k of CFG)if(save[k]===undefined)delete o[k];else o[k]=save[k]},met=o=>{for(const k of CFG)if(o[k]===undefined)delete save[k];else save[k]=o[k]};
 if(vers){prend(c.libre={});met(c.cfg);c.on=1}else{prend(c.cfg={});met(c.libre);c.on=0}
 keep();modele();truckReady(truck);if(window.ATL)ATL.monte();gears();drawDoor();gm();gmo();gtu();gfr();ga();gv();if(window.AIRL)AIRL.dessine()}
function neuve(){if(on())echange(0);save.car={on:0,n:0,tour:0,sem:0,net:0,cfg:{mod:0,mot:'cum',tune:0,fan:8,rad:0,aux:0,vit:0},libre:{}};echange(1);PROP.carriere();C().sem0=0;keep();ouvre();if(window.ATL)ATL.ouvre()}
function ouvre(){if(mode!=='menu')toMenu();else show('pick');dessine()}
const $$=v=>Math.round(v).toLocaleString('fr-CA')+' $';
let venTxt='';
function dessine(){const c=C(),b=$('cara');if(!b)return;
 if(!on()){b.innerHTML='';return}
 const s=save.pr||{},pro=DEB.find(d=>d[0]>c.sem);
 b.innerHTML=s.fail?`<h2>Ta carrière est finie</h2><p>La marge est pleine, on est venu chercher les clés. T'as fait ${c.sem} semaine${c.sem>1?'s':''}.</p><button class="go" data-c="neuve" style="width:100%">Recommence une carrière</button><button class="alt" data-c="libre" style="width:100%;margin-top:8px">Mode libre</button>`
 :`<h2>Semaine ${c.sem+1}</h2><div class="trs" role="img" aria-label="Tour ${c.tour+1} sur ${TOURS}">${[0,1,2].map(i=>`<i class="${i<c.tour?'f':i===c.tour?'a':''}">Tour ${i+1}</i>`).join('')}</div>
 <dl><div><dt>Dans la caisse</dt><dd>${$$(s.cash||0)}</dd></div><div><dt>Cette semaine</dt><dd>${c.net<0?'':'+'}${$$(c.net)}</dd></div><div><dt>Date</dt><dd>${CALEN.ligne()}</dd></div><div><dt>Prochain chemin</dt><dd>${LIEUX[lieu()][1]}</dd></div></dl>
 ${pro?`<p>Encore ${pro[0]-c.sem} semaine${pro[0]-c.sem>1?'s':''} pour débarrer : ${pro[1].toLowerCase()}.</p>`:'<p>Tout est débarré. Monte ton truck comme tu veux.</p>'}
 ${venTxt&&/pour rien/.test(venTxt)?`<div class="ven" role="status"><b>Y a pus d'chargeuse icitte</b><p>${venTxt}</p></div>`:''}${c.tour===0&&c.sem&&PROP.venDu().length?`<div class="ven"><b>C'est vendredi</b><p>${PROP.venDu().map(x=>({graisse:'Graisse ton truck (aux semaines)',huile:'Change ton huile (200 h, aux 2 semaines)',aju:'Ajuste ta clutch dans la cloche (aux mois)'})[x.k]).join('<br>')}</p><button class="go" data-c="ven" style="width:100%">Fais ton entretien</button><button class="alt" data-c="soin" style="width:100%;margin-top:8px;min-height:46px">Étape par étape, au garage</button></div>`:venTxt&&!/pour rien/.test(venTxt)?`<p class="ga">${venTxt}</p>`:''}
 ${window.FLOTTE&&FLOTTE.nouvelle()?`<div class="ven"><b>Le moulin a répondu</b><p>${FLOTTE.nouvelle()}</p><button class="go" data-c="flotte" style="width:100%">Va voir</button></div>`:''}${window.FLOTTE&&FLOTTE.resume()?`<p>${FLOTTE.resume()}.</p>`:''}${window.FLOTTE&&FLOTTE.peut()?`<button class="alt" data-c="flotte" style="width:100%;margin-bottom:10px;min-height:46px">T'as l'argent : demande au moulin pour un autre truck</button>`:''}
 ${window.WIPER?WIPER.carte():''}${window.GEL?GEL.carte():''}${MORENE.carte(c.n)}${window.SAT?SAT.carte(c.n):''}${window.FEU?FEU.carte(c.n):''}${window.VIE?VIE.carte():''}${window.PLEIN?PLEIN.carte():''}${MORENE.stop(c.n)||window.FEU&&FEU.stop(c.n)?'':`<button class="${c.tour===0&&c.sem&&PROP.venDu().length?'alt':'go'}" data-c="tour" style="width:100%">Commence le tour ${c.tour+1}</button>`}<div class="row" style="margin-top:8px"><button class="alt" data-c="affaire">Au garage</button><button class="alt" data-c="camion">Mon camion</button></div><button class="alt" data-cal="voir" style="width:100%;margin-top:8px;min-height:46px">Calendrier</button><button class="alt" data-h="ouvre" data-k="carriere" style="width:100%;margin-top:8px;min-height:46px">${c.tour===0&&c.sem?'C\'est vendredi : lève le hood, check ton moteur':'Lève le hood'}</button><div class="row" style="margin-top:8px"><button class="alt" data-c="atelier">L'atelier</button><button class="alt" data-c="libre">Mode libre</button></div><button class="alt" data-p="ouvre" data-r="carriere" style="width:100%;margin-top:8px;min-height:46px">Paramètres pis touches</button><button class="alt" data-c="voix" style="width:100%;margin-top:8px;min-height:46px"${VX.ok?'':' disabled'}>${vxTxt()}</button><button class="alt" data-c="vol" style="width:100%;margin-top:8px;min-height:46px">${volTxt()}</button><button class="alt" data-c="volc" style="width:100%;margin-top:8px;min-height:46px">${volCTxt()}</button>`}
$('carriere').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.c;
 if(a==='ven'){const t=PROP.vendredi();venTxt=t?`Vendredi : ${t}`:'';dessine();return}if(a==='lave'||a==='lavem'){venTxt=WIPER.vendredi(a);dessine();return}if(a==='flotte'){PROP.ouvre('flotte');return}if(a==='seche'||a==='pareil'){const t=MORENE.choix(a,C().n);if(t)venTxt=t;dessine();return}if(a==='soin'){PROP.ouvre('entretien');return}
 if(a==='tour'){venTxt='';if(!PROP.bloque()&&!(window.PLEIN&&PLEIN.part(tour)))tour()}else if(a==='vol'){save.vol=save.vol?0:1;keep();b.textContent=volTxt()}else if(a==='volc'){save.volC=volC()?0:1;keep();b.textContent=volCTxt()}else if(a==='atelier')ATL.ouvre();else if(a==='voix'){save.muet=save.muet?0:1;keep();VX.stop();b.textContent=vxTxt();VX.dit('T\'es le prochain ! Recule, envoye, envoye. Woh ! Bouge pus')}else if(a==='affaire')PROP.ouvre('caisse');else if(a==='camion'){$('bgar').click();barre()}else if(a==='libre'){echange(0);pick(save.ch,1);show('pick')}else if(a==='neuve')neuve()});
$('bcar').onclick=()=>{if(!C())neuve();else{if(!on())echange(1);ouvre()}};
/* Mon camion : ce qui est encore barré */
const barreDe=b=>{if(!on())return 0;const p=b.parentElement.id,m=b.dataset;return p==='tune'?(m.t==='2'?6:m.t==='1'?3:0):p==='mods'?(m.m!=='0'?4:0):p==='mots'?(m.m!=='cum'?5:0):p==='fan'?(m.f==='12'?1:0):b.id==='rad'?1:b.id==='ga'||b.id==='gv'?2:0};
const barre=()=>$('garage').querySelectorAll('button').forEach(b=>b.classList.toggle('barre',barreDe(b)>(C()?C().sem:0)));
$('garage').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&on()&&barreDe(b)>C().sem){e.stopPropagation();e.preventDefault();$('gbar').hidden=false;$('gbar').textContent=`Ça se débarre après ta semaine ${barreDe(b)}`;return}$('gbar').hidden=true;setTimeout(barre)},true);
{const m=CH[19],i=LIEUX.findIndex(l=>/grosse butte/.test(l[1]));Object.assign(CH['g'+i],{nom:'Grand chemin, par la grosse montagne',script:m.script,al:m.al,mon:m.mon,poS:m.poS,L:m.L,slope:m.slope,serre:1,cal:0,ech:60000/m.L})}
/* ---------- Le tour ---------- */
/* Le plan du tour se décide avant de partir : comme ça, ce que tu entends à la radio est vrai rendu là */
let PL=null;
const plan=()=>{const n=C().n,i=n<1?0:[1,0,2,1,2][n%5],so=[0,0,0,0];
 // un gars pas à l'écoute à peu près un tour sur trois, un gros coup de frein à peu près un sur quinze
 const c=C(),sourd=n>0&&Math.random()<.35,k=1+Math.random()*3|0;if(sourd)so[k]=1;const toi=[0,0,0,0];if(Math.random()<.6){const j=1+Math.random()*2|0;if(!so[j])toi[j]=1}
  const face=sourd&&n>3&&n-(c.dface??-9)>8&&Math.random()<.35?k:-1;if(face>0)c.dface=n;return PL={toi,face,n,i,sd:n%2?-1:1,so,bois:BOIS[Math.random()*BOIS.length|0]}};
const cote=s=>s>0?'gauche':'droite',VT=['une belle virée, t\'as de la place','une p\'tite virée, fais ta loupe comme du monde','une virée de la marde, ben trop courte. Mets ta lift en pivot'];
const resume=()=>`T à ta ${cote(PL.sd)}, moi à ta ${cote(-PL.sd)}. ${['Belle virée','P\'tite virée','Virée trop courte, lift en pivot'][PL.i]}`;
const fondu=f=>{$('noir').classList.add('on');setTimeout(()=>{f();setTimeout(()=>$('noir').classList.remove('on'),120)},380)};
function tour(){if(PROP.bloque())return;if(MORENE.stop(C().n)||window.FEU&&FEU.stop(C().n)){dessine();return}{const r=window.SAT?SAT.rate(C().n):'';if(r){venTxt=r;dessine();$('carriere').scrollTop=0;return}}snd.init();VX.prete();document.activeElement&&document.activeElement.blur();cash0=save.pr.cash;plan();MORENE.temps(C().n,lieu());fondu(()=>save.vol?grand(0,conduire):film('f'+lieu(),0,33,conduire))}
/* Le grand chemin au volant : vide jusqu'au chemin secondaire, ou chargé jusqu'au moulin. La paye est déjà comptée dans ton tour */
let gcA=null,ldP=null;
function grand(ld,apres,k){k=k||(ld?'g':'f')+(ld?(C().n-1+LIEUX.length)%LIEUX.length:lieu());gcA={ld,apres,k};build(k);reset();if(!ld)vide();else if(ldP){P.logs=ldP.logs;P.log0=ldP.log0;P.m=ldP.m;const n=LOGS-P.logs;for(const[i]of logOrder.slice(0,n))trailer.inst.setMatrixAt(i,new T.Matrix4().makeScale(0,0,0));trailer.inst.instanceMatrix.needsUpdate=true}mode='play';Object.assign(P,{gc:ld?2:1,fil:0,arr:0,run:true,t:0});inp.jk=0;window.jacB&&jacB();$('menu').hidden=true;$('hud').hidden=false;$('film').hidden=true;cSnap=true;hudStatic();size();const t=ld?'Chargé, 60 kilomètres. Descends au moulin':'Vide, 60 kilomètres. Monte au chemin secondaire';say(t,4);snd.cb()}
function gcFin(over){const a=gcA;if(!a)return;inp.gaz=0;if(over){P.gc=0;mode='fin';fondu(()=>{grand(a.ld,a.apres,a.k);say(over==='trans'?'Transmission changée. On recommence ce bout-là':'La dépanneuse t\'a relevé. On recommence ce bout-là',4)});return}gcA=null;mode='fin';fondu(()=>{mode='fin';P.v=0;a.apres()})}
$('fcon').onclick=()=>{if(!F||F.fin)return;F.fin=1;const{ld,apres}=F,k=W.ci;fondu(()=>{F=null;VX.stop();$('frad').textContent=$('fav').textContent='';grand(ld,apres,k)})};
function vide(){const z=new T.Matrix4().makeScale(0,0,0);for(let i=0;i<LOGS;i++)trailer.inst.setMatrixAt(i,z);trailer.inst.instanceMatrix.needsUpdate=true;P.logs=0}
/* L'animation : le camion suit le chemin, la caméra change de place */
function film(k,ld,dur,apres){
 // rare : dans l'animation, on tombe sur un truck en panne. Là tu prends le volant
 if(window.PANNE&&PANNE.tombe()){grand(ld,apres,k);if(PANNE.auto())return}
 build(k);reset();if(!ld)vide();mode='film';$('menu').hidden=true;$('hud').hidden=true;$('film').hidden=false;$('ftit').textContent=ld?'Chargé, vers le moulin':'Vide, vers le bois';$('fpas').textContent=ld?'Passe au moulin':'Prends le volant';
 const v=ld?15:17,e=W.ents.find(e=>e.kind==='truck'),s=W.moul?W.c.L+44-(dur-6)*v:clamp(e?e.s0-(v+14)*8:120,60,W.c.L-dur*v-60);if(W.moul&&e)e.s=s+(v+14)*6;F={s,v,t:0,ld,dur,apres,k:-1,dit:0};filmTick(0);size()}
// [moment, qui, quoi] : 0 toi, 1 un camion, 2 le chargeur
const L1=[[1,0,()=>`Vide au ${kmTxt(P.s)}, j'm'en va charger`],[4,2,()=>`10-4. Chus au bout du ${LIEUX[lieu()][1].split(',')[0].toLowerCase()}. À matin, c'est de l${/^[aeiouéè]/.test(PL.bois)?'\'':'e '}${PL.bois==='bouleau'||PL.bois==='sapin'||PL.bois==='tremble'||PL.bois==='pin gris'?PL.bois:PL.bois}`.replace('de le ','du ')],
 [10,1,()=>`Chargé au ${kmTxt(P.s+170)}, j'en r'viens. C'est ${VT[PL.i]}`],[17,2,()=>`Le T est à ta ${cote(PL.sd)}, pis moi chus à ta ${cote(-PL.sd)}. Vire en premier, j'te charge après`],
 [23.5,1,()=>{const n=PL.so.filter(x=>x).length;return n?`Fais attention en r'venant chargé, y en a ${['','un qui écoute','deux qui écoutent','trois qui écoutent'][n]} pas la radio. Parque-toi quand on te le dit`:'Tout le monde est à l\'écoute à matin. Les gars vont être parqués, tu vas avoir le chemin'}],[29,0,()=>'10-4 les gars, merci']],
 L2=[[1,0,()=>`Chargé au ${kmTxt(P.s)}, j'descends au moulin`],[6,1,()=>`10-4, vide au ${kmTxt(P.s+170)}. Belle rencontre`],[11.5,1,()=>`Salut ${RADIO.moi()}, as-tu fini ta journée ?`],[16,0,()=>C().tour?'Pas encore, j\'ai un autre tour à faire':'Ouais, ma semaine est faite !'],[20,2,()=>'Balance : c\'est beau, arrête. J\'te pèse']];
const QUI=['Toi','Radio','Chargeur'];
function filmTick(dt){if(!F)return;F.t+=dt;const pont=W.ponts.some(([a,b])=>F.s>a-35&&F.s<b+16);F.v+=clamp((W.moul?clamp((W.c.L+44-F.s)*.3,0,pont?8:15):pont?8:F.ld?15:17)-F.v,-dt*4.5,dt*1.2);F.s+=F.v*dt;
 const q=at(W,F.s,2.7),r=at(W,F.s-9,2.7);Object.assign(P,{s:F.s,d:2.7,x:q.x,z:q.z,y:q.y+crown(W.c.half,2.7),H:q.h,Ht:r.h,pitch:q.p,v:F.v,roll:0,vib:.07,bst:.6,rpm:.62+.12*Math.sin(F.t*.5),st:clamp(wrap(at(W,F.s+7,0).h-q.h)*2,-1,1),t:P.t+dt,yt:undefined,run:true,egt:900});P.yt=r.y+crown(W.c.half,2.7);P.spin+=F.v*dt;P.hv=.008*Math.sin(F.s*.9);P.tilt=.012*Math.sin(F.t*1.3);
 for(const e of W.ents){if(e.kind!=='truck'&&e.kind!=='pick')continue;const g=e.s-F.s;if(g<320&&g>-90){e.s-=e.v*dt;const p=at(W,e.s,-2.9);e.g.visible=true;e.g.position.set(p.x,p.y+crown(W.c.half,2.9),p.z);e.g.rotation.order='YXZ';e.g.rotation.set(-p.p,-p.h+PI,0)}else e.g.visible=false}
 F.pf=(F.pf||0)+dt*9;if(F.pf>1&&!W.c.nuit){F.pf=0;const n=dust.find(n=>n.t>=n.L)||dust[0],k=at(W,F.s-13,2.7+(Math.random()-.5)*2.4);n.t=0;n.L=1.6;n.m.visible=true;n.m.position.set(k.x,k.y+.5,k.z);n.v.set(Math.random()-.5,.8,Math.random()-.5);n.a=.3}
 const l=(F.ld?L2:L1)[F.dit];if(l&&F.t>l[0]){F.dit++;const t=l[2]();$('fav').textContent=$('frad').textContent;$('frad').textContent=(t.startsWith('Balance')?'':QUI[l[1]]+' : ')+t;snd.cb();if(l[1])VX.dit(t,l[1]===2?.78:1.12)}
 if(F.t>F.dur)suite()}
function suite(){if(!F||F.fin)return;F.fin=1;fondu(()=>{const a=F.apres;F=null;VX.stop();$('film').hidden=true;$('frad').textContent=$('fav').textContent='';P.v=0;a()})}
$('fpas').onclick=suite;
/* Cinq places de caméra, à peu près 4,5 secondes chacune */
function filmCam(){const k=Math.floor(F.t/4.5)%5,u=F.t-Math.floor(F.t/4.5)*4.5,H=W.c.half,po=cam.aspect<1?1.35:1;if(k!==F.k){F.k=k;F.a=F.s}
 const pt=(s,d,h)=>{const p=at(W,s,d);return[p.x,Math.max(p.y+h,groundH(W,p.x,p.z)+.8),p.z]};let c,l=pt(F.s+(k===1?14:-3),2.7,2.6);
 if(k===0)c=pt(F.a+46,-(H-.6),2.1);else if(k===1)c=pt(F.s-21*po,2.2,6.8);else if(k===2)c=pt(F.s+17*po,-1.6+u*.3,2.6+u*.25);else if(k===3){c=pt(F.a+30,H+7,17);l=pt(F.s,2.7,1)}else{c=pt(F.s+2+u*.6,-3.4*po,1.5);l=pt(F.s-3,2.7,1.7)}
 cam.up.set(0,1,0);cam.position.set(...c);cam.lookAt(...l)}
/* Au chemin secondaire : tu rentres vide, tu vires dans la cour, le nez du bon bord */
let camAv=0;
function conduire(){if(!PL||PL.n!==C().n)plan();const{i,sd}=PL;EQUIPE.tire(CH['c'+lieu()]);CH['c'+lieu()].te=Object.assign({sd,i},VIR[i],!i&&(window.DEUX!=null?DEUX:Math.random()<.6)?{n:'Une virée ben longue, on peut virer à deux',w:6.4,len:31,fl:9,deux:1}:{});build('c'+lieu());reset();vide();mode='play';PROP.debut();const s=235,q=at(W,s,0);Object.assign(P,{s,d:0,x:q.x,z:q.z,y:q.y+.05,H:q.h+PI,Ht:q.h+PI,pitch:-q.p,yt:undefined,vire:1,m:1,fil:0,pal:0,coups:0,et:0});inp.jk=0;window.jacB&&jacB();
 {const S=-W.te.sd,p=at(W,TS0+36,S*7.6);W.scene.add(pelle);pelle.position.set(p.x,groundH(W,p.x,p.z)+.05,p.z);pelle.rotation.set(0,-p.h+(S>0?PI/2:-PI/2),0);pelle.poser(PI*.75,9,6,false);W.cha=TS0+36}
 const E=W.ents.filter(e=>e.rond);E.forEach((e,j)=>{e.sourd=PL.so[j]||0;e.toi=PL.toi[j]||0;e.face=j===PL.face?1:0;e.att=0});
 $('bpiv').textContent='Lift en pivot';$('bpiv').setAttribute('aria-pressed',false);camAv=camI;camI=3;$('menu').hidden=true;$('hud').hidden=false;$('bvire').hidden=$('brec').hidden=$('bpiv').hidden=false;window.PRIS&&PRIS.pose2();window.SABLEUR&&SABLEUR.debut();EQUIPE.batir();cSnap=true;hudStatic();size();boss('T\'es le prochain ! Va virer au bout, pis viens te placer',5)}
function place2(){const s=clamp(P.s,TS0+14,112),co=P.aide?0:Math.max(1,P.coups),h=P.hits,bo=P.bois||0;camI=camAv;fondu(()=>{const q=at(W,s,0);reset();mode='play';Object.assign(P,{s,d:0,x:q.x,z:q.z,y:q.y+.05,H:q.h,Ht:q.h,pitch:q.p,yt:undefined,hits:h,appN:0,virC:co,virH:h,virB:bo});$('bvire').hidden=$('brec').hidden=$('bpiv').hidden=true;chargeStart();vue();cSnap=true;size()})}
/* Où est le derrière du trailer */
const cul=()=>near(W,P.x-Math.sin(P.Ht)*12.5,P.z+Math.cos(P.Ht)*12.5,46);
/* La vraie passe : de l'air dans la lift, les essieux d'en arrière lèvent, pis la lift devient le point de pivot. Vide, pis tranquille */
$('bpiv').onclick=()=>{if(!P||P.vire!==1)return;if(Math.abs(P.v)>1.6){say('Arrête-toi avant de jouer avec ta lift',1.6);return}P.pv=P.pv?0:1;snd.air();$('bpiv').textContent=P.pv?'Lift en pivot : oui':'Lift en pivot';$('bpiv').setAttribute('aria-pressed',!!P.pv);say(P.pv?'De l\'air dans ta lift : les essieux d\'en arrière lèvent, ton trailer pivote':'Essieux d\'en arrière à terre',2.4)};
$('bmir').onclick=()=>{save.mir=save.mir?0:1;keep();$('bmir').textContent=save.mir?'Rentre tes miroirs':'Étire tes miroirs';snd.clunk();say(save.mir?'Miroirs sortis plus large que le trailer : tu vois en arrière':'Miroirs rentrés',1.8)};
/* Le gars du chargeur, c'est le boss : il te place, il te dit avance, recule ou prochaine roule. Écoute-le */
const boss=(t,d=2.4)=>{say('Chargeur : '+t,d);snd.cb();VX.dit(t)},BOIS=['épinette','sapin','pin gris','tremble','bouleau'];
let att=null;
/* Le gars compte les pieds qui te restent. m en mètres, dt depuis la dernière image */
const pieds=m=>Math.max(1,Math.round(m*3.281)),dis=n=>n+(n>1?' pieds':' pied'),rond=n=>n>20?Math.round(n/5)*5:n;
/* Pis y te place : de quel bord tu t'en vas, pis comment te reprendre. Rend vrai quand y vient de parler */
function place(g,dt){P.plT=(P.plT==null?2.4:P.plT)-dt;if(P.plT>0||Math.abs(P.v)<.15)return false;const h=at(W,P.s,0).h,ar=P.v<0,tr=P.d-Math.sin(wrap(P.Ht-h))*9,pl=wrap(P.H-P.Ht),c=ar?tr:P.d,b=c>0?'droite':'gauche',o=c>0?'gauche':'droite',n=dis(pieds(Math.abs(c)));let t='';
 if(Math.abs(pl)>.42)t=ar?`T'es en train de plier ! Arrête, avance un peu pour te redresser`:'Ton trailer est croche, avance drette pour le placer';
 else if(Math.abs(c)>.75)t=ar?`Ton derrière est ${n} trop à ${b}. Braque à ${b} un peu, y va revenir`:`T'es ${n} trop à ${b}. Ramène-toi à ${o}`;
 else if(Math.abs(tr-P.d)>.7)t='T\'es un peu croche. Redresse tes roues, laisse-le suivre';
 else if(!P.plD&&g>2){P.plD=1;t=ar?'T\'es ben drette, touche pus à ton volant. Continue':'T\'es drette, viens-t\'en'}
 if(!t)return false;P.plT=4.2;P.cpT=2;P.cpN=0;boss(t,2.8);return true}
/* Dans le T : son derrière par rapport au milieu, du bord du moulin ou du bord du bois */
function placeT(k,t,dt){P.plT=(P.plT==null?1:P.plT)-dt;if(P.plT>0)return false;const c=k.s-t.s-(window.PRIS?PRIS.deuxS:0),pl=wrap(P.H-P.Ht);let x='';
 if(Math.abs(pl)>1)x='Tu plies trop ! Arrête, avance pour te redresser';else if(Math.abs(c)>1.3)x=`Ton derrière est ${dis(pieds(Math.abs(c)))} trop du bord ${c>0?'du moulin':'du bois'}. ${t.deux?'Tasse-toi d\'à côté de l\'autre truck':'Vise le milieu du T'}`;else if(!P.plC){P.plC=1;x='T\'es dans l\'milieu du T, parfait. Continue drette'}
 if(!x)return false;P.plT=4.4;P.cpT=2;P.cpN=0;boss(x,2.8);return true}
function compte(m,dt,sens){const n=rond(pieds(m)),v=Math.abs(P.v);P.cpT=(P.cpT||0)-dt;if(n===P.cpN&&(v>.15||P.cpT>-2.6))return;if(P.cpT>0&&n!==1)return;P.cpN=n;P.cpT=n>20?1.6:n>6?1.15:.8;boss(n<=2?`${dis(n)}, doucement`:n<=5?dis(n):v<.15?`${sens}, y te reste ${dis(n)}`:n>20?`Envoye, encore ${dis(n)}`:dis(n),1.5)}
function recule(){att=P.ch;P.ch=null;const un=att.n===4,z=un?6.1:10.6,h=Math.random(),bo=BOIS[Math.random()*BOIS.length|0];
 // après la première, t'as ta traction : le chargeur se place plus loin en arrière, pis tu recules à lui
 let t;if(un){att.ps-=9;t='Première arrime faite, t\'as ta traction. Recule !'}
 else if(h<.35){t='Dernière arrime. Avance !'}
 else if(h<.65&&att.ps<92){att.ps+=9+Math.random()*3;t=`Y en a pus icitte. Prochaine roule, ${bo}. Avance !`}
 else{att.ps-=9;t=`Y en a pus icitte. Prochaine roule, ${bo}. Recule !`}
 P.but=att.ps+z;P.dir=Math.sign(P.but-P.s);P.cpN=0;P.cpT=2.4;P.plT=2.6;P.plD=0;t+=` T'as ${dis(rond(pieds(Math.abs(P.but-P.s))))} à faire`;P.dep=P.s;P.lunT=0;P.luC=0;P.gear=save.easy?1:0;P.hold=true;P.h5=3;$('bsaute').hidden=$('bassez').hidden=true;$('brec').hidden=false;knob();snd.horn(1);setTimeout(()=>snd.horn(0),220);boss(t,3.2)}
/* Le turbo de la chargeuse a lâché : on s'en va à celle de spare, dans l'autre chemin. Y te place comme d'habitude */
function spare(loin){if(loin){const o=P.ch,n=o.n,ps=o.ps,g={};for(const k of['t','hits','appN','virC','virH','virB','roue','lune','juste','nvp','aid','nclos','fil'])g[k]=P[k];
  // la spare est à 40 km, su' l'grand chemin : on y va avec c'qu'y est chargé, l'gars dans l'siège du passager
  const deja=()=>{for(let j=0;j<n;j++)verse(rang({ar:1},j))};fondu(()=>{const w=PL;film('f'+lieu(),0,17,()=>{PL=w;build('c'+lieu());EQUIPE.batir();reset();vide();mode='play';$('film').hidden=true;$('hud').hidden=false;const q=at(W,60,0);Object.assign(P,{s:60,d:0,x:q.x,z:q.z,y:q.y+.05,H:q.h,Ht:q.h,run:true},g);P.t+=60;chargeStart();P.ch.n=n;P.ch.ps=ps;P.clV=1;P.clQ=P.ch;deja();vue();size();spare()});deja();$('ftit').textContent='40 km sur le grand chemin, chercher la chargeuse de spare';$('fpas').textContent='Rendu à la spare'});return}
 const c=P.ch,f=P;fondu(()=>{if(P!==f)return;att=c;P.ch=null;P.cl=null;c.t=0;c.v=0;c.ps=c.ps<80?c.ps+9:c.ps-9;P.but=c.ps+[1.6,6.1,10.6][Math.min(2,c.n/4|0)];const s=Math.max(26,P.but-27),q=at(W,s,0);Object.assign(P,{s,d:0,x:q.x,z:q.z,y:q.y+.05,yt:undefined,H:q.h,Ht:q.h,pitch:q.p,v:0,st:0,dir:1,cpN:0,cpT:3,plT:3,plD:0,dep:s,lunT:0,luC:0,gear:save.easy?1:0,hold:true,h5:3.4,nsp:1});P.t+=45;const l=at(W,c.ps,c.S*7.4);pelle.position.set(l.x,groundH(W,l.x,l.z)+.05,l.z);$('bsaute').hidden=$('bassez').hidden=true;$('brec').hidden=false;knob();cSnap=true;snd.horn(1);setTimeout(()=>snd.horn(0),220);boss(`C'est elle, la spare. A part ben ! Écoute-moi : avance, y te reste ${dis(rond(pieds(P.but-s)))}`,4.4)})}
function arrime(dt){if(!P.arr||P.ch||!att)return;const e=P.but-P.s,m=Math.abs(e),v=Math.abs(P.v);$('brec').textContent=P.gear<0?'Avance':'Reculons';
 {const q=at(W,att.ps,att.S*7.4),k=Math.min(1,dt*.9);pelle.position.x+=(q.x-pelle.position.x)*k;pelle.position.z+=(q.z-pelle.position.z)*k;pelle.position.y=groundH(W,pelle.position.x,pelle.position.z)+.05;pelle.poser(PI*.9,9,6,false)}
 // dans la lune : tu bouges pas, ou tu pars du mauvais bord
 P.lunT=v<.2&&m>.8?P.lunT+dt:0;const bord=(P.s-P.dep)*P.dir<-1.2;if((P.lunT>9||bord)&&!P.luC){P.luC=1;P.lune=(P.lune||0)+1;P.h5=3;boss(`T'es-tu dans lune ? J't'ai dit ${P.dir>0?'avance':'recule'} !`,2.6)}if(!bord&&v>.3)P.luC=0;
 if(m<.8&&v<.25){P.v=0;P.hold=true;inp.gaz=0;P.gear=0;knob();if(m<.35)P.juste=(P.juste||0)+1;P.ch=att;att=null;P.ch.t=0;const q=at(W,P.ch.ps,P.ch.S*7.4);pelle.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);$('bsaute').hidden=false;$('brec').hidden=true;boss(m<.35?'Parfait, chus vis-à-vis ton arrime. Mets tes brakes, bouge pus':`Correct, t'es à ${dis(pieds(m))} près. Mets tes brakes, bouge pus`,2.2);return}
 P.h5-=dt;const g=e*P.dir;if(g>.8){if(!place(g,dt))compte(g,dt,P.dir>0?'Avance':'Recule')}else if(P.h5<=0||!P.woh&&g>-.8){P.h5=1.3;if(g<-.8){P.loin=1;boss(`Trop loin de ${dis(pieds(-g))} ! ${P.dir>0?'Recule':'Avance'} un peu`,1.6)}else{P.woh=1;boss('Woh ! Bouge pus',1.3)}}if(g>1.2)P.woh=0}
$('brec').onclick=()=>{if(!P||P.vire!==1&&!P.arr||P.ch)return;if(Math.abs(P.v)>.6){say('Arrête-toi avant',1.2);return}if(P.hi)range();P.gear=P.gear<0?1:-1;P.sh=.3;snd.clunk();knob()};
 /* étapes : 0 on arrive, 1 on regarde, 3 le trailer est dans le T */
function viree(dt){if(P.vire>1)return;P.vt=(P.vt||0)+dt;const t=W.te,h=at(W,P.s,0).h,a=Math.abs(wrap(P.H-h)),j=Math.abs(wrap(P.Ht-P.H)),v=Math.abs(P.v),k=cul(),de=k?distT(W,k.s,k.d):99,pr=k?t.sd*k.d-W.c.half:0;
 $('brec').textContent=P.gear<0?'Avance':'Reculons';if(P.gear<0&&P.v<-.3){if(!P.rec){P.rec=1;P.coups++}}else if(P.gear>0&&P.v>.3)P.rec=0;
 // le trailer dans le bois, ça force
 if(k&&de>1.2&&Math.abs(k.d)>W.c.half+1.6){window.BRK&&BRK.frotte(dt,Math.abs(k.d)-W.c.half);window.PRIS&&PRIS.frotte(dt,Math.abs(k.d)-W.c.half);P.v*=Math.exp(-dt*1.6);P.bois=(P.bois||0)+dt;if(msgT<=0&&v>.3)say(P.gear<0?'Ton trailer est dans le bois ! Avance pis reprends-toi':'Ton trailer coupe trop, prends plus large',1.8)}
 // dans le T au reculons : y te dit combien de pieds jusqu'au fond
 if(P.gear<0&&P.et<3&&de<.6&&pr>2&&P.v<.1){const r=t.len-7-pr;if(r>.3&&!placeT(k,t,dt))compte(r,dt,'Recule');P.h4=2}else if(P.et===3&&!P.fond&&P.gear<0){P.fond=1;boss('Woh ! T\'es au fond, arrête',2);P.h4=2.4}
 if(!P.vu&&P.s<t.s+128){P.vu=1;boss(`Chus icitte, à ta ${t.sd>0?'droite':'gauche'}. Va virer dans le T, pis reviens me voir`,4)}
 if(!P.et&&P.s<t.s+72){P.et=1;say(t.n,3.4);P.h4=4}
 if(P.et<3&&de<0&&pr>t.len-7){P.et=3;P.h4=0}if(P.pv&&P.v>4.2){P.pv=0;$('bpiv').textContent='Lift en pivot';$('bpiv').setAttribute('aria-pressed',false);say('Trop vite avec la lift en pivot, tes essieux sont redescendus',2.2)}
 if(a<.4&&j<.45&&v<.5&&P.s>t.s-6&&P.s<t.s+80&&Math.abs(P.d)<W.c.half+1.5){P.vire=2;P.v=0;P.hold=true;inp.gaz=0;say(P.coups<=1?'Viré du premier coup ! La pelle s\'en vient':`Viré en ${P.coups} coups. La pelle s'en vient`,2.6);place2();return}
 P.h4=(P.h4||0)-dt;if(P.h4>0||msgT>0||P.s>t.s+60)return;P.h4=7;
 say(P.et>=3?a<.5?'T\'as le nez du bon bord. Arrête-toi':`Ton trailer est dans le T ! Avance en braquant à ${t.sd>0?'gauche':'droite'}, le nez vers le moulin`:P.s>t.s+16?`Le T est à ta ${t.sd>0?'gauche':'droite'}. Fais ta loupe : pense à ton trailer, donne-y déjà le bon angle`:P.gear<0?de<0&&pr>4?'C\'est beau, continue jusqu\'au fond du T':'Recule doucement, vise le T avec le derrière du trailer':P.s>t.s-(P.pv?8:14)?'Avance encore, faut que ton trailer dépasse le T':'Arrête, pis recule ton trailer dans le T',3)}
function tick(dt){if(!W.c.car||mode!=='play')return;
 if(P.vire){viree(dt);return}
 if(P.arr){arrime(dt);return}
 if(!P.ch&&P.run){P.rapT=(P.rapT||0)+dt;if(P.t-(P.appT??-99)>55&&P.rapT>35&&msgT<=0&&W.ents.some(e=>e.rond&&!e.done&&e.s>P.s)){P.rapT=0;say('Donne ton km à la radio, que les gars sachent t\'es où',2.2)}}}
$('bvire').onclick=()=>{if(P&&P.vire===1){P.vire=2;P.v=0;inp.gaz=0;P.aide=1;place2()}};
/* Fin du tour : l'animation jusqu'au moulin, pis les comptes */
function fin(over){const box=$('carfin');box.hidden=true;$('bmenu').textContent=on()?'Ma carrière':'Autre chemin';$('bagain').textContent=on()?'Prochain tour':'Recommence';if(!on()||!W.c.car)return;
 $('bvire').hidden=$('brec').hidden=$('bpiv').hidden=true;if(P.vire)camI=camAv;const c=C(),d=save.pr.cash-cash0,ap=P.appN||0,vise=Math.max(1,Math.round(P.t/60)),E=W.ents.filter(e=>e.rond),so=E.filter(e=>e.sourd).length;cash0=save.pr.cash;c.net+=d;c.n++;c.tour++;const nr=P.virC?Math.max(0,Math.min(10,Math.round(8-(P.virC-1)*1.5-(P.virH||0)-Math.min(3,(P.virB||0)*.4)-(P.loin?1:0)+(P.juste||0)))):-1;if(nr>=0)c.rec=Math.max(c.rec||0,nr);let t=over?'':`${P.face<0?'<p><b>Face à face !</b> Vous vous êtes touchés, mais tout le monde est correct. La prochaine fois, freine au boutte dès que tu le vois.</p>':P.face?`<p><b>T'as passé proche !</b> ${P.face<6?P.face.toFixed(1).replace('.',','):Math.round(P.face)} mètre${P.face<2?'':'s'} du face à face. Une chance que tes freins étaient bons.</p>`:''}${P.parque?`<p>Tu t'es parqué ${P.parque} fois pour laisser passer les gars.</p>`:''}${nr>=0?`<p><b>Recul : ${nr} sur 10.</b> ${P.virC===1?'Viré du premier coup':`Viré en ${P.virC} coups`}. ${nr>=9?'Toi, tu sais reculer un trailer.':nr>=6?'Pas pire pantoute.':'Prends plus large, pis étire tes miroirs.'}</p>`:''}${P.virC!=null?`<p>${P.lune?`Le chargeur : « T'étais dans lune ${P.lune} fois. »`:'Le chargeur : « Toi, tu m\'écoutes. C\'est de même que ça va ben. »'}</p>`:''}${P.nclos?`<p>T'as pris l'clos ${P.nclos} fois. La chargeuse est venue te vider pis te sortir.</p>`:''}${window.RADIO?RADIO.fin():''}<p>À la radio : ${ap} appel${ap>1?'s':''}. ${ap>=vise?'T\'es à l\'écoute, les gars sont contents de travailler avec toi.':'Donne ton km plus souvent, les autres te voyaient pas venir.'}${so?` ${so} truck${so>1?'s':''} écoutai${so>1?'ent':'t'} pas : ceux-là, tu les vois quand y sont rendus sur toi.`:''}</p>`;
 if(c.tour>=TOURS){c.sem++;c.tour=0;const x=DEB.find(z=>z[0]===c.sem);t+=`<p class="ga">Semaine ${c.sem} finie : ${c.net<0?'':'+'}${$$(c.net)}.${x?` Débarré : ${x[1].toLowerCase()}. Va voir dans « Mon camion ».`:''}</p>`;c.net=0}else t+=`<p>Reste ${TOURS-c.tour} tour${TOURS-c.tour>1?'s':''} pour finir ta semaine.</p>`;
 keep();box.innerHTML=t;box.hidden=false;if(!over&&!P.susp){const k='g'+((c.n-1)%LIEUX.length);ldP={logs:P.logs,log0:P.log0,m:P.m};const ap2=()=>{mode='fin';P.v=0;$('hud').hidden=true;$('menu').hidden=false;show('fin');size()};fondu(()=>volC()?grand(1,ap2,k):film(k,1,26,ap2))}}
const again=$('bagain').onclick;$('bagain').onclick=e=>on()?tour():again(e);
if(on())show('pick');dessine();
return{LIEUX,spare,noir:fondu,gcFin,grand,plan,get PL(){return PL},resume,VX,boss,recule,on,ouvre,dessine,tick,fin,filmTick,filmCam,barre,tour,suite,conduire,neuve,echange,get F(){return F},DEB}})();
