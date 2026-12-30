/* ---------- La carrière : 3 tours, une semaine pleine ----------
   Un tour : tu regardes ton camion rouler vide sur le grand chemin, tu prends le volant au chemin secondaire,
   tu vires ton camion dans la cour de la pelle, tu te fais charger, tu ressors à la radio, pis tu le regardes descendre au moulin. */
window.CAR=(()=>{
const CFG=['mod','mot','tune','fan','rad','aux','vit','pr','roue','mk'],TOURS=3;
// ce qui se débarre avec les semaines faites
const DEB=[[1,'Gros radiateur et fan 12 pales'],[2,'Auxiliaire et gears de différentiels vites'],[3,'Code d\'injecteurs crinqué'],[4,'Modèles hors-route et long nez'],[5,'Moteurs Caterpillar et à l\'urée'],[6,'Code d\'injecteurs au boutte']];
// les chemins : le grand pour l'animation, une seule largeur pour conduire
const LIEUX=[[0,'Chemin de coupe du 42',[[0,1,170],[26,110,90],[-40,85,100],[34,100,90],[-28,120,110],[46,80,90],[-36,95,110],[30,110,100],[-44,85,90],[24,120,100],[20,200,400]]],
 [3,'Chemin du lac, dans la brume',[[0,1,170],[-32,100,90],[44,80,100],[-26,120,90],[-38,90,110],[50,75,80],[-30,110,120],[36,90,90],[-46,80,100],[22,200,400]]],
 [8,'Chemin du nord, au petit jour',[[0,1,170],[30,95,100],[36,85,90],[-48,80,100],[28,115,110],[-34,95,90],[42,85,100],[-26,120,110],[38,90,90],[20,200,400]]],
 [5,'Chemin d\'hiver, une largeur',[[0,1,170],[-28,110,100],[38,90,90],[-42,85,110],[30,105,90],[34,95,100],[-50,80,90],[26,120,110],[-32,100,90],[20,200,400]]]];
LIEUX.forEach(([k,nom,script],i)=>{CH['c'+i]=Object.assign({},CH[k],{nom,txt:'Une seule largeur',rond:1,car:1,main:0,suit:0,wet:0,half:3.9,L:2100,slope:.1,win:20,seed:905+i*7,script});
 CH['f'+i]=Object.assign({},CH[k],{film:1,suit:0,seed:300+i});CH['g'+i]=Object.assign({},CH[k],{suit:0,seed:300+i})});
const C=()=>save.car,on=()=>!!(C()&&C().on),lieu=()=>C().n%LIEUX.length;
let F=null,cash0=0;
/* Trois sortes de virées. Dans la vraie vie, des fois elles sont de la marde */
const VIR=[{n:'Une belle virée, t\'as de la place',w:4.7,len:27,fl:9,room:46},{n:'Une p\'tite virée. Fais ta loupe comme du monde',w:4,len:22,fl:7,room:39},{n:'Une virée de la marde, vraiment trop courte ! Mets ta lift en pivot',w:3.7,len:18,fl:6,room:27}];
/* Le camion de carrière et ton camion libre se mélangent pas */
function echange(vers){const c=C(),prend=o=>{for(const k of CFG)if(save[k]===undefined)delete o[k];else o[k]=save[k]},met=o=>{for(const k of CFG)if(o[k]===undefined)delete save[k];else save[k]=o[k]};
 if(vers){prend(c.libre={});met(c.cfg);c.on=1}else{prend(c.cfg={});met(c.libre);c.on=0}
 keep();modele();truckReady(truck);gears();drawDoor();gm();gmo();gtu();gfr();ga();gv()}
function neuve(){if(on())echange(0);save.car={on:0,n:0,tour:0,sem:0,net:0,cfg:{mod:0,mot:'cum',tune:0,fan:8,rad:0,aux:0,vit:0},libre:{}};echange(1);PROP.carriere();C().sem0=0;keep();ouvre()}
function ouvre(){if(mode!=='menu')toMenu();else show('pick');dessine()}
const $$=v=>Math.round(v).toLocaleString('fr-CA')+' $';
function dessine(){const c=C(),b=$('cara');if(!b)return;
 if(!on()){b.innerHTML='';return}
 const s=save.pr||{},pro=DEB.find(d=>d[0]>c.sem);
 b.innerHTML=s.fail?`<h2>Ta carrière est finie</h2><p>La marge est pleine, on est venu chercher les clés. T'as fait ${c.sem} semaine${c.sem>1?'s':''}.</p><button class="go" data-c="neuve" style="width:100%">Recommence une carrière</button><button class="alt" data-c="libre" style="width:100%;margin-top:8px">Mode libre</button>`
 :`<h2>Semaine ${c.sem+1}</h2><div class="trs" role="img" aria-label="Tour ${c.tour+1} sur ${TOURS}">${[0,1,2].map(i=>`<i class="${i<c.tour?'f':i===c.tour?'a':''}">Tour ${i+1}</i>`).join('')}</div>
 <dl><div><dt>Dans la caisse</dt><dd>${$$(s.cash||0)}</dd></div><div><dt>Cette semaine</dt><dd>${c.net<0?'':'+'}${$$(c.net)}</dd></div><div><dt>Prochain chemin</dt><dd>${LIEUX[lieu()][1]}</dd></div></dl>
 ${pro?`<p>Encore ${pro[0]-c.sem} semaine${pro[0]-c.sem>1?'s':''} pour débarrer : ${pro[1].toLowerCase()}.</p>`:'<p>Tout est débarré. Monte ton truck comme tu veux.</p>'}
 <button class="go" data-c="tour" style="width:100%">Commence le tour ${c.tour+1}</button><div class="row" style="margin-top:8px"><button class="alt" data-c="affaire">Au garage</button><button class="alt" data-c="camion">Mon camion</button></div><button class="alt" data-c="libre" style="width:100%;margin-top:8px;min-height:46px">Mode libre</button>`}
$('carriere').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.c;
 if(a==='tour')tour();else if(a==='affaire')PROP.ouvre('caisse');else if(a==='camion'){$('bgar').click();barre()}else if(a==='libre'){echange(0);pick(save.ch,1);show('pick')}else if(a==='neuve')neuve()});
