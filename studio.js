/* ---------- Le studio de chemins ----------
   Tu dessines ton chemin sur la carte, tu montes des montagnes, tu creuses des descentes, tu places tes ponts, pis tu le roules.
   E : pts en mètres (x à droite, z vers le bas), al : la hauteur à tous les 20 m, po ponts, pa parkings, pe pelle (mètres depuis le départ) */
window.STUDIO=(()=>{
const DA=20,PMAX=.135,LMAX=6000,TY=[['Grand chemin, avec le moulin au bout',5.6],['Une largeur, avec des parkings',3.9],['P\'tit chemin de bois',3.8]];
let E=null,out='route',ech=1600,mo=[0,0],hist=[],cv,k,pv,pk,tr=null,down=null,ed=-1,anim=0;
const neuf=()=>({nom:'',pts:[],al:[0],po:[],pa:[],pe:0,ty:0,amb:0,tf:1});
const lon=p=>{let d=0;for(let i=1;i<p.length;i++)d+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return d};
/* Le tracé tel que le jeu va le faire, arrondi */
function calc(){if(E.pts.length<2){tr=null;return}const c={step:4,pts:E.pts,main:0};const p=trace(c),n=Math.max(2,p.length-60);tr={p:p.slice(0,n),L:lon(E.pts)};const N=Math.max(2,Math.ceil(tr.L/DA)+1);while(E.al.length<N)E.al.push(E.al[E.al.length-1]);E.al.length=N}
const alt=(al,s)=>{const f=clamp(s/DA,0,al.length-1.001),i=f|0,t=f-i,a=al[Math.max(0,i-1)],b=al[i],c=al[i+1],d=al[Math.min(al.length-1,i+2)];return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))};
/* La pente reste montable : les voisins suivent */
function tient(al,i0){const m=DA*PMAX;for(let i=i0+1;i<al.length;i++)al[i]=clamp(al[i],al[i-1]-m,al[i-1]+m);for(let i=i0-1;i>=0;i--)al[i]=clamp(al[i],al[i+1]-m,al[i+1]+m)}
function bosse(s,h,w){let b=0;E.al.forEach((v,i)=>{const u=(i*DA-s)/w;if(Math.abs(u)<1)E.al[i]=v+h*Math.cos(u*PI/2)**2;if(Math.abs(i*DA-s)<Math.abs(b*DA-s))b=i});tient(E.al,b)}
function marche(s,h,w){let b=0;E.al.forEach((v,i)=>{E.al[i]=v+h*ss((i*DA-s)/w+.5);if(Math.abs(i*DA-s)<Math.abs(b*DA-s))b=i});tient(E.al,b)}
const note=()=>{hist.push(JSON.stringify(E));if(hist.length>60)hist.shift()};
const pres=(x,z,r=1e9)=>{if(!tr)return null;let b=null,m=r;tr.p.forEach((q,i)=>{const d=Math.hypot(q.x-x,q.z-z);if(d<m){m=d;b=i*4}});return b};
const pt=s=>tr.p[clamp(Math.round(s/4),0,tr.p.length-1)];
/* Ce qui marcherait pas pour vrai */
function pepins(){const r=[];if(!tr||tr.L<600)return['Ton chemin est trop court : ça prend au moins 600 mètres'];const p=tr.p,H=TY[E.ty][1];
 for(let i=0;i<p.length;i+=4)for(let j=i+30;j<p.length;j+=4)if(Math.hypot(p[i].x-p[j].x,p[i].z-p[j].z)<H*2+22){r.push(['Ton chemin se croise ou se touche. Écarte-le un peu',p[i]]);i=j=1e9}
 if(E.ty===0&&!r.length){const e=p[p.length-1],sx=Math.sin(e.h),cz=-Math.cos(e.h);let b=0;for(let i=0;i<p.length-30&&!b;i+=4){const dx=p[i].x-e.x,dz=p[i].z-e.z,u=dx*sx+dz*cz,d=Math.abs(-dx*cz+dz*sx);if(u>-10&&u<290&&d<62)b=1}if(b)r.push(['La cour du moulin tombe sur ton chemin. Finis-le vers le dehors',e])}
 return r}
