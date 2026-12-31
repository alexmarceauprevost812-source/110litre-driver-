/* ---------- La morène ----------
   Des chemins sont en morène, d'autres en gravelle. Sec, ça roule pareil. Quand y mouille, la morène devient d'la bouette : chargé, tu sors pus d'la fauche.
   Là, trois affaires : la 2e chargeuse a du bois su' un chemin de gravelle, ou ben tu l'essayes pareil pis a te pousse,
   ou ben y a pas de bois su' la gravelle pis le transport arrête jusqu'à temps que ça sèche.
   save.mor : n le tour, k 0 beau, 1 la spare su' la gravelle, 2 arrêté, 3 y essaye pareil ; a le chemin de gravelle, pl y mouille */
window.MORENE=(()=>{
const MO=[0,5],GR=[1,2,3,4,6,7];
function voir(n){let m=save.mor;if(m&&m.n===n)return m;if(CALEN.degel()){m={n,k:4,pl:0};save.mor=m;keep();return m}const N=8,l=n%N,au=CALEN.automne(),pl=!CALEN.hiver()&&(window.PLUIE!=null?PLUIE:n>0&&Math.random()<(MO.includes(l)?.45:.16)+(au?.08:0));m={n,k:0,pl:pl?1:0};
 if(pl&&MO.includes(l)){const r=window.MORK||(Math.random()<.62?1:2);m.k=r;if(r===1)m.a=GR[Math.random()*GR.length|0];else m.j=1+(Math.random()*3|0)}save.mor=m;keep();return m}
const alt=n=>{const m=save.mor;return m&&m.n===n&&m.k===1?m.a:null},stop=n=>{const k=voir(n).k;return k===2||k===4},nom=i=>CH['c'+i].nom;
function carte(n){const m=voir(n),l=n%8;if(m.k===4)return `<div class="ven"><b>C'est l'dégel</b><p>Le chemin est mou jusque dans l'fond. Le transport arrête, comme à chaque printemps, jusqu'au 9 mai.</p><button class="go" data-c="seche" style="width:100%">Attends la fin du dégel</button></div>`;if(CALEN.hiver())return MO.includes(l)?'<p>La morène est gelée dur, ça roule comme sur la gravelle.</p>':'';if(!m.pl)return MO.includes(l)?'<p>Chemin de morène, mais y fait sec : ça roule ben.</p>':'';
 if(m.k===1)return `<div class="ven"><b>Y mouille, pis c'est d'la morène</b><p>Chargé, tu sortirais pas d'la fauche. La 2e chargeuse est rendue su' la gravelle, y a du bois là : ${nom(m.a)}.</p><button class="alt" data-c="pareil" style="width:100%;min-height:46px">Essaye la morène pareil</button></div>`;
 if(m.k===2)return `<div class="ven"><b>Transport arrêté</b><p>Y mouille, le chemin est en morène, pis y a pas de bois su' la gravelle. On arrête jusqu'à temps que ça sèche.</p><button class="go" data-c="seche" style="width:100%">Attends que ça sèche</button></div>`;
 return m.k===3?'<p>Tu montes dans la morène sous la pluie. Rendu chargé, la chargeuse va te pousser.</p>':'<p>Y mouille, mais le chemin est en gravelle. Ça se fait, vas-y mollo.</p>'}
function choix(a,n){const m=voir(n);if(a==='pareil'){m.k=3;keep();return''}if(m.k===4){CALEN.finDegel();return'Le dégel est fini, le chemin est dur. On recommence.'}const j=m.j||1;m.k=0;m.pl=0;keep();return `Ça a pris ${j} jour${j>1?'s':''} à sécher. Le chemin est beau, on recommence.`}
/* La météo du tour, sur les trois chemins : vide, secondaire, chargé */
function temps(n,l){const m=voir(n),j=CALEN.jour();for(const[k,i]of[['c',l],['f',l],['g',n%8]]){const c=CH[k+i];CALEN.applique(c,j,m.pl);if(k==='c')c.mor=MO.includes(i)?1:0}}
/* Les pneus se remplissent de bouette en roulant : dans une côte, ça pogne pus. Débarque pis gratte-les. P.mbo : 0 propre, 1 plein */
const b=$('bbou'),ET=[['Débarque, gratte tes pneus','T\'as ta barre de fer. Y en a pas loin d\'un pied dans chaque'],['Gratte les roues du truck','La bouette tombe par galettes'],['Gratte entre tes duals','Y avait une roche de pognée là-dedans, une chance'],['Embarque, décolle doucement','Tes pneus sont propres. Monte ça drette là, avant qu\'y se remplissent']];
const mou=()=>!!(W.c.mor&&W.c.wet),cote=()=>at(W,P.s+3,0).p>.042;
function tick(dt){const ok=P&&mode==='play'&&V===CAMION&&mou()&&!P.vire&&!P.arr&&!P.ch&&!P.over&&!P.clos&&!P.cal;if(!ok||!P.boP){if(!b.hidden)b.hidden=true}if(!ok)return;const v=Math.abs(P.v);
 P.mbo=Math.min(1,(P.mbo||0)+v*dt/430);if(P.mbo>.45&&!P.boA){P.boA=1;say('Tes pneus se remplissent de bouette. Dans une côte, ça pognera pus',3.2)}
 if(P.mbo>.3&&v>3){P.boT=(P.boT||0)+dt*(1+P.mbo*3);if(P.boT>1){P.boT=0;const n=boucane(P.x-Math.sin(P.Ht)*8+(Math.random()-.5)*2.4,P.y+.5,P.z+Math.cos(P.Ht)*8,.35);if(n)n.m.material.color.set('#4d3823')}}
 if(!P.boP&&P.mbo>.5&&cote()&&P.v<.35&&P.gear>=0&&!P.pou){P.boP=1;P.boI=0;P.v=0;P.hold=true;P.pris=0;P.priT=0;snd.grind();b.textContent=ET[0][0];b.hidden=false;say('T\'es pas capable de monter : tes pneus sont pleins de bouette, ça vire dans l\'beurre',4.5)}
 if(P.boP){P.pris=0;P.v=0;P.hold=true}}
function force(a,g,gz){if(!mou()||P.cal||P.vire||P.arr||P.pou)return a;if(P.boP)return 0;if(P.mbo>.5&&cote()&&g>0){if(gz&&P.v<4&&P.v>.2&&(P.boS=(P.boS||0)+1)%9===0){P.vib=Math.max(P.vib,.2);boucane(P.x+Math.sin(P.H)*1,P.y+.5,P.z-Math.cos(P.H)*1,.3)?.m.material.color.set('#4d3823')}return P.v>.1?Math.min(a,-1.05):0}return a}
b.onclick=()=>{if(!P||!P.boP)return;const m=ET[P.boI][1];P.t+=14;snd.thud(.25);say(m,2.8);if(++P.boI<ET.length){b.textContent=ET[P.boI][0];return}P.boP=0;P.mbo=0;P.boA=0;P.lib=P.s;P.libM=1;P.boN=(P.boN||0)+1;b.hidden=true};
const pc=new T.Vector3(),pl=new T.Vector3();
function camera(){if(!P||!P.boP||!P.boI)return false;const w=cam.aspect<1?1.4:1,d=P.boI===1,h=(d?truck:trailer).g;h.localToWorld(pc.set(5*w,1.8,d?-5:14));h.localToWorld(pl.set(1,.6,d?0:9.5));pc.y=Math.max(pc.y,groundH(W,pc.x,pc.z)+1);cam.up.set(0,1,0);cam.position.copy(pc);cam.lookAt(pl);cSnap=true;return true}
return{voir,alt,stop,carte,choix,temps,tick,force,camera}})();
