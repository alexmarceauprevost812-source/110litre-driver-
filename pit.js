/* ---------- Le pit de sable ----------
   Une place à part su'l bord du chemin : la butte de sable, le p'tit loader, pis le camion du sableur parqué. Sa job finie, y s'repose là, dans les jambes à personne.
   w.pit : {s, sd} où ; W.pitS : 1 le sableur dort au pit, 0 y est su'a route */
window.PIT=(()=>{
const LA=21,PR=17.5;let E=null;const qui=(t,q,v)=>{cb(t);$('cb').textContent=(q||'Sableur')+' : '+t;window.CAR&&CAR.VX.dit(t,v||.82)},hz=a=>a[Math.random()*a.length|0];
/* Avant le terrain : un boutte drette, loin des ponts, des loupes pis du reste */
function plan(w){const c=w.c;w.pit=null;if(c.v!==CAMION||c.trail||c.pel||c.sw||c.mon||c.film&&!c.bout||c.nopit||!(c.main||c.car))return;const st=c.step,r=rngOf((c.seed||77)*7+1),v=c.L*(c.car?.44:.56),y=s=>w.p[Math.min(w.p.length-1,s/st|0)];let best=null,bn=1e9;
 for(let s=c.car?300:240;s<c.L-190;s+=8)for(const sd of[1,-1]){if(w.ponts.some(([a,b])=>s>a-52&&s<b+52)||(w.cal||[]).some(z=>s>z.a-110&&s<z.b+60)||w.a50!=null&&Math.abs(s-w.a50)<140||c.mor&&(s<350||s>920&&s<1130)||w.parcs.some(a=>Math.abs(a-s)<(c.car?86:100))||w.te&&Math.abs(s-w.te.s)<200)continue;let m=0;for(let u=-24;u<=24;u+=6)m=Math.max(m,Math.abs(y(s+u).k)*1600);const p=Math.abs(y(s+12).y-y(s-12).y)/24;const n=Math.abs(s-v)*.12+m*m*.05+p*600+(sd>0?0:6);if(m<26&&n<bn){bn=n;best={s,sd}}}
 w.pit=best}
const dans=(w,q,m=0)=>w.pit&&q.d*w.pit.sd>0&&Math.abs(q.s-w.pit.s)<LA+3+m;
/* On aplanit : la place est au même niveau que le chemin */
function sol(w,q,a,H,g){if(!w.pit||q.d*w.pit.sd<=0)return g;const u=Math.abs(q.s-w.pit.s),k=(1-ss((u-LA)/8))*(1-ss((a-H-PR)/4.5))*ss((a-H+.2)/1.2);return k>0?mix(g,q.y-.22,k):g}
function mot(t,bg,fg,w,h,own){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.strokeStyle=fg;x.lineWidth=12;x.strokeRect(10,10,c.width-20,c.height-20);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=`700 ${c.height*.5|0}px "Barlow Condensed",system-ui,sans-serif`;x.fillText(t,256,c.height*.54,450);const tx=new T.CanvasTexture(c),m=new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}),g=new T.PlaneGeometry(w,h);own.push(tx,m,g);return new T.Mesh(g,m)}
function batir(){E=null;const w=W;if(!w.pit||!window.CHEMIN)return;const{s:ps,sd}=w.pit,c=w.c,own=w.own,sn=!!c.snow,G=new T.Group(),vm=lam({flatShading:true});own.push(vm);w.scene.add(G);
 // le fond de sable
 {const P1=[],C1=[],I=[],n=34,m=16,a=new T.Color(sn?'#d9d2c4':'#c9a468'),b=new T.Color(sn?'#eef2f6':'#a98450'),k=new T.Color();for(let i=0;i<=n;i++){const s=ps-LA-1+(2*LA+2)*i/n,H=hAt(w,s);for(let j=0;j<=m;j++){const d=sd*(H-.4+(PR+1)*j/m),q=at(w,s,d);P1.push(q.x,groundH(w,q.x,q.z)+.07+(j===0?.1:0),q.z);const t=noise(s*2.3,d*3.1)*.5+.5,bo=Math.max(0,1-Math.min(i,n-i)/3);k.copy(a).lerp(b,clamp(t*.7+bo*.5,0,1));C1.push(k.r,k.g,k.b)}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const v=i*(m+1)+j;I.push(v,v+1,v+m+1,v+1,v+m+2,v+m+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P1,3));g.setAttribute('color',new T.Float32BufferAttribute(C1,3));g.setIndex(I);g.computeVertexNormals();const mt=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});own.push(g,mt);G.add(new T.Mesh(g,mt))}
 const pl=(o,s,d,ry=0)=>{const q=at(w,s,sd*(hAt(w,s)+d));o.position.set(q.x,groundH(w,q.x,q.z)+.06,q.z);o.rotation.order='YXZ';o.rotation.y=-q.h+ry;G.add(o);return q},pl2=(o,...a)=>{pl(o,...a);return o},M=l=>{const g=merge(l);own.push(g);return new T.Mesh(g,vm)},sol2=(s,d,r)=>{const q=at(w,s,sd*(hAt(w,s)+d)),k=Math.floor(q.x/12)*4096+Math.floor(q.z/12),e={x:q.x,z:q.z,r,rock:1},a=w.solid.get(k);a?a.push(e):w.solid.set(k,[e])};
 // les buttes de sable, avec un peu de neige dessus l'hiver
 const bu=(s,d,x,y)=>{const g=new T.ConeGeometry(x,y,15,3),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<y*.49){const n=1+noise(i*3.7,x*9)*.16;p.setX(i,p.getX(i)*n);p.setZ(i,p.getZ(i)*n)}g.translate(0,y/2-.1,0);g.computeVertexNormals();const l=[[g,sn?'#c0a274':'#cfa769',0,0,0]];if(sn)l.push([new T.ConeGeometry(x*.52,y*.5,15),'#eef3f8',.1,y*.78,.1]);pl(M(l),s,d);sol2(s,d,x*.75)};
 bu(ps-9,13.4,6.2,5);bu(ps-16,11.5,3.6,2.7);bu(ps-1.5,15,3.8,3);
 // le p'tit loader, le godet dans l'tas
 const lo=pl2(M([bx(2,1.2,4.2,'#e0a01e',0,1.6,.4),bx(1.5,1.5,1.5,'#2a343b',0,2.9,1),bx(1.6,.1,1.6,'#e0a01e',0,3.7,1),bx(.24,.24,2.6,'#e0a01e',-.7,1.5,-2.6,-.3),bx(.24,.24,2.6,'#e0a01e',.7,1.5,-2.6,-.3),bx(2.6,.9,1.1,'#4b4e53',0,.75,-3.9,.2),...[-1,1].flatMap(x=>[1.6,-1.2].map(z=>[wheelG.clone(),'#1c1b1b',x*1.15,.72,z]))]),ps-6,5.6,sd>0?-PI/2-.5:PI/2+.5);sol2(ps-6,5.6,1.7);
 // la pancarte
 {const e=pl(new T.Group(),ps-LA-2,1.9),g=G.children[G.children.length-1],t=mot('PIT DE SABLE','#1f4d3e','#f6f0dc',3.2,1.1,own);t.position.set(0,2.7,.06);g.add(t,M([bx(.12,2.6,.12,'#7a5a3c',-1.3,1.2,0),bx(.12,2.6,.12,'#7a5a3c',1.3,1.2,0),bx(3.3,1.2,.06,'#1a3b30',0,2.7,0)]))}
 // le camion du sableur, parqué face au chemin
 const t=CHEMIN.truck();pl(t.g,ps+10,11.5,sd>0?PI/2+.0:-PI/2);sol2(ps+10,11.5,2);sol2(ps+10,8,1.6);t.am.color.setHex(0x3a2408);
 const zz=[0,1,2].map(i=>{const c2=document.createElement('canvas');c2.width=c2.height=64;const x=c2.getContext('2d');x.font='700 54px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=7;x.strokeStyle='#17191f';x.strokeText('Z',32,34);x.fillStyle='#fff';x.fillText('Z',32,34);const tx=new T.CanvasTexture(c2),m=new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,fog:false}),s=new T.Sprite(m);own.push(tx,m);G.add(s);return{s,m,t:i/3}});
 W.pitC=W.sabA?1:0;W.pitS=c.snow&&!W.sabV&&!W.sbl&&!W.sabA?1:0;E={w,lo,G,t,zz,m:0}}
function tick(dt){if(!W||!P)return;if(W.pit&&(!E||E.w!==W))batir();if(!E||E.w!==W)return;const e=E,cg=!!(W.pitC&&W.c.snow),la=!!(W.pitS&&!cg&&W.c.snow);e.t.g.visible=la||cg;e.t.am.color.setHex(cg&&Math.sin(P.t*8)>0?0xffa11a:0x3a2408);if(e.lo)e.lo.rotation.x=cg?Math.sin(P.t*1.3)*.05:0;const p=e.t.g.position;for(const z of e.zz){z.t=(z.t+dt*.32)%1;z.s.visible=la;z.s.position.set(p.x+Math.sin(z.t*7)*.4,p.y+4.4+z.t*2.6,p.z);z.s.scale.setScalar(.45+z.t*.75);z.m.opacity=Math.min(1,z.t*5)*(1-z.t)*1.4}
 if(mode!=='play'||V!==CAMION||P.vire||P.arr||P.ch)return;const g=W.pit.s-P.s;if(la&&g<150&&g>20&&!P.piV&&msgT<=0&&P.v>1){P.piV=1;say('Le sableur se repose au pit de sable. Laisse-le fermer ses yeux',3)}}
/* Y finit sa job, y rentre au pit */
function rentre(){if(!W.pit||W.pitS)return false;W.pitS=1;return true}
function reveille(){const v=W.pitS;W.pitS=0;return!!v}
function charge(v){W.pitC=v;W.pitS=0}
function klaxon(){if(!E||E.w!==W||!W.pitS||W.pitC||!P||P.piK||Math.abs(P.s-W.pit.s)>70)return;P.piK=1;const f=P;setTimeout(()=>P===f&&mode==='play'&&qui(hz(['Heille ! J\'dormais, moé !','Tabarouette, laisse-moi fermer les yeux cinq minutes !','C\'est qui l\'comique qui klaxonne au pit ?'])),1300)}
/* L'icône su'a carte */
function icone(gx,k){if(!W.pit||Math.abs(W.pit.s-P.s)>330)return;const q=at(W,W.pit.s,W.pit.sd*(W.c.half+11));gx.save();gx.translate(q.x,q.z);gx.rotate(P.H);gx.scale(1/k,1/k);gx.fillStyle='#c98f3c';gx.beginPath();gx.moveTo(-17,12);gx.lineTo(0,-15);gx.lineTo(17,12);gx.closePath();gx.fill();gx.fillStyle=W.c.nuit?'#e6dbee':'#1d1a1c';gx.fillText(W.pitC?'PIT : y charge':W.pitS&&W.c.snow?'PIT zZ':'PIT',0,-27);gx.restore()}
return{charge,plan,dans,sol,batir,tick,rentre,reveille,klaxon,icone}})();
