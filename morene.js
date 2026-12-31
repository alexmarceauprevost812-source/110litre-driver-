/* ---------- La morène ----------
   Des chemins sont en morène, d'autres en gravelle. Sec, ça roule pareil. Quand y mouille, la morène devient d'la bouette : chargé, tu sors pus d'la fauche.
   Là, trois affaires : la 2e chargeuse a du bois su' un chemin de gravelle, ou ben tu l'essayes pareil pis a te pousse,
   ou ben y a pas de bois su' la gravelle pis le transport arrête jusqu'à temps que ça sèche.
   save.mor : n le tour, k 0 beau, 1 la spare su' la gravelle, 2 arrêté, 3 y essaye pareil ; a le chemin de gravelle, pl y mouille */
window.MORENE=(()=>{
const MO=[0,5],HI=[3,7],GR=[1,2,4,6];
function voir(n){let m=save.mor;if(m&&m.n===n)return m;const N=8,l=n%N,pl=n>0&&!HI.includes(l)&&(window.PLUIE!=null?PLUIE:Math.random()<(MO.includes(l)?.45:.16));m={n,k:0,pl:pl?1:0};
 if(pl&&MO.includes(l)){const r=window.MORK||(Math.random()<.62?1:2);m.k=r;if(r===1)m.a=GR[Math.random()*GR.length|0];else m.j=1+(Math.random()*3|0)}save.mor=m;keep();return m}
const alt=n=>{const m=save.mor;return m&&m.n===n&&m.k===1?m.a:null},stop=n=>voir(n).k===2,nom=i=>CH['c'+i].nom;
function carte(n){const m=voir(n),l=n%8;if(!m.pl)return MO.includes(l)?'<p>Chemin de morène, mais y fait sec : ça roule ben.</p>':'';
 if(m.k===1)return `<div class="ven"><b>Y mouille, pis c'est d'la morène</b><p>Chargé, tu sortirais pas d'la fauche. La 2e chargeuse est rendue su' la gravelle, y a du bois là : ${nom(m.a)}.</p><button class="alt" data-c="pareil" style="width:100%;min-height:46px">Essaye la morène pareil</button></div>`;
 if(m.k===2)return `<div class="ven"><b>Transport arrêté</b><p>Y mouille, le chemin est en morène, pis y a pas de bois su' la gravelle. On arrête jusqu'à temps que ça sèche.</p><button class="go" data-c="seche" style="width:100%">Attends que ça sèche</button></div>`;
 return m.k===3?'<p>Tu montes dans la morène sous la pluie. Rendu chargé, la chargeuse va te pousser.</p>':'<p>Y mouille, mais le chemin est en gravelle. Ça se fait, vas-y mollo.</p>'}
function choix(a,n){const m=voir(n);if(a==='pareil'){m.k=3;keep();return''}const j=m.j||1;m.k=0;m.pl=0;keep();return `Ça a pris ${j} jour${j>1?'s':''} à sécher. Le chemin est beau, on recommence.`}
/* La météo du tour, sur les trois chemins : vide, secondaire, chargé */
const base={};
function temps(n,l){const m=voir(n);for(const[k,i]of[['c',l],['f',l],['g',n%8]]){const c=CH[k+i],b=base[k+i]=base[k+i]||{sky:c.sky,wet:c.wet||0};c.wet=m.pl&&!c.snow?1:b.wet;c.sky=m.pl&&!c.snow?4:b.sky;if(k==='c')c.mor=MO.includes(i)?1:0}}
return{voir,alt,stop,carte,choix,temps}})();
