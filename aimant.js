/* ---------- Le frein à aimants ----------
   Des électroaimants autour d'un disque su' la driveline : ça ralentit sans user les brakes, même su'l neutre. Un bras su'l dash, 4 crans.
   Plus tu vas vite, plus ça tient ; à basse vitesse ça fait presque rien. Laisse pas ça longtemps : les aimants chauffent, pis ça brise.
   save.aim : 0 rien, 1 posé, 2 brûlé. inp.ai : le cran, 0 à 4. P.aiH : la chaleur, 0 à 1.
   20 000 $ posé, prix d'un gars du métier ; vu entre 15 000 et 29 000 $ US la pièce neuve pour un gros camion. Réparer : 6 000 $, estimation pour le jeu */
window.AIMANT=(()=>{
const PRX=20000,REP=6000,box=$('aima'),b=$('baim'),pr=()=>window.PROP&&PROP.on&&PROP.on()&&window.CAR&&CAR.on&&CAR.on();let sur=0,note='',tx='';
/* Le bras su'l dash, à droite des cadrans */
const G=new T.Group(),m=ph({shininess:60,specular:0x666666}),bras=new T.Group(),lu=[0,1,2,3].map(()=>new T.MeshBasicMaterial({color:0x2a1c12,fog:false}));
G.add(new T.Mesh(merge([bx(.062,.15,.012,'#121214',0,0,0),bx(.009,.112,.003,'#050506',-.012,0,.008),bx(.05,.012,.003,'#b9b9bb',0,.066,.008)]),m));lu.forEach((q,i)=>{const l=new T.Mesh(new T.PlaneGeometry(.011,.011),q);l.position.set(.018,-.042+i*.026,.0085);G.add(l)});
bras.add(new T.Mesh(merge([cy(.0045,.0045,.062,8,'#c9cacc',0,0,.034,PI/2),[new T.SphereGeometry(.0135,12,9),'#c4201a',0,0,.07]]),m));{const c=document.createElement('canvas');c.width=48;c.height=256;const x=c.getContext('2d');x.fillStyle='#e9e4da';x.font='700 38px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<5;i++)x.fillText(i,24,256-(i+.5)*51.2);const t=new T.CanvasTexture(c),l=new T.Mesh(new T.PlaneGeometry(.021,.112),new T.MeshBasicMaterial({map:t,transparent:true,fog:false}));l.position.set(-.0235,0,.0075);G.add(l)}bras.position.set(-.012,0,.004);G.add(bras);G.position.set(.452,-.375,-1.192);poste.add(G);
const pose=()=>save.aim|0,f=v=>{v=Math.abs(v);return v<1?0:Math.min(1.12,v*v/(v*v+62))*(1-Math.exp(-v/3))};
/* Combien ça tient, en m/s² */
function force(a,v){const n=inp.ai|0;if(!n||pose()!==1||Math.abs(v)<.8)return a;return a-Math.sign(v)*1.25*n/4*f(v)*(1-.4*(P.aiH||0))/Math.max(.75,P.m)*(P.logs<LOGS*.3?1.35:1)}
function met(n){if(V!==CAMION||!P)return;if(pose()!==1){say(pose()===2?'Tes aimants sont brûlés. Fais réparer ça dans « Mon camion »':'T\'as pas de frein à aimants. Ça s\'achète dans « Mon camion »',2.6);return}inp.ai=n==null?((inp.ai|0)+1)%5:clamp(n,0,4);snd.clunk();say(inp.ai?`Aimants : cran ${inp.ai} sur 4`:'Aimants fermés',.9)}
function tick(dt){const ok=P&&V===CAMION&&pose()>0;G.visible=ok;const n=inp.ai|0,h=ok?P.aiH||0:0,y=-.0448+n*.0224;bras.position.y+=(y-bras.position.y)*Math.min(1,dt*14);bras.rotation.x=-.25+n*.12;
 lu.forEach((q,i)=>q.color.setHex(pose()===2?0x3a0806:i<n?h>.8&&P.t*4%1<.5?0x4a0a06:h>.6?0xff2a12:0xffa01e:0x2a1c12));
 const vis=ok&&mode==='play'&&!P.ch&&!P.over&&!P.clos;if(b.hidden===!!vis)b.hidden=!vis;if(!ok){inp.ai=0;return}if(mode!=='play')return;
 const v=Math.abs(P.v),t=pose()===2?'Aimants brûlés':`Aimants ${n?n+'/4':'fermés'}${h>.3?`, ${Math.round(80+h*520)} °C`:''}`;if(t!==tx){tx=t;b.textContent=t;b.setAttribute('aria-pressed',!!n);b.classList.toggle('chaud',h>.6)}
 if(pose()!==1)return;P.aiH=clamp(h+(n?n/4*f(v)*dt/38:0)-dt*(n?.004:.012+v*.0009),0,1);
 if(n&&v>1.5)P.aiB=(P.aiB||0)+dt;
 if(n&&v<3&&!P.aiL&&msgT<=0){P.aiL=1;say('À c\'te vitesse-là, tes aimants font pus rien. Ferme-les',2.4)}
 if(h>.55&&!P.ai1){P.ai1=1;say('Tes aimants chauffent. Laisse pas ça longtemps, ferme-les un boutte',3.2)}if(h<.3)P.ai1=P.ai2=0;
 if(h>.82&&!P.ai2){P.ai2=1;snd.horn(0);say('Tes aimants sont rouges ! Ferme ça, y vont brûler',3)}
 if(h>.7){P.aiF=(P.aiF||0)+dt*(2+h*3);if(P.aiF>1){P.aiF=0;const k=boucane(P.x-Math.sin(P.Ht)*1.5,P.y+.7,P.z+Math.cos(P.Ht)*1.5,.25);if(k)k.m.material.color.set('#b8b2aa')}}
 if(h>=.995&&n){P.aiX=(P.aiX||0)+dt;if(P.aiX>2.5){P.aiX=0;save.aim=2;inp.ai=0;keep();snd.thud(1.2);snd.grind();shake=Math.max(shake,.6);avis('Frein à aimants brûlé, laissé trop longtemps','aimant');say('CLAC ! Tes aimants ont brûlé. Y te reste ton Jacob pis tes brakes',5)}}else P.aiX=0}
function dessine(){const c=pr(),k=pose(),p=k===2?REP:PRX;box.innerHTML=`<div class="deux" role="group" aria-label="Frein à aimants"><button data-k="0" aria-pressed="${!k}"${k===2?' disabled':''}>Sans</button><button data-k="1" aria-pressed="${k===1}">${k===2?'Répare-les':'Avec'}${c&&(k===2||!k&&!save.pr.aiO)?`<br>${sur?'Sûr ? Pèse encore':espace(p)+' $'}`:''}</button></div>${note?`<p class="pt" role="status">${note}</p>`:''}`;G.visible=k>0}
box.onclick=e=>{const q=e.target.closest('button');if(!q||q.disabled)return;const n=+q.dataset.k,k=pose();note='';if(!n){save.aim=0;sur=0}else if(k!==1){const p=k===2?REP:PRX;if(pr()&&(k===2||!save.pr.aiO)){const s=save.pr;if(s.cash<p){note=`Y te manque ${espace(Math.ceil(p-s.cash))} $.`;sur=0;dessine();return}if(!sur){sur=1;dessine();return}s.cash-=p;s.aiO=1;if(s.log){s.log.unshift(`${k===2?'Frein à aimants réparé':'Frein à aimants'} : ${espace(p)} $`);s.log.length=Math.min(s.log.length,12)}}save.aim=1;sur=0;snd.clunk()}keep();dessine()};
$('bgar').addEventListener('click',()=>{sur=0;note='';dessine()});b.onclick=()=>met();
addEventListener('keydown',e=>{if(e.code==='KeyZ'&&!e.repeat&&mode==='play'&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))met(e.shiftKey?0:null)});
dessine();return{force,tick,met,dessine,f}})();
