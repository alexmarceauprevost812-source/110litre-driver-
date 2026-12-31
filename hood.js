/* ---------- Lever le hood ----------
   Au garage ou brisé dans l'bois : le hood bascule en avant, tu vois ton moteur (Cummins rouge, Caterpillar jaune) pis tu changes tes pièces.
   Le hood est découpé tout seul dans n'importe quel camion. save.hood[pièce] : à quel voyage tu l'as changée ; save.hv : combien de voyages. */
window.HOOD=(()=>{
/* Vrais prix, vus su'l web en décembre 2026, ramenés en dollars canadiens : metering 370 à 405 $ US, tuyau du rad avec ses collets 32,53 $ US, poulie 59,95 $ US */
const PR0={met:Math.round(387*(PRIX.usd||1.43)),tuyau:Math.round(32.53*(PRIX.usd||1.43)),poulie:Math.round(59.95*(PRIX.usd||1.43))};
const TH=THREE,PIV=[0,1.05,-6.72],MAX=1.5;let A=null,G=null,ret='carriere';const fait=new WeakMap();
const NOM={met:'Le metering',alt:'L\'alternateur',tuyau:'Le tuyau d\'antigel',poulie:'La poulie du fan',huile:'L\'huile pis l\'filtre'},VIS={met:4,alt:4,tuyau:2,poulie:1,huile:1},PRI={met:PR0.met,tuyau:PR0.tuyau,poulie:PR0.poulie,huile:0},
 VUE={tout:[[-2.05,3.0,-6.05],[.02,1.4,-5.0]],met:[[-1.62,1.95,-5.95],[-.42,1.35,-5.2]],alt:[[-1.2,2.5,-5.15],[-.34,1.7,-5.86]],huile:[[-1.75,1.9,-6.15],[-.48,1.05,-5.7]],poulie:[[1.15,2.45,-5.2],[.26,1.72,-6.0]],tuyau:[[-1.15,2.75,-5.25],[.02,1.87,-6.1]],turbo:[[1.3,2.4,-5.5],[.45,1.45,-4.95]],inj:[[-1.2,3.2,-5.6],[0,1.8,-5.0]],eau:[[-1.2,2.4,-5.2],[.05,1.5,-5.95]],comp:[[-1.2,1.9,-5.0],[-.42,1.3,-4.4]]};
/* Coupe chaque morceau du truck en deux : ce qui lève pis ce qui reste */
const leve1=(x,y,z)=>y>1.03&&y<2.62&&z<-4.03&&z>-7.2&&Math.abs(x)<1.5&&!(z<-6.58&&y<1.29);
function coupe(g){let o=fait.get(g);if(o)return o;const pv=new TH.Group(),L=[],v=new TH.Vector3();pv.position.set(...PIV);pv.visible=false;g.add(pv);
 for(const m of g.children.slice()){if(!m.isMesh||m.isInstancedMesh||!m.geometry||!m.geometry.attributes.position)continue;m.updateMatrix();const ge=m.geometry,p=ge.attributes.position,ix=ge.index,n=ix?ix.count:p.count,H=[],R1=[];
  for(let i=0;i<n;i+=3){let x=0,y=0,z=0;const t=[0,1,2].map(k=>ix?ix.getX(i+k):i+k);for(const k of t){v.fromBufferAttribute(p,k).applyMatrix4(m.matrix);x+=v.x/3;y+=v.y/3;z+=v.z/3}(leve1(x,y,z)?H:R1).push(...t)}
  if(!H.length)continue;const mk=l=>{const q=new TH.BufferGeometry();for(const a in ge.attributes)q.setAttribute(a,ge.attributes[a]);q.setIndex(l);return q},h=new TH.Mesh(mk(H),m.material);h.position.copy(m.position).sub(pv.position);h.quaternion.copy(m.quaternion);h.scale.copy(m.scale);h.renderOrder=m.renderOrder;pv.add(h);L.push({m,h,ge,re:R1.length?mk(R1):null})}
 o={g,pv,L,mo:null};fait.set(g,o);return o}
/* Le moteur */
function moteur(o){const cat=save.mot==='cat';if(o.mo&&o.mo.cat===cat)return o.mo;if(o.mo)o.g.remove(o.mo.g);const g=new TH.Group(),co=cat?'#e2a812':'#b3201c',cf=cat?'#b98308':'#8d1714',k='#1b1b1e',al='#a5a8ac',mt=ph({shininess:55,specular:0x555555}),M=l=>new TH.Mesh(merge(l),mt),cx=(r,l,c,x,y,z)=>{const q=new TH.CylinderGeometry(r,r,l,14);q.rotateZ(PI/2);return[q,c,x,y,z]},cz=(r,l,c,x,y,z)=>{const q=new TH.CylinderGeometry(r,r,l,16);q.rotateX(PI/2);return[q,c,x,y,z]};
 const base=[bx(.62,.6,1.75,co,0,1.32,-5.05),bx(.5,.24,1.78,cf,0,.94,-5.05),bx(.56,.1,1.72,co,0,1.66,-5.05),bx(.46,.2,1.66,cat?k:'#202024',0,1.8,-5.05),...[0,1,2,3,4,5].map(i=>bx(.5,.03,.05,al,0,1.905,-5.75+i*.28)),
  // le rad pis la fan
  bx(1.3,1.05,.1,'#26282b',0,1.52,-6.42),bx(1.38,.1,.16,al,0,2.07,-6.42),bx(1.38,.1,.16,al,0,.98,-6.42),...[...Array(9)].map((_,i)=>bx(.012,.95,.02,'#4a4d52',-.56+i*.14,1.52,-6.36)),cz(.09,.16,k,0,1.45,-6.12),...[...Array(8)].map((_,i)=>{const a=i*PI/4,q=new TH.BoxGeometry(.13,.42,.03);q.translate(0,.3,0);q.rotateY(.35);q.rotateZ(a);return[q,'#d8d2c4',0,1.45,-6.2]}),
  // les poulies pis la strap
  cz(.17,.07,k,0,1.12,-6.02),bx(.03,.66,.05,'#0f0f10',.25,1.4,-6.02,0,0,-.18),bx(.03,.62,.05,'#0f0f10',-.24,1.42,-6.02,0,0,.42),
  // le manifold d'exhaust, à droite
  ...[0,1,2,3,4,5].map(i=>cx(.055,.2,'#6b4a35',.38,1.58,-5.72+i*.27)),cz(.075,1.5,'#7a5238',.47,1.56,-5.05),
  // l'intake, l'ordinateur pis les filtres, côté chauffeur
  bx(.16,.18,1.5,co,-.38,1.62,-5.05),bx(.1,.34,.4,'#2a2c30',-.37,1.2,-4.62),bx(.02,.28,.34,al,-.43,1.2,-4.62),cy(.105,.105,.05,14,k,-.5,1.2,-5.72),
  // des fils pis des hoses
  cz(.02,1.5,k,-.3,1.76,-5.05),cz(.028,1.3,'#30343a',.3,1.74,-5.1),bx(.03,.5,.03,'#e8c22a',-.34,1.55,-4.35)];
 g.add(M(base));const P1={},S1={};
 // le metering : la plaque pis les 4 valves, celle de devant se change
 g.add(M([bx(.13,.34,.62,al,-.37,1.34,-5.2),...[[0,1],[1,0],[1,1]].flatMap(([a,b])=>[cx(.062,.16,'#2f3237',-.5,1.26+a*.17,-5.34+b*.28),cx(.035,.05,al,-.6,1.26+a*.17,-5.34+b*.28)])]));
 const pi=(n,x,y,z,l)=>{const q=new TH.Group();q.position.set(x,y,z);q.add(M(l));q.x0=[x,y,z];g.add(q);P1[n]=q;return q};
 pi('met',-.5,1.26,-5.34,[cx(.066,.17,'#4a2f7a',0,0,0),cx(.037,.05,al,-.1,0,0),bx(.02,.15,.15,al,.075,0,0)]);
 pi('alt',-.36,1.72,-5.86,[cz(.15,.26,al,0,0,0),cz(.155,.05,'#6f7277',0,0,.06),cz(.07,.08,k,0,0,-.17),bx(.08,.1,.06,k,-.08,.06,.15)]);
 {const c=new TH.CatmullRomCurve3([[0,-.1,.2],[0,.06,.06],[.02,.09,-.12],[.05,.05,-.26]].map(a=>new TH.Vector3(...a))),t=new TH.TubeGeometry(c,18,.062,10);pi('tuyau',.02,1.9,-6.12,[[t,'#1f2023',0,0,0]])}
 pi('poulie',.28,1.76,-6.0,[cz(.12,.07,'#4b4e54',0,0,0),cz(.135,.015,al,0,0,.035),cz(.135,.015,al,0,0,-.035),cz(.05,.075,'#d8d5cf',0,0,0)]);pi('huile',-.5,1.0,-5.72,[cy(.1,.1,.36,14,'#e9e6df',0,0,0),cy(.102,.102,.06,14,co,0,.02,0)]);
 pi('turbo',.56,1.36,-4.98,[cz(.2,.13,al,0,0,.16),cz(.15,.16,'#6b4a35',0,0,-.08),cz(.09,.14,'#3b3d42',0,0,.28),bx(.14,.2,.14,'#7a5238',-.06,.16,-.08)]);
 pi('eau',.06,1.45,-6.0,[cz(.11,.1,al,0,0,0)]);pi('comp',-.42,1.24,-4.28,[bx(.2,.3,.26,al,0,0,0),...[0,1,2,3].map(i=>bx(.23,.015,.29,'#6f7277',0,-.1+i*.065,0))]);P1.inj=pi('inj',0,1.9,-5.05,[0,1,2,3,4,5].map(i=>cy(.03,.03,.05,8,'#d9b04a',0,.03,-.7+i*.28)));
 // les vis de chaque pièce
 const vis=(n,l,ax)=>{S1[n]=l.map(([x,y,z])=>{const q=new TH.CylinderGeometry(.013,.013,.05,6);ax==='x'?q.rotateZ(PI/2):q.rotateX(PI/2);const m=new TH.Mesh(q,new TH.MeshPhongMaterial({color:0xf0f2f4,shininess:120}));m.position.set(x,y,z);m.x0=[x,y,z];m.ax=ax;g.add(m);return m})};
 vis('poulie',[[.28,1.76,-5.95]],'z');vis('huile',[[-.6,.9,-5.72]],'x');vis('met',[[-.45,1.32,-5.4],[-.45,1.32,-5.28],[-.45,1.2,-5.4],[-.45,1.2,-5.28]],'x');vis('alt',[[-.48,1.84,-5.72],[-.24,1.84,-5.72],[-.48,1.6,-5.72],[-.24,1.6,-5.72]],'z');vis('tuyau',[[-.05,1.84,-5.95],[0,2.01,-6.34]],'z');
 // le nom su'l cover, écrit à main
 {const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');x.fillStyle=cat?'#1b1b1e':'#202024';x.fillRect(0,0,512,64);x.fillStyle=cat?'#f2c230':'#f3efe6';x.font='700 44px "Barlow Condensed",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(cat?'CATERPILLAR':'CUMMINS 600',256,34);const t=new TH.CanvasTexture(c),m=new TH.Mesh(new TH.PlaneGeometry(1.3,.16),new TH.MeshLambertMaterial({map:t}));m.position.set(-.235,1.8,-5.05);m.rotation.y=-PI/2;g.add(m)}
 const go=[0,1,2].map(i=>{const m=new TH.Mesh(new TH.SphereGeometry(.018,6,5),new TH.MeshPhongMaterial({color:0x2a1c12,shininess:140}));m.visible=false;g.add(m);return m});
 const an=new TH.Mesh(new TH.TorusGeometry(.2,.012,6,28),new TH.MeshBasicMaterial({color:0xff7a3c,fog:false,depthTest:false,transparent:true}));an.renderOrder=9;an.visible=false;g.add(an);
 g.visible=false;o.g.add(g);return o.mo={g,cat,P:P1,S:S1,go,an}}
function ouvre(){const g=truck.g;if(A&&A.g===g){A.but=1;return}if(A)ferme();const o=coupe(g);A={g,o,a:0,but:1,vis:0,out:0,neuf:0,k:null};moteur(o);o.pv.visible=true;o.mo.g.visible=true;for(const l of o.L){if(l.re)l.m.geometry=l.re;else l.m.visible=false;l.h.material=l.m.material}
 if(W.c.nuit){A.li=new TH.PointLight(0xfff2d8,1.3,7,1.4);A.li.position.set(-1.6,2.9,-4.7);g.add(A.li)}snd.clunk()}
function ferme(){if(!A)return;const o=A.o;o.pv.visible=false;o.pv.rotation.x=0;o.mo.g.visible=false;for(const l of o.L){l.m.geometry=l.ge;l.m.visible=true}if(A.li)A.g.remove(A.li);A=null}
/* v : vis dévissées (0 à n), out : la pièce sortie */
function pose(k,v,out,coule){if(!A)return;A.k=k;A.v=v;A.o1=out;A.co=coule}
function anime(dt){const o=A.o,m=o.mo;A.a+=clamp(A.but*MAX-A.a,-dt*1.3,dt*1.1);o.pv.rotation.x=-ss(A.a/MAX)*MAX;if(!A.but&&A.a<=.001){snd.thud(.5);ferme();return}
 A.t=(A.t||0)+dt;A.out+=clamp((A.o1||0)-A.out,-dt*1.3,dt*1.3);
 for(const k in m.S){const n=A.k===k?A.v||0:0;m.S[k].forEach((s,i)=>{const b=i<n?1:0;s.u=(s.u||0)+clamp(b-(s.u||0),-dt*2.6,dt*2.6);const d=s.u*.16;s.position.set(s.x0[0]-(s.ax==='x'?d:0),s.x0[1],s.x0[2]+(s.ax==='z'?d*.8:0));if(s.ax==='x')s.rotation.x=s.u*16;else s.rotation.z=s.u*16;s.visible=s.u<.97})}
 for(const k in m.P){const q=m.P[k],u=A.k===k?ss(A.out):0,dx=k==='alt'||k==='met'||k==='huile'?-1:k==='poulie'?1:k==='tuyau'?-.5:0;q.position.set(q.x0[0]+dx*u*.55,q.x0[1]+u*(k==='tuyau'?.45:.22),q.x0[2]+(k==='tuyau'?u*.2:0));q.rotation.y=u*.6;q.visible=u<.985}
 const q=A.k&&m.P[A.k];m.an.visible=!!q&&A.a>MAX*.7;if(q){m.an.position.set(...q.x0);m.an.position.x-=A.k==='met'?.14:0;m.an.quaternion.copy(new TH.Quaternion().setFromRotationMatrix(cam.matrixWorld));const w=new TH.Quaternion();A.g.getWorldQuaternion(w);m.an.quaternion.premultiply(w.invert());m.an.scale.setScalar((A.k==='met'?.75:1.15)*(1+Math.sin(A.t*4)*.07));m.an.material.opacity=.55+.4*Math.sin(A.t*4)}
 m.go.forEach((g,i)=>{const t=(A.t*1.2+i/3)%1;g.visible=!!A.co&&!!q;if(g.visible)g.position.set(q.x0[0]-.03,q.x0[1]-.06-t*t*.75,q.x0[2]+(i-1)*.03);g.material.color.setHex(A.k==='tuyau'?0x7de0a0:0x3a2a14)})}
/* Dans l'bois : l'hood suit la job */
const DEB={huile:[9,9,9,9],poulie:[4,7,5,7],met:[4,7,5,7],alt:[5,7,6,7],tuyau:[4,7,5,6]};
function tick(dt){if(!P||!W)return;if(V!==CAMION){if(A)ferme();return}
 if(mode==='play'){if(!P.hvC&&P.s>W.c.L*.5&&!P.vire){P.hvC=1;save.hv=(save.hv||0)+1;keep()}
  const j=P.altK===2&&P.job!=='joint'&&P.etp;if(j&&P.fait>=3){ouvre();const f=P.fait,d=DEB[P.job],n=VIS[P.job];pose(P.job,f>=d[0]+(P.job==='met'||P.job==='poulie'?1:0)&&f<=d[3]-0?(f>=d[3]?0:n):0,P.job!=='huile'&&f===(P.job==='tuyau'?5:6)?1:0,f<(P.job==='met'||P.job==='tuyau'?4:0))}else if(A&&A.but){A.but=0;pose(null,0,0,0)}}
 else if(mode==='menu'){if(!G&&A)A.but=0}else if(A)ferme()}
const pc=new TH.Vector3(),pl=new TH.Vector3();
let vc=null;function vers(k,dt){const v=VUE[k]||VUE.tout,p=cam.aspect<1?1.28:1,l=v[1],c=v[0].map((x,i)=>l[i]+(x-l[i])*p);if(!vc)vc=[...c,...l];const u=1-Math.exp(-(dt||.016)*4.5);[...c,...l].forEach((x,i)=>vc[i]+=(x-vc[i])*u);A.g.updateMatrixWorld();A.g.localToWorld(pc.set(vc[0],vc[1],vc[2]));A.g.localToWorld(pl.set(vc[3],vc[4],vc[5]));cam.up.set(0,1,0);cam.position.copy(pc);cam.lookAt(pl);cSnap=true}
/* Rend vrai si la caméra regarde le moteur */
function camera(dt){if(!A){vc=null;return false}if(mode==='play'){if(!A.but||!P.etp){vc=null;return false}vers(A.k,dt);return true}if(mode==='menu'&&G){vers(G.k||'tout',dt);return true}vc=null;return false}
/* ---------- Au garage ---------- */
const age=k=>(save.hv||0)-((save.hood||{})[k]||0),etat=k=>{if(k==='huile'&&window.PROP&&PROP.on()){const r=PROP.ratio0('huile');return r>=1?'en retard, change-la':`${Math.round(Math.max(0,1-r)*100)} % de bonne`}const a=age(k),h=k==='huile';if(h)return a<8?'bonne':a<14?`${a} voyages, ça approche`:`${a} voyages, change-la`;return a<2?'neuf':a<7?`${a} voyages, encore bon`:`${a} voyages, change-lé`},neuf=(k,x=1)=>{const h=save.hood||(save.hood={});h[k]=x<1?Math.round((h[k]||0)+((save.hv||0)-(h[k]||0))*x):save.hv||0;keep()};
/* La chance que ça lâche, pis quoi */
const risque=()=>.025+.007*['met','alt','tuyau','poulie'].reduce((n,k)=>n+Math.min(9,Math.max(0,age(k)-1)),0)/1.6;
function tire(){const l=(save.mot==='cat'?['alt','tuyau','poulie']:['met','alt','tuyau','poulie']).map(k=>[k,1+Math.min(9,Math.max(0,age(k)))]);let x=Math.random()*l.reduce((n,a)=>n+a[1],0);for(const[k,w]of l)if((x-=w)<0)return k;return'alt'}
function garage(r){if(V!==CAMION)return;ret=r||'carriere';snd.init();G={k:null,et:0,v:0};ouvre();show('hoodp');dess()}
const GROS={turbo:'Le turbo',inj:'Les injecteurs',eau:'La pompe à eau',comp:'Le compresseur'},$$=v=>Math.round(v).toLocaleString('fr-CA')+' $';
function dess(){const b=$('hoodc'),k=G.k,cat=save.mot==='cat',pr=window.PROP&&PROP.on(),e=pr&&save.pr.e;
 if(!k){pose(null,0,0,0);const gr=pr?Object.keys(GROS).map(x=>{const v=Math.round(e[x][0]);return`<button class="alt" data-h="gros" data-k="${x}">${GROS[x]}<small>${save.pr.b[x]?'brisé':v+' %'}</small></button>`}).join(''):'';
  b.innerHTML=`<h2>${cat?'Ton Caterpillar jaune':'Ton Cummins rouge'}</h2>${G.t?`<p class="ga" role="status">${G.t}</p>`:'<p>Le hood est levé. Pèse su\'a pièce que tu veux changer.</p>'}<div class="hl">${['huile',...(cat?[]:['met']),'alt','tuyau','poulie'].map(x=>`<button class="${(x==='huile'?/change/.test(etat(x)):age(x)>=7)?'go':'alt'}" data-h="p" data-k="${x}">${NOM[x]}<small>${etat(x)}</small></button>`).join('')}${gr}</div><button class="go" data-h="fin" style="width:100%;margin-top:10px">Ferme le hood</button>`;return}
 const n=VIS[k],d=k==='tuyau'?'collet':k==='met'?'p\'tite vis':k==='huile'?'bouchon':'bolt',T=n===1&&(G.et===0||G.et===3)?`${G.et?'Serre':'Dévisse'} le ${d}${k==='poulie'?' du centre':''}`:G.et===0?`Dévisse ${k==='met'?'la':'le'} ${d} ${G.v+1} sur ${n}`:G.et===1?(k==='huile'?'Laisse couler, ôte le vieux filtre':k==='poulie'?'Sors la vieille poulie':k==='tuyau'?'Ôte le vieux tuyau':k==='alt'?'Débranche les 2 fils, sors-lé':'Débranche le fil, sors le vieux'):G.et===2?(k==='huile'?'Filtre neuf, 11 gallons d\'huile neuve':k==='poulie'?'Mets la neuve, a vire sans un bruit':k==='met'?'Mets le neuf, avec son joint neuf':'Mets le neuf'):`Serre ${k==='met'?'la':'le'} ${d} ${n-G.v+1} sur ${n}`;
 b.innerHTML=`<h2>${NOM[k]}</h2><p>${{met:'C\'est ça qui donne le fuel au moteur, su\'l côté chauffeur. Quatre p\'tites vis.',alt:'Quatre bolts, deux fils pis la strap.',tuyau:'Deux collets pis un tuyau. Laisse refroidir avant.',poulie:'Quand l\'bérigne du centre est fini, a crie. Si tu la changes pas, a pète la strap qui fait virer ton gros fan.',huile:'La vieille huile, c\'est ça qui fait sauter un moteur.'}[k]}</p><button class="go" data-h="et" style="width:100%">${T}</button>${G.et===0&&!G.v?'<button class="alt" data-h="non" style="width:100%;margin-top:8px;min-height:46px">Laisse faire</button>':''}`;pose(k,G.v,G.et===2?1:0,0)}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-h]');if(!b)return;const a=b.dataset.h,k=b.dataset.k;if(a==='ouvre'){garage(k);return}if(!G)return;
 if(a==='p'){G={k,et:0,v:0};snd.clunk();dess()}else if(a==='non'){G={k:null};dess()}else if(a==='gros'){fermeG();PROP.piece(k);return}
 else if(a==='fin'){fermeG();if(ret==='carriere')CAR.ouvre();else show(ret)}
 else if(a==='et'){snd.clunk();if(G.et===0){if(++G.v>=VIS[G.k])G.et=1}else if(G.et===1){G.et=2;snd.thud(.4)}else if(G.et===2){G.et=3;snd.thud(.4)}else if(--G.v<=0){const p=G.k,pr=window.PROP&&PROP.on()?p==='huile'?(c=>(PROP.soin('huile'),c-save.pr.cash))(save.pr.cash):p==='alt'?PROP.alt():PROP.brk(PRI[p]):0;neuf(p);G={k:null,t:`${NOM[p]}, c'est neuf.${pr?` ${$$(pr)}.`:''} T'es bon pour un boutte.`};pose(null,0,0,0)}dess()}
 const f=$('hoodc').querySelector('button');f&&f.focus({preventScroll:true})});
function fermeG(){G=null;if(A)A.but=0}
/* Tourne même au menu */
const maj=dt=>{if(mode==='menu'||mode!=='play')tick(dt);if(A)anime(dt)};
return{age,tick,maj,camera,garage,risque,tire,neuf,ferme,get A(){return A},pose}})();