/* ---------- Dessin ---------- */
const X=x=>(x-mo[0])/ech*cv.width+cv.width/2,Z=z=>(z-mo[1])/ech*cv.width+cv.height/2,iX=e=>{const r=cv.getBoundingClientRect();return[((e.clientX-r.left)/r.width-.5)*ech+mo[0],((e.clientY-r.top)-r.height/2)/r.width*ech+mo[1]]};
const coul=g=>g>.09?'#e8301c':g>.045?'#ef8a1d':g<-.09?'#1f6fd0':g<-.045?'#5aa9e6':'#6d7a52';
function dessine(){anim=0;if(!E||$('studio').hidden)return;const w=cv.width,h=cv.height,px=w/cv.clientWidth||1;k.fillStyle='#ece5d6';k.fillRect(0,0,w,h);const pas=ech>2600?500:200;k.strokeStyle='rgba(90,70,50,.16)';k.lineWidth=px;
 for(let a=Math.floor((mo[0]-ech)/pas)*pas;a<mo[0]+ech;a+=pas){k.beginPath();k.moveTo(X(a),0);k.lineTo(X(a),h);k.stroke()}for(let a=Math.floor((mo[1]-ech)/pas)*pas;a<mo[1]+ech;a+=pas){k.beginPath();k.moveTo(0,Z(a));k.lineTo(w,Z(a));k.stroke()}
 // courbes de montagne : plus c'est haut, plus c'est foncé
 if(tr){const mx=Math.max(...E.al),mn=Math.min(...E.al),R=Math.max(26*px,170/ech*w);for(let s=0;s<tr.L;s+=60){const v=alt(E.al,s)-mn;if(v<6)continue;const q=pt(s),g=k.createRadialGradient(X(q.x),Z(q.z),0,X(q.x),Z(q.z),R),a=Math.min(.3,v/Math.max(40,mx-mn)*.3);g.addColorStop(0,`rgba(92,120,62,${a})`);g.addColorStop(1,'rgba(92,120,62,0)');k.fillStyle=g;k.fillRect(X(q.x)-R,Z(q.z)-R,R*2,R*2)}}
 k.lineCap=k.lineJoin='round';const W0=Math.max(7*px,TY[E.ty][1]*2/ech*w);
 if(tr){const p=tr.p;k.strokeStyle='#2b211c';k.lineWidth=W0+4*px;k.beginPath();p.forEach((q,i)=>i?k.lineTo(X(q.x),Z(q.z)):k.moveTo(X(q.x),Z(q.z)));k.stroke();k.lineWidth=W0;for(let i=0;i<p.length-1;i+=5){const s=i*4;k.strokeStyle=coul((alt(E.al,s+20)-alt(E.al,s))/20);k.beginPath();for(let j=i;j<=Math.min(i+5,p.length-1);j++)j===i?k.moveTo(X(p[j].x),Z(p[j].z)):k.lineTo(X(p[j].x),Z(p[j].z));k.stroke()}}
 const rond=(q,c,t,f='#fff',r=12)=>{k.fillStyle=c;k.strokeStyle='#fff';k.lineWidth=2.5*px;k.beginPath();k.arc(X(q.x),Z(q.z),r*px,0,7);k.fill();k.stroke();k.fillStyle=f;k.font=`700 ${15*px}px "Barlow Condensed",sans-serif`;k.textAlign='center';k.textBaseline='middle';k.fillText(t,X(q.x),Z(q.z)+px)};
 if(tr){for(const s of E.po){const q=pt(s);k.save();k.translate(X(q.x),Z(q.z));k.rotate(q.h);k.fillStyle='#4aa3d8';k.fillRect(-W0*1.9,-6*px,W0*3.8,12*px);k.fillStyle='#8a5a34';k.fillRect(-W0*.75,-11*px,W0*1.5,22*px);k.restore()}
  if(E.ty===1)for(const s of E.pa)rond(pt(s),'#1d5fae','P');if(E.pe)rond(pt(E.pe),'#d89a1c','🏗',undefined,13);
  const e=tr.p[tr.p.length-1];rond(tr.p[0],'#3f9a55','D',undefined,14);if(tr.L>40)rond(e,'#b3402a',E.ty?'F':'M',undefined,14);const z=pepins()[0];if(tr.L>600&&z){k.strokeStyle='#ff2a1a';k.lineWidth=4*px;k.beginPath();k.arc(X(z[1].x),Z(z[1].z),26*px,0,7);k.stroke()}}
 else if(E.pts.length)rond({x:E.pts[0][0],z:E.pts[0][1]},'#3f9a55','D',undefined,14);
 else{k.fillStyle='#6b5646';k.font=`600 ${19*px}px "Barlow Condensed",sans-serif`;k.textAlign='center';k.fillText('Dessine ton chemin icitte',w/2,h/2-12*px);k.font=`500 ${16*px}px "Barlow Condensed",sans-serif`;k.fillText('Glisse, ou clique point par point',w/2,h/2+13*px)}
 k.fillStyle='#4a3a2e';k.font=`600 ${14*px}px "Barlow Condensed",sans-serif`;k.textAlign='left';k.textBaseline='alphabetic';const b=pas/ech*w;k.fillRect(10*px,h-12*px,b,3*px);k.fillText(pas+' m',12*px,h-17*px);profil();texte()}
