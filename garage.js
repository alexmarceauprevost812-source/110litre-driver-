'use strict';
/* ---------- Dessins de la bible et garage du propriétaire ---------- */
const SYS={mot:['Moteur','#ff8a3d','#4a2110'],air:['Air','#5ec8ff','#10344a'],emb:['Entraînement','#c79bff','#33204f'],sus:['Suspension','#7fdc8a','#173d22'],frein:['Freins','#ff6b6b','#4d1719'],pneu:['Pneus','#d9d2c5','#3a352e'],elec:['Électrique','#ffd84a','#453707'],soin:['Entretien','#5fe0c8','#0f3d37']};
const sysDe=p=>p.k==='comp'||p.k==='hose'?'air':p.g==='trans'?'emb':p.g;
// chaque dessin tient dans 64 x 64 ; a = couleur du système, b = métal clair, c = métal foncé
const DESS=(()=>{const C=(x,y,r,f,s='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`,R=(x,y,w,h,f,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,L=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,F=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const dents=(x,y,r,n,c)=>[...Array(n)].map((_,i)=>`<rect x="${x-2.2}" y="${y-r-3}" width="4.4" height="7" fill="${c}" transform="rotate(${i*360/n} ${x} ${y})"/>`).join('')+C(x,y,r,c);
const roue=(x,y,r,a,b)=>C(x,y,r,'#1c1a19')+C(x,y,r*.92,'none',`stroke="${a}" stroke-width="2.5" stroke-dasharray="4 4"`)+C(x,y,r*.55,b)+[0,1,2,3,4,5,6,7].map(i=>C((x+Math.cos(i*PI/4)*r*.38).toFixed(1),(y+Math.sin(i*PI/4)*r*.38).toFixed(1),1.6,'#4a4642')).join('')+C(x,y,r*.18,'#4a4642');
return{
 moteur:(a,b,c)=>R(10,24,44,26,a,4)+[14,24,34,44].map(x=>R(x,14,7,11,b)).join('')+R(8,48,48,7,c,3)+C(20,37,6,c)+C(20,37,2.5,b)+R(32,31,17,4,c)+R(32,39,17,4,c),
 turbo:(a,b,c)=>C(28,33,20,a)+R(28,13,27,12,a,3)+C(28,33,13,c)+[0,1,2,3,4,5,6].map(i=>`<path d="M28 33Q34 26 28 21.5" stroke="${b}" stroke-width="3" fill="none" transform="rotate(${i*51.4} 28 33)"/>`).join('')+C(28,33,3.5,b)+R(53,10,5,18,b),
 inj:(a,b,c)=>[16,32,48].map(x=>R(x-6,8,12,18,a)+R(x-4,26,8,14,b,1)+F(`M${x-4} 40H${x+4}L${x+1.5} 53H${x-1.5}Z`,c)+R(x-7,20,14,4,c)).join(''),
 eau:(a,b,c)=>F('M14 18H40Q54 18 54 34Q54 50 38 50H14Z',a)+C(34,34,13,c)+[0,1,2,3,4].map(i=>`<path d="M34 34L34 23" stroke="${b}" stroke-width="4" stroke-linecap="round" transform="rotate(${i*72} 34 34)"/>`).join('')+F('M12 8Q17 16 12 18Q6 16 12 8Z','#5ec8ff')+R(8,24,8,20,b),
 comp:(a,b,c)=>R(18,10,28,8,b)+[20,25,30,35].map(y=>R(16,y,32,3,a,1)).join('')+R(14,39,36,16,a,4)+C(32,47,5,c)+L('M48 14H58V28',c,4),
 dpf:(a,b,c)=>R(12,18,40,28,b,6)+R(16,18,5,28,a,0)+R(43,18,5,28,a,0)+R(3,27,10,10,c)+R(51,27,10,10,c)+[27,32,37].map(x=>[25,32,39].map(y=>C(x,y,1.8,c)).join('')).join(''),
 nox:(a,b,c)=>R(8,10,22,18,a,3)+L('M30 19Q46 19 44 32',c,3)+F('M38 32H50V40H38Z',b)+R(40,40,8,14,c)+C(14,16,2,b)+C(23,16,2,b),
 emb:(a,b,c)=>C(32,32,25,c)+C(32,32,22,a)+C(32,32,13,c)+[0,1,2,3,4,5].map(i=>`<rect x="29" y="21" width="6" height="6" rx="2" fill="${b}" transform="rotate(${i*60} 32 32)"/>`).join('')+C(32,32,5,b),
 trans:(a,b,c)=>dents(23,38,14,10,a)+C(23,38,5,c)+dents(45,21,9,8,b)+C(45,21,3.5,c),
 uj:(a,b,c)=>R(27,8,10,48,b,4)+R(8,27,48,10,a,4)+C(32,32,8,c)+C(32,32,3,b)+R(25,6,14,8,c)+R(25,50,14,8,c),
 diff:(a,b,c)=>R(2,28,60,9,b)+C(32,32,18,a)+C(32,32,12,c)+C(32,32,5,b)+[0,1,2,3,4,5,6,7].map(i=>C((32+Math.cos(i*PI/4)*15).toFixed(1),(32+Math.sin(i*PI/4)*15).toFixed(1),1.6,c)).join(''),
 lame:(a,b,c)=>[0,1,2,3].map(i=>`<path d="M${6+i*6} ${24+i*6}Q32 ${40+i*5} ${58-i*6} ${24+i*6}" stroke="${i%2?b:a}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')+R(27,28,10,28,c)+C(6,22,4,c)+C(58,22,4,c),
 frein:(a,b,c)=>C(32,32,26,c)+L('M16 48A22 22 0 0 1 16 16',a,8)+L('M48 16A22 22 0 0 1 48 48',a,8)+C(32,32,9,b)+L('M22 14L42 14',b,3),
 hose:(a,b,c)=>L('M12 14V30Q12 48 30 48H52',c,17)+L('M12 14V30Q12 48 30 48H52',a,12)+R(3,16,18,5,b,1)+R(43,39,5,18,b,1)+C(40,20,4,'#5ec8ff')+C(50,28,3,'#5ec8ff'),
 ch:(a,b,c)=>R(10,16,28,32,a,9)+R(22,14,4,36,c,1)+R(38,29,18,6,b)+C(56,32,4,c)+L('M16 16V7H26',c,4),
 pd:(a,b)=>roue(32,32,26,a,b),pt:(a,b)=>roue(21,32,19,a,b)+roue(45,32,17,a,b),pr:(a,b)=>roue(16,34,13,a,b)+roue(32,34,13,a,b)+roue(48,34,13,a,b)+R(4,12,56,6,a),
 bat:(a,b,c)=>R(8,20,48,34,c,4)+R(8,20,48,10,a,4)+R(15,13,9,8,'#ff5a4a')+R(40,13,9,8,b)+L('M16 42H24M20 38V46M40 42H48',b,3),
 alt:(a,b,c)=>C(34,32,21,b)+[0,1,2,3,4,5,6,7].map(i=>`<rect x="32.5" y="14" width="3" height="10" fill="${c}" transform="rotate(${i*45} 34 32)"/>`).join('')+C(34,32,8,a)+R(4,24,12,16,c)+F('M36 24L29 34H34L31 42L41 31H36Z',c),
 dem:(a,b,c)=>R(8,26,36,22,a,8)+R(14,12,24,12,b,5)+R(44,32,7,10,c)+dents(54,37,4,6,b),
 huile:(a,b,c)=>F('M8 24H40L56 18L58 22L46 32V50H12Q8 50 8 46Z',a)+L('M16 24Q16 12 26 12T34 24',b,3)+F('M56 32Q61 40 56 42Q51 40 56 32Z','#c98a1e'),
 graisse:(a,b,c)=>R(8,30,34,12,a,6)+L('M42 36H54V24',c,4)+L('M20 42L30 54H44',b,4)+C(54,20,4,'#c98a1e'),
 htrans:(a,b,c)=>dents(26,36,15,10,a)+C(26,36,6,c)+F('M50 8Q60 24 50 28Q40 24 50 8Z','#c98a1e'),hdiff:(a,b,c)=>R(2,34,60,8,b)+C(32,38,15,a)+C(32,38,6,c)+F('M32 2Q39 13 32 17Q25 13 32 2Z','#c98a1e'),
 rock:(a,b,c)=>R(6,29,52,7,c,3)+[12,25,38,51].map((x,i)=>`<path d="M${x-3} 14L${x+4} 16L${x+3} 50L${x-4} 48Z" fill="${i===2?'#ff5a4a':a}" transform="rotate(${i===2?14:-5} ${x} 32)"/>`+C(x,32,4,b)).join('')+R(20,54,26,4,b),
 valves:(a,b,c)=>[20,44].map(x=>R(x-2,8,4,36,b)+F(`M${x-10} 54Q${x} 40 ${x+10} 54Z`,a)+[16,21,26].map(y=>L(`M${x-7} ${y}L${x+7} ${y+3}`,c,2.5)).join('')).join(''),
 verif:(a,b,c)=>R(12,10,40,46,b,4)+R(24,6,16,9,c)+L('M20 32L28 41L44 22',a,6)}})();
const dessin=(k,sys,t=64)=>{const[,a,f]=SYS[sys];return`<svg class="ds" viewBox="0 0 64 64" width="${t}" height="${t}" aria-hidden="true"><rect width="64" height="64" rx="11" fill="${f}"/><g transform="translate(6.4 6.4) scale(.8)">${(DESS[k]||DESS.emb)(a,'#d8d5cf','#26211f')}</g></svg>`};
/* La mécanique : dévisse tout, change la pièce, serre en étoile, finis au torque. */
const GAR=(()=>{
 let G=null,raf=0;const pos=n=>[...Array(n)].map((_,i)=>[160+92*Math.sin(i*2*PI/n),120-92*Math.cos(i*2*PI/n)]);
 const ordre=n=>{const o=[];for(let i=0;i<n/2;i++){const j=[0,2,1,3][i]??i;o.push(j,(j+n/2)%n)}return o};
 function ouvre(o){G=Object.assign({n:8,et:0,fait:[],mal:0,tq:[],a:0,t:0},o);G.b=pos(8);G.o=ordre(8);dess();return G}
 const AIDE=['','Pèse sur les 8 boulons','','Serre en étoile, toujours en face. Le blanc est le prochain','Clé à torque : pèse quand c\'est dans le vert',''];
 const BTN=['C\'est fait','','Sors-la, mets la neuve','','Serre','Terminé'];
 function dess(){const s=SYS[G.sys],b=document.getElementById('afc');cancelAnimationFrame(raf);const et=G.et,txt=G.pas[et>3?et-1:et];
  const nx=et===3?G.o[G.fait.length]:-1;
  const bol=(p,i)=>{const f=G.fait.includes(i),on=et===0||et>3?1:et===1?!f:et===3?f:0;return`<g class="bol" data-b="${i}" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})"><circle r="25" fill="transparent"/><circle r="16" fill="${on?'#d8d5cf':'#1a1615'}" stroke="${i===nx?'#fff':s[1]}" stroke-width="${i===nx?4:2}"/>${on?'<path d="M-8 -4.6L0 -9.2L8 -4.6V4.6L0 9.2L-8 4.6Z" fill="#8c8780"/>':''}</g>`};
  b.innerHTML=`<div class="gar" style="--a:${s[1]};--f:${s[2]}"><h2>${G.nom}</h2><ol class="pas" aria-hidden="true">${[0,1,2,3,4,5].map(i=>`<li class="${i<et?'ok':i===et?'ici':''}">${i+1}</li>`).join('')}</ol><h3 role="status">${txt}</h3>${AIDE[et]?`<p>${AIDE[et]}.</p>`:''}
  <svg id="gsv" viewBox="0 0 320 240" role="group" aria-label="La pièce et ses boulons"><rect width="320" height="240" rx="12" fill="var(--f)"/><circle cx="160" cy="120" r="113" fill="#2b2624"/><circle cx="160" cy="120" r="92" fill="none" stroke="#4a423e" stroke-width="3"/>
  <g transform="translate(112 72) scale(1.5)" opacity="${et===2?.4:1}">${DESS[G.k](et<3?'#8a6a55':s[1],et<3?'#8f8a83':'#e6e3dd','#15110f')}</g>${G.b.map(bol).join('')}
  ${et===4?`<g transform="translate(160 172)"><rect x="-150" y="-122" width="300" height="180" rx="12" fill="#17100f" opacity=".94"/><path d="M-90 0A90 90 0 0 1 90 0" fill="none" stroke="#5a4c45" stroke-width="16"/><path d="${arc(G.v0,G.v1,90)}" fill="none" stroke="#6fd47a" stroke-width="16"/><path id="aig" d="M-4 8L0 -84L4 8Z" fill="#ff7a3c"/><circle r="9" fill="#fbeee2"/><text y="36" text-anchor="middle" fill="#fbeee2" font-size="22" font-weight="700">${G.tq.length} / 3</text></g>`:''}</svg>
  ${et===2&&G.aussi.length?`<div class="jau"><b>Tant qu'à être ouvert, tu changes aussi :</b><br>${G.aussi.join(', ')}</div>`:''}
  <div class="row">${et<2?'<button class="alt" data-g="quitte">Laisse faire</button>':''}${BTN[et]?`<button class="go" data-g="${et===4?'torque':'suite'}">${BTN[et]}</button>`:''}</div><p class="pt">C'est un jeu. En vrai, suis le torque et l'ordre du manuel de ton camion.</p></div>`;
  if(et===4){const t0=performance.now();const f=t=>{const e=document.getElementById('aig');if(!e||!G)return;G.a=Math.sin((t-t0)/1000*(1.7+G.tq.length*.5))*85;e.setAttribute('transform',`rotate(${G.a.toFixed(1)})`);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}}
 const arc=(a,b,r)=>{const p=d=>[Math.sin(d*PI/180)*r,-Math.cos(d*PI/180)*r].map(v=>v.toFixed(1)).join(' ');return`M${p(a)}A${r} ${r} 0 0 1 ${p(b)}`};
 const zone=()=>{const c=-45+Math.random()*90;G.v0=c-15;G.v1=c+15};
 function clic(e){if(!G)return;const b=e.target.closest('.bol'),g=e.target.closest('[data-g]');
  if(b){const i=+b.dataset.b;if(G.et===1){if(!G.fait.includes(i)){G.fait.push(i);snd.clunk();if(G.fait.length===8){G.et=2;G.fait=[]}dess()}}
   else if(G.et===3&&!G.fait.includes(i)){if(i!==G.o[G.fait.length]){G.mal++;snd.thud(.4);return}G.fait.push(i);snd.clunk();if(G.fait.length===8){G.et=4;zone()}dess()}return}
  if(!g)return;const a=g.dataset.g;if(a==='quitte'){const f=G.annule;G=null;f()}
  else if(a==='suite'){if(G.et===5){const q=clamp(100-G.mal*3-G.tq.filter(v=>!v).length*8,70,100),f=G.fini;G=null;f(q);return}snd.thud(.5);G.et++;G.fait=[];dess()}
  else if(a==='torque'){const ok=G.a>=G.v0-1&&G.a<=G.v1+1;G.tq.push(ok);ok?snd.clunk():snd.grind();if(G.tq.length>=3){G.et=5;dess()}else{zone();dess()}}}
 return{ouvre,clic,get G(){return G}}})();
