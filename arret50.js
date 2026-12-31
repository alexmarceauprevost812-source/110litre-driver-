/* ---------- L'arrêt obligatoire du kilomètre 50 ----------
   Chargé dans l'grand chemin : tu te tasses dans l'élargi, tu vérifies ton voyage pis tes pneus. Les vitres, si t'as l'temps.
   Guette le truck en arrière : s'y est loin, vas-y. S'y est proche, laisse-le passer avant de débarquer, sinon y garroche sa poussière dans tes vitres.
   c.a50 : le chemin en a un. W.a50 : où. P.a5 : voy voyage fait, pn pneus faits, dm mètres entre toi pis l'truck en arrière */
window.ARRET50=(()=>{
const box=$('a50'),B=[...box.children],tg=$('a50t'),LON=84;let autr=null;
/* L'élargi des deux bords : drette, à peu près plat, le plus proche possible du 50 */
function place(c,p,hv,ponts){if(!c.a50)return null;const st=c.step,ech=c.ech||1,v=c.L-50000/ech;let best=null,bn=1e9;for(let s=170;s<c.L*.5;s+=8){if(ponts.some(([a,b])=>s>a-LON-45&&s<b+LON+45)||(c.mon||[]).some(([a,b])=>s>a-LON-20&&s<b+130))continue;let m=0;for(let u=-LON;u<=LON;u+=8){const i=Math.round((s+u)/st);if(!p[i]||!p[i+2])continue;m=Math.max(m,Math.abs(p[i].k)*2600,Math.abs(p[i+2].y-p[i].y)/(2*st)*330)}const pe=Math.max(...[-40,-10,0,20].map(u=>Math.abs(p[Math.round((s+u)/st)+3].y-p[Math.round((s+u)/st)-3].y)/(6*st))),n=Math.abs(s-v)*.9+m*m*.22+Math.max(0,pe-.03)*14000;if(n<bn){bn=n;best=s}}
 if(best==null)return null;p.forEach((q,i)=>{const u=Math.abs(q.s-best);if(u<LON)hv[i]+=4.6*ss((LON-u)/30)});return best}
function panneaux(){const s0=W.a50;if(!s0)return;const f=(s,l1,l2,l3)=>{const c=document.createElement('canvas');c.width=320;c.height=220;const x=c.getContext('2d');x.fillStyle='#b3261e';x.fillRect(0,0,320,220);x.strokeStyle='#fff';x.lineWidth=8;x.strokeRect(9,9,302,202);x.fillStyle='#fff';x.textAlign='center';x.font='700 54px "Barlow Condensed",system-ui,sans-serif';x.fillText(l1,160,72,280);x.font='700 40px "Barlow Condensed",system-ui,sans-serif';x.fillText(l2,160,128,280);x.fillText(l3,160,180,280);
  const t=new T.CanvasTexture(c),m=new T.MeshBasicMaterial({map:t,color:W.c.nuit?0xb5b5b5:0xffffff}),g=new T.PlaneGeometry(2.7,1.86),po=new T.CylinderGeometry(.06,.06,2.8,6),pm=new T.MeshLambertMaterial({color:0x8b8f92});W.own.push(t,m,g,po,pm);const e=at(W,s,hAt(W,s)+2),G=new T.Group(),a=new T.Mesh(g,m);a.position.set(0,3.3,.08);G.add(a);for(const d of[-1,1]){const k=new T.Mesh(po,pm);k.position.set(d,1.4,0);G.add(k)}G.position.set(e.x,groundH(W,e.x,e.z),e.z);G.rotation.y=-e.h;W.scene.add(G)};
 f(Math.max(20,s0-240),'ARRÊT','OBLIGATOIRE','KM 50, 200 m');f(s0+4,'KM 50','VOYAGE','PIS PNEUS')}
function debut(){P.a5=null;box.hidden=tg.hidden=true;if(autr){autr.w.scene.remove(autr.g);autr=null}if(!W.a50||V!==CAMION)return;const pr=window.DER!=null?DER:Math.random()<.4?1:0;P.a5={voy:0,pn:0,k:0,t:0,sl:Math.random()<(window.SLK!=null?SLK:.4)?1:0,pr,dm:pr?520+Math.random()*320:3200+Math.random()*2600,n:'Le '+[533,421,612,907][Math.random()*4|0]}}
const qui=(o,t)=>{cb(t);$('cb').textContent=o.n+' : '+t;window.CAR&&CAR.VX.dit(t,.95)},km=m=>(m/1000).toFixed(1).replace('.',',')+' km';
const dedans=()=>P.d>W.c.half-.4,la=()=>Math.abs(P.s-W.a50)<LON-8;
function lance(k){const o=P.a5;if(!o||Math.abs(P.v)>.25||o.act)return;P.v=0;P.hold=true;
 if(k==='voy'){o.act='voy';o.at=0;say(o.voy===2?'Tu donnes un coup de bras su\' ta chaîne':'Tu fais le tour de ton voyage, tu tires su\' tes chaînes',2.6);snd.clunk()}
 else if(k==='pn'){o.act='pn';CORV.lance('pneus')}else if(k==='vit'){o.act='vit';CORV.lance((save.sale||0)>.12?'vitres':'lumieres')}
 if(o.dm<420&&o.dm>0&&!o.pas)say('Woh, y arrive en arrière ! Reste dans ton truck, laisse-le passer',2.6)}
function fini(o){const k=o.act;o.act=0;if(k==='voy'){if(o.voy===0&&o.sl){o.voy=2;o.sl=0;snd.grind();say('Ton bois s\'est tassé, ta chaîne du milieu a slaqué ! Redonne un coup de bras',4)}else{const r=o.voy===2;o.voy=1;snd.grind();say(r?'Ta chaîne est ben raide. Une chance que t\'as arrêté':'Tes trois chaînes sont raides, pas un billot qui dépasse',3)}}else if(k==='pn'){o.pn=1;P.roue=0;P.wob=0;P.pose=0}
 const z=W.insp.find(z=>z.a50);if(z&&!z.fait&&o.voy===1&&o.pn){z.fait=1;P.ins++;setTimeout(()=>P&&P.a5===o&&mode==='play'&&say('Arrêt du 50 fait. '+((save.sale||0)>.25?'T\'as l\'temps, lave tes vitres':'Guette ton miroir, pis repars'),3.4),2600)}}
/* Le truck en arrière : y s'en vient, y passe à côté de toi, pis y s'en va */
function derriere(o,dt){if(o.fin)return;if(o.dm>0&&!o.pas){const arr=Math.abs(P.v)<1;o.dm-=dt*(arr?o.pr?24:30:o.pr?0:-2);if(o.dm<260&&arr){o.pas=1;const x=autre(rngOf(W.ci.length*7+(P.t|0)),W.own,1);autr={w:W,g:x.g};W.scene.add(x.g);o.ps=P.s-190;qui(o,dedans()?'J\'te vois au 50, j\'passe à côté. Bonne inspection !':'Hey ! T\'es dans l\'chemin, tasse-toi !');if(!dedans()){snd.horn(1);setTimeout(()=>snd.horn(0),900)}}return}
 if(!o.pas||!autr)return;const v=dedans()?14:7;o.ps+=v*dt;const d=-1.7,q=at(W,o.ps,d);autr.g.position.set(q.x,q.y+crown(W.c.half,d),q.z);autr.g.rotation.order='YXZ';autr.g.rotation.set(q.p,-q.h,0);const g=o.ps-P.s;
 if(!o.pou&&g>-6){o.pou=1;if(!dedans())avis('Arrêté dans l\'chemin au 50, tasse-toi dans l\'élargi','bloque');if(!W.c.snow&&!W.c.wet||o.act==='vit'){save.sale=Math.min(1,(save.sale||0)+(W.c.wet?.4:.3));keep();o.msg=W.c.wet||W.c.snow?'Y vient d\'toute t\'arroser !':'Y t\'a garroché sa poussière dans tes vitres'}for(let i=0;i<7;i++)setTimeout(()=>{if(P&&P.a5===o){const n=boucane(P.x+(Math.random()-.5)*5-Math.cos(P.H)*2.5,P.y+1,P.z+(Math.random()-.5)*8,.5);if(n){n.no=1.8;n.m.material.color.set(W.c.snow?'#f2f5f8':W.c.wet?'#7d766c':W.A.road)}}},i*130)}
 if(o.pou&&g>45&&!o.dit){o.dit=1;say((o.msg?o.msg+'. ':'')+(o.voy===1&&o.pn?'Y est passé, tu peux repartir':'Y est passé, la voie est libre. Débarque'),3.4)}
 if(g>330||g<-330){W.scene.remove(autr.g);autr=null;o.fin=1}}
function tick(dt){const o=P&&P.a5;if(!o||mode!=='play'||P.over||P.clos||P.mort||P.pan&&P.pan.k<5||W.a50==null){if(!box.hidden)box.hidden=true;if(!tg.hidden)tg.hidden=true;return}const g=W.a50-P.s,z=W.insp.find(z=>z.a50),v=Math.abs(P.v);
 if(g<560&&g>0&&!o.cb&&cbT<=0){o.cb=1;qui(o,`Chus chargé en arrière de toi, à peu près ${km(o.dm)}. T'arrêtes-tu au 50 ?`)}
 if(g<235&&g>0&&!o.av){o.av=1;say(`Arrêt obligatoire au 50. Tasse-toi à droite dans l'élargi${o.pr?', le truck en arrière est proche':''}`,3.6)}
 const ar=la()&&v<.25&&!inp.gaz;if(ar&&dedans()){P.v=0;P.hold=true}if(o.cb&&!o.fin)derriere(o,dt);
 if(o.act==='voy'){o.at+=dt;const n=Math.floor(o.at/1.3);if(n>(o.an||0)){o.an=n;snd.clunk()}if(o.at>(o.voy===2?2.8:5.4)){o.an=0;fini(o)}}else if(o.act&&!CORV.occupe())fini(o);
 if(ar&&!o.plc){o.plc=1;say(!dedans()?'T\'es encore dans l\'chemin. Avance pis tasse-toi à droite':o.pr&&!o.pas&&o.dm<900?'Bien placé. Y arrive en arrière : laisse-le passer, après tu débarques':'Bien placé. Y est loin en arrière, t\'as l\'temps : ton voyage, tes pneus, pis tes vitres',4)}if(v>2&&!la())o.plc=0;
 const voir=ar&&!o.act,L=[o.voy!==1,!o.pn,(save.sale||0)>.12||(save.salL||0)>.12],tx=[o.voy===2?'Resserre ta chaîne du milieu':'Vérifie ton voyage','Regarde tes pneus pis tes roues',(save.sale||0)>.12?'Lave tes vitres':'Lave tes lumières'];if(box.hidden===!!(voir&&L.some(x=>x)))box.hidden=!(voir&&L.some(x=>x));B.forEach((b,i)=>{if(b.hidden===L[i])b.hidden=!L[i];if(b.textContent!==tx[i])b.textContent=tx[i]});
 const m=la()&&!o.fin&&!o.pas&&o.cb;if(tg.hidden===!!m)tg.hidden=!m;if(m){const t=`Truck en arrière : ${km(Math.max(0,o.dm))}`;if(tg.textContent!==t)tg.textContent=t}
 // pas vérifié : une chaîne slaque finit par lâcher du bois
 if(z&&z.fait===2&&o.sl&&g<-700&&!o.pe){o.pe=1;o.sl=0;snd.grind();loseLogs(9);say('Ta chaîne avait slaqué, tu perds du bois ! C\'est pour ça qu\'on arrête au 50',4)}}
const pc=new T.Vector3(),pl=new T.Vector3();
function camera(){const o=P&&P.a5;if(!o||o.act!=='voy')return false;const w=cam.aspect<1?1.4:1,k=ss(o.at/(o.voy===2?2.8:5.4)),z=o.voy===2?6.5:mix(0,13.5,k);trailer.g.localToWorld(pc.set(6.4*w,3.1,z+(o.voy===2?3:1.5)));trailer.g.localToWorld(pl.set(0,2.7,z-1));pc.y=Math.max(pc.y,groundH(W,pc.x,pc.z)+1.3);cam.up.set(0,1,0);cam.position.copy(pc);cam.lookAt(pl);cSnap=true;return true}
B[0].onclick=()=>lance('voy');B[1].onclick=()=>lance('pn');B[2].onclick=()=>lance('vit');
return{place,panneaux,debut,tick,camera,la:()=>!!(P&&W.a50!=null&&la())}})();
