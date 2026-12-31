/* ---------- Les grosses montagnes ----------
   Une longue descente à pic, pis une épingle en bas. Faut la descendre en 3 tout l'long, avec tes têtes de Jacob.
   Trop haut en vitesse, le moteur le tient pus : y s'emballe, tes brakes brûlent, pis tu vires pas en bas.
   c.mon : [[a,b],...] W.mon : a en haut, b en bas, pe la pente */
window.MONT=(()=>{
const lourd=()=>P.logs>LOGS*.35,dans=()=>(W.mon||[]).find(z=>P.s>z.a+15&&P.s<z.b);
function batir(){W.mon=null;const c=W.c;if(!c.mon||c.v!==CAMION)return;W.mon=c.mon.map(([a,b])=>({a,b,pe:Math.round((hAt2(a)-hAt2(b))/(b-a)*100)}));
 for(const z of W.mon){pancarte(z.a-130,z,`${z.pe} %  ${Math.round((z.b-z.a)/50)*50} m`,'DESCENDS EN 3');pancarte(z.a-18,z,'EN 3 TOUT L\'LONG','ÉPINGLE EN BAS')}}
const hAt2=s=>at(W,s,0).y;
function pancarte(s,z,t1,t2){s=Math.max(14,s);const c=document.createElement('canvas');c.width=384;c.height=256;const x=c.getContext('2d');x.fillStyle='#17150f';x.fillRect(0,0,384,256);x.fillStyle='#ffc21f';x.fillRect(8,8,368,240);x.fillStyle='#17150f';x.beginPath();x.moveTo(30,30);x.lineTo(354,128);x.lineTo(30,128);x.fill();x.save();x.translate(170,62);x.rotate(.293);x.fillRect(-34,-22,46,20);x.fillRect(16,-16,18,14);for(const w of[-26,-10,4,24]){x.beginPath();x.arc(w,2,6,0,7);x.fill()}x.restore();
 x.textAlign='center';x.font='700 44px system-ui,sans-serif';x.fillText(t1,192,178,350);x.fillText(t2,192,228,350);const tx=new T.CanvasTexture(c),m=new T.MeshBasicMaterial({map:tx,color:W.c.nuit?0xb9b9b9:0xffffff}),g=new T.PlaneGeometry(3,2),po=new T.CylinderGeometry(.06,.06,3,6),pm=new T.MeshLambertMaterial({color:0x8b8f92});W.own.push(tx,m,g,po,pm);
 const e=at(W,s,hAt(W,s)+2),G=new T.Group(),f=new T.Mesh(g,m);f.position.set(0,3.4,.08);G.add(f);for(const d of[-1.1,1.1]){const k=new T.Mesh(po,pm);k.position.set(d,1.5,0);G.add(k)}G.position.set(e.x,groundH(W,e.x,e.z),e.z);G.rotation.y=-e.h;W.scene.add(G)}
/* Le moteur retient ben moins que d'habitude : c'est tes têtes qui font la job. En 3 avec 6 têtes, y descend tranquille à 12 ou 13 */
function force(a,g,dec){if(!lourd()||!dans()||dec||g<=0)return a;const w=P.v/topOf(g),j=P.jk|0;if(!inp.gaz&&w>.3)a+=V.eb*Math.min(V.cap,(P.pfo||1)/P.m*V.k/topOf(g))*w*.85;if(j){const G=g<=2?1.3:g<=3?1:g===4?.72:g===5?.5:.35;a+=1.55*(mt().jk||1)*j/3*Math.min(V.cap,V.k/topOf(g))*P.rpm-.7*j/3*w*G}if(w<=1)return a;return a+(w-1)*9*(1-[.1,.2,.4,.7][j]*(g<=3?1:g===4?.52:.26))}
function tick(dt){if(!P||mode!=='play'||V!==CAMION||!W.mon||P.over||P.clos)return;const z=W.mon.find(z=>P.s<z.b+110&&P.s>z.a-260);if(!z||!lourd())return;const m=P.mon&&P.mon.z===z?P.mon:(P.mon={z,t:0,t3:0,br:0,h:0,e:0,v:0}),d=z.a-P.s;
 if(d>0){if(d<240&&!m.cb){m.cb=1;cb(`Grosse montagne en avant, ${z.pe} %, ${Math.round((z.b-z.a)/50)*50} mètres, pis une épingle en bas. Descends ça en 3, toutes tes têtes`)}if(d<85&&!m.av&&(P.gear>3||P.v>4.2)){m.av=1;say('Baisse en 3 AVANT de descendre ! Rendu dans l\'milieu, y sera trop tard',3.6)}return}
 if(P.s<z.b){m.t+=dt;const g=P.gear,w=g>0?P.v/topOf(g):0;m.v=Math.max(m.v,P.v);if(g>0&&g<=3)m.t3+=dt;if(inp.fr)m.br+=dt;m.h=Math.max(m.h,P.heat);
  if(!m.j&&g>0&&g<=3&&(inp.jk|0)<2&&msgT<=0&&m.t>2){m.j=1;say('Y pousse ! Mets tes têtes de Jacob, les 6',2.6)}
  else if(!m.g&&g>3&&msgT<=0&&m.t>1.5){m.g=1;say(`T'es en ${g}. Freine, pis rentre en 3 pendant qu'y est encore temps`,3)}
  // trop de tours : ça débarque de vitesse
  if(w>1.3&&inp.jk<4){m.e+=dt;P.vib=Math.max(P.vib,.12);if(m.e>.9&&!m.a){m.a=1;snd.horn(1);setTimeout(()=>snd.horn(0),700);say('Y s\'emballe ! Freine, freine !',2)}if(m.e>2.6&&!m.p){m.p=1;P.gear=0;if(P.hi)range();knob();snd.grind();snd.thud(.8);shake=Math.max(shake,.5);P.neu=-20;say('Y a débarqué de vitesse ! T\'as pus rien que tes brakes',4)}}else m.e=Math.max(0,m.e-dt);
  if(m.p&&P.gear>0&&P.v<topOf(P.gear)*1.15)m.p=0;return}
 if(P.s>z.b+75&&!m.f){m.f=1;P.monN=(P.monN||0)+1;const r=m.t3/Math.max(1,m.t);
  if(m.a)say('T\'as viré, mais t\'as passé proche. La prochaine fois : en 3 avant de descendre',4);
  else if(r>.9&&m.h<.35)say(m.br<4?'Descendu en 3 sur tes têtes de Jacob, pas une brake. Ça, c\'est un chauffeur !':'Belle descente ! En 3, tes brakes sont encore frettes',4);
  else say(m.h>.6?'T\'as viré, mais ça sent la brake. Sers-toi plus de ton Jacob':'T\'es en bas ! En 3 tout l\'long, ça va encore mieux',4)}}
return{batir,tick,force,dans}})();
