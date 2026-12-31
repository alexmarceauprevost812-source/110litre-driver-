/* ---------- Partir en back dans une côte glacée ----------
   Chargé, la côte est pas sablée pis t'arrêtes dedans : les roues barrent, le frein tient pas su'a glace, pis le truck s'en va à reculons. Ça part vite.
   P.gli : 0 rien, 1 y glisse. P.gliN : le coup est décidé pour cet arrêt-là */
window.GLISSE=(()=>{
const say2=(t,d=2.6)=>{msgT=0;say(t,d)};let bruit=0;
const glace=()=>W.c.snow&&!(window.CHEMIN&&CHEMIN.sable(P.s)),chan=()=>save.aux&&P.ax===0;
const libre=()=>!P.mort&&!P.vire&&!P.arr&&!P.ch&&!P.clos&&!P.dc&&!P.over&&!P.pou&&!P.rde&&!W.sw&&!W.mon&&!(window.CALO&&CALO.actif())&&!(P.chn&&P.chn.k<4)&&!(window.COTE&&COTE.aide());
function part(){P.gli=1;P.gbkT=0;P.gliM=0;P.pris=0;P.lib=null;P.cru=0;P.gliS=P.s;P.bump=Math.max(P.bump,.14);shake=Math.max(shake,.3);snd.grind();say2('Y part en back ! Les brakes barrent, mais ça glisse pareil',2.8);if(cbT<=1)cb(`Attention en bas, j'pars à reculons dans la côte au ${kmTxt(P.s)} !`,1)}
function fin(t){P.gli=0;P.gliN=1;P.pris=0;P.recD=1;const m=Math.round(Math.max(0,P.gliS-P.s));say2(t||`Ouf, y a r'pogné ! T'as reculé ${m} mètres. Fais sabler la côte avant d'remonter`,4);P.sabD=0;window.CHEMIN&&W.c.snow!==0&&(P.gliF=1)}
function tick(dt){if(!P||!W||mode!=='play'||V!==CAMION)return;const pe=at(W,P.s,0).p,v=P.v;
 // l'avertissement, en s'en venant
 if(!P.gliA&&!P.gli&&P.logs>LOGS*.45&&v>4&&W.sab&&libre()&&msgT<=0){const z=W.sab.find(z=>z.mo&&z.g>.058&&z.f<z.z[1]-4&&z.z[0]-P.s>25&&z.z[0]-P.s<170);if(z){P.gliA=1;say('Côte à glace vive, pas sablée. Arrête jamais là-d\'dans, tu partirais en back',3.4)}}
 if(v>3)P.gliN=0;
 if(!P.gli){if(!P.gliN&&glace()&&!chan()&&P.logs>LOGS*.45&&v<.45&&v>-1.5&&pe>.058&&P.pitch>.045&&libre()){P.gliA=1;if((P.gbkT=(P.gbkT||0)+dt)>.28){if((window.GLI!=null?GLI:Math.random())<.7)part();else P.gliN=1}}else P.gbkT=0;return}
 // y glisse
 P.gbkT+=dt;P.pris=0;P.priT=0;const fr=inp.fr||P.hold,k=Math.min(1,Math.abs(v)/5);P.vib=Math.max(P.vib,.16+.3*k);
 if((bruit-=dt)<=0){bruit=.16;for(const c of[-1,1]){const n=nuee.find(n=>n.t>=n.L);if(n&&k>.1){n.t=0;n.L=.8;n.a=.4*k;n.no=.8;n.m.material.color.set('#eef4fa');n.m.position.set(P.x+c*1.2*Math.cos(P.H)+Math.sin(P.H)*(Math.random()*3-1),P.y+.3,P.z+c*1.2*Math.sin(P.H)-Math.cos(P.H)*(Math.random()*3-1));n.v.set(Math.random()-.5,.5,Math.random()-.5);n.m.visible=true}}}
 if(P.gbkT>2.6&&!P.gliM&&msgT<=.4){P.gliM=1;say2(fr?'Lâche le frein : roues barrées, tu conduis pus rien. Garde-lé drette dans tes miroirs':'Garde-lé drette dans tes miroirs, y va r\'pogner en bas',3)}
 // roues barrées, y se met de travers tranquillement ; débarrées, le volant répond
 const q=at(W,P.s,0),e=wrap(P.H-q.h);if(fr&&!save.easy)P.H+=Math.sign(e||P.d||1)*.02*k*dt;else if(Math.abs(P.st)<.12){P.H-=clamp(e+clamp((P.d-(W.c.car?0:1.5))*.05,-.1,.1)*(v<0?-1:1),-.3,.3)*(save.easy?.9:.35)*k*dt}
 P.Ht+=wrap(P.H-P.Ht)*Math.min(1,dt*(fr&&!save.easy?.5:1.6));
 if(P.over||P.clos||!libre()&&!P.pou){P.gli=0;return}
 if(!glace())return fin('Y a r\'pogné su\'l sable ! Tu vois ben c\'que ça change, une côte sablée');
 if(v>1){P.gli=0;return}
 if(pe<.03&&P.pitch<.04)fin()}
/* Le frein pis le brake à bras : y reste presque rien */
const frein=()=>P.gli?.05:1;
const force=(a,g,gz)=>{const p=clamp(P.pitch,0,.14);if(gz&&g>0){P.vib=Math.max(P.vib,.4);return P.v<0?-9.8*p*.8+.12:Math.min(a,-.3)}return P.v>-9?-9.8*p*1.15:0};
return{tick,frein,force}})();
