/* ---------- En attendant d'être chargé ----------
   Débarque : serre tes roues, vérifie tes pneus, lave tes vitres. Les vitres se salissent pour vrai : save.sale, 0 propre, 1 plein de bouette ; save.salL pour les lumières.
   À sec, ça paraît presque pas. Quand y mouille pis que t'en suis un de proche, c'est l'enfer */
window.CORV=(()=>{
const box=$('corv'),bd=$('bdeb'),B=[...box.children],K=['roues','pneus','vitres','lumieres'],D={roues:4.6,pneus:4.2,vitres:4.6,lumieres:3.8};let fin=0,ouv=0,o=null,der=null;
const la=()=>P&&mode==='play'&&V===CAMION&&!P.over&&!P.clos&&(P.ch&&!P.ch.fini||P.dc)&&Math.abs(P.v)<.3,
// arrêté n'importe où : tu peux toujours laver
lave=()=>P&&mode==='play'&&V===CAMION&&!P.over&&!P.clos&&!P.vire&&!P.arr&&!P.tp&&!P.pou&&!P.rde&&!P.ch&&!P.dc&&!(P.chn&&P.chn.k<4)&&Math.abs(P.v)<.25&&!inp.gaz,peut=k=>k==='vitres'?(save.sale||0)>.12||(save.salC||0)>.28:k==='lumieres'?(save.salL||0)>.12:la();
// la saleté dans la vitre
const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d'),tx=new T.CanvasTexture(cv),vit=new T.Mesh(new T.PlaneGeometry(4.6,2.3),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,fog:false,opacity:0}));vit.position.set(-.1,3.35,-4.25);vit.renderOrder=5;vit.visible=false;truck.g.add(vit);let teinte='';
function dessine(){const t=W.c.snow?'222,228,234':W.c.wet?'112,92,72':'158,134,108';if(t===teinte)return;teinte=t;let r=7;const a=()=>(r=(r*16807)%2147483647)/2147483647,w=cv.width,h=cv.height;g.clearRect(0,0,w,h);g.fillStyle=`rgba(${t},.55)`;g.fillRect(0,0,w,h);for(let i=0;i<1100;i++){const x=a()*w,y=a()*h,s=.6+a()*a()*7;g.fillStyle=`rgba(${t},${.3+a()*.6})`;g.beginPath();g.ellipse(x,y,s*(.7+a()*.5),s,a()*3,0,7);g.fill()}
 // le tour des wipers reste plus propre
 g.globalCompositeOperation='destination-out';for(const x of[.3,.72]){const q=g.createRadialGradient(w*x,h*1.02,h*.1,w*x,h*1.02,h*.86);q.addColorStop(0,'rgba(0,0,0,.3)');q.addColorStop(.92,'rgba(0,0,0,.24)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.beginPath();g.arc(w*x,h*1.02,h*.86,0,7);g.fill()}g.globalCompositeOperation='source-over';
 // des mottes pis des coulisses fraîches par-dessus
 for(let i=0;i<340;i++){const x=a()*w,y=a()*h,z=2+a()*a()*13;g.fillStyle=`rgba(${t},${.55+a()*.4})`;g.beginPath();g.ellipse(x,y,z,z*(.7+a()*.6),a()*3,0,7);g.fill();if(i%3===0)g.fillRect(x-z*.22,y,z*.44,z*2+a()*46)}tx.needsUpdate=true}
function lance(k){if(!(la()||lave())||o)return;o={k,t:0,n:0,P};ouv=0;P.fait2=P.fait2||{};say({roues:'Tu prends ta clé à roues pis tu fais le tour',pneus:'Tu donnes un coup de pied dans chaque pneu',vitres:'Un coup d\'squeegee dans l\'pare-brise, pis les miroirs',lumieres:'Tu passes la guenille sur tes lumières'}[k],2.6)}
function finit(){const k=o.k;o=null;fin=2.6;P.fait2[k]=1;if(k!=='pneus'||P.fait2.roues)P.net=(P.net||0)+1;
 if(k==='roues'){const n=P.roue<.2?0:1+(P.roue*7|0);P.roue=0;P.wob=0;save.roue=0;keep();say(n?`${n} nut${n>1?'s':''} de slaque, resserrée${n>1?'s':''}. T'es correct`:'Tes nuts ont pas bougé, tout est serré',3)}
 else if(k==='pneus'){if(P.fl&&!P.fl.vu)PNEU.regarde();else if(P.fl)say('T\'as encore ton flat. Lève l\'essieu avec ta chaîne quand t\'es attaché',3);else if(P.flS){P.flS=0;say('Y en avait un qui perdait de l\'air ! Tu l\'as soufflé, t\'as sauvé un flat',3.4)}else say('Tes pneus sont ben durs, 120 livres à frette. Pas de flat',2.6)}
 else if(k==='lumieres'){save.salL=0;keep();say('Tes lumières éclairent comme du monde',2.6)}
 else{save.sale=0;keep();say('Tes vitres sont propres, tu vois clair',2.6)}}
function tick(dt){if(P!==der){der=P;o=null;ouv=0;P&&(P.fait2={})}if(!P||!W)return;fin-=dt;
 if(mode==='play'&&V===CAMION&&Math.abs(P.v)>2){const gr=W.ents.reduce((n,e)=>e.kind==='devant'&&e.on!==0&&!e.done&&e.s>P.s&&e.s-P.s<n?e.s-P.s:n,999),pr=clamp((85-gr)/55,0,1),x=Math.min(1,Math.abs(P.v)/12)*dt*(W.c.wet?1/260+pr/38:W.c.snow?1/420+pr/75:1/1500+pr/260);save.sale=Math.min(1,(save.sale||0)+x);save.salL=Math.min(1,(save.salL||0)+x*.8);
  // un truck que tu rencontres sous la pluie : splash
  if(W.c.wet||W.c.snow)for(const e of W.ents)if(e.kind==='truck'&&!e.spl&&!e.done&&Math.abs(e.s-P.s)<7){e.spl=1;save.sale=Math.min(1,save.sale+.16);save.salL=Math.min(1,save.salL+.1);P.spl=1}
  P.salM=(P.salM||0)-dt;if(P.salM<=0&&msgT<=0){if(pr>.4&&W.c.wet&&save.sale>.3){P.salM=26;say('Y t\'envoie toute sa bouette dans l\'pare-brise ! Slaque, laisse-toi de la place',3)}else if(save.sale>.72){P.salM=45;say('Tu vois pus rien. Arrête à bonne place pis lave tes vitres',3)}else if(save.salL>.7&&W.c.nuit){P.salM=45;say('Tes lumières sont pleines de marde. Arrête pis lave-les',3)}}
  P.saT=(P.saT||0)+dt;if(P.saT>12){P.saT=0;keep()}}
 const dans=mode==='play'&&V===CAMION&&!o&&(cabine.visible||poste.visible),s=save.sale||0,a=dans&&s>.12?Math.min(1,(s-.08)*1.1):0;if(a)dessine();vit.visible=a>0;vit.material.opacity=a;
 if(o){if(o.P!==P||Math.abs(P.v)>.6||mode!=='play'){o=null}else{o.t+=dt;const c=Math.floor(o.t/.8);if(c>o.n){o.n=c;o.k==='roues'?snd.clunk():o.k==='pneus'?snd.thud(.22):snd.air&&c===1&&snd.air()}if(o.k==='vitres')save.sale=Math.max(0,(save.sale||0)-dt*.4);if(o.k==='lumieres')save.salL=Math.max(0,(save.salL||0)-dt*.4);if(o.t>D[o.k])finit()}}
 const v=!o&&(la()||lave()),r=v?K.filter(k=>peut(k)&&(k==='vitres'||k==='lumieres'||!P.fait2[k])):[];if(!r.length)ouv=0;if(bd.hidden===!!r.length)bd.hidden=!r.length;bd.setAttribute('aria-pressed',!!ouv);if(box.hidden===!!ouv)box.hidden=!ouv;B.forEach((b,i)=>{const h=!r.includes(K[i]);if(b.hidden!==h)b.hidden=h})}
/* On va voir ça de proche */
const VU={roues:[[-5.6,2.3,3,0,.8,5.4],[-5.2,1.9,13.4,-.6,.7,11]],pneus:[[5.2,1.9,14.6,.6,.7,11.4],[5.4,2.1,2.6,.4,.7,5.6]],vitres:[[-4.6,3.4,-9.6,0,2.7,-3.6],[4.4,3.4,-9.4,0,2.7,-3.6]],lumieres:[[-3.4,1.9,-11,-.4,1.2,-6.6],[3.4,1.9,-11,.4,1.2,-6.6]]},pc=new T.Vector3(),pl=new T.Vector3();
function camera(){if(!o)return false;const[x,y]=VU[o.k],k=ss(o.t/D[o.k]),p=cam.aspect<1?1.4:1,c=x.map((q,i)=>mix(q,y[i],k)),h=(o.k==='vitres'||o.k==='lumieres'?truck:trailer).g;h.localToWorld(pc.set(c[0]*p,c[1],c[2]));h.localToWorld(pl.set(c[3],c[4],c[5]));pc.y=Math.max(pc.y,groundH(W,pc.x,pc.z)+1);cam.up.set(0,1,0);cam.position.copy(pc);cam.lookAt(pl);cSnap=true;return true}
bd.onclick=()=>{ouv=ouv?0:1};B.forEach((b,i)=>b.onclick=()=>lance(K[i]));
return{tick,camera,lance,occupe:()=>!!o||fin>0}})();