let sur=-1;const PY=()=>{const mn=Math.min(...E.al),mx=Math.max(...E.al),m=(mn+mx)/2,r=Math.max(50,(mx-mn)*1.25);return[m-r/2,r]};let gel=null;
function profil(){const w=pv.width,h=pv.height,px=w/pv.clientWidth||1;pk.fillStyle='#17191f';pk.fillRect(0,0,w,h);if(!tr){pk.fillStyle='#a8a39a';pk.font=`500 ${15*px}px "Barlow Condensed",sans-serif`;pk.textAlign='center';pk.fillText('Les montagnes vont apparaître icitte',w/2,h/2);return}const[b,r]=gel||PY(),x=s=>s/tr.L*w,y=v=>h-(v-b)/r*h;
 const n=140;for(let i=0;i<n;i++){const s=i/n*tr.L,s2=(i+1)/n*tr.L;pk.fillStyle=coul((alt(E.al,s2)-alt(E.al,s))/(s2-s));pk.beginPath();pk.moveTo(x(s),h);pk.lineTo(x(s),y(alt(E.al,s)));pk.lineTo(x(s2)+1,y(alt(E.al,s2)));pk.lineTo(x(s2)+1,h);pk.fill()}
 for(const s of E.po){pk.fillStyle='#fff';pk.fillRect(x(s)-px,0,2*px,h)}if(sur>=0){pk.fillStyle='#fff';pk.beginPath();pk.arc(x(sur),y(alt(E.al,sur)),7*px,0,7);pk.fill()}}
function texte(){const z=pepins();let m=0,d=0;if(tr)for(let s=0;s<tr.L-20;s+=20){const g=(alt(E.al,s+20)-alt(E.al,s))/20;m=Math.max(m,g);d=Math.min(d,g)}
 $('stx').textContent=tr?`${(tr.L/1000).toFixed(1).replace('.',',')} km. Plus grosse montée : ${Math.round(m*100)} %${m>.115?', ça se monte en Low chargé':m>.08?', tu tombes de 5e à 1re':''}. Descente : ${Math.round(-d*100)} %`:'';$('stp').textContent=tr&&z.length?(Array.isArray(z[0])?z[0][0]:z[0]):m>.075&&E.amb>=4?'L\'hiver, chargé, tu vas rester pogné dans une côte de plus de 7 %. Baisse tes montagnes ou change la température':'';$('stgo').disabled=$('stok').disabled=!!z.length||!tr;$('stdef').disabled=!hist.length}
