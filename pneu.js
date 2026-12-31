/* ---------- Les pneus ----------
   Voyage fini, tu fais le tour de tes pneus avant de remonter. Un flat : garage. Un flat au chargement : la chaîne lève l'essieu un peu,
   sinon le pneu d'à côté prend toute la charge pis t'en fais un 2e sur le même essieu.
   P.fl : n 1 ou 2 flats, sd côté, c essieu levé, vu, ch chaleur du pneu d'à côté. P.tp : le tour en fin de voyage */
window.PNEU=(()=>{
const Z=12.4,A=new T.Group(),R=[];trailer.g.add(A);
for(const s of[-1,1]){const w=new T.Mesh(wheelG,lam());w.position.set(s*1.08,.56,Z);A.add(w);const m=new T.Mesh(merge([cy(.62,.62,.5,18,'#131212',0,0,0,0,0,PI/2),bx(.62,.12,1.25,'#0d0c0c',0,-.36,0),bx(.05,.3,.34,'#3b3735',s*.27,.3,.3,.4)]),lam());m.position.set(s*1.08,.47,Z);m.scale.set(1,.8,1.04);m.visible=false;A.add(m);R.push([s,w,m])}
A.add(new T.Mesh(bx0(),lam()));function bx0(){return merge([bx(2,.16,.16,'#2a2829',0,.56,Z)])}
// la chaîne qui tient l'essieu, du frame jusqu'en bas
const C=new T.Group(),mg=new T.TorusGeometry(.06,.02,5,8),mm=ph({color:0xc3c7cc,shininess:120,specular:0xffffff});trailer.g.add(C);C.visible=false;
for(const s of[-1,1])for(let k=0;k<9;k++){const q=new T.Mesh(mg,mm);q.scale.y=1.5;q.position.set(s*.62,.64+k*.088,Z-.12);q.rotation.y=k%2?PI/2:0;C.add(q)}
const b=$('bpn'),n2=$('bpn2'),dit=(t,d=3)=>window.CAR?CAR.boss(t,d):say(t,d),cote=f=>f.sd<0?'à gauche':'à droite',ch=()=>P&&P.logs>LOGS*.2;
/* 120 livres d'air à frette dans un pneu : quand ça pète, tout l'bois l'entend */
const boum=()=>{snd.boum();shake=Math.max(shake,1.1);P.bump=1;for(let i=0;i<9;i++){const h=P.Ht,z=12.4,x=(P.fl?P.fl.sd:1)*1.3,n=boucane(P.x-Math.sin(h)*z+Math.cos(h)*x,P.y+.7,P.z+Math.cos(h)*z+Math.sin(h)*x,.5);if(n){n.no=1.5;n.m.material.color.set(W.c.snow?'#f0f4f8':W.A.road);n.v.set((Math.random()-.5)*7,1+Math.random()*2,(Math.random()-.5)*7)}}const o=P;setTimeout(()=>{if(P===o&&mode==='play')cb('Woh ! C\'tait-tu un pneu, ça ? J\'l\'ai entendu d\'icitte',0)},2300)};
const hasard=(p)=>window.FLAT===0?false:Math.random()<p;
function garde(){save.flat=P.fl?{n:P.fl.n,sd:P.fl.sd,c:P.fl.c,vu:P.fl.vu}:0;keep()}
function creve(vu){P.fl={n:1,sd:Math.random()<.5?-1:1,c:0,vu,ch:0,pas:0};garde()}
/* Appelé par reset() */
function debut(){P.tp=null;P.fl=null;P.flS=0;if(V!==CAMION)return;if(save.flat)P.fl=Object.assign({ch:0,pas:0},save.flat);else if(hasard(.16))P.flS=W.c.L*(.25+Math.random()*.6)}
/* Le voyage vient d'être attaché : un flat, ça se voit là */
function charge(){if(!P.fl&&(window.FLAT==='ch'||hasard(.13)))creve(0);if(!P.fl||P.fl.c)return;P.fl.vu=1;garde();setTimeout(()=>{if(P&&P.fl&&!P.fl.c&&mode==='play')dit(`Heille, t'as un flat en arrière ${cote(P.fl)} ! Lève ton essieu avec une chaîne, sinon tu vas en faire un 2e`,5)},2600)}
/* Pendant la tournée d'inspection */
function regarde(){if(!P.fl||P.fl.c||P.fl.vu)return false;P.fl.vu=1;garde();say(`T'as un flat en arrière ${cote(P.fl)} ! Lève l'essieu avec ta chaîne`,3.6);return true}
function peut(){return P.fl&&P.fl.vu&&!P.fl.c&&P.fl.n<2&&ch()&&mode==='play'&&!P.tp&&!P.ch&&!P.clos&&!P.dc&&!P.over&&!P.vire&&!P.arr&&!P.pou&&!(P.chn&&P.chn.k!==4)&&Math.abs(P.v)<.25}
const TOURP=['Fais le tour de tes pneus','Donne un coup de pied dedans','Regarde en arrière','Fais l\'autre bord'];
/* finish() passe par ici : vrai = attends, le tour est pas fini */
function fin(over){if(!P||V!==CAMION||over||P.susp||P.tpF||mode!=='play'||P.gc===1||W.c.car&&!P.gc&&save.volC!==0)return false;if(!P.tp){P.tp={k:0,t:0};inp.gaz=0;P.gear=0;knob();dit('Avant de remonter, regarde tes pneus',3)}return true}
function passe(){if(!P||!P.tp)return;P.tpF=1;P.tp=null;b.hidden=n2.hidden=true;garde();finish()}
function garage(){const f=P.fl;snd.air();const cout=window.PROP&&PROP.flat?PROP.flat(f.n):0;P.t+=30*f.n;P.fl=null;garde();const f0=P;if(window.CAR&&CAR.noir)CAR.noir(()=>{if(P===f0){pose();P.tp={k:6,t:0};say(`${f.n>1?'Deux pneus neufs':'Pneu neuf'} posé${f.n>1?'s':''} au garage${cout?`, ${espace(cout)} $`:''}`,3)}});else P.tp={k:6,t:0}}
function clic(){if(!P||mode!=='play')return;const o=P.tp;
 if(!o){if(!peut())return;P.v=0;P.hold=true;const f=P.fl;f.pas++;P.t+=4;if(f.pas===1){snd.clunk();say('Ta chaîne est autour de l\'essieu, accrochée au frame',2)}else{f.c=1;garde();snd.grind();shake=Math.max(shake,.12);say('L\'essieu est levé un peu, le pneu d\'à côté force pus. Au moulin, tu le changes',4)}return}
 if(Math.abs(P.v)>.3)return;
 if(o.k<4){o.k++;o.t=0;P.t+=3;snd.thud(.25);if(o.k===4){if(P.fl){P.fl.vu=1;garde();say(P.fl.n>1?'Deux flats sur le même essieu ! Ça remonte pas de même':`T'as un flat ${cote(P.fl)} ! Va le changer avant de remonter`,3.6)}else say('Tes pneus sont beaux. Tu peux remonter',3)}else say(['','Le devant pis les drives sont durs','L\'essieu d\'en avant est beau','Les lumières marchent, regarde l\'autre bord'][o.k],1.6)}
 else if(o.k===4&&P.fl){o.k=5;garage()}else if(o.k===4||o.k===6)passe()}
function pose(){const f=P&&P.fl;A.position.y+=((f&&f.c?.24:0)-A.position.y)*.12;C.visible=!!(f&&(f.c||f.pas>0));C.scale.y=1;for(const[s,w,m]of R){const x=!!f&&(f.n>1||f.sd===s);w.visible=!x;m.visible=x;if(!x)w.rotation.x=f&&f.c?w.rotation.x:-(P?P.spin:0)/.56}}
function tick(dt){if(!P)return;pose();const f=P.fl,v=Math.abs(P.v),play=mode==='play',o=P.tp;
 if(o){P.hold=o.k>0||v<1.5;P.v*=Math.exp(-dt*2.2);if(v<.6)P.v=0;o.t+=dt}
 else if(play&&V===CAMION&&ch()&&!P.ch&&!P.over&&!P.clos&&!P.dc){
  if(P.flS&&!f&&P.s>P.flS&&P.s<W.c.L&&v>5){P.flS=0;creve(0);snd.thud(.5);P.bump=Math.max(P.bump,.2)}
  if(f&&!f.c&&v>1){if(!f.vu&&!f.cb&&(f.d=(f.d||0)+v*dt)>500){f.cb=1;f.vu=1;garde();cb('Heille, t\'as un flat en arrière sur ta trailer. Arrête pis chaîne ton essieu',0)}
   if(f.n<2){f.ch+=v*dt/Math.max(700,W.c.L*.45);if(f.ch>.6&&!f.av){f.av=1;say('Le pneu d\'à côté chauffe, y porte toute la charge !',3)}if(f.ch>=1){f.n=2;garde();shake=Math.max(shake,.5);boum();avis('','flat');say('BOUM ! Un 2e flat sur le même essieu. Va-t\'en tranquillement',4.5)}}
   P.vib=Math.max(P.vib,Math.min(f.n>1?.6:.2,v/(f.n>1?9:40)))}
  if(f&&f.n>1&&v>6)P.v*=Math.exp(-dt*.05)}
 // l'été, chargé, passé 60 : les pneus chauffent, pis y pètent
 if(!o&&play&&V===CAMION&&ch()&&!P.over){const vx=window.AIRL?AIRL.vite():60,x=(v*3.6-vx-1)/20;P.pnC=clamp((P.pnC||0)+dt*(W.temp>=22&&x>0?x*(window.AIRL?AIRL.chau():.05)*(1+(W.temp-25)*.06):-.014+.02*Math.min(0,x)),0,1);
  if(P.pnC>.02&&!P.pnA&&msgT<=0){P.pnA=1;say(`Y fait ${W.temp} dehors. Chargé, reste à ${vx}, sinon tes pneus vont chauffer`,3.4)}
  if(P.pnC>.6&&!P.pnB){P.pnB=1;say('Ça sent l\'caoutchouc ! Ralentis en bas de '+vx+', tes pneus vont péter',3.4)}else if(P.pnC<.3)P.pnB=0;
  if(P.pnC>=1){P.pnC=.35;P.pnB=0;shake=Math.max(shake,.5);boum();if(P.fl){P.fl.n=2;P.fl.vu=1;P.fl.c=0;garde()}else creve(1);avis('','flat');say(P.fl.n>1?'BOUM ! Un 2e pneu de pété. T\'allais trop vite pour la chaleur':'BOUM ! 120 livres d\'air qui pètent, y a trop chauffé. Arrête, lève l\'essieu avec ta chaîne',4.5)}}
 let t='',u='';if(o&&play&&v<.3){t=o.k<4?TOURP[o.k]:o.k===4?(P.fl?'Va au garage, change-le':'Remonte dans ton truck'):o.k===6?'Remonte dans ton truck':'';if(o.k<=4&&(o.k<4||P.fl))u=P.fl&&P.fl.vu?'Remonte avec ton flat':'Pas le temps, pars'}
 else if(!o&&peut())t=P.fl.pas?'Lève l\'essieu un peu':'Passe ta chaîne sur l\'essieu';
 if(b.hidden!==!t)b.hidden=!t;if(t&&b.textContent!==t)b.textContent=t;if(n2.hidden!==!u)n2.hidden=!u;if(u&&n2.textContent!==u)n2.textContent=u}
const VUES=[[-6.5,3.2,-1,0,1.2,4],[-6,2.4,3,0,.9,6],[-5,2.1,15.6,-.6,.8,11.6],[2.5,3,20,0,1.2,12],[5.4,2.1,15.2,.6,.8,11.4]];const pc=new T.Vector3();
function camera(){const o=P&&P.tp,f=P&&P.fl;let c;if(o){if(Math.abs(P.v)>.6)return false;c=o.k>=4&&f&&f.sd<0?VUES[2]:VUES[Math.min(4,o.k)]}else if(f&&f.pas>0&&!f.fait&&Math.abs(P.v)<.25){if(f.c&&(f.tc=(f.tc||0)+1)>150)f.fait=1;c=f.sd<0?[-4.4,1.7,15,-.6,.7,12.2]:[4.4,1.7,15,.6,.7,12.2]}else return false;
 const p=cam.aspect<1?1.35:1,q=trailer.g.localToWorld(new T.Vector3(c[0]*p,c[1],c[2])),l=trailer.g.localToWorld(new T.Vector3(c[3],c[4],c[5]));q.y=Math.max(q.y,groundH(W,q.x,q.z)+1);cam.up.set(0,1,0);if(pc.distanceTo(q)>40)pc.copy(q);else pc.lerp(q,.09);cam.position.copy(pc);cam.lookAt(l);cSnap=true;return true}
b.onclick=clic;n2.onclick=()=>{if(P&&P.tp&&P.tp.k<=4)passe()};
addEventListener('keydown',e=>{if(e.code==='Enter'&&mode==='play'&&!b.hidden&&!e.repeat){e.preventDefault();clic()}});
return{debut,charge,regarde,fin,passe,clic,tick,camera}})();
