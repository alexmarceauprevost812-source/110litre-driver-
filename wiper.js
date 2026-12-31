/* ---------- Les wipers ----------
   Y partent tout seuls quand la vitre se salit ou quand y mouille. Y nettoient leur rond ; la saleté reste dans les coins, où y passent pas.
   Pour une vitre ben propre, faut la laver à main. L'vendredi, on remplit le lave-vitre. save.car.lav : c'qu'y reste, 0 à 1 ; lavS la semaine où c'est réglé ; lavO le mécano l'a oublié. En mode libre, y en manque jamais.
   save.salC : la saleté des coins, 0 à 1. P.wi : où est rendu le coup ; P.wn : combien de coups à donner */
window.WIPER=(()=>{
const RESTE=.1,DEP=.3,LG=.95,PX=[-1.0,.3],PY=2.74,A0=1.56,A1=[-.75,-1.2],G=new T.Group(),m=new T.MeshBasicMaterial({color:0x0b0b0c,fog:false}),bras=PX.map(x=>{const p=new T.Group();p.add(new T.Mesh(merge([bx(.018,.44,.012,'#fff',0,.22,0),bx(.026,.62,.014,'#fff',0,LG-.31,.004),bx(.05,.05,.02,'#fff',0,0,0)]),m));p.position.set(x,PY,-4.17);G.add(p);return p});
bras.forEach(p=>p.children[0].renderOrder=7);G.visible=false;
/* La vitre avec les deux ronds de wipers */
const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d'),tx=new T.CanvasTexture(cv),coin=new T.Mesh(new T.PlaneGeometry(4.6,2.3),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,fog:false,opacity:0}));coin.position.set(-.1,3.35,-4.24);coin.renderOrder=6;G.add(coin);let teinte='';
const sx=x=>(x+2.4)/4.6*1024,sy=y=>(4.5-y)/2.3*512,U=1024/4.6;
function dessine(){const t=W.c.snow?'222,228,234':W.c.wet?'112,92,72':'158,134,108';if(t===teinte)return;teinte=t;let r=11;const a=()=>(r=(r*16807)%2147483647)/2147483647;g.globalCompositeOperation='source-over';g.clearRect(0,0,1024,512);g.fillStyle=`rgba(${t},.6)`;g.fillRect(0,0,1024,512);
 for(let i=0;i<1500;i++){g.fillStyle=`rgba(${t},${.35+a()*.6})`;g.beginPath();g.ellipse(a()*1024,a()*512,.6+a()*a()*7,.6+a()*a()*6,a()*3,0,7);g.fill()}
 // chaque wiper efface son quartier de rond, avec un bord un peu graisseux
 g.globalCompositeOperation='destination-out';PX.forEach((x,j)=>{for(const[R,o]of[[LG+.05,.45],[LG+.02,.7],[LG,1]]){g.fillStyle=`rgba(0,0,0,${o})`;g.beginPath();g.moveTo(sx(x),sy(PY));g.arc(sx(x),sy(PY),R*U,-PI/2-A0,-PI/2-A1[j]);g.closePath();g.fill()}});
 g.globalCompositeOperation='source-over';for(let i=0;i<46;i++){const x=PX[i&1],R=(LG+.03+a()*.07)*U,h=-PI/2-A0+a()*(A0-A1[i&1]);g.fillStyle=`rgba(${t},${.4+a()*.4})`;g.beginPath();g.ellipse(sx(x)+Math.cos(h)*R,sy(PY)+Math.sin(h)*R,3+a()*9,2+a()*3,h+PI/2,0,7);g.fill()}tx.needsUpdate=true}
const C=()=>save.car&&save.car.on?save.car:null,plein=()=>{const c=C();if(!c)return 1;if(c.lav==null)c.lav=1;return c.lav};
/* Un coup de lave-vitre. Faux : y en a pus */
function gicle(){const c=C();if(!c)return true;if(plein()<=0)return false;const a=c.lav;c.lav=Math.max(0,c.lav-.07);if(c.lav<=.2&&a>.2)say('Ton lave-vitre achève. Remplis-le vendredi',2.6);keep();return true}
/* La carte du vendredi */
function carte(){const c=C();if(!c||c.tour!==0||!c.sem||c.lavS===c.sem)return'';const n=Math.round(plein()*100);return`<div class="ven"><b>Ton lave-vitre</b><p>${n<=0?'Y en a pus une goutte.':`Y en reste ${n} %.`} Remplis-le pour pas en manquer dans la semaine. Des fois, les mécaniciens l'oublient.</p><button class="go" data-c="lave" style="width:100%">Remplis-le toi-même</button><button class="alt" data-c="lavem" style="width:100%;margin-top:8px;min-height:46px">Laisse faire le mécanicien</button></div>`}
function vendredi(a){const c=C();if(!c)return'';c.lavS=c.sem;if(a==='lave'){c.lav=1;c.lavO=0;keep();return'Lave-vitre plein, t\'es bon pour la semaine.'}const o=(window.OUBLI!=null?OUBLI:Math.random())<.3;c.lavO=o?1:0;if(!o)c.lav=1;keep();return'Le mécanicien a dit qu\'y s\'en occupait.'}
function tick(dt){const ok=P&&V===CAMION&&(mode==='play'||mode==='film');if(!ok){G.visible=false;return}if(G.parent!==truck.g)truck.g.add(G);G.visible=cabine.visible||poste.visible;
 const s=save.sale||0,mouille=!!(W.c.wet||W.c.snow===2),main=window.CORV&&CORV.occupe();if(P.wn==null){P.wn=0;P.wi=0;P.wr=1}
 save.salC=s<.05?Math.max(0,(save.salC||0)-dt*.8):Math.min(.9,Math.max(save.salC||0,s));const c=save.salC;coin.visible=c>.08;if(coin.visible&&G.visible){dessine();coin.material.opacity=Math.min(.72,c*.95)}
 if(mode==='play'&&!P.mort&&!P.over&&!main){if(P.wn<=0){P.wr-=dt;if(s>DEP&&(P.wr<=0||!P.wsec)){P.wsec=0;if(mouille)P.wn=2;else if(gicle())P.wn=3;else{P.wsec=1;P.wn=1;P.wr=13;if(!P.wsd){P.wsd=1;say(C().lavO?'Pus d\'lave-vitre ! Le mécanicien l\'a oublié vendredi. Arrête pis lave-les à main':'Pus d\'lave-vitre ! Tu l\'as pas rempli vendredi. Arrête pis lave tes vitres à main',4)}}}else if(mouille&&P.wr<=0&&Math.abs(P.v)>.5){P.wn=1;P.wr=2.2}}}else P.wn=Math.min(P.wn,P.wi>0?1:0);
 // un coup : y monte, y r'descend, y ramasse la saleté en passant
 if(P.wn>0&&!(P.glK>0)){P.wi+=dt/(s>.6?.8:1.05);const gl=P.glw||0;if(s>RESTE+gl*.4&&!P.wsec)save.sale=Math.max(RESTE,s-dt*(mouille?.12:.095));if(P.wi>=1){P.wi=0;P.wn--}}
 const k=P.wi>0?.5-.5*Math.cos(P.wi*2*PI):0;const sec=P.glK>0||P.glS>0,ch=P.glS>0?Math.sin(Math.min(1,P.glS)*PI):0;bras.forEach((p,j)=>{p.rotation.z=sec?.5+ch*.12:A0-k*(A0-A1[j]);p.position.z=-4.17-(sec?.1+ch*.3:0);p.rotation.x=sec?-.05-ch*.22:0})}
/* La glace su' les wipers : y grossissent pis y blanchissent */
function glace(k){m.color.setRGB(mix(.043,.86,k),mix(.043,.92,k),mix(.047,.97,k));bras.forEach(p=>p.scale.set(1+k*1.7,1,1+k))}
return{glace,tick,carte,vendredi,sale:()=>(save.sale||0)>.12||(save.salC||0)>.28}})();
