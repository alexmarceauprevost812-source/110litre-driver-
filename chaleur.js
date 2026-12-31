/* ---------- La chaleur dans la cabine ----------
   Aux pieds, dans la vitre, ou les deux. L'hiver, si y en a pas dans la vitre, la neige colle pis ça givre à partir des bords.
   save.cha : 0 aux pieds, 1 dans la vitre, 2 les deux (d'habitude). P.giv : le givre, 0 à 1 ; P.pdF : les pieds gelés, 0 à 1.
   La neige qui fond fait de l'eau, pis l'eau gèle su' les wipers : P.glw, la glace, 0 à 1. Pleins de glace, y essuient pus. Arrête pis fais-les claquer */
window.CHALEUR=(()=>{
const b=$('bcha'),NM=['aux pieds','dans la vitre','pieds et vitre'],G=new T.Group(),lay=[0,1].map(k=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');let r=17+k*8;const a=()=>(r=(r*16807)%2147483647)/2147483647;
 // k 0 : les bords et les coins ; k 1 : la vitre au complet, avec des étoiles de givre
 const im=g.createImageData(1024,512),d=im.data;for(let y=0;y<512;y++)for(let x=0;x<1024;x++){const u=(x-175)/650,v=(y-135)/255,e=Math.min(u,1-u,v,1-v)*2,n=Math.sin(x*.031+Math.sin(y*.023)*3)*.5+Math.sin(y*.047+x*.013)*.5,q=k?.5+.18*n:clamp(1.05-e*2.6+n*.13,0,1),i=(y*1024+x)*4;d[i]=232;d[i+1]=241;d[i+2]=248;d[i+3]=255*clamp(q*(.82+a()*.3),0,.97)}g.putImageData(im,0,0);
 g.strokeStyle='rgba(255,255,255,.5)';for(let i=0;i<(k?150:210);i++){let x,y;if(k){x=a()*1024;y=a()*512}else{const s=a()*4|0;x=s<2?90+a()*790:s===2?90+a()*70:880-a()*70;y=s<2?(s?60+a()*50:425-a()*50):60+a()*365}const L=8+a()*26;g.lineWidth=.7+a()*1.3;for(let j=0;j<6;j++){const h=j*PI/3+a()*.3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(h)*L,y+Math.sin(h)*L);g.stroke()}}
 const m=new T.Mesh(new T.PlaneGeometry(4.6,2.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,fog:false,opacity:0}));m.position.set(-.1,3.35,-4.23+k*.004);m.renderOrder=8;m.visible=false;G.add(m);return m});
// les barres d'eau que des wipers gelés laissent
const ba=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');let r=31;const a=()=>(r=(r*16807)%2147483647)/2147483647,U=1024/4.6;g.lineCap='round';for(const[x,A1]of[[-1,-.75],[.3,-1.2]])for(let i=0;i<34;i++){const R=(.12+a()*.86)*U,h0=-PI/2-1.5+a()*.5,h1=-PI/2-A1-a()*.5;g.strokeStyle=`rgba(${a()<.5?'238,245,250':'196,212,224'},${.16+a()*.4})`;g.lineWidth=1.5+a()*a()*20;g.beginPath();g.arc((x+2.4)/4.6*1024,(4.5-2.74)/2.3*512,R,h0,h1);g.stroke()}
 const m=new T.Mesh(new T.PlaneGeometry(4.6,2.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,fog:false,opacity:0}));m.position.set(-.1,3.35,-4.232);m.renderOrder=8;m.visible=false;G.add(m);return m})(),bg=$('bgla');
