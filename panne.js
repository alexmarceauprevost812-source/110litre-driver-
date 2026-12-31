/* ---------- Un truck en panne bloque le grand chemin ----------
   C'est rare. Tu t'arrêtes, tu débarques faire le tour, tu dis au CB c'qu'y a de brisé. Y dépinne, son truck se tasse tout seul,
   toi tu dépinnes ton trailer, tu pinnes le sien juste pour le tasser, tu le dépinnes, pis tu retournes chercher le tien.
   P.pan : s sa place, k où on est rendu, act on est débarqué, auto on l'a vu dans l'animation */
window.PANNE=(()=>{
const b=$('bpan'),b2=$('bpan2'),h=()=>W.c.half,Y2=.2;
const CAUSE=[['Sa driveline d\'en arrière est pétée, a pend en d\'sous','driveline pétée'],['Son différentiel a lâché, y a d\'l\'huile partout à terre','différentiel fini'],['Sa clutch est finie, a glisse, a tire pus chargé','clutch finie'],['Son turbo a fondu, y a pus de force pour tirer','turbo fondu']];
const gars=(t,q='Le gars en panne')=>{cb(t);$('cb').textContent=q+' : '+t;window.CAR&&CAR.VX.dit(t,1.05)};
let X=null,mx=null,rare=0;
/* Une place droite pis pas trop en pente */
function place0(){for(let n=0;n<40;n++){const s=W.c.L*(.3+Math.random()*.38);let ok=s>420&&s<W.c.L-260;for(let u=-60;u<=100&&ok;u+=10){const q=at(W,s+u,0);if(Math.abs(q.p)>.035||Math.abs(wrap(at(W,s+u+10,0).h-q.h))>.09)ok=false}if(ok&&W.ponts.some(([a,c])=>s>a-90&&s<c+120))ok=false;if(ok)return s|0}return 0}
const bon=()=>V===CAMION&&W.c.main&&!W.c.mont&&!W.c.rond;
function debut(force){if(X){W.scene.remove(X.t,X.r);X=null}P.pan=null;b.hidden=b2.hidden=true;if(!bon())return false;const p=window.PAN!=null?PAN:.05;if(!force&&Math.random()>=p)return false;const s=place0();if(!s)return false;P.pan={s,k:0,c:CAUSE[Math.random()*CAUSE.length|0],d:1.2};return true}
function modele(){if(X)return;const x=autre(rngOf(P.pan.s),W.own,1,W.c.snow),[t,r]=x.g.children.slice(),am=new T.MeshBasicMaterial({color:0xffa11a,fog:false});W.own.push(am);X={t,r,am};W.scene.add(t,r);
 const f=new T.Mesh(merge([bx(.34,.2,.1,'#fff',-1.5,1.4,13.25),bx(.34,.2,.1,'#fff',1.5,1.4,13.25)]),am);r.add(f);
 // les pattes, à terre quand le trailer est dépinné
 X.pr=pattes();r.add(X.pr);if(!trailer.pat){trailer.pat=pattes();trailer.g.add(trailer.pat)}trailer.pat.visible=false;X.pr.visible=false;
 const p=P.pan;mx={t:{s:p.s,d:p.d,y:Y2},r:{s:p.s,d:p.d,y:Y2}};pose1(X.t,mx.t);pose1(X.r,mx.r)}
const pattes=()=>new T.Mesh(merge([-1,1].flatMap(s=>[bx(.14,1.25,.14,'#4b4e53',s*.8,.62,3.35),bx(.36,.08,.36,'#2b2c2f',s*.8,.05,3.35)])),lam());
function mettre(g,x,z,H){const q=near(W,x,z,46)||{s:P.s,d:0},y=Math.abs(q.d)>h()?groundH(W,x,z):at(W,q.s,0).y+crown(h(),q.d);g.rotation.order='YXZ';g.position.set(x,y,z);g.rotation.set(at(W,q.s,0).p*Math.cos(wrap(H-at(W,q.s,0).h)),-H,0)}
function pose1(g,m){const q=at(W,m.s,m.d);mettre(g,q.x,q.z,q.h+m.y)}
const pt=(s,d)=>{const q=at(W,s,d);return new T.Vector3(q.x,0,q.z)};
/* Un bout de chemin à faire : les points, reculons ou pas, qui on traîne */
function va(l,o={}){const c=new T.CatmullRomCurve3(l,false,'centripetal'),L=c.getLength();return Object.assign({c,L,D:L/(o.v||4)+1.2,t:0},o)}
const av=(g,n)=>new T.Vector3(g.x+Math.sin(g.H)*n,0,g.z-Math.cos(g.H)*n);
function roule(o,m,dt){o.t+=dt;const u=ss(clamp(o.t/o.D,0,1)),e=clamp(u,.0005,.9995),p=o.c.getPointAt(clamp(u,0,1)),t=o.c.getTangentAt(e),H=Math.atan2(t.x,-t.z)+(o.rev?PI:0),dx=p.x-m.x,dz=p.z-m.z,ds=Math.hypot(dx,dz)*(o.rev?-1:1);m.x=p.x;m.z=p.z;m.H+=wrap(H-m.H)*Math.min(1,dt*3.4);if(o.fin&&u>.8)m.H+=wrap(o.fin-m.H)*Math.min(1,dt*4);m.v=ds/dt;
 if(o.tr){const r=o.tr;r.x=m.x;r.z=m.z;r.H+=ds/8.5*Math.sin(m.H-r.H)}return o.t>=o.D}
/* Les étapes : un bouton, ou un bout de route qui se fait tout seul */
const S=[
 ['Baisse tes pattes',()=>{trailer.pat.visible=true;snd.clunk();say('Tes pattes sont à terre, ton trailer tient tout seul',2)}],
 ['Débranche l\'air pis les lumières',()=>{snd.air();say('Tes brakes de trailer sont barrés, y bougera pas',2)}],
 ['Tire ta pin, dépinne',()=>{snd.thud(.6);const p=P.pan;p.nt={x:P.x,z:P.z,H:P.Ht,s:P.s,d:P.d};p.m={x:P.x,z:P.z,H:P.H,v:0};p.o=p.nt;X.pr.visible=true;p.lui={m:{x:X.t.position.x,z:X.t.position.z,H:-X.t.rotation.y,v:0}};p.lui.r=va([av(p.lui.m,0),av(p.lui.m,14),pt(p.s+34,h()*.7),pt(p.s+62,h()+2.4),pt(p.s+84,h()+2.6)],{v:3.6});gars('J\'ai tiré ma pin. Mon truck avance encore tout seul, j\'me tasse en avant')}],
 [0,()=>{const p=P.pan,r=p.R,L=-(h()-.2);return va([av(p.m,0),av(p.m,8),pt(p.s-19,L),pt(p.s-6,L-.5),pt(p.s+7,L+.6),av(r,17),av(r,27)],{v:4.6,fin:r.H,cam:1})}],
 ['Recule, pinne son trailer',()=>0],
 [0,()=>{const p=P.pan;return va([av(p.m,0),av(p.R,14),av(p.R,0)],{v:2,rev:1,fin:p.R.H,cam:2})}],
 ['Barre la pin, branche l\'air, lève ses pattes',()=>{snd.thud(.8);snd.air();shake=.2;X.pr.visible=false;say('C\'est pinné. Tasse-le tranquillement, y est chargé',2.4)}],
 ['Tasse-le su\'l bord du chemin',()=>0],
 [0,()=>{const p=P.pan,B=h()+2.7;return va([av(p.m,0),av(p.m,9),pt(p.s+22,B-1.4),pt(p.s+36,B),pt(p.s+50,B)],{v:3,tr:p.R,cam:1})}],
 ['Baisse ses pattes, tire la pin',()=>{snd.clunk();snd.thud(.5);X.pr.visible=true;gars('T\'es un champion ! Y bloque pus personne, la dépanneuse va s\'arranger avec')}],
 ['Retourne chercher ton trailer',()=>0],
 [0,()=>{const p=P.pan;return va([av(p.m,0),av(p.m,9),pt(p.s+66,h()-1.6),pt(p.s+76,1.2),pt(p.s+86,.6)],{v:4.6,cam:1})}],
 [0,()=>{const p=P.pan,o=p.o;return va([av(p.m,0),pt(p.s+66,.2),pt(p.s+20,0),av(o,30),av(o,14),av(o,0)],{v:6,rev:1,fin:o.H,cam:2})}],
 ['Pinne ton trailer, barre la pin',()=>{snd.thud(.8);shake=.2;const p=P.pan;Object.assign(P,{x:p.o.x,z:p.o.z,H:p.o.H,Ht:p.o.H});p.nt=null;say('C\'est barré. Tire un p\'tit coup dessus pour être sûr',2)}],
 ['Branche l\'air, lève tes pattes',()=>{snd.air();trailer.pat.visible=false}]];
function etape(){const p=P.pan;p.e++;const s=S[p.e];if(!s){fini();return}if(!s[0])p.r=s[1]()}
function fini(tow){const p=P.pan;p.k=9;p.act=0;p.r=null;p.nt=null;if(trailer.pat)trailer.pat.visible=false;P.v=0;P.hold=true;P.gear=save.easy?1:0;if(P.hi)range();knob();cSnap=true;P.offT=0;save.pan=(save.pan||0)+(tow?0:1);keep();
 if(!tow){gars(`Chemin débloqué ! Merci ${window.RADIO?RADIO.moi():''}, t'es un vrai`,'Un chauffeur');P.net=(P.net||0)+2}say(tow?'La dépanneuse l\'a tassé. Quinze minutes de perdues':'Le chemin est débloqué, à cause de toi. Repars tranquillement',4);
 if(p.auto){const o=P;setTimeout(()=>{if(P===o&&mode==='play'&&window.CAR)CAR.gcFin()},4200)}}
function clic(){const p=P&&P.pan;if(!p||mode!=='play')return;
 if(p.k===1){p.k=2;p.act=1;p.t=0;P.v=0;P.hold=true;inp.gaz=0;P.gear=0;knob();say('Tu débarques, tu fais le tour de son truck',2.4);snd.clunk()}
 else if(p.k===3)infos();
 else if(p.k===4){p.k=5;p.e=-1;p.R={x:X.r.position.x,z:X.r.position.z,H:-X.r.rotation.y};etape()}
 else if(p.k===5&&S[p.e]&&S[p.e][0]){S[p.e][1]();P.t+=4;etape()}}
/* Au CB : c'qu'y a de brisé, pis qu'y faut dépinner le trailer */
function infos(){const p=P&&P.pan;if(!p||p.k!==3)return false;p.k=3.5;p.t=0;cb(`Truck en panne au ${kmTxt(p.s)}, ${p.c[1]}, y bloque le chemin. Faut dépinner le trailer pis l'tasser`,1);P.appT=P.t;return true}
function attends(){const p=P&&P.pan;if(!p||p.k!==4)return;const o=P,f=()=>{if(P!==o)return;P.t+=900;const B=h()+2.7;pose1(X.r,{s:p.s+44,d:B,y:0});pose1(X.t,{s:p.s+44,d:B,y:0});fini(1)};p.k=8;window.CAR&&CAR.noir?CAR.noir(f):f()}
function tick(dt){const p=P&&P.pan;if(!p||mode!=='play'||P.over||P.clos){if(!b.hidden)b.hidden=true;if(!b2.hidden)b2.hidden=true;return}
 const g=p.s-P.s,v=Math.abs(P.v);if(X)X.am.color.setHex(Math.sin(P.t*7+performance.now()*.006)>0?0xffa11a:0x3a2408);
 if(!X&&g<650)modele();
 if(p.k<9&&g<620)for(const e of W.ents)if(!e.done&&e.kind!=='moose'&&e.s>P.s-60&&e.s<p.s+700){e.done=1;e.g.visible=false}
 if(p.k===0){if(!p.d1&&g<430){p.d1=1;cb(`Attention, y en a un d'arrêté en travers du chemin au ${kmTxt(p.s)}. Y est bizarre, y bouge pus`)}
  if(!p.d2&&g<190){p.d2=1;say('Ralentis ! Truck en travers du chemin, ses flasheurs sont allumés',3)}
  if(p.auto&&g>42){const s=P.s+Math.min(15,Math.max(1.2,Math.sqrt(Math.max(0,2*1.5*(g-41)))))*dt,q=at(W,s,2.6);Object.assign(P,{s,d:2.6,x:q.x,z:q.z,y:q.y,yt:undefined,H:q.h,Ht:q.h,v:(s-P.s)/dt,gear:3,hold:false,offT:0});p.va=1}else if(p.auto&&p.va){P.v=0;P.hold=true;P.gear=0;knob();p.va=0}
  if(g<22.5&&P.v>0){if(P.v>1.2)bang('Tu l\'as accroché en arrière !',0,14);P.v=0;P.hold=true}
  if(g<78&&Math.abs(P.v)<.25){p.k=1;p.t=0;say(p.c&&'Y a de quoi de bizarre. Va voir c\'qu\'y a',2.6)}}
 else if(p.k===1){if(v>1.5){p.k=0}if(g<22.5&&P.v>0){P.v=0;P.hold=true}}
 else if(p.k<9&&p.act){p.t+=dt;P.t+=dt;P.v=0;P.hold=true;P.rpm+=(ral()-P.rpm)*Math.min(1,dt*3);P.bump*=Math.exp(-dt*6);P.vib*=Math.exp(-dt*4);
  if(p.k===2&&p.t>8){p.k=3;say(p.c[0]+' !',4)}
  else if(p.k===3.5&&p.t>2.6&&!p.g1){p.g1=1;gars('Ouais, chus pogné ben raide. Mon truck avance, mais y tire pus l\'trailer. J\'vas dépinner')}
  else if(p.k===3.5&&p.t>6.6){p.k=4;cb('Le mécano est à deux heures d\'icitte. Quelqu\'un peut-tu l\'tasser ?')}
  if(p.k===5){const r=p.r;if(p.lui&&p.lui.r){if(roule(p.lui.r,p.lui.m,dt))p.lui.r=null;mettre(X.t,p.lui.m.x,p.lui.m.z,p.lui.m.H)}
   if(r){if(roule(r,p.m,dt)){p.r=null;p.m.v=0;if(r.fin)p.m.H=r.fin;etape()}if(P.pan.k===5){P.spin+=p.m.v*dt;const s0=p.m.H-(p.h0==null?p.m.H:p.h0);p.h0=p.m.H;P.st+=(clamp(s0/dt*(r.rev?-1.6:1.6),-1,1)-P.st)*Math.min(1,dt*4)}}
   if(p.m&&p.nt!==undefined&&P.pan.k===5&&p.nt){const q=near(W,p.m.x,p.m.z,46);P.x=p.m.x;P.z=p.m.z;P.H=P.Ht=p.m.H;P.rpm+=(ral()+(r?.32:0)-P.rpm)*Math.min(1,dt*4);if(q){P.y=Math.abs(q.d)>h()?groundH(W,P.x,P.z):at(W,q.s,0).y+crown(h(),q.d);P.yt=undefined;P.pitch=at(W,q.s,0).p*Math.cos(wrap(P.H-at(W,q.s,0).h))}}
   if(p.R&&(r&&r.tr))mettre(X.r,p.R.x,p.R.z,p.R.H)}}
 let t='',u='';if(p.k===1)t='Débarque, va voir c\'qu\'y a';else if(p.k===3)t='CB : dis c\'qu\'y a de brisé';else if(p.k===4){t='J\'dépinne le mien, j\'vas l\'tasser';u='Attends la dépanneuse'}else if(p.k===5&&S[p.e]&&S[p.e][0]&&!(p.lui&&p.lui.r&&p.e===4))t=S[p.e][0];
 if(b.hidden!==!t)b.hidden=!t;if(t&&b.textContent!==t)b.textContent=t;if(b2.hidden!==!u)b2.hidden=!u;if(u&&b2.textContent!==u)b2.textContent=u}
/* Ton trailer reste où tu l'as laissé */
function pose(){const o=P.pan.nt;mettre(trailer.g,o.x,o.z,o.H)}
const TOUR=[[-19,-6,2.6],[-6,-7.4,2.3],[9,-5.4,2.2],[12,3.5,2.3],[3,7.6,2.2],[-12,7.4,2.6]],vp=new T.Vector3(),vl=new T.Vector3(),a1=new T.Vector3(),a2=new T.Vector3();
function camera(dt){const p=P&&P.pan;if(!p||!p.act&&!(p.auto&&p.k<2))return false;const w=cam.aspect<1?1.35:1;let sp=4;
 if(p.k===2){const u=clamp(p.t/8,0,.999)*(TOUR.length-1),i=u|0,f=ss(u-i),A=TOUR[i],B=TOUR[i+1],q=at(W,p.s+mix(A[0],B[0],f),p.d+mix(A[1],B[1],f)*w);a1.set(q.x,Math.max(q.y,groundH(W,q.x,q.z))+mix(A[2],B[2],f),q.z);const l=at(W,p.s+mix(-8,3,Math.min(1,u/3)),p.d);a2.set(l.x,l.y+1.5,l.z)}
 else if(p.k===5&&p.r&&p.m){const q=near(W,p.m.x,p.m.z,46)||{s:p.s,d:0},k=at(W,q.s+(p.r.cam===2?15:-17)*w,-(h()+1.5));a1.set(k.x,Math.max(k.y,groundH(W,k.x,k.z))+(p.r.cam===2?7.5:9.5)*w,k.z);a2.set(p.m.x,P.y+1.5,p.m.z);sp=2.4}
 else if(p.k<2&&p.auto){const k=at(W,P.s-19*w,-5.5);a1.set(k.x,k.y+7.5*w,k.z);const l=at(W,P.s+16,1);a2.set(l.x,l.y+1.4,l.z)}
 else{const c=p.k===5?p.m||{x:P.x,z:P.z}:{x:X.r.position.x,z:X.r.position.z},q=near(W,c.x,c.z,46)||{s:p.s,d:0},k=at(W,q.s-1+(p.k===5?6:-15)*w,-(h()+2));a1.set(k.x,Math.max(k.y,groundH(W,k.x,k.z))+4.4*w,k.z);const l=at(W,q.s-(p.k===5?2:5),q.d);a2.set(l.x,l.y+1.6,l.z)}
 if(!p.cv||vp.distanceTo(a1)>90){vp.copy(a1);vl.copy(a2);p.cv=1}else{const k=Math.min(1,(dt||.016)*sp);vp.lerp(a1,k);vl.lerp(a2,Math.min(1,k*1.8))}
 cam.up.set(0,1,0);cam.position.copy(vp);cam.lookAt(vl);cSnap=true;return true}
b.onclick=clic;b2.onclick=attends;addEventListener('keydown',e=>{if(e.code==='Enter'&&mode==='play'&&!b.hidden&&!e.repeat){e.preventDefault();clic()}});
return{debut,tick,pose,camera,infos,clic,tombe:()=>{const p=window.PAN!=null?PAN:.07;return Math.random()<p},auto(){if(!P.pan&&!debut(1))return false;const p=P.pan;p.auto=1;const s=p.s-235,q=at(W,s,2.6);Object.assign(P,{s,d:2.6,x:q.x,z:q.z,y:q.y,yt:undefined,H:q.h,Ht:q.h,v:14,run:true,hold:false});W.insp.forEach(o=>o.fait=1);modele();return true},get S(){return S}}})();
