/* ---------- Ton 2e camion ----------
   Ça prend l'argent, pis le moulin qui veut : c'est lui qui a l'dernier mot. Y regarde ton dossier (save.pr.doss, 0 à 100).
   save.pr.fl : tes autres trucks. i le modèle, no son numéro, et son état, men et reste les paiements, ch ses chauffeurs, br la semaine perdue au garage */
window.FLOTTE=(()=>{
const S=()=>save.pr,MISE=.15,COUSSIN=5000,MAX=3,$$=v=>(v<0?'−':'')+espace(Math.abs(Math.round(v)))+' $',som=(l,f)=>l.reduce((n,x)=>n+f(x),0),mens=v=>{const i=PRIX.taux/12;return v*i/(1-Math.pow(1+i,-PRIX.mois))};
/* Du monde inventé. v : combien de tours, d : comment y magane le truck, s : sa paye par semaine */
const GENS=[['Réjean','30 ans de bois. Prend son temps, brise rien',.95,.65,2450],['Steeve','Vite en maudit, mais y passe dans tous les trous',1.06,1.5,2350],['Nancy','Conduite douce, jamais un avis',1,.75,2500],['Ti-Guy','Y conte des jokes au CB à journée longue',.96,1,2250],['Kevin','Y commence. Y apprend, y coûte moins cher',.85,1.25,1950],['Johanne','Toujours à l\'heure, truck propre',1.01,.85,2450],['Sylvain','Bon chauffeur quand y est pas à pêche',.93,.95,2250],['Mario','Ancien mécano, y répare en chemin',.97,.7,2500],['Karine','Elle recule un trailer les yeux fermés',1.03,.9,2450],['Gaétan','Y force son moteur dans les côtes',1,1.35,2250]];
const G=k=>GENS[k],liste=()=>S().fl||(S().fl=[]),mise=c=>(c.p+PRIX.trailer)*MISE,doss=()=>S().doss==null?60:S().doss,sem=()=>Math.floor(S().sem+.01);
let sur='',ou=null;
/* Le dossier bouge à chaque tour que tu fais toi-même */
function dossier(o){const s=S();s.doss=clamp(doss()+(o.susp?-25:o.vir?-18:-Math.min(12,o.avis*4)+(o.avis?0:o.bon?9:6)),0,100)}
/* Tu demandes, pis la réponse prend 2 à 3 semaines. Le moulin regarde surtout s'y aurait trop de trucks dans sa flotte. s.mf : combien y en a, sur PLEIN */
const PLEIN=16,flot=()=>{const s=S();if(s.mf==null||s.mfS!==sem()){s.mf=clamp((s.mf==null?14:s.mf)+(Math.random()<.42?-1:Math.random()<.5?1:0),11,PLEIN+1);s.mfS=sem();keep()}return s.mf};
function demande(){const s=S();if(s.mo2===1||s.moD)return;s.moD=s.sem+2+Math.random();s.moT='';s.moN=0;keep()}
function repond(){const s=S();if(!s||!s.moD||s.sem<s.moD)return;s.moD=0;s.moN=1;const f=flot();let t;
 if(f>=PLEIN){s.mo2=0;t=`« On a ${f} trucks pour ${PLEIN} places. Un de plus, tout l'monde attendrait dans la cour. Pas pour astheure. »`}
 else if(doss()<70){s.mo2=0;t='« Y a d\'la place, mais ton dossier est pas assez propre. T\'as trop d\'avis. Roule comme du monde pis redemande. »'}
 else if(liste().length&&som(liste(),x=>x.et)/liste().length<35){s.mo2=0;t='« Tes trucks font dur. Remets ceux que t\'as en ordre avant d\'en mettre un autre. »'}
 else{s.mo2=1;s.mf=f+1;t=`« Oui. On a ${f} trucks pour ${PLEIN} places, pis ton dossier est beau. On t'en prend un autre. »`}
 s.moT=t;keep()}
function achete(i){const s=S(),c=PRIX.camions[i],m=mise(c);if(s.mo2!==1||s.cash<m+COUSSIN||liste().length>=MAX)return;s.cash-=m;const nos=[112,208,317,404,421,533,612,718,845,907].filter(n=>String(n)!==String(save.num)&&!s.fl.some(x=>x.no===n));s.fl.push({i,no:nos[Math.random()*nos.length|0],et:(c.e[0]+c.e[1])/2,men:mens((c.p+PRIX.trailer)*(1-MISE)),reste:Math.round(PRIX.mois*52/12),ch:[],br:0,tot:0,der:null});s.mo2=0;s.moT='';keep()}
const pris=()=>new Set(liste().flatMap(x=>x.ch)),valeur=x=>{const c=PRIX.camions[x.i];return(c.p*(.35+.4*x.et/100)+PRIX.trailer*.6)-x.men*x.reste*12/52*.82},ordre=x=>Math.max(0,Math.round((85-x.et)*430));
/* Chaque tour que tu fais, tes autres trucks roulent aussi */
function roule(n){repond();const s=S(),r=s.r,L=[];if(!s.fl||!s.fl.length)return L;const tx=r.diesel/PRIX.taxes;
 for(const x of s.fl){const g=x.ch.map(G),fixe=(PRIX.assurance+PRIX.plaque)/52*n,men=x.reste>0?x.men*12/52*Math.min(n,x.reste):0;let net=-fixe-men,t='';
  if(!g.length)t='parké, pas de chauffeur';else{const v=som(g,a=>a[2])/2,d=som(g,a=>a[3])/g.length;let tours=PRIX.voy*n*v*(.86+Math.random()*.1);const ch=som(g,a=>a[4])*n;
   if(x.br){tours*=.45;x.br=0}
   const pBris=n*(.05+Math.pow((100-x.et)/100,2)*.34)*d;let bris=0;if(Math.random()<pBris){const B=[['un flat',430],['un alternateur',620],['un joint de driveline',380],['un turbo',4300],['une clutch',4900],['un différentiel',7200]],q=B[Math.min(5,Math.random()*(x.et<45?6:x.et<65?5:3)|0)];bris=q[1];x.br=bris>2000?1:0;t=q[0]}
   net+=tours*(r.tour*(.93+Math.random()*.06)-r.litres*tx*(.95+.07*d))-ch-bris-170*n;x.et=clamp(x.et-n*1.05*d,5,100);if(!t)t=`${tours.toFixed(1).replace('.',',')} tours`}
  x.reste=Math.max(0,x.reste-n);x.tot+=net;x.der=net;x.dt=t;s.cash+=net;L.push([`Truck ${x.no}, ${t}`,net])}
 if(s.cash<PRIX.marge)s.fail=1;return L}
/* L'onglet au garage */
const bt=(a,k,t,c='alt',dis)=>`<button class="${c} pl" data-f="${a}" data-v="${k}"${dis?' disabled':''}>${t}</button>`;
function ecran(){repond();const s=S(),L=liste(),d=Math.round(doss()),dm=Math.min(...PRIX.camions.map(mise))+COUSSIN,at=s.moD?Math.max(1,Math.ceil(s.moD-s.sem)):0;s.moN=0;
 if(ou!=null&&L[ou]){const x=L[ou],p=pris();return`<h2>Un chauffeur pour le ${x.no}</h2><p>Un truck roule à deux chauffeurs. Avec un seul, y fait la moitié des tours.</p>${GENS.map((g,k)=>p.has(k)?'':`<button class="ca" data-f="engage" data-v="${k}"><b>${g[0]}, ${$$(g[4])} par semaine</b><span>${g[1]}.</span></button>`).join('')}${bt('retour',0,'Retour')}`}
 return`${L.map((x,n)=>{const c=PRIX.camions[x.i],v=valeur(x);return`<div class="pc" style="--a:#ff9a4c"><div class="ti"><b>Truck ${x.no}<small style="display:block;font-weight:400;opacity:.75">${c.n}</small></b><span class="${x.et<35?'neg':''}">${Math.round(x.et)} %</span></div><div class="et"><i style="transform:scaleX(${(x.et/100).toFixed(3)});background:${x.et<35?'#ff6a4c':'#7fc77a'}"></i></div>
  <p>${x.ch.length?x.ch.map(k=>G(k)[0]).join(' pis '):'Parké, y a pas de chauffeur'}. ${x.der==null?'':`Dernier tour : ${x.dt}, ${x.der>=0?'+':''}${$$(x.der)}. `}En tout : ${x.tot>=0?'+':''}${$$(x.tot)}.</p><p>${x.reste>0?`${$$(x.men)} par mois, encore ${Math.ceil(x.reste*12/52)} mois.`:'Payé au complet.'}</p>
  ${x.ch.map(k=>bt('renvoie',n+'-'+k,sur==='r'+n+'-'+k?`Sûr ? Pèse encore pour laisser partir ${G(k)[0]}`:`Laisse partir ${G(k)[0]}`)).join('')}${x.ch.length<2?bt('cherche',n,`Trouve ${x.ch.length?'un 2e':'un'} chauffeur`,'go'):''}${ordre(x)>2000?bt('ordre',n,`Remets-le en ordre, ${$$(ordre(x))}`,'alt',s.cash<ordre(x)):''}${bt('vend',n,sur==='v'+n?`Sûr ? ${v>=0?`Tu reçois ${$$(v)}`:`Ça te coûte ${$$(-v)}`}`:'Vends-le')}</div>`}).join('')}
 <h3>${L.length>=MAX?'Ta cour est pleine':`Un ${L.length+2}e camion`}</h3>${L.length>=MAX?`<p>${MAX+1} trucks, c'est assez de trouble de même.</p>`:`<p>Ça prend deux affaires : l'argent, pis le moulin qui veut.</p>
 <dl><div><dt>Dans la caisse</dt><dd class="${s.cash>=dm?'':'neg'}">${$$(s.cash)}</dd></div><div><dt>Y faut au moins</dt><dd>${$$(dm)}</dd></div><div><dt>Ton dossier, y veulent 70</dt><dd class="${d<70?'neg':''}">${d} sur 100</dd></div><div><dt>Trucks au moulin</dt><dd class="${flot()>=PLEIN?'neg':''}">${flot()} sur ${PLEIN}</dd></div></dl>
 ${s.moT?`<p class="${s.mo2===1?'ga':'al'}">Le moulin : ${s.moT}</p>`:''}
 ${s.mo2===1?PRIX.camions.map((c,i)=>{const m=mise(c),ok=s.cash>=m+COUSSIN;return`<button class="ca" data-f="achete" data-v="${i}"${ok?'':' disabled style="opacity:.5"'}><b>${c.n}, ${$$(m)} comptant</b><span>${c.d}. Après, ${$$(mens((c.p+PRIX.trailer)*(1-MISE)))} par mois.${ok?'':` Y te manque ${$$(m+COUSSIN-s.cash)}.`}</span></button>`}).join(''):s.cash<dm&&!s.moD?bt('rien',0,'Pas assez d\'argent pour demander','alt',1):s.moD?`<p class="al">Ta demande est faite. Le moulin répond dans environ ${at} semaine${at>1?'s':''}.</p>`:bt('demande',0,s.moT?'Redemande au moulin':'Demande au moulin','go')+'<p>La réponse prend 2 à 3 semaines. Le moulin regarde surtout s\'y aurait trop de trucks dans sa flotte.</p>'}
 <p class="pt">Mise de fonds de 15 %, ${$$(COUSSIN)} de coussin, payes des chauffeurs pis dossier : chiffres du jeu.</p>`}`}
function clic(a,k){const s=S(),L=liste();let x='';
 if(a==='demande')demande();else if(a==='achete'){const n=L.length;achete(+k);if(L.length>n)ou=n}else if(a==='cherche')ou=+k;else if(a==='retour')ou=null;
 else if(a==='engage'){const t=L[ou];if(t&&t.ch.length<2&&!pris().has(+k)){t.ch.push(+k);keep()}if(!t||t.ch.length>=2)ou=null}
 else if(a==='renvoie'){if(sur==='r'+k){const[n,g]=k.split('-').map(Number);L[n].ch=L[n].ch.filter(y=>y!==g);keep()}else x='r'+k}
 else if(a==='ordre'){const t=L[+k],c=ordre(t);if(s.cash>=c){s.cash-=c;t.et=85;keep()}}
 else if(a==='vend'){if(sur==='v'+k){const v=valeur(L[+k]);if(s.cash+v>PRIX.marge){s.cash+=v;L.splice(+k,1);keep()}}else x='v'+k}
 sur=x}
/* À la radio, des fois c'est un de tes gars */
function gars(){const l=S()&&S().on?(S().fl||[]).filter(x=>x.ch.length):[];if(!l.length)return null;const x=l[Math.random()*l.length|0],g=G(x.ch[Math.random()*x.ch.length|0]),T=[`Salut boss ! Ton ${x.no} va ben, j'm'en va charger`,x.et<40?'Boss, le truck commence à faire dur. Faudrait l\'mettre en ordre':'Boss, y roule numéro un, ton truck','Boss, chus deuxième en ligne au moulin','J\'ai graissé vendredi, boss. Oublie pas l\'tien'];return[g[0],T[Math.random()*T.length|0]]}
const nouvelle=()=>{repond();const s=S();return s&&s.moN?s.moT:''};
const resume=()=>{const l=S()&&S().fl||[];return l.length?`${l.length+1} trucks. Tes gars : ${som(l,x=>x.der||0)>=0?'+':''}${$$(som(l,x=>x.der||0))} au dernier tour`:''};
return{nouvelle,ecran,clic,roule,dossier,gars,resume,demande,peut:()=>{const s=S();return!!(s&&s.on&&(s.fl||[]).length<MAX&&s.mo2!==1&&!s.moD&&!s.moN&&doss()>=70&&s.cash>=Math.min(...PRIX.camions.map(mise))+COUSSIN)}}})();
