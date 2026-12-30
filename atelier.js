/* ---------- L'atelier : lumières, chrome et stickers, au goût du propriétaire ---------- */
window.ATL=(()=>{
// Lumières : 300 à 650 $ chaque, chiffres d'un chauffeur de bois. Chrome : prix vus le 30 décembre 2026, en dollars canadiens, avant taxes
const QL=[[300,'Bonne'],[450,'Forte'],[650,'La meilleure']],LU=[['b','Bumper',3],['d','Deck, en haut de la cabine',3],['c','Capot, 2 bords',2],['r','Recul du camion',2],['t','Recul du trailer',4]],
 CH2=[['cal','Calottes et nuts chromées',235.99,'Amazon.ca','https://www.amazon.ca/semi-truck-hub-covers/s?k=semi+truck+hub+covers'],['bum','Bumper chromé',1327.43,'Petrie Truck','https://www.petrietruck.com/store/bumpers/kenworth/kw08-bp'],['vis','Devant de visière en stainless',884.96,'Petrie Truck','https://www.petrietruck.com/store/visors/kw00-dv-1311'],['dk','Deck poli en arrière de la cabine',0,'','']];
const vide=()=>({q:0,b:0,d:0,c:0,r:0,t:0,cal:0,bum:0,vis:0,dk:0,s1:'',s2:'',txt:''}),carr=()=>!!(save.car&&save.car.on),
// en mode libre, ton truck a déjà un bon kit. En carrière, tu pars avec juste tes phares
A=()=>save.at||(save.at=Object.assign(vide(),carr()?{}:{q:1,b:2,d:3,r:2,t:2}));
let D=null;
const val=a=>LU.reduce((n,[k])=>n+a[k],0)*QL[a.q][0]+CH2.reduce((n,[k,,p])=>n+(a[k]?p:0),0),du=()=>Math.max(0,val(D)-val(A())),$$=v=>Math.round(v).toLocaleString('fr-CA')+' $';
/* Les stickers : des dessins à nous, ton texte, ou ton image */
const ST=[['','Rien'],['epi','Épinettes'],['ori','Orignal'],['hac','Haches'],['eto','Étoile'],['fla','Flammes'],['lys','Fleur de lys'],['fie','Fier forestier'],['txt','Ton texte'],['img','Ton image']];
const cvs=[0,1].map(()=>{const c=document.createElement('canvas');c.width=512;c.height=208;return c}),tex=cvs.map(c=>new T.CanvasTexture(c)),mats=tex.map(t=>new T.MeshPhongMaterial({map:t,transparent:true,shininess:60,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));let ima=null;
const clair=()=>{const c=new T.Color(save.col);return c.r*.3+c.g*.6+c.b*.1>.5};
function motif(g,k,ink){const P=(...a)=>{g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';
 const ecr=(t,y,max,f)=>{do{g.font=`700 ${f}px "Barlow Condensed",sans-serif`;f-=3}while(f>20&&g.measureText(t).width>max);g.fillText(t,256,y)};
 if(k==='epi')for(const[x,h]of[[110,120],[190,165],[270,140],[345,180],[420,115]]){for(let i=0;i<4;i++){const y=195-h+i*h*.21,w=h*(.13+i*.075);P([x,y],[x-w,y+h*.32],[x+w,y+h*.32])}g.fillRect(x-5,185,10,18)}
 else if(k==='ori'){g.beginPath();g.ellipse(250,112,88,42,0,0,7);g.fill();g.beginPath();g.ellipse(322,84,34,40,.5,0,7);g.fill();g.beginPath();g.ellipse(372,74,38,17,.35,0,7);g.fill();for(const x of[185,214,290,316])g.fillRect(x,130,13,70);g.lineWidth=11;g.lineCap='round';g.strokeStyle=ink;for(const[a,b]of[[350,300],[362,420]]){g.beginPath();g.moveTo(352,58);g.quadraticCurveTo(a,30,b,26);for(const d of[.35,.65,1]){const x=352+(b-352)*d;g.moveTo(x,34);g.lineTo(x+(b<352?-6:6),8)}g.stroke()}}
 else if(k==='hac'){for(const e of[-1,1]){g.save();g.translate(256,112);g.rotate(e*.75);g.fillRect(-7,-96,14,190);g.beginPath();g.moveTo(e*6,-92);g.quadraticCurveTo(e*62,-104,e*64,-62);g.quadraticCurveTo(e*60,-26,e*6,-46);g.fill();g.restore()}}
 else if(k==='eto'){const p=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i%2?38:96;p.push([256+Math.cos(a)*r,110+Math.sin(a)*r])}P(...p);g.fillRect(20,100,120,10);g.fillRect(372,100,120,10)}
 else if(k==='fla'){for(const[c,m]of[['#ff5a1f',1],['#ffb52e',.66]]){g.fillStyle=c;g.beginPath();g.moveTo(10,200);g.lineTo(10,200-120*m);for(let i=0;i<5;i++){const x=30+i*92*m;g.quadraticCurveTo(x+70*m,200-150*m+i*16*m,x+112*m,200-92*m+i*17*m);g.quadraticCurveTo(x+60*m,200-80*m+i*12*m,x+86*m,200-36*m+i*5)}g.lineTo(500*m,200);g.fill()}}
 else if(k==='lys'){P([256,10],[284,70],[272,128],[240,128],[228,70]);for(const e of[-1,1]){g.beginPath();g.moveTo(256+e*18,128);g.bezierCurveTo(256+e*30,60,256+e*104,38,256+e*104,96);g.bezierCurveTo(256+e*100,122,256+e*72,116,256+e*74,96);g.bezierCurveTo(256+e*62,86,256+e*48,104,256+e*44,128);g.fill()}g.fillRect(196,130,120,15);P([242,146],[270,146],[256,202]);for(const e of[-1,1])P([256+e*22,146],[256+e*42,146],[256+e*60,184])}
 else if(k==='fie'){ecr('FIER',62,440,96);ecr('FORESTIER',148,480,104)}
 else if(k==='txt')ecr((D||A()).txt||'Ton texte',108,490,128);
 else if(k==='img'&&ima){const r=Math.min(500/ima.width,200/ima.height);g.drawImage(ima,256-ima.width*r/2,104-ima.height*r/2,ima.width*r,ima.height*r)}}
function stickers(){const a=D||A();[a.s1,a.s2].forEach((k,i)=>{const g=cvs[i].getContext('2d');g.clearRect(0,0,512,208);motif(g,k,i?'#f4f1ea':clair()?'#17181b':'#f4f1ea');tex[i].needsUpdate=true})}
function charge(u){if(!u){ima=null;stickers();return}const i=new Image();i.onload=()=>{ima=i;stickers()};i.src=u}
/* Le chrome : un reflet peint, ciel clair en haut, ligne d'horizon noire, terre en bas */
const chr=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),l=g.createLinearGradient(0,0,0,128);for(const[p,k]of[[0,'#ffffff'],[.3,'#cfe0ee'],[.47,'#8fa3b4'],[.5,'#20242a'],[.58,'#4a4440'],[.75,'#b9b2a8'],[1,'#f1ede6']])l.addColorStop(p,k);g.fillStyle=l;g.fillRect(0,0,128,128);return new T.MeshMatcapMaterial({matcap:new T.CanvasTexture(c)})})();
const verre=new T.MeshBasicMaterial({color:0xf8fbff,fog:false}),noir=new T.MeshPhongMaterial({color:0x1b1c1f,shininess:70}),lueM=new T.PointsMaterial({map:smoothTex,color:0xeaf3ff,size:.95,transparent:true,opacity:.85,depthWrite:false,blending:T.AdditiveBlending,fog:false});
/* Où ça se visse sur chaque modèle : classique, hors-route, long nez */
const OU=[{b:[1.24,-6.82],d:[4.08,-4.8],c:[.95,1.86,-6.05],bum:[2.64,.52,.82,-6.985],vis:[2.97,.4,3.42,-5.0,.2],dk:[2.32,1.285,1.92,-.1],s:[.762,1.84,-5.35,1.5,.42]},{b:[1.46,-7.0],d:[4.12,-5.15],c:[1.02,2.05,-6.2],bum:[2.97,.7,.86,-7.262],vis:[3.26,.36,3.68,-5.775,.12],dk:[2.37,1.425,1.92,-.05],s:[.823,1.98,-5.3,1.5,.5]},{b:[1.2,-7.0],d:[3.98,-5.0],c:[.82,2.0,-6.2],bum:[2.62,.47,.79,-7.162],vis:[2.99,.2,3.36,-5.64,0],dk:[2.32,1.285,1.92,-.1],s:[.612,1.86,-5.35,1.7,.44]}];
const E=new T.Group(),Q=new T.Group();let caps=[];
function lampe(to,x,y,z,ar,r=.15){const g=new T.Group(),c=new T.Mesh(new T.CylinderGeometry(r,r*.8,.14,16),noir),b=new T.Mesh(new T.TorusGeometry(r,.018,6,20),chr),v=new T.Mesh(new T.CircleGeometry(r*.88,18),verre),p=new T.Mesh(new T.BoxGeometry(.05,r+.08,.05),noir);c.rotation.x=PI/2*(ar?-1:1)*-1;v.position.z=b.position.z=.078;p.position.y=-r-.02;g.add(c,b,v,p);g.rotation.y=ar?0:PI;g.position.set(x,y,z);to.add(g)}
const rang=(n,e)=>[...Array(n)].map((_,i)=>(i-(n-1)/2)*e);
function monte(){const a=D||A(),m=OU[save.mod]||OU[0];for(const g of[E,Q]){while(g.children.length)g.remove(g.children[0])}caps.forEach(c=>c.parent&&c.parent.remove(c));caps=[];
 truck.g.add(E);trailer.g.add(Q);const L=[];
 const y0=m.b[0]+.02;rang(a.b,.62).forEach(x=>{lampe(E,x,y0,m.b[1],0,.17);L.push([x,y0,m.b[1]-.12])});rang(a.d,.62).forEach(x=>{lampe(E,x,m.d[0],m.d[1],0,.17);L.push([x,m.d[0],m.d[1]-.12])});
 for(let i=0;i<a.c;i++){const s=i?1:-1;lampe(E,s*m.c[0],m.c[1],m.c[2],0,.13);L.push([s*m.c[0],m.c[1],m.c[2]-.12])}
 for(let i=0;i<a.r;i++)lampe(E,(i?1:-1)*.92,2.95,-1.72,1,.13);for(let i=0;i<a.t;i++)lampe(Q,[-.72,.72,-1.28,1.28][i],1.42,13.2,1,.11);
 if(L.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(L.flat(),3));const h=new T.Points(g,lueM);E.lue=h;E.add(h)}else E.lue=null;
 const pl=(w,h,d,x,y,z,rx=0)=>{const p=new T.Mesh(new T.BoxGeometry(w,h,d),chr);p.position.set(x,y,z);p.rotation.x=rx;E.add(p)};
 if(a.bum)pl(m.bum[0],m.bum[1],.03,0,m.bum[2],m.bum[3]);if(a.vis)pl(m.vis[0],m.vis[1],.03,0,m.vis[2],m.vis[3]-.03,m.vis[4]);if(a.dk)pl(m.dk[0],.02,m.dk[2],0,m.dk[1],m.dk[3]);
 if(a.cal)for(const{w,p,fr}of truck.wh){const s=Math.sign(p.position.x)||1,g=new T.Group(),c=new T.Mesh(new T.CylinderGeometry(.11,.2,.13,18),chr),k=new T.Mesh(new T.ConeGeometry(.07,.12,14),chr);c.rotation.z=k.rotation.z=-s*PI/2;c.position.x=s*.2;k.position.x=s*.32;g.add(c,k);for(let i=0;i<10;i++){const n=new T.Mesh(new T.ConeGeometry(.026,.1,6),chr),t=i*PI/5;n.rotation.z=-s*PI/2;n.position.set(s*.2,Math.cos(t)*.255,Math.sin(t)*.255);g.add(n)}w.add(g);caps.push(g)}
 if(a.s1)for(const s of[-1,1]){const q=new T.Mesh(new T.PlaneGeometry(m.s[3]*.72,m.s[4]),mats[0]);q.position.set(s*(m.s[0]+.012),m.s[1],m.s[2]);q.rotation.y=s*PI/2;E.add(q)}
 if(a.s2){const f=new T.Mesh(new T.BoxGeometry(1.5,.66,.04),noir);f.position.set(0,1.02,13.24);const q=new T.Mesh(new T.PlaneGeometry(1.42,.58),mats[1]);q.position.set(0,1.02,13.265);Q.add(f,q)}
 stickers();eclaire()}