$('bcar').onclick=()=>{if(!C())neuve();else{if(!on())echange(1);ouvre()}};
/* Mon camion : ce qui est encore barré */
const barreDe=b=>{if(!on())return 0;const p=b.parentElement.id,m=b.dataset;return p==='tune'?(m.t==='2'?6:m.t==='1'?3:0):p==='mods'?(m.m!=='0'?4:0):p==='mots'?(m.m!=='cum'?5:0):p==='fan'?(m.f==='12'?1:0):b.id==='rad'?1:b.id==='ga'||b.id==='gv'?2:0};
const barre=()=>$('garage').querySelectorAll('button').forEach(b=>b.classList.toggle('barre',barreDe(b)>(C()?C().sem:0)));
$('garage').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&on()&&barreDe(b)>C().sem){e.stopPropagation();e.preventDefault();$('gbar').hidden=false;$('gbar').textContent=`Ça se débarre après ta semaine ${barreDe(b)}`;return}$('gbar').hidden=true;setTimeout(barre)},true);
/* ---------- Le tour ---------- */
const fondu=f=>{$('noir').classList.add('on');setTimeout(()=>{f();setTimeout(()=>$('noir').classList.remove('on'),120)},380)};
function tour(){if(PROP.bloque())return;snd.init();document.activeElement&&document.activeElement.blur();cash0=save.pr.cash;fondu(()=>film('f'+lieu(),0,22,conduire))}
function vide(){const z=new T.Matrix4().makeScale(0,0,0);for(let i=0;i<LOGS;i++)trailer.inst.setMatrixAt(i,z);trailer.inst.instanceMatrix.needsUpdate=true;P.logs=0}
/* L'animation : le camion suit le chemin, la caméra change de place */
function film(k,ld,dur,apres){build(k);reset();if(!ld)vide();mode='film';$('menu').hidden=true;$('hud').hidden=true;$('film').hidden=false;$('ftit').textContent=ld?'Chargé, vers le moulin':'Vide, vers le bois';$('fpas').textContent=ld?'Passe au moulin':'Prends le volant';
 const v=ld?15:17,e=W.ents.find(e=>e.kind==='truck'),s=clamp(e?e.s0-(v+14)*8:120,60,W.c.L-dur*v-60);F={s,v,t:0,ld,dur,apres,k:-1,dit:0};filmTick(0);size()}