const mode0=()=>save.cha==null?2:save.cha,frette=()=>!!(W.c.snow||W.temp<-3);
function met(n){save.cha=n==null?(mode0()+1)%3:n;keep();snd.clunk();say(`Chaleur : ${NM[save.cha]}`,1.3)}
function tick(dt){const ok=P&&V===CAMION&&mode==='play';if(!ok){if(!b.hidden)b.hidden=true;if(!bg.hidden)bg.hidden=true;G.visible=false;return}if(G.parent!==truck.g)truck.g.add(G);
 const f=frette();if(b.hidden===f)b.hidden=!f;const k=mode0(),t=`Chaleur : ${NM[k]}`;if(b.textContent!==t)b.textContent=t;
 if(P.giv==null){P.giv=0;P.pdF=0;P.glw=0;P.glK=0;P.glS=0;P.glC=null}
 // ce que la neige colle, contre ce que la chaleur fait fondre
 const st=W.c.snow===2?1:W.c.snow?.55:.25,col=f?st/62:0,fond=P.mort?0:k===1?1/9:k===2?1/16:0;P.giv=clamp(P.giv+(fond?-fond:col*(.6+.4*Math.min(1,Math.abs(P.v)/10)))*dt,0,1);
 // les deux en pleine tempête : y reste un peu de givre dans les coins
 if(fond&&f&&k===2&&W.c.snow===2)P.giv=Math.max(P.giv,Math.min(.16,(P.giT=Math.min(.16,(P.giT||0)+dt*.004))));
 P.pdF=clamp(P.pdF+(f&&k===1&&!P.mort?dt/150:-dt/25),0,1);
 // l'eau de la neige fondue gèle su' les wipers
 const av=P.glw;if(f&&fond&&W.c.snow)P.glw=Math.min(1,P.glw+dt*(W.c.snow===2?1/95:1/165)*(.35+.65*Math.min(1,Math.abs(P.v)/10)));else if(!f)P.glw=Math.max(0,P.glw-dt/30);
 if(msgT<=0&&P.glw>.5&&!P.gl1){P.gl1=1;say('Tes wipers se remplissent de glace, y laissent des barres d\'eau',3)}if(msgT<=0&&P.glw>.85&&!P.gl2){P.gl2=1;say('Tes wipers sont gelés ben dur ! Arrête à bonne place pis va les secouer',3.4)}
 const pret=Math.abs(P.v)<.25&&!inp.gaz&&!P.over&&!P.clos&&!P.ch&&!P.vire,arr=pret&&(P.glw>.35||P.glK>0);if(bg.hidden===arr)bg.hidden=!arr;
 // débarqué : chaque coup dans la vitre casse un boutte de glace
 if(P.glK>0){if(!pret){rentre()}else{P.v=0;P.hold=true;const x=P.glK>3?'Secoue-les dans la vitre':`Secoue encore, ${P.glK} coup${P.glK>1?'s':''}`;if(bg.textContent!==x)bg.textContent=x}}else if(bg.textContent!=='Débarque, va secouer tes wipers')bg.textContent='Débarque, va secouer tes wipers';
 if(P.glS>0){P.glS=Math.max(0,P.glS-dt*2.2);if(P.glS<.5&&!P.glB){P.glB=1;snd.thud(.35);snd.clunk();P.glw=Math.max(0,P.glw-P.glP);casse();if(P.glK<=0){P.glw=0;P.gl1=P.gl2=0;P.t+=20;P.nsec=(P.nsec||0)+1;say('La glace a toute cassé. Tes wipers essuient comme du monde',2.8);const f=P;setTimeout(()=>P===f&&rentre(),900)}}}
 for(const q of ec)if(q.t<1){q.t+=dt*1.1;q.v.y-=dt*4.2;q.m.position.addScaledVector(q.v,dt);q.m.rotation.x+=dt*q.r;q.m.rotation.z+=dt*q.r*.7;q.m.visible=q.t<1}
 window.WIPER&&WIPER.glace(P.glw);const g=P.giv;G.visible=(cabine.visible||poste.visible)&&(g>.02||P.glw>.4);ba.visible=G.visible&&P.glw>.4;ba.material.opacity=clamp((P.glw-.4)*1.7,0,.95);lay[0].visible=G.visible&&g>.02;lay[0].material.opacity=Math.min(1,g*2.1);lay[1].visible=G.visible&&g>.42;lay[1].material.opacity=clamp((g-.42)*1.75,0,.94);
 if(msgT<=0){if(g>.3&&k===0&&!P.gi1){P.gi1=1;say('La neige colle dans ta vitre ! Mets la chaleur dans la vitre',3)}else if(g>.72&&k===0&&!P.gi2){P.gi2=1;say('Tu vois pus rien, ta vitre est toute givrée. Mets la chaleur dedans !',3)}else if(P.pdF>.95&&!P.pd1){P.pd1=1;say('T\'as les pieds gelés ! Mets les deux, pieds pis vitre',3)}else if(P.gi1&&fond&&g<.04){P.gi1=P.gi2=0;say('Ta vitre est dégivrée',1.8)}}if(P.pdF<.2)P.pd1=0}
/* Les éclats de glace */
const eg=new T.BoxGeometry(1,1,1),em=new T.MeshBasicMaterial({color:0xe6f1f8,fog:false}),ec=[...Array(34)].map((_,i)=>{const q=new T.Mesh(eg,em);q.visible=false;q.scale.set(.012+(i%5)*.007,.01+(i%3)*.009,.008);q.renderOrder=9;truck.g.add(q);return{m:q,t:1,v:new T.Vector3(),r:5}});
function casse(){let n=0;for(const q of ec){if(q.t<1||n++>15)continue;if(q.m.parent!==truck.g)truck.g.add(q.m);const j=n&1,h=.15+Math.random()*.8,a=.5;q.m.position.set((j?.3:-1)-Math.sin(a)*h,2.78+Math.cos(a)*h,-4.2);q.v.set((Math.random()-.5)*1.7,.4+Math.random()*1.3,-.2-Math.random()*.6);q.r=4+Math.random()*9;q.t=0}}
function rentre(){P.glK=0;P.glS=0;if(P.glC!=null){camI=P.glC;P.glC=null;vue();cSnap=true}}
b.onclick=()=>met();bg.onclick=()=>{if(!P||P.glS>0||Math.abs(P.v)>.25)return;P.v=0;P.hold=true;if(!(P.glK>0)){P.glK=4;P.glP=P.glw/4;if(camI!==0){P.glC=camI;camI=0;vue();cSnap=true}snd.air();say('Tu débarques, tu lèves tes wipers. Y sont pris dans la glace',2.4);return}P.glK--;P.glS=1;P.glB=0};

addEventListener('keydown',e=>{if(e.code==='KeyK'&&!e.repeat&&mode==='play'&&V===CAMION&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))met()});
return{tick,met}})();
