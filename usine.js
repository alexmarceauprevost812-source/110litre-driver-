/* ---------- Le moulin en marche ----------
   La cour est grande : le rabotage, le bureau pis le parking, le garage, les rangées de planches. Pis ça travaille :
   les billots montent, la scie vire, les planches sortent, le loader les range, les copeaux tombent. x = d, z = -u, comme dans MOUL */
window.USINE=(()=>{
let A=null;const S1='#b4bec3',S2='#8b979d';
const txt=(own,w,h,t,bg,fg,W1)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);g.fillStyle=fg;g.font=`700 ${c.height*.66|0}px "Barlow Condensed",system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,c.height*.54,480);const x=new T.CanvasTexture(c),m=new T.MeshBasicMaterial({map:x}),q=new T.PlaneGeometry(w,h);own.push(x,m,q);return new T.Mesh(q,m)};
function gars(x,z,r,c){const k=[bx(.34,.8,.26,'#2c3440',0,.4,0),bx(.46,.62,.3,c,0,1.1,0),bx(.47,.08,.31,'#f3f0c8',0,1.05,0),bx(.13,.6,.14,c,-.3,1.08,0,0,0,-.12),bx(.13,.6,.14,c,.3,1.08,0,0,0,.12),bx(.24,.26,.24,'#d9a884',0,1.56,0),cy(.17,.2,.14,8,'#f4f1ea',0,1.73,0)],m=new T.Mesh(merge(k),lam());m.position.set(x,0,z);m.rotation.y=r;return m}
function bati(w,G,own,vm,add,mur){
 const c=w.c,sn=!!c.snow,soir=c.nuit||c.sky===8||c.sky===5,RO=sn?'#eef3f7':'#335a4a',rg=rngOf(77),l=[],vi=soir?'#ffd98a':'#4d5f6b';
 // le rabotage, le long du bord gauche
 l.push(bx(13,7,78,S1,-36,3.5,-104),bx(7.2,.4,79,RO,-39.3,7.9,-104,0,0,.24),bx(7.2,.4,79,RO,-32.7,7.9,-104,0,0,-.24));
 for(let z=-67;z>=-142;z-=1.7)l.push(bx(.1,6.8,.12,'#a0abb1',-29.44,3.4,z));for(const z of[-76,-98,-120,-136])l.push(bx(.12,4.6,5,'#33393e',-29.4,2.3,z),bx(.2,.24,5.3,'#e8b21a',-29.4,4.7,z));for(let z=-70;z>=-140;z-=5)l.push(bx(.12,.8,2,vi,-29.38,5.9,z));
 l.push(cy(1.3,1.3,5,12,S2,-31,10.6,-88),cy(1.3,.35,2.6,12,S2,-31,6.9,-88),bx(.6,.6,12,'#c9762a',-31,12.6,-94));mur(66,142,-42,-30,2.4);
 // le bureau, le parking
 l.push(bx(9,3.6,14,'#e9e3d6',37.5,1.8,-34),bx(9.8,.3,14.8,'#4a4f55',37.5,3.7,-34),bx(.1,2.1,1,'#8b3a2a',32.95,1.05,-30),bx(1.6,.18,2,'#8f8a80',32.2,.09,-30));for(const z of[-34,-37,-39.4])l.push(bx(.1,1.1,1.6,vi,32.95,1.9,z));mur(28,40,33.6,41,1.8);
 const co=['#7a2f2a','#e8e6df','#2d3f57','#9aa0a5','#1d1d20','#456046'];for(let i=0;i<6;i++){const z=-(48+i*3.4),x=37.5,k=co[i];l.push(bx(5.2,.62,1.85,k,x,.78,z),bx(1.9,.62,1.65,'#1f262b',x-.35,1.36,z),bx(1.75,.1,1.6,k,x-.35,1.7,z),bx(1.9,.34,1.85,k,x+1.65,1.12,z));for(const a of[-1.6,1.6])for(const b of[-.85,.85])l.push(cy(.36,.36,.24,10,'#17171a',x+a,.36,z+b,PI/2))}mur(47,66,35,40,1.5);
 // le garage pis le réservoir de diesel
 l.push(bx(14,7,17,'#9c4a34',37,3.5,-84),bx(14.6,.4,17.6,sn?'#eef3f7':'#3b3f44',37,7.1,-84),bx(.12,4.8,5,'#d7d2c8',29.96,2.4,-80),bx(.12,4.8,5,'#22272b',29.96,2.4,-87.5),cy(1.3,1.3,5,14,'#e8e4da',38,1.7,-99,PI/2),bx(.5,1.2,3.4,'#4d5257',38,.5,-99));mur(76,92,31,43,2);mur(97,101,36.8,39.2,1);
 // les rangées de planches empaquetées
 for(let i=0;i<9;i++)for(let j=0;j<2;j++){const h=2+(rg()*3|0),z=-(112+i*12.2),x=33+j*6.4;for(let r=0;r<2;r++)for(let k=0;k<h;k++)l.push(bx(4.9,1.05,2.3,k===h-1?(rg()<.7?'#eceae4':'#dcd7c8'):'#dfbc84',x,.62+k*1.18,z-r*2.7),bx(5,.1,.2,'#6b4b37',x,.06+k*1.18,z-r*2.7))}mur(111,214,31,42,2.4);
 // le trieur : les planches sortent de la grande porte de droite
 l.push(bx(3.6,.3,17,'#4d5257',12.4,1.25,-178.5),bx(.2,.5,17,'#d0861f',10.6,1.5,-178.5),bx(.2,.5,17,'#d0861f',14.2,1.5,-178.5));for(const z of[-171,-178,-185])for(const x of[10.8,14])l.push(bx(.22,1.2,.22,'#4d5257',x,.6,z));mur(170,187,10.8,14,1.2);
 add(l).material=vm;
 {const s=txt(own,9,1.7,'RABOTAGE','#1f4d3e','#f6f0dc');s.rotation.y=PI/2;s.position.set(-29.2,6.0,-108);G.add(s);const b=txt(own,4,.8,'BUREAU','#e87a1d','#1a100a');b.rotation.y=-PI/2;b.position.set(32.85,3.1,-32);G.add(b);const m=txt(own,13,2.2,'SCIERIE','#6f2f26','#f8ecd6');m.position.set(6,8.15,-187.2);G.add(m);const g=txt(own,4,.9,'GARAGE','#2a2f33','#f6f0dc');g.rotation.y=-PI/2;g.position.set(29.8,5.8,-84);G.add(g)}
 // en dedans de la scierie : la lumière, la scie qui vire
 const lu=glow(0x9a7440),sc=glow(0xd4d8dc),de=glow(0x6a7075);own.push(lu,sc,de);
 for(const d of[-9,2,13]){const g=new T.PlaneGeometry(4.6,4.5),m=new T.Mesh(g,lu);m.position.set(d,2.4,-187.28);own.push(g);G.add(m)}
 const lame=new T.Group();{const g=new T.CircleGeometry(1.35,24),m=new T.Mesh(g,sc);own.push(g);lame.add(m);const t=[];for(let i=0;i<18;i++){const a=i/18*2*PI;t.push(bx(.2,.2,.03,'#fff',Math.cos(a)*1.38,Math.sin(a)*1.38,.01,0,0,a+.6))}t.push(bx(.34,.34,.05,'#fff',0,0,.03),bx(1.9,.06,.04,'#fff',0,0,.02));const tg=merge(t);own.push(tg);lame.add(new T.Mesh(tg,de))}lame.position.set(2,1.7,-187.1);G.add(lame);
 // ce qui bouge : billots qui montent, planches qui sortent, billot dans la scie
 const inst=(g,c,n)=>{const m=lam({vertexColors:false,color:c}),i=new T.InstancedMesh(g,m,n);i.frustumCulled=false;own.push(g,m);G.add(i);return i};
 const bg=new T.CylinderGeometry(.2,.17,4.8,7);bg.rotateZ(PI/2);const bi=inst(bg,0x9a6e4c,11),pg=new T.BoxGeometry(3.3,.09,.3),pl=inst(pg,0xe3c08a,22),sg=new T.CylinderGeometry(.3,.3,3.4,8);sg.rotateZ(PI/2);const sb=inst(sg,0x8a6247,1);
 const cg=new T.BoxGeometry(.16,.1,.16),cp=inst(cg,0xe0c08c,40);
 // le loader qui range les planches
 const lo=new T.Group(),lk=[bx(2,1.2,4.4,'#e0a01e',0,1.6,0),bx(1.5,1.5,1.5,'#2a343b',0,2.9,.6),bx(1.6,.1,1.6,'#e0a01e',0,3.7,.6),bx(1.7,.18,.2,'#33363a',0,.9,-2.6),bx(.16,.12,1.9,'#33363a',-.6,.55,-3.4),bx(.16,.12,1.9,'#33363a',.6,.55,-3.4)];for(const x of[-1,1])for(const z of[1.4,-1.4])lk.push([wheelG.clone(),'#1c1b1b',x*1.1,.62,z]);{const g=merge(lk);own.push(g);lo.add(new T.Mesh(g,vm))}const pq=new T.Group();{const g=merge([bx(3.8,1.05,1.9,'#dfbc84',0,1.2,-3.6),bx(3.84,.3,1.94,'#eceae4',0,1.6,-3.6)]);own.push(g);pq.add(new T.Mesh(g,vm))}lo.add(pq);lo.position.set(12.4,0,-163);G.add(lo);
 // le monde qui travaille
 const mo=[gars(8.4,-172,1.2,'#ff7a1a'),gars(-26,-98,1.5,'#d8e021'),gars(31,-29,-1.6,'#ff7a1a'),gars(27.5,-86,-1.4,'#d8e021'),gars(8.2,-39.4,-1.2,'#ff7a1a')];for(const m of mo){G.add(m);own.push(m.geometry,m.material)}
 // un truck déjà vidé, son chauffeur regarde ses pneus
 {const t=autre(rg,own,0);t.g.position.set(24.5,0,-112);t.g.rotation.y=PI;G.add(t.g);const m=gars(22.3,-104,.6,'#d8e021');G.add(m);own.push(m.geometry,m.material);mur(98,120,23.2,25.8,1.5)}
 A={w,G,bi,pl,sb,cp,lame,lo,pq,mo,t:0,cap:[...Array(40)].map(()=>rg()),o:new T.Object3D(),bruit:0}}
/* Le tour du loader : du trieur aux rangées, pis y revient */
const R=[[12.4,-163],[4,-158],[-10,-152],[-20,-150],[-24,-146]],TL=26;
function loader(t){const u=t%TL,al=u<11,k=al?ss((u-1)/9.4):u<14?1:1-ss((u-14)/10.5),n=R.length-1,f=clamp(k*n,0,n-.001),i=f|0,h=ss(f-i)*.35+(f-i)*.65,a=R[i],b=R[i+1];return[mix(a[0],b[0],h),mix(a[1],b[1],h),Math.atan2(-(b[0]-a[0]),-(b[1]-a[1])),u<12.4]}
function tick(dt){if(!A||!W||A.w!==W||!W.moul||P&&P.s<W.c.L-420)return;const a=A,o=a.o;a.t+=dt;const t=a.t;
 for(let i=0;i<11;i++){const f=((i+t*.35)%11)/11,z=-168-f*16;o.position.set(19,2.62+(f-.5)*1.95+.12,z);o.rotation.set(t*.6+i,0,0);o.scale.setScalar(1);o.updateMatrix();a.bi.setMatrixAt(i,o.matrix)}a.bi.instanceMatrix.needsUpdate=true;
 for(let i=0;i<22;i++){const f=((i+t*.9)%22)/22;o.position.set(12.4,1.48,-187+f*16.6);o.rotation.set(0,0,0);o.updateMatrix();a.pl.setMatrixAt(i,o.matrix)}a.pl.instanceMatrix.needsUpdate=true;
 a.lame.rotation.z-=dt*19;{const f=t*.16%1;o.position.set(mix(6.6,-2.6,f),1.05,-186.9);o.rotation.set(0,0,0);o.scale.setScalar(f<.03||f>.97?.01:1);o.updateMatrix();a.sb.setMatrixAt(0,o.matrix);a.sb.instanceMatrix.needsUpdate=true}
 for(let i=0;i<40;i++){const f=(a.cap[i]+t*.62)%1;o.position.set(-20+Math.sin(i*7)*.55,14.6-f*f*7.4,-168.4+Math.cos(i*5)*.5+f*2.6);o.rotation.set(i+t*4,i*2,0);o.scale.setScalar(1);o.updateMatrix();a.cp.setMatrixAt(i,o.matrix)}a.cp.instanceMatrix.needsUpdate=true;
 {const[x,z,r,pl]=loader(t);a.lo.position.set(x,0,z);a.lo.rotation.y+=wrap((pl?r:r)-a.lo.rotation.y)*Math.min(1,dt*2.4);a.pq.visible=pl}
 a.mo.forEach((m,i)=>{m.rotation.y+=Math.sin(t*.7+i*2)*.12*dt});
 // y te salue quand t'arrives à la balance
 a.mo[4].rotation.z=Math.sin(t*2)*.03}
return{bati,tick}})();