const L1=[[1,()=>`Toi : Vide au ${kmTxt(P.s)}, j'm'en va charger`],[6,()=>`Radio : 10-4, chargé au ${kmTxt(P.s+190)}, belle rencontre`],[14,()=>'Le chemin secondaire s\'en vient. Là, deux trucks se rencontrent pas : écoute ta radio']],
 L2=[[1,()=>`Toi : Chargé au ${kmTxt(P.s)}, j'descends au moulin`],[7,()=>`Radio : 10-4, vide au ${kmTxt(P.s+170)}`]];
function filmTick(dt){if(!F)return;F.t+=dt;const pont=W.ponts.some(([a,b])=>F.s>a-35&&F.s<b+16);F.v+=clamp((pont?8:F.ld?15:17)-F.v,-dt*3.5,dt*1.2);F.s+=F.v*dt;
 const q=at(W,F.s,2.7),r=at(W,F.s-9,2.7);Object.assign(P,{s:F.s,d:2.7,x:q.x,z:q.z,y:q.y+crown(W.c.half,2.7),H:q.h,Ht:r.h,pitch:q.p,v:F.v,roll:0,vib:.07,bst:.6,rpm:.62+.12*Math.sin(F.t*.5),st:clamp(wrap(at(W,F.s+7,0).h-q.h)*2,-1,1),t:P.t+dt,yt:undefined,run:true,egt:900});P.yt=r.y+crown(W.c.half,2.7);P.spin+=F.v*dt;P.hv=.008*Math.sin(F.s*.9);P.tilt=.012*Math.sin(F.t*1.3);
 for(const e of W.ents){if(e.kind!=='truck'&&e.kind!=='pick')continue;const g=e.s-F.s;if(g<320&&g>-90){e.s-=e.v*dt;const p=at(W,e.s,-2.9);e.g.visible=true;e.g.position.set(p.x,p.y+crown(W.c.half,2.9),p.z);e.g.rotation.order='YXZ';e.g.rotation.set(-p.p,-p.h+PI,0)}else e.g.visible=false}
 F.pf=(F.pf||0)+dt*9;if(F.pf>1&&!W.c.nuit){F.pf=0;const n=dust.find(n=>n.t>=n.L)||dust[0],k=at(W,F.s-13,2.7+(Math.random()-.5)*2.4);n.t=0;n.L=1.6;n.m.visible=true;n.m.position.set(k.x,k.y+.5,k.z);n.v.set(Math.random()-.5,.8,Math.random()-.5);n.a=.3}
 const l=(F.ld?L2:L1)[F.dit];if(l&&F.t>l[0]){F.dit++;$('frad').textContent=l[1]();if(F.dit<3)snd.cb()}
 if(F.t>F.dur)suite()}
function suite(){if(!F||F.fin)return;F.fin=1;fondu(()=>{const a=F.apres;F=null;$('film').hidden=true;$('frad').textContent='';P.v=0;a()})}
$('fpas').onclick=suite;
/* Cinq places de caméra, à peu près 4,5 secondes chacune */
function filmCam(){const k=Math.floor(F.t/4.5)%5,u=F.t-Math.floor(F.t/4.5)*4.5,H=W.c.half,po=cam.aspect<1?1.35:1;if(k!==F.k){F.k=k;F.a=F.s}
 const pt=(s,d,h)=>{const p=at(W,s,d);return[p.x,Math.max(p.y+h,groundH(W,p.x,p.z)+.8),p.z]};let c,l=pt(F.s+(k===1?14:-3),2.7,2.6);
 if(k===0)c=pt(F.a+46,-(H-.6),2.1);else if(k===1)c=pt(F.s-21*po,2.2,6.8);else if(k===2)c=pt(F.s+17*po,-1.6+u*.3,2.6+u*.25);else if(k===3){c=pt(F.a+30,H+7,17);l=pt(F.s,2.7,1)}else{c=pt(F.s+2+u*.6,-3.4*po,1.5);l=pt(F.s-3,2.7,1.7)}
 cam.up.set(0,1,0);cam.position.set(...c);cam.lookAt(...l)}
