/* ---------- Le chemin qui défonce, pis la sableuse ----------
   À force de passer chargé, surtout quand y mouille, le chemin défonce dans l'bord droit. Trop défoncé, tu verses : passe à côté pis dis-le à la niveleuse.
   save.defo[chemin] : 0 beau, 1 fini. W.def : les bouts. L'hiver, la sableuse fait les côtes pis les détours, pas les boutes drettes : W.sab */
window.CHEMIN=(()=>{
const bn=$('bniv'),bs=$('bsab'),cle=()=>'r'+W.ci+(W.c.pts?'-'+(W.c.nom||''):''),niv=()=>(save.defo||(save.defo={}))[cle()],qui=(t,q,ton)=>{cb(t);$('cb').textContent=q+' : '+t;window.CAR&&CAR.VX.dit(t,ton||.95)};
const surPont=(s,m)=>W.ponts.some(([a,b])=>s>a-m&&s<b+m);
function bande(z,n,f,m){const P1=[],I=[],CL=[];let k=0;for(let s=z[0];s<=z[1];s+=1.6,k++){const e=ss((s-z[0])/11)*ss((z[1]-s)/11);for(let j=0;j<=n;j++){const[d,y,c0]=f(j/n,s,e),q=at(W,s,d);P1.push(q.x,q.y+crown(W.c.half,d)+y,q.z);if(c0!=null)CL.push(c0,c0*.8,c0*.63)}}for(let i=0;i<k-1;i++)for(let j=0;j<n;j++){const v=i*(n+1)+j;I.push(v,v+1,v+n+1,v+1,v+n+2,v+n+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P1,3));if(CL.length)g.setAttribute('color',new T.Float32BufferAttribute(CL,3));g.setIndex(I);g.computeVertexNormals();W.own.push(g);const o=new T.Mesh(g,m);W.scene.add(o);o.nI=I.length;return o}
function batir(){W.def=[];W.sab=null;W.sabM=null;const c=W.c;if(c.v!==CAMION)return;
 if(c.main&&!c.rond&&!c.snow){const h=c.half,d=save.defo||(save.defo={}),k=cle();if(d[k]==null)d[k]=.3+((W.ci|0)*7%4)*.07;if(d[k]<0){d[k]=.06;W.repare=1}else W.repare=0;const lv=d[k];if(window.DEFO!=null)d[k]=DEFO;
  for(const f of c.L>2400?[.36,.71]:[.45]){let s=c.L*f;for(let n=0;n<40&&(surPont(s,40)||W.niv&&s>W.niv[0]-40&&s<W.niv[1]+40||Math.abs(wrap(at(W,s+40,0).h-at(W,s,0).h))>.12);n++)s+=14;if(s<c.L-140)W.def.push({z:[s,s+52],a:.25,b:h-.35,v:d[k],f:W.def.length?.82:1})}
  for(const q of W.def){const l=q.v*q.f;if(l<.15)continue;const m=new T.MeshPhongMaterial({color:0xffffff,vertexColors:true,shininess:c.wet?130:26,specular:c.wet?0x9aa6ae:0x33291f,transparent:true,opacity:clamp(.35+l*.75,0,.96),polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,flatShading:true,side:T.DoubleSide});W.own.push(m);
   // les roulières : deux traces creuses pis des mottes de chaque bord
   bande(q.z,26,(u,s,e)=>{const d=mix(q.a,q.b,u),r=Math.min(Math.abs(d-1.35),Math.abs(d-3.75)),cr=Math.max(0,1-r/.62),bo=Math.exp(-(((r-.85)/.3)**2));return[d+noise(s*3,u*40)*.12,.025+e*l*(bo*.11+Math.max(0,noise(s*6,u*55))*.05),mix(c.wet?.2:.4,mix(c.wet?.06:.11,c.wet?.3:.56,clamp(bo*1.1-cr+.25+noise(s*4,u*30)*.35,0,1)),e)]},m);
   if(l>.55){const o=new T.MeshBasicMaterial({color:0xff6a1a,fog:false});W.own.push(o);const g=merge([cy(.03,.04,1.5,6,'#ffffff',0,.75,0),bx(.5,.16,.02,'#ffffff',.26,1.36,0)]);W.own.push(g);for(const s of[q.z[0]-3,q.z[1]+3]){const p=at(W,s,q.a+.2),x=new T.Mesh(g,o);x.position.set(p.x,p.y,p.z);x.rotation.y=-p.h;W.scene.add(x)}}}}
 if(c.snow){const Z=[];let a=null;const bes=s=>Math.abs(at(W,s,0).p)>.042||Math.abs(wrap(at(W,s+9,0).h-at(W,s-9,0).h))>.17;for(let s=60;s<c.L-40;s+=6){const b=bes(s)&&!surPont(s,2);if(b&&a==null)a=s;if((!b||s+6>=c.L-40)&&a!=null){if(s-a>22)Z.push([a-8,s+8]);a=null}}
  const F=[];for(const z of Z){const l=F[F.length-1];l&&z[0]-l[1]<22?l[1]=z[1]:F.push(z)}
  const m=new T.MeshLambertMaterial({color:0x7a5f40,transparent:true,opacity:.5,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:T.DoubleSide});W.own.push(m);
  W.sab=F.map(z=>{const o=bande(z,6,(u,s)=>[mix(-c.half*.86,c.half*.86,u)+noise(s*2,u*9)*.3,.035],m);o.geometry.setDrawRange(0,0);return{z,o,f:z[0]}});
  // des matins, a l'a déjà passé
  W.sabP=window.SABLE!=null?SABLE:Math.random()<.35;if(W.sabP)toute()}}
const pose=(q,s)=>{q.f=clamp(s,q.z[0],q.z[1]);const t=(q.f-q.z[0])/(q.z[1]-q.z[0]);q.o.geometry.setDrawRange(0,q.f>=q.z[1]-1?Infinity:Math.floor(t*q.o.nI/36)*36)};
function toute(){for(const q of W.sab)pose(q,q.z[1])}
const sable=s=>!!(W.sab&&W.sab.some(q=>s>q.z[0]&&s<q.f));
/* De combien la roue cale : d sa place, cote 1 à droite */
function enf(s,d,cote){if(!W.def)return 0;for(const q of W.def){if(s<q.z[0]||s>q.z[1]||d<q.a||d>q.b+.8)continue;const l=q.v*q.f;if(l<.2)return 0;return Math.pow(l,1.5)*(cote>0?.6:.14)*(.2+.8*Math.min(1,Math.abs(P.v)/11))*ss((s-q.z[0])/7)*ss((q.z[1]-s)/7)}return 0}
function dansTrou(){return enf(P.s,P.d+1.2,1)}
function debut(){P.defA=0;P.defD=0;P.sabD=0;bn.hidden=bs.hidden=true;const v=W.sabV;if(v){W.scene.remove(v.g);W.sabV=null}}
/* Fin d'un voyage chargé : le chemin a magané un peu plus */
function use(){const k=cle();if(!W.def||!W.def.length||P.defU||!P.log0)return;P.defU=1;if(P.defD)save.defo[k]=-1;else save.defo[k]=Math.min(1,niv()+(W.c.wet?.34:.17));keep()}
function dis(){if(!P||P.defD||!W.def.length)return;P.defD=1;bn.hidden=true;const q=W.def.slice().sort((a,b)=>Math.abs(a.z[0]-P.s)-Math.abs(b.z[0]-P.s))[0];cb(`Niveleuse, le chemin est défoncé au ${kmTxt(q.z[0])}, bord droit. Faut réparer ça`,1);P.appT=P.t;const o=P;setTimeout(()=>{if(P===o&&mode==='play')qui(W.c.wet?'10-4, merci. Y mouille trop pour gratter, j\'y vas dès qu\'ça sèche':`10-4 ${window.RADIO?RADIO.moi():''}, merci de l'dire. J'm'en vas remettre du gravier pis gratter ça`,'Niveleuse')},2600)}
function appelle(){if(!P||!W.sab||W.sabP||W.sabV)return;bs.hidden=true;P.sabD=1;cb(`Sableuse, c'est glissant au ${kmTxt(P.s)}. Peux-tu sabler les côtes pis les détours ?`,1);P.appT=P.t;const o=P;setTimeout(()=>{if(P!==o||mode!=='play')return;qui('10-4, j\'passe en avant de toi. Les boutes drettes, y en ont pas besoin','Sableuse',.86);sort()},2400)}
/* La sableuse : un truck avec sa boîte de sable pis sa roulette en arrière. Dessin à nous */
function sort(){const t=makeTruck(false),g=t.g,am=new T.MeshBasicMaterial({color:0xffa11a,fog:false}),y='#d98a1a',k='#2a2a2d';W.own.push(am);const m=new T.Mesh(merge([bx(2.5,1.5,4.6,y,0,2.35,1.1),bx(2.1,.5,4.2,'#b98f5c',0,3.12,1.1),bx(2.56,.12,4.7,k,0,1.62,1.1),bx(.7,.7,.6,k,0,1.2,3.7),cy(.55,.55,.08,14,'#8d9095',0,.72,3.9)]),lam());g.add(m);const f=new T.Mesh(merge([cy(.13,.15,.2,10,'#ffffff',0,3.55,-1.0)]),am);g.add(f);g.traverse(o=>{if(o.material&&o.material.isMeshPhongMaterial&&!o.material.vertexColors&&BASE.includes(o.material.color.getHex()))o.material.color.setHex(0xd98a1a)});W.sabV={g,am,s:P.s+34,u:Math.max(6,P.v),wh:t.wh};W.scene.add(g)}
function tick(dt){if(!P||!W||mode!=='play'||V!==CAMION){if(!bn.hidden)bn.hidden=true;if(!bs.hidden)bs.hidden=true;return}
 const lb=!P.over&&!P.clos&&!P.ch&&!P.pan;
 // défoncé
 let pres=null;for(const q of W.def||[]){const g=q.z[0]-P.s,l=q.v*q.f;if(l>=.33&&g<190&&g>-230)pres=q;if(lb&&!q.d&&g<150&&g>20&&l>=.33&&P.v>2){q.d=1;say(l>.6?'Le chemin est défoncé en avant, bord droit ! Passe à côté, à gauche, pis tranquillement':'Le chemin commence à défoncer en avant. Ralentis',3.6)}}
 const e=lb?dansTrou():0;if(e>.02){P.vib=Math.max(P.vib,Math.min(.7,e*1.9*Math.min(1,Math.abs(P.v)/5)));if(!P.defM&&P.v>3){P.defM=1;cb('Woh, ça cale ! Le chemin est magané',1)}}
 const v1=!!(lb&&pres&&!P.defD);if(bn.hidden===v1)bn.hidden=!v1;
 if(W.repare&&P.run&&P.t>9&&cbT<=0){W.repare=0;qui('J\'ai réparé l\'bout défoncé. Vas-y, y est beau comme un neuf','Niveleuse')}
 // sableuse
 if(W.sab){if(W.sabP&&!P.sabM&&P.run&&P.t>7&&cbT<=0){P.sabM=1;qui('J\'ai sablé les côtes pis les détours à matin. Les boutes drettes sont à glace vive par exemple','Sableuse',.86)}
  const o=W.sabV;if(o){const u=o.s-P.s>110?27:clamp(Math.max(13,P.v+5),0,24);o.u+=clamp(u-o.u,-dt*2,dt*2.4);const s0=o.s;o.s+=o.u*dt;const q=at(W,o.s,W.c.main?1.6:0);o.g.position.set(q.x,q.y+crown(W.c.half,1.6),q.z);o.g.rotation.order='YXZ';o.g.rotation.set(q.p,-q.h,0);for(const w of o.wh)w.w.rotation.x-=o.u*dt/w.r;o.am.color.setHex(Math.sin(P.t*8)>0?0xffa11a:0x3a2408);
   for(const z of W.sab)if(o.s-3>z.z[0]&&z.f<z.z[1])pose(z,Math.max(z.f,o.s-3));if(sable(o.s-6)&&Math.random()<dt*14){const p=at(W,o.s-6,(Math.random()-.5)*5),n=nuee.find(n=>n.t>=n.L);if(n){n.t=0;n.L=.7;n.a=.3;n.no=.7;n.m.material.color.set('#a07c4e');n.m.position.set(p.x,p.y+.5,p.z);n.v.set(Math.random()-.5,.3,Math.random()-.5);n.m.visible=true}}
   if(o.s>W.c.L-70||o.s-P.s>700){W.scene.remove(o.g);W.sabV=null;W.sabP=1;P.sabM=1;toute();qui('C\'est sablé jusqu\'au boutte. Reste prudent pareil','Sableuse',.86)}}
  const v2=!!(lb&&!W.sabP&&!W.sabV&&!P.sabD&&P.run&&W.sab.some(q=>q.z[1]>P.s+60));if(bs.hidden===v2)bs.hidden=!v2}else if(!bs.hidden)bs.hidden=true}
bn.onclick=dis;bs.onclick=appelle;
/* Le bord droit cale : le voyage penche par là */
const penche=()=>W.def?Math.max(0,enf(P.s,P.d+1.2,1)-enf(P.s,P.d-1.2,-1)-.17)*.5*(.35+.65*P.logs/LOGS):0;
return{batir,penche,enf,tick,debut,use,dis,appelle,sable}})();