/* Plus t'as de lumières, plus tu vois loin la nuit. En arrière, juste quand tu recules */
const force=()=>{const a=D||A();return(a.b+a.d+a.c*.7)*[1,1.45,2][a.q]},arriere=()=>{const a=D||A();return(a.r+a.t*.8)*[1,1.45,2][a.q]};
function eclaire(){if(!W||!W.spot)return;const f=V===CAMION?force():0,n=W.c.nuit;if(n&&V===CAMION){const k=Math.min(1,f/15);W.spot.distance=78+190*k;W.spot.angle=.5+.34*k;W.fo=.5+1.25*k;W.scene.fog.far=W.A.f*(.55+1.15*k);W.scene.fog.near=W.A.n*(.6+1.6*k)}else{W.spot.distance=150;W.spot.angle=.62;W.fo=1+f*.03}if(E.lue)E.lue.visible=W.A.spot>0}
function tick(){if(!W)return;const a=arriere(),on=mode==='play'&&V===CAMION&&P.gear<0&&a>0;if(W.fo&&W.spot&&V===CAMION)W.spot.intensity*=W.fo;verre.color.set(W.A.spot>0||on?0xf8fbff:0xdfe6ee);
 if(W.rec){W.rec.intensity=on?Math.min(1.15,.25+a*.08):0;if(on)W.rec.position.set(P.x-Math.sin(P.Ht)*17.5,P.y+1.3,P.z+Math.cos(P.Ht)*17.5)}}