/* Au chemin secondaire : tu rentres vide, tu vires dans la cour, le nez du bon bord */
let camAv=0;
function conduire(){const c=C(),i=c.n<1?0:[1,0,2,1,2][c.n%5],sd=c.n%2?-1:1;CH['c'+lieu()].te=Object.assign({sd,i},VIR[i]);build('c'+lieu());reset();vide();mode='play';PROP.debut();const s=235,q=at(W,s,0);Object.assign(P,{s,d:0,x:q.x,z:q.z,y:q.y+.05,H:q.h+PI,Ht:q.h+PI,pitch:-q.p,yt:undefined,vire:1,m:1,fil:0,pal:0,coups:0,et:0});inp.jk=0;window.jacB&&jacB();
 const E=W.ents.filter(e=>e.rond);E.forEach(e=>e.sourd=Math.random()<.3);if(E.length&&!E.some(e=>e.sourd))E[Math.random()*E.length|0].sourd=1;else if(E.every(e=>e.sourd))E[0].sourd=0;
 $('bpiv').textContent='Lift en pivot';$('bpiv').setAttribute('aria-pressed',false);camAv=camI;camI=3;$('menu').hidden=true;$('hud').hidden=false;$('bvire').hidden=$('brec').hidden=$('bpiv').hidden=false;cSnap=true;hudStatic();size();say('Une p\'tite virée au bout du chemin. Roule pas trop vite, en 4e, pis regarde comment elle est faite',5)}
function place2(){const s=clamp(P.s,TS0+14,112),co=P.aide?0:Math.max(1,P.coups),h=P.hits,vt=P.vt||0;camI=camAv;fondu(()=>{const q=at(W,s,0);reset();mode='play';Object.assign(P,{s,d:0,x:q.x,z:q.z,y:q.y+.05,H:q.h,Ht:q.h,pitch:q.p,yt:undefined,hits:h,appN:0,virC:co});$('bvire').hidden=$('brec').hidden=$('bpiv').hidden=true;chargeStart();vue();cSnap=true;size()})}
/* Où est le derrière du trailer */
const cul=()=>near(W,P.x-Math.sin(P.Ht)*12.5,P.z+Math.cos(P.Ht)*12.5,46);
/* La vraie passe : de l'air dans la lift, les essieux d'en arrière lèvent, pis la lift devient le point de pivot. Vide, pis tranquille */
$('bpiv').onclick=()=>{if(!P||P.vire!==1)return;if(Math.abs(P.v)>1.6){say('Arrête-toi avant de jouer avec ta lift',1.6);return}P.pv=P.pv?0:1;snd.air();$('bpiv').textContent=P.pv?'Lift en pivot : oui':'Lift en pivot';$('bpiv').setAttribute('aria-pressed',!!P.pv);say(P.pv?'De l\'air dans ta lift : les essieux d\'en arrière lèvent, ton trailer pivote':'Essieux d\'en arrière à terre',2.4)};
$('brec').onclick=()=>{if(!P||P.vire!==1)return;if(Math.abs(P.v)>.6){say('Arrête-toi avant',1.2);return}if(P.hi)range();P.gear=P.gear<0?1:-1;P.sh=.3;snd.clunk();knob()};
 /* étapes : 0 on arrive, 1 on regarde, 3 le trailer est dans le T */
function viree(dt){if(P.vire>1)return;P.vt=(P.vt||0)+dt;const t=W.te,h=at(W,P.s,0).h,a=Math.abs(wrap(P.H-h)),j=Math.abs(wrap(P.Ht-P.H)),v=Math.abs(P.v),k=cul(),de=k?distT(W,k.s,k.d):99,pr=k?t.sd*k.d-W.c.half:0;
 $('brec').textContent=P.gear<0?'Avance':'Reculons';if(P.gear<0&&P.v<-.3){if(!P.rec){P.rec=1;P.coups++}}else if(P.gear>0&&P.v>.3)P.rec=0;
 // le trailer dans le bois, ça force
 if(k&&de>1.2&&Math.abs(k.d)>W.c.half+1.6){P.v*=Math.exp(-dt*1.6);if(msgT<=0&&v>.3)say(P.gear<0?'Ton trailer est dans le bois ! Avance pis reprends-toi':'Ton trailer coupe trop, prends plus large',1.8)}
 if(!P.et&&P.s<t.s+95){P.et=1;say(t.n,3.4);P.h4=4}
 if(P.et<3&&de<0&&pr>t.len-7){P.et=3;P.h4=0}if(P.pv&&P.v>4.2){P.pv=0;$('bpiv').textContent='Lift en pivot';$('bpiv').setAttribute('aria-pressed',false);say('Trop vite avec la lift en pivot, tes essieux sont redescendus',2.2)}
 if(a<.4&&j<.45&&v<.5&&P.s>t.s-6&&P.s<t.s+80&&Math.abs(P.d)<W.c.half+1.5){P.vire=2;P.v=0;P.hold=true;inp.gaz=0;say(P.coups<=1?'Viré du premier coup ! La pelle s\'en vient':`Viré en ${P.coups} coups. La pelle s'en vient`,2.6);place2();return}
 P.h4=(P.h4||0)-dt;if(P.h4>0||msgT>0||P.s>t.s+60)return;P.h4=7;
 say(P.et>=3?a<.5?'T\'as le nez du bon bord. Arrête-toi':`Ton trailer est dans le T ! Avance en braquant à ${t.sd>0?'gauche':'droite'}, le nez vers le moulin`:P.s>t.s+16?`Le T est à ta ${t.sd>0?'gauche':'droite'}. Fais ta loupe : pense à ton trailer, donne-y déjà le bon angle`:P.gear<0?de<0&&pr>4?'C\'est beau, continue jusqu\'au fond du T':'Recule doucement, vise le T avec le derrière du trailer':P.s>t.s-(P.pv?8:14)?'Avance encore, faut que ton trailer dépasse le T':'Arrête, pis recule ton trailer dans le T',3)}