const vite=()=>{if(!anim)anim=requestAnimationFrame(dessine)};
/* ---------- Les outils ---------- */
const OUT=[['route','Chemin','Glisse pour dessiner. Un clic fait un bout droit jusque-là. Ça continue toujours du bout.'],['mont','Montagne','Clique sur ton chemin : ça lève une montagne là. Reclique pour la monter plus.'],['trou','Vallée','Clique sur ton chemin : ça creuse, tu descends pis tu remontes.'],['up','Montée','Clique : à partir de là, ça monte.'],['dn','Descente','Clique : à partir de là, ça descend.'],['pont','Pont','Clique où tu veux ton pont. Reclique dessus pour l\'enlever.'],['parc','Parking','Clique où tu veux ton parking. Reclique dessus pour l\'enlever.'],['pel','Pelle','Clique où tu veux la pelle au bord du chemin.'],['main','Bouge','Glisse pour bouger la carte.']];
function outil(o){out=o;$('stout').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===o));$('sta').textContent=OUT.find(a=>a[0]===o)[2]}
const dis=t=>{$('sta').textContent=t};
function ajoute(x,z){const p=E.pts,e=p[p.length-1];if(e){const d=Math.hypot(x-e[0],z-e[1]);if(d<11)return;if(lon(p)+d>LMAX){dis('6 kilomètres, c\'est le plus long');return}}p.push([Math.round(x*10)/10,Math.round(z*10)/10])}
function place1(x,z){const s=pres(x,z,ech*.06);if(s==null){dis(tr?'Clique sur ton chemin':'Dessine ton chemin en premier');return}note();
 if(out==='mont')bosse(s,16,260);else if(out==='trou')bosse(s,-16,260);else if(out==='up')marche(s,18,300);else if(out==='dn')marche(s,-18,300);
 else if(out==='pel')E.pe=E.pe&&Math.abs(E.pe-s)<70?0:clamp(s,120,Math.max(120,tr.L-120));
 else if(out==='parc'){if(E.ty!==1){dis('Les parkings vont sur « Une largeur ». Change la sorte de chemin en bas');hist.pop();return}const i=E.pa.findIndex(a=>Math.abs(a-s)<60);if(i>=0)E.pa.splice(i,1);else if(s<190||s>tr.L-140){dis('Trop proche du bout pour un parking');hist.pop();return}else if(E.pa.some(a=>Math.abs(a-s)<140)){dis('Trop proche d\'un autre parking');hist.pop();return}else E.pa.push(s),E.pa.sort((a,b)=>a-b)}
 else if(out==='pont'){const i=E.po.findIndex(a=>Math.abs(a-s)<45);if(i>=0)E.po.splice(i,1);else{let b=0,m=.0045;for(let u=-90;u<=90;u+=4){const a=s+u;if(a<170||a>tr.L-150||E.po.some(q=>Math.abs(q-a)<150))continue;let t=0;for(let v=-20;v<=20;v+=4)t=Math.max(t,Math.abs(pt(a+v).k));t+=Math.abs(u)*.00001;if(t<m){m=t;b=a}}if(!b){dis('Un pont, ça prend un bout droit, pas trop proche des bouts ni d\'un autre pont');hist.pop();return}E.po.push(b);E.po.sort((a,c)=>a-c)}}}