/* L'écran */
function dessine(){const c=!!(save.car&&save.car.on),k=c?save.pr&&save.pr.cash||0:0,x=c?du():0,a=D;$('atl').innerHTML=`<h2>L'atelier</h2><p class="pt">${c?`Dans la caisse : ${$$(k)}. `:'En mode libre, c\'est gratuit. '}Monte ton truck à ton goût.</p>
 <h3>L'image de ta compagnie</h3><label class="file"><span>${save.img?'Changer l\'image sur la porte':'Mettre ton image sur la porte'}</span><input type="file" accept="image/*" data-f="porte"></label><button class="alt" data-a="camion" style="width:100%;margin:8px 0 12px">Nom, numéro et couleurs</button>
 <h3>Stickers</h3>${[['s1','Sur le capot'],['s2','En arrière du trailer']].map(([z,n])=>`<label>${n}<select data-s="${z}">${ST.map(([v,t])=>`<option value="${v}"${a[z]===v?' selected':''}>${t}</option>`).join('')}</select></label>`).join('')}
 ${a.s1==='txt'||a.s2==='txt'?`<label>Ton texte<input type="text" maxlength="22" data-t="txt" value="${(a.txt||'').replace(/[&<>"]/g,m=>`&#${m.charCodeAt(0)};`)}"></label>`:''}${a.s1==='img'||a.s2==='img'?`<label class="file"><span>${save.stk?'Changer ton image':'Choisir ton image'}</span><input type="file" accept="image/*" data-f="stk"></label>`:''}
 <h3>Lumières blanches, tout au LED</h3><div class="deux">${QL.map(([p,n],i)=>`<button data-a="q" data-k="${i}" aria-pressed="${a.q===i}">${n}<br><small>${p} $ chaque</small></button>`).join('')}</div>
 ${LU.map(([z,n,m])=>`<div class="lu"><span>${n}</span><button data-a="moins" data-k="${z}" aria-label="Une de moins, ${n}"${a[z]<1?' disabled':''}>−</button><b>${a[z]}</b><button data-a="plus" data-k="${z}" aria-label="Une de plus, ${n}"${a[z]>=m?' disabled':''}>+</button></div>`).join('')}
 <h3>Chrome</h3>${CH2.map(([z,n,p,s,u])=>`<button class="ca" data-a="chrome" data-k="${z}" aria-pressed="${!!a[z]}"><b>${n}${a[z]?' : monté':''}</b><span>${p?`${p.toFixed(2).replace('.',',')} $`:'Prix pas trouvé, compté 0 $. Demande à ton garage'}</span></button>`).join('')}
 <p class="pt">Prix vus chez ${CH2.filter(z=>z[4]).map(z=>`<a href="${z[4]}" target="_blank" rel="noopener">${z[3]}</a>`).filter((z,i,l)=>l.findIndex(y=>y.split('>')[1]===z.split('>')[1])===i).join(' et ')}, avant taxes et pose. Chaque modèle de truck a son prix.</p>
 <div class="pied"><p>${x>k&&x?`Il te manque ${$$(x-k)}.`:x?`À payer : ${$$(x)}`:'Rien à payer'}</p><button class="go" data-a="ok"${x>k&&x?' disabled':''}>${x?'Paye pis monte ça':'C\'est beau de même'}</button></div>`}
let ret='pick';
function ouvre(){if(mode!=='menu')toMenu();if(V!==CAMION)pick(0);D=Object.assign(vide(),A());ret='pick';show('atelier');dessine();monte();$('atelier').scrollTop=0;size()}
function ferme(){D=null;show('pick');list();monte();size()}
$('atelier').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!D)return;const a=b.dataset.a,k=b.dataset.k,y=$('atelier').scrollTop;
 if(a==='q')D.q=+k;else if(a==='plus')D[k]=Math.min(LU.find(l=>l[0]===k)[2],D[k]+1);else if(a==='moins')D[k]=Math.max(0,D[k]-1);else if(a==='chrome')D[k]=D[k]?0:1;
 else if(a==='camion'){save.at=Object.assign(A(),{s1:D.s1,s2:D.s2,txt:D.txt});keep();D=null;$('bgar').click();window.CAR&&CAR.barre();monte();return}
 else if(a==='ok'){const c=save.car&&save.car.on?du():0;if(c&&save.pr){save.pr.cash-=c}save.at=D;keep();if(c)snd.clunk();ferme();return}
 dessine();monte();$('atelier').scrollTop=y});
$('atelier').addEventListener('change',e=>{const t=e.target,y=$('atelier').scrollTop;if(t.dataset.s){D[t.dataset.s]=t.value;dessine();monte();$('atelier').scrollTop=y}
 else if(t.dataset.f&&t.files[0]){const u=URL.createObjectURL(t.files[0]),i=new Image(),q=t.dataset.f;i.onload=()=>{const r=Math.min(1,320/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,i.width*r|0);c.height=Math.max(1,i.height*r|0);c.getContext('2d').drawImage(i,0,0,c.width,c.height);const d=c.toDataURL('image/png');URL.revokeObjectURL(u);if(q==='porte'){save.img=d;keep();setImg(d)}else{save.stk=d;keep();charge(d)}dessine()};i.onerror=()=>URL.revokeObjectURL(u);i.src=u}});
$('atelier').addEventListener('input',e=>{if(e.target.dataset.t){D.txt=e.target.value;stickers()}});
$('batl').onclick=()=>ouvre();
charge(save.stk);monte();if(document.fonts&&document.fonts.load)document.fonts.load('700 40px "Barlow Condensed"').then(stickers).catch(()=>{});
return{ouvre,monte,eclaire,tick,force,get D(){return D}}})();
