/* ---------- La côte à loader ----------
   À des places, c'est trop à pic : chargé, ton camion est pas assez fort. Le loader attend en bas, y te dit de prendre ta 1re ou ta 1 haute, pis y te pousse jusqu'en haut.
   c.cal : combien y en a dans l'chemin. W.cal : a en bas, b en haut. P.cal : z la côte, k 1 y te parle pis y s'place, 2 y pousse, 3 y se tasse */
window.CALO=(()=>{
const LON=78,PE=.142,AR=20.6,dit=(t,d=3.2)=>{const e=$('cb');e.textContent='Loader : '+t;e.classList.add('on');cbT=d+1;snd.cb();window.CAR&&CAR.VX.dit(t,.82,1.05)};
/* Appelé par makeWorldPath : trouve les boutes drettes, bâtit la côte, pis monte le terrain pareil */
function monte(c,p,ponts,parcs){if(!c.cal)return null;const st=c.step,n=p.length,fin=Math.min(n-2,c.L/st-90/st|0),B=[];let a=0;for(let i=1;i<fin;i++){if(Math.abs(p[i].k)>.0016){if((i-a)*st>=175&&a*st>300)B.push([a,i]);a=i+1}}if((fin-a)*st>=175&&a*st>300)B.push([a,fin]);
 const Z=B.sort((x,y)=>(y[1]-y[0])-(x[1]-x[0])).slice(0,c.cal).sort((x,y)=>x[0]-y[0]).map(([x,y])=>{const m=(x+y)/2*st+14;return{a:Math.round(m-LON/2),b:Math.round(m+LON/2)}});if(!Z.length)return null;
 for(const z of Z){for(let i=ponts.length-1;i>=0;i--)if(ponts[i][1]>z.a-90&&ponts[i][0]<z.b+60)ponts.splice(i,1);for(let i=parcs.length-1;i>=0;i--)if(parcs[i]>z.a-95&&parcs[i]<z.b+70)parcs.splice(i,1)}
 const F=[];for(const z of Z){const i0=(z.a-62)/st|0,i1=Math.min(n-2,(z.b+40)/st|0),y=p.map(q=>q.y),tab=[0];for(let i=i0;i<n-1;i++){const s=i*st,ns=(y[i+1]-y[i])/st;let t=ns;if(i<i1){const w=ss((s-z.a+62)/22)*(1-ss((s-z.b-10)/30)),ha=ss((s-z.a+7)/14)*(1-ss((s-z.b+7)/14));t=mix(ns,PE*ha,w)}p[i+1].y=p[i].y+t*st;if(i<i1)tab.push(p[i+1].y-y[i+1])}
  const o=p[i0],sn=Math.sin(o.h),cs=Math.cos(o.h),N=tab.length-1;F.push((x,zz)=>{const u=((x-o.x)*sn-(zz-o.z)*cs)/st;if(u<=0)return 0;if(u>=N)return tab[N];const i=u|0;return mix(tab[i],tab[i+1],u-i)})}
 return{Z,off:(x,z)=>F.reduce((m,f)=>m+f(x,z),0)}}
/* La pancarte en bas */
function batir(){for(const z of W.cal||[]){const c=document.createElement('canvas');c.width=256;c.height=200;const x=c.getContext('2d');x.fillStyle='#e8791e';x.fillRect(0,0,256,200);x.strokeStyle='#15110f';x.lineWidth=8;x.strokeRect(8,8,240,184);x.fillStyle='#15110f';x.textAlign='center';x.font='700 56px system-ui,sans-serif';x.fillText('CÔTE',128,68);x.fillText('À LOADER',128,122,228);x.font='700 42px system-ui,sans-serif';x.fillText('14 %',128,172);
  const tx=new T.CanvasTexture(c),mt=new T.MeshBasicMaterial({map:tx}),g=new T.PlaneGeometry(2.3,1.8),po=new T.CylinderGeometry(.06,.06,2.8,6),pm=new T.MeshLambertMaterial({color:0x8b8f92});W.own.push(tx,mt,g,po,pm);const s=z.a-120,e=at(W,Math.max(10,s),hAt(W,Math.max(10,s))+1.8),G=new T.Group(),f=new T.Mesh(g,mt),t=new T.Mesh(po,pm);t.position.y=1.4;f.position.set(0,3.3,.08);G.add(t,f);G.position.set(e.x,groundH(W,e.x,e.z),e.z);G.rotation.y=-e.h;W.scene.add(G)}}
const pleine=()=>P.logs>LOGS*.45,zone=()=>(W.cal||[]).find(z=>P.s>z.a-75&&P.s<z.b+6);
function pose(s,d,r,h){const q=at(W,s,d);pelle.position.set(q.x,groundH(W,q.x,q.z)+.05,q.z);pelle.rotation.order='YXZ';pelle.rotation.set(Math.abs(d)<W.c.half?q.p*.9:0,-q.h,0);pelle.poser(0,r,h,false)}
const cote=()=>hAt(W,P.s)+3.4;
function tick(dt){if(!P||mode!=='play'||V!==CAMION||!W.cal)return;if(P.over||P.clos){P.cal=null;return}const v=P.v,o=P.cal;
 if(!o){if(P.pou||P.rde||P.ch||P.dc||P.vire||P.arr||P.chn&&P.chn.k<4)return;const z=W.cal.find(z=>z.b>P.s-4&&z.a-P.s<430);if(!z||z.P===P)return;const g=z.a-P.s;
  if(!pleine()){if(g<220&&z.V!==P){z.V=P;say('Côte à loader en avant. Vide, a se monte toute seule, garde ton élan',3)}return}
  if(z.L!==P){z.L=P;W.scene.add(pelle);pelle.scale.setScalar(1)}pose(z.a-26,hAt(W,z.a-26)+3.6,6.5,4);
  if(g<330&&z.A!==P&&(cbT<=0||g<230)){z.A=P;dit(`Côte à loader au ${kmTxt(z.a)}. T'es chargé, ton camion est pas assez fort. Arrête à côté de moi en bas, j'vas te pousser`,5)}
  if(g<120&&v>6&&z.B!==P){z.B=P;say('Ralentis, arrête en bas de la côte, à côté du loader',2.8)}
  if(Math.abs(v)<.3&&g<75&&P.run&&!P.mort){P.cal={z,k:1,t:0,s0:P.s,mo:P.s>z.a+4};P.pris=0;P.hold=true;for(const e of W.ents)if(!e.done&&e.kind!=='moose'&&e.s>P.s-40&&e.s<P.s+650){e.done=1;e.g.visible=false}
   dit(P.s>z.a+4?'J\'te l\'avais dit d\'arrêter en bas ! Bouge pas. Prends ta 1re ou ta 1 haute, j\'arrive':'Prends ta 1re ou ta 1 haute, sinon tu monteras pas. J\'me mets en arrière de toi',4.6)}
  return}
 o.t+=dt;P.pris=0;
 if(o.k===1){P.v=0;P.hold=true;const k=ss((o.t-1.6)/5),d0=cote();if(o.t<1.6)pose(mix(o.z.a-26,P.s-AR-9,ss(o.t/1.6)),d0,6.5,4);else pose(mix(P.s-AR-9,P.s-AR,k),mix(d0,P.d*.8,ss((o.t-1.6)/3.4)),mix(6.5,2.6,k),mix(4,6.4,k));if(o.t>7){o.k=2;o.t=0;snd.thud(.6);shake=Math.max(shake,.22);dit('J\'te tiens ! Donne du gaz, j\'te pousse',3)}}
 else if(o.k===2){pose(P.s-AR+Math.sin(o.t*7)*.03,P.d*.8,2.6,6.4);o.m=(o.m||0)-dt;const g=P.gear;if(o.m<=0&&o.t>2.5){if(g>=2){o.m=4.5;dit(`Pas en ${g} ! La 1re ou la 1 haute`,2.4)}else if(g<=0){o.m=5;dit('Rentre ta 1re ou ta 1 haute, pis donne du gaz',2.6)}else if(!inp.gaz&&Math.abs(v)<.3){o.m=5;dit('Donne du gaz, lâche pas',2)}else if(o.t>16&&!o.mi&&P.s>(o.z.a+o.z.b)/2){o.mi=1;o.m=6;dit('Ça monte ! Lâche pas ton gaz',2.2)}}
  if(v>.5)P.rpm+=(.93-P.rpm)*Math.min(1,dt*6);if(P.s>o.z.b+12){o.k=3;o.t=0;o.z.P=P;o.s=P.s-AR;P.calN=(P.calN||0)+1;dit('T\'es en haut ! Monte tes vitesses, bonne route',3.4)}else if(P.s<o.z.a-95){P.cal=null}}
 else{o.s+=dt*1.6*Math.max(0,1-o.t/2);pose(o.s,mix(P.d*.8,-(hAt(W,o.s)+2.6),ss((o.t-1)/5)),6.5,4);if(P.s-o.s>120||o.t>40){W.scene.remove(pelle);P.cal=null}}}
/* Pas assez fort tout seul ; avec le loader, y monte à 6 km/h dans la 1re ou la 1 haute */
function force(a,g,gz){const o=P.cal,z=zone();if(!z||!pleine())return a;if(o&&o.k===2)return g>0&&g<=1&&gz?Math.max(a,(1.75-P.v)*1.6):Math.min(a,P.v>.05?-.9:P.v<-.05?.7:0);if(P.s>z.a+3&&P.s<z.b-6&&g>=0&&P.v>-.2)return P.v>.1?Math.min(a,-1.15):0;return a}
/* Caméra de côté : on voit le loader accoté dans l'derrière du trailer (en cabine, on reste en cabine) */
let cq=null;function camera(dt){const o=P&&P.cal;if(!o||o.k>2||camI===1){cq=null;return false}const w=cam.aspect<1?1.5:1,e=at(W,Math.max(2,P.s-32*w),P.d-15*w,hAt(W,P.s)+0),y=Math.max(groundH(W,e.x,e.z)+3.5,hAt(W,P.s-10)+6.5*w),c=at(W,P.s-9,P.d,0),t={x:e.x,y,z:e.z,X:c.x,Y:hAt(W,P.s-9)+2.6,Z:c.z};if(!cq||cq.P!==P)cq={...t,P};const f=1-Math.exp(-4*(dt||.016));for(const k in t)cq[k]+=(t[k]-cq[k])*f;cam.position.set(cq.x,cq.y,cq.z);cam.lookAt(cq.X,cq.Y,cq.Z);return true}
const tait=t=>!!(P&&P.cal&&P.cal.k<3&&/^Monte une|yro|clutch force|en Low|Reste concentré/.test(t));
return{monte,camera,tait,batir,tick,force,zone,actif:()=>!!(P&&(P.cal||zone()&&P.logs>LOGS*.45))}})();