function branche(){cv=$('stc');k=cv.getContext('2d');pv=$('stv');pk=pv.getContext('2d');$('stout').innerHTML=OUT.map(([o,n])=>`<button data-o="${o}">${n}</button>`).join('');$('stout').onclick=e=>{const b=e.target.closest('button');if(b)outil(b.dataset.o)};
 $('stamb').innerHTML=AMBI.map(([n],i)=>`<option value="${i}">${n}</option>`).join('');$('stty').innerHTML=TY.map(([n],i)=>`<option value="${i}">${n}</option>`).join('');
 cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);const[x,z]=iX(e);down={x,z,cx:e.clientX,cy:e.clientY,m:mo.slice(),g:0};if(out==='route'){note();ajoute(x,z);calc();vite()}});
 cv.addEventListener('pointermove',e=>{const[x,z]=iX(e);if(!down){sur=tr?pres(x,z,ech*.05)??-1:-1;vite();return}if(out==='main'){const r=cv.clientWidth;mo=[down.m[0]-(e.clientX-down.cx)/r*ech,down.m[1]-(e.clientY-down.cy)/r*ech];vite();return}if(out==='route'&&Math.hypot(e.clientX-down.cx,e.clientY-down.cy)>6){for(const q of e.getCoalescedEvents?e.getCoalescedEvents():[e])ajoute(...iX(q));calc();vite()}});
 const fin=e=>{if(!down)return;const d=down;down=null;if(e.type==='pointerup'&&out!=='route'&&out!=='main'&&Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<14)place1(d.x,d.z);calc();vite()};cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY>0?1.15:.87)},{passive:false});
 // le profil : tire la ligne en haut ou en bas
 let dp=null;const ps=e=>{const r=pv.getBoundingClientRect();return[clamp((e.clientX-r.left)/r.width,0,1)*tr.L,1-(e.clientY-r.top)/r.height]};
 pv.addEventListener('pointerdown',e=>{if(!tr)return;e.preventDefault();pv.setPointerCapture(e.pointerId);note();const[s,y]=ps(e);gel=PY();gel=[gel[0]-gel[1]*.2,gel[1]*1.4];dp={i:Math.round(s/DA),al:E.al.slice(),y,r:gel[1]};sur=s;vite()});
 pv.addEventListener('pointermove',e=>{if(!tr)return;const[s,y]=ps(e);if(!dp){sur=s;vite();return}const dh=(y-dp.y)*dp.r;E.al=dp.al.map((v,i)=>v+dh*Math.exp(-(((i-dp.i)*DA/130)**2)));tient(E.al,clamp(dp.i,0,E.al.length-1));sur=dp.i*DA;vite()});
 for(const t of['pointerup','pointercancel'])pv.addEventListener(t,()=>{dp=null;gel=null;vite()});
 $('stplus').onclick=()=>zoom(.7);$('stmoins').onclick=()=>zoom(1.43);$('stdef').onclick=()=>{if(hist.length){E=JSON.parse(hist.pop());champs();calc();vite()}};$('steff').onclick=()=>{note();const o=E;E=neuf();Object.assign(E,{nom:o.nom,ty:o.ty,amb:o.amb,tf:o.tf});calc();outil('route');vite()};$('stplat').onclick=()=>{note();E.al=E.al.map(()=>0);vite()};$('sthas').onclick=()=>{note();hasard();vite()};
 $('stnom').oninput=()=>E.nom=$('stnom').value;$('stamb').onchange=()=>{E.amb=+$('stamb').value;vite()};$('stty').onchange=()=>{E.ty=+$('stty').value;vite()};$('sttf').onchange=()=>E.tf=+$('sttf').value;
 $('stok').onclick=()=>{if(garde())dis('C\'est gardé. Ton chemin est au bout de la liste')};$('stgo').onclick=()=>{if(garde()){show('pick');start()}};$('stret').onclick=()=>{show('pick');list()};$('bstu').onclick=ouvre;addEventListener('resize',()=>{if(!$('studio').hidden)taille()})}
function zoom(f){ech=clamp(ech*f,500,5200);vite()}
function champs(){$('stnom').value=E.nom||'';$('stamb').value=E.amb;$('stty').value=E.ty;$('sttf').value=E.tf}
function taille(){const r=Math.min(2,devicePixelRatio||1),w=cv.clientWidth;cv.width=w*r;cv.height=cv.clientHeight*r;pv.width=pv.clientWidth*r;pv.height=pv.clientHeight*r;vite()}
/* Un chemin au hasard, avec des montagnes */
function hasard(){for(let t=0;t<200;t++){const p=[[0,0]];let h=(Math.random()-.5)*.6,x=0,z=0,ta=0,left=0;const L=1800+Math.random()*1900;for(let s=0;s<L;s+=20){if(left<=0){left=70+Math.random()*190;ta=(Math.random()<.3?0:(Math.random()-.5)*2)*(E.ty===0?.17:.3)-h*.05}left-=20;h+=ta;x+=Math.sin(h)*20;z-=Math.cos(h)*20;p.push([Math.round(x),Math.round(z)])}
  E.pts=p;E.po=[];E.pa=[];E.pe=0;E.al=[0];calc();if(pepins().length)continue;const n=3+(Math.random()*3|0);for(let i=0;i<n;i++)bosse((i+.6+Math.random()*.5)/(n+.4)*tr.L,(Math.random()<.7?1:-1)*(12+Math.random()*26),200+Math.random()*160);cadre();return}}