function tick(dt){if(!W.c.car||mode!=='play')return;
 if(P.vire){viree(dt);return}
 if(!P.ch&&P.run){P.rapT=(P.rapT||0)+dt;if(P.t-(P.appT??-99)>40&&P.rapT>22&&msgT<=0&&W.ents.some(e=>e.rond&&!e.done&&e.s>P.s)){P.rapT=0;say('Donne ton km à la radio, qu\'ils se parquent',2.2)}}}
$('bvire').onclick=()=>{if(P&&P.vire===1){P.vire=2;P.v=0;inp.gaz=0;P.aide=1;place2()}};
/* Fin du tour : l'animation jusqu'au moulin, pis les comptes */
function fin(over){const box=$('carfin');box.hidden=true;$('bmenu').textContent=on()?'Ma carrière':'Autre chemin';$('bagain').textContent=on()?'Prochain tour':'Recommence';if(!on()||!W.c.car)return;
 $('bvire').hidden=$('brec').hidden=$('bpiv').hidden=true;if(P.vire)camI=camAv;const c=C(),d=save.pr.cash-cash0,ap=P.appN||0,vise=Math.max(1,Math.round(P.t/60)),E=W.ents.filter(e=>e.rond),so=E.filter(e=>e.sourd).length;cash0=save.pr.cash;c.net+=d;c.n++;c.tour++;let t=over?'':`${P.virC?`<p>${P.virC===1?'T\'as viré du premier coup, comme un vrai.':`T'as viré en ${P.virC} coups.`}</p>`:''}<p>À la radio : ${ap} appel${ap>1?'s':''}. ${ap>=vise?'T\'es à l\'écoute, les gars sont contents de travailler avec toi.':'Donne ton km plus souvent, les autres te voyaient pas venir.'}${so?` ${so} truck${so>1?'s':''} écoutai${so>1?'ent':'t'} pas : ceux-là, tu les vois quand y sont rendus sur toi.`:''}</p>`;
 if(c.tour>=TOURS){c.sem++;c.tour=0;const x=DEB.find(z=>z[0]===c.sem);t+=`<p class="ga">Semaine ${c.sem} finie : ${c.net<0?'':'+'}${$$(c.net)}.${x?` Débarré : ${x[1].toLowerCase()}. Va voir dans « Mon camion ».`:''}</p>`;c.net=0}else t+=`<p>Reste ${TOURS-c.tour} tour${TOURS-c.tour>1?'s':''} pour finir ta semaine.</p>`;
 keep();box.innerHTML=t;box.hidden=false;if(!over&&!P.susp){const k='g'+((c.n-1)%LIEUX.length);fondu(()=>film(k,1,14,()=>{mode='fin';P.v=0;$('menu').hidden=false;show('fin');size()}))}}
const again=$('bagain').onclick;$('bagain').onclick=e=>on()?tour():again(e);
if(on())show('pick');dessine();
return{on,ouvre,dessine,tick,fin,filmTick,filmCam,barre,tour,suite,conduire,neuve,echange,get F(){return F},DEB}})();
