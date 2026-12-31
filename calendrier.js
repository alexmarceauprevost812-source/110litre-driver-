/* ---------- Le calendrier ----------
   La carrière suit les vraies saisons : l'hiver reste l'hiver jusqu'au dégel, pis l'été vient après. Un tour sur trois jours à peu près, une semaine par semaine.
   save.car.j0 : le premier lundi, en jours depuis 1970. Le temps de chaque jour est toujours le même pour une date */
window.CALEN=(()=>{
const J=864e5,MO=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],JS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],
 NOM={hiver:'Hiver',degel:'Dégel',ete:'Été',automne:'Automne'},COU={hiver:'#9cc4e4',degel:'#a07a52',ete:'#7fb45a',automne:'#e58a35'},D=n=>new Date(n*J),maj=t=>t[0].toUpperCase()+t.slice(1);
const auj=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/J)},lundi=n=>n-(D(n).getUTCDay()+6)%7;
const C=()=>save.car;
function jour(){const c=C();if(!c)return auj();if(c.j0==null){c.j0=lundi(auj())-(c.sem||0)*7;keep()}return c.j0+(c.sem||0)*7+[0,2,4][Math.min(2,c.tour||0)]}
function saison(n){const d=D(n),k=(d.getUTCMonth()+1)*100+d.getUTCDate();return k>=1201||k<327?'hiver':k<509?'degel':k<915?'ete':'automne'}
/* Le gros du temps d'la chasse, à peu près */
function chasse(n){const d=D(n),k=(d.getUTCMonth()+1)*100+d.getUTCDate();return k>=915&&k<=1031}
const dit=n=>{const d=D(n);return`${JS[d.getUTCDay()]} ${d.getUTCDate()===1?'1er':d.getUTCDate()} ${MO[d.getUTCMonth()]}`};
/* Le ciel du jour. pl : y mouille (MORENE décide) */
function ciel(n,pl){const s=saison(n),r=rngOf(n*13+7);r();const x=r();if(s==='hiver')return x<.36?{sky:5,snow:1}:x<.66?{sky:8,snow:1}:x<.86?{sky:7,snow:1,nuit:1}:{sky:6,snow:2};if(pl)return{sky:4,wet:1};if(s==='automne')return x<.56?{sky:0}:x<.8?{sky:3}:{sky:1,nuit:1};return x<.66?{sky:2}:x<.84?{sky:3}:{sky:1,nuit:1}}
function chaud(n){const m=D(n).getUTCMonth(),r=rngOf(n*7+3);r();const[a,b]=[[-29,-12],[-27,-9],[-17,-3],[-2,8],[5,18],[12,27],[16,31],[14,28],[6,19],[-1,11],[-9,4],[-22,-6]][m];return Math.round(a+(b-a)*r())}
/* Les trois chemins du tour ont la même saison */
function applique(c,n,pl){const k=ciel(n,pl);Object.assign(c,{sky:k.sky,snow:k.snow||0,nuit:k.nuit||0,wet:k.wet||0,suit:0,chas:chasse(n)?1:0,tmp:chaud(n),fum:window.FEU&&C()&&FEU.jour(C().n)==='fum'&&!k.wet?1:0})}
function saute(n){const c=C();if(!c)return;c.j0+=lundi(n)+(lundi(n)<n?7:0)-lundi(jour());save.mor=null;keep()}
function finDegel(){const y=D(jour()).getUTCFullYear();saute(Date.UTC(y,4,9)/J)}
function mois1(){const d=D(jour());saute(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1)/J)}
const TEMPS={5:'Matin frette, ciel rose',8:'Petit jour',7:'De nuit, y neige un peu',6:'Tempête de neige',4:'Y mouille',0:'Beau, au coucher du soleil',3:'Brume',1:'De nuit',2:'Beau pis clair'};
function ligne(){const n=jour();return`${maj(dit(n))}, ${NOM[saison(n)].toLowerCase()}`}
/* L'écran du garage */
function ecran(){const n=jour(),d=D(n),y=d.getUTCFullYear(),m=d.getUTCMonth(),n1=Date.UTC(y,m,1)/J,nb=new Date(Date.UTC(y,m+1,0)).getUTCDate(),v=(D(n1).getUTCDay()+6)%7,s=saison(n),car=!!C(),l=lundi(n),pl=car&&window.MORENE&&save.mor&&save.mor.n===C().n?save.mor.pl:0;
 let g='';for(const x of['L','M','M','J','V','S','D'])g+=`<b>${x}</b>`;for(let i=0;i<v;i++)g+='<i></i>';for(let i=1;i<=nb;i++){const k=n1+i-1,t=car&&k>=l&&k<l+7&&[0,2,4].includes(k-l);g+=`<i class="${k===n?'auj':''}${t?' to':''}${car&&k<n&&t?' fa':''}" style="--s:${COU[saison(k)]}"${k===n?' aria-current="date"':''}>${i}</i>`}
 const an=MO.map((x,i)=>`<i class="${i===m?'auj':''}" style="--s:${COU[saison(Date.UTC(y,i,15)/J)]}">${maj(x).slice(0,x==='juillet'||x==='juin'?4:3)}</i>`).join('');
 return`<h2>${maj(MO[m])} ${y}</h2><p>${maj(dit(n))}. ${NOM[s]}, ${TEMPS[ciel(n,pl).sky].toLowerCase()}, ${chaud(n)} °C.</p><div class="cal" role="img" aria-label="${maj(MO[m])} ${y}, on est le ${dit(n)}">${g}</div><div class="caa" role="img" aria-label="Les saisons de l'année">${an}</div>
 <p class="cl">${Object.keys(NOM).map(k=>`<span style="--s:${COU[k]}">${NOM[k]}</span>`).join('')}</p>
 <p>${s==='hiver'?'Le chemin est gelé dur, y a de la neige jusqu\'au dégel, vers la fin mars.':s==='degel'?'Le chemin est mou, le transport est arrêté jusqu\'au 9 mai.':s==='ete'?'Pus de neige avant décembre. Guette la chaleur de tes pneus pis la pluie sur la morène.':'Les mélèzes sont jaunes, y mouille plus souvent. La neige arrive au 1er décembre.'}${s==='automne'?chasse(n)?' <b>C\'est l\'temps d\'la chasse : surveille les pickups, y en a gros qui ont pas d\'CB.</b>':' Le temps d\'la chasse va du 15 septembre à la fin octobre.':''}</p>
 ${car?`<p>Les cases marquées, c'est tes trois tours de la semaine.</p><button class="alt" data-cal="mois" style="width:100%;min-height:46px">Passe au mois suivant</button>`:'<p>Commence une carrière, pis tes chemins vont suivre le calendrier.</p>'}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cal]');if(!b)return;if(b.dataset.cal==='mois')mois1();else if(b.dataset.cal==='voir'){PROP.ouvre('calendrier');return}PROP.ouvre('calendrier')});
const attend=()=>{const c=C();if(c){c.j0+=7;keep()}};
return{attend,temp:()=>chaud(jour()),chasse,jour,saison,ciel,applique,finDegel,ligne,ecran,dit,degel:()=>saison(jour())==='degel',hiver:()=>saison(jour())==='hiver',automne:()=>saison(jour())==='automne'}})();