function cadre(){if(!E.pts.length){mo=[0,0];ech=1600;return}const a=E.pts.map(p=>p[0]),b=E.pts.map(p=>p[1]),x0=Math.min(...a),x1=Math.max(...a),z0=Math.min(...b),z1=Math.max(...b);mo=[(x0+x1)/2,(z0+z1)/2];ech=clamp(Math.max(x1-x0,(z1-z0)*cv.clientWidth/cv.clientHeight)*1.25,500,5200)}
/* ---------- Garder ---------- */
function garde(){calc();const z=pepins();if(z.length){dis(Array.isArray(z[0])?z[0][0]:z[0]);return false}const T0=save.trajets=save.trajets||[];if(ed<0&&T0.length>=10){dis('T\'as déjà 10 chemins. Enlèves-en un en bas');return false}
 const[x0,z0]=E.pts[0],o=JSON.parse(JSON.stringify(E));o.pts=o.pts.map(([x,z])=>[Math.round((x-x0)*10)/10,Math.round((z-z0)*10)/10]);o.al=o.al.map(v=>Math.round(v*10)/10);for(const q of['po','pa'])o[q]=o[q].filter(s=>s<tr.L-130);if(o.pe>tr.L-100)o.pe=0;o.nom=(o.nom||'').trim()||'Mon chemin '+(ed<0?T0.length+1:ed+1);o.km=tr.L/1000;o.stu=1;
 if(ed<0){T0.push(o);CH.push(perso(o));ed=T0.length-1}else{T0[ed]=o;CH[NB+ed]=perso(o);delete save.best[NB+ed]}keep();pick(NB+ed,1);E.nom=o.nom;champs();liste();return true}
function liste(){const a=(save.trajets||[]).map((o,i)=>[o,i]).filter(([o])=>o.stu);$('stl').innerHTML=a.length?'<h3 style="margin:14px 0 6px">Mes chemins</h3>':'';for(const[o,i]of a){const d=document.createElement('div');d.className='row';d.style.marginBottom='6px';const b=document.createElement('span');b.textContent=`${o.nom}, ${o.km.toFixed(1).replace('.',',')} km`;b.style.cssText='flex:1;align-self:center';const m=document.createElement('button');m.className='alt';m.textContent='Modifie';m.onclick=()=>edite(i);const x=document.createElement('button');x.className='alt';x.textContent='Enlève';x.onclick=()=>{if(x.dataset.s){oteTrajet(i);if(ed===i){ed=-1;E=neuf();hist=[];champs();calc();vite()}else if(ed>i)ed--;liste()}else{x.dataset.s=1;x.textContent='Certain ?';setTimeout(()=>{x.dataset.s='';x.textContent='Enlève'},2500)}};for(const q of[m,x])q.style.cssText='flex:none;padding:0 14px;min-height:44px';d.append(b,m,x);$('stl').append(d)}
 const n=document.createElement('button');n.className='alt';n.textContent='Commence un nouveau chemin';n.style.cssText='width:100%;min-height:46px';n.onclick=()=>{ed=-1;E=neuf();hist=[];champs();calc();cadre();outil('route');vite()};if(a.length)$('stl').append(n)}
function edite(i){ed=i;E=Object.assign(neuf(),JSON.parse(JSON.stringify(save.trajets[i])));hist=[];champs();calc();cadre();outil('route');vite();$('studio').scrollTop=0}
function ouvre(){show('studio');if(!E){E=neuf()}champs();liste();outil(out);taille();calc();vite()}
branche();return{ouvre,alt,DA,get E(){return E},set E(v){E=v;calc();vite()},calc,pepins,garde,hasard,edite,bosse,marche,get tr(){return tr},cadre}})();
