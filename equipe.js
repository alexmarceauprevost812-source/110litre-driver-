/* ---------- L'équipe de bûcheux ----------
   Des fois, tu charges dans même fourche qu'eux autres. L'abatteuse coupe, le porteur sort le bois, les gars sont là avec leur pickup. Dessins à nous, sans marque */
window.EQUIPE=(()=>{
let E=null;const hz=a=>a[Math.random()*a.length|0],CB=[['Le contremaître','On bûche dans même fourche que vous autres à matin. Surveillez le porteur'],['L\'abatteuse','J\'coupe juste à côté d\'vous autres, reste dans ton truck si tu vois un arbre pencher'],['Le porteur','J\'sors le bois pis j\'le corde en arrière d\'la chargeuse. Y est frais coupé']],
 REP=['10-4, on vous voit. Beau bois !','10-4. Laissez-nous-en pas trop loin, haha','Salut les gars ! Avez-vous du café ?'];
/* Avant de bâtir le chemin : la place de l'équipe. Rend vrai si y sont là */
const tire=c=>c.eq=(window.EQUI!=null?EQUI:Math.random()<.45)?1:0;
const ote=(w,q)=>{const S=w.te?-w.te.sd:1,d=q.d*S;return q.s>50&&q.s<152&&d>13&&d<24.5};
function gars(c,k){const m=new T.Mesh(merge([bx(.34,.8,.26,'#3a3f46',0,.4,0),bx(.46,.62,.3,c,0,1.1,0),bx(.47,.08,.31,'#f3f0c8',0,1.05,0),bx(.13,.6,.14,c,-.3,1.08,0,k?-.9:0,0,-.12),bx(.13,.6,.14,c,.3,1.08,0,0,0,.12),bx(.24,.26,.24,'#d9a884',0,1.56,0),cy(.17,.2,.14,8,k?'#e8431f':'#f4f1ea',0,1.73,0)]),lam());return m}
function batir(){E=null;const c=W.c;if(!c.eq||!W.te)return;const S=-W.te.sd,G=new T.Group(),own=W.own,pose=(o,s,d,ry=0)=>{const q=at(W,s,d);o.position.set(q.x,groundH(W,q.x,q.z)+.03,q.z);o.rotation.order='YXZ';o.rotation.y=-q.h+ry;return q},M=l=>{const g=merge(l),m=lam();own.push(g,m);return new T.Mesh(g,m)},J='#d8921c',N='#1e1f22';W.scene.add(G);
 // l'abatteuse : chenilles, cabine qui vire, bras pis la tête qui tient l'arbre
 const A=new T.Group(),T1=new T.Group(),br=new T.Group(),b2=new T.Group();A.add(M([bx(.8,.9,4.4,N,-1.25,.5,0),bx(.8,.9,4.4,N,1.25,.5,0),bx(1.9,.5,2.4,'#33363b',0,.8,0)]));T1.add(M([bx(2.8,1.5,3.4,J,0,2,1),bx(1.3,1.8,1.5,'#24303a',-.7,2.9,-.9),bx(1.4,.12,1.7,N,-.7,3.85,-.9),bx(2.84,.4,2,N,0,1.7,1.6)]));br.position.set(.5,2.4,-.6);br.add(M([bx(.5,.7,5.2,J,0,0,-2.6)]));b2.position.set(0,0,-5.1);b2.add(M([bx(.4,.5,3.6,J,0,0,-1.8),bx(.9,1.3,.7,'#4b4e53',0,-.4,-3.8),bx(1.2,.2,.9,'#8d9196',0,-1,-3.9)]));br.add(b2);T1.add(br);A.add(T1);pose(A,132,S*20.5,S>0?-1.2:1.2);G.add(A);
 const ar=new T.Mesh(c.snow?(c.snow===1?HIV1:HIV).spruce:spruceG,lam({flatShading:true}));own.push(ar.material);const pi=new T.Group();pi.add(ar);G.add(pi);
 // le porteur qui se promène entre l'bois pis la roule
 const v='#4d7a35',po=new T.Group();po.add(M([bx(2.4,1.1,3,v,0,1.6,-3.4),bx(1.9,1.7,1.7,'#24303a',0,2.9,-1.6),bx(2,.14,1.9,v,0,3.8,-1.6),bx(1,.4,8.6,N,0,1.15,1),...[-1.25,1.25].flatMap(x=>[...[.6,2.6,4.6].map(k=>bx(.12,1.9,.12,N,x,2.3,k)),...[-3.6,2,4].map(k=>[wheelG.clone(),N,x,.75,k])]),bx(.35,2.6,.35,v,0,3,-.3),bx(.28,.3,3.8,v,0,4.4,1.3,-.12)]));const ch=M([...Array(18)].map((_,k)=>cy(.16,.16,4.4,6,k%2?'#8d7055':'#a58a68',-.95+(k%6)*.38,1.6+(k/6|0)*.33,2.8,PI/2)));po.add(ch);G.add(po);
 // le pickup de l'équipe, pis les gars
 const pk=M([bx(1.9,.7,5.2,'#c8ccd0',0,.95,0),bx(1.8,.75,1.9,'#1f262b',0,1.6,-.4),bx(1.7,.1,1.8,'#c8ccd0',0,2,-.4),bx(1.6,.3,1.7,'#e8791e',0,1.45,1.5),...[-.9,.9].flatMap(x=>[-1.6,1.6].map(k=>cy(.4,.4,.26,10,N,x,.4,k,0,0,PI/2)))]);const qp=pose(pk,121,S*10.5,.15);G.add(pk);W.solid&&[-1.5,1.5].forEach(o=>{const x=qp.x+Math.sin(qp.h)*o,z=qp.z-Math.cos(qp.h)*o,k=Math.floor(x/12)*4096+Math.floor(z/12),e={x,z,r:1.1,rock:3},a=W.solid.get(k);a?a.push(e):W.solid.set(k,[e])});
 const g1=gars('#ff7a1a',1),g2=gars('#d8e021',0);for(const m of[g1,g2])own.push(m.geometry,m.material);pose(g1,117,S*9.4,.6);pose(g2,116,S*10.8,-1.9);G.add(g1,g2);
 E={w:W,S,A,T1,br,b2,pi,ar,po,ch,g1,g2,t:0,P,pose,n:0,l:hz(CB)}}
const sp=(s,d)=>at(W,s,d);
function tick(dt){if(!E||E.w!==W||!P)return;const e=E;e.t+=dt;const S=e.S,u=e.t%13;
 // l'abatteuse : a pogne, a coupe, a couche l'arbre, a recommence
 const v=u<3?ss(u/3):u<6.5?1:u<10?1-ss((u-6.5)/3.5):0;e.T1.rotation.y=S*(.2-1.15*(1-v))+.02*Math.sin(e.t*3);e.br.rotation.x=.42-.12*Math.sin(u*.8);e.b2.rotation.x=-.78+.1*Math.sin(u*.8);e.A.updateMatrixWorld();const h=e.b2.localToWorld(new T.Vector3(0,-1,-4.1)),y0=groundH(W,h.x,h.z);
 const f=u<6.5?0:ss((u-6.5)/1.7);e.pi.visible=u<11.4;if(u<6.5||e.px==null){e.px=h.x;e.pz=h.z}e.pi.position.set(e.px,y0,e.pz);e.pi.rotation.set(0,(-at(W,132,0).h)+S*1.2,f*1.5);e.ar.position.set(0,0,0);if(u>8.1&&e.n!==(e.t/13|0)+1){e.n=(e.t/13|0)+1;const q=at(W,132,S*20);if(mode==='play'&&Math.hypot(P.x-q.x,P.z-q.z)<70)snd.thud(.45);boucane(e.px,y0+.6,e.pz,.3)?.m.material.color.set(W.c.snow?'#f2f5f8':'#8d7b62')}
 // le porteur : y s'en va vide dans l'bois, y revient chargé
 const L=56,k=e.t*1.7%(2*L),al=k<L,s=62+(al?k:2*L-k),w=Math.min(k%L,L-k%L);e.pose(e.po,s,S*(19.4+.9*Math.sin(s*.12)),al?0:PI);e.ch.visible=!al;e.po.rotation.z=Math.sin(e.t*2.1)*.02*Math.min(1,w);
 e.g1.rotation.z=Math.sin(e.t*1.7)*.03;
 if(mode!=='play'||W.c.film)return;if(!P.eqA&&P.vire&&P.t>14&&cbT<=0){P.eqA=1;const[q,t]=e.l;cb(t);$('cb').textContent=q+' : '+t;window.CAR&&CAR.VX.dit(t,.95)}
 if(P.ch&&!P.eqB&&P.ch.n>=1&&cbT<=0&&!P.cl){P.eqB=1;const t=hz(REP);cb(t);$('cb').textContent='Toi : '+t}}
return{tire,ote,batir,tick,la:()=>!!E}})();
