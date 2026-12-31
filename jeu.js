'use strict';
const $=i=>document.getElementById(i),T=THREE,PI=Math.PI;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ss=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const rngOf=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const REDU=matchMedia('(prefers-reduced-motion:reduce)').matches;let calm=REDU;
let save={cie:'Ma compagnie',num:'566',col:'#15161a',led:'#2440ff',tr:'#5f666c',img:null,best:{},cam:0,ch:0,easy:0};
try{Object.assign(save,JSON.parse(localStorage.getItem('bois')||'{}'))}catch(e){}
if(!save.n576){for(const k in save.best)if(save.best[k].logs)save.best[k].logs*=3;save.n576=1}
const keep=()=>{try{localStorage.setItem('bois',JSON.stringify(save))}catch(e){}};

/* ---------- Véhicules : vitesse maximale de chaque rapport, en km/h ---------- */
const CAMION={nom:'camion',low:2,slots:[[-1,-1,-1],[-1,1,.5],[0,-1,1],[0,1,2],[1,-1,3],[1,1,4]],tops:[3,7,12,20,27,36,55,86],split:4,rev:5,red:2300,idle:650,k:7.2,cap:1.7,eb:.55,brake:4.6,L:6,smax:.52,aMax:4.6,cut:.38,half:1.9,assist:.5,cyl:3,
 cams:[{p:1,f:[-.5,3.02,-2.7]},{f:[-.5,3.02,-3.0]},{d:25,h:12.5,a:14},{d:17,h:17,a:16}],hit:[[-5.6,1.3],[-2.6,1.3],[0,1.3]]};
const PICKUP={nom:'pickup',slots:[[-1,-1,1],[-1,1,2],[0,-1,3],[0,1,4],[1,-1,5],[1,1,-1]],tops:[18,36,60,88,118],split:9,rev:18,red:5200,idle:750,k:34,cap:4.2,eb:.35,brake:8,L:3.6,smax:.6,aMax:7,cut:.22,half:1,assist:.4,cyl:2.2,
 cams:[{f:[-.42,1.72,-.35]},{d:9,h:3.7,a:7},{d:6,h:2.2,a:6}],hit:[[-1.9,.95],[0,.95],[1.7,.95]]};

/* ---------- Chemins ----------
 script : suite de [virage en degrés, rayon, bout droit après]. slope : pente la plus forte. */
const CH=[
 {nom:'Chemin principal',txt:'Chargé, avec des côtes et des rencontres',v:CAMION,half:5.6,step:2,L:3000,slope:.075,win:26,sky:0,main:1,birch:0,
  script:[[0,1,140],[28,190,90],[-50,150,120],[42,130,60],[-30,220,160],[55,120,80],[-62,140,140],[30,170,90],[-40,160,70],[60,130,120],[-34,200,150],[36,150,80],[-46,130,120],[20,200,400]]},
 {nom:'Trail de nuit',txt:'Trous, bosses, deux 90 : fais passer le trailer',v:CAMION,half:3.7,step:2,L:1450,slope:.1,win:13,sky:1,nuit:1,trail:1,birch:1,gates:1,
  script:[[0,1,70],[-12,80,60],[24,60,45],[-38,48,60],[30,55,130],[-55,36,35],[78,32,45],[-80,30,30],[70,34,60],[-40,44,80],[-28,50,50],[75,30,30],[-88,29,40],[90,18,65],[-35,45,60],[50,36,40],[-90,18,60],[25,60,300]]},
 {nom:'Chemin secondaire',txt:'Une seule largeur, en pickup',v:PICKUP,half:2.7,step:2,L:2200,slope:.15,win:9,sky:2,birch:1,gates:1,
  script:[[0,1,60],[35,60,70],[-60,45,50],[70,38,60],[-50,50,110],[-20,70,40],[75,34,50],[-85,32,40],[60,42,90],[-45,50,60],[55,40,40],[-75,34,70],[50,45,120],[-35,60,50],[60,36,40],[-70,34,60],[40,50,100],[-30,60,300]]},
 {nom:'Matin de brume',txt:'Chemin principal, tu vois pas loin en avant',v:CAMION,half:5.6,step:2,L:2600,slope:.08,win:24,sky:3,main:1,birch:0,
  script:[[0,1,130],[-34,160,80],[48,140,110],[-52,120,60],[30,190,150],[-26,170,60],[58,125,110],[-44,150,90],[38,140,60],[-60,130,130],[36,170,100],[28,180,80],[-40,150,120],[20,200,400]]},
 {nom:'Gros orage',txt:'De la bouette, le devant flotte. Garde ton Jacob',v:CAMION,half:5.6,step:2,L:2600,slope:.085,win:24,sky:4,main:1,wet:1,birch:0,
  script:[[0,1,150],[32,170,90],[-46,140,80],[40,135,130],[-34,180,70],[-28,160,110],[56,130,90],[-48,145,60],[38,150,140],[-36,160,80],[44,140,100],[-30,190,120],[20,200,400]]},
 {nom:'Matin frette',txt:'Hiver, ciel rose, des plaques de glace',v:CAMION,half:5.6,step:2,L:2800,slope:.075,win:26,sky:5,main:1,snow:1,suit:1,birch:1,
  script:[[0,1,150],[-30,180,100],[44,150,120],[-38,140,70],[30,190,140],[-54,130,90],[48,145,80],[-26,180,130],[40,150,90],[-44,140,110],[34,170,90],[-24,190,120],[20,200,400]]},
 {nom:'Tempête de neige',txt:'Poudrerie, lames de neige, tu vois pus rien',v:CAMION,half:5.6,step:2,L:2300,slope:.07,win:26,sky:6,main:1,snow:2,birch:0,
  script:[[0,1,140],[28,180,100],[-42,150,110],[36,160,80],[-30,170,130],[46,145,100],[-50,150,90],[32,170,120],[-28,180,100],[38,160,120],[20,200,400]]},
 {nom:'Trail de nuit, l\'hiver',txt:'Étroit, gros bancs de neige, juste tes lumières',v:CAMION,half:3.9,step:2,L:1500,slope:.085,win:15,sky:7,nuit:1,trail:1,snow:1,suit:1,birch:1,
  script:[[0,1,40],[-62,45,110],[-10,90,150],[14,110,80],[-30,55,60],[72,36,70],[8,90,150],[-58,38,50],[66,36,60],[-70,34,80],[40,45,60],[60,34,60],[-46,42,80],[25,60,300]]},
 {nom:'Heure bleue',txt:'Hiver, ligne de feu à l\'horizon, longues côtes',v:CAMION,half:5.6,step:2,L:2700,slope:.09,win:26,sky:8,main:1,snow:1,birch:1,
  script:[[0,1,110],[-24,170,70],[50,145,120],[-46,145,90],[-22,190,130],[46,145,80],[-40,150,120],[44,145,70],[-50,145,110],[34,170,130],[26,180,90],[-44,140,110],[20,200,400]]},
 {nom:'La montagne',txt:'De nuit, il neige. Longue montée, pis faut redescendre',v:CAMION,half:4.8,step:2,L:2300,slope:.092,win:28,sky:7,nuit:1,snow:1,flo:2400,mont:1,suit:1,birch:1,
  script:[[0,1,90],[-26,120,70],[44,90,60],[-58,70,50],[40,80,70],[-62,65,60],[70,60,60],[-34,90,80],[30,110,90],[-48,80,60],[56,75,70],[-40,90,80],[36,85,60],[-30,110,100],[24,120,90],[20,200,400]]},
 {nom:'Le rond de course',txt:'Une largeur, des parkings, des côtes en 3e. Tout se joue au CB',v:CAMION,half:3.9,step:2,L:3200,slope:.13,win:22,sky:0,rond:1,birch:1,
  script:[[0,1,120],[24,120,90],[-38,90,110],[30,110,80],[-26,130,140],[44,85,90],[-40,95,120],[22,140,100],[36,100,90],[-52,80,120],[28,120,110],[-30,110,90],[40,90,130],[-24,140,100],[34,100,110],[-36,95,120],[20,200,400]]},
 {nom:'La sortie à gauche',txt:'Ton chemin de nuit au complet : la pelle, les buttes, pis tu sors à gauche dans le p\'tit chemin',v:CAMION,half:3.6,large:5.2,step:2,L:2960,slope:.125,win:14,sky:1,nuit:1,trail:1,birch:1,dur:1,sortie:2498,pel:446,
  // copié à l'oeil du vidéo, à peu près 12 mètres par seconde. La sortie est à 3:22
  script:[[0,1,20],[-28,75,52],[-10,120,40],[-20,90,28],[24,75,22],[40,60,28],[-32,65,34],[-24,75,52],[-44,50,18],[38,65,48],[30,55,18],[-48,55,52],[42,60,38],[-20,75,18],[86,38,54],[-8,150,66],[-14,120,30],[-58,62,46],[30,80,44],[34,75,62],[20,110,46],[-46,65,50],[-28,75,60],[18,100,48],[14,130,52],[-56,42,26],[16,75,22],[-86,21,40],[24,45,28],[-40,32,28],[-30,40,24],[32,48,44],[-36,36,38],[28,45,34],[-22,60,400]]},
 {nom:'Les épingles',txt:'Des détours en épingle, un après l\'autre. En 5e, pas plus',v:CAMION,half:5.6,step:2,L:2500,slope:.08,win:26,sky:0,main:1,serre:1,lent:6.2,birch:1,
  script:[[0,1,150],[-35,120,90],[125,24,110],[-150,23,120],[140,24,100],[-120,25,130],[40,110,100],[95,25,90],[-145,23,120],[130,24,110],[-60,60,120],[110,26,100],[-135,24,140],[20,200,400]]},
 {nom:'Le serpent',txt:'Ça vire tout le temps, à droite, à gauche. Tu lâches pas ton volant',v:CAMION,half:5.6,step:2,L:2000,slope:.07,win:24,sky:3,main:1,serre:1,lent:6.8,birch:0,
  script:[[0,1,140],[50,42,14],[-85,34,16],[80,32,20],[-90,30,14],[75,34,60],[-60,40,14],[95,28,18],[-100,27,16],[85,30,90],[-70,32,14],[90,29,16],[-80,31,70],[65,36,14],[-95,27,20],[100,26,80],[-60,40,120],[20,200,400]]},
 {nom:'Le tour du lac',txt:'Des longues courbes, tu roules ben… pis un détour qui t\'attend au boutte',v:CAMION,half:5.6,step:2,L:3000,slope:.07,win:26,sky:2,main:1,serre:1,lent:7.6,birch:1,
  script:[[0,1,160],[80,150,60],[-140,24,150],[-60,170,90],[115,25,180],[70,140,40],[-130,24,160],[45,160,120],[-100,26,170],[-50,150,60],[135,23,190],[-35,170,100],[90,27,150],[20,200,400]]},
 {nom:'Les lacets d\'la montagne',txt:'L\'hiver, de la glace pis des épingles dans l\'à-pic. Appelle la sableuse',v:CAMION,half:5.6,step:2,L:2240,slope:.08,win:22,sky:5,main:1,snow:1,serre:1,lent:5.6,birch:1,
  script:[[0,1,130],[-30,100,70],[150,25,130],[-155,25,130],[150,26,120],[-150,25,130],[60,60,100],[-120,27,110],[145,25,130],[-140,26,140],[40,100,100],[20,200,400]]},
 {nom:'Trail du labyrinthe',txt:'De nuit, étroit, rien que des détours. Regarde ton trailer',v:CAMION,half:4.1,step:2,L:1500,slope:.09,win:14,sky:1,nuit:1,trail:1,serre:1,birch:1,
  script:[[0,1,80],[-70,28,36],[95,24,40],[-110,22,44],[80,26,30],[-60,30,50],[130,22,46],[-120,23,40],[90,24,36],[-85,24,50],[60,30,40],[-125,22,44],[115,23,50],[-70,26,60],[25,60,300]]},
 {nom:'Le croche',txt:'Une largeur, des parkings, pis des détours où tu vois pas l\'autre arriver',v:CAMION,half:3.9,step:2,L:2620,slope:.1,win:20,sky:0,rond:1,serre:1,lent:5.8,birch:1,
  script:[[0,1,150],[40,70,110],[-105,27,130],[95,28,120],[-60,45,120],[110,26,140],[-120,26,130],[50,60,120],[-95,28,130],[85,30,140],[-45,60,120],[115,27,140],[20,200,400]]},
 {nom:'Les côtes à loader',txt:'Deux côtes trop à pic pour ton camion. Le loader t\'attend en bas pour te pousser',v:CAMION,half:5.6,step:2,L:2500,slope:.07,win:26,sky:2,main:1,cal:2,lent:5,birch:1,
  script:[[0,1,150],[40,130,90],[-60,60,300],[50,110,100],[-45,120,90],[70,50,110],[-30,140,310],[45,90,110],[-60,70,120],[20,200,400]]},
 {nom:'La grosse montagne',txt:'Deux descentes de 650 mètres, pis une épingle en bas. En 3, toutes tes têtes de Jacob',v:CAMION,half:5.6,step:2,L:2700,slope:.11,win:24,sky:0,main:1,serre:1,lent:4.4,birch:0,mon:[[440,1095],[1490,2130]],poS:[1240,2420],
  al:[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-2.1,-4.2,-6.3,-8.4,-10.5,-12.6,-14.7,-16.9,-19.0,-21.1,-23.2,-25.3,-27.4,-29.5,-31.6,-33.7,-35.8,-37.9,-40.0,-42.1,-44.2,-46.4,-48.5,-50.6,-52.7,-54.8,-56.9,-59.0,-61.1,-63.2,-65.3,-67.4,-69.0,-69.0,-69.0,-69.0,-69.0,-69.0,-69.0,-68.6,-67.9,-67.1,-66.3,-65.6,-64.8,-64.0,-63.3,-62.5,-61.8,-61.0,-61.0,-61.0,-62.1,-64.3,-66.5,-68.7,-70.8,-73.0,-75.2,-77.4,-79.6,-81.8,-84.0,-86.2,-88.3,-90.5,-92.7,-94.9,-97.1,-99.3,-101.5,-103.7,-105.8,-108.0,-110.2,-112.4,-114.6,-116.8,-119.0,-121.2,-123.3,-125.5,-127.7,-129.9,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0,-131.0],
  script:[[0,1,240],[18,260,180],[-22,240,200],[16,260,70],[165,15,90],[-30,150,60],[25,200,160],[-20,240,120],[18,240,30],[-160,15,120],[30,150,140],[20,200,500]]},
 {nom:'La morène, sous la pluie',txt:'Un chemin de morène qui a pris l\'eau. Tu sors pas d\'la fauche tu-seul, pis tes pneus se remplissent de bouette',v:CAMION,half:5,step:2,L:1900,slope:.08,win:24,sky:4,main:1,wet:1,mor:1,lent:4.6,birch:1,
  script:[[0,1,360],[40,110,120],[-55,90,140],[45,100,320],[-50,85,120],[60,80,110],[-35,120,120],[20,200,400]]},
 {nom:'Le chemin neuf, vide',txt:'Y vient d\'être fait, y est pas compacté. Vide, faut swinger les côtes pis descendre tes vitesses',v:CAMION,half:5.4,step:2,L:1700,slope:.13,win:24,sky:2,main:1,film:1,bout:0,vd:1,lent:8,birch:1,sw:[[330,492],[1010,1192]],poS:[800],
  al:[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1.2,3.8,6.2,8.8,11.2,13.8,16.2,18.8,19.9,19.6,19.4,19.1,18.9,18.7,18.4,18.2,17.9,17.7,17.4,17.2,16.9,16.7,16.4,16.2,16.0,15.7,15.5,15.2,15.0,14.7,14.5,14.2,14.0,14.0,15.3,18.0,20.7,23.3,26.0,28.7,31.3,34.0,36.7,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0,38.0],
  script:[[0,1,560],[40,150,60],[-30,160,480],[35,150,200],[20,200,500]]},
 {nom:'La grande coupe',txt:'Des roules des deux bords, du bois à terre pis des souches à perte de vue',v:CAMION,half:5,step:2,L:2300,slope:.06,win:26,sky:2,main:1,rou:3,fau:1,birch:0,
  script:[[0,1,190],[-24,220,140],[38,150,120],[-46,120,160],[20,240,120],[52,130,150],[-34,170,130],[-28,200,140],[44,140,120],[20,200,500]]},
 {nom:'Le rang des roules',txt:'Une seule largeur, cordé des deux bords. Rencontre les gars dans les loupes',v:CAMION,half:3.9,step:2,L:2400,slope:.075,win:20,sky:0,rond:1,rou:3,birch:0,
  script:[[0,1,170],[32,120,130],[-44,95,120],[26,130,140],[-52,85,110],[40,100,150],[-28,130,120],[48,90,130],[-36,110,140],[30,120,130],[20,200,500]]},
 {nom:'Le bûcher d\'hiver',txt:'Vingt en bas de zéro, d\'la neige su\' les roules, le chemin est dur comme d\'la roche',v:CAMION,half:4.8,step:2,L:2200,slope:.07,win:24,sky:5,main:1,snow:1,rou:3,fau:1,birch:1,
  script:[[0,1,160],[42,130,110],[-30,180,140],[-48,110,120],[56,120,110],[-26,200,130],[36,150,120],[-58,100,130],[30,170,140],[20,200,500]]},
 {nom:'La coupe de nuit',txt:'Le porteur travaille ses lumières allumées. Regarde ben entre les roules',v:CAMION,half:5,step:2,L:1900,slope:.075,win:18,sky:1,nuit:1,main:1,rou:3,fau:1,birch:1,
  script:[[0,1,140],[-42,115,110],[38,110,120],[-30,140,100],[56,110,110],[-48,115,100],[28,150,130],[-40,110,120],[34,120,130],[20,200,500]]},
 {nom:'Le chemin du bouleau',txt:'Dans la brume, rien que du bouleau blanc, cordé pis deboutte',v:CAMION,half:5.2,step:2,L:2200,slope:.085,win:20,sky:3,main:1,rou:2.4,es:1,bou:1,birch:1,
  script:[[0,1,150],[50,110,110],[-38,130,120],[58,115,100],[-62,110,120],[30,160,130],[-44,110,110],[50,115,120],[-26,170,140],[20,200,500]]},
 {nom:'Le brûlé',txt:'Le feu a passé. Rien que des chicots noirs, pis on sort le bois avant qu\'y gâche',v:CAMION,half:5.2,step:2,L:2400,slope:.095,win:26,sky:8,main:1,bru:1,rou:2,es:2,birch:0,
  script:[[0,1,170],[-36,160,140],[58,110,110],[-28,200,160],[44,130,110],[-66,95,120],[34,160,150],[26,190,120],[-50,120,140],[20,200,500]]},
 {nom:'La plantation',txt:'Des p\'tites épinettes en rangées, plantées drette comme des soldats',v:CAMION,half:5.4,step:2,L:2300,slope:.045,win:28,sky:2,main:1,pla:1,rou:1.4,birch:0,
  script:[[0,1,260],[24,240,220],[-32,200,200],[40,150,180],[-24,260,220],[-34,170,180],[30,200,200],[20,200,500]]},
 {nom:'Le plateau',txt:'En haut d\'la montagne, y a pus un arbre deboutte. Tu vois à des milles, pis ça vente',v:CAMION,half:6,step:2,L:2700,slope:.055,win:30,sky:0,main:1,fau:2,rou:1.8,birch:0,
  script:[[0,1,300],[18,320,240],[-26,260,260],[34,190,200],[-20,300,280],[28,230,220],[-36,170,240],[20,200,500]]},
 {nom:'Le temps d\'la chasse',txt:'C\'est l\'automne, des pickups de chasseurs dans chaque détour, pis y ont pas d\'CB',v:CAMION,half:4.9,step:2,L:2500,slope:.07,win:22,sky:0,main:1,chas:1,tmp:6,rou:1,birch:1,
  script:[[0,1,190],[46,110,100],[-52,100,110],[34,140,120],[-60,90,110],[55,105,100],[-30,150,120],[48,100,120],[-56,95,110],[36,130,130],[20,200,500]]},
 {nom:'Le voyage du Nord',txt:'420 km de montagnes, pas d\'réseau, une grosse journée. Fais l\'plein, pis dors quand tes yeux ferment',v:CAMION,half:5.4,step:2,L:4000,slope:.07,win:26,sky:5,main:1,snow:1,suit:0,nord:1,rel:2020,poS:[1010,2490],ech:105,tmp:-21,birch:0,al:((l,h=0,o=[0])=>{for(const[n,g]of l)for(let i=0;i<n;i++)o.push(+(h+=g*20).toFixed(2));return o})([[8,0],[16,.055],[6,0],[18,-.07],[5,0],[14,.075],[4,0],[20,-.055],[5,0],[10,0],[16,.07],[5,0],[14,-.08],[5,.02],[12,.06],[4,0],[18,-.065],[6,0],[14,0]]),
  script:[[0,1,190],[-34,200,170],[52,150,130],[-46,170,190],[38,190,140],[-60,130,120],[44,170,180],[-28,240,200],[20,260,320],[-36,180,150],[58,130,130],[-52,150,170],[34,200,190],[-44,160,140],[62,130,120],[-30,220,200],[40,170,160],[20,200,500]]},
 {nom:'Le feu d\'forêt',txt:'Le feu est rendu au bord du chemin. Le garde-feu t\'arrête, l\'avion largue, pis tu passes vite',v:CAMION,half:5.2,step:2,L:2300,slope:.06,win:24,sky:0,main:1,tf:0,feu:[1130,1420],tmp:29,birch:1,
  script:[[0,1,200],[-32,180,150],[44,140,130],[-26,200,160],[30,180,320],[-24,240,160],[40,150,130],[-36,160,150],[20,200,500]]}];
const noise=(x,z)=>Math.sin(x*.131+z*.071)*.5+Math.sin(x*.053-z*.117+1.3)*.3+Math.sin(x*.29+z*.23+4)*.2;
/* Le terrain du studio suit les montagnes que t'as dessinées */
const hStu=(c,s)=>{const a=c.al,f=clamp(s/20,0,a.length-1.001),i=f|0,t=f-i,p=a[Math.max(0,i-1)],b=a[i],q=a[i+1],d=a[Math.min(a.length-1,i+2)];return b+.5*t*(q-p+t*(2*p-5*b+4*q-d+t*(3*(b-q)+d-p)))};
const natRaw=(x,z,c)=>{const p=-z;if(c.al&&c.ech3){let n=0,m=0;for(const[a,b,y]of c.ech3){const d=(a-x)**2+(b-z)**2+500,k=1/(d*d);n+=k*y;m+=k}return n/m+2.6*Math.sin(p/57+x/80)+1.8*Math.sin(x/52+1)}if(c.mont)return 14-Math.sqrt((p-1080)**2+7000)+7*Math.sin(p/70+x/60)+5*Math.sin(x/38);return 15*Math.sin(p/125+.4)+7*Math.sin(p/57+x/80)+5*Math.sin(x/52+1)+(c.sky===1||c.sky===2?p*.03+6*Math.sin(p/38+x/44):4*Math.sin(p/310))};

/* ---------- Copier un vrai trajet (GPX, KML ou GeoJSON) ---------- */
function lireTrajet(txt){
 let L=[];const push=a=>{if(a.length>1)L.push(a)};
 if(/^\s*[{[]/.test(txt)){const w=o=>{if(!o||typeof o!=='object')return;if(o.type==='LineString')push(o.coordinates.map(p=>[+p[0],+p[1]]));else if(o.type==='MultiLineString')o.coordinates.forEach(l=>push(l.map(p=>[+p[0],+p[1]])));else(o.features||o.geometries||[o.geometry]).forEach(w)};w(JSON.parse(txt))}
 else{const d=new DOMParser().parseFromString(txt,'application/xml'),T1=(n,e=d)=>[...e.getElementsByTagNameNS('*',n)],ll=p=>[+p.getAttribute('lon'),+p.getAttribute('lat')];
  T1('trk').forEach(t=>push(T1('trkpt',t).map(ll)));T1('rte').forEach(t=>push(T1('rtept',t).map(ll)));
  T1('LineString').forEach(l=>T1('coordinates',l).forEach(c=>push(c.textContent.trim().split(/\s+/).map(s=>s.split(',').map(Number).slice(0,2)))));
  T1('Track').forEach(t=>push(T1('coord',t).map(c=>c.textContent.trim().split(/\s+/).map(Number).slice(0,2))))}
 L=L.map(a=>a.filter(p=>isFinite(p[0])&&isFinite(p[1])&&Math.abs(p[1])<=85&&Math.abs(p[0])<=180));L.sort((a,b)=>b.length-a.length);const a=L[0];if(!a||a.length<2)throw Error('vide');
 const la=a[0][1]*PI/180,mx=111320*Math.cos(la),o=[];let d=0;
 for(const p of a){const x=(p[0]-a[0][0])*mx,z=-(p[1]-a[0][1])*110574,l=o[o.length-1];if(l){const s=Math.hypot(x-l[0],z-l[1]);if(s<9)continue;if(s>1500)break;d+=s}o.push([Math.round(x*10)/10,Math.round(z*10)/10]);if(d>6000)break}
 if(d<500)throw Error('court');return{pts:o,km:d/1000}}
function trace(c){
 const st=c.step;let a=c.pts.map(p=>p.slice());const res=[];let rest=0;
 for(let i=1;i<a.length;i++){const[x0,z0]=a[i-1],[x1,z1]=a[i],l=Math.hypot(x1-x0,z1-z0);let t=rest;while(t<l){res.push([mix(x0,x1,t/l),mix(z0,z1,t/l)]);t+=st}rest=t-l}
 for(let k=0;k<4;k++){const o=res.map(p=>p.slice()),w=c.main?9:6;for(let i=0;i<o.length;i++){let x=0,z=0,n=0;const m=Math.min(w,i,o.length-1-i);for(let q=-m;q<=m;q++){x+=o[i+q][0];z+=o[i+q][1];n++}res[i]=[x/n,z/n]}}
 const n=res.length,p=[];let h=0;for(let i=0;i<n;i++){const u=res[Math.max(0,i-1)],v=res[Math.min(n-1,i+1)];let hh=Math.atan2(v[0]-u[0],-(v[1]-u[1]));if(i)hh=h+wrap(hh-h);h=hh;p.push({x:res[i][0],z:res[i][1],h,k:0})}
 const e=p[n-1];for(let i=1;i<=60;i++)p.push({x:e.x+Math.sin(e.h)*st*i,z:e.z-Math.cos(e.h)*st*i,h:e.h,k:0});
 for(let i=1;i<p.length-1;i++)p[i].k=clamp((p[i+1].h-p[i-1].h)/(2*st),-.07,.07);c.L=Math.max(300,(n-8)*st);return p}
const AMBI=[['Automne au coucher du soleil',{sky:0}],['Nuit d\'automne',{sky:1,nuit:1}],['Matin de brume',{sky:3}],['Gros orage',{sky:4,wet:1}],['Matin frette d\'hiver',{sky:5,snow:1}],['Tempête de neige',{sky:6,snow:2}],['Nuit d\'hiver',{sky:7,nuit:1,snow:1}],['Heure bleue d\'hiver',{sky:8,snow:1}]];
const perso=o=>o.stu?Object.assign({nom:o.nom,txt:`Fait dans ton studio, ${o.km.toFixed(1).replace('.',',')} km`,v:CAMION,step:2,L:1000,slope:.075,win:14,birch:1,pts:o.pts,perso:1,al:o.al,poS:o.po||[],paS:o.pa||[],pel:o.pe||0,tf:o.tf},[{half:5.6,main:1},{half:3.9,rond:1},{half:3.8,trail:1}][o.ty||0],AMBI[o.amb||0][1]):Object.assign({nom:o.nom||'Mon chemin',txt:`Ton vrai trajet, ${o.km.toFixed(1).replace('.',',')} km`,v:CAMION,half:o.trail?3.9:5.6,step:2,L:1000,slope:.075,win:o.trail?14:26,birch:1,pts:o.pts,perso:1},o.trail?{trail:1}:{main:1},AMBI[o.amb||0][1]);
const NB=CH.length;{const o=save.nb||(save.v9?9:8),d=NB-o;if(d>0){for(let k=o+12;k>=o;k--)if(save.best[k]){save.best[k+d]=save.best[k];delete save.best[k]}if(save.ch>=o)save.ch+=d}save.nb=NB;save.v9=1}if(save.trajets)save.trajets.forEach(o=>CH.push(perso(o)));

let W=null; // monde courant
function genPath(c){
 if(c.pts)return trace(c);
 const pts=[];let x=0,z=0,h=0,k=0;const st=c.step;
 const put=()=>{pts.push({x,z,h,k});h+=k*st;x+=Math.sin(h)*st;z-=Math.cos(h)*st};
 for(const[deg,R,str]of c.script){
  const a=Math.abs(deg)*PI/180,sg=Math.sign(deg),km=1/R,rate=km/Math.max(8,R*.3);
  if(a>0){let left=a;while(left>.004){const lim=Math.sqrt(2*rate*left);const kt=Math.min(km,lim);const cur=Math.abs(k);const n=cur<kt?Math.min(kt,cur+rate*st):Math.max(kt,.001);k=sg*n;left-=n*st;put()}k=0}
  for(let i=0;i<str/st;i++)put();
 }
 return pts;
}
/* La sortie à gauche : le gros chemin continue tout droit, toi tu tombes dans le chemin secondaire */
function sortie(c,p){const st=c.step;let i0=Math.round(c.sortie/st);
 if(c.bout){const e=p[i0],R=24;let{x,z,h}=e;p.length=i0;let a=0;const n=c.L+240;for(let s=i0*st;s<n;s+=st){const k=a<1.5?-1/R*Math.min(1,(a+.12)/.4,(1.5-a+.1)/.3):0;p.push({x,z,h,k});h+=k*st;a-=k*st;x+=Math.sin(h)*st;z-=Math.cos(h)*st}}
 else{let b=0;p.forEach((q,i)=>{if(q.k<p[b].k-1e-6)b=i});while(b>1&&p[b-1].k<-.004)b--;i0=b}
 // où l'arc a viré d'à peu près 66 degrés : tout droit en avant, c'est le gros chemin
 let j=i0;while(j<p.length-1&&wrap(p[j].h-p[i0].h)>-1.12)j++;c.te={s:j*st,sd:1,w:c.large||c.half,len:62,fl:15,room:0,so:i0*st}}
/* La place où tu charges : des fois plate, des fois dans une côte, des fois dans une descente. c.pch : la pente, 0 = comme le terrain.
   Le terrain autour suit pareil : off(x,z) dit de combien */
function pente(c,p){const d=c.pch;if(!d)return null;const st=c.step,A=(c.car?128:d>0?46:78)/st|0,F=(d>0?60:95)/st|0,N=Math.min(A+F,p.length-2),y=p.map(q=>q.y),tab=[];tab[N]=0;for(let i=N-1;i>=0;i--){const ns=(y[i+1]-y[i])/st;p[i].y=p[i+1].y-st*mix(d,ns,ss((i-A)/F));tab[i]=p[i].y-y[i]}
 const o=p[0],sn=Math.sin(o.h),cs=Math.cos(o.h);return(x,z)=>{const u=((x-o.x)*sn-(z-o.z)*cs)/st;if(u>=N)return 0;if(u<=0)return tab[0];const i=u|0;return mix(tab[i],tab[i+1],u-i)}}
function makeWorldPath(c){
 const p=genPath(c),mo=MOUL.oui(c);if(mo)MOUL.rallonge(c,p);if(c.sortie)sortie(c,p);const n=p.length;if(c.al){c.ech3=[];const sg=c.L+8*c.step;for(let i=0;i<n;i+=22)c.ech3.push([p[i].x,p[i].z,hStu(c,Math.min(i*c.step,sg)*(c.al.length-1)*20/sg)])}let ys=p.map(q=>natRaw(q.x,q.z,c));
 for(let r=0;r<3;r++){const w=c.win,o=ys.slice(),pre=[0];for(const y of o)pre.push(pre[pre.length-1]+y);for(let i=0;i<n;i++){const a=Math.max(0,i-w),b=Math.min(n-1,i+w);ys[i]=(pre[b+1]-pre[a])/(b-a+1)}}
 let ms=0;for(let i=1;i<n;i++)ms=Math.max(ms,Math.abs(ys[i]-ys[i-1])/c.step);
 const amp=c.al?1:c.slope/ms;p.forEach((q,i)=>{q.y=ys[i]*amp;q.s=i*c.step});if(c.al){const sg=c.L+8*c.step,g=(c.al.length-1)*20/sg,o=p.map(q=>hStu(c,Math.min(q.s,sg)*g));for(let i=0;i<n;i++){let y=0,m=0;for(let u=-8;u<=8;u+=2){y+=o[clamp(i+u,0,n-1)];m++}p[i].y=y/m}}
 const hash=new Map();p.forEach((q,i)=>{const key=Math.floor(q.x/12)*4096+Math.floor(q.z/12);let a=hash.get(key);a?a.push(i):hash.set(key,[i])});
 const hv=p.map(q=>c.trail?c.half*(1+.1*Math.sin(q.s/31)+.07*Math.sin(q.s/13+2))+Math.min(.9,Math.abs(q.k)*16):c.main?c.half:c.half*(1+.08*Math.sin(q.s/40)));if(c.serre)p.forEach((q,i)=>{hv[i]+=Math.min(c.mon?4.6:3.4,Math.max(0,Math.abs(q.k)-.012)*(c.mon?95:c.main?112:78))});const ponts=[];if(c.poS)for(const s of c.poS){if(s>60&&s<c.L-60)ponts.push([s-15,s+15])}else if(c.main)for(const f of[.3,.68]){let i=Math.round(c.L*f/c.step);const tol=c.pts?.0035:.0004;while(i<p.length-60&&[-9,-5,0,5,9].some(o=>Math.abs(p[i+o].k)>tol))i++;if(i<p.length-90&&i*c.step<c.L-60&&!ponts.some(z=>Math.abs(z[0]-i*c.step)<200))ponts.push([i*c.step-15,i*c.step+15])}
 const parcs=[];if(c.rond&&c.paS&&c.paS.length)parcs.push(...c.paS.filter(s=>s<c.L-110));if(c.rond){const r=rngOf(91);if(!parcs.length)for(let s=c.car?350:210;s<c.L-150;s+=250+r()*110)parcs.push(Math.round(s));
  // les loupes se font sur le plat, pas dans la côte
  if(c.car){const Y=s=>p[clamp(Math.round(s/c.step),0,n-1)].y,pen=s=>Math.max(...[-30,-10,10,30].map(k=>Math.abs(Y(s+k+8)-Y(s+k-8))));parcs.forEach((a,i)=>{let b=a,m=1e9;for(let k=-70;k<=70;k+=10){const z=pen(a+k)+Math.abs(k)*.004+(c.serre?[-40,-20,0,20,40].reduce((m,u)=>Math.max(m,Math.abs(p[clamp(Math.round((a+k+u)/c.step),0,n-1)].k)),0)*160:0);if(a+k>335&&a+k<c.L-130&&(!i||a+k-parcs[i-1]>150)&&!ponts.some(([x,y])=>a+k>x-50&&a+k<y+50)&&z<m){m=z;b=a+k}}parcs[i]=b})}
  for(const a of parcs)for(let i=0;i<n;i++){const u=Math.abs(p[i].s-a);if(u<48&&!c.car)hv[i]+=3.9*ss((48-u)/13)}if(c.car){const y0=p[Math.round(TS0/c.step)].y;for(let i=0;i<n;i++)p[i].y=mix(y0,p[i].y,ss((Math.abs(p[i].s-TS0)-52)/95))}}if(c.rel)for(let i=0;i<n;i++){const u=Math.abs(p[i].s-c.rel);if(u<48)hv[i]+=4.6*ss((48-u)/14)}const a50=window.ARRET50?ARRET50.place(c,p,hv,ponts):null;if(mo)MOUL.aplat(c,p,hv);if(c.sortie){const t=c.te.s,y0=p[Math.round(t/c.step)].y;for(let i=0;i<n;i++){p[i].y=mix(y0,p[i].y,ss((Math.abs(p[i].s-t)-26)/85));if(c.large)hv[i]+=(c.large-c.half)*ss((t+6-p[i].s)/16)}}if(c.al){const m=.15*c.step,e=clamp(Math.round(c.L/c.step),0,n-1);for(let i=e-1;i>=0;i--)p[i].y=clamp(p[i].y,p[i+1].y-m,p[i+1].y+m);for(let i=e+1;i<n;i++)p[i].y=clamp(p[i].y,p[i-1].y-m,p[i-1].y+m)}const of1=pente(c,p),cal=window.CALO?CALO.monte(c,p,ponts,parcs):null,off=of1||cal?(x,z)=>(of1?of1(x,z):0)+(cal?cal.off(x,z):0):null;return{off,a50,cal:cal?cal.Z:null,p,amp,hash,c,hv,ponts,parcs,moul:mo?1:0,te:c.te&&Object.assign({s:TS0},c.te)};
}
/* La virée : un petit T au bout du chemin. te : sd côté, w demi-largeur, len longueur, fl gueule, room place en avant. Négatif : dedans */
const TS0=62,distT=(w,s,d)=>{const t=w.te;if(!t)return 99;const a=t.sd*d-w.c.half;if(a<-.05)return 99;const f=Math.max(0,1-a/t.fl);return Math.max(Math.abs(s-t.s)-t.w-t.fl*.8*f*f,a-t.len)};
/* Parkings en loupe, en forme de crevette : tu rentres de face, tu ressors par l'autre bout. lc : le milieu de la voie, distL : négatif dedans */
const LL=39,LD=10.6,LW=2.75,lc=u=>Math.abs(u)<LL?LD*Math.cos(u/LL*PI/2)**2:0,loupe=(w,s,m=0)=>w.c.car?w.parcs.find(a=>Math.abs(a-s)<LL+m):0,distL=(w,s,d)=>{const a=loupe(w,s);return a?Math.max(Math.abs(Math.abs(d)-lc(s-a))-LW,Math.abs(s-a)-LL+4):99};
function near(w,x,z,rad){
 const r=Math.ceil(rad/12),cx=Math.floor(x/12),cz=Math.floor(z/12);let bi=-1,bd=1e9;
 for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const a=w.hash.get((cx+i)*4096+cz+j);if(a)for(const n of a){const q=w.p[n],d=(q.x-x)**2+(q.z-z)**2;if(d<bd){bd=d;bi=n}}}
 if(bi<0)return null;
 const q=w.p[bi],sn=Math.sin(q.h),cs=Math.cos(q.h),dx=x-q.x,dz=z-q.z,f=clamp(dx*sn-dz*cs,-w.c.step,w.c.step),d=dx*cs+dz*sn;
 const o=w.p[clamp(bi+(f>0?1:-1),0,w.p.length-1)],t=Math.abs(f)/w.c.step;
 return{i:bi,s:q.s+f,d:Math.abs(d)>Math.sqrt(bd)-.01||bd<900?d:Math.sign(d||1)*Math.sqrt(bd),y:mix(q.y,o.y,t),h:q.h+q.k*f,k:q.k};
}
const hAt=(w,s)=>w.hv[clamp(Math.round(s/w.c.step),0,w.hv.length-1)];
const crown=(H,d)=>.02+Math.max(0,H-Math.abs(d))*.0205; // le 2 % de la niveleuse
function groundH(w,x,z,mesh){
 if(w.te){const m=w.te.m||(w.te.m=at(w,w.te.s,0));if(Math.abs(x-m.x)<75&&Math.abs(z-m.z)<75){const q=near(w,x,z,46),t=q?distT(w,q.s,q.d):99;if(t<0)return mesh?q.y-.7:q.y+.02;if(t<9)return mix(q.y-(mesh?.45:.3),groundB(w,x,z,mesh),ss(t/9))}}
 if(w.c.car){const q=near(w,x,z,24);if(q&&loupe(w,q.s)){const t=distL(w,q.s,q.d);if(Math.abs(q.d)>w.c.half&&t<0)return mesh?q.y-.7:q.y+.02;if(t>0&&t<6&&Math.abs(q.d)>w.c.half)return mix(q.y-(mesh?.45:.25),groundB(w,x,z,mesh),ss(t/6))}}
 return groundB(w,x,z,mesh)}
function groundB(w,x,z,mesh){
 const c=w.c,mo=w.moul&&(w.mc||(w.mc=at(w,c.L+120,0))),gr=mo&&Math.abs(x-mo.x)<190&&Math.abs(z-mo.z)<190,q=near(w,x,z,gr?56:24),n=natRaw(x,z,c)*w.amp+noise(x,z)*1.2+(w.off?w.off(x,z):0);
 if(!q)return n;const H=w.hv[q.i],a=Math.abs(q.d);if(a>H+22)return n;
 if(a<H){if(mesh)return q.y-.7;if(H>c.half+1&&(w.moul||c.large)){const v=a/H,h=c.half;return q.y+(v<.5?mix(crown(h,0),crown(h,h*.5),v*2):mix(crown(h,h*.5),.02,v*2-1))}return q.y+crown(H,a)}let dip=0;for(const[b0,b1]of w.ponts){const m=(b0+b1)/2,f=1-ss((Math.abs(q.s-m)-8)/9);if(f>0)dip=5*f*ss((a-H)/2.5)*(1-ss((a-H-15)/7))}
 const e=H+4.6;if(a<e){const g=q.y-.4*Math.min(1,(a-H)/1.5)-(mesh&&a<H+1.6?.3:0)-dip;return w.rel?NORD.sol(w,q,a,H,g):w.pit&&!mesh?PIT.sol(w,q,a,H,g):g}
 {const g=mix(q.y-.4,n,ss((a-e)/17))-dip;return w.rel?NORD.sol(w,q,a,H,g):w.pit?PIT.sol(w,q,a,H,g):g}
}
const at=(w,s,d)=>{const f=clamp(s/w.c.step,0,w.p.length-1.001),i=f|0,t=f-i,a=w.p[i],b=w.p[i+1],h=mix(a.h,b.h,t);return{x:mix(a.x,b.x,t)+Math.cos(h)*d,z:mix(a.z,b.z,t)+Math.sin(h)*d,y:mix(a.y,b.y,t),h,p:Math.atan((b.y-a.y)/w.c.step)}};

/* ---------- Outils 3D ---------- */
const col=new T.Color();
function merge(parts){
 const P=[],N=[],C=[];const m=new T.Matrix4(),e=new T.Euler(),q=new T.Quaternion();
 for(const[g0,c,x,y,z,rx=0,ry=0,rz=0]of parts){const g=(g0.index?g0.toNonIndexed():g0.clone());m.compose(new T.Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),new T.Vector3(1,1,1));g.applyMatrix4(m);
  const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}col.set(c);for(let i=0;i<p.length/3;i++)C.push(col.r,col.g,col.b)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g}
const bx=(w,h,d,c,x,y,z,a,b,g)=>[new T.BoxGeometry(w,h,d),c,x,y,z,a,b,g];
const cy=(r1,r2,h,n,c,x,y,z,a,b,g)=>[new T.CylinderGeometry(r1,r2,h,n),c,x,y,z,a,b,g];
const ph=(o={})=>new T.MeshPhongMaterial(Object.assign({vertexColors:true,shininess:45,specular:0x55433c},o));
const lam=(o={})=>new T.MeshLambertMaterial(Object.assign({vertexColors:true},o));
const glow=c=>new T.MeshBasicMaterial({color:c,fog:false});
const wheelG=(()=>{const a=[cy(.56,.56,.36,18,'#1b1a1a',0,0,0,0,0,PI/2),cy(.3,.3,.38,10,'#8d8a88',0,0,0,0,0,PI/2),cy(.12,.12,.44,8,'#3a3736',0,0,0,0,0,PI/2)];for(let i=0;i<14;i++){const t=i/14*2*PI;a.push(bx(.34,.07,.12,'#121111',0,Math.cos(t)*.56,Math.sin(t)*.56,t))}return merge(a)})();
const smoothTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();

/* ---------- Le camion ---------- */
const doorC=document.createElement('canvas');doorC.width=256;doorC.height=160;const doorT=new T.CanvasTexture(doorC);
const numC=document.createElement('canvas');numC.width=128;numC.height=64;const numT=new T.CanvasTexture(numC);
const paintM=new T.MeshPhongMaterial({color:0x15161a,emissive:0x141012,shininess:70,specular:0xb08a7a});
let doorImg=null,truckReady;
function drawDoor(){
 const g=doorC.getContext('2d');g.fillStyle=save.col;g.fillRect(0,0,256,160);
 if(doorImg){const r=Math.min(240/doorImg.width,146/doorImg.height),w=doorImg.width*r,h=doorImg.height*r;g.drawImage(doorImg,128-w/2,80-h/2,w,h)}
 else{const k=new T.Color(save.col),pale=k.r*.3+k.g*.6+k.b*.1>.5;g.strokeStyle=pale?'#2a2623':'#d9d4ce';g.lineWidth=4;g.beginPath();g.ellipse(128,80,120,62,0,0,7);g.stroke();g.fillStyle=pale?'#17181b':'#f3eee8';g.textAlign='center';g.textBaseline='middle';
  const w=(save.cie||'').trim().split(/\s+/),l=w.length>1?[w.slice(0,Math.ceil(w.length/2)).join(' '),w.slice(Math.ceil(w.length/2)).join(' ')]:w;let f=50;do{g.font=`700 ${f}px "Barlow Condensed",sans-serif`;f-=2}while(f>14&&Math.max(...l.map(t=>g.measureText(t).width))>196);
  l.forEach((t,i)=>g.fillText(t,128,82+(i-(l.length-1)/2)*(f+4)))}
 doorT.needsUpdate=true;
 const p=plC.getContext('2d');p.fillStyle='#29272a';p.fillRect(0,0,256,48);p.strokeStyle='#565257';p.strokeRect(1.5,1.5,253,45);p.fillStyle='#ece7e0';p.font='700 34px "Barlow Condensed",sans-serif';p.textAlign='center';p.textBaseline='middle';p.fillText(save.cie||'',128,26,240);plT.needsUpdate=true;
 const n=numC.getContext('2d');n.fillStyle='#17181b';n.fillRect(0,0,128,64);n.fillStyle='#e9e4dd';n.font='700 54px "Barlow Condensed",sans-serif';n.textAlign='center';n.textBaseline='middle';n.fillText(save.num,64,35,116);numT.needsUpdate=true;
 paintM.color.set(save.col);ledM.color.set(save.led);trM.color.set(save.tr);haloM.color.set(save.led)}
const TOPS=CAMION.tops.slice(),gears=()=>{CAMION.tops=save.vit?TOPS.map(t=>t*98/86):TOPS};gears();
function setImg(url){if(!url){doorImg=null;drawDoor();return}const i=new Image();i.onload=()=>{doorImg=i;drawDoor()};i.onerror=()=>{doorImg=null;drawDoor()};i.src=url}
const ledM=glow(0x2440ff),haloM=new T.PointsMaterial({map:smoothTex,color:0x2440ff,size:.42,transparent:true,opacity:.75,depthWrite:false,blending:T.AdditiveBlending,fog:false});
const amberM=glow(0xffa42e),whiteM=glow(0xf6faff),redM=glow(0xff2a18);
function dots(list,mat,s=.07){const g=merge(list.map(p=>bx(s,s,s,'#fff',p[0],p[1],p[2])));return new T.Mesh(g,mat)}
const defM=new T.MeshPhongMaterial({color:0x191514,shininess:60,specular:0x6a4a3a});
function makeTruck(own){
 const g=new T.Group(),cab=new T.Group(),out=new T.Group(),black='#1b1b1e',al='#a9a7a6',alD='#7c7a7a';
 // capot, toujours visible
 const pm=own?paintM:new T.MeshPhongMaterial({color:0x7d1f1a,shininess:80});
 const box=(w,h,d,x,y,z,to=g,m=pm,rx=0)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.rotation.x=rx;to.add(q);return q};
 box(1.5,.95,2.35,0,1.62,-5.3,g,pm,-.05);box(.5,.12,2.2,0,2.12,-5.25,g,pm,-.05);
 for(const s of[-1,1]){box(.52,.42,1.5,s*1,1.32,-5.2);box(.5,.12,.9,s*1.02,1.0,-4.4,g,pm,.6)}
 if(own){const mm=new T.MeshBasicMaterial({transparent:true,opacity:.5,fog:false,depthWrite:false});g.refl=mm;for(const[w,y,u]of[[1.47,2.101,.1],[.49,2.186,.034]]){const q=new T.PlaneGeometry(w,2.28);q.rotateX(-PI/2);const uv=q.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.75+(uv.getX(i)-.5)*u*2,.515+(1-uv.getY(i))*.27);const p=new T.Mesh(q,mm);p.position.set(0,y,-5.28);p.rotation.x=-.05;g.add(p)}}
 // déflecteur devant le capot
 const df=box(1.75,.2,.05,0,2.42,-6.25,g,defM,-.35);for(const s of[-1,1])box(.05,.24,.05,s*.55,2.25,-6.2,g,defM);
 g.add(new T.Mesh(merge([
  bx(2.6,.5,.5,black,0,.82,-6.72),bx(2.2,.18,.42,'#26262a',0,1.12,-6.7),bx(1.36,1,.1,'#37373b',0,1.62,-6.52),
  ...[...Array(11)].map((_,i)=>bx(.035,.94,.06,'#8b8988',-.6+i*.12,1.62,-6.58)),bx(1.5,.06,.1,black,0,1.4,-6.66),bx(1.5,.06,.1,black,0,1.85,-6.66),bx(.07,1.1,.1,black,-.72,1.6,-6.66),bx(.07,1.1,.1,black,.72,1.6,-6.66),
  bx(.6,.42,.04,'#222',-1,.45,-6.6),bx(.6,.42,.04,'#222',1,.45,-6.6),
  bx(.9,.3,7.2,'#232226',0,.95,-2.2),
  cy(.38,.38,1.5,16,al,-1.12,.88,-2.0,PI/2),cy(.38,.38,1.5,16,al,1.12,.88,-2.0,PI/2),
  ...[-1,1].flatMap(s=>[bx(.4,.06,.7,al,s*1.2,.55,-3.35),bx(.4,.06,.7,al,s*1.2,.95,-3.35)]),
  bx(2.3,.1,1.9,alD,0,1.22,-.1),bx(1.1,.16,1.1,'#111',0,1.34,0),
  bx(.5,.6,.04,'#161616',-1.05,.6,1.35),bx(.5,.6,.04,'#161616',1.05,.6,1.35)]),ph()));
 // cabine et rack
 const c2=[bx(.1,.95,.1,black,-.98,2.45,-4.05,-.15),bx(.1,.95,.1,black,.98,2.45,-4.05,-.15),bx(2.05,.1,.12,black,0,2.05,-4.12),
  bx(.08,.95,1.0,'#20262c',-1.0,2.42,-3.2),bx(.08,.95,1.0,'#20262c',1.0,2.42,-3.2),bx(2,1.9,.08,black,0,2,-2.45),
  // visière d'aluminium
  bx(2.95,.38,.09,al,0,3.42,-4.95,.2),bx(2.95,.06,2.6,alD,0,3.5,-3.6),bx(.09,.36,2.6,al,-1.46,3.38,-3.6),bx(.09,.36,2.6,al,1.46,3.38,-3.6),
  bx(.1,2.2,.1,black,-1.42,2.4,-4.85),bx(.1,2.2,.1,black,1.42,2.4,-4.85),
  // grillage
  ...[...Array(8)].map((_,i)=>bx(2.8,.08,.08,black,0,1.6+i*.27,-1.95)),bx(.13,2.8,.13,black,-1.4,2.35,-1.95),bx(.13,2.8,.13,black,1.4,2.35,-1.95),
  bx(.1,1.4,.1,black,-1.1,3,-1.9,0,0,-.2),
  // filtres et échappements
  cy(.19,.19,.85,12,al,-1.2,2.0,-4.35),cy(.19,.19,.85,12,al,1.2,2.0,-4.35),cy(.1,.1,1.8,10,al,-1.18,3.0,-2.3),cy(.1,.1,1.8,10,al,1.18,3.0,-2.3),
  bx(.1,.6,.3,al,-1.55,2.35,-4.05),bx(.1,.6,.3,al,1.55,2.35,-4.05),
  cy(.13,.13,.14,10,'#111',-.62,3.72,-4.95,PI/2),cy(.13,.13,.14,10,'#111',.62,3.72,-4.95,PI/2)];
 cab.add(new T.Mesh(merge(c2),ph()));
 box(2.02,.85,1.6,0,1.62,-3.25,cab);box(2.05,.1,1.7,0,2.95,-3.25,cab);
 const gl=new T.Mesh(new T.PlaneGeometry(1.85,.8),new T.MeshPhongMaterial({color:0x2b3a42,shininess:120,specular:0xffc9a0}));gl.position.set(0,2.48,-4.14);gl.rotation.set(0,PI,0);gl.rotation.x=.12;cab.add(gl);
 if(own){const dm=new T.MeshPhongMaterial({map:doorT,shininess:40});for(const s of[-1,1]){const d=new T.Mesh(new T.PlaneGeometry(1.32,.82),dm);d.position.set(s*1.03,1.63,-3.25);d.rotation.y=s*PI/2;cab.add(d)}
  const nb=new T.Mesh(new T.PlaneGeometry(.62,.3),new T.MeshBasicMaterial({map:numT}));nb.position.set(0,3.76,-4.98);nb.rotation.y=PI;cab.add(nb)}
 const am=[];for(let i=0;i<13;i++)am.push([-1.32+i*.22,3.3,-5.02]);for(const s of[-1,1]){for(let i=0;i<5;i++)am.push([s*1.42,1.75+i*.17,-4.48]);}
 cab.add(dots([[-1.24,1.4,-5.97],[1.24,1.4,-5.97],[-.3,3.14,-4.3],[0,3.14,-4.3],[.3,3.14,-4.3]],amberM));if(own){for(const s of[-1,1]){for(let i=0;i<4;i++)am.push([s*1.34,1.66+i*.17,-4.5]);for(let i=0;i<7;i++)am.push([s*1.08,1.13,-3.95+i*.23])}const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(am.flat(),3));const ha=new T.Points(hg,haloM);ha.visible=false;cab.add(ha);g.halo=ha}
 cab.add(dots(am,own?ledM:amberM));g.add(dots([[-1.02,1.42,-5.98],[1.02,1.42,-5.98],[-.92,1.42,-5.98],[.92,1.42,-5.98]],whiteM,.17));g.add(dots([[-.4,.82,-6.98],[.4,.82,-6.98]],whiteM,.1));
 g.add(cab);
 const wh=[];const wm=lam();const add=(x,z,fr)=>{const p=new T.Group(),w=new T.Mesh(wheelG,wm);p.position.set(x,.56,z);p.add(w);g.add(p);wh.push({w,p,fr,r:.56})};
 for(const s of[-1,1]){add(s*1.08,-5.2,1);add(s*1.05,-.68);add(s*1.05,.68)}
 return{g,cab,wh}}
/* ---------- Le gros hors-route : toit d'acier, louvres, gros bumper, gros pneus. Dessin à nous, sans marque ---------- */
function makeGros(own){
 const g=new T.Group(),cab=new T.Group(),black='#1b1b1e',al='#a9a7a6',alD='#7c7a7a',st='#2b2c30';
 const pm=own?paintM:new T.MeshPhongMaterial({color:0x2c4560,shininess:80});
 const box=(w,h,d,x,y,z,to=g,m=pm,rx=0)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.rotation.x=rx;to.add(q);return q};
 // capot carré, ailes plates par-dessus les gros pneus
 box(1.62,1.02,2.45,0,1.74,-5.3,g,pm,-.02);box(.36,.09,2.35,0,2.27,-5.3,g,pm,-.02);
 for(const s of[-1,1]){box(.62,.1,1.35,s*1.12,1.62,-5.3);box(.62,.1,.62,s*1.12,1.42,-4.4,g,pm,.72);box(.62,.1,.5,s*1.12,1.46,-6.13,g,pm,-.72)}
 if(own){const mm=new T.MeshBasicMaterial({transparent:true,opacity:.5,fog:false,depthWrite:false});g.refl=mm;const q=new T.PlaneGeometry(1.6,2.4);q.rotateX(-PI/2);const uv=q.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.75+(uv.getX(i)-.5)*.2,.515+(1-uv.getY(i))*.27);const p=new T.Mesh(q,mm);p.position.set(0,2.258,-5.3);p.rotation.x=-.02;g.add(p)}
 g.add(new T.Mesh(merge([
  // bumper d'acier, marches et crochets
  bx(2.95,.72,.5,st,0,.86,-7.0),bx(2.95,.1,.62,black,0,1.25,-6.98),bx(2.2,.34,.42,black,0,.42,-6.95),...[-1,1].flatMap(s=>[bx(.07,.5,.07,'#55565b',s*.34,.3,-7.24),bx(.12,.2,.2,'#55565b',s*.95,.5,-7.26)]),bx(.75,.06,.12,'#55565b',0,.07,-7.24),
  // calandre
  bx(1.5,1.02,.1,alD,0,1.76,-6.56),...[...Array(9)].map((_,i)=>bx(.09,.92,.05,i%2?'#d2d0cc':'#4a4a4d',-.6+i*.15,1.76,-6.62)),
  // châssis, réservoirs, marches
  bx(1,.34,7.4,'#232226',0,1.02,-2.2),cy(.43,.43,1.9,18,al,-1.13,.93,-2.05,PI/2),cy(.43,.43,1.2,18,al,1.13,.93,-1.75,PI/2),
  ...[-.75,0,.75].map(z=>cy(.44,.44,.05,18,'#5d5c5c',-1.13,.93,-2.05+z,PI/2)),...[-1,1].flatMap(s=>[bx(.5,.07,.85,al,s*1.18,.6,-3.45),bx(.5,.07,.85,al,s*1.18,1.05,-3.45)]),
  bx(2.35,.1,1.9,alD,0,1.36,-.05),bx(1.15,.18,1.15,'#111',0,1.47,0),bx(.6,.7,.04,'#161616',-1.08,.62,1.5),bx(.6,.7,.04,'#161616',1.08,.62,1.5),...[-1,1].map(s=>bx(.6,.7,.04,'#161616',s*1.12,.62,-4.25))]),ph()));
 // protège-calandre, de la couleur du trailer
 const pg=[];for(const s of[-1,1]){pg.push(bx(.09,1.25,.09,'#ffffff',s*.78,1.78,-6.82),bx(.07,1.1,.07,'#ffffff',s*.28,1.74,-6.84))}for(const y of[1.34,1.76,2.36])pg.push(bx(1.64,.08,.08,'#ffffff',0,y,-6.84));g.add(new T.Mesh(merge(pg),own?trM:ph({color:0xc2451c})));
 // cabine
 const c2=[bx(.1,.95,.1,black,-.98,2.47,-4.05,-.15),bx(.1,.95,.1,black,.98,2.47,-4.05,-.15),bx(2.05,.1,.12,black,0,2.05,-4.12),bx(.08,.95,1,'#20262c',-1,2.42,-3.2),bx(.08,.95,1,'#20262c',1,2.42,-3.2),bx(2,1.9,.08,black,0,2,-2.45),
  // toit de protection : trois tôles pliées, renforts et quatre poteaux
  bx(3.2,.07,1.35,'#8f9399',0,3.86,-5.05,-.16),bx(3.2,.07,1.7,'#7e8288',0,3.97,-3.55),bx(3.2,.07,.95,'#8f9399',0,3.9,-2.27,.15),bx(3.24,.34,.08,st,0,3.68,-5.72,.12),...[-1,1].flatMap(s=>[bx(.08,.3,3.9,st,s*1.6,3.82,-3.75),bx(.13,2.55,.13,black,s*1.5,2.48,-5.02),bx(.16,3.1,.16,black,s*1.48,2.42,-1.92)]),...[-4.4,-3.4,-2.5].map(z=>bx(3.1,.1,.08,st,0,3.88,z)),
  // louvres inclinées derrière la cabine
  ...[...Array(11)].map((_,i)=>bx(2.85,.05,.2,st,0,1.55+i*.205,-1.92,.6)),bx(3.05,.12,.16,black,0,1.4,-1.92),
  // filtres à air, échappement, extincteur, boyaux
  ...[-1,1].flatMap(s=>[cy(.235,.235,.95,16,al,s*1.24,2.08,-4.3),cy(.245,.245,.07,16,'#55565b',s*1.24,2.3,-4.3),cy(.12,.2,.2,14,'#55565b',s*1.24,2.65,-4.3),bx(.08,.62,.3,'#c9c8c5',s*1.52,2.5,-4.12)]),cy(.13,.13,2.1,12,al,-1.12,2.85,-2.2),cy(.09,.09,.5,12,'#c81f1c',1.3,2.1,-1.72),cy(.03,.03,.12,8,'#222',1.3,2.41,-1.72),
  // phares de travail et gyrophares
  ...[-.45,0,.45].map(x=>cy(.15,.15,.12,14,'#111',x,3.68,-5.79,PI/2)),...[-1,1].map(s=>cy(.11,.13,.16,12,'#e08a12',s*1.1,4.12,-3.2))];
 cab.add(new T.Mesh(merge(c2),ph()));box(2.02,.95,1.6,0,1.62,-3.25,cab);box(2.05,.1,1.7,0,2.98,-3.25,cab);
 const gl=new T.Mesh(new T.PlaneGeometry(1.85,.8),new T.MeshPhongMaterial({color:0x2b3a42,shininess:120,specular:0xffc9a0}));gl.position.set(0,2.5,-4.14);gl.rotation.set(0,PI,0);gl.rotation.x=.12;cab.add(gl);
 const am=[];for(let i=0;i<14;i++)am.push([-1.5+i*.23,3.5,-5.78]);for(const s of[-1,1])for(let i=0;i<6;i++)am.push([s*1.5,1.75+i*.27,-5.1]);
 if(own){const dm=new T.MeshPhongMaterial({map:doorT,shininess:40});for(const s of[-1,1]){const d=new T.Mesh(new T.PlaneGeometry(1.32,.82),dm);d.position.set(s*1.03,1.66,-3.25);d.rotation.y=s*PI/2;cab.add(d)}
  const nb=new T.Mesh(new T.PlaneGeometry(.58,.28),new T.MeshBasicMaterial({map:numT}));nb.position.set(1.12,3.69,-5.8);nb.rotation.y=PI;cab.add(nb);
  for(const s of[-1,1])for(let i=0;i<8;i++)am.push([s*1.14,1.42,-3.6+i*.23]);const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(am.flat(),3));const ha=new T.Points(hg,haloM);ha.visible=false;cab.add(ha);g.halo=ha}
 cab.add(dots(am,own?ledM:amberM));cab.add(dots([[-1.24,1.72,-5.95],[1.24,1.72,-5.95],[-.6,3.07,-4.06],[-.2,3.07,-4.06],[.2,3.07,-4.06],[.6,3.07,-4.06],[-1.1,4.12,-3.34],[1.1,4.12,-3.34]],amberM));
 g.add(dots([[-1.2,1.0,-7.28],[1.2,1.0,-7.28],[-1.02,1.0,-7.28],[1.02,1.0,-7.28]],whiteM,.18));g.add(dots([[-.62,.9,-7.28],[-.22,.9,-7.28],[.22,.9,-7.28],[.62,.9,-7.28]],whiteM,.1));cab.add(dots([[-.45,3.68,-5.87],[0,3.68,-5.87],[.45,3.68,-5.87]],whiteM,.13));
 g.add(cab);const wh=[],wm=lam(),add=(x,z,fr,r)=>{const p=new T.Group(),w=new T.Mesh(wheelG,wm);w.scale.set(fr?1.3:1.1,r/.56,r/.56);p.position.set(x,r,z);p.add(w);g.add(p);wh.push({w,p,fr,r})};
 for(const s of[-1,1]){add(s*1.14,-5.3,1,.74);add(s*1.07,-.72,0,.66);add(s*1.07,.72,0,.66)}
 return{g,cab,wh}}
/* ---------- Le long nez : capot étroit, grosse calandre chromée allumée, ailes rondes. Dessin à nous, sans marque ---------- */
function makeNez(own){
 const g=new T.Group(),cab=new T.Group(),black='#1b1b1e',cr='#d3d5d8',al='#a9a7a6',alD='#7c7a7a',st='#2b2c30';
 const pm=own?paintM:new T.MeshPhongMaterial({color:0xa3161b,shininess:80});
 const box=(w,h,d,x,y,z,to=g,m=pm,rx=0,rz=0)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.rotation.set(rx,0,rz);to.add(q);return q};
 // capot long et étroit, épaules coupées
 box(1.2,.98,2.75,0,1.66,-5.45,g,pm,-.03);box(.86,.12,2.75,0,2.19,-5.45,g,pm,-.03);for(const s of[-1,1])box(.24,.07,2.72,s*.51,2.17,-5.45,g,pm,-.03,-s*.55);
 // ailes rondes, de la porte au bumper
 for(const s of[-1,1]){for(let i=0;i<9;i++){const a=-1.45+i*.36;box(.56,.07,.31,s*1.06,.62+Math.cos(a)*.82,-5.45+Math.sin(a)*.82,g,pm,a)}box(.5,.07,.75,s*1.06,.88,-4.35,g,pm,.3)}
 if(own){const mm=new T.MeshBasicMaterial({transparent:true,opacity:.5,fog:false,depthWrite:false});g.refl=mm;const q=new T.PlaneGeometry(.84,2.7);q.rotateX(-PI/2);const uv=q.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.75+(uv.getX(i)-.5)*.08,.515+(1-uv.getY(i))*.27);const p=new T.Mesh(q,mm);p.position.set(0,2.255,-5.45);p.rotation.x=-.03;g.add(p)}
 // calandre : cadre chromé, fond allumé, barres
 const gr=new T.Mesh(new T.PlaneGeometry(.98,1),new T.MeshBasicMaterial({color:0xff2413}));gr.position.set(0,1.68,-6.875);gr.rotation.y=PI;g.add(gr);g.cal=gr;
 g.add(new T.Mesh(merge([
  bx(1.2,1.16,.12,cr,0,1.68,-6.8),bx(.1,1.22,.1,cr,-.56,1.68,-6.9),bx(.1,1.22,.1,cr,.56,1.68,-6.9),bx(1.22,.13,.1,cr,0,2.26,-6.9),bx(1.22,.1,.1,cr,0,1.12,-6.9),bx(.7,.06,.1,cr,0,2.35,-6.9),
  ...[...Array(8)].map((_,i)=>bx(.028,1.04,.04,'#3b1512',-.42+i*.12,1.68,-6.9)),...[1.42,1.68,1.94].map(y=>bx(1.02,.03,.04,'#3b1512',0,y,-6.91)),
  // bumper et phares sur les ailes
  bx(2.6,.46,.2,st,0,.78,-7.05),bx(2.6,.05,.24,cr,0,1.02,-7.05),bx(2.3,.24,.3,black,0,.46,-6.95),...[-1,1].flatMap(s=>[bx(.34,.26,.3,cr,s*.98,1.42,-6.42),bx(.1,.3,.1,cr,s*.8,1.24,-6.42)]),
  // châssis, réservoirs, marches
  bx(.9,.3,7.6,'#232226',0,.95,-2.2),...[-1,1].flatMap(s=>[cy(.38,.38,1.55,18,al,s*1.1,.88,-1.95,PI/2),...[-.6,0,.6].map(z=>cy(.39,.39,.04,18,'#5d5c5c',s*1.1,.88,-1.95+z,PI/2)),bx(.42,.42,1.05,alD,s*1.14,.78,-3.35),bx(.44,.04,1.05,cr,s*1.15,1.01,-3.35),bx(.5,.6,.04,'#d9d7d2',s*1.06,.6,-4.02),bx(.5,.6,.04,'#161616',s*1.05,.6,1.35)]),
  bx(2.3,.1,1.9,alD,0,1.22,-.1),bx(1.1,.16,1.1,'#111',0,1.34,0)]),ph({shininess:90,specular:0x999999})));
 const c2=[bx(.1,.95,.1,black,-.98,2.45,-4.05,-.15),bx(.1,.95,.1,black,.98,2.45,-4.05,-.15),bx(.06,.9,.05,black,0,2.45,-4.1,-.15),bx(2.05,.1,.12,black,0,2.05,-4.12),bx(.08,.95,1,'#20262c',-1,2.42,-3.2),bx(.08,.95,1,'#20262c',1,2.42,-3.2),bx(2,1.9,.08,black,0,2,-2.45),bx(2.04,.24,.3,cr,0,2.98,-4.2,.45),
  // toit de protection penché vers l'avant, deux poteaux fins
  bx(2.95,.06,2.5,'#85898f',0,3.6,-3.75,.035),bx(2.95,.06,.75,'#85898f',0,3.47,-5.25,-.3),bx(2.97,.16,.05,st,0,3.36,-5.6),...[-1,1].flatMap(s=>[bx(.06,.2,2.6,st,s*1.47,3.55,-3.75,.035),bx(.06,.2,.75,st,s*1.47,3.42,-5.25,-.3),bx(.08,2.3,.08,black,s*1.4,2.3,-5.0)]),
  // rack : colonnes et barreaux, jambes de force
  ...[-1.35,-.45,.45,1.35].map(x=>bx(.13,2.5,.13,black,x,2.35,-1.95)),bx(2.85,.14,.14,black,0,3.55,-1.95),bx(2.85,.12,.14,black,0,1.3,-1.95),...[...Array(6)].map((_,i)=>bx(2.8,.05,.06,'#37373b',0,1.6+i*.32,-1.9)),bx(.1,2.2,.1,black,-1.2,2.35,-1.55,-.38),bx(.1,2.2,.1,black,1.2,2.35,-1.55,-.38),
  // deux cheminées droites, filtres à air, miroirs
  ...[-1,1].flatMap(s=>[cy(.1,.1,2.7,14,cr,s*1.18,2.75,-2.25),cy(.13,.13,.95,14,al,s*1.18,2.1,-2.25),cy(.2,.2,.8,16,cr,s*1.16,2.0,-4.32),cy(.21,.21,.06,16,'#5d5c5c',s*1.16,2.2,-4.32),cy(.1,.18,.16,14,cr,s*1.16,2.48,-4.32),bx(.07,.6,.26,cr,s*1.5,2.45,-4.1)]),...[-.5,.5].map(x=>cy(.05,.09,.42,12,cr,x,3.14,-3.6,PI/2))];
 cab.add(new T.Mesh(merge(c2),ph({shininess:80,specular:0x888888})));box(2.02,.9,1.6,0,1.62,-3.25,cab);box(2.05,.12,1.7,0,2.97,-3.25,cab);
 const gl=new T.Mesh(new T.PlaneGeometry(1.85,.8),new T.MeshPhongMaterial({color:0x2b3a42,shininess:120,specular:0xffc9a0}));gl.position.set(0,2.48,-4.14);gl.rotation.set(0,PI,0);gl.rotation.x=.12;cab.add(gl);
 const am=[];for(let i=0;i<13;i++)am.push([-1.38+i*.23,3.27,-5.64]);for(const s of[-1,1]){for(let i=0;i<8;i++)am.push([s*1.41,1.6+i*.2,-5.06]);for(let i=0;i<4;i++)am.push([s*1.36,1.72+i*.17,-4.4])}
 if(own){const dm=new T.MeshPhongMaterial({map:doorT,shininess:40});for(const s of[-1,1]){const d=new T.Mesh(new T.PlaneGeometry(1.32,.82),dm);d.position.set(s*1.03,1.63,-3.25);d.rotation.y=s*PI/2;cab.add(d)}
  const nb=new T.Mesh(new T.PlaneGeometry(.62,.3),new T.MeshBasicMaterial({map:numT}));nb.position.set(-1.02,3.8,-5.0);nb.rotation.y=PI;cab.add(nb);
  for(const s of[-1,1])for(let i=0;i<8;i++)am.push([s*1.38,1.08,-3.85+i*.15]);for(const s of[-1,1])for(let i=0;i<7;i++)am.push([s*.63,1.4,-6.5+i*.32]);
  const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(am.flat(),3));const ha=new T.Points(hg,haloM);ha.visible=false;cab.add(ha);g.halo=ha}
 cab.add(dots(am,own?ledM:amberM));const lb=[];for(const x of[-1.15,-1,-.85,-.7,.7,.85,1,1.15])for(const y of[.68,.86])lb.push([x,y,-7.17]);g.add(dots(lb,own?ledM:amberM,.07));cab.add(dots([[-.8,3.06,-3.98],[-.4,3.06,-3.98],[0,3.06,-3.98],[.4,3.06,-3.98],[.8,3.06,-3.98]],amberM));
 g.add(dots([[-1.05,1.42,-6.59],[-.91,1.42,-6.59],[.91,1.42,-6.59],[1.05,1.42,-6.59]],whiteM,.15));g.add(dots([[-.3,.78,-7.17],[.3,.78,-7.17]],whiteM,.12));
 g.add(cab);const wh=[],wm=lam(),add=(x,z,fr,r)=>{const p=new T.Group(),w=new T.Mesh(wheelG,wm);w.scale.set(1.05,r/.56,r/.56);p.position.set(x,r,z);p.add(w);g.add(p);wh.push({w,p,fr,r})};
 for(const s of[-1,1]){add(s*1.08,-5.45,1,.62);add(s*1.05,-.68,0,.58);add(s*1.05,.68,0,.58)}
 return{g,cab,wh}}
/* ---------- Intérieur de la cabine ---------- */
const plC=document.createElement('canvas');plC.width=256;plC.height=48;const plT=new T.CanvasTexture(plC);
const cabine=(()=>{
 const G=new T.Group(),d='#1a191b',d2='#232124',m=ph({shininess:28,specular:0x4a4038});
 const P=[bx(2.1,.13,.5,d2,0,2.5,-3.92,.12),bx(2.1,.14,.1,d,0,2.42,-3.68,-.2),bx(2.04,.24,.05,'#54170f',0,2.25,-3.65,-.2),bx(2.1,.3,.1,d,0,2.02,-3.66,-.1),bx(.62,.02,.03,'#0b0b0c',-.12,2.56,-4.2,0,0,.05),bx(.16,.03,.04,'#0b0b0c',.1,2.6,-4.2,0,0,-.3),
  bx(.13,1.35,.15,d,-1,2.95,-4.0,-.16),bx(.13,1.35,.15,d,1,2.95,-4.0,-.16),bx(.12,1.3,.16,d,1.02,2.95,-2.75),bx(.12,1.3,.16,d,-1.02,2.95,-2.75),
  bx(2.1,.2,.3,d,0,3.62,-3.98,.25),bx(.1,.12,1.4,d2,1.02,2.36,-3.3),bx(.1,.12,1.4,d2,-1.02,2.36,-3.3),bx(.1,.14,1.4,d,1.02,3.55,-3.3),bx(.1,.14,1.4,d,-1.02,3.55,-3.3),
  bx(.3,.1,.2,'#111',.22,2.62,-3.86),bx(.2,.07,.12,'#111',-.3,3.5,-3.8),
  bx(.03,.5,.2,'#8f8d8b',1.62,2.95,-4.25,0,-.5),bx(.5,.03,.03,'#777',1.38,3.22,-4.25),bx(.03,.5,.2,'#8f8d8b',-1.62,2.95,-4.25,0,.5),bx(.5,.03,.03,'#777',-1.38,3.22,-4.25)];
 const Q=P.splice(0,6);for(const x of[-.85,-.55,.55,.85])Q.push(bx(.2,.09,.02,'#0c0c0d',x,2.3,-3.62,-.2));
 for(let i=0;i<9;i++)for(let k=0;k<3;k++)P.push([new T.SphereGeometry(.15,7,4,0,PI*2,PI/2,PI/2),k%2?'#262326':'#211f21',-.96+i*.24+(k%2)*.12,3.7,-3.7+k*.3]);
 G.add(new T.Mesh(merge(P),m));G.dash=new T.Mesh(merge(Q),m);G.add(G.dash);
 G.add(dots([[.18,2.63,-3.752],[.21,2.63,-3.752],[.24,2.63,-3.752]],amberM,.028));
 const pl=new T.Mesh(new T.PlaneGeometry(.62,.116),new T.MeshPhongMaterial({map:plT,shininess:80}));pl.position.set(.55,2.26,-3.618);pl.rotation.x=-.2;G.add(pl);G.plaque=pl;
 // volant
 const vo=new T.Group();vo.position.set(-.5,2.42,-3.52);vo.rotation.x=-.62;const vr=new T.Group();vo.add(vr);vr.add(new T.Mesh(merge([[new T.TorusGeometry(.29,.021,10,44),'#161518',0,0,0],bx(.56,.045,.02,'#2b2a2d',0,0,-.02),bx(.045,.29,.02,'#2b2a2d',0,-.14,-.02),cy(.075,.075,.04,18,'#232225',0,0,0,PI/2)]),ph({shininess:60,specular:0x777777})));G.add(vo);G.vol=vr;
 // pitons rouges, écran et CB allumés la nuit
 const nu=new T.Group(),rd=[],gn=[];for(let y=0;y<3;y++)for(let i=0;i<7;i++){rd.push([.16+i*.1,2.35-y*.07,-3.615]);if((i*3+y)%4===0)gn.push([.16+i*.1,2.325-y*.07,-3.612])}
 nu.add(dots(rd,glow(0xff3518),.024),dots(gn,glow(0x8fd43a),.014));const lcd=new T.Mesh(new T.PlaneGeometry(.26,.05),glow(0xc4e81a));lcd.position.set(.28,2.43,-3.622);lcd.rotation.x=-.2;nu.add(lcd);
 const cbl=new T.Mesh(new T.PlaneGeometry(.15,.045),glow(0xffa51e));cbl.position.set(.22,2.625,-3.755);nu.add(cbl);nu.visible=false;G.add(nu);G.nuit=nu;
 // micro du CB
 const mic=new T.Group();mic.scale.setScalar(.85);mic.position.set(-.22,3.5,-3.85);const pts=[];for(let i=0;i<=150;i++){const t=i/150,a=t*PI*2*17;pts.push(new T.Vector3(Math.cos(a)*.014+Math.sin(t*2.4)*.05,-.5-t*.52,Math.sin(a)*.014+t*.05))}
 mic.add(new T.Mesh(merge([cy(.006,.006,.26,5,'#0e0e0f',0,-.13,0),bx(.03,.06,.03,'#2a2a2c',0,-.27,0),bx(.075,.12,.05,'#151517',0,-.36,0,0,0,.1),bx(.05,.1,.04,'#101011',-.012,-.45,0,0,0,.18),[new T.TubeGeometry(new T.CatmullRomCurve3(pts),300,.0055,4),'#0c0c0d',0,0,0]]),m));
 G.add(mic);G.mic=mic;G.visible=false;return G})();
/* ---------- Poste de conduite : volant, compteurs, tablette ---------- */
const faC=document.createElement('canvas');faC.width=1200;faC.height=510;const faT=new T.CanvasTexture(faC);faT.anisotropy=4;
const lcC=document.createElement('canvas');lcC.width=320;lcC.height=88;const lcT=new T.CanvasTexture(lcC);
const gpT=new T.CanvasTexture($('g'));gpT.minFilter=T.LinearFilter;gpT.generateMipmaps=false;lcT.minFilter=T.LinearFilter;
const PETITS=[[-.352,.158,'TURBO',[0,20,40]],[-.29,.092,'HUILE PSI',[0,60,120]],[-.29,.2,'TRANS',[100,200,300]],[-.232,.05,'PYRO',[5,10,15]],[-.226,.158,'EAU',[100,175,250]],[.072,.05,'AIR',[0,75,150]],[.072,.158,'AIR',[0,75,150]],[.13,.104,'FREINS',[0,'',100]]],GX=[-.146,-.012],GY=.112,GR=.063,PR=.0295;
const poste=(()=>{
 const G=new T.Group(),m=ph({shininess:30,specular:0x4a4038}),cr=ph({shininess:140,specular:0xffffff}),B=o=>new T.MeshBasicMaterial(Object.assign({fog:false},o));G.position.set(-.5,3.02,-2.7);
 G.add(new T.Mesh(merge([bx(2.6,.05,.5,'#1d1b1d',.3,-.262,-1.475),bx(2.6,.6,.06,'#241010',.3,-.6,-1.245),bx(2.6,.016,.03,'#0c0b0c',.3,-.248,-1.2),
  // radio CB, au bout à droite
  bx(.23,.07,.12,'#151517',.53,-.2,-1.24),bx(.012,.05,.008,'#3a3a3c',.625,-.2,-1.178)]),m));
 const fa=new T.Mesh(new T.PlaneGeometry(.8,.34),B({map:faT}));fa.position.set(0,-.435,-1.205);G.add(fa);
 const rs=new T.Mesh(new T.PlaneGeometry(.1,.03),B({color:0xff9a1a}));rs.position.set(.5,-.195,-1.179);G.add(rs);
 // valves : jaune pour le truck, rouge pour le trailer
 const val=(y,c)=>{const g=new T.Mesh(merge([cy(.007,.007,.04,8,'#b9b9bb',0,0,-.01,PI/2),[new T.CylinderGeometry(.017,.02,.014,8),c,0,0,.014,PI/2]]),cr);g.position.set(.374,y,-1.19);G.add(g)};val(-.5,'#f0c81c');val(-.552,'#d6281c');
 // tablette GPS
 G.add(new T.Mesh(merge([bx(.236,.186,.022,'#0d0d0f',.268,-.165,-1.17),bx(.05,.06,.05,'#0d0d0f',.268,-.262,-1.2)]),m));
 const tb=new T.Mesh(new T.PlaneGeometry(.206,.158),B({map:gpT}));tb.position.set(.268,-.165,-1.158);G.add(tb);
 G.add(new T.Mesh(merge([bx(.19,.062,.01,'#101012',.262,-.315,-1.2)]),m));
 const lc=new T.Mesh(new T.PlaneGeometry(.172,.0473),B({map:lcT}));lc.position.set(.262,-.315,-1.194);G.add(lc);
 // aiguilles
 const nd=[],nm=B({color:0xff4a1c}),na=(x,y,l,w)=>{const g=new T.Group(),q=new T.Mesh(new T.PlaneGeometry(w,l*1.15),nm);q.position.y=l*.43;g.add(q);const c=new T.Mesh(new T.CircleGeometry(w*1.6,14),B({color:0x2a2829}));c.position.z=.0006;g.add(c);g.position.set(x,y-.265,-1.2015+.0012);G.add(g);nd.push(g)};
 for(const x of GX)na(x,-GY,GR*.76,.0046);for(const[x,y]of PETITS)na(x,-y,PR*.72,.003);
 // niveau d'équilibre dans la barre d'avertissement
 const bu=new T.Mesh(new T.PlaneGeometry(.011,.018),B({color:0x9dff5a}));bu.position.set(-.08,-.2885,-1.2);G.add(bu);G.bu=bu;
 const ax=new T.Group();ax.position.set(.44,-.98,-.82);ax.add(new T.Mesh(merge([cy(.009,.011,.42,10,'#b9bcc0',0,.21,0),[new T.SphereGeometry(.026,14,10),'#7d1518',0,.43,0]]),cr));G.add(ax);G.ax=ax;
 // volant chromé
 const vo=new T.Group();vo.position.set(-.08,-.45,-.9);vo.rotation.x=-.42;const vr=new T.Group();vo.add(vr);
 vr.add(new T.Mesh(merge([[new T.TorusGeometry(.272,.0155,12,64),'#1d1c1f',0,0,0],cy(.07,.078,.045,26,'#1a191c',0,0,.004,PI/2)]),ph({shininess:45,specular:0x666666})));
 const sp=[];for(const an of[.3,PI-.3,-.95,PI+.95])for(const e of[-1,1]){const c=Math.cos(an),s=Math.sin(an);sp.push(bx(.2,.013,.007,'#c9ccd0',c*.165-s*e*.015,s*.165+c*e*.015,-.006,0,0,an))}vr.add(new T.Mesh(merge(sp),cr));
 const hb=new T.Mesh(new T.PlaneGeometry(.062,.031),B({map:numT}));hb.position.z=.028;vr.add(hb);G.add(vo);
 G.nd=nd;G.vr=vr;G.visible=false;return G})();
function face(){const n=!!(W&&W.c.nuit),g=faC.getContext('2d'),r=rngOf(4),S=1500,X=x=>(x+.4)*S,Y=y=>y*S;
 if(n){g.fillStyle='#0d0605';g.fillRect(0,0,1200,510)}else{const q=g.createLinearGradient(0,0,1200,510);q.addColorStop(0,'#3a1512');q.addColorStop(.5,'#4f1d18');q.addColorStop(1,'#34110f');g.fillStyle=q;g.fillRect(0,0,1200,510)}
 for(let i=0;i<70;i++){g.strokeStyle=i%2?'rgba(15,4,3,.3)':n?'rgba(90,28,18,.12)':'rgba(150,64,46,.16)';g.lineWidth=2+r()*8;g.beginPath();const y=r()*510,x=r()*1200;g.moveTo(x,y);g.bezierCurveTo(x+90,y-40+r()*80,x+180,y-40+r()*80,x+260+r()*200,y+r()*50-25);g.stroke()}
 const cad=n?'#79e04a':'#f1ede6',cir=(x,y,R)=>{const q=g.createLinearGradient(X(x-R),Y(y-R),X(x+R),Y(y+R));for(const[t,c]of n?[[0,'#4a4442'],[.5,'#1b1816'],[1,'#3a3533']]:[[0,'#ffffff'],[.35,'#8f9194'],[.6,'#e9eaec'],[1,'#6c6e72']])q.addColorStop(t,c);g.beginPath();g.arc(X(x),Y(y),R*S,0,7);g.fillStyle=q;g.fill();g.beginPath();g.arc(X(x),Y(y),R*S*.87,0,7);g.fillStyle='#0c0b0d';g.fill()},A=(v,m,sp)=>((v/m)*sp-sp/2-90)*PI/180;
 const tick=(x,y,a,R0,R1,w)=>{g.lineWidth=w;g.beginPath();g.moveTo(X(x)+Math.cos(a)*R0*S,Y(y)+Math.sin(a)*R0*S);g.lineTo(X(x)+Math.cos(a)*R1*S,Y(y)+Math.sin(a)*R1*S);g.stroke()};
 const big=(x,max,pas,div,arcs,u)=>{const y=GY,R=GR;cir(x,y,R);g.lineWidth=8;for(const[a,b,c]of arcs){g.strokeStyle=c;g.beginPath();g.arc(X(x),Y(y),R*S*.8,A(a,max,260),A(b,max,260));g.stroke()}g.textAlign='center';g.textBaseline='middle';g.fillStyle=g.strokeStyle=cad;for(let v=0;v<=max+.1;v+=pas/5){const a=A(v,max,260),bg=Math.round(v/pas*5)%5===0;tick(x,y,a,R*.84,R*(bg?.7:.77),bg?4:2);if(bg){g.font='700 23px "Barlow Condensed",sans-serif';g.fillText(v/div,X(x)+Math.cos(a)*R*S*.55,Y(y)+Math.sin(a)*R*S*.55)}}g.font='600 17px "Barlow Condensed",sans-serif';g.fillText(u,X(x),Y(y)+R*S*.45);g.fillStyle=n?'#d2ee22':'#c3dc2c';g.fillRect(X(x)-26,Y(y)+R*S*.6,52,15)};
 big(GX[0],3000,500,100,[[mt().t,2150,'#3f9a55'],[2300,3000,'#e2452b']],'RPM x100');big(GX[1],140,20,1,[[70,140,'#e2452b']],'km/h');
 for(const[x,y,t,v]of PETITS){cir(x,y,PR);g.strokeStyle=g.fillStyle=cad;for(let i=0;i<=8;i++)tick(x,y,A(i/8,1,200),PR*.8,PR*(i%4?.68:.58),i%4?2:3);g.font='700 13px "Barlow Condensed",sans-serif';v.forEach((k,i)=>{const a=A(i/2,1,200);g.fillText(k,X(x)+Math.cos(a)*PR*S*.4,Y(y)+Math.sin(a)*PR*S*.4)});g.font='700 12px "Barlow Condensed",sans-serif';g.fillText(t,X(x),Y(y)+PR*S*.5)}
 // barre d'avertissement : équilibre du voyage
 g.fillStyle='#17171a';g.fillRect(X(-.19),Y(.009),330,46);g.strokeStyle='#050506';g.lineWidth=4;g.strokeRect(X(-.19),Y(.009),330,46);g.fillStyle='#8c1d12';g.fillRect(X(-.185),Y(.0145),50,28);g.fillRect(X(.025)-50,Y(.0145),50,28);g.strokeStyle='#6d7a62';g.lineWidth=2;for(const d of[-.03,0,.03]){g.beginPath();g.moveTo(X(-.08+d),Y(.0145));g.lineTo(X(-.08+d),Y(.0145)+28);g.stroke()}
 g.fillStyle='#0f0f11';g.fillRect(X(-.375),Y(.018),130,54);g.strokeStyle='#37373b';g.lineWidth=5;for(let i=0;i<7;i++){g.beginPath();g.moveTo(X(-.375)+12+i*18,Y(.018)+6);g.lineTo(X(-.375)+12+i*18,Y(.018)+48);g.stroke()}
 // pitons noirs, symboles rouges
 for(let k=0;k<3;k++)for(let i=0;i<7-(k===2);i++){const x=X(.172+i*.0262),y=Y(.106+k*.057);g.fillStyle='#08080a';g.fillRect(x-1,y-1,37,68);g.fillStyle=n?'#121013':'#232327';g.fillRect(x+3,y+3,29,60);g.fillStyle=n?'#0b0a0c':'#17171a';g.fillRect(x+3,y+36,29,27);const on=(i*3+k*2)%7<5;g.fillStyle=n?(on?'#ff3a1a':'#5a160e'):(on?'#e03a22':'#7a2016');if(n&&on){g.shadowColor='#ff3a1a';g.shadowBlur=14}if((i+k)%3===0){g.beginPath();g.arc(x+17,y+19,8,0,7);g.fill()}else if((i+k)%3===1){g.fillRect(x+9,y+11,17,4);g.fillRect(x+9,y+18,17,4);g.fillRect(x+9,y+25,17,4)}else{g.beginPath();g.moveTo(x+17,y+9);g.lineTo(x+27,y+28);g.lineTo(x+7,y+28);g.fill()}g.shadowBlur=0;if((i*2+k)%5===0){g.fillStyle=n?'#a6e23c':'#8fb04a';g.fillRect(x+9,y+52,17,4)}}
 g.fillStyle=n?'#0f0d0d':'#1d1a1b';g.fillRect(X(.172),Y(.283),262,46);g.fillStyle=n?'#c23a22':'#ece7e0';g.font='700 32px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText(save.cie||'',X(.172)+131,Y(.283)+25,244);faT.needsUpdate=true;poste.n=n}
let lcTxt='';
function posteUp(){const N=poste.nd,s=(i,v,sp)=>N[i].rotation.z=-(clamp(v,0,1)*sp-sp/2)*PI/180,dt=fdt,go=inp.gaz&&P.gear?P.bst:0;
 P.pyr=P.pyr||0;P.eau=P.eau||.56;P.tra=(P.tra||.4)+((.4+go*.18)-(P.tra||.4))*Math.min(1,dt*.04);const hu=P.stall>0?0:clamp(.04+P.rpm*.62,0,1);
 s(0,P.rpm*V.red/3000,260);s(1,Math.abs(P.v)*3.6/140,260);[P.bst*.82,hu,P.tra,P.pyr,P.eau,P.air*.8,P.air*.77,.05+P.heat*.93].forEach((v,i)=>s(i+2,v,200));poste.vr.rotation.z=-P.st*2.4;window.BRAS&&BRAS.tick(dt);
 poste.bu.position.x=-.08+clamp(-P.tilt/.2,-1,1)*.095;poste.bu.material.color.set(Math.abs(P.tilt)>.1?0xff4a2a:0x9dff5a);
 const t=gn(P.gear)+(P.gear&&demiL()?'L':'')+(save.aux?' '+AXN[P.ax].slice(0,3).toUpperCase():'')+'   '+Math.round(Math.abs(P.v)*3.6)+' km/h   '+$('lcd').textContent.replace('DESC ','-').replace('CÔTE ','+').replace('PLAT','0 %'),u=`EAU ${Math.round(100+P.eau*150)} F   PYRO ${Math.round((P.egt||350)/10)*10} F`;if(t+u!==lcTxt){lcTxt=t+u;const g=lcC.getContext('2d');g.fillStyle=W.c.nuit?'#2f3fe6':'#3546d8';g.fillRect(0,0,320,88);g.fillStyle='#eef2ff';g.textAlign='center';g.textBaseline='middle';g.font='700 42px "Barlow Condensed",sans-serif';g.fillText(t,160,28,308);g.font='600 28px "Barlow Condensed",sans-serif';g.fillText(u,160,67,308);lcT.needsUpdate=true}}
truckReady=t=>{t.g.add(cabine,poste);if(window.mirB)t.g.add(window.mirB);if(window.ATL)ATL.monte()};
const LOGS=576,logOrder=[];
const trM=new T.MeshPhongMaterial({vertexColors:true,color:0x5f666c,shininess:40});
function makeTrailer(loaded){
 const g=new T.Group(),k='#1d1c1f',P=[bx(.5,.34,13,k,0,1.1,6)],F=[bx(.14,.2,13,'#e2e2e2',-.75,1.3,6.2),bx(.14,.2,13,'#e2e2e2',.75,1.3,6.2)];
 const zs=[1.6,6.1,10.6];
 for(const z of zs)for(const o of[-1.3,1.3]){F.push(bx(4.2,.18,.2,'#e2e2e2',0,1.38,z+o));for(const s of[-1,1])F.push([new T.CylinderGeometry(.065,.15,4.88,4),'#ffffff',s*2.06,3.82,z+o,0,PI/4,0],bx(.3,.34,.3,'#d0d0d0',s*2.02,1.5,z+o))}
 for(const z of loaded?[5.2,6.5,9.8,11.1]:[5.2,6.5,9.8,11.1,12.4])for(const s of[-1,1])P.push([wheelG.clone(),'#1c1b1b',s*1.08,.56,z]);
 if(!loaded)for(const s of[-1,1])P.push(bx(.55,.6,.04,'#161616',s*1.05,.6,13.2));
 g.add(new T.Mesh(merge(P),lam()),new T.Mesh(merge(F),loaded?trM:new T.MeshLambertMaterial({vertexColors:true,color:0x8a2420})));
 // le tien : tes pads pis tes lumières d'en arrière peuvent arracher, chacun de son bord
 let pads=null,feux=null;if(loaded){pads=[-1,1].map(s=>{const m=new T.Mesh(merge([bx(.55,.6,.04,'#161616',s*1.05,.6,13.2),bx(.3,.08,.05,'#d8d8d8',s*1.05,.42,13.23)]),lam());g.add(m);return m});feux=[-1,1].map(s=>{const m=dots([s*1.3,s*.9].map(x=>[x,1.15,13.3]),redM,.12);g.add(m);return m})}else g.add(dots([-1.3,-.9,.9,1.3].map(x=>[x,1.15,13.3]),redM,.12));g.add(dots([2,5,8,11].flatMap(z=>[[-1.62,1.2,z],[1.62,1.2,z]]),amberM,.07));
 let inst=null;const mats=[];
 if(loaded){
  const rg=rngOf(5),bark=new T.MeshLambertMaterial({color:0xffffff}),end=new T.MeshLambertMaterial({color:0xffffff});
  const geo=new T.CylinderGeometry(.178,.155,4.3,7);geo.rotateX(PI/2);
  // bout pâle : couleur de sommet par groupe
  const cc=[];const ng=geo.toNonIndexed(),nn=ng.attributes.normal;for(let i=0;i<nn.count;i++){const e=Math.abs(nn.getZ(i))>.9;col.set(e?'#e0b27c':'#86694f');cc.push(col.r,col.g,col.b)}ng.setAttribute('color',new T.Float32BufferAttribute(cc,3));
  inst=new T.InstancedMesh(ng,lam(),LOGS);inst.frustumCulled=false;const o=new T.Object3D();let n=0;logOrder.length=0;
  for(const z of zs)for(let r=0,c=0;c<192;r++){const cnt=r<15?11:[10,8,6,3][r-15];for(let i=0;i<cnt&&c<192;i++,c++){o.position.set((i-(cnt-1)/2)*.352+(r%2?.08:-.08)+(rg()-.5)*.08,1.62+r*.298+(rg()-.5)*.1,z+(rg()-.5)*(rg()<.12?1.5:.6));o.rotation.set((rg()-.5)*(r>13?.16:.05),(rg()-.5)*(r>13?.22:.07),rg()*6);const s=.72+rg()*.5;o.scale.set(s,s,1);o.updateMatrix();inst.setMatrixAt(n,o.matrix);inst.setColorAt(n,col.setHSL(.075+rg()*.02,.12+rg()*.2,.62+rg()*.38));mats.push(o.matrix.clone());logOrder.push([n,o.position.y+rg()*.3]);n++}}
  logOrder.sort((a,b)=>b[1]-a[1]);g.add(inst)}
 return{pads,feux,g,inst,mats}}
function makePickup(c){
 const g=new T.Group(),cab=new T.Group();
 const m=new T.MeshPhongMaterial({color:c,shininess:90,specular:0x887766});const box=(w,h,d,x,y,z,to=g,rx=0)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.rotation.x=rx;to.add(q)};
 box(1.95,.5,1.7,0,.98,-1.95,g,-.04);box(1.95,.62,1.9,0,.93,-.2);box(1.95,.64,2,0,.95,1.75);box(1.6,.07,1.55,0,1.25,-1.95,g,-.04);
 cab.add(new T.Mesh(merge([bx(1.62,.55,1.75,'#1d262c',0,1.5,-.15),bx(1.66,.07,1.6,'#1a1a1c',0,1.8,-.1)]),ph({shininess:110})));
 g.add(new T.Mesh(merge([bx(1.98,.26,.2,'#2c2c2f',0,.62,-2.85),bx(1.4,.34,.08,'#19191b',0,.98,-2.82),bx(1.98,.2,.16,'#8e8c8b',0,.6,2.8),bx(1.6,.05,1.8,'#111',0,1.28,1.75),bx(.2,.18,.1,'#1a1a1c',-1.12,1.35,-.95),bx(.2,.18,.1,'#1a1a1c',1.12,1.35,-.95),bx(.12,.1,2.2,'#333',-1,.55,0),bx(.12,.1,2.2,'#333',1,.55,0)]),ph()));
 g.add(dots([[-.8,1,-2.84],[.8,1,-2.84]],whiteM,.22));g.add(dots([[-.9,1.02,2.76],[.9,1.02,2.76]],redM,.18));g.add(cab);
 const wh=[],wm=lam();for(const s of[-1,1])for(const z of[-1.8,1.65]){const p=new T.Group(),w=new T.Mesh(wheelG,wm);w.scale.setScalar(.76);w.scale.x=.7;p.position.set(s*.92,.43,z);p.add(w);g.add(p);wh.push({w,p,fr:z<0,r:.43})}
 return{g,cab,wh}}
const mooseG=merge([bx(.6,.85,1.7,'#3a261b',0,1.75,0),bx(.62,.5,.7,'#33211a',0,2.15,-.45),bx(.34,.55,.7,'#3a261b',0,2.15,-1.1,.5),bx(.28,.36,.85,'#4b3427',0,2.3,-1.6,.35),...[[-.2,-.7],[.2,-.7],[-.2,.7],[.2,.7]].map(([x,z])=>cy(.08,.06,1.4,6,'#6d5a4a',x,.7,z)),...[-1,1].flatMap(s=>[bx(.75,.07,.42,'#b59a76',s*.55,2.72,-1.3,0,0,s*.35),bx(.07,.3,.07,'#b59a76',s*.8,2.95,-1.45),bx(.07,.3,.07,'#b59a76',s*.55,2.88,-1.5)])]);
function makeDigger(){return new T.Mesh(merge([bx(2.6,.8,3.6,'#222',-1.2,.4,0),bx(2.8,1.2,3,'#d79a1d',0,1.6,.3),bx(1,1.3,1.4,'#2a2f33',-.8,2.6,-.7),bx(.4,.5,4.2,'#d79a1d',.5,3.4,-2.6,.6),bx(.35,.4,3,'#d79a1d',.5,3.5,-5.3,-.9),bx(1,.8,.7,'#333',.5,2,-6.3)]),lam())}

/* ---------- Végétation ---------- */
const cone=(r,h,y,c)=>[new T.ConeGeometry(r,h,6,1),c,0,y,0,0,y,0];
const spruceG=merge([cy(.06,.13,3,5,'#4a3a30',0,1.5,0),cone(.98,2,2,'#26352a'),cone(.86,2,3.3,'#2b3b2e'),cone(.7,1.9,4.6,'#2f4032'),cone(.52,1.8,5.9,'#334637'),cone(.34,1.9,7.2,'#384b3b')]);
const larchG=merge([cy(.05,.1,3,5,'#5b4636',0,1.5,0),cone(1.1,1.7,1.9,'#a87a22'),cone(.85,1.6,3,'#bd8b2a'),cone(.55,1.5,4.1,'#cc9a35'),cone(.28,1.3,5,'#d7a844')]);
const birchG=merge([cy(.06,.1,5,5,'#ddd8cc',0,2.5,0),cy(.04,.06,3,4,'#cfc9bc',.3,3,.1,0,0,-.25),[new T.IcosahedronGeometry(1.25,0),'#5c7a45',.1,5,0],[new T.IcosahedronGeometry(1,0),'#6a8a4e',.7,4.2,.3],[new T.IcosahedronGeometry(.95,0),'#527040',-.6,4,-.2],[new T.IcosahedronGeometry(.8,0),'#73935a',0,6.1,0]]);
const bushG=merge([[new T.IcosahedronGeometry(.6,0),'#4a5a38',0,.35,0],[new T.IcosahedronGeometry(.45,0),'#5b6a41',.55,.25,.2],[new T.IcosahedronGeometry(.4,0),'#6b5a3a',-.45,.22,-.25]]);
const rockG=(()=>{const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position,r=rngOf(3),m={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join();const s=m[k]=m[k]||.78+r()*.35;p.setXYZ(i,p.getX(i)*s,p.getY(i)*s*.75,p.getZ(i)*s)}g.computeVertexNormals();return merge([[g,'#aaa39b',0,.25,0]])})();
const slashG=merge([cy(.22,.26,.5,7,'#7b5b42',0,.2,0),cy(.07,.1,3.4,5,'#5d4a3e',1,.15,.4,PI/2,0,.7),cy(.05,.08,2.6,5,'#8a7664',-.7,.18,-.6,PI/2,0,-.9)]);
const snagG=merge([cy(.05,.14,5.5,5,'#8f8579',0,2.7,0,.04),cy(.02,.04,1.1,4,'#8f8579',.4,3.8,0,0,0,-1.1)]);

const neige=(g,k=.7)=>{const q=g.clone(),c=q.attributes.color,n=q.attributes.normal;for(let i=0;i<c.count;i+=3){const u=Math.max(n.getY(i),n.getY(i+1),n.getY(i+2)),w=u>.1?k*(.35+.65*Math.abs(Math.sin(i*12.9))):0;for(let t=i;t<i+3;t++)c.setXYZ(t,mix(c.getX(t),.96,w),mix(c.getY(t),.98,w),mix(c.getZ(t),1,w))}return q};
function birchNue(){return merge([cy(.03,.08,5,4,'#cfc8be',0,2.4,0),cy(.015,.03,1.9,3,'#8a7468',.4,3.9,0,0,0,-.5),cy(.015,.03,1.7,3,'#8a7468',-.35,3.4,.1,0,0,.55),cy(.01,.025,1.3,3,'#8a7468',.05,4.3,.35,.6)])}
const HIV={spruceN:neige(spruceG,.42),spruce:neige(spruceG,.72),larch:neige(snagG,.6),birch:neige(snagG,.8),bush:neige(bushG,1),slash:neige(slashG,.9),snag:neige(snagG,.7),rock:neige(rockG,.95)};
const HIV1=Object.assign({},HIV,{spruce:neige(spruceG,.2),snag:snagG,birch:birchNue(),larch:snagG,slash:neige(slashG,.7)});
/* ---------- Ambiances ---------- */
const AMB=[
 {fog:'#5a4540',n:55,f:420,hemi:['#ecd9d2','#4a4038',.9],sun:['#ffb27a',.55,[.35,.28,-1]],spot:.55,moss:['#363a2b','#514b33'],road:'#c6bfb8'},
 {fog:'#05070a',n:18,f:190,hemi:['#8fa9c0','#2a2c30',.42],sun:['#9db4d0',.07,[-.4,1,-.3]],spot:3.1,moss:['#3c4a36','#525c42'],road:'#d2ccc0'},
 {fog:'#b4c0c6',n:90,f:560,hemi:['#eef3f6','#5d5a4c',.92],sun:['#fff3dd',.45,[.5,.9,-.4]],spot:0,moss:['#4d6138','#6a7a45'],road:'#c4beb4'},
 {fog:'#a8b1b7',n:14,f:215,hemi:['#e6ecef','#5a564c',.95],sun:['#ffffff',.18,[.3,1,-.2]],spot:.9,moss:['#47553a','#66704a'],road:'#a99f93'},
 {fog:'#59626a',n:22,f:270,hemi:['#aebbc6','#3d3a36',.8],sun:['#c9d6e2',.15,[.2,1,-.4]],spot:1.3,moss:['#37432f','#4c5638'],road:'#80756a'},
 {fog:'#a79fb6',n:80,f:500,hemi:['#d3d8f2','#8f96b4',.82],sun:['#ff9ea6',.26,[.2,.35,-1]],spot:.35,moss:['#cdd8ee','#eef3ff'],road:'#cdb794'},
 {fog:'#c3cad0',n:6,f:150,hemi:['#e6ebf0','#aab2ba',.82],sun:['#ffffff',.08,[0,1,0]],spot:.7,moss:['#dbe1e7','#f6f8fa'],road:'#e6eaee'},
 {fog:'#040508',n:14,f:175,hemi:['#9fb2c8','#23252b',.24],sun:['#9db4d0',.05,[-.4,1,-.3]],spot:2.5,moss:['#c3cbd4','#eef2f6'],road:'#d0b78e'},
 {fog:'#7189a4',n:90,f:520,hemi:['#abc8e8','#5f7898',.76],sun:['#ff8a50',.3,[.4,.15,-1]],spot:.5,moss:['#a4c0e0','#d2e4f8'],road:'#bfa47e'}];
function skyTex(k){
 const c=document.createElement('canvas');c.width=2048;c.height=512;const g=c.getContext('2d'),r=rngOf(k+11),G=(y0,y1,a)=>{const q=g.createLinearGradient(0,y0,0,y1);a.forEach(([t,s])=>q.addColorStop(t,s));return q};
 const cloud=(x,y,w,h,s,al)=>{g.fillStyle=s;for(let i=0;i<26;i++){g.globalAlpha=al*(.4+r()*.6);const dx=(r()-.5)*w,e=1-Math.abs(dx)/w*1.5;for(const o of[-2048,0,2048]){g.beginPath();g.ellipse(x+dx+o,y+(r()-.5)*h*.7,w*.13*(.5+r()),h*.32*e*(.4+r()*.8)+1,-.05,0,7);g.fill()}}g.globalAlpha=1};
 if(k===0){g.fillStyle=G(0,256,[[0,'#4d5672'],[.4,'#85708a'],[.66,'#d0806a'],[.84,'#f4a65a'],[1,'#ffe08a']]);g.fillRect(0,0,2048,512);
  const s=g.createRadialGradient(1600,250,5,1600,250,420);s.addColorStop(0,'rgba(255,244,190,.95)');s.addColorStop(.25,'rgba(255,205,110,.55)');s.addColorStop(1,'rgba(255,150,80,0)');g.fillStyle=s;g.fillRect(1000,0,1048,260);
  for(let i=0;i<26;i++){const x=r()*2048,y=30+r()*165,w=260+r()*380,h=20+r()*22;cloud(x,y,w,h,'#57445c',.22);cloud(x+10,y+h*.45,w*.9,h*.5,y>110?'#ff7d52':'#c8707a',.2)}}
 else if(k===1||k===7){g.fillStyle=G(0,256,[[0,'#020306'],[1,'#0a1018']]);g.fillRect(0,0,2048,512);for(let i=0;i<420;i++){g.globalAlpha=.15+r()*.6;g.fillStyle='#dfe8f5';const s=r()<.08?2:1.1;g.fillRect(r()*2048,r()*235,s,s)}g.globalAlpha=1}
 else if(k===8){g.fillStyle=G(0,256,[[0,'#3c6079'],[.45,'#5f849e'],[.78,'#8aa1b8'],[.9,'#a9a6bb'],[.94,'#e0938c'],[.965,'#ff7038'],[1,'#ffc04a']]);g.fillRect(0,0,2048,512);const s=g.createRadialGradient(1640,256,4,1640,256,330);s.addColorStop(0,'rgba(255,214,110,.95)');s.addColorStop(.3,'rgba(255,120,60,.45)');s.addColorStop(1,'rgba(255,110,70,0)');g.save();g.translate(0,231);g.scale(1,.1);g.fillStyle=s;g.fillRect(1200,0,848,270);g.restore();for(let i=0;i<46;i++)cloud(r()*2048,14+r()*176,620+r()*500,7+r()*9,i%2?'#4a6c86':'#b9c9d6',.16)}
 else if(k===5){g.fillStyle=G(0,256,[[0,'#8ea6c8'],[.45,'#b7b9d6'],[.75,'#dba9bd'],[.93,'#ff919d'],[1,'#ffab9a']]);g.fillRect(0,0,2048,512);for(let i=0;i<34;i++){const x=r()*2048,y=20+r()*185,w=200+r()*300;cloud(x,y,w,20+r()*18,'#7e86ab',.2);cloud(x+12,y+9,w*.85,12,y>105?'#ff8e9c':'#dfe3f2',.22)}}
 else if(k===6){g.fillStyle=G(0,256,[[0,'#aeb7bf'],[1,'#c3cad0']]);g.fillRect(0,0,2048,512)}
 else if(k===4){g.fillStyle=G(0,256,[[0,'#2c333b'],[.6,'#48515a'],[1,'#59626a']]);g.fillRect(0,0,2048,512);for(let i=0;i<34;i++)cloud(r()*2048,20+r()*200,260+r()*300,34+r()*30,i%2?'#20262d':'#66707a',.2)}
 else if(k===3){g.fillStyle=G(0,256,[[0,'#c3cfda'],[.55,'#b9c3ca'],[1,'#a8b1b7']]);g.fillRect(0,0,2048,512)}
 else{g.fillStyle=G(0,256,[[0,'#7f95a6'],[.6,'#b9c6cd'],[1,'#dde3e2']]);g.fillRect(0,0,2048,512);for(let i=0;i<34;i++){const x=r()*2048,y=20+r()*205,w=220+r()*300,h=26+r()*26;cloud(x,y,w,h,'#f7f8f7',.28);cloud(x,y+h*.4,w*.8,h*.45,'#8f9ba5',.2)}}
 const hs=[['#6b5160','#4c3b42','#352a2b'],['#070a0e','#06080b','#05070a'],['#7f99a6','#6f8a82','#5f7a63'],['#a8b1b7','#a8b1b7','#a8b1b7'],['#4f5860','#555e66','#59626a'],['#5f5f86','#7a7594','#a79fb6'],['#c3cad0','#c3cad0','#c3cad0'],['#070a0e','#06080b','#040508'],['#3d5474','#455e80','#7189a4']][k];
 hs.forEach((s,j)=>{g.fillStyle=s;g.beginPath();g.moveTo(0,512);for(let x=0;x<=2048;x+=8){const t=x/2048*2*PI;g.lineTo(x,250+j*5-(9-j*2.5)*(k===8?.55:1)*(Math.sin(t*3+j*2)+.6*Math.sin(t*7+j)+.35*Math.sin(t*16+j*3)))}g.lineTo(2048,512);g.fill()});
 g.fillStyle=AMB[k].fog;g.fillRect(0,270,2048,242);
 return new T.CanvasTexture(c)}
function snowTex(){const c=document.createElement('canvas');c.width=256;c.height=512;const g=c.getContext('2d'),r=rngOf(21);g.fillStyle='#eef2f5';g.fillRect(0,0,256,512);
 for(let i=0;i<5000;i++){const v=205+r()*50|0;g.fillStyle=`rgba(${v},${v+2},${v+5},.5)`;const s=1+r()*3;g.fillRect(r()*256,r()*512,s,s)}
 for(const x of[52,98,158,204]){const q=g.createLinearGradient(x-19,0,x+19,0);q.addColorStop(0,'rgba(150,166,180,0)');q.addColorStop(.5,'rgba(150,166,180,.62)');q.addColorStop(1,'rgba(150,166,180,0)');g.fillStyle=q;g.fillRect(x-19,0,38,512);for(let y=0;y<512;y+=8){g.fillStyle='rgba(120,138,154,.2)';g.fillRect(x-10,y,20,3)}}
 for(let i=0;i<90;i++){g.fillStyle='rgba(120,108,96,.5)';g.fillRect(r()*256,r()*512,2,2)}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
function roadTex(){
 const c=document.createElement('canvas');c.width=256;c.height=512;const g=c.getContext('2d'),r=rngOf(8);g.fillStyle='#b9b4ac';g.fillRect(0,0,256,512);
 for(let i=0;i<9000;i++){const v=120+r()*110|0;g.fillStyle=`rgba(${v},${v-6},${v-14},.45)`;const s=1+r()*2;g.fillRect(r()*256,r()*512,s,s)}
 const band=(x,w,s)=>{const q=g.createLinearGradient(x-w,0,x+w,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.5,s);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-w,0,2*w,512)};
 for(const x of[52,98,158,204]){band(x,20,'rgba(225,221,212,.55)');for(let y=0;y<512;y+=8){g.fillStyle='rgba(70,62,56,.16)';g.fillRect(x-10,y,20,3)}}
 for(const[x,w]of[[0,26],[230,26]]){g.fillStyle='rgba(74,58,46,.5)';g.fillRect(x,0,w,512);for(let i=0;i<150;i++){g.fillStyle=r()<.6?'rgba(52,40,32,.5)':'rgba(150,132,114,.5)';g.beginPath();g.ellipse(x+r()*w,r()*512,2+r()*5,1.5+r()*3,r()*3,0,7);g.fill()}}
 for(const x of[128])band(x,16,'rgba(92,82,74,.5)');
 for(let i=0;i<260;i++){const e=r();const x=e<.4?r()*22:e<.8?256-r()*22:128+(r()-.5)*24;g.fillStyle=r()<.5?'#8c857c':'#d9d4cb';const s=1.5+r()*3.5;g.beginPath();g.ellipse(x,r()*512,s,s*.8,r()*3,0,7);g.fill()}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}

/* ---------- Scène ---------- */
const cv=$('c'),R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio||1,1.6));
const cam=new T.PerspectiveCamera(60,1,.12,1500),rTex=roadTex(),sTex=snowTex();
const MODS=[makeTruck,makeGros,makeNez],faits=[],truck={},modele=()=>{const i=MODS[save.mod]?save.mod:0,o=truck.g;faits[i]=faits[i]||MODS[i](true);if(o===faits[i].g)return;if(o){faits[i].g.refl.map=o.refl.map;faits[i].g.refl.opacity=o.refl.opacity;faits[i].g.refl.needsUpdate=true;faits[i].g.halo.visible=o.halo.visible;if(o.parent)o.parent.remove(o)}Object.assign(truck,faits[i])};modele();
const trailer=makeTrailer(true),mypick=makePickup(0x17181c);truckReady(truck);
const SKY={};
const MODS2=[makeNez,makeTruck,makeGros];
/* Dans le bois, y a pas deux trucks pareils : modèle, couleur, lumières, trailer, voyage et moteur changent */
const COUL=[0x7d1f1a,0x2c4560,0xa3161b,0xe8e6df,0x17181c,0x1f5a38,0xd9a21b,0x5b2a6e,0xc85a1e,0x3b7fa8,0x6d7278,0x4a2a1a],LUM=[0xffa42e,0xffa42e,0x2440ff,0xff2a18,0x35d06a,0xfff4da,0xc04cff],BASE=[0x7d1f1a,0x2c4560,0xa3161b];
let sac=[];
function autre(r,own,ld,sceau){
 if(!sac.length)sac=COUL.map(c=>[r(),c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const m=r()*3|0,t=MODS2[m](false),tr=makeTrailer(false),g=new T.Group(),c=sac.pop(),lu=glow(LUM[r()*LUM.length|0]);own.push(lu);g.add(t.g,tr.g);if(window.SAT)SAT.pose(t,m);
 t.g.traverse(o=>{if(o.material&&o.material.isMeshPhongMaterial&&!o.material.vertexColors&&BASE.includes(o.material.color.getHex()))o.material.color.setHex(c);if(o.isInstancedMesh||o.material===amberM)o.material=lu});
 const tc=r()<.35?c:COUL[r()*COUL.length|0];tr.g.traverse(o=>{if(o.material&&o.material.isMeshLambertMaterial&&o.material.color.getHex()===0x8a2420)o.material.color.setHex(tc);if(o.material===amberM)o.material=lu});
 if(ld){const n=LOGS*(.82+r()*.18)|0,b=.82+r()*.4,q=new T.InstancedMesh(trailer.inst.geometry,trailer.inst.material,n);q.frustumCulled=false;for(let k=0;k<n;k++){q.setMatrixAt(k,trailer.mats[k]);trailer.inst.getColorAt(k,col);if(sceau&&(k*7)%5<3)col.setRGB(1.5,1.75,2.1);else col.multiplyScalar(b);q.setColorAt(k,col)}tr.g.add(q);own.push(q)}
 return{g,tune:r()*3|0,ure:r()<.3}}
/* La niveleuse : elle gratte le chemin pour toujours. Dessin à nous, sans marque */
function makeNiv(own){
 const g=new T.Group(),j='#e0a01c',n='#1c1c1f',a='#8f9296',P=[
  bx(1.1,.85,2.5,j,0,1.55,2.3),bx(1.14,.1,2.3,n,0,2.0,2.3),bx(.9,.6,.08,n,0,1.55,3.58),cy(.07,.07,.9,8,n,.35,2.4,2.2),
  bx(.42,.42,4.6,j,0,1.95,-2.1,-.05),bx(.5,.7,.5,j,0,1.65,-4.5),bx(1.9,.2,.24,n,0,.72,-4.5),bx(1.5,.5,.12,j,0,1.25,-4.95),
  bx(1.45,.7,1.35,j,0,1.6,.35),bx(1.5,.1,1.5,n,0,3.12,.35),bx(.1,1.2,.1,n,-.68,2.5,-.28),bx(.1,1.2,.1,n,.68,2.5,-.28),bx(.1,1.2,.1,n,-.68,2.5,.98),bx(.1,1.2,.1,n,.68,2.5,.98),
  cy(.7,.7,.12,18,n,0,.95,-1.7),bx(.14,.8,.14,a,-.5,1.45,-1.7,0,0,.25),bx(.14,.8,.14,a,.5,1.45,-1.7,0,0,-.25),bx(3.7,.58,.09,a,0,.36,-1.7,0,.5,0),bx(3.7,.08,.12,'#d9dbdd',0,.08,-1.7,0,.5,0),
  bx(.5,.95,.3,'#c9b38f',0,2.15,.6),bx(.26,.28,.26,'#e2b79a',0,2.75,.55),bx(.3,.12,.32,'#e8791e',0,2.93,.55)];
 for(const z of[1.35,2.95,-4.5])for(const s of[-1,1])P.push([wheelG.clone(),'#1c1b1b',s*.98,.62,z]);
 const geo=merge(P),gm=new T.Mesh(new T.BoxGeometry(1.34,1.05,1.2),new T.MeshPhongMaterial({color:0x9fc4d6,transparent:true,opacity:.28,shininess:120}));gm.position.set(0,2.52,.35);const nm=lam();own.push(geo,gm.geometry,gm.material,nm);g.add(new T.Mesh(geo,nm),gm);
 const gy=new T.Mesh(new T.CylinderGeometry(.13,.16,.24,10),glow(0xffa42e));gy.position.set(0,3.3,.35);own.push(gy.geometry,gy.material);g.add(gy,dots([[-.5,1.45,3.62],[.5,1.45,3.62]],redM,.12),dots([[-.5,2.95,-.45],[.5,2.95,-.45]],whiteM,.12));g.gyro=gy;return g}
function disposeWorld(){if(!W)return;W.scene.remove(pelle,truck.g,trailer.g,mypick.g,...fall.map(f=>f.m),...dust.map(d=>d.m),...nuee.map(d=>d.m));W.own.forEach(o=>o.dispose());W=null}
const fall=[...Array(18)].map(()=>{const m=new T.Mesh(trailer.inst.geometry,trailer.inst.material);m.visible=false;return{m,on:0,v:new T.Vector3()}});
const nuee=[...Array(120)].map(()=>{const m=new T.Sprite(new T.SpriteMaterial({map:smoothTex,transparent:true,depthWrite:false,opacity:0}));m.visible=false;return{m,t:9,L:1,v:new T.Vector3()}});
const dust=[...Array(26)].map(()=>{const m=new T.Sprite(new T.SpriteMaterial({map:smoothTex,transparent:true,depthWrite:false,opacity:0}));m.visible=false;return{m,t:9,v:new T.Vector3()}});
function build(ci){
 {const c=CH[ci],h=Math.random();c.pch=window.PCH!=null?PCH:c.v!==CAMION||c.al||c.mont||c.pts||/^[fg]/.test(ci)||h<.34?0:h<.64?.047:-.055}
 disposeWorld();const c=CH[ci],A=c.mor?Object.assign({},AMB[c.sky],{road:c.wet?'#7d6248':'#b39a7c'}):c.bru?Object.assign({},AMB[c.sky],{moss:['#2f2c27','#4a4632']}):AMB[c.sky],w=makeWorldPath(c),sc=new T.Scene(),own=[],r=rngOf(c.seed||77+ci);
 w.scene=sc;w.own=own;w.solid=new Map();w.tiles=[];w.ents=[];w.A=A;
 sc.fog=new T.Fog(A.fog,A.n,A.f);sc.background=new T.Color(A.fog);
 const dome=new T.Mesh(new T.SphereGeometry(1000,40,20),new T.MeshBasicMaterial({map:SKY[c.sky]=SKY[c.sky]||skyTex(c.sky),side:T.BackSide,fog:false,depthWrite:false}));dome.renderOrder=-1;sc.add(dome);w.dome=dome;truck.g.refl.map=SKY[c.sky];truck.g.refl.opacity=c.nuit?.1:c.snow===2||c.wet||c.sky===3?.22:.46;truck.g.refl.needsUpdate=true;own.push(dome.geometry);
 sc.add(new T.HemisphereLight(...A.hemi));const sun=new T.DirectionalLight(A.sun[0],A.sun[1]);sun.position.set(...A.sun[2]);sc.add(sun);
 const spot=new T.SpotLight(c.nuit?0xeef6ff:0xf2f6ff,A.spot,150,.62,.75,1);sc.add(spot,spot.target);w.spot=spot;w.fill=null;if(c.v===CAMION&&(c.nuit||c.car)){w.rec=new T.PointLight(0xf2f7ff,0,34,1.2);sc.add(w.rec)}
 if(c.nuit){w.fill=new T.PointLight(0xff5a1e,.55,7,1);sc.add(w.fill);if(c.v===CAMION){w.trav=new T.PointLight(0xe4ffe2,1.15,15,1.2);sc.add(w.trav);}}
 {const so=c.nuit?2.6:[0,5,8].includes(c.sky)?1.5:0;truck.g.halo.visible=so>0;if(so&&c.v===CAMION){w.led=new T.PointLight(new T.Color(save.led),so,13,1.1);w.rouge=new T.PointLight(0xff2a10,so*.6,8,1.2);sc.add(w.led,w.rouge)}}
 if(window.NORD)NORD.plan(w);if(window.PIT&&!w.rel&&!c.feu)PIT.plan(w);if(window.ROULES)ROULES.plan(w);
 // terrain
 const TS=48,CS=c.main?4:3.2,keys=new Set(),RD=c.nuit?72:88;
 for(let i=0;i<w.p.length;i+=6){const q=w.p[i];for(let a=Math.floor((q.x-RD)/TS);a<=Math.floor((q.x+RD)/TS);a++)for(let b=Math.floor((q.z-RD)/TS);b<=Math.floor((q.z+RD)/TS);b++)keys.add(a+','+b)}
 const BG=(m,f)=>window.BEAU?BEAU.grain(m,f):m,tm=BG(ph({shininess:4,specular:0x0a0a0a})),vm=lam({flatShading:true}),n=Math.round(TS/CS),c1=new T.Color(A.moss[0]),c2=new T.Color(A.moss[1]),cg=new T.Color(c.snow?'#e4e9ee':'#6d655b'),o=new T.Object3D();own.push(tm,vm);
 const solidAdd=(x,z,rr,rock)=>{const k=Math.floor(x/12)*4096+Math.floor(z/12);let a=w.solid.get(k);const e={x,z,r:rr,rock};a?a.push(e):w.solid.set(k,[e])};
 for(const key of keys){const[a,b]=key.split(',').map(Number),x0=a*TS,z0=b*TS,P=[],C=[],I=[];let mnd=99;
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=x0+i*TS/n,z=z0+j*TS/n;P.push(x-x0,groundH(w,x,z,true),z-z0);const q=near(w,x,z,w.te?40:12),d=q?Math.min(Math.abs(q.d),c.half+Math.max(0,distT(w,q.s,q.d))):99;mnd=Math.min(mnd,d);col.copy(c1).lerp(c2,clamp(.5+noise(x*2.3,z*2.3)*.8,0,1)).lerp(cg,(1-ss((d-c.half-1.5)/5))*.8);C.push(col.r,col.g,col.b)}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=j*(n+1)+i;I.push(v,v+n+1,v+1,v+1,v+n+1,v+n+2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();own.push(g);
  const m=new T.Mesh(g,tm);m.position.set(x0,0,z0);sc.add(m);
  // arbres
  const cut=noise(x0*.33+9,z0*.4)>(c.fau===2?-9:c.fau?-.12:.24),L={spruce:[],larch:[],birch:[],bush:[],slash:[],snag:[],rock:[]};
  const want=c.bru?[['spruce',2],['larch',0],['birch',0],['bush',14],['slash',14],['snag',52],['rock',12]]:c.bou?[['spruce',4],['larch',2],['birch',cut?4:52],['bush',34],['slash',cut?26:4],['snag',4],['rock',7]]:c.pla?[['spruce',100],['larch',0],['birch',1],['bush',12],['slash',2],['snag',0],['rock',4]]:c.fau===2?[['spruce',2],['larch',0],['birch',1],['bush',40],['slash',36],['snag',4],['rock',16]]:[['spruce',cut?5:c.trail?46:40],['larch',c.sky===0?8:1],['birch',cut?2:c.trail&&c.snow?34:c.birch?16:4],['bush',34],['slash',cut?26:3],['snag',cut?5:3],['rock',8]];
  for(const[t,cnt]of want)for(let i=0;i<cnt;i++){const pl=c.pla&&t==='spruce',x=pl?x0+(i%10+.5)*4.8+(r()-.5)*.5:x0+r()*TS,z=pl?z0+((i/10|0)+.5)*4.8+(r()-.5)*.4:z0+r()*TS,q=near(w,x,z,24),d=q?Math.abs(q.d):99,low=t==='bush'||t==='slash'||t==='rock';
   if(w.moul){const Q=near(w,x,z,56);if(Q&&Q.s>c.L+1&&Math.abs(Q.d)<hAt(w,Q.s)+3)continue}if(d<(q&&(c.rond||c.large)?hAt(w,q.s):c.half)+(low?1.7:c.main?6:2.6)+r()*(low?.8:2))continue;if(q&&c.car&&distL(w,q.s,q.d)<(low?1:3))continue;if(q&&w.rou&&w.rou.length&&ROULES.ote(w,q,t)||c.eq&&q&&EQUIPE.ote(w,q)||q&&w.pit&&PIT.dans(w,q,low?0:3)||q&&w.rel&&NORD.dans(w,q))continue;if(q&&q.s<34&&d<16&&!low&&!w.te)continue;if(w.te){const Q=near(w,x,z,46);if(Q&&(distT(w,Q.s,Q.d)<(low?1.2:3)||!c.sortie&&!low&&Q.s>w.te.s+3&&Q.s<w.te.s+75&&Math.abs(Q.d)<19))continue}
   const s=t==='rock'?.25+r()*.6:t==='bush'?.6+r()*1.1:pl?.34+r()*.09:.62+r()*.62;L[t].push([x,groundH(w,x,z)-.15,z,s,r()*7]);if(!low&&d<c.half+12)solidAdd(x,z,.3)}
  const G=c.trail&&c.snow?Object.assign({},HIV1,{spruce:HIV.spruceN}):c.snow===1?HIV1:c.snow?HIV:{spruce:spruceG,larch:larchG,birch:birchG,bush:bushG,slash:slashG,snag:snagG,rock:rockG},ms=[m];
  for(const t in L){const l=L[t];if(!l.length)continue;const im=new T.InstancedMesh(G[t],vm,l.length);im.frustumCulled=false;l.forEach(([x,y,z,s,ry],i)=>{o.position.set(x,y,z);o.rotation.set(0,ry,0);const sl=t==='spruce'?s*(.62+((i*37)%10)/22):s;o.scale.set(sl,s,sl);o.updateMatrix();im.setMatrixAt(i,o.matrix)});sc.add(im);ms.push(im);own.push(im)}
  w.tiles.push({x:x0+TS/2,z:z0+TS/2,ms})}
 if(window.ROULES)ROULES.batir(w,sc,own,vm,solidAdd);
 // chemin
 const rm=BG(new T.MeshPhongMaterial({map:c.snow?sTex:rTex,color:A.road,shininess:6,specular:0x111111}),.5),H=c.half,X=[[-H-2,-1.05,-.12],[-H,.02,.0],[-H*.5,crown(H,H*.5),.25],[0,crown(H,0),.5],[H*.5,crown(H,H*.5),.75],[H,.02,1],[H+2,-1.05,1.12]];own.push(rm);
 for(let s0=0;s0<w.p.length-1;s0+=40){const P=[],U=[],I=[],e=Math.min(s0+40,w.p.length-1);for(let i=s0;i<=e;i++){const q=w.p[i],cs=Math.cos(q.h),sn=Math.sin(q.h);for(const[d0,y,u]of X){const d=d0+Math.sign(d0)*(w.hv[i]-H)*Math.min(1,Math.abs(d0)/H),dd=d+(Math.abs(d)>=H?noise(q.s*3,d*9)*.25:0);P.push(q.x+cs*dd,q.y+y,q.z+sn*dd);U.push(u,q.s/11)}}
  for(let i=0;i<e-s0;i++)for(let k=0;k<6;k++){const v=i*7+k;I.push(v,v+1,v+7,v+1,v+8,v+7)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();own.push(g);const ter=c.sortie&&s0*c.step>=w.te.s-4;if(ter&&!w.terre){w.terre=BG(rm.clone());w.terre.color.multiply(new T.Color(c.snow?'#d9d4cc':'#c08a5c'));own.push(w.terre)}sc.add(new T.Mesh(g,ter?w.terre:rm))}
 // roches sur le bord
 const rk=[];const rock=(s,d,sz)=>{d+=Math.sign(d)*(hAt(w,s)-H);if(distT(w,s,d)<.8||c.car&&distL(w,s,d)<.6)return;const q=at(w,s,d);rk.push([q.x,groundH(w,q.x,q.z)-.1*sz,q.z,sz,r()*7]);if(sz>.5)solidAdd(q.x,q.z,sz*.75,1)};
 if(c.trail&&c.snow)for(let s=20;s<c.L;s+=1.5)for(const sd of[-1,1])if(r()<.75){const q=at(w,s+r(),sd*(hAt(w,s)+.6+r()*1.5));rk.push([q.x,q.y+.85+r()*.35,q.z,.16+r()*.34,r()*7])}
 for(let s=20;s<c.L;s+=c.sky===1?2.6:6)for(const sd of[-1,1])if(r()<.7)rock(s+r()*3,sd*(H+.9+r()*2.2),.14+r()*.3);
 if(c.gates)for(let s=95;s<c.L-40;s+=52+r()*46){const sd=r()<.5?-1:1;rock(s,sd*(H+.55),.72+r()*.25);if(r()<.6)rock(s+2,-sd*(H+.6),.7+r()*.25)}
 if(c.sky===1&&(c.pel||!c.al))for(let s=(c.pel||335)-85;s<(c.pel||335)+5;s+=2.3)for(let j=0;j<3;j++)rock(s+r()*2,-(H+2+r()*6),.4+r()*.8);
 {const im=new T.InstancedMesh(c.snow?HIV.rock:rockG,vm,rk.length);im.frustumCulled=false;rk.forEach(([x,y,z,s,ry],i)=>{o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);o.updateMatrix();im.setMatrixAt(i,o.matrix)});sc.add(im);own.push(im)}
 if(c.pel&&c.sortie){const g=new T.SphereGeometry(1,11,7,0,PI*2,0,PI/2),m=new T.MeshLambertMaterial({color:0x8d8272,flatShading:true});own.push(g,m);for(const[s,d,x,y]of[[352,-9.5,4,2.2],[372,-12,5,2.6],[430,9.8,4.4,2.4],[472,10.5,5,2.9],[486,-10.5,5.4,3],[498,-11.5,5,2.6]]){const q=at(w,s,d),k=new T.Mesh(g,m);k.position.set(q.x,groundH(w,q.x,q.z)-.3,q.z);k.scale.set(x*.9,y,x*1.1);k.rotation.y=-q.h+s;sc.add(k);solidAdd(q.x,q.z,x*.8,1)}}
 if(c.pel||c.sky===1&&!c.al){const q=at(w,c.pel||335,H+9+(c.pel?3:0)),d=makeDigger();d.position.set(q.x,groundH(w,q.x,q.z),q.z);d.rotation.y=-q.h+1.2;sc.add(d);solidAdd(q.x,q.z,2.5,1)}
 // pancartes de kilomètre
 for(let s=c.ech?c.L/10:250;s<c.L-5;s+=c.ech?c.L/10:250){const q=at(w,s,H+2.6),g=document.createElement('canvas');g.width=g.height=64;const k=g.getContext('2d');k.fillStyle='#f27a2a';k.fillRect(0,0,64,64);k.fillStyle='#160c06';k.font='700 38px "Barlow Condensed",sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText(((c.L-s)/1000*(c.ech||1)).toFixed(c.ech?0:1).replace('.',','),32,34);
  const t=new T.CanvasTexture(g),mt=new T.MeshLambertMaterial({map:t}),m=new T.Mesh(new T.BoxGeometry(.8,.8,.05),mt),po=new T.Mesh(new T.BoxGeometry(.08,2,.08),vmPost);m.position.set(q.x,q.y+1.9,q.z);m.rotation.y=-q.h;po.position.set(q.x,q.y+.7,q.z);sc.add(m,po);own.push(t,mt,m.geometry)}
 // piles de bois : départ et arrivée
 const lg=new T.CylinderGeometry(.2,.17,5.2,7);lg.rotateZ(PI/2);const ld=[];for(const[s,d,rows]of[[26,H+10,10],...(w.moul?[]:[[c.L+6,-H-9,12],[c.L+22,-H-9,12],[c.L+14,H+9,11]])]){const q=at(w,s,d);const gy=groundH(w,q.x,q.z);for(let j=0;j<rows;j++)for(let i=0;i<20-j;i++)ld.push([q.x+Math.sin(q.h)*((i-(20-j)/2)*.4),gy+.1+j*.34,q.z-Math.cos(q.h)*((i-(20-j)/2)*.4),-q.h+(r()-.5)*.07])}
 {const lm=new T.MeshLambertMaterial({color:0x8a6247}),im=new T.InstancedMesh(lg,lm,ld.length);im.frustumCulled=false;ld.forEach(([x,y,z,ry],i)=>{o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(1);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,col.setHSL(.06,.25,.5+r()*.45))});sc.add(im);own.push(im,lg,lm)}
 // arche d'arrivée
 if(!c.bout){const q=at(w,c.L,0),g=document.createElement('canvas');g.width=512;g.height=64;const k=g.getContext('2d');k.fillStyle='#f27a2a';k.fillRect(0,0,512,64);k.fillStyle='#160c06';k.font='700 48px "Barlow Condensed",sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText(w.moul?'LE MOULIN':c.film?'CHEMIN SECONDAIRE':c.main||c.rond?'COUR À BOIS':ci===1?'CHEMIN PRINCIPAL':'CAMP',256,35);
  const t=new T.CanvasTexture(g),G=new T.Group(),wd=H*2+3,mb=new T.MeshBasicMaterial({map:t}),b=new T.Mesh(new T.PlaneGeometry(Math.min(wd,9),Math.min(wd,9)/8),mb);b.position.set(0,5.9,.2);G.add(b);G.add(new T.Mesh(merge([cy(.22,.26,7,8,'#6b4b37',-wd/2,3,0),cy(.22,.26,7,8,'#6b4b37',wd/2,3,0),cy(.2,.2,wd+1.4,8,'#7a563f',0,6.6,0,0,0,PI/2)]),vm));G.position.set(q.x,q.y,q.z);G.rotation.y=-q.h;sc.add(G);own.push(t,mb)}
 if(c.main||c.mont){const cg=document.createElement('canvas');cg.width=64;cg.height=80;const k=cg.getContext('2d');k.fillStyle='#ffc21a';k.fillRect(0,0,64,80);k.strokeStyle='#15110c';k.lineWidth=13;for(const y of[4,42]){k.beginPath();k.moveTo(14,y);k.lineTo(46,y+18);k.lineTo(14,y+36);k.stroke()}const tx=new T.CanvasTexture(cg),mt=new T.MeshLambertMaterial({map:tx,side:T.DoubleSide}),ge=new T.PlaneGeometry(.75,.95),pl=[];own.push(tx,mt,ge);let last=-99;for(let i=40;i<w.p.length-40&&w.p[i].s<c.L-30;i++){const p=w.p[i];if(Math.abs(p.k)>1/175&&p.s-last>22&&!w.ponts.some(([a,b])=>p.s>a-8&&p.s<b+8)){last=p.s;pl.push([p.s,Math.sign(p.k)])}}
  if(pl.length){const im=new T.InstancedMesh(ge,mt,pl.length),ps=new T.InstancedMesh(new T.BoxGeometry(.08,1.9,.08),vmPost,pl.length);im.frustumCulled=ps.frustumCulled=false;pl.forEach(([s,g],i)=>{const q=at(w,s,-g*(H+3.1)),y=groundH(w,q.x,q.z);o.rotation.set(0,-q.h,0);o.scale.set(g,1,1);o.position.set(q.x,y+1.9,q.z);o.updateMatrix();im.setMatrixAt(i,o.matrix);o.scale.set(1,1,1);o.position.set(q.x,y+.7,q.z);o.updateMatrix();ps.setMatrixAt(i,o.matrix)});sc.add(im,ps);own.push(im,ps,ps.geometry)}}
 if(w.moul)MOUL.bati(w,sc,own,vm,solidAdd);
 // trous
 w.holes=[];const hm=new T.MeshBasicMaterial({map:smoothTex,color:0x2c2521,transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),hg=new T.PlaneGeometry(1.7,2.1);hg.rotateX(-PI/2);own.push(hm,hg);
 for(let s=160;s<c.L-60;s+=c.main?80+r()*100:c.sky===1?9+r()*26:70+r()*90){if(w.ponts.some(([a,b])=>s>a-12&&s<b+12)||c.snow&&r()<.55||w.niv&&s>w.niv[0]&&s<w.niv[1])continue;const d=(r()-.5)*(H*1.3),q=at(w,s,d),m=new T.Mesh(hg,hm);m.position.set(q.x,q.y+crown(H,d)+.03,q.z);m.rotation.order='YXZ';m.rotation.y=-q.h;m.rotation.x=q.p;sc.add(m);w.holes.push({s,d,m,hit:0})}
 // ponts : 30 km/h
 const sign=(s,d,l,bg,fg)=>{const q=at(w,s,d),g=document.createElement('canvas');g.width=64;g.height=80;const k=g.getContext('2d');k.fillStyle=bg;k.fillRect(0,0,64,80);k.strokeStyle=fg;k.lineWidth=4;k.strokeRect(4,4,56,72);k.fillStyle=fg;k.textAlign='center';l.forEach(([t,f,y])=>{k.font=`700 ${f}px "Barlow Condensed",sans-serif`;k.fillText(t,32,y,50)});const t=new T.CanvasTexture(g),mt=new T.MeshLambertMaterial({map:t}),m=new T.Mesh(new T.BoxGeometry(1.3,1.6,.05),mt),po=new T.Mesh(new T.BoxGeometry(.1,2.4,.1),vmPost),y=groundH(w,q.x,q.z);m.position.set(q.x,y+2.5,q.z);m.rotation.y=-q.h;po.position.set(q.x,y+1,q.z);sc.add(m,po);own.push(t,mt,m.geometry)};
 if(c.sortie)for(const k of[150,46]){const z=w.te.so-k;sign(z,hAt(w,z)+2.4,[['←',46,40],['SEC.',24,66]],'#f27a2a','#160c06')}
 if(c.main)sign(75,H+2.4,[['MAX',18,24],['70',44,66]],'#f4f1ea','#15110f');
 for(const a of w.parcs){sign(a-60,H+1.9,[['P',48,58]],'#1d5fae','#ffffff')}
 w.insp=w.a50!=null?[{s:w.a50,fait:0,a50:1}]:[];if(c.v===CAMION&&w.a50==null)for(const f of c.car?[.5]:c.main||c.rond||c.L>2200?[.4,.78]:[.55]){const O=c.rond&&w.parcs.length?w.parcs.slice():[];if(!O.length)for(let s=c.L*(f-(c.mont?.2:.13));s<c.L*(f+.13);s+=10)O.push(s);
  const ok=O.filter(s=>!w.ponts.some(([a,b])=>s>a-70&&s<b+70)&&!w.insp.some(q=>Math.abs(q.s-s)<350)),no=s=>Math.max(...[-20,0,20].map(k=>Math.abs(at(w,s+k,0).p)))*30+Math.abs(s/c.L-f)*2;if(!ok.length)continue;const s=ok.sort((a,b)=>no(a)-no(b))[0];if(Math.abs(at(w,s,0).p)>.045)continue;w.insp.push({s,fait:0});sign(s,H+2.1,[['ARRÊT',18,24],['TIRE',21,46],['ROUES',18,68]],'#e8791e','#15110f')}
 for(const[a,b]of w.ponts){sign(a-130,H+2.4,[['PONT',20,26],['30',44,68]],'#f4f1ea','#15110f');sign(a-8,H+1.6,[['PONT',20,26],['30',44,68]],'#f4f1ea','#15110f');
  const m=at(w,(a+b)/2,0),G=new T.Group(),P=[bx(H*2+1.4,.5,b-a+2,'#5a4636',0,-.36,0)];for(let z=-(b-a)/2;z<=(b-a)/2;z+=.62)P.push(bx(H*2+.5,.05,.52,z*10%3>1?'#8b715a':'#7c6450',0,.13,z));
  for(const s of[-1,1]){P.push(bx(.16,.22,b-a+1,'#b9b4aa',s*(H+.45),.95,0),bx(.3,.32,b-a+1,'#6a5341',s*(H+.4),.25,0));for(let z=-(b-a)/2;z<=(b-a)/2;z+=2.5)P.push(bx(.16,1.1,.16,'#4d3b2e',s*(H+.5),.5,z));for(const z of[-5,5])P.push(bx(.6,6,.6,'#4d3b2e',s*(H-1),-3.4,z))}
  const g=merge(P),me=new T.Mesh(g,vm);G.add(me);const wg=new T.PlaneGeometry(H*2+40,17);wg.rotateX(-PI/2);const wm=new T.MeshPhongMaterial({color:c.snow?0xc9d8e2:c.sky===0?0x3d3840:0x46565f,shininess:160,specular:c.sky===0?0x6b4a38:0x55636b,emissive:c.sky===0?0x1c1518:0x182025}),wa=new T.Mesh(wg,wm);G.add(wa);(w.eaux||(w.eaux=[])).push(wa);wa.position.y=-3.9;
  G.position.set(m.x,m.y,m.z);G.rotation.order='YXZ';G.rotation.set(0,-m.h,0);me.rotation.x=m.p;sc.add(G);own.push(g,wg,wm);
  for(let s=a;s<=b;s+=1.4)for(const e of[-1,1]){const q=at(w,s,e*(H+.55));solidAdd(q.x,q.z,.35,2)}}
 // bouette
 w.mud=[];w.lames=[];w.niv=c.main&&!c.rond&&!c.suit&&!c.mont&&!c.wet?[c.L*.2,c.L*.27]:null;if(c.wet||c.snow){for(let s=190;s<c.L-120;s+=85+r()*110){const e=s+26+r()*34;if(!w.ponts.some(([a,b])=>e>a-20&&s<b+20))w.mud.push([s,e])}
  const mm=new T.MeshPhongMaterial({color:c.snow?0x86a9bd:0x4a3626,shininess:c.snow?220:140,specular:c.snow?0xffffff:0xa9b6c0,transparent:true,opacity:c.snow?.62:.86,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});own.push(mm);
  for(const[a,b]of w.mud){const P=[],I=[];let n=0;for(let s=a;s<=b;s+=2,n++){const f=Math.sin((s-a)/(b-a)*PI)**.4;for(const e of[-1,-.5,0,.5,1]){const d=e*(H*.93)*f+noise(s*4,e*7)*.5*f,q=at(w,s,d);P.push(q.x,q.y+crown(H,d)+.02,q.z)}}for(let i=0;i<n-1;i++)for(let k=0;k<4;k++){const v=i*5+k;I.push(v,v+1,v+5,v+1,v+6,v+5)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();own.push(g);sc.add(new T.Mesh(g,mm))}
  if(c.snow){const bm=BG(new T.MeshPhongMaterial({color:0xf2f6fa,shininess:8,specular:0x111418,flatShading:true}));own.push(bm);const on=s=>w.ponts.some(([a,b])=>s>a-5&&s<b+5);
   for(const e of[-1,1])for(let s0=0;s0<w.p.length-1;s0+=40){const P=[],I=[],m=Math.min(40,w.p.length-1-s0);for(let i=0;i<=m;i++){const s=(s0+i)*c.step,z=on(s)||w.rel&&e>0&&Math.abs(s-w.rel.s)<34||w.pit&&w.pit.sd===e&&Math.abs(s-w.pit.s-10)<7||distT(w,s,e*(H+1))<1||c.car&&loupe(w,s,-4)?0:1,k=(1+noise(s*2.1,e*40)*.45)*(c.trail?1.45:1),dh=hAt(w,s)-H;for(const[d00,y]of[[H-.35,0],[H+.6,.75*k],[H+1.5,.95*k],[H+3.2,-.7]]){const d=d00+dh,q=at(w,s,e*(d+(z?noise(s*3,d*8)*.25:0)));P.push(q.x,q.y+(z?y:-2),q.z)}}
    for(let i=0;i<m;i++)for(let k=0;k<3;k++){const v=i*4+k;e>0?I.push(v,v+1,v+4,v+1,v+5,v+4):I.push(v,v+4,v+1,v+1,v+4,v+5)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();own.push(g);sc.add(new T.Mesh(g,bm))}
   if(c.snow===2){const lg2=new T.SphereGeometry(1,12,6,0,PI*2,0,PI/2);own.push(lg2);for(let s=170;s<c.L-90;s+=65+r()*80){if(on(s)||w.niv&&s>w.niv[0]&&s<w.niv[1])continue;const e=r()<.6?1:-1,d=e*(1.9+r()*1.6),q=at(w,s,d),m=new T.Mesh(lg2,bm);m.position.set(q.x,q.y+.02,q.z);m.scale.set(2.5+r()*.8,.42,3+r()*2.5);m.rotation.y=-q.h+(r()-.5)*.6;sc.add(m);w.lames.push({m,s,d,r:m.scale.z,w:m.scale.x,hit:0})}}
   const N=c.snow===2?3200:c.flo||260,a=new Float32Array(N*3);for(let i=0;i<N*3;i+=3){a[i]=(r()-.5)*36;a[i+1]=r()*18-7;a[i+2]=(r()-.5)*36}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const pm=new T.PointsMaterial({map:smoothTex,color:0xffffff,size:c.snow===2?.17:c.flo?.1:.07,transparent:true,opacity:c.snow===2?.95:c.flo?.8:c.nuit?.45:.8,depthWrite:false,fog:false}),f=new T.Points(g,pm);f.frustumCulled=false;sc.add(f);w.flocons=f;own.push(g,pm)}
  if(c.wet){const RN=420,ra=new Float32Array(RN*6);for(let i=0;i<RN;i++){const x=(r()-.5)*34,y=r()*18-6,z=(r()-.5)*34;ra.set([x,y,z,x+.05,y+.65,z],i*6)}const rg=new T.BufferGeometry();rg.setAttribute('position',new T.BufferAttribute(ra,3));const rm2=new T.LineBasicMaterial({color:0xc3d0da,transparent:true,opacity:.38}),rn=new T.LineSegments(rg,rm2);rn.frustumCulled=false;sc.add(rn);w.rain=rn;own.push(rg,rm2)}}
 // planche à laver
 w.wash=[];for(let s=110+r()*60;s<c.L-80;s+=c.sky===1?95+r()*70:c.snow?700:c.main?330+r()*200:190+r()*150)w.wash.push([s,s+28+r()*(c.main?45:34)]);
 {const l=[];for(const[a,b]of w.wash)for(let s=a;s<b;s+=1.15)l.push(s);const g=new T.PlaneGeometry(1,.42);g.rotateX(-PI/2);const m=new T.MeshBasicMaterial({color:0x2c2521,transparent:true,opacity:.3,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),im=new T.InstancedMesh(g,m,Math.max(1,l.length));im.frustumCulled=false;o.rotation.order='YXZ';l.forEach((s,i)=>{const q=at(w,s,0);o.position.set(q.x,q.y+crown(H,0)+.015,q.z);o.rotation.set(q.p,-q.h,0);o.scale.set(hAt(w,s)*1.75,1,1);o.updateMatrix();im.setMatrixAt(i,o.matrix)});o.rotation.order='XYZ';sc.add(im);own.push(g,m,im)}
 // rencontres (chemin principal seulement) et orignaux. Les chargés vont tous au même moulin : ceux d'en face sont vides
 const ent=(kind,s,g,o)=>{g.visible=false;sc.add(g);w.ents.push(Object.assign({kind,s0:s,s,d:0,on:0,done:0,g},o))};
 if(c.main&&c.tf!==0){const cs=[0x23262b,0x7b1d1a,0xd9d9d6,0x2c4560,0x3c5a3a,0x8a8d90,0xb5651d];let i=0;for(let s=330;s<c.L-120;s+=235+r()*90,i++){if(i%3===2||c.snow===1&&i%2){const ld=!!c.film,x=autre(r,own,ld,c.snow),g=x.g;ent('truck',s,g,{tune:x.tune,ure:x.ure,v:(ld?12:14)+x.tune*1.1,d:-2.7,hw:ld?1.85:1.35,f:6.8,b:13,ld})}else ent('pick',s,makePickup(cs[i%7]).g,{v:19,d:-2.4,hog:r()<.5,hw:1,f:2.9,b:2.9})}}
 if(w.niv)ent('niv',w.niv[1],makeNiv(own),{hw:1.75,f:4.2,b:5.2,dd:.9,u:0});
 if(window.CHASSE)CHASSE.batir(w,ent,r);
 if(c.rond&&c.tf!==0)(c.car?[.4,.6,.78,.94].map(f=>f*c.L|0):c.al?[.32,.55,.78,.95].map(f=>f*c.L|0):[950,1650,2400,3050]).forEach((s,i)=>{const ld=false,x=autre(r,own,ld,c.snow),g=x.g;ent('truck',s,g,{rond:1,poli:i===1||i===2,hw:ld?1.85:1.45,f:6.8,b:13,ld,u:8,tune:x.tune,ure:x.ure})});
 if(ci!==1&&!c.rond)for(const f of c.main?[.42,.78]:[.5]){const m=new T.Mesh(mooseG,vm);ent('moose',c.L*f,m,{d:H*.2,hw:.9,f:.9,b:.9})}
 if(c.suit||c.wet&&c.main&&!c.rond&&!c.stu){const x=autre(r,own,1,c.snow),g=x.g;ent('devant',120,g,{dd:c.main?2.7:0,hw:1.8,f:13.4,b:6.9})}
 if(c.car){const lm=rm.clone(),mg=new T.SphereGeometry(1,8,5,0,PI*2,0,PI/2),mm3=new T.MeshLambertMaterial({color:c.snow?0xe9eef4:0x56462f,flatShading:true});lm.side=T.DoubleSide;own.push(lm,mg,mm3);
  for(const a of w.parcs)for(const e of[-1,1]){const P=[],U=[],I=[],nu=36,nb=4;for(let i=0;i<=nu;i++){const u=-LL+3+(2*LL-6)*i/nu,q0=at(w,a+u,0);for(let j=0;j<=nb;j++){const v=j/nb*2-1,d=Math.max(H-.7,lc(u)+v*(LW+.25)),q=at(w,a+u,e*d);P.push(q.x,q0.y+.05-(Math.abs(v)===1&&d>H?.12:0),q.z);U.push(.5+v*.5,(a+u)/11)}}
   for(let i=0;i<nu;i++)for(let j=0;j<nb;j++){const v=i*(nb+1)+j;e>0?I.push(v,v+1,v+nb+1,v+1,v+nb+2,v+nb+1):I.push(v,v+nb+1,v+1,v+1,v+nb+1,v+nb+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
   own.push(g);sc.add(new T.Mesh(g,lm));
   // l'îlot dans le milieu de la crevette
   for(const u of[-9,-3,3,9]){const w0=lc(u)-LW-H;if(w0<1)continue;const q=at(w,a+u,e*(H+w0/2)),m=new T.Mesh(mg,mm3);m.position.set(q.x,q.y-.3,q.z);m.scale.set(w0*.42,.75+r()*.35,2.6);m.rotation.y=-q.h;sc.add(m)}}}
 if(w.te){const t=w.te,P=[],U=[],I=[],na=26,nb=8,y0=at(w,t.s,0).y;
  for(let i=0;i<=na;i++){const a=-1.2+(t.len+1.2)*i/na,f=Math.max(0,1-Math.max(0,a)/t.fl),wd=t.w+t.fl*.8*f*f+.35;for(let j=0;j<=nb;j++){const u=j/nb*2-1,q=at(w,t.s+u*wd,t.sd*(H+a));P.push(q.x,y0+.055-(Math.abs(u)===1&&a>0?.12:0)-(i===na?.1:0),q.z);U.push(.5+u*.5,a/11)}}
  for(let i=0;i<na;i++)for(let j=0;j<nb;j++){const v=i*(nb+1)+j;t.sd>0?I.push(v,v+nb+1,v+1,v+1,v+nb+1,v+nb+2):I.push(v,v+1,v+nb+1,v+1,v+nb+2,v+nb+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const tm2=rm.clone();tm2.side=T.DoubleSide;own.push(g,tm2);sc.add(new T.Mesh(g,tm2));
  // buttes de terre : au bout du T pis au bout du chemin
  const bg=new T.SphereGeometry(1,9,6,0,PI*2,0,PI/2),bm2=new T.MeshLambertMaterial({color:c.snow?0xe9eef4:0x5a4636,flatShading:true});own.push(bg,bm2);const but=(s,d)=>{const q=at(w,s,d),m=new T.Mesh(bg,bm2);m.position.set(q.x,y0-.15,q.z);m.scale.set(1.5+r()*.6,.95+r()*.5,1.5+r()*.6);m.rotation.y=r()*6;sc.add(m);solidAdd(q.x,q.z,1.1,1)};
  for(let x=-t.w;x<=t.w+.1;x+=t.w/2)but(t.s+x,t.sd*(H+t.len+1.4));if(!c.sortie)for(let d=-H;d<=H+.1;d+=H/2)but(t.s-t.room,d)}
 if(c.car){const lg=new T.InstancedMesh(trailer.inst.geometry,trailer.inst.material,288);lg.frustumCulled=false;const o=new T.Object3D();let k=0;const S=-(w.te?w.te.sd:1);for(const s0 of[70,80,90,100])for(let j=0;j<6;j++)for(let i=0;i<12;i++){const p=at(w,s0+(i-(j%2)*.5)*.36+j*.16,S*13.4);o.position.set(p.x,groundH(w,p.x,p.z)+.2+j*.31,p.z);o.rotation.order='YXZ';o.rotation.set(0,-p.h+PI/2,0);o.updateMatrix();lg.setMatrixAt(k,o.matrix);trailer.inst.getColorAt(k,col);if(c.snow&&j===5)col.setRGB(1.5,1.75,2.1);lg.setColorAt(k++,col)}sc.add(lg);own.push(lg);sign(175,H+2,[['VIRÉE',19,30],['100 m',19,58]],'#e8791e','#15110f')}
 sc.add(...fall.map(f=>f.m),...dust.map(d=>d.m),...nuee.map(d=>d.m));dust.forEach(d=>d.m.material.color.set(A.road));
 W=w;W.ci=ci;{const h=Math.random();W.temp=window.TEMP!=null?TEMP:c.tmp!=null?c.tmp:c.snow?-12-h*16|0:c.wet?9+h*6|0:c.nuit?6+h*7|0:h<.45?25+h*9|0:9+h*14|0}if(window.CHEMIN)CHEMIN.batir();if(window.DETOUR)DETOUR.batir();if(window.CALO){CALO.morene();CALO.batir()}if(window.MONT)MONT.batir();if(window.SWING)SWING.batir();if(window.ARRET50)ARRET50.panneaux();if(window.PIT)PIT.batir();if(window.NORD)NORD.batir();if(window.FEU)FEU.batir();if(window.ATL)setTimeout(ATL.eclaire);return w}
const vmPost=new T.MeshLambertMaterial({color:0x6b5340});

/* ---------- État de la partie ---------- */
let P=null,V=null,mode='menu',camI=save.cam|0,shake=0,msgT=0;
const inp={st:0,stT:0,gaz:0,fr:0,kl:0,kr:0};
function say(t,d=1.7){if(window.CALO&&CALO.tait(t))return;const m=$('msg');m.textContent=t;m.classList.add('on');msgT=d}
/* ech : combien de vrais mètres vaut un mètre de jeu, pour les pancartes et la radio */
const kmTxt=s=>W.c.ech?''+Math.max(1,Math.round((W.c.L-s)/1000*W.c.ech)):Math.max(0,(W.c.L-s)/1000).toFixed(1).replace('.',',');let cbT=0;
let cbQ=null;
function cb(t,moi){const no=!moi&&cbQ&&window.RADIO?RADIO.numero(cbQ):0;if(!moi&&W&&W.c.car&&!P.arr&&window.CAR)CAR.VX.dit(t,no?RADIO.ton(no):1.12,1.12,0);const e=$('cb');e.textContent=(moi?'Toi : ':no?`Le ${no} : `:'CB : ')+t;e.classList.add('on');cbT=4.2;snd.cb()}
function annonce(){if(mode==='play'&&window.ANTENNE&&ANTENNE.mort())return;if(mode==='play'&&window.ATTENTE&&ATTENTE.averti())return;if(P&&P.clos){CLOS.dis();return}if(P&&P.pan&&P.pan.k===3){PANNE.infos();return}if(P&&P.vp&&P.vp.k===1&&!P.vp.ap){PRIS.clic();return}if(P&&P.rd&&!P.rde&&window.RECUL&&mode==='play'){RECUL.appel();return}if(P&&P.pris&&!P.pou&&window.COTE){COTE.appel();return}if(!P||mode!=='play'||P.over)return;if(P.arr){cb('10-4, j\'t\'écoute',1);return}const c=W.c;cb(V===CAMION?P.vire?`Vide au ${kmTxt(P.s)}, j'arrive à la pelle`:`Chargé au ${kmTxt(P.s)}, j'm'en viens`:`Pickup au ${kmTxt(P.s)}, j'm'en viens`,1);let n=0;for(const e of W.ents)if(e.kind!=='moose'&&e.kind!=='devant'&&!e.done&&!e.sourd&&e.s-P.s<520&&e.s>P.s){e.flee=1;n++}
 if(P.vire){clearTimeout(P.rep);P.rep=setTimeout(()=>{if(mode==='play'&&P.vire)CAR.boss('10-4. '+CAR.resume(),4.5)},1300);return}
 if(P.t-(P.appT??-99)>15)P.appN=(P.appN||0)+1;P.appT=P.t;
 if(c.car){const e=W.ents.filter(e=>e.rond&&!e.done&&!e.sourd&&e.s>P.s).sort((a,b)=>a.s-b.s)[0],o=P;if(e)setTimeout(()=>{if(P===o&&mode==='play'&&!P.over&&!e.done&&cbT<2.9){cbQ=e;cb(`10-4 ${window.RADIO?RADIO.moi():''}, chus vide au ${kmTxt(e.s)}`);cbQ=null}},1700);return}
 if(n&&!P.vire)setTimeout(()=>{if(mode==='play'&&!P.over)cb("10-4, j'me tasse")},1500)}
/* Le bois fait 110 000 livres. Fraîchement coupé ou gorgé d'eau, il pèse plus. Camion et trailer vides : 47 800 livres. */
const TARE=47800,LIMP=172000,amendeDe=ex=>{const t=Math.floor(ex/2204.6);return 2*(300+(t>10?100:75)*Math.max(1,t))},bois=c=>+(c.wet?1.12+Math.random()*.08:c.snow?1+Math.random()*.1:.975+Math.random()*.1).toFixed(3),livres=()=>Math.round(P.logs*191*P.m/100)*100,espace=v=>v.toLocaleString('fr-CA');
const sorte=()=>P.m>1.11?'du sapin gorgé d\'eau':P.m>1.03?'du bois frais coupé':'du bois sec';
function reset(){
 const c=W.c;V=c.v;const q=at(W,22,c.main?2.6:0);
 W.scene.remove(pelle);$('bclos').hidden=$('bchn').hidden=$('bpou').hidden=$('bpn').hidden=$('bpn2').hidden=$('brd').hidden=$('batt').hidden=$('bblo').hidden=$('bpan').hidden=$('bpan2').hidden=$('balt').hidden=$('bniv').hidden=$('bsab').hidden=$('bant').hidden=true;pelle.scale.setScalar(1);$('bsaute').textContent='Saute le chargement';if(W.moul)MOUL.affiche('STOP');$('bpiv').hidden=$('brec').hidden=$('bvire').hidden=$('bsaute').hidden=$('binsp').hidden=$('bfil').hidden=$('bassez').hidden=true;W.insp.forEach(o=>o.fait=o.dit=0);P={roue:c.v===CAMION?Math.min(.55,(save.roue||0)+Math.random()*.28):0,ins:0,oubli:0,wob:0,ax:1,bq:2,log0:LOGS,amende:0,fil:c.v===CAMION&&Math.random()<.04?c.L*(.25+Math.random()*.5):0,mort:0,pb:0,cc:0,m:c.v===CAMION?bois(c):1,ch:null,x:q.x,z:q.z,H:q.h,v:0,Ht:q.h,s:22,d:0,gear:save.easy?1:0,hi:false,clu:0,dents:0,air:1,bst:0,inf:[],susp:0,neu:0,spd:0,wt:0,grip:1,flo:0,vib:0,hv:0,sh:0,rpm:.3,st:0,tilt:0,tv:0,kL:0,kR:0,over:0,heat:0,logs:LOGS,lose:0,hold:true,t:0,run:false,hits:0,meets:0,cool:0,stall:0,q:null,y:q.y,pitch:q.p,roll:0,yaw:0,ay:0,offT:0,bump:0,spin:0,hint:0};
 window.PNEU&&PNEU.debut();window.PANNE&&PANNE.debut();window.ALTER&&ALTER.debut();window.CHEMIN&&CHEMIN.debut();window.GEL&&GEL.debut();window.ANTENNE&&ANTENNE.debut();window.ARRET50&&ARRET50.debut();window.PLEIN&&PLEIN.debut();window.VIE&&VIE.debut();if(W.c.nord)NORD.debut();if(W.c.feu||W.c.fum)FEU.debut();
 inp.st=inp.stT=inp.gaz=inp.fr=0;inp.clu=0;K.held=false;inp.jk=V===CAMION?3:0;inp.ai=0;window.jacB&&jacB();
 const isT=V===CAMION;W.scene.remove(truck.g,trailer.g,mypick.g);if(isT)W.scene.add(truck.g,trailer.g);else W.scene.add(mypick.g);
 trailer.mats.forEach((m,i)=>trailer.inst.setMatrixAt(i,m));trailer.inst.instanceMatrix.needsUpdate=true;fall.forEach(f=>{f.on=0;f.m.visible=false});dust.forEach(d=>{d.t=9;d.m.visible=false});nuee.forEach(d=>{d.t=9;d.no=0;d.m.visible=false});
 W.ents.forEach(e=>{e.at1=e.at2=e.no=e.spl=e.conc=0;e.vu=e.dem=e.fr=e.fd=e.cl=0;e.tp=e.bl=e.met=e.cbT=0;if(e.rond&&e.poli0===undefined)e.poli0=e.poli;e.poli=e.poli0;e.on=e.done=0;e.s=e.s0;e.g.visible=false;e.flee=0;e.cb=0;e.u=7;e.dit=0;if(e.kind==='devant')e.d=e.dd;else if(e.kind==='moose')e.d=c.half*.2;else if(e.rond){e.d=0;e.u=8}else if(e.kind==='chas')CHASSE.pose(e);else e.d=e.kind==='truck'?-2.7:e.hog?-1:-2.4});for(const h of[...W.holes,...W.lames]){h.hit=0;h.m.visible=true}if(W.niv){W.niv[1]=c.L*.27;W.ents.forEach(e=>{if(e.kind==='niv'){e.d=e.dd;e.u=0;e.flee=e.ok=e.dit=e.rap=0}})}
 $('rng').hidden=!isT;$('bbq').hidden=!isT;window.bqB&&bqB();axB();$('lb').hidden=!isT;hudStatic();drawStick();knob()}
function loseLogs(n,vx=0){
 n=Math.min(n*3,P.logs);const m=new T.Matrix4(),z=new T.Matrix4().makeScale(0,0,0);trailer.g.updateMatrixWorld();
 for(let i=0;i<n;i++){const O=P.ord||logOrder,id=O[O.length-P.logs][0];P.logs--;trailer.inst.setMatrixAt(id,z);const f=fall.find(f=>!f.on)||fall[0];m.multiplyMatrices(trailer.g.matrixWorld,trailer.mats[id]);m.decompose(f.m.position,f.m.quaternion,f.m.scale);f.on=6;f.m.visible=true;const sd=vx||((i%2)*2-1);f.v.set(Math.cos(P.Ht)*sd*(1.8+i*.15)+Math.sin(P.Ht)*P.v*.7,1.2+Math.random(),Math.sin(P.Ht)*sd*(1.8+i*.15)-Math.cos(P.Ht)*P.v*.7);f.w=(Math.random()-.5)*3}
 trailer.inst.instanceMatrix.needsUpdate=true}
/* ---------- Chargement : la pelle est en face, le bras passe par-dessus la cabine ---------- */
const pelle=(()=>{
 const G=new T.Group(),U=new T.Group(),y='#e09b22',k='#1f1f22',m=ph({shininess:50,specular:0x665544}),b1=new T.Group(),b2=new T.Group(),gr=new T.Group();
 const w=[bx(2.9,.5,5,k,0,1.05,0),bx(1.6,.5,1.6,'#2a2a2e',0,1.45,0)];for(const s of[-1,1])for(const z of[-1.7,1.7])w.push([wheelG.clone(),'#1c1b1b',s*1.5,.62,z],[wheelG.clone(),'#1c1b1b',s*1.12,.62,z]);G.add(new T.Mesh(merge(w),m));
 U.add(new T.Mesh(merge([bx(3,1.5,4.6,y,0,2.45,1.5),bx(3.04,.95,2,k,0,2.55,2.4),bx(3.1,.12,4.8,'#8d8f93',0,1.68,1.5),bx(2.6,1.1,.6,y,0,2.4,3.9),bx(.5,1.9,1.2,y,.55,2.9,-.9),bx(.5,1.9,1.2,y,-.35,2.9,-.9),bx(1.05,1.5,1.3,'#26333c',-1.05,4.1,-.6),bx(1.12,.08,1.4,k,-1.05,4.9,-.6),bx(1.1,.9,1.35,y,-1.05,2.95,-.6),
  bx(.06,1,.06,'#75787c',1.4,3.7,-.4),bx(.06,1,.06,'#75787c',1.4,3.7,1.4),bx(.06,1,.06,'#75787c',1.4,3.7,3.4),bx(.06,.06,3.9,'#75787c',1.4,4.2,1.5),bx(.06,.06,3.9,'#75787c',1.4,3.8,1.5),bx(2.8,.06,.06,'#75787c',0,4.2,3.5),bx(1,1.1,.9,'#5c6166',1.35,2.5,-1.35),bx(.7,.12,.02,'#d8b21c',.1,1.9,-1.52)]),m));
 const pq=new T.Mesh(new T.PlaneGeometry(.84,.52),new T.MeshPhongMaterial({map:doorT}));pq.position.set(1.35,2.6,-1.81);pq.rotation.y=PI;U.add(pq);U.add(dots([[1.1,2.12,-1.82],[1.6,2.12,-1.82],[-1.4,4.95,-1.2],[-.7,4.95,-1.2]],whiteM,.14),dots([[0,5.05,.2]],amberM,.2));
 const L1=12.6,L2=11.2;b1.position.set(.1,3.4,-.9);b1.add(new T.Mesh(merge([bx(.62,1.05,L1*.55,y,0,.22,-L1*.27),bx(.54,.8,L1*.5,y,0,.12,-L1*.75),cy(.13,.13,L1*.42,10,'#3a3c40',-.45,-.35,-L1*.24,PI/2+.05),cy(.13,.13,L1*.42,10,'#3a3c40',.45,-.35,-L1*.24,PI/2+.05)]),m));
 b2.position.set(0,0,-L1);b2.add(new T.Mesh(merge([bx(.46,.62,L2,y,0,0,-L2/2),cy(.1,.1,L2*.4,8,'#85888c',0,.5,-L2*.22,PI/2)]),m));b1.add(b2);U.add(b1);
 gr.add(new T.Mesh(merge([bx(.3,.6,.3,k,0,-.3,0),bx(1.5,.24,.7,'#4b4e53',0,-.7,0),bx(.12,1.1,.5,'#4b4e53',-.82,-1.2,0,0,0,.25),bx(.12,1.1,.5,'#4b4e53',.82,-1.2,0,0,0,-.25)]),m));
 const lg=[];for(let i=0;i<19;i++){const a=i<7?0:1,t=i*2.4,R=i?(i<7?.33:.6):0;lg.push(cy(.165,.15,4.3,7,i%2?'#8d7055':'#a48566',Math.cos(t)*R*1.15,-1.35+Math.sin(t)*R*.8,(i%5-2)*.1,PI/2),cy(.15,.15,4.36,7,'#e0b27c',Math.cos(t)*R*1.15,-1.35+Math.sin(t)*R*.8,(i%5-2)*.1,PI/2))}
 const bo=new T.Mesh(merge(lg),lam());gr.add(bo);U.add(gr);G.add(U);G.rotation.order='YXZ';
 G.poser=(yaw,rad,ht,carry)=>{U.rotation.y=yaw;const dx=clamp(rad-.9,4,L1+L2-.3),dy=ht-3.4,D=Math.min(Math.hypot(dx,dy),L1+L2-.05),A=Math.acos(clamp((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),C=Math.acos(clamp((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1));b1.rotation.x=Math.atan2(dy,dx)+A;b2.rotation.x=-(PI-C);gr.position.set(.1,ht,-.9-dx);bo.visible=carry};
 return G})();
const pan=[0,1,2].map(b=>{const l=[];for(let i=b*192;i<(b+1)*192;i++)l.push([i,trailer.mats[i].elements[13]]);return l.sort((a,b)=>a[1]-b[1]).map(x=>x[0])});
const NCH=12;
function chargeStart(){P.d=W.c.main?2.6:0;const z=new T.Matrix4().makeScale(0,0,0);for(let i=0;i<LOGS;i++)trailer.inst.setMatrixAt(i,z);trailer.inst.instanceMatrix.needsUpdate=true;P.logs=0;P.gear=0;P.ch={t:0,n:0,out:0,fini:0};knob();W.scene.add(pelle);const q=at(W,P.s+12.6,P.d);pelle.position.set(q.x,q.y+.05,q.z);pelle.rotation.set(0,-q.h+PI,0);P.ch.q=q;if(W.c.car){const S=-(W.te?W.te.sd:1),ps=P.s-1.6,p=at(W,ps,S*7.4);Object.assign(P.ch,{ar:1,S,ps});P.arr=1;pelle.position.set(p.x,groundH(W,p.x,p.z)+.05,p.z);pelle.rotation.set(0,-p.h+(S>0?PI/2:-PI/2),0)}$('bsaute').hidden=false;W.c.car?CAR.boss('Bouge pus, première arrime en avant, pour ta traction',2.8):say('La pelle te charge'+(at(W,P.s,0).p>.035?' dans une côte, tiens tes brakes':at(W,P.s,0).p<-.03?' dans une descente, tiens tes brakes':', bouge pas'),2.8)}
function verse(k){const b=pan[k%3],i0=(k/3|0)*48;for(let i=i0;i<i0+48;i++)trailer.inst.setMatrixAt(b[i],trailer.mats[b[i]]);trailer.inst.instanceMatrix.needsUpdate=true;P.logs+=48}
/* .ar : la première arrime, c'est celle d'en avant : elle pèse sur les essieux du truck, ça te donne ta traction. Après, tu recules au chargeur */
const rang=(c,j)=>c.ar?(j%4)*3+(j/4|0):j;
function chargeFin(){if(P.ch.v){P.ch.v=0;P.ch.n++}while(P.ch.n<NCH){verse(rang(P.ch,P.ch.n));P.ch.n++}P.ch.fini=1;P.ch.t=0;$('bsaute').hidden=$('bassez').hidden=true;pese()}
function chargeStop(){const c=P.ch;if(!c||c.fini||c.n<8)return;const k=c.n+(c.v?1:0);const dedans=new Set();for(let j0=0;j0<k;j0++){const j=rang(c,j0);for(let i=(j/3|0)*48;i<(j/3|0)*48+48;i++)dedans.add(pan[j%3][i])}P.ord=logOrder.filter(x=>dedans.has(x[0]));P.log0=P.logs;c.n=NCH;c.fini=1;c.t=0;$('bsaute').hidden=$('bassez').hidden=true;pese()}
const pese=()=>{const t=livres()+TARE;say(`Balance : ${espace(t)} livres, ${sorte()}${t>LIMP?`. ${espace(t-LIMP)} de trop pour les ponts !`:''}`,3.6)};
/* La cruise arrêté : le moteur vire à 1 000 tours au lieu du ralenti, meilleure pression d'huile */
const ral=()=>(P&&P.cru&&V===CAMION?1000/V.red:.29)+(P&&P.wob||0),psi=r=>Math.round(clamp(.04+r*.62,0,1)*120);
function cruise(){if(!P||mode!=='play'||V!==CAMION||P.mort||P.over)return;if(!P.cru&&Math.abs(P.v)>.4){say('La cruise à 1 000, c\'est arrêté, sur le neutre',2);return}P.cru=P.cru?0:1;snd.clunk();say(P.cru?`Cruise à 1 000 tours. Ton huile monte à ${psi(1000/V.red)} livres`:`Cruise fermée, il vire à ${Math.round(.29*V.red/50)*50}`,2.4)}
function cruTick(){const b=$('bcru'),v=mode==='play'&&V===CAMION&&!P.mort&&!P.over&&!P.tp&&(P.cru||Math.abs(P.v)<.25);if(P.cru&&(Math.abs(P.v)>.7||P.over||P.mort))P.cru=0;if(b.hidden===v)b.hidden=!v;b.setAttribute('aria-pressed',!!P.cru);const t=P.cru?'Cruise : 1 000 tours':'Cruise';if(b.textContent!==t)b.textContent=t;
 if((P.ch||P.dc)&&!P.cru&&!P.cruD&&(P.cruT=(P.cruT||0)+1/60)>7&&msgT<=0){P.cruD=1;say('T\'es arrêté pour un boutte : mets ta cruise à 1 000 tours (U), sinon tu glaces tes cylindres pis y s\'usent ovales',4)}
 if(V===CAMION&&(P.ch||P.dc||P.run)&&!P.cru&&!P.mort&&Math.abs(P.v)<.25&&!inp.gaz)P.ralT=(P.ralT||0)+1/60}
/* Vide, tes roues d'en avant braquent au boutte : tu vires dans un mouchoir. Chargé, ça pousse tout drette */
const vide0=()=>V===CAMION&&P&&P.logs<LOGS*.2,braque=v=>{v=Math.abs(v);return V!==CAMION?1:vide0()?mix(1.68,1.1,ss((v-3.5)/8)):v<3?1.35:1};
const piedsDe=m=>{const n=Math.max(1,Math.round(Math.abs(m)*3.281));return n>20?Math.round(n/5)*5+' pieds':n+(n>1?' pieds':' pied')};
/* Dans la loupe, mais une partie du truck dépasse encore dans l'chemin : y te dit laquelle */
function placeL(s,r){const cu=(near(W,P.x-Math.sin(P.Ht)*12,P.z+Math.cos(P.Ht)*12,24)||{d:0}).d;return cu<2.5?`Ton derrière est encore dans l'chemin ! Avance ${r>2?piedsDe(r):'un peu'}, colle à droite`:P.d<4.5?`Colle à droite, t'es ${piedsDe(4.7-P.d)} trop dans l'chemin`:r>2?`Avance encore ${piedsDe(r)}`:r<-8?`T'es rendu trop loin, recule ${piedsDe(r)}`:'Arrête dans la loupe pis attends'}
/* Reste concentré : un truck s'en vient, la jase attend */
function concentre(){if(!W.ents||P.vire||P.arr||P.ch||V!==CAMION||!P.run)return;P.conc=0;if(W.c.wet&&W.c.main&&!P.nivM&&P.t>13&&cbT<=0){P.nivM=1;cb('La niveleuse gratte pas à matin, y mouille trop. Ça ferait juste d\'la bouette')}for(const e of W.ents){const g=e.s-P.s;if(e.kind!=='truck'||e.done||e.met||e.kind==='devant'||g<0||g>480)continue;if(e.tp&&Math.abs(e.s-e.tp)<6)continue;P.conc=1;if(!e.conc&&msgT<=0&&g>110){e.conc=1;if(e.sourd)continue;const l=W.parcs.find(a=>a>P.s+40&&a<e.s-60);say(`Reste concentré ! Truck vide au ${kmTxt(e.s)}${l&&W.c.car?`, loupe au ${kmTxt(l)}`:''}`,3)}}}
function charge(dt){
 if(window.CLAME&&CLAME.bloque(dt))return;const c=P.ch;c.t+=dt;P.rpm+=(ral()+inp.gaz*.5-P.rpm)*Math.min(1,dt*4);P.bump*=Math.exp(-dt*6);P.vib*=Math.exp(-dt*4);P.st+=((inp.kl||inp.kr?inp.kr-inp.kl:inp.stT)-P.st)*Math.min(1,dt*5);P.ay=0;
 const sg=x=>new T.Vector3(x[0],x[1],x[2]);
 const rg=rang(c,c.n),pile=c.ar?at(W,c.ps+5,c.S*13.4):at(W,26,W.c.half+10),to=(x,z)=>{const dx=x-pelle.position.x,dz=z-pelle.position.z,a=Math.atan2(-dx,-dz)-pelle.rotation.y;return[wrap(a),Math.hypot(dx,dz)]};
 const [pa,pr]=to(pile.x,pile.z),b=[1.6,6.1,10.6][rg%3],[ta,tr]=to(P.x-Math.sin(P.Ht)*b,P.z+Math.cos(P.Ht)*b),lv=rg/3|0;
 if(!c.fini&&c.att){c.att+=dt;if((window.JASE&&JASE.occupe()||window.CORV&&CORV.occupe())&&c.att<13)return;const f=c.n>=NCH;c.att=0;f?chargeFin():CAR.recule();return}
 if(!c.fini){const D=1.75,u=c.t/D;let e,ht,car;const hp=2.7,hh=8.4+lv*.35,hr=3.6+lv*1.2;
  if(u<.42){const k=ss(u/.42);e=k;ht=mix(hp,hh,ss(u/.2));car=true}else if(u<.56){e=1;ht=mix(hh,hr,ss((u-.42)/.14));car=true}
  else{if(!c.v){c.v=1;verse(rg);if(c.n>=(c.ar?9:7)&&c.n<NCH-1)$('bassez').hidden=false;P.bump=.3;shake=Math.max(shake,.3);snd.thud(.8)}car=false;if(u<.66){e=1;ht=mix(hr,hh,ss((u-.56)/.1))}else{e=1-ss((u-.66)/.28);ht=mix(hh,hp,ss((u-.78)/.2))}}
  pelle.poser(pa+wrap(ta-pa)*e,mix(pr,tr,e),ht,car);if(u>=1){c.t=0;c.v=0;c.n++;if(c.n>=NCH||c.ar&&c.n%4===0)c.att=1e-3}}
 else{const k=ss(c.t/3);if(!c.ar){const q=at(W,P.s+12.6+k*5,P.d-k*(W.c.half+7.5+P.d));pelle.position.set(q.x,mix(P.ch.q.y,groundH(W,q.x,q.z),k)+.05,q.z)}pelle.poser(mix(pa,PI*.9,k),mix(pr,9,k),mix(6,5,k),false);if(c.t>3){P.ch=null;if(c.ar){P.t=0;P.run=false;P.arr=0;$('brec').hidden=true;}P.gear=save.easy?1:0;knob();if(window.CHAINE){CHAINE.debut();return}say(save.easy?'Pèse sur le gaz pour partir':'Pèse la clutch, rentre la 1 au fond, lâche la clutch pis donne du gaz. Dans une côte, prends la Low',5);knob()}}
 if(P.ch&&c.t<9)P.y+=(at(W,P.s,P.d).y+.05-P.y)*Math.min(1,dt*6)}
/* ---------- Transmission ---------- */
// l'auxiliaire : une boîte de gears derrière la transmission. Low 60 %, High 140 % (120 au bout) : estimations
const AXN=['Low','Medium','High'],AXF=[.6,1,1.4],axf=()=>V===CAMION&&save.aux&&P?AXF[P.ax]:1;
// gros torque : 1600 tours le Cummins, 1250 le Caterpillar. b, m : où il meurt, q : force au gros torque. En haut de 1600, les deux se valent
const MT={cum:{t:1600,p:1600/2300,b:.3,m:.42,q:1,u:.95,d:.5,r:6,tb:3.4,cut:.36},cat:{t:1250,p:1250/2300,b:.2,m:.32,q:1.08,u:.48,d:.36,r:3,tb:1.9,cut:.5},ure:{t:1300,p:1300/2300,b:.26,m:.36,q:.93,u:.38,d:.34,r:1.3,tb:1.3,cut:.56,jk:1.35}},mt=()=>MT[save.mot]||MT.cum,TUNE=[1,1.09,1.18],isU=()=>V===CAMION&&save.mot==='ure';
/* Le pyro : chaleur du gaz avant le turbo. Forcer en bas de son torque, c'est beaucoup de fuel pis pas assez d'air. Baisser une vitesse le fait respirer.
   L'eau : moteur crinqué, ça prend le gros radiateur pis la fan 12 pales. L'hiver, 8 pales font la job. */
function chaleur(dt,gz,g,dec){const K=mt(),tu=save.tune|0,w=P.rpm,h=W.c.snow?1:0,ld=gz&&g&&!dec&&P.stall<=0?1:0,f12=save.fan===12,gr=!!save.rad;
 const cib=ld?1030+520*Math.max(0,.9-w)+900*Math.max(0,K.p-w)+[0,75,155][tu]-60*h-(window.COTE&&COTE.aide()?170:0):P.stall>0?250:300+w*130;
 P.egt=(P.egt||350)+(cib-(P.egt||350))*Math.min(1,dt*(ld?.24:.34));P.pyr=(P.egt-500)/1000;
 const T0=P.degF||184,Tc=Math.max(158,184+(ld?10+tu*26:-2)-22*h-(f12?14:0)-(gr?18:0)+(window.FAN?FAN.eau():0));P.degF=T0+(Math.max(Tc,h&&f12?158:180)-T0)*Math.min(1,dt*.035);P.eau=(P.degF-100)/150;
 P.chd=P.degF>228||P.degF<168?.9:1;P.pyT=(P.pyT||0)-dt;
 if(P.egt>1300&&!P.fondu){P.cuit=(P.cuit||0)+dt*[.5,.8,1][tu]*Math.pow((P.egt-1300)/60,1.3);if(P.cuit>32){P.fondu=1;P.pfo=.6;shake=.5;snd.thud(1);avis('','turbo');say('T\'as trop forcé : le turbo a fondu ! Pus de force',4.5);cb('Ça boucane bin raide, ton affaire',0);window.PROP&&PROP.turbo()}}
 if(P.pyT<=0&&msgT<=0&&!P.fondu){if(P.egt>1300){P.pyT=6;say(`Pyro à ${Math.round(P.egt/10)*10} ! Slaque ou baisse une vitesse, laisse-le respirer`,2.6)}
  else if(P.egt>1250){P.pyT=9;say(`Le pyro monte : ${Math.round(P.egt/10)*10}. Check-le`,1.8)}
  else if(P.degF>222){P.pyT=12;say(P.strap?'Pus d\'strap, pus d\'fan : l\'eau monte ! Arrête':gr&&f12?'L\'eau monte, slaque un peu':'Il chauffe ! Crinqué de même, ça prend le gros radiateur pis la fan 12 pales',2.8)}
  else if(P.degF<168&&!P.fret){P.fret=1;P.pyT=12;say('Moteur frette : l\'hiver, une fan 8 pales, c\'est assez',2.8)}}
 // boucane noire : pas sur un moteur à l'urée
 if(ld&&!isU()){P.bou=(P.bou||0)+dt*(tu*3+(1-P.bst)*7+(P.egt>1250?6:0)+(P.fondu?12:0));if(P.bou>1){P.bou=0;const z=-2.4,s=Math.random()<.5?-1:1,sn=Math.sin(P.H),cs=Math.cos(P.H);boucane(P.x-sn*z+cs*s*1.1,P.y+4.7,P.z+cs*z+sn*s*1.1,.2+tu*.12+(1-P.bst)*.12)}}}
/* Moteur au boutte : gaz au fond pis les tours dans l'haut, ou ben il force dans une côte. Grosse fumée noire par les deux pipes */
function auBoutte(dt){const f=mode==='play'&&V===CAMION&&P.run&&!P.mort&&!P.over&&inp.gaz>.8&&P.gear&&P.sh<=0&&!inp.clu&&(P.rpm>.84||P.pitch>.045&&P.rpm>.45&&P.logs>LOGS*.3||P.pris||P.pou)?1:0;P.full=(P.full||0)+(f-(P.full||0))*Math.min(1,dt*(f?2.4:3.5));if(P.full<.3)return;P.fuT=(P.fuT||0)+dt*(10+12*P.full);let k=0;while(P.fuT>1&&k++<3){P.fuT-=1;P.fuS=-(P.fuS||1);const z=-2.4,s=P.fuS,sn=Math.sin(P.H),cs=Math.cos(P.H),n=boucane(P.x-sn*z+cs*s*1.1,P.y+4.75,P.z+cs*z+sn*s*1.1,(isU()?.34:.72)*P.full);if(n){n.no=isU()?1.3:1.9;n.L=1.9+Math.random()*1;n.v.set(sn*P.v*.35+(Math.random()-.5)*.8,3.4+Math.random()*1.2,-cs*P.v*.35+(Math.random()-.5)*.8)}}}
function boucane(x,y,z,a){const n=nuee.find(n=>n.t>=n.L);if(!n)return;n.t=0;n.L=1.3+Math.random()*.6;n.a=a;n.no=1;n.m.material.color.set('#0d0d0e');n.m.position.set(x,y,z);n.v.set(Math.random()-.5,2.2,Math.random()-.5);n.m.visible=true;return n}
/* .5, c'est la Low : en bas à gauche, sous le reculons. Deux km/h, mais elle décolle n'importe quoi */
const gn=g=>g<0?'R':g===.5?'Low':g||'N',topOf=g=>(g<0?V.rev*(P&&P.hi&&V===CAMION?3.2:1):g===.5?V.low:V.tops[g-1])/3.6*axf()*(demiL()?.855:1);
/* Le bouton sur le pommeau : gris sur une 18, il coupe toutes les vitesses en deux. Rouge sur une 13, juste celles de la haute */
function demiL(){return !!(P&&V===CAMION&&P.sp===0&&(save.bo!==13||P.hi))}
function demi(){if(!P||mode!=='play'||V!==CAMION||P.over||P.ch||P.clos)return;if(save.bo===13&&!P.hi){say('Sur une 13, le bouton rouge marche juste en haute',2);return}const bas=P.sp!==0;if(bas&&P.gear>0&&P.v/(topOf(P.gear)*.855)>1.12){say('Trop vite pour la moitié basse, ralentis',1.8);snd.grind();return}P.sp=bas?0:1;snd.air();if(P.gear)P.sh=Math.max(P.sh,.16);knob();if(P.gear)say(`${gn(P.gear)} ${bas?'basse':'haute'}`,.9)}
function axB(){const on=!!(V===CAMION&&save.aux&&P);$('aux').hidden=!on;if(on)$('aux').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.x===P.ax));if(poste.ax){poste.ax.visible=on;poste.ax.rotation.x=on?(1-P.ax)*.42:0}}
function aux(n){if(!P||P.over||P.ch||mode!=='play'||V!==CAMION||!save.aux||n<0||n>2||n===P.ax)return;const m=Math.abs(P.v)>1;
 if(m&&P.gear&&inp.gaz&&!inp.clu){dent('Lâche le fuel avant de changer ton auxiliaire ! Une guille de pétée');return}
 if(P.gear>0&&P.v/(topOf(P.gear)/axf()*AXF[n])>1.12){say(`Trop vite pour la ${AXN[n]}, ça rentre pas. Ralentis`,1.8);snd.grind();return}
 P.ax=n;P.sh=Math.max(P.sh,.55);snd.clunk();snd.air();axB();say(['Low : c\'est elle qui décolle dans les côtes','Medium','High : pour courir sur le grand chemin'][n],1.4)}
/* Arrêté, ça prend la clutch pour rentrer une vitesse. En roulant, tu les rentres au son */
function sansClu(n){if(save.easy||V!==CAMION||!n||inp.clu||Math.abs(P.v)>.5||P.gear&&Math.abs(P.v)>.2)return false;say('Pèse ta clutch, S, avant de rentrer ta vitesse',2);snd.grind();return true}
function shift(dir){
 if(!P||P.clos||P.over||P.ch||mode!=='play')return;const g=P.gear,L=V.low&&!P.hi;let n=L&&(g===0&&dir>0||g===1&&dir<0)?.5:g===.5?dir>0?1:0:g+dir;if(n<-1||n>V.tops.length)return;
 const sp=V.split,tn=performance.now(),dbl=dir<0&&shift.t&&tn-shift.t<420&&!shift.d&&g>.5;shift.t=dir<0?tn:0;shift.d=dbl;
 // Q, Q vite : deux vitesses d'un coup. Il baisse la haute tout seul en passant
 if(dbl&&n<1&&Math.abs(P.v)>.6)return;if(dir<0&&g===sp+1&&P.hi&&(dbl||tn-(shift.g5||-9e9)<420)){if(tn-(shift.g5||-9e9)<420)n=sp-1;shift.g5=0;if(P.v/topOf(n)>1.22){say('Trop vite, ça rentre pas');snd.grind();return}range();P.gear=sp}
 if(dir>0&&g===sp&&!P.hi){say('Lève la clanche pour embarquer en 5');return}
 if(dir<0&&g===sp+1&&P.hi){say('Descends la clanche pour retomber en 4');shift.g5=tn;return}
 if(n===-1&&P.v>.6){say('Arrête avant de reculer');return}
 if(n>0&&g===0&&P.v<-.6){say('Arrête avant de repartir');return}
 if(n>0&&P.v/topOf(n)>1.22){say('Trop vite, ça rentre pas');snd.grind();return}
 if(sansClu(n))return;const cu=V===CAMION?mt().cut:V.cut;P.gear=n;P.sh=dbl?Math.max(P.sh,cu*.55):cu;snd.clunk();knob();if(dbl)say(`Deux d'un coup ! T'es en ${gn(n)}`,1.1)}
/* R pour monter : un p'tit coup, une demie. Une seconde, une vitesse pleine. Deux secondes, il en saute une (1re à 3e) */
function monte(k){if(!P||P.clos||P.over||P.ch||mode!=='play'||K.held)return;if(V!==CAMION){shift(1);return}
 const g=P.gear,sp=V.split,mx=V.tops.length;if(g<0||P.v<-.6){say('T\'es sur le reculons. Mets-toi au neutre avant',1.8);return}
 const dl=demiL(),S=P.hi&&!g?[]:[.5];for(let n=P.hi&&!g?sp+1:1;n<=mx;n++)S.push(n);const i=S.indexOf(g);
 if(k<1&&dl&&g>0){demi();return}
 if(g===mx){say(dl?'Un p\'tit coup pour la dernière demie':'T\'es dans la plus haute',1.4);return}
 let n=S[Math.min(S.length-1,i+(k>1?2:1))];if(!g&&P.v>.6){n=mx;for(let q=1;q<=mx;q++)if(P.v/topOf(q)<=.92){n=q;break}}if(P.v/topOf(n)>1.22){say('Trop vite, ça rentre pas');snd.grind();return}
 if(sansClu(n))return;if(n>sp&&!P.hi)range();if(k<1)P.sp=save.bo!==13||n>sp?0:1;
 P.gear=n;P.sh=mt().cut;snd.clunk();knob();say(`${gn(n)}${save.bo!==13||n>sp?P.sp===0?' basse':' haute':''}`,.9)}
/* Q pour descendre, pareil comme R. Trois secondes : il tombe direct dans la bonne vitesse pour ta côte, de la 5e à la 1re */
function descend(k){if(!P||P.clos||P.over||P.ch||mode!=='play'||K.held)return;const g=P.gear,sp=V.split,mv=Math.abs(P.v)>.6;if(V!==CAMION||g<=0&&!(g===0&&mv&&k>2)||g===.5&&(demiL()||k>=1)){if(g===.5&&mv){say('T\'es dans la plus basse',1.4);return}shift.t=0;shift(-1);return}
 const S=[.5];for(let n=1;n<=V.tops.length;n++)S.push(n);const i=S.indexOf(g),dl=demiL(),peut=n=>save.bo!==13||n>sp;let n,q=P.sp;
 if(k<1){if(!dl&&peut(g)){demi();return}n=S[i-1];q=1}else if(k>2){const o=P.sp;n=g;P.sp=0;for(const m of S)if((!g||m<g)&&P.v/topOf(m)<=.93){n=m;break}P.sp=o;if(n===g){say('T\'es déjà dans la bonne',1.4);return}q=0}else n=S[Math.max(0,i-k)];
 if(n==null)return;const o=P.sp;P.sp=q;if(P.v/topOf(n)>1.22){P.sp=o;say('Trop vite, ça rentre pas');snd.grind();return}
 if(sansClu(n)){P.sp=o;return}if(n<=sp&&P.hi)range();if(!peut(n))P.sp=1;P.gear=n;P.sh=mt().cut;snd.clunk();knob();say(`${k>2&&g?'De '+gn(g)+' à ':''}${gn(n)}${peut(n)?P.sp===0?' basse':' haute':''}`,1)}
const QK={t:0,l:0,d:0,a:[]};
function toucheQ(v){const lache=()=>{if(QK.c){QK.c=0;setClu(0)}};QK.a.forEach(clearTimeout);QK.a=[];if(!v)lache();const n=performance.now();if(v){if(n-QK.l<420&&!QK.d){QK.d=1;QK.t=0;QK.l=0;const[g,s,h]=QK.o;if(V===CAMION&&g>1){P.gear=g;P.sp=s;if(P.hi!==h)range();descend(2)}else descend(1);return}QK.d=0;QK.o=[P.gear,P.sp,P.hi];QK.t=n;QK.a=[setTimeout(()=>{if(!inp.clu){QK.c=1;setClu(1)}say('Lâche : une pleine. Tiens : deux, pis la bonne',1.1)},850),setTimeout(()=>say('Lâche : deux vitesses',1),1800),setTimeout(()=>{QK.t=0;lache();descend(3)},3000)]}else if(QK.t){const d=n-QK.t;QK.t=0;QK.l=d<300?n:0;descend(d<850?.5:d<1800?1:d<2850?2:3)}}
const RK={t:0,a:0,b:0};
function toucheR(v){clearTimeout(RK.a);clearTimeout(RK.b);if(v){RK.t=performance.now();RK.a=setTimeout(()=>say('Lâche : une vitesse pleine. Tiens : il en saute une',1.2),850);RK.b=setTimeout(()=>{RK.t=0;monte(2)},2000)}else if(RK.t){const d=performance.now()-RK.t;RK.t=0;monte(d<850?.5:d<1850?1:2)}}
function range(){if(!P||mode!=='play'||V!==CAMION)return;P.hi=!P.hi;snd.air();$('rng').classList.toggle('hi',P.hi);$('rng').textContent=P.hi?'Haute':'Basse';drawStick();knob()}
/* ---------- Bras de vitesse : on le tient, on le rentre au fond ---------- */
const K={x:0,y:0,tx:0,ty:0,held:false,gr:0,blk:0,msg:0};
const slotOf=g=>V.slots.find(s=>s[2]===(g>V.split?g-V.split:g));
function knob(){const s=P.gear?slotOf(P.gear):null;if(s){K.x=s[0];K.y=s[1]}else if(!K.held){K.y=0;if(!P.gear)K.x=clamp(K.x,-1,1)}drawKnob()}
function dent(t){if(P.cool2>0)return;P.cool2=1;P.dents++;snd.grind();shake=Math.max(shake,.25);say(t,1.9);if(P.dents>=8){say('La transmission est finie !',2);finish('trans')}}
function leverStep(dt){
 P.cool2=(P.cool2||0)-dt;K.msg-=dt;if(!K.held){return}
 const v=Math.abs(P.v),vb=calm?0:P.vib;let tx=K.tx,ty=K.ty*(1-vb*.22)+(Math.random()-.5)*vb*.5;const tell=(t,d=1.5)=>{if(K.msg<=0){say(t,d);K.msg=1.7}};
 if(P.gear){const s=slotOf(P.gear),out=ty*s[1];if(out<.62){if(inp.gaz&&!inp.clu&&v>.6){tell('Lâche le gaz ou pèse la clutch pour le sortir');K.y=s[1];return}P.gear=0;snd.clunk();K.y=s[1]*clamp(out,0,.6);K.free=0}else{K.y=s[1];return}}
 if(Math.abs(K.y)<.24){let best=null;for(const s of V.slots)if(Math.abs(s[0]-tx)<.48&&s[1]*ty>.24)best=s;K.y=clamp(ty,-.2,.2);K.x+=(clamp(tx,-1,1)-K.x)*Math.min(1,dt*22);if(best&&Math.abs(K.x-best[0])<.35){K.x=best[0];K.y=best[1]*.25;K.s=best}else{K.gr=0;return}}
 const s=K.s;if(!s||s[1]*ty<.2){K.y=clamp(ty,-.2,.2);K.gr=0;return}
 K.x=s[0];let d=clamp(s[1]*ty,0,1.05);const n=s[2]<0?-1:s[2]===.5?.5:s[2]+(P.hi?V.split:0);
 if(d>.45){const top=topOf(n),t=v/top,diff=P.rpm-Math.max(.29,t);let bad='';
  if(n===.5&&P.hi)bad='Baisse la haute pour rentrer la Low';else if(n<0?P.v>.6:P.v<-.6)bad=n<0?'Arrête avant de reculer':'Arrête avant de repartir';else if(t>1.16)bad='Trop vite pour la '+gn(n);
  else if(v<.4&&!inp.clu)bad='Pèse la clutch pour décoller';else if(diff>(inp.clu?.5:.27))bad='Laisse tomber les tours';else if(diff<-(inp.clu?.5:.3))bad='Donne un coup de gaz, monte les tours';
  if(bad){d=.45+Math.random()*.05;K.gr+=dt*(v>1?1:.25);if(K.gr>.12)tell(bad);if(K.gr>.15&&K.gr%.3<dt&&v>1)snd.grind();if(K.gr>1.5){K.gr=0;dent('Tu grattes ! Une guille de pétée')}}
  else if(d>=.9){P.gear=n;P.sh=0;K.gr=0;K.y=s[1];snd.clunk();shake=Math.max(shake,.12);return}}
 K.y=s[1]*d}
function leverDrop(){if(!K.held)return;K.held=false;if(P&&!P.gear){const a=Math.abs(K.y);if(a>.42&&mode==='play'){if(Math.abs(P.v)>1)dent('Rentrée à moitié, ça ressort ! Une guille de pétée');else say('Rentre-la au fond',1.2)}K.y=0}K.gr=0}
const kx=x=>60+x*36,ky=y=>76+y*42;
function drawStick(){const s=V.slots,cs=[...new Set(s.map(q=>q[0]))];$('gate').innerHTML=`<path d="M${kx(-1)} 76H${kx(1)}${cs.map(c=>`M${kx(c)} ${s.some(q=>q[0]===c&&q[1]<0)?34:76}V${s.some(q=>q[0]===c&&q[1]>0)?118:76}`).join('')}" fill="none" stroke="#fbeee2" stroke-opacity=".3" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`+s.map(q=>`<text x="${kx(q[0])}" y="${q[1]<0?20:145}" text-anchor="middle" font-size="17" font-weight="700" fill="#fbeee2">${q[2]<0?'R':q[2]===.5?'Low':q[2]+(P&&P.hi?V.split:0)}</text>`).join('')}
function drawKnob(){const jx=P&&!calm?(Math.random()-.5)*P.vib*7:0,jy=P&&!calm?(Math.random()-.5)*P.vib*7:0;$('kn').setAttribute('transform',`translate(${kx(K.x)+jx} ${ky(K.y)+jy})`)}
/* ---------- Physique ---------- */
function solids(x,z){const out=[],cx=Math.floor(x/12),cz=Math.floor(z/12);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=W.solid.get((cx+i)*4096+cz+j);if(a)out.push(...a)}return out}
function bang(t,k,logs){P.v*=k;shake=Math.max(shake,.5);snd.thud();if(P.cool<=0){P.hits++;P.cool=1.3;say(t);if(V===CAMION&&logs)loseLogs(logs)}}
function step(dt){
 const c=W.c,isT=V===CAMION;P.cool-=dt;const Hf=W.te&&distT(W,P.s,P.d)<.4||c.car&&distL(W,P.s,P.d)<.4?Math.abs(P.d)+6:hAt(W,P.s);
 inp.st=inp.kl||inp.kr?clamp(inp.kr-inp.kl,-1,1):inp.stT;P.st+=(inp.st-P.st)*Math.min(1,dt*(inp.kl||inp.kr?4:9)*(P.mort?.28:1));
 const q=near(W,P.x,P.z,W.te&&(c.sortie?Math.abs(P.s-W.te.s)<70:P.s<150)?46:24);if(q){P.q=q;P.s=q.s;P.d=q.d}else{P.offT+=dt;if(P.offT>1.5){tow();return}}if(q&&(P.vire||Math.abs(q.d)<Hf+9))P.offT=0;else P.offT+=dt;if(P.offT>4){tow();return}
 const off=Math.abs(P.d)>Hf-.2;
 // les roues dans l'clos : t'es pogné
 if(isT&&window.CLOS&&!P.over&&!P.vire&&!P.arr&&q&&!W.ponts.some(([a,b])=>P.s>a-6&&P.s<b+6)){if(Math.abs(P.d)>Hf+1.5){P.cloT=(P.cloT||0)+dt;P.v*=Math.exp(-dt*2.4);if(P.cloT>.7){CLOS.pogne(Math.sign(P.d),0);return}}else P.cloT=0}
 if(P.over){P.over+=dt;P.v*=Math.exp(-dt*2.2);const g=Math.sign(P.tilt);P.tv+=g*4.5*dt;P.tilt+=P.tv*dt;if(Math.abs(P.tilt)>1.42){if(!P.down){P.down=1;shake=1.4;snd.thud(1.4);loseLogs(110,-g)}P.tilt=g*1.42;P.tv=0}P.rpm+=(0-P.rpm)*dt*2;P.x+=Math.sin(P.H)*P.v*dt;P.z-=Math.cos(P.H)*P.v*dt;if(P.over>3.4){if(window.CLOS)CLOS.pogne(g,1,P.avB);else finish(true)}return}
 // moteur
 if(inp.fr)P.pb=Math.min(1,(P.pb||.11)+dt*(P.pb>.3?1.1:.35));else P.pb=0;const gz=P.mort?0:inp.gaz,fr=P.mort&&P.pb?P.pb*(Math.sin(P.t*24)>-.2?1.15:.2):P.pb;if(P.mort&&P.pb&&P.v>2)P.vib=Math.max(P.vib,.55);if((gz||P.hold&&P.gear>=2&&P.pitch<-.03&&isT&&!save.easy&&P.cluA&&P.logs>LOGS*.4&&!fr)&&P.hold&&P.gear&&!inp.clu){P.hold=false;P.run=true}
 P.cluA=!!inp.clu;
 if(P.run)P.t+=dt;
 if(P.fil&&P.s>P.fil&&P.v>5){P.fil=0;P.mort=1;P.fait=0;P.gear=0;P.vm=0;knob();snd.thud();shake=.4;say('Pus de courant ! Le moteur est mort. Freine, tiens ton volant !',4);cb('Le gros fil du starter a débouté',1)}
 if(V===CAMION&&!P.ch&&!P.vire&&!P.arr)roues(dt);
 if(P.mort){P.stall=.2;P.gear=0;if(Math.abs(P.v)<.25){P.v=0;P.hold=true;if($('bfil').hidden&&!(P.gr&&P.gr.k>2)){$('bfil').hidden=false;$('bfil').textContent=(P.etp||FIL)[P.fait];say(P.plK?PLEIN.arr():P.etp?ALTER.arr():'Arrêté. Débarque, trouve le bout du fil',3)}}}
 let a=-9.8*Math.sin(P.pitch),g=P.gear;P.sh-=dt;P.stall-=dt;let rt;leverStep(dt);g=P.gear;P.clu=inp.clu;const dec=!!inp.clu;
 const dir=g<0?-1:1;
 if(isT&&g<0&&P.hi&&gz&&!dec&&Math.abs(P.v)<2.6){P.vib=Math.max(P.vib,.1);P.gliT=(P.gliT||0)+dt;if(P.gliT>.7&&!P.gliD){P.gliD=1;P.cc=(P.cc||0)+.1;say('Ta clutch glisse un peu, c\'est pas grave',1.6)}}else if(g>=0)P.gliT=P.gliD=0;
 if(isT){const lb=window.COTE&&COTE.aide(),mal=!lb&&gz&&g>=1&&!dec&&Math.abs(P.v)<.75&&P.logs>LOGS*.4&&P.pitch>(g>=2?.036:.05)&&P.stall<=0&&!(save.aux&&P.ax===0);const haut=!lb&&gz&&g>=3&&!dec&&Math.abs(P.v)<.6&&P.logs>LOGS*.4&&P.pitch>-.022&&P.pitch<=.036&&P.stall<=0&&!save.easy;P.brl=mal&&g>=3?2:mal||haut?1:0;if(haut){P.haT=(P.haT||0)+dt;if(P.haT>.6&&!P.haD){P.haD=1;P.cc=(P.cc||0)+.6;say('Ta clutch force ! À plat, chargé, décolle en 1 ou en 2. La 3, c\'est pour les descentes',3)}}else if(Math.abs(P.v)>2)P.haD=P.haT=0;if(g>=3&&P.logs>LOGS*.4&&P.pitch<-.022&&P.v>.7&&P.v<4&&!P.gvD&&msgT<=.3){P.gvD=1;say(`Décollé en ${g}, la gravité fait le reste`,2.4)}
  if(mal){P.brT=(P.brT||0)+dt;if(P.brT>.8&&!P.brD){P.brD=1;P.cc=(P.cc||0)+1;say(save.aux?'Ta clutch force ! Mets ton auxiliaire sur la low pour décoller':'Ta clutch force ! Chargé dans une côte, décolle en Low',3)}}else if(Math.abs(P.v)>2)P.brD=0}
 if(dec||g===0||P.sh>0||P.stall>0){rt=P.stall>0?0:Math.max(.29,g&&P.sh>0?clamp(P.v*dir/topOf(g),.29,1.05):.29+gz*.55)}
 else{const top=topOf(g),w=P.v*dir/top;rt=clamp(w,.29+gz*.12*(w<.4),1.12);
  const K=mt();let tq=isT?(w<K.b?.85:w<K.p?mix(.34,K.q,Math.pow((w-K.b)/(K.p-K.b),1.25)):mix(K.q,.84,(w-K.p)/(1-K.p))):w<.3?.85:w<.6?mix(.85,1,(w-.3)/.3):mix(1,.86,(w-.6)/.4);if(isT)tq*=TUNE[save.tune|0]*(P.chd||1);if(w>1)tq*=clamp(1-(w-1)*28,0,1);if(g>V.split&&w<(isT?K.m:.42))tq*=.45;else if(g>2&&w<.3)tq*=.6;
  const kp=(P.pfo||1)/P.m*V.k*(isT?1+.55*(1-P.logs/LOGS):1)/top,f=Math.min(V.cap,kp);P.rp=(P.rp||0)+(gz-(P.rp||0))*Math.min(1,dt*K.r);a+=dir*gz*(isT?.6+.4*P.rp:1)*Math.min(V.cap*(g===.5?1.35:1)*(isT&&save.aux&&P.ax===0?1.25:1)/P.m*(P.pfo?.88:1),kp*tq)*(P.brl>1?.3:P.brl?.72:1)*(isT&&window.AIRL?AIRL.pou():1)*(isT&&window.FAN?FAN.force():1)*(isT&&window.PLEIN?PLEIN.force():1);
  if(!gz&&w>.3)a-=dir*V.eb*f*w;if(w>1)a-=dir*(w-1)*9;if(w<.28&&!fr&&!P.hold)a+=dir*.55*(.28-w)/.28;
  if(isT&&g>V.split&&w<.17&&!P.hold){P.stall=1.3;P.gear=save.easy?1:0;knob();if(P.hi)range();say("T'as étouffé ! Clutch, première, pis repars",2);snd.thud()}
  else if(!isT&&g>2&&w<.1&&!P.hold){P.stall=.9;P.gear=save.easy?1:0;knob();say("T'as étouffé ! Clutch, première, pis repars",2)}
  P.hint-=dt;if(P.hint<=0&&msgT<=0){if(w>.95&&gz&&g<V.tops.length&&g>0){say(isT&&g===V.split&&!P.hi?'Lève la haute, pis rentre en 5':'Monte une vitesse',1);P.hint=3.5}else if(gz&&g>2&&w<(isT?mt().p-.096:.45)&&a<.05&&P.v>1){say(isT?(P.pitch>.03?`Il tombe en bas de ${mt().t} ! Baisse une vitesse avant qu'il meure`:`En bas de ${mt().t}, t'as pu de torque : baisse une vitesse`):'Baisse une vitesse, ça force',1.6);P.hint=3}}}
 if((dec||g===0)&&P.stall<=0){const go=ral()+gz*.75;P.rpm+=clamp(go-P.rpm,-dt*(isT?mt().d:.62),dt*(isT?mt().u:1.7))}else P.rpm+=((P.cru&&!gz&&Math.abs(P.v)<.3?ral():rt)-P.rpm)*Math.min(1,dt*10);
 if(isT&&!P.ch&&!P.vire)chaleur(dt,gz,g,dec);
 const jk=isT&&inp.jk&&!gz&&!dec&&g>0&&P.sh<=0&&P.rpm>.42&&P.v>1&&!P.noj?inp.jk:0;if(jk&&!P.jk&&P.pitch<-.02&&P.gzT<.9){P.cc=(P.cc||0)+[0,.15,.4,1][jk];P.ccT=(P.ccT||0)*.8+[0,.15,.4,1][jk];P.bump=Math.max(P.bump,.09*jk);if(P.ccT>3&&msgT<=0){say('On-off sur le fuel, ça cogne dans la driveline. Baisse tes têtes de Jacob',2.4);P.ccT=0}}P.gzT=gz?0:(P.gzT||0)+dt;P.jk=jk;if(jk&&save.mot==='cat'&&P.rpm>.9)rockers(dt,jk);if(jk)a-=1.55*(mt().jk||1)*jk/3*Math.min(V.cap,V.k/topOf(g))*P.rpm;
 P.air=clamp(P.air+(fr?-.08*fr:P.mort?0:.045*(isT&&window.GEL?GEL.tk():1))*dt,0,1);P.bst+=((g>0&&!dec?gz*clamp((P.rpm-.4)/.35,0,1):0)-P.bst)*Math.min(1,dt*(isT?mt().tb:3));if(isT&&P.air<.42&&fr&&msgT<=0)say("T'as pus d'air ! Lâche le frein un peu",1.5);
 if(isT&&window.COTE&&(P.pris||P.pou||COTE.aide()))a=COTE.force(a,g,gz&&!dec);if(isT&&W.cal)a=CALO.force(a,g,gz&&!dec);if(isT&&W.mon)a=MONT.force(a,g,dec);if(isT&&W.sw)a=SWING.force(a,g,gz&&!dec);if(isT&&W.c.mor)a=MORENE.force(a,g,gz&&!dec);if(isT&&inp.ai)a=AIMANT.force(a,P.v);if(isT&&P.gli)a=GLISSE.force(a,g,gz&&!dec);
 let v=P.v+a*dt;const fade=(isT&&P.air<.42?.5:1)*(1-.75*ss((P.heat-.65)/.35));
 let f=.09+(isT?.0003:.00055)*P.v*P.v+(off?(P.vire||c.car&&loupe(W,P.s,10)?.3:1.3)+Math.abs(P.v)*.12:0)+(P.hold?6:0)*(P.gli?GLISSE.frein():1)+(P.kv||0)*(isT?5:3)+(P.lam||0)+(P.gelF||0)+fr*V.brake/P.m*fade*(P.pfr||1)*(isT&&window.BRK?BRK.force():1)*(isT&&window.GEL?GEL.brake():1)*(P.gli?GLISSE.frein():1)*(P.gl?.38:c.snow?window.CHEMIN&&CHEMIN.sable(P.s)?CHEMIN.noire(P.s)?.94:.86:.68:c.wet?.8:1);
 v=Math.abs(v)<=f*dt?0:v-Math.sign(v)*f*dt;P.v=v;
 P.heat=clamp(P.heat+(fr*Math.abs(v)*Math.min(1.5,Math.abs(v)/9)*(isT?.0092:.0025)-(.02+Math.abs(v)*.0009))*dt,0,1);if(P.heat>.8&&msgT<=0&&fr)say('Les freins chauffent, garde une petite vitesse',1.6);
 // direction
 let yaw=v*Math.tan(P.st*V.smax*(P.mort?.6:braque(v)))/V.L;const lim=V.aMax/Math.max(1,Math.abs(v));yaw=clamp(yaw,-lim,lim);
 // bouette : le devant (5 800 lb) flotte ; le Jacob le recolle, le neutre l'empire
 {const sa=c.snow&&window.CHEMIN&&CHEMIN.sable(P.s),gl=c.snow&&!off&&!sa&&W.mud.some(([a,b])=>P.s>a&&P.s<b),md=c.wet?(W.mud.some(([a,b])=>P.s>a&&P.s<b)&&!off?1:.18):c.snow?gl?.95:sa?.06:.25:0,fl=md*clamp((Math.abs(v)-6)/9,0,1);let G=1-fl*.62;if(g===0||dec)G-=fl*.3;P.gl=gl?1:0;if(jk)G+=fl*(c.snow?.12:.42)*(.55+.15*jk);if(gl&&isT&&jk>1&&Math.abs(P.st)>.22&&v>7){P.H+=P.st*.1*(jk-1)*dt;if(P.fj<=0){say('Le trailer pousse dans la courbe, mets-le à 2 têtes',1.8);P.fj=5}}P.fj=(P.fj||0)-dt;G+=fl*.07*(2-P.bq);P.grip+=(clamp(G,.08,1)-P.grip)*Math.min(1,dt*(jk?5:3));P.flo+=(fl*(1-P.grip)-P.flo)*Math.min(1,dt*4);yaw*=P.grip;
  if(isT&&P.grip<.55&&P.fm<=0){say(g===0||dec?'Le devant flotte sur le neutre ! Remets-le en vitesse':c.snow?'Plaque de glace ! Doucement sur le volant':jk?'Garde ton Jacob, ça recolle':'Le devant flotte ! Mets ton Jacob',1.8);P.fm=4}P.fm=(P.fm||0)-dt}
 // le 2 % tire vers le fossé
 {const cr=clamp(P.d/1.3,-1,1);if(Math.abs(v)>2&&!P.vire)P.H+=cr*(c.wet||c.snow?.25:.2)/Math.max(7,Math.abs(v))*dt;P.crn=cr}
 if(P.vire){if(q&&Math.abs(P.st)<.14&&v>2&&P.s>95&&P.d*P.d<16&&Math.cos(P.H-q.h)<0)yaw+=wrap(at(W,q.s-v*.5,0).h+PI-P.H)*V.assist*P.grip}else if(q&&Math.abs(P.st)<.14&&v>2.5&&Math.abs(q.d)<c.half&&!(c.car&&P.d>1.2&&loupe(W,P.s,8)))yaw+=(wrap(at(W,q.s+v*.5,0).h-P.H))*V.assist*P.grip;
 P.H+=yaw*dt;P.yaw=yaw;P.ay+=(v*yaw-P.ay)*Math.min(1,dt*5);
 P.x+=Math.sin(P.H)*v*dt;P.z-=Math.cos(P.H)*v*dt;
 if(isT){P.Ht+=v/(P.pv?5.6:8.5)*Math.sin(P.H-P.Ht)*dt;if(P.vire&&save.easy&&v<0&&Math.abs(P.st)<.015)P.Ht+=wrap(P.H-P.Ht)*Math.min(.12,-v*.08)*dt;const j=wrap(P.H-P.Ht);const jm=vide0()?1.36:1.15;if(Math.abs(j)>jm)P.Ht=P.H-Math.sign(j)*jm}
 if(isT&&v<-.4&&!P.gli&&!P.arr&&P.logs>LOGS*.4){P.recC=(P.recC||0)+dt;P.v*=Math.exp(-dt*.35);if(P.recC>1.2&&!P.recD){P.recD=1;P.cc=(P.cc||0)+1;say('Reculer chargé, ça va jamais ben. Vas-y tranquille, ça force partout',2.6)}}
 // roches et arbres
 const chk=(ang,hits)=>{for(const[o,r]of hits){const px=P.x-Math.sin(ang)*o,pz=P.z+Math.cos(ang)*o;for(const e of solids(px,pz)){const dx=px-e.x,dz=pz-e.z,d=Math.hypot(dx,dz),m=r+e.r-d;if(m>0){const nx=dx/(d||1),nz=dz/(d||1);P.x+=nx*m;P.z+=nz*m;const head=Math.max(0,-(Math.sin(ang)*nx-Math.cos(ang)*nz)*Math.sign(v||1)),sp=Math.abs(P.v);if(sp>1)bang(e.rock===3?'T\'as accroché une roule de bois !':e.rock===2?"T'as pogné le garde-fou !":e.rock?'T\'as pogné une roche !':'T\'as pogné un arbre !',1-head*.85-.06,sp>4?Math.round(sp*.6):0);else P.v*=1-head*.5}}}};
 chk(P.H,V.hit);if(isT)chk(P.Ht,[[4,1.25],[8,1.25],[12,1.25]]);
 // règlements
 if(isT){const kh=Math.abs(v)*3.6,pt=W.ponts.find(([a,b])=>P.s>a-2&&P.s<b+2);
  if(pt){P.pm=Math.max(P.pm||0,kh);if(P.ptv!==pt[0]){P.ptv=pt[0];if(P.bq<2)P.leve=1}if(kh>=37&&!P.susp){P.susp=Math.round(kh);avis(`${P.susp} sur le pont ! 2 semaines off, pas de salaire`,'pont')}else if(kh>31.5&&P.pw<=0){say('30 sur le pont, ralentis !',1.3);P.pw=3}}else{const nx=W.ponts.find(([a])=>a>P.s&&a-P.s<150);if(nx&&P.pw<=0){if(P.bq<2){say('Pont en avant : 30 max, pis descends tes béquilles',1.8);P.pw=5}else if(kh>34){say('Pont en avant : 30 max',1.6);P.pw=5}}}P.pw=(P.pw||0)-dt;
  if(c.main&&kh>71.5){P.spd+=dt;if(P.spd>2.5){P.spd=-14;avis('La loi, c\'est 70 sur la gravelle','vitesse')}}else if(P.spd>0)P.spd=0;else P.spd=Math.min(0,P.spd+dt);
  if(P.gear===0&&kh>18&&!P.mort){P.neu+=dt;if(P.neu>3.2){P.neu=-9;avis('Jamais de neutre en roulant ! Remets-le en vitesse','neutre')}}else if(P.neu>0)P.neu=0;else P.neu=Math.min(0,P.neu+dt)}
 // charge
 // bord mou au printemps, l'été et l'automne : pas compacté, les roues calent du côté où elles embarquent. L'hiver, c'est gelé dur : juste le fossé fait verser
 const sf=Hf-(isT?c.main?.75:.45:.75),hq=q?q.h:P.H,dT=isT?P.d-Math.sin(wrap(P.Ht-hq))*9:P.d,tr=isT?1.2:.85;
 const soft=e=>P.vire||c.car&&loupe(W,P.s,14)||(e-=c.snow?2.2:0)<=0?0:Math.min(isT?.42:.12,.07+e*.17);
 const defo=(d,c1)=>isT&&window.CHEMIN?CHEMIN.enf(P.s,d,c1):0;
 const gR=Math.max(soft(P.d+tr-sf)*.7,soft(dT+tr-sf),defo(P.d+tr,1),defo(dT+tr,1)),gL=Math.max(defo(P.d-tr,-1),soft(-P.d+tr-sf)*.7,soft(-dT+tr-sf)),sk=(s,g)=>s+clamp(g-s,-dt*.3,dt*(.05+.6/(5+Math.abs(v))));
 P.kR=sk(P.kR,gR);P.kL=sk(P.kL,gL);const kx=P.kR-P.kL;P.kv=Math.max(P.kR,P.kL);
 if(Math.abs(v)>1)P.H+=kx*(isT?.13:.2)*Math.min(1,Math.abs(v)/6)*dt;
 if(isT&&P.kv>.07&&P.hint2<=0&&!P.over){say(P.kR>P.kL?'Bord mou à droite ! Ramène-le doucement':'Bord mou à gauche ! Ramène-le doucement',1.5);P.hint2=3.5}P.hint2=(P.hint2||0)-dt;
 // équilibre : sur le dur, c'est solide et raide, ça verse pas. C'est le bord qui renfonce qui fait virer un voyage
 if(isT){const cg=.45+.55*P.logs/LOGS,al=window.AIRL?AIRL.pen():1,lim=.13/Math.sqrt(al),mo=clamp((P.kv-.07)/.13,0,1),pen=P.ay*.044*cg*P.m*(1+.05*(2-P.bq)),dur=.125*Math.tanh(pen/.125),tgt=mix(dur,pen,mo)*al-kx/2.4-(window.CHEMIN?CHEMIN.penche():0)*al-((P.crn||0)*.02+(P.wind||0)*.022)+(P.pch||0),f=P.tilt;let ac=22*(tgt-f)-5.2*P.tv;if(Math.abs(f)>lim)ac+=Math.sign(f)*(Math.abs(f)-lim)*46*mo;
  if(mo<.1&&Math.abs(P.ay)>3.5&&P.logs){P.lose+=dt*1.5;if(P.lose>1){P.lose=0;loseLogs(1,-Math.sign(P.ay));say('Tu braques trop raide, tu perds du bois',1.6)}}
  P.tv+=ac*dt;P.tilt+=P.tv*dt;const af=Math.abs(P.tilt);
  if(af>.1&&P.hint3<=0){say(P.kv>.07?'Il cale, ça penche !':'Ça penche ! Lâche le gaz, redresse',1.2);P.hint3=2.2}P.hint3=(P.hint3||0)-dt;
  if(af>.15&&P.logs){P.lose+=dt*5;if(P.lose>1){P.lose=0;loseLogs(1,-Math.sign(P.tilt))}}
  if(af>.36&&mo>0){P.over=.01;P.avB=P.logs;inp.gaz=0;say('Il vire sur le côté !',3);snd.grind()}}
 for(const h of W.holes)if(!h.hit&&h.m.visible&&Math.abs(h.s-P.s)<2+Math.abs(v)*dt&&P.s>h.s-2){if(Math.abs(P.d-h.d)<Math.min(V.half,1.35)+.35){h.hit=1;const lt=isT?11:13;P.bump=Math.min(1,Math.abs(v)/16)*(isT&&window.AIRL?AIRL.bos():1);shake=Math.max(shake,P.bump*.45);snd.thud(.5);if(Math.abs(v)>lt){say('Ouch, le trou !');if(isT)loseLogs(Math.max(0,Math.round((1+((v-lt)/2.5|0))*(window.AIRL?AIRL.bos():1))));else P.hits++}}}
 {const av=Math.abs(v),nv=W.niv&&P.s>W.niv[0]&&P.s<W.niv[1],ws=!nv&&W.wash.some(([a,b])=>P.s>a&&P.s<b),rg=nv?.015:c.sky===1?.34:c.main?.07:.16;let t=rg*Math.min(1,av/7);if(ws)t=Math.max(t,Math.min(1,av/9));if(Math.abs(P.d)>Hf-.5)t=Math.max(t,.5*Math.min(1,av/5));t=Math.min(1,t+P.bump*.8)*(1-P.flo*.9)*(isT&&window.AIRL?AIRL.bos():1);P.vib+=(t-P.vib)*Math.min(1,dt*9);
  const A=c.sky===1?.05:c.main?.01:.025,S=P.s;P.hv=A*(Math.sin(S*.83)+.7*Math.sin(S*1.61+P.d)+.5*Math.sin(S*2.7+2));P.rl=A*.28*(Math.sin(S*.71+1)+.8*Math.sin(S*1.9+P.d*2));if(isT&&c.sky===1&&av>5.5)P.tv+=(Math.random()-.5)*av*.035*dt*8;
  if(ws&&av>12&&isT){P.lose+=dt*.5;if(P.lose>1){P.lose=0;loseLogs(1);say('La planche à laver te fait perdre du bois',1.3)}}
  P.hap=(P.hap||0)-dt;if(P.hap<=0&&(P.vib>.45||P.bump>.3)){P.hap=.16;try{navigator.vibrate&&navigator.vibrate(P.vib*45|0)}catch(e){}}}
 // lames de neige et vent
 P.lam=0;for(const l of W.lames)if(l.m.visible&&Math.abs(l.s-P.s-3)<l.r+2&&Math.abs(P.d-l.d)<l.w+1.1){P.lam=1.1+Math.abs(v)*.09;P.bump=Math.max(P.bump,Math.min(.5,Math.abs(v)/30));if(!l.hit){l.hit=1;shake=Math.max(shake,.35);snd.thud(.5);say('Une lame de neige !',1.2);if(isT&&v>13)loseLogs(1)}}
 P.wind=c.snow===2?Math.sin(P.t*.31)*.6+Math.sin(P.t*.83+1)*.5:0;
 // rencontres
 for(const e of W.ents){cbQ=null;if(e.done||P.vire||P.arr)continue;const gap=e.s-P.s;cbQ=e.kind==='truck'?e:null;
  if(!e.cb&&e.kind!=='moose'&&e.kind!=='devant'&&e.kind!=='niv'&&!e.rond&&gap>0&&gap<430){e.cb=1;cb(e.kind==='truck'?`Vide au ${kmTxt(e.s)}, j'm'en va charger`:`Pickup au ${kmTxt(e.s)}, j'm'en va dans l'bois`)}
  if(!e.on){if(gap<(e.kind==='moose'?150:e.kind==='niv'?420:e.rond?1000:300)&&gap>0&&(!e.rond||P.run)){e.on=1;e.g.visible=!e.rond}else continue}
  if(e.kind==='moose'){if(gap<(e.flee?200:16+Math.abs(v)*.25)||e.flee){e.flee=1;e.d+=dt*7.5}else if(gap<80)e.d+=dt*.35;if(e.d>c.half+16||gap<-60){e.done=1;e.g.visible=false;continue}}
  else if(e.kind==='devant'){const kk=Math.abs(at(W,e.s+8,0).h-at(W,e.s-4,0).h),sl=Math.max(0,Math.sin(at(W,e.s-3,0).p)),vv=clamp(Math.min((c.main?15:10.5)-kk*20,6.4/(9.8*sl+.13)),3.2,15)*(gap>85?clamp(1-(gap-85)/130,.3,1):1);e.u=(e.u||0)+clamp(vv-(e.u||0),-dt*1.4,dt*.5);e.s+=e.u*dt;if(!e.dit){e.dit=1;cb(`J'suis chargé au ${kmTxt(e.s)}, en avant de toi`)}if(e.s>c.L-30||gap<-70||gap>600){e.done=1;e.g.visible=false;continue}P.suis=gap;e.pf=(e.pf||0)+dt*(.6+e.u*.75);if(e.pf>1){e.pf=0;const n=nuee.find(n=>n.t>=n.L)||nuee[0],q=at(W,e.s-13.5,e.d+(Math.random()-.5)*2.6);n.t=0;n.L=2.6+Math.random();n.a=(c.nuit?.2:.36)*Math.min(1,e.u/9);n.m.material.color.set(c.nuit?'#7d8894':c.snow?'#f2f5f8':c.wet?'#8d857a':W.A.road);n.m.position.set(q.x,q.y+1,q.z);n.v.set(Math.random()-.5,.9,Math.random()-.5);n.m.visible=true}if(gap<44&&v>e.u+.6&&msgT<=0)say(c.snow?'Trop proche, tu vois pus rien ! Laisse-toi de la place':'Garde tes distances',1.5)}
  else if(e.kind==='niv'){if(!e.dit){e.dit=1;cb(`Niveleuse au ${kmTxt(e.s)}, j'gratte. Appelle-moi avant d'passer`)}
   const cote=e.flee&&gap>-30;if(cote&&!e.ok&&e.d>c.half-1.9){e.ok=1;cb("J'suis tassé, tu peux y aller")}
   if(!e.flee&&gap>0&&gap<75&&msgT<=0&&(e.rap=(e.rap||0)-1)<0){e.rap=1;say('La niveleuse ! Appelle-la au CB avant de passer',2.2)}
   e.u+=clamp((cote?gap<110?0:1.2:3.4)-e.u,-dt*1.5,dt*.8);e.s+=e.u*dt;e.d+=clamp((cote?c.half-.9:e.dd)-e.d,-dt*1.1,dt*1.1);if(W.niv)W.niv[1]=Math.max(W.niv[1],e.s);gratte(e.s);
   e.g.gyro.visible=Math.sin(P.t*9)>-.2;
   if(!e.met&&gap<-18){e.met=1;P.meets++;say(e.flee?'Merci la niveleuse ! C\'est elle qui garde ton chemin beau':'Passé la niveleuse sans l\'appeler, ça se fait pas',2.6);if(!e.flee)avis('Passe pas la niveleuse sans l\'appeler','niveleuse')}
   if(gap<-140||e.s>c.L-40){e.done=1;e.g.visible=false;continue}}
  else if(e.kind==='chas'){if(CHASSE.bouge(e,gap,v,dt))continue}
  else if(e.rond){e.g.visible=gap<340;const q=at(W,e.s,0),mn=-Math.sin(q.p),lar=s=>hAt(W,s)>c.half+3,libre=c.car?!!loupe(W,P.s,-12)&&P.d>4.4&&(near(W,P.x-Math.sin(P.Ht)*12,P.z+Math.cos(P.Ht)*12,24)||{d:0}).d>2.4:lar(P.s+5)&&lar(P.s-12)&&P.d>1.9;
   let cib=clamp((8+(e.tune|0)*.8)/(9.8*Math.max(0,mn)+.13),3.3,e.ld?12:14)*(Math.abs(q.p)>.05&&mn<0?.75:1);
   if(e.face)faceAFace(e,gap,v,dt);
   if(c.car&&e.sourd&&!e.face&&!e.vu&&gap<200&&gap>0){e.vu=1;say(c.car?'Lui, y est pas à l\'écoute ! Prends la loupe à droite':'Lui, y est pas à l\'écoute ! Trouve-toi un parking',2.6)}
   // chemin secondaire : le gars se parque d'avance dans la loupe la plus proche de lui. Quand tu le vois, il est déjà parqué
   if(c.car&&!e.tp&&!e.dem&&!e.face&&gap>0&&(!e.sourd||gap<270)){
    const L=W.parcs.filter(a=>a<e.s-15&&a>P.s+(e.sourd?40:100)&&!W.ents.some(o=>o!==e&&!o.done&&o.tp===a)),ici=e.toi&&!e.sourd?W.parcs.filter(a=>a>P.s+120&&a<e.s-160&&(a-P.s)/11<(e.s-a-70)/9).pop():0;
    if(ici){e.dem=ici;cb(`J'ai pas de loupe icitte. Prends celle du kilomètre ${kmTxt(ici)}, j'passe`)}
    else if(L.length){e.toi=0;e.tp=L[L.length-1];if(!e.sourd)cb(`J'me parque au ${kmTxt(e.tp)}, tu peux t'en venir`)}else e.toi=0}
   if(c.car&&e.tp&&!e.sourd&&e.s>e.tp&&gap>335&&e.tp-P.s<360){e.s=e.tp;e.d=-lc(0);e.u=0}
   if(e.dem&&!libre&&P.s>e.dem+22){e.dem=0;e.toi=0}
   if(!c.car&&e.poli&&!e.tp&&gap>0&&gap<620){const m=(P.s+e.s)/2,l=W.parcs.filter(a=>a<e.s-70&&a>P.s+90).sort((a,b)=>Math.abs(a-m)-Math.abs(b-m));if(l.length){e.tp=l[0];cb(`J'vas me parquer au ${kmTxt(e.tp)}, tu peux t'en venir`)}else e.poli=0}
   if(e.dem&&gap>0){const r=e.dem-P.s;e.dt=(e.dt||0)-dt;if(!libre)cib=e.s-e.dem<85?0:Math.min(cib,clamp((e.s-e.dem-80)*.25,0,13));if(e.dt<=0&&msgT<=0&&r<190&&r>-25&&!libre){e.dt=2.4;say(r>46?`La loupe est à droite dans ${Math.round((r-36)/10)*10} m`:r>6?`Rentre de face dans la loupe, à droite. Encore ${piedsDe(r)}`:placeL(P.s,r),r>6?1.8:2.6)}else if(libre&&Math.abs(v)<.6&&!e.att){e.att=1;P.parque=(P.parque||0)+1;cb('J\'te vois, t\'es ben placé. Bouge pas, j\'passe');say('T\'es à bonne place, tout le truck est en dehors du chemin',2.2)}}
   e.cbT=(e.cbT||0)-dt;if(e.cbT<=0&&gap>60&&!e.tp&&!e.sourd){e.cbT=17;cb(`Vide au ${kmTxt(e.s)}, ${mn>.05?'j\'monte la côte':mn<-.05?'j\'descends la côte':'j\'roule'}. Trouve-toi un parking`)}
   let dt0=0;if(e.tp){const r=e.s-e.tp;if(r<60)dt0=c.car?-lc(r):-4.7;if(c.car)cib=gap>340?18:r<55?Math.min(cib,6.5):cib;if(gap>-16&&r<45)cib=Math.min(cib,Math.max(0,r*.28))}
   else if(gap>0&&gap<95){if(libre)dt0=-2;else{cib=Math.min(cib,Math.max(0,e.face?(gap-19)*.42:(gap-32)*.3));if(e.fo);else if(gap<62&&(!e.face||e.fd)&&Math.abs(v)<1.2){e.bl=(e.bl||0)+dt;if(e.bl>1.6&&fosse(e)){e.bl=0;e.fd=0;e.face=0;e.dem=0;e.toi=0;e.sourd=0}else if(e.bl>1.6){
     // nez à nez : t'es chargé, c'est le gars vide qui recule jusqu'à la loupe en arrière de lui
     const L=W.parcs.filter(z=>z>e.s+12&&!W.ents.some(o=>o!==e&&!o.done&&o.tp===z)).sort((x,y)=>x-y);e.rt=e.cla=0;e.rec=L[0]||e.s+360;e.fuit=!L[0];e.tp=e.rec;e.bl=0;e.fd=0;e.face=0;e.dem=0;e.toi=0;e.sourd=0;P.recule=(P.recule||0)+1;
     cb(e.fuit?'T\'es chargé, moi j\'suis vide : j\'recule jusqu\'au bout':`T'es chargé, moi j'suis vide : j'recule au ${kmTxt(e.rec)}`);say('C\'est le gars vide qui recule. Suis-le tranquillement',3)}}else if(msgT<=0)say('Arrête ! Y a pas de place pour rencontrer ici',1.5)}}else if(gap<=0&&gap>-24)dt0=-2;
   if(e.rec){const z=e.rec-e.s,colle=gap<30?1.6:0;e.rt=(e.rt||0)+dt;if(e.rt>3.2&&!e.cla){e.cla=1;snd.air();cb('J\'lève ma clanche, ça recule plus vite')}cib=-Math.min(e.cla?5+colle:1.4+colle*.4,Math.max(.5,z*.32));dt0=e.fuit?0:c.car?-lc(e.s-e.rec):z<48?-4.7*ss((48-z)/34):0;e.bip=(e.bip||0)-dt;if(e.bip<=0&&gap<150){e.bip=.95;snd.bip(clamp(1-gap/150,.1,1))}
    if(e.fuit&&gap>335){e.done=1;e.g.visible=false;continue}if(z<.6){e.u=cib=0;e.rec=0;if(e.fuit){e.done=1;e.g.visible=false;continue}cb('C\'est beau, j\'suis tassé. Envoye, passe')}}
   if(e.fo){const r=fosseBouge(e,gap,v,dt);cib=r[0];dt0=r[1]}
   e.u+=clamp(cib-e.u,-dt*(e.rec?1.3:2.6),dt*(e.rec?2.2:.8));e.s-=e.u*dt;e.d+=clamp(dt0-e.d,-dt*(e.fo?.8:2.2),dt*(e.fo?.8:2.2));
   if(Math.abs(v)<.3&&gap>0&&gap<700)P.att=(P.att||0)+dt;if(gap<-70){e.done=1;e.g.visible=false;continue}if(!e.met&&gap<-16){e.met=1;P.meets++;say((P.att||0)<12?'Rencontré juste à taille ! C\'est de même qu\'on gagne le bon tour':`Rencontré. T'as attendu ${Math.round(P.att)} secondes`,2.4);P.att=0}}
  else{e.s-=e.v*dt;const t=e.kind==='truck'?e.ld?-3.1:-2.8:e.hog&&gap>55&&!e.flee?-1:-3.3;e.d+=clamp(t-e.d,-dt*1.8,dt*1.8);if(gap<-70){e.done=1;e.g.visible=false;continue}if(!e.met&&gap<-16){e.met=1;P.meets++;if(msgT<=0)say('Belle rencontre',.9)}}
  if(e.kind==='truck'&&!e.ure&&e.g.visible&&gap<130&&gap>0&&Math.random()<dt*(.8+(e.tune|0)*2.5)){const z=at(W,e.s-2.4,e.d+(Math.random()<.5?-1.1:1.1));boucane(z.x,z.y+4.7,z.z,.16+(e.tune|0)*.1)}
  const p=at(W,e.s,e.d);e.g.position.set(p.x,Math.abs(e.d)>c.half?groundH(W,p.x,p.z):p.y+crown(c.half,e.d),p.z);e.g.rotation.order='YXZ';
  if(e.kind==='moose')e.g.rotation.set(0,-p.h-PI/2,Math.sin(P.t*14)*(e.flee?.05:0));else if(e.kind==='devant'||e.kind==='niv')e.g.rotation.set(p.p,-p.h,0);else e.g.rotation.set(-p.p,-p.h+PI+(e.rec?clamp((e.d0==null?0:e.d0-e.d)/Math.max(dt,.004)*.05,-.2,.2)+Math.sin(P.t*1.3)*.012:0),0);e.d0=e.d;if(e.kind==='chas'){e.g.rotation.y+=e.yw||0;e.g.rotation.z=(e.pen||0)*.17;e.g.rotation.x-=(e.pen||0)*.1}if(e.yo||e.fo)fossePose(e,p);
  const fN=isT?6.9:2.9,bN=isT?13:2.8;if(gap<fN+e.f&&gap>-bN-e.b&&!e.hitT){const back=Math.max(0,-gap),dd=isT&&gap<0?P.d-Math.sin(P.Ht-(q?q.h:P.H))*back:P.d;if(Math.abs(e.d+(e.yo||0)*Math.min(13,Math.max(-7,P.s+7-e.s))-dd)<V.half+e.hw-.12){e.hitT=1;if(e.kind==='moose'){e.flee=1;bang("Tasse-toi, l'orignal !",.5,8)}else if(e.kind==='niv'){bang('T\'as frappé la niveleuse !',.3,16);P.v=Math.min(P.v,2)}else if(e.kind==='devant'){bang('Tu l\'as pogné en arrière !',.3,16);P.v=Math.min(P.v,2)}else if(e.kind==='chas')CHASSE.frappe(e);else{bang('Accrochage ! Reste à ta droite',.35,16);e.v*=.3;e.d-=1.2}}}else if(Math.abs(gap)>30)e.hitT=0}
 cbQ=null;
 // assiette
 const gy=(o,ang,s=0)=>groundH(W,P.x-Math.sin(ang)*o+Math.cos(ang)*s,P.z+Math.cos(ang)*o+Math.sin(ang)*s);
 const f1=isT?-5.2:-1.8,b1=isT?0:1.7,yf=gy(f1,P.H),yb=gy(b1,P.H),yl=gy(-1,P.H,-1),yr=gy(-1,P.H,1),k=Math.min(1,dt*12);
 P.pitch+=(Math.atan2(yf-yb,b1-f1)-P.pitch)*k;const y0=yb+(yf-yb)*(0-b1)/(f1-b1);P.y+=(y0-P.y)*Math.min(1,dt*16);
 P.bump*=Math.exp(-dt*7);P.roll+=(clamp(Math.atan2(yr-yl,2),-.25,.25)*.8+(isT?0:P.ay*.014)-P.roll)*Math.min(1,dt*7);
 if(isT){P.yt=mix(P.yt??P.y,gy(11,P.Ht),Math.min(1,dt*14))}
 if(c.sortie&&!P.so&&P.s>W.te.so-130&&P.s<W.te.so){P.so=1;say('Ta sortie s\'en vient, à gauche. Ralentis',3)}
 if(window.CAR)CAR.tick(dt);if(window.RADIO)RADIO.tick(dt);if(window.PROP)PROP.tick(dt);if(mode==='fin')return;P.spin+=v*dt;if(W.moul&&P.s>=c.L&&!P.over&&mode==='play')MOUL.tick(dt);else if(P.s>=c.L&&!P.over&&mode==='play'&&!P.tp){const ex=isT?livres()+TARE-LIMP:0;if(ex>0){P.trop=ex;avis('Trop pesant à la balance','poids');if(Math.random()<.08)P.amende+=amendeDe(ex)}finish()}
 // poussière
 if(Math.abs(v)>4&&!c.nuit&&!c.wet){P.du=(P.du||0)+dt*(1+Math.abs(v)*.7);if(P.du>1){P.du=0;const d=dust.find(d=>d.t>=d.L)||dust[0],o=isT?12:2,sd=Math.random()<.5?-1:1,ang=isT?P.Ht:P.H;d.t=0;d.L=1.6;d.m.visible=true;d.m.position.set(P.x-Math.sin(ang)*o+Math.cos(ang)*sd,gy(o,ang)+.4,P.z+Math.cos(ang)*o+Math.sin(ang)*sd);d.v.set(Math.random()-.5,.8,Math.random()-.5);d.a=.32*Math.min(1,v/16)}}
}
/* Le chaud et le froid font slaquer les nuts. On s'arrête environ aux 60 km, on fait le tour, on resserre */
const TOUR=['Débarque, fais le tour','Regarde tes roues','Resserre tes nuts en étoile','Check ton bois pis resserre ta chaîne'],JACK=['Barre tes roues, mets ton jack','Ôte ce qui est magané','Pose tes roues de spare','Serre en étoile, pis encore'];
const gratte=s=>{for(const h of[...W.holes,...W.lames])if(h.m.visible&&h.s<s&&h.s>W.niv[0])h.m.visible=false};
const rG=new T.CylinderGeometry(.56,.56,.36,18),rM=new T.MeshLambertMaterial({color:0x1b1a1a}),part=new T.Mesh(rG,rM);rG.rotateZ(PI/2);part.add(new T.Mesh(new T.CylinderGeometry(.3,.3,.38,10).rotateZ(PI/2),new T.MeshLambertMaterial({color:0xb9b9bd})));
function roues(dt){
 const v=Math.abs(P.v),b=$('binsp');
 P.roue+=dt*v/W.c.L*(.42+(W.c.snow?.22:0)+.5*P.heat+.25*P.vib);
 const z=W.insp.find(o=>!o.a50&&Math.abs(P.s-o.s)<45);
 for(const o of W.insp){if(o.a50)o.dit=1;if(!o.dit&&!o.fait&&o.s>P.s&&o.s-P.s<190){o.dit=1;say('Inspection en avant : arrête, resserre tes roues',2.6)}
  if(!o.fait&&P.s>o.s+(o.a50?86:45)){o.fait=2;P.oubli++;avis(o.a50?'T\'as passé tout drette au 50. L\'arrêt est obligatoire, voyage pis pneus':'Tu t\'es pas arrêté à l\'inspection. C\'est obligatoire','inspection')}}
 if(P.perdu){P.vib=Math.max(P.vib,Math.min(.85,v/7));P.v*=Math.exp(-dt*.12)}
 else if(P.roue>.8){const k=(P.roue-.8)/.4;P.vib=Math.max(P.vib,Math.min(.7,v/14)*(.5+.5*Math.sin(P.t*v*.55))*(.5+k));if(!P.wob){P.wob=1;say('Ça wobble en arrière ! Une roue slaque : arrête pis resserre',3.6);cb('Hey, ta roue wobble en arrière',0)}
  if(P.roue>1.15&&v>6){P.roue=0;P.wob=0;shake=.6;snd.thud(1);P.tire=Math.random()<.5;P.perdu=1;P.pose=0;
   if(P.tire){avis('','roue');say('La roue a tourné, la valve est cassée : flat ! Le centre est fini, arrête-toi',4.5)}
   else{const q=at(W,P.s-4,P.d+1.6);part.position.set(q.x,q.y+.6,q.z);part.rotation.order='YXZ';part.rotation.y=-q.h;part.u={s:P.s-4,d:P.d+1.6,v:v+5,t:0};W.scene.add(part);avis('','roue');say('T\'as perdu un set de roues ! Elles étaient pas serrées. Arrête-toi',4.5)}}}
 if(part.u&&part.parent===W.scene){const u=part.u;u.t+=dt;u.v*=Math.exp(-dt*.14);u.s+=u.v*dt;u.d+=dt*(.5+u.t*.35);const q=at(W,u.s,u.d);part.position.set(q.x,(Math.abs(u.d)>W.c.half?groundH(W,q.x,q.z):q.y)+.58+Math.abs(Math.sin(u.t*4))*.7*Math.exp(-u.t*.5),q.z);part.rotation.y=-q.h;part.rotation.x-=u.v*dt/.56;if(u.t>7){W.scene.remove(part);part.u=0}}
 const quoi=P.perdu?JACK:z&&!z.fait||P.wob?TOUR:0;
 if(quoi&&v<.25&&!P.mort){P.v=0;P.hold=true;const t=quoi[P.pose|0];if(b.hidden||b.textContent!==t){b.hidden=false;b.textContent=t}}else if(!b.hidden)b.hidden=true}
function inspecte(){if(!P||Math.abs(P.v)>.25)return;const p=P.pose=(P.pose|0)+1;snd.clunk();
 if(P.perdu){P.t+=45;if(p>=4){P.perdu=0;P.pose=0;P.roue=0;window.PROP&&PROP.roue(P.tire);say('Roues neuves posées. Resserre-les à ta prochaine inspection',3)}return}
 P.t+=5;if(p===2){const n=P.roue<.2?0:1+(P.roue*7|0);say(n?`${n} nut${n>1?'s':''} de slaque${P.wob?', pis le trou commence à s\'ovaliser':''}`:'Tes nuts ont pas bougé. Checke pareil',2.4);window.PNEU&&PNEU.regarde()}
 else if(p===3){P.roue=0;P.wob=0;snd.grind()}
 else if(p>=4){P.pose=0;const z=W.insp.find(o=>Math.abs(P.s-o.s)<45);if(z&&!z.fait){z.fait=1;P.ins++}say('Voyage inspecté, roues serrées. Tu peux y aller',2.4)}}
const FIL=['Dénude les deux bouts du fil','Mets l\'union','Crimpe ben dur','Rebranche-le sur le starter'];
function filSuite(){if(!P||!P.mort||P.v)return;if(P.plK){PLEIN.suite();return}if(P.etp){ALTER.suite();return}P.t+=15;snd.clunk();if(++P.fait<4){$('bfil').textContent=FIL[P.fait];return}repart();say('Le courant est revenu, il repart !',2.6);window.PROP&&PROP.fil()}
/* Rare, mais ça arrive : un gars pas à l'écoute sort de la courbe. Freine au boutte, ça passe proche du face à face */
/* Nez à nez, pis la loupe est loin : le gars vide met son devant dans l'fossé. Son trailer reste au bord, toi tu passes serré de ton bord.
   e.fo : 1 y recule un peu pour se donner de l'air, 2 y rentre son devant, 3 y est placé, 4 tu y es passé, y ressort. e.yo : l'angle de son trailer */
function fosse(e){if(W.c.half>5||W.ponts.some(([a,b])=>e.s+45>a&&e.s-45<b)||Math.random()>(window.FOS!=null?FOS:.6))return false;e.fo=1;e.fT=0;e.yo=0;e.nz=0;cb('T\'es chargé, bouge pas. J\'mets mon devant dans l\'fossé, tu vas avoir d\'la place');return true}
function fosseBouge(e,gap,v,dt){const H=W.c.half,ba=-(H+.35);e.fT+=dt;
 if(e.fo===1){if(gap>43){e.fo=2;e.fT=0}return[-Math.min(2.4,.6+e.fT),-H+1.5]}
 if(e.fo===2){const k=ss(e.fT/7);e.yo=.115*k;e.nz=.26*k;if(e.fT>8){e.fo=3;e.fT=0;e.u=0;snd.air();cb('Envoye, passe ! Tasse-toi ben à droite, tranquillement');say('Y a mis son devant dans l\'fossé. Passe ben à droite, tranquillement',4)}return[e.fT<6.4?1.7:0,mix(-H+1.5,ba,k)]}
 if(e.fo===3){if(gap<60&&gap>-14&&v>4.5&&msgT<=0)say('Moins vite ! T\'as juste assez de place',1.5);if(gap<-26){e.fo=4;e.fT=0;P.fosP=(P.fosP||0)+1;cb('T\'es passé ! J\'ressors de d\'là, bonne route')}return[0,ba]}
 const k=1-ss(e.fT/5);e.yo=.115*k;e.nz=.26*k;if(k<=0){e.fo=0;e.yo=0}return[1.6+e.fT*.5,mix(-2.6,ba,k)]}
function fossePose(e,p){const g=e.g,h=p.h+PI+(e.yo||0),at2=(o,s=0)=>groundH(W,p.x+Math.sin(h)*o+Math.cos(h)*s,p.z-Math.cos(h)*o+Math.sin(h)*s),a=at2(0),r=at2(11);
 g.position.y=a+.04;g.rotation.set(Math.atan2(a-at2(-11),11),-h,clamp(Math.atan2(at2(-6,1)-at2(-6,-1),2),-.2,.2)*.6);const t=g.children[0];if(t){const hc=h+(e.nz||0),y=groundH(W,p.x+Math.sin(hc)*5,p.z-Math.cos(hc)*5);t.rotation.order='YXZ';t.rotation.set(clamp(Math.atan2(y-a,5),-.24,.24)-g.rotation.x,-(e.nz||0),0)}if(!e.fo&&t)t.rotation.set(0,0,0)}
function faceAFace(e,gap,v,dt){if(gap<=0||e.fd)return;const nez=gap-13.7;
 if(!e.fr&&gap<150&&P.run){e.fr=1;e.vu=1;say('FREINE ! Y en a un dans face !',2.6);snd.horn(1);setTimeout(()=>snd.horn(0),900);shake=Math.max(shake,.5)}
 if(e.fr){e.cl=nez;if(P.pb>.6)shake=Math.max(shake,.16);if(Math.abs(v)<.4&&e.u<.5&&nez<70){e.fd=1;const bang=nez<.3||e.hitT;P.face=bang?-1:nez;say(bang?'Face à face ! Les deux bumpers se sont touchés':nez<6?`Ouf ! ${nez.toFixed(1).replace('.',',')} mètre${nez<2?'':'s'} du face à face`:`T'as arrêté à temps, ${Math.round(nez)} mètres entre vous deux`,3.4);cb(bang?'Es-tu correct ? Ma radio était fermée. J\'recule au parking':'Hey, scuse ! Ma radio était fermée. J\'recule au parking')}}}
/* Le Cat peut virer à 2300 en poussant, mais jamais sur le Jacob : les rockers sautent. Le Cummins, lui, s'en fout. */
function rockers(dt,jk){P.rk=(P.rk||0)+dt*clamp((P.rpm-.9)/.1,0,1.5)*(.4+.2*jk);if(P.rk<2.2){if(msgT<=0)say('Trop de tours sur le Jacob ! Les rockers du Cat vont sauter',1.4);return}
 P.noj=1;P.pfo=.6;snd.grind();snd.thud(1.2);shake=Math.max(shake,.9);say('Les rockers ont sauté ! Pus de Jacob, pus de force',3.6);cb('Jamais à 2300 sur le Jacob avec un Cat',1);window.PROP&&PROP.rock()}
function repart(){P.mort=0;P.stall=0;P.hold=true;P.gear=save.easy?1:0;if(P.hi)range();knob();$('bfil').hidden=true}
function avis(t,k){if(P.inf.length<40)P.inf.push(k);say(t,2.6);snd.cb()}
function tow(){if(P.over||P.ch||P.clos)return;if(P.perdu){P.perdu=0;P.pose=0;P.roue=0;window.PROP&&PROP.roue(P.tire)}const q=at(W,clamp(P.s,20,W.c.L-10),W.c.main?2.6:0);Object.assign(P,{x:q.x,z:q.z,H:q.h,Ht:q.h,v:0,y:q.y,yt:undefined,gear:save.easy?1:0,tilt:0,tv:0,kL:0,kR:0,ay:0,hold:true,offT:0,sh:0});if(P.hi)range();knob();P.t+=15;if(P.mort)repart();window.PROP&&PROP.depanne();say('Dépanné : 15 secondes de perdues',2)}
function place(){
 const isT=V===CAMION,g=isT?truck:mypick;const tn=performance.now(),vb=calm?P.vib*.15:P.vib;const jig=(P.stall>0?0:(isT?.004:.0015)*Math.sin(tn*.09))+(P.over?0:P.hv+vb*.03*Math.sin(tn*.11)+vb*.018*Math.sin(tn*.173)),rj=P.over?0:(P.rl||0)+P.flo*.02*Math.sin(tn*.0021)+vb*.007*Math.sin(tn*.097),pj=P.over?0:vb*.006*Math.sin(tn*.123);
 g.g.rotation.order='YXZ';g.g.position.set(P.x,P.y+jig-P.bump*.12,P.z);g.g.rotation.set(P.pitch+P.bump*.035+pj-(P.jk?.007:0),-P.H,(isT?(P.over?P.tilt:P.roll*.6+P.tilt*.75):P.roll)+rj);
 for(const w of g.wh){w.w.rotation.x=-P.spin/w.r;if(w.fr)w.p.rotation.y=-P.st*V.smax*braque(P.v)}
 if(isT){const yt=P.yt??P.y;trailer.g.rotation.order='YXZ';trailer.g.position.copy(g.g.position);trailer.g.rotation.set(Math.atan2(P.y-yt,11)-(P.pv?.028:0),-P.Ht,P.tilt+(P.over?0:P.roll*.35));const up=Math.sin(Math.min(1.42,Math.abs(P.tilt)))*1.25;if(P.over){g.g.position.y+=up;trailer.g.position.y+=up}else{g.g.position.y-=(P.kv||0)*.4;trailer.g.position.y-=(P.kv||0)*.4}}
 if(isT&&P.pan&&P.pan.nt)PANNE.pose();
 const s=W.spot;s.intensity=W.A.spot*(P.ch?.12:P.mort?.08:1)*(V===CAMION?(1-.72*(save.salL||0))*(window.ALTER?ALTER.force():1):1);if(window.ATL)ATL.tick();truck.g.halo.visible=!P.mort&&!!W.led;if(W.led)W.led.visible=W.rouge.visible=!P.mort;const dx=Math.sin(P.H),dz=-Math.cos(P.H);s.position.set(P.x+dx*(isT?6:2.9),P.y+(isT?3:1.6),P.z+dz*(isT?6:2.9));s.target.position.set(P.x+dx*40,P.y+Math.sin(P.pitch)*40-1.5,P.z+dz*40);
 if(W.trav){const cx=Math.cos(P.H),sx=Math.sin(P.H);W.trav.position.set(P.x+dx*1.2+cx*2.7,P.y+2.6,P.z+dz*1.2+sx*2.7);}
 if(W.led){W.led.color.set(save.led);W.led.position.set(P.x+dx*1.5,P.y+1.15,P.z+dz*1.5);W.rouge.position.set(P.x-Math.sin(P.Ht)*9,P.y+.9,P.z+Math.cos(P.Ht)*9)}
 if(W.fill){W.fill.position.set(P.x+dx*4.6,P.y+3.4,P.z+dz*4.6)}}
/* Les miroirs : une petite vue par en arrière de chaque bord. Étirés, ils sortent plus large que le trailer */
const mir=(()=>{const c=new T.PerspectiveCamera(38,.72,.2,170),t=[0,1].map(()=>new T.WebGLRenderTarget(216,300)),s=new T.Scene(),o=new T.OrthographicCamera(0,1,1,0,-1,1),q=[0,1].map(i=>{const g=new T.PlaneGeometry(1,1),u=g.attributes.uv;for(let k=0;k<4;k++)u.setX(k,1-u.getX(k));const f=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0x0b0a0b,depthTest:false,fog:false})),m=new T.Mesh(g,new T.MeshBasicMaterial({map:t[i].texture,depthTest:false,fog:false}));f.renderOrder=1;m.renderOrder=2;s.add(f,m);return{f,m}}),
 bras=new T.Group(),mm=ph({shininess:60,specular:0x888888});let n=0;
 for(const e of[-1,1]){const g=new T.Group();g.e=e;const a=new T.Mesh(new T.BoxGeometry(1,.05,.05),mm),a2=a.clone(),b=new T.Mesh(new T.BoxGeometry(.3,.74,.09),mm);mm.vertexColors=false;mm.color.set(0x2a2a2d);g.add(a,a2,b);g.p=[a,a2,b];bras.add(g)}
 const on=()=>!!(mode==='play'&&V===CAMION&&(P.gear<0||P.vire||P.arr)&&!(P.ch&&P.ch.ar&&!P.ch.cab)),larg=()=>save.mir?2.75:1.72;let L=1.72;
 return{bras,on,maj(dt){L+=(larg()-L)*Math.min(1,dt*5);for(const g of bras.children){const e=g.e,d=L-1;g.p[0].position.set(e*(1+d/2),2.95,-3.95);g.p[1].position.set(e*(1+d/2),2.4,-3.95);g.p[0].scale.x=g.p[1].scale.x=d;g.p[2].position.set(e*L,2.68,-3.93)}},
 rendre(){const v=on();if($('bmir').hidden===v||v&&!$('bbq').hidden){$('bmir').hidden=!v;$('bhorn').hidden=v;$('bbq').hidden=v||V!==CAMION;$('btow').hidden=v;$('hud').classList.toggle('mir',v);$('bmir').textContent=save.mir?'Rentre tes miroirs':'Étire tes miroirs'}if(!v)return;
  // un miroir par image, pour garder ça fluide
  const i=n++%2,e=i?1:-1,g=truck.g;c.position.set(e*(L+.12),2.75,-3.7);g.localToWorld(c.position);const k=new T.Vector3(e*(L+1.5),1.15,16);g.localToWorld(k);c.up.set(0,1,0);c.lookAt(k);const b=bras.visible;bras.visible=false;R.setRenderTarget(t[i]);R.render(W.scene,c);R.setRenderTarget(null);bras.visible=b;
  const W0=innerWidth,H0=innerHeight,po=W0<H0,h=po?.158:.34,w=h*H0*.72/W0,y=po?.488:.56,x=po?.018+w/2:.13;q.forEach(({f,m},j)=>{const X=j?1-x:x;m.position.set(X,y,0);m.scale.set(w,h,1);f.position.set(X,y,0);f.scale.set(w+10/W0,h+10/H0,1)});
  R.autoClear=false;R.render(s,o);R.autoClear=true}}})();
window.mirB=mir.bras;truck.g.add(mir.bras);let fdt=.016;const cp=new T.Vector3(),cl=new T.Vector3(),tv=new T.Vector3();let cH=0,cSnap=true,menuT=0;
function camera(dt){
 const isT=V===CAMION,g=isT?truck:mypick;g.cab.visible=true;cabine.visible=poste.visible=false;
 if(mode==='film'){CAR.filmCam();return}if(mode==='play'&&P.clos&&CLOS.camera())return;if(mode==='play'&&(window.SAT&&SAT.camera()||window.CHAINE&&CHAINE.camera()||window.PNEU&&PNEU.camera()||window.CORV&&CORV.camera()||window.PANNE&&PANNE.camera(dt)||window.HOOD&&HOOD.camera(dt)||window.ALTER&&ALTER.camera()||window.CALO&&CALO.camera(dt)||window.GEL&&GEL.camera()||window.BRK&&BRK.camera()||window.CLAME&&CLAME.camera()||window.MORENE&&MORENE.camera()||window.ARRET50&&ARRET50.camera()))return;
 if(mode==='menu'&&window.HOOD&&HOOD.camera(dt))return;
 if(mode!=='play'){menuT+=dt;const a=P.H+(isT?.62:.6)+Math.sin(menuT*.12)*.12,D=isT?(cam.aspect<1?17.5:14):8,fx=P.x+Math.sin(P.H)*(isT?3.4:0),fz=P.z-Math.cos(P.H)*(isT?3.4:0);cam.position.set(fx+Math.sin(a)*D,0,fz-Math.cos(a)*D);cam.position.y=Math.max(groundH(W,cam.position.x,cam.position.z)+.9,P.y+1.5);cam.up.set(0,1,0);cam.lookAt(fx,P.y+(isT?2:1.2),fz);cSnap=true;return}
 if(P.ch&&P.ch.ar&&!P.ch.fini&&!P.ch.cab){const S=P.ch.S,po=cam.aspect<1?1.35:1,p=at(W,P.s+8*po,-S*11.5*po),l=at(W,P.ch.ps-1,S*1.5);cam.position.set(p.x,Math.max(P.y+8,groundH(W,p.x,p.z)+2),p.z);cam.up.set(0,1,0);cam.lookAt(l.x,P.y+2.6,l.z);cSnap=true;return}
 let m=V.cams[camI%V.cams.length];if(!m.f&&P.pou&&P.pou.k<3&&P.pou.t>(P.pou.k===1?3.6:-1))m={d:44,h:25,a:6};
 if(m.f){g.cab.visible=false;cabine.visible=isT;cabine.nuit.visible=!!W.c.nuit&&!m.p;cabine.plaque.visible=!W.c.nuit&&!m.p;cabine.vol.visible=cabine.dash.visible=!m.p;cabine.mic.position.x=m.p?.12:-.22;if(m.p&&isT){poste.visible=true;posteUp()}{const M=cabine.mic,u=M.u=M.u||{a:0,va:0,b:0,vb:0,v:P.v};const al=(P.v-u.v)/Math.max(dt,.004);u.v=P.v;u.va+=(-26*u.a-1.6*u.va+(P.ay*1.5+P.tilt*20)+P.vib*40*(Math.random()-.5))*dt;u.vb+=(-26*u.b-1.6*u.vb+clamp(al,-6,6)*1.6+(P.bump*30+P.vib*26)*(Math.random()-.5))*dt;u.a=clamp(u.a+u.va*dt,-.6,.6);u.b=clamp(u.b+u.vb*dt,-.5,.5);M.rotation.set(u.b,0,-u.a);cabine.vol.rotation.z=-P.st*2.4}g.g.updateMatrixWorld();tv.set(...m.f);g.g.localToWorld(tv);cam.position.copy(tv);if(!calm){const t=performance.now(),b=P.vib;cam.position.x+=b*.008*Math.sin(t*.081);cam.position.y+=b*.022*Math.sin(t*.137)+b*.012*Math.sin(t*.059)}if(shake>.01&&!calm)cam.position.y+=(Math.random()-.5)*shake*.12;tv.set((m.p?m.f[0]:m.f[0]*.7)+(m.p?1.2:2.5)*P.st*(Math.abs(P.v)>.5?1:0),m.f[1]-(m.p?.35:isT?1.6:.5),m.f[2]-20);g.g.localToWorld(tv);tv.y-=20*Math.sin(Math.max(0,P.pitch))*.6;cam.up.set(0,1,0).applyQuaternion(g.g.quaternion).lerp(tv.clone().set(0,1,0),.5).normalize();cam.lookAt(tv);cSnap=true;return}
 cam.up.set(0,1,0);const back=isT?mix(0,1,.5):0,ht=isT?P.H+wrap(P.Ht-P.H)*back:P.H;if(cSnap){cH=ht}cH+=wrap(ht-cH)*Math.min(1,dt*3.2);
 const x=P.x-Math.sin(cH)*m.d,z=P.z+Math.cos(cH)*m.d,mo=isT&&!P.vire&&!P.arr?clamp(P.pitch/.09,0,1):0;tv.set(x,Math.max(P.y+m.h*(1-.42*mo)-mo*m.d*Math.sin(P.pitch)*.8,groundH(W,x,z)+m.h*(.6-.12*mo)),z);cSnap?cp.copy(tv):(cp.x=tv.x,cp.z=tv.z,cp.y+=(tv.y-cp.y)*Math.min(1,dt*5));
 cam.position.copy(cp);if(shake>.01&&!calm){cam.position.y+=(Math.random()-.5)*shake*.4}
 const p=at(W,P.s+m.a,0);tv.set(P.x+Math.sin(P.H)*m.a,mix(P.y,p.y,.7)+1,P.z-Math.cos(P.H)*m.a);cSnap?cl.copy(tv):cl.lerp(tv,Math.min(1,dt*9));cam.lookAt(cl);cSnap=false}
function visible(){const f=Math.max(W.A.f,W.scene.fog.far)+40,sx=cam.position.x,sz=cam.position.z;cam.getWorldDirection(tv);const L=Math.hypot(tv.x,tv.z)||1,dx=tv.x/L,dz=tv.z/L;for(const t of W.tiles){const x=t.x-sx,z=t.z-sz,d=Math.hypot(x,z),al=x*dx+z*dz,vis=d<f&&(d<60||al>d*(cam.aspect>1.2?.45:.7)-40);if(t.v!==vis){t.v=vis;for(const m of t.ms)m.visible=vis}}W.dome.position.copy(cam.position);if(W.rain){const t=performance.now()/1000,p=W.rain.geometry.attributes.position,a=p.array,dy=25*fdt;for(let i=0;i<a.length;i+=6){let y=a[i+1]-dy;if(y<-6)y+=18;a[i+1]=y;a[i+4]=y+.65}p.needsUpdate=true;W.rain.position.copy(cam.position);}if(W.flocons){const F=W.flocons,p=F.geometry.attributes.position,a=p.array,st=W.c.snow===2,t=performance.now()/1000,wx=(st?9+4*Math.sin(t*.8):.5)*fdt,dy=(st?3.4:W.c.flo?2.2:.9)*fdt,wz=(mode==='play'?Math.min(14,Math.abs(P.v))*.75:0)*fdt,fx=Math.sin(P.H)*wz,fz=-Math.cos(P.H)*wz;for(let i=0;i<a.length;i+=3){let x=a[i]-wx-fx,y=a[i+1]-dy+(st?Math.sin(t*3+i)*.012:0),z=a[i+2]-fz;if(x<-18)x+=36;else if(x>18)x-=36;if(z<-18)z+=36;else if(z>18)z-=36;if(y<-7)y+=18;if(x*x+y*y+z*z<7){x+=x<0?-9:9}a[i]=x;a[i+1]=y;a[i+2]=z}p.needsUpdate=true;F.position.copy(cam.position);if(st){const u=.5+.32*Math.sin(t*.37)+.18*Math.sin(t*.97+1);W.scene.fog.far=mix(48,150,u);W.scene.fog.near=mix(0,8,u)}}}
/* ---------- Son ---------- */
const snd=(()=>{let boG,boD,boO,boN=0,boX=1,fnG,crG,crO,tu,bAv=0,gAv=0;let A,o1,o2,lp,vol,nz,nb,mst,hn;const bip=g=>{if(!A||!mst)return;try{const o=A.createOscillator(),v=A.createGain(),t=A.currentTime;o.type='square';o.frequency.value=1180;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.05*g,t+.01);v.gain.setValueAtTime(.05*g,t+.4);v.gain.linearRampToValueAtTime(0,t+.44);o.connect(v);v.connect(mst);o.start(t);o.stop(t+.46)}catch(e){}};const init=()=>{if(A){A.resume&&A.resume().catch(()=>{});return}try{A=new(window.AudioContext||window.webkitAudioContext)();mst=A.createGain();mst.gain.value=.55*(save.son==null?1:save.son/100);mst.connect(A.destination);
  lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=300;vol=A.createGain();vol.gain.value=0;o1=A.createOscillator();o1.type='sawtooth';o2=A.createOscillator();o2.type='square';const g2=A.createGain();g2.gain.value=.5;o1.connect(lp);o2.connect(g2);g2.connect(lp);lp.connect(vol);boG=A.createGain(),boD=A.createGain(),boO=A.createOscillator(),vol.connect(boG),boG.connect(mst),boD.gain.value=0,boO.setPeriodicWave(A.createPeriodicWave(new Float32Array([0,.2,.55,.9,.35,.5,.3]),new Float32Array([0,.7,.25,.45,.6,.1,.45]))),boO.frequency.value=5.4,boO.connect(boD),boD.connect(boG.gain),boO.start();o1.start();o2.start();
  const b=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;nb=b;nz=A.createBufferSource();nz.buffer=b;nz.loop=true;const f=A.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=.5;nz.g=A.createGain();nz.g.gain.value=0;nz.connect(f);f.connect(nz.g);nz.g.connect(mst);nz.start();{const q=A.createBiquadFilter();q.type='lowpass';q.frequency.value=760;fnG=A.createGain();fnG.gain.value=0;const s=A.createBufferSource();s.buffer=b;s.loop=true;s.connect(q);q.connect(fnG);fnG.connect(mst);s.start();crO=A.createOscillator();crO.type='sawtooth';crO.frequency.value=2300;const p=A.createBiquadFilter();p.type='bandpass';p.frequency.value=2700;p.Q.value=5;crG=A.createGain();crG.gain.value=0;crO.connect(p);p.connect(crG);crG.connect(mst);crO.start()}
  // sifflet du turbo : deux notes et un souffle qui montent avec la pression
  tu={g:A.createGain(),a:A.createOscillator(),b:A.createOscillator(),f:A.createBiquadFilter(),n:A.createBufferSource()};tu.g.gain.value=0;tu.a.type='sine';tu.b.type='triangle';tu.f.type='bandpass';tu.f.Q.value=7;tu.n.buffer=nb;tu.n.loop=true;{const gb=A.createGain(),gn=A.createGain();gb.gain.value=.22;gn.gain.value=2.4;tu.a.connect(tu.g);tu.b.connect(gb);gb.connect(tu.g);tu.n.connect(tu.f);tu.f.connect(gn);gn.connect(tu.g)}tu.g.connect(mst);tu.a.start();tu.b.start();tu.n.start();
  hn=A.createGain();hn.gain.value=0;hn.connect(mst);for(const h of[277,330,415]){const o=A.createOscillator();o.type='sawtooth';o.frequency.value=h;const q=A.createBiquadFilter();q.type='lowpass';q.frequency.value=1500;o.connect(q);q.connect(hn);o.start()}}catch(e){A=null}};
 const burst=(fr,t,g,ty='lowpass')=>{if(!A)return;const s=A.createBufferSource();s.buffer=nb;const f=A.createBiquadFilter();f.type=ty;f.frequency.value=fr;const q=A.createGain();q.gain.setValueAtTime(g,A.currentTime);q.gain.exponentialRampToValueAtTime(.001,A.currentTime+t);s.connect(f);f.connect(q);q.connect(mst);s.start(0,Math.random());s.stop(A.currentTime+t)};
 return{volume:v=>{if(A&&mst)mst.gain.setTargetAtTime(.55*v,A.currentTime,.03)},vent:(v,c)=>{if(!A||!fnG)return;const t=A.currentTime;fnG.gain.setTargetAtTime(v*.13,t,.35);crG.gain.setTargetAtTime(c*.05*(.7+.3*Math.sin(t*31)),t,.05);crO.frequency.setTargetAtTime(1900+c*500+Math.sin(t*23)*130,t,.03)},bip,init,get tu(){return tu&&tu.v},thud:(g=1)=>burst(160,.35,1.1*g),boum:()=>{burst(1400,.09,2.2);burst(95,.75,2.6);burst(320,.4,1.6);setTimeout(()=>burst(3200,.9,.3,'highpass'),70)},clunk:()=>burst(700,.08,.4),air:()=>burst(3500,.22,.25,'highpass'),grind:()=>burst(1800,.35,.3,'bandpass'),cb:()=>{burst(2100,.16,.16,'bandpass')},horn:v=>{if(hn)hn.gain.setTargetAtTime(v?.12:0,A.currentTime,.03)},
 up:on=>{if(!A||!P)return;const t=A.currentTime,bo=on&&P.stall<=0?P.boit||0:0;if(t>boN){boN=t+.09+Math.random()*.2;boX=1+(Math.random()-.5)*.16*bo}const rpm=P.rpm*V.red*boX,f=rpm/60*V.cyl;boO.frequency.setTargetAtTime(Math.max(2,P.rpm*V.red/120),t,.08);boD.gain.setTargetAtTime(bo*.72,t,.08);boG.gain.setTargetAtTime(1+bo*.35,t,.1);o1.frequency.setTargetAtTime(f,t,.04);o2.frequency.setTargetAtTime(f*.5,t,.04);lp.frequency.setTargetAtTime(P.jk?1500:170+P.rpm*420+inp.gaz*380,t,.04);vol.gain.setTargetAtTime(on&&P.stall<=0?P.jk?(.2+.07*Math.sin(t*60))*(isU()?1.2:1):(.1+inp.gaz*.09)*(isU()?.5:1):0,t,P.jk?.01:.06);{const cat=save.mot==='cat',tr=V===CAMION&&on&&P.stall<=0,k=tr?clamp(P.bst||0,0,1.2):0,fq=1100+k*(cat?3300:2300);tu.a.frequency.setTargetAtTime(fq,t,.07);tu.b.frequency.setTargetAtTime(fq*1.51,t,.07);tu.f.frequency.setTargetAtTime(fq*1.08,t,.07);tu.g.gain.setTargetAtTime(Math.pow(k,1.4)*(cat?.12:isU()?.01:.022)*(1+.35*(save.tune|0)),t,.08);
   if(tr&&cat&&gAv&&!inp.gaz&&bAv>.55)for(let i=0;i<4;i++)setTimeout(()=>burst(2600-i*350,.11,.34-i*.06,'bandpass'),i*75);gAv=inp.gaz;bAv=k;tu.v=[fq,Math.pow(k,1.4)*(cat?.12:isU()?.01:.022)*(1+.35*(save.tune|0))]}
  nz.g.gain.setTargetAtTime(on?Math.min(.16,Math.abs(P.v)*.008)+(W.rain?.07:W.c.snow===2?.09+.05*Math.sin(t*.8):0):0,t,.1)}}})();
/* ---------- Affichage ---------- */
const gx=$('g').getContext('2d');const bar=(id,v,c)=>{const i=$(id).querySelector('i');i.style.transform=`scaleX(${clamp(v,0,1)})`;if(c!==undefined)i.style.background=c};
const isT0=()=>V===CAMION;
const fmt=t=>`${t/60|0}:${String(Math.floor(t%60)).padStart(2,'0')}`;
function cadran(id,max,pas,div,arcs){const pt=(a,r)=>[Math.sin(a)*r,-Math.cos(a)*r].map(v=>v.toFixed(1)).join(' '),ang=v=>(v/max*260-130)*PI/180;let s=arcs.map(([a,b,c])=>`<path d="M${pt(ang(a),39)}A39 39 0 ${(b-a)/max*260>180?1:0} 1 ${pt(ang(b),39)}" fill="none" stroke="${c}" stroke-width="6"/>`).join('');for(let v=0;v<=max;v+=pas)s+=`<path d="M${pt(ang(v),42)}L${pt(ang(v),33)}" stroke="var(--cad)" stroke-width="2.4"/><text x="${(Math.sin(ang(v))*24).toFixed(1)}" y="${(-Math.cos(ang(v))*24+4).toFixed(1)}" font-size="12" font-weight="600" text-anchor="middle" fill="var(--cad)">${v/div}</text>`;$(id).innerHTML=s}
function vue(){const p=!!V.cams[camI%V.cams.length].p;$('hud').classList.toggle('poste',p);if(p)face();lcTxt='';window.BRAS&&BRAS.mets()}
function hudStatic(){vue();const t=V===CAMION;$('hud').classList.toggle('nuit',!!W.c.nuit);cadran('ct',t?2600:6000,t?400:1000,t?100:1000,t?[[mt().t,2150,'#4f9a62'],[2300,2600,'#e2452b']]:[[5200,6000,'#e2452b']]);cadran('cs',t?100:130,20,1,t?[[70,100,'#e2452b']]:[]);$('rng').textContent='Basse';$('rng').classList.remove('hi');$('stick').classList.toggle('easy',!!save.easy);$('clu').hidden=!!save.easy;$('jac').hidden=V!==CAMION}
let hudT=0;
function hud(dt){
 $('kmh').textContent=Math.round(Math.abs(P.v)*3.6);drawKnob();$('gear').textContent=gn(P.gear);$('nt').setAttribute('transform',`rotate(${clamp(P.rpm*V.red/(V===CAMION?2600:6000),0,1)*260-130})`);$('ns').setAttribute('transform',`rotate(${clamp(Math.abs(P.v)*3.6/(V===CAMION?100:130),0,1)*260-130})`);$('wheel').style.transform=`rotate(${P.st*130}deg)`;
 hudT-=dt;if(hudT>0)return;if(poste.visible)gpT.needsUpdate=true;hudT=.1;const c=W.c;$('rt').textContent=Math.round(P.rpm*V.red/50)*50;
 if(V===CAMION){const n=$('ndl');n.style.left=clamp(50-P.tilt/.2*50,3,97)+'%';n.style.background=Math.abs(P.tilt)>.1?'#ff5a36':'#fbeee2';$('load').innerHTML=`<b>${espace(livres()+TARE)}</b> lb<span style="${livres()+TARE>LIMP||P.bq<2?'color:#ff8a66':'opacity:.7'}"> / ${P.bq<2?'béquilles levées':espace(LIMP)}</span>${P.dents?` &nbsp; ${P.dents}/8 guilles`:''}${P.inf.length?` &nbsp; ${P.inf.length} avis`:''}`}else $('load').innerHTML=`<b>${P.hits}</b> ${P.hits>1?'accrochages':'accrochage'}`;
 {const m=(i,v)=>$(i).setAttribute('transform',`rotate(${clamp(v,0,1)*180-90})`);m('m1',P.bst);m('m2',P.air);m('m3',.35+P.heat*.6);const s=Math.round(Math.tan(P.pitch)*100);$('lcd').textContent=s>1?`CÔTE ${s} %`:s<-1?`DESC ${-s} %`:'PLAT';if(isT0()&&P.pb)$('lcd').textContent=`FREIN ${Math.round(P.pb*90)} PSI`;else if(isT0()&&P.egt>1250)$('lcd').textContent=`PYRO ${Math.round(P.egt/10)*10}`;$('lcd').style.background=s>=7?'#ff5a36':s>=4?'#ffb02e':''}
 bar('bb',P.heat,P.heat>.7?'#ff5a36':'#fbeee2');$('prog').innerHTML=`<b>${(Math.max(0,c.L-P.s)/1000*(c.ech||1)).toFixed(1).replace('.',',')}</b> km &nbsp; ${fmt(P.t)}${V===CAMION?` &nbsp; ${W.temp<0?'−'+-W.temp:W.temp} °C`:''}${window.PLEIN?PLEIN.txt():''}${c.nord?` &nbsp; ${NORD.txt()}`:''}${P.vire?` &nbsp; Virée ${P.s>TS0+22?`dans ${Math.round((P.s-TS0)/10)*10} m`:': recule dans le T'}`:W.parcs.length?(a=>a?` &nbsp; P dans ${Math.max(0,Math.round((a-P.s)/10)*10)} m`:'')(W.parcs.find(a=>a>P.s-6)):''}`;
 // GPS
 gx.setTransform(1,0,0,1,0,0);gx.fillStyle=c.nuit?'#e6dbee':'#f0e6d8';gx.fillRect(0,0,260,200);const k=.62,wv=()=>{gx.setTransform(1,0,0,1,130,118);gx.rotate(-P.H);gx.scale(k,k);gx.translate(-P.x,-P.z)};wv();
 if(!W.lacs){const lr=rngOf(c.seed||5+W.ci);W.lacs=[];for(let s=120;s<c.L;s+=170+lr()*150){const q=at(W,s,(lr()<.5?-1:1)*(95+lr()*70));W.lacs.push([q.x,q.z,22+lr()*26,12+lr()*14,lr()*3])}for(const[p0,p1]of W.ponts){const q=at(W,(p0+p1)/2,0);W.lacs.push([q.x,q.z,95,7,q.h])}}
 gx.fillStyle='#8fc4e8';for(const[x,z,a1,b1,t]of W.lacs)if(Math.abs(x-P.x)<330&&Math.abs(z-P.z)<330){gx.beginPath();gx.ellipse(x,z,a1,b1,t,0,7);gx.fill()}
 gx.strokeStyle='#c9202c';gx.lineWidth=c.main?11:7;gx.lineJoin='round';gx.beginPath();const i0=Math.max(0,(P.s/c.step|0)-170),i1=Math.min(W.p.length-1,i0+480);for(let i=i0;i<=i1;i+=2){const q=W.p[i];i===i0?gx.moveTo(q.x,q.z):gx.lineTo(q.x,q.z)}gx.stroke();
 if(W.te&&Math.abs(P.s-W.te.s)<330){const t=W.te,p=at(W,t.s,0),q=at(W,t.s,t.sd*(c.half+t.len));gx.beginPath();gx.moveTo(p.x,p.z);gx.lineTo(q.x,q.z);gx.stroke()}
 gx.textAlign='center';gx.textBaseline='middle';gx.font='700 23px "Barlow Condensed",sans-serif';for(let s=c.ech?c.L/10:250;s<c.L-5;s+=c.ech?c.L/10:250)if(Math.abs(s-P.s)<330){const q=at(W,s,0);gx.save();gx.translate(q.x,q.z);gx.rotate(P.H);gx.scale(1/k,1/k);gx.fillStyle=c.nuit?'#e6dbee':'#f0e6d8';gx.globalAlpha=.8;gx.fillRect(14,-13,36,26);gx.globalAlpha=1;gx.fillStyle='#1d1a1c';gx.fillText(((c.L-s)/1000*(c.ech||1)).toFixed(c.ech?0:1).replace('.',','),32,1);gx.restore()}
 if(c.car){gx.lineWidth=4;for(const a of W.parcs)if(Math.abs(a-P.s)<330)for(const e of[-1,1]){gx.beginPath();for(let u=-36;u<=36;u+=6){const q=at(W,a+u,e*lc(u));u<-35?gx.moveTo(q.x,q.z):gx.lineTo(q.x,q.z)}gx.stroke()}}
 for(const a of W.parcs)if(Math.abs(a-P.s)<330){const q=at(W,a,0);gx.save();gx.translate(q.x,q.z);gx.rotate(P.H);gx.scale(1/k,1/k);gx.fillStyle='#1d5fae';gx.fillRect(-34,-12,24,24);gx.fillStyle='#fff';gx.fillText('P',-22,1);gx.restore()}
 if(c.car&&(P.vire||P.arr)&&pelle.parent){gx.save();gx.translate(pelle.position.x,pelle.position.z);gx.rotate(P.H);gx.scale(1/k,1/k);gx.fillStyle='#ffb21e';gx.fillRect(-14,-14,28,28);gx.fillStyle='#17191f';gx.fillText('C',0,1);gx.restore()}
 if(window.PIT)PIT.icone(gx,k);
 gx.fillStyle='#e8791e';for(const e of W.ents)if(e.on&&!e.done&&!e.sourd){const p=at(W,e.s,e.d);gx.beginPath();gx.arc(p.x,p.z,9,0,7);gx.fill()}
 gx.fillStyle='#ffd23c';for(const o of W.insp)if(!o.fait){const p=at(W,o.s,0);gx.fillRect(p.x-9,p.z-9,18,18)}
 gx.setTransform(1,0,0,1,0,0);gx.fillStyle='#17191f';gx.fillRect(0,0,260,28);gx.fillStyle='#f0f2f5';gx.font='600 17px "Barlow Condensed",sans-serif';gx.textAlign='left';gx.fillText('Carte '+(save.cie||c.nom),9,15,190);gx.fillStyle='#3fae5a';gx.beginPath();gx.arc(244,14,8,0,7);gx.fill();
 // le profil : ce qui s'en vient, 500 mètres en avant. Rouge : ça monte en masse
 {const N=50,y0=at(W,P.s,0).y,Y=[];for(let i=0;i<=N;i++)Y.push(at(W,clamp(P.s-40+i*11,0,(W.p.length-2)*c.step),0).y-y0);const hi=Math.max(6,...Y),lo=Math.min(-6,...Y),e=Math.min(1.5,38/(hi-lo)),fy=v=>191-(v-lo)*e;gx.setTransform(1,0,0,1,0,0);gx.fillStyle='#17191f';gx.fillRect(0,142,260,58);let mx=0,ms=0;
  for(let i=0;i<N;i++){const g=(Y[i+1]-Y[i])/11;if(i>3&&g>mx){mx=g;ms=i*11-40}gx.fillStyle=g>.07?'#ff4a2a':g>.035?'#ffa42e':g<-.035?'#5aa9e6':'#7d8a72';gx.beginPath();gx.moveTo(i*5.2,200);gx.lineTo(i*5.2,fy(Y[i]));gx.lineTo(i*5.2+5.6,fy(Y[i+1]));gx.lineTo(i*5.2+5.6,200);gx.fill()}
  gx.fillStyle='#fff';gx.beginPath();gx.moveTo(19,fy(0)-2);gx.lineTo(12,fy(0)-14);gx.lineTo(26,fy(0)-14);gx.fill();if(mx>.035){gx.font='700 21px "Barlow Condensed",sans-serif';gx.textAlign='right';gx.textBaseline='middle';gx.fillStyle='#fff';gx.strokeStyle='#17191f';gx.lineWidth=5;const t=`CÔTE ${Math.round(mx*100)} %`+(ms>30?` à ${Math.round(ms/50)*50||50} m`:'');gx.strokeText(t,253,155);gx.fillText(t,253,155)}}
 gx.setTransform(1,0,0,1,130,118);gx.fillStyle='#14161c';gx.beginPath();gx.moveTo(0,-15);gx.lineTo(10,12);gx.lineTo(0,6);gx.lineTo(-10,12);gx.fill()}
/* ---------- Menus ---------- */
const parT=()=>{const c=W.c;return c.L/(c.lent?c.lent:c.rond?PAR.rond:c.mont?6.5:c.main?(c.wet||c.snow===2?8.7:9.3):c.v===CAMION?6.8:12)+W.insp.length*38},PAR={rond:7.7};
const show=id=>{if(id==='pick'&&save.car&&save.car.on){id='carriere';window.CAR&&CAR.dessine()}for(const s of['pick','garage','trajet','fin','affaire','carriere','atelier','studio','hoodp','param'])$(s).hidden=s!==id;$('sub').hidden=id!=='pick'};
const bestTxt=i=>{const b=save.best[i];return b?(CH[i].v===CAMION?`${b.logs}/${LOGS} billots<br>${fmt(b.t)}`:fmt(b.t)):''};
function list(){const y=$('ch').scrollTop;setTimeout(()=>{$('ch').scrollTop=y});$('ch').innerHTML=CH.map((c,i)=>`<button data-i="${i}" aria-pressed="${i===save.ch}"><b>${c.nom.replace(/[&<>"]/g,'')}</b><span>${c.txt}</span><i>${bestTxt(i)}</i></button>`).join('');window.PROP&&PROP.bouton()}
function pick(i,force){save.ch=i;keep();list();if(force||!W||W.ci!==i||W.c!==CH[i])build(i);reset();place()}
function start(){if(window.PROP&&PROP.bloque())return;snd.init();document.activeElement&&document.activeElement.blur();reset();mode='play';window.PROP&&PROP.debut();if(V===CAMION)W.c.vd?SWING.pars():chargeStart();$('menu').hidden=true;$('hud').hidden=false;cSnap=true;size();if(V!==CAMION)say(save.easy?'Pèse sur le gaz pour partir':'Pèse la clutch, rentre la 1 au fond, lâche la clutch pis donne du gaz. Dans une côte, prends la Low',5)}
function toMenu(){window.CAR&&CAR.VX.stop();if(W.c.film||typeof W.ci==='string'&&!(save.car&&save.car.on))build(save.ch);mode='menu';$('menu').hidden=false;$('hud').hidden=true;snd.horn(0);$('cb').classList.remove('on');list();show('pick');reset();place();size()}
function finish(over){if(!over&&V===CAMION&&mode==='play'&&W.moul&&window.BRK)BRK.fin();if(!over&&V===CAMION&&mode==='play'&&window.CHEMIN)CHEMIN.use();if(window.PNEU&&PNEU.fin(over))return;
 if(P.gc&&window.CAR){if(V===CAMION){save.roue=Math.min(.5,P.roue);keep()}CAR.gcFin(over);return}
 if(V===CAMION){save.roue=Math.min(.5,P.roue);keep()}
 mode='fin';snd.horn(0);inp.gaz=0;inp.fr=1;$('hud').hidden=true;$('menu').hidden=false;show('fin');const i=W.ci,isT=V===CAMION,b=save.best[i];
 const better=!P.susp&&!b||!P.susp&&(isT?(P.logs>b.logs||P.logs===b.logs&&P.t<b.t):P.t<b.t);if(better&&!over&&!P.susp){save.best[i]={logs:P.logs,t:P.t};keep()}
 const l=P.logs/P.log0;$('ft').textContent=over==='trans'?'Transmission finie':over?'Viré sur le côté':P.susp?'Deux semaines off':isT?(l===1?'Pas un billot à terre':l>.9?'Beau voyage':l>.6?'Rendu, mais ça a brassé':'Le chemin est plein de bois'):(P.hits?'Rendu au camp':'Rendu sans une égratignure');
 $('fp').textContent=!over&&P.susp?`Pogné à ${P.susp} sur le pont, la limite c'est 30. Pas de salaire, pis pas de record sur ce voyage-là.`:P.fondu&&!over?'Le turbo a fondu en montant. Quand le pyro passe 1300, slaque ou baisse une vitesse, même si le moteur serait capable. '+`Il te reste ${espace(livres())} livres de bois.`:over==='trans'?'Trop de guilles pétées. Tiens ton bras ferme pis rentre-la au fond.':over?`Un voyage haut de 16 pieds, ça pardonne pas. T'étais rendu à ${(W.c.L-P.s)/1000>1?((W.c.L-P.s)/1000).toFixed(1).replace('.',',')+' km':Math.round(W.c.L-P.s)+' m'} de l'arrivée.`:better&&b?'Nouveau record sur ce chemin.':isT?(P.oubli?'Tu resserres pas tes roues : dans le bois, un chauffeur de même, c\'est mal vu. ':P.inf.length?'':'Dossier propre, roues serrées. ')+(W.moul&&P.mo===3?`Livré au moulin : ${espace(livres())} livres de bois.`:`Il te reste ${espace(livres())} livres de bois sur le camion.`):'Belle ride.';
 $('fd').innerHTML=(isT?[['Billots',P.logs+'/'+P.log0]]:[['Distance',(W.c.L/1000).toFixed(1).replace('.',',')+' km']]).concat([['Temps',fmt(P.t)],P.dents?['Guilles pétées',P.dents]:['Accrochages',P.hits],...(isT?[['Avis de la compagnie',P.inf.length?P.inf.length:'Aucun']]:[])]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');if(W.c.vd)SWING.fin(over);else window.PROP&&PROP.fin(over);window.CAR&&CAR.fin(over)}
$('ch').onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)};
$('bgo').onclick=()=>{if(window.PLEIN&&!(window.PROP&&PROP.bloque())&&PLEIN.part(start))return;start()};$('bagain').onclick=()=>{if(window.PLEIN&&PLEIN.part(start,1))return;start()};$('bmenu').onclick=$('bq').onclick=toMenu;$('btow').onclick=()=>mode==='play'&&tow();
$('bcam').onclick=()=>{if(P&&P.ch&&P.ch.ar&&!P.ch.cab){P.ch.cab=1;cSnap=true;size();return}camI=(camI+1)%V.cams.length;vue();save.cam=camI;keep();cSnap=true;size()};
function oteTrajet(i){save.trajets.splice(i,1);CH.splice(NB+i,1);for(let k=NB+i;k<NB+12;k++){if(save.best[k+1])save.best[k]=save.best[k+1];else delete save.best[k]}keep();if(save.ch>=CH.length)save.ch=0;pick(Math.min(save.ch,CH.length-1),1)}
function mien(){$('tl').innerHTML='';(save.trajets||[]).forEach((o,i)=>{const d=document.createElement('div');d.className='row';const b=document.createElement('span');b.textContent=`${o.nom}, ${o.km.toFixed(1).replace('.',',')} km`;b.style.flex=1;const x=document.createElement('button');x.className='alt';x.style.flex='none';x.style.padding='0 14px';x.textContent='Enlever';x.onclick=()=>{save.trajets.splice(i,1);CH.splice(NB+i,1);for(let k=NB+i;k<NB+12;k++){if(save.best[k+1])save.best[k]=save.best[k+1];else delete save.best[k]}keep();if(save.ch>=CH.length)save.ch=0;pick(Math.min(save.ch,CH.length-1),1);mien()};d.append(b,x);$('tl').append(d)})}
$('amb').innerHTML=AMBI.map(([n],i)=>`<option value="${i}">${n}</option>`).join('');
$('bmien').onclick=()=>{show('trajet');mien();$('tm').textContent=''};$('btok').onclick=()=>{show('pick');list()};
$('gpx').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('tm').textContent='Je lis ton trajet...';try{const o=lireTrajet(await f.text());o.nom=$('tn').value.trim()||f.name.replace(/\.[^.]+$/,'').slice(0,26);o.amb=+$('amb').value;o.trail=$('tt').value==='1'?1:0;save.trajets=(save.trajets||[]).concat(o).slice(0,10);if(CH.length-NB>=10){$('tm').textContent='Tu en as déjà 10. Enlèves-en un avant.';return}CH.push(perso(o));keep();await new Promise(r=>setTimeout(r,40));pick(CH.length-1);mien();$('tm').textContent=`C'est beau : ${o.km.toFixed(1).replace('.',',')} km de copiés. Ton chemin est au bout de la liste.`}catch(x){$('tm').textContent=x.message==='court'?'Le trajet est trop court, ça prend au moins 500 mètres.':'Je trouve pas de trajet là-dedans. Ça prend un fichier GPX, KML ou GeoJSON.'}};
const COLS=['#15161a','#2f3a48','#b5141b','#7d1518','#1d3f78','#20523a','#c9c7c2','#e07a1f'];
const LEDS=[['#2440ff','Bleu'],['#ffa42e','Ambre'],['#ff2314','Rouge'],['#22ff4e','Vert'],['#ff2fc4','Rose'],['#b031ff','Mauve'],['#f4f8ff','Blanc']];
$('leds').onclick=e=>{const b=e.target.closest('button');if(b){save.led=b.dataset.c;keep();cols();drawDoor()}};
const TRS=[['#5f666c','Gris'],['#9c1f1c','Rouge'],['#1d1c1f','Noir'],['#24539c','Bleu'],['#e0a11e','Jaune'],['#2b6b41','Vert']];
$('trs').onclick=e=>{const b=e.target.closest('button');if(b){save.tr=b.dataset.c;keep();cols();drawDoor()}};
function cols(){$('trs').innerHTML=TRS.map(([c,n])=>`<button data-c="${c}" style="background:${c}" aria-pressed="${c===save.tr}" aria-label="${n}"></button>`).join('');$('leds').innerHTML=LEDS.map(([c,n])=>`<button data-c="${c}" style="background:${c}" aria-pressed="${c===save.led}" aria-label="${n}"></button>`).join('');$('cols').innerHTML=COLS.map((c,i)=>`<button data-c="${c}" style="background:${c}" aria-pressed="${c===save.col}" aria-label="${['Noir','Gris-bleu','Rouge','Bleu','Vert','Blanc','Orange'][i]}"></button>`).join('')}
$('bgar').onclick=()=>{if(CH[save.ch].v!==CAMION)pick(0);show('garage');$('cie').value=save.cie;$('num').value=save.num;$('nomr').value=save.nom==null?'Alex':save.nom;$('noimg').hidden=!save.img;cols()};
$('ez').onclick=()=>{save.easy=save.easy?0:1;keep();ez();reset();place()};const ez=()=>{$('ez').textContent=save.easy?'Vitesses : boutons faciles':'Vitesses : vrai bras';};ez();
const ga=()=>{$('ga').textContent=save.aux?'Auxiliaire : installée, 3 positions':'Auxiliaire : pas installée'};ga();const go18=()=>{$('gt').textContent=save.bo===13?'Transmission : 13 vitesses, bouton rouge':'Transmission : 18 vitesses, bouton gris'};go18();$('gt').onclick=()=>{save.bo=save.bo===13?18:13;keep();go18();window.BRAS&&BRAS.couleur()};$('ga').onclick=()=>{save.aux=save.aux?0:1;keep();ga();reset();place()};
const gm=()=>$('mods').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===(save.mod||0)));gm();$('mods').onclick=e=>{const b=e.target.closest('button');if(!b)return;save.mod=+b.dataset.m;keep();modele();truckReady(truck);drawDoor();gm();reset();place()};
const gmo=()=>{poseMoteur(save.mot);$('mots').innerHTML=Object.entries(MOTEURS).map(([k,m])=>`<button data-m="${k}" aria-pressed="${k===(save.mot||'cum')}">${m.n}</button>`).join('')};gmo();$('mots').onclick=e=>{const b=e.target.closest('button');if(b){save.mot=b.dataset.m;keep();gmo();if(W)hudStatic()}};
const gtu=()=>$('tune').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===(save.tune|0)));gtu();$('tune').onclick=e=>{const b=e.target.closest('button');if(b){save.tune=+b.dataset.t;keep();gtu()}};
const gfr=()=>{$('fan').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.f===(save.fan||8)));$('rad').textContent=save.rad?'Gros radiateur':'Radiateur d\'origine';$('rad').setAttribute('aria-pressed',!!save.rad)};gfr();$('fan').onclick=e=>{const b=e.target.closest('button');if(b){save.fan=+b.dataset.f;keep();gfr()}};$('rad').onclick=()=>{save.rad=save.rad?0:1;keep();gfr()};
const gv=()=>{$('gv').textContent=save.vit?'Gears de différentiels : vites, 98 au bout':'Gears de différentiels : lentes, 86 au bout'};gv();$('gv').onclick=()=>{save.vit=save.vit?0:1;gears();keep();gv();reset();place()};
$('bok').onclick=()=>{keep();show('pick');list()};$('cie').oninput=e=>{save.cie=e.target.value;keep();drawDoor()};$('nomr').oninput=e=>{save.nom=e.target.value.slice(0,14);keep()};$('num').oninput=e=>{save.num=e.target.value;keep();drawDoor()};
$('cols').onclick=e=>{const b=e.target.closest('button');if(b){save.col=b.dataset.c;keep();cols();drawDoor()}};
$('img').onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const r=Math.min(1,320/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,i.width*r|0);c.height=Math.max(1,i.height*r|0);c.getContext('2d').drawImage(i,0,0,c.width,c.height);save.img=c.toDataURL('image/png');keep();setImg(save.img);URL.revokeObjectURL(u);$('noimg').hidden=false;$('ftxt').textContent="Changer l'image"};i.onerror=()=>{$('ftxt').textContent='Image pas lisible, essaie un JPG ou un PNG'};i.src=u;e.target.value=''};
$('noimg').onclick=()=>{save.img=null;keep();setImg(null);$('noimg').hidden=true};
/* ---------- Commandes ---------- */
const holdB=(id,on)=>{const b=$(id);const f=v=>e=>{e.preventDefault();if(v)try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.toggle('on',v);on(v?1:0)};b.addEventListener('pointerdown',f(true));for(const t of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,f(false))};
const bqB=()=>{$('bbq').textContent=['Béquilles en l\'air','1 béquille à terre','2 béquilles à terre'][P?P.bq:2]};$('bbq').onclick=()=>{if(!P||V!==CAMION)return;P.bq=(P.bq+2)%3;bqB();snd.air();say(`${['Les 2 béquilles en l\'air','1 béquille à terre','2 béquilles à terre'][P.bq]}${P.bq<2?'. Chargé, garde-les à terre le plus possible':` : ${espace(LIMP)} livres max sur un pont`}`,2.4)};window.bqB=bqB;$('bassez').onclick=chargeStop;
$('aux').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b){e.preventDefault();aux(+b.dataset.x)}});
const honk=v=>{snd.horn(v);if(v&&window.PIT)PIT.klaxon();if(v&&window.VIE)VIE.klaxon();if(v&&mode==='play')for(const e of W.ents)if(e.on&&!e.done&&e.s-P.s<130)e.flee=1};
holdB('gaz',v=>inp.gaz=v);holdB('fr',v=>inp.fr=v);$('bfil').onclick=filSuite;$('binsp').onclick=inspecte;$('bsaute').onclick=()=>{if(P.clos)CLOS.saute();else if(P.dc)MOUL.fini();else if(P.ch&&!P.ch.fini)chargeFin()};holdB('bhorn',honk);const jacB=()=>{$('jac').classList.toggle('on',!!inp.jk);$('jac').innerHTML=inp.jk?`Jacob<br>${inp.jk*2} têtes`:'Jacob<br>fermé'},jac=n=>{if(V!==CAMION)return;inp.jk=typeof n==='number'?n:(inp.jk+3)%4;jacB();snd.clunk()};window.jacB=jacB;$('jac').addEventListener('pointerdown',e=>{e.preventDefault();jac()});$('bcb').onclick=annonce;$('bcru').onclick=cruise;
for(const[i,f]of[['up',()=>shift(1)],['dn',()=>shift(-1)],['rng',range]])$(i).addEventListener('pointerdown',e=>{e.preventDefault();f()});
{const p=$('pad');let x0=0,s0=0,id=null;p.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;p.setPointerCapture(id);x0=e.clientX;s0=0});p.addEventListener('pointermove',e=>{if(e.pointerId===id){const v=clamp((e.clientX-x0)/72,-1,1);inp.stT=Math.sign(v)*Math.pow(Math.abs(v),1.35)}});for(const t of['pointerup','pointercancel'])p.addEventListener(t,e=>{if(e.pointerId===id){id=null;inp.stT=0}})}
{const b=$('clu');let t0=0,was=0;const set=v=>{inp.clu=v;b.classList.toggle('on',!!v)};window.setClu=set;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}t0=performance.now();was=inp.clu;set(1)});const up=()=>{if(!t0)return;const tap=performance.now()-t0<260;t0=0;set(tap&&!was?1:0)};for(const t of['pointerup','pointercancel'])b.addEventListener(t,up)}
{const s=$('gsvg');let id=null,ox=0,oy=0;const pos=e=>{const r=s.getBoundingClientRect(),k=Math.max(120/r.width,152/r.height);return[((e.clientX-r.left-r.width/2)*k)/36,((e.clientY-r.top-r.height/2)*k)/42]};
 s.addEventListener('pointerdown',e=>{e.preventDefault();if(e.button===2){range();return}if(!P||mode!=='play'||id!==null)return;id=e.pointerId;s.setPointerCapture(id);const[x,y]=pos(e);ox=K.x-x;oy=K.y-y;if(Math.hypot(ox*36,oy*42)>34)ox=oy=0;K.held=true;K.tx=x+ox;K.ty=y+oy;s.classList.add('on')});
 s.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const[x,y]=pos(e);K.tx=x+ox;K.ty=y+oy});
 for(const t of['pointerup','pointercancel'])s.addEventListener(t,e=>{if(e.pointerId===id){id=null;s.classList.remove('on');leverDrop()}})}
const clanche=v=>{if(!v)return;if(V===CAMION){range();say(P.gear<0?P.hi?'Clanche levée : tu recules plus vite':'Clanche descendue : tu recules doucement':P.hi?'Clanche levée : haute':'Clanche descendue : basse',1.2)}};
const KEY={ArrowLeft:v=>inp.kl=v,KeyA:v=>inp.kl=v,ArrowRight:v=>inp.kr=v,KeyD:v=>inp.kr=v,ArrowUp:v=>inp.gaz=v,KeyW:v=>inp.gaz=v,ArrowDown:v=>{inp.fr=v;$('fr').classList.toggle('on',!!v)},KeyS:v=>setClu(v),Space:v=>{inp.fr=v;$('fr').classList.toggle('on',!!v)},Digit2:clanche,Numpad2:clanche,KeyH:honk,KeyE:v=>v&&shift(1),KeyQ:toucheQ,KeyF:clanche,KeyV:v=>v&&demi(),KeyX:v=>v&&jac(),KeyJ:v=>v&&jac(),Digit4:v=>v&&jac(1),Digit5:v=>v&&jac(2),Digit6:v=>v&&jac(3),Digit0:v=>v&&jac(0),KeyT:v=>v&&aux(P.ax+1),KeyG:v=>v&&aux(P.ax-1),KeyB:v=>v&&$('bbq').onclick(),KeyR:toucheR,KeyY:v=>v&&annonce(),KeyC:v=>v&&$('bcam').onclick(),KeyU:v=>v&&cruise()};
addEventListener('keydown',e=>{if(mode!=='play'||e.repeat||!KEY[e.code])return;e.preventDefault();KEY[e.code](1)});addEventListener('keyup',e=>{if(KEY[e.code])KEY[e.code](0)});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('blur',()=>{clearTimeout(RK.a);clearTimeout(RK.b);RK.t=QK.t=QK.c=0;QK.a.forEach(clearTimeout);inp.clu=0;leverDrop();inp.gaz=inp.fr=inp.kl=inp.kr=inp.stT=0;snd.horn(0)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)snd.up(false)});
function size(){const w=innerWidth||360,h=innerHeight||640;R.setSize(w,h,false);cam.aspect=w/h;const po=w<h;cam.fov=po?66:52;const up=mode==='play'?(po?.13:.09):(po?.16:0),sd=mode!=='play'?(po?0:.2):V===CAMION&&V.cams[camI%V.cams.length].p&&w>=900&&h>=560?-.2:0;cam.setViewOffset(w,h,-w*sd,h*up,w,h);cam.updateProjectionMatrix()}
addEventListener('resize',size);
/* ---------- Boucle ---------- */
let last=0;
function sim(dt){if(P){auBoutte(dt);cruTick();if(mode==='play')concentre()}window.GLISSE&&GLISSE.tick(dt);window.COTE&&COTE.tick(dt);window.CHAINE&&CHAINE.tick(dt);window.PNEU&&PNEU.tick(dt);window.RECUL&&RECUL.tick(dt);window.JASE&&JASE.tick(dt);window.CORV&&CORV.tick(dt);window.PANNE&&PANNE.tick(dt);window.ALTER&&ALTER.tick(dt);window.CHEMIN&&CHEMIN.tick(dt);window.ANTENNE&&ANTENNE.tick(dt);window.DETOUR&&DETOUR.tick();window.CALO&&CALO.tick(dt);window.BRK&&BRK.tick(dt);window.MONT&&MONT.tick(dt);window.SWING&&SWING.tick(dt);window.ARRET50&&ARRET50.tick(dt);window.AIMANT&&AIMANT.tick(dt);window.SAT&&SAT.tick(dt);window.WIPER&&WIPER.tick(dt);window.CHALEUR&&CHALEUR.tick(dt);window.SABLEUR&&SABLEUR.tick(dt);window.PIT&&PIT.tick(dt);window.CRINQ&&CRINQ.tick(dt);window.FAN&&FAN.tick(dt);window.GEL&&GEL.tick(dt);window.PLEIN&&PLEIN.tick(dt);window.VIE&&VIE.tick(dt);window.NORD&&NORD.tick();window.FEU&&FEU.tick(dt);window.HOOD&&HOOD.tick(dt);window.CHASSE&&CHASSE.tick(dt);window.EQUIPE&&EQUIPE.tick(dt);window.MORENE&&MORENE.tick(dt);window.PRIS&&PRIS.tick(dt);window.CLAME&&CLAME.tick();MOUL.vapeur(dt);if(mode==='film')CAR.filmTick(dt);else if(mode==='play')P.clos?CLOS.tick(dt):P.pan&&(P.pan.act||P.pan.va)?0:P.dc?MOUL.decharge(dt):P.ch?charge(dt):step(dt);else if(mode==='fin'&&!P.over&&Math.abs(P.v)>.05)step(dt);
 for(const f of fall)if(f.on>0){f.on-=dt;f.v.y-=9.8*dt;f.m.position.addScaledVector(f.v,dt);f.m.rotateY(f.w*dt);const g=groundH(W,f.m.position.x,f.m.position.z)+.2;if(f.m.position.y<g){f.m.position.y=g;f.v.y*=-.25;f.v.x*=.93;f.v.z*=.93;f.w*=.9}if(f.on<=0)f.m.visible=false}
 for(const d of nuee)if(d.t<d.L){d.t+=dt;const k=d.t/d.L;d.m.position.addScaledVector(d.v,dt);d.m.scale.setScalar(d.no?d.no*(.5+k*2.6):3+k*9);if(k>=1)d.no=0;d.m.material.opacity=d.a*(1-k)*Math.min(1,k*8);if(k>=1)d.m.visible=false}
 if((W.c.suit||W.c.wet)&&W.c.snow!==2){const g=P.suis||999;P.voile=(P.voile||0)+((mode==='play'&&g<75&&g>0?clamp(1-(g-22)/50,0,1):0)-(P.voile||0))*Math.min(1,dt*1.5);W.scene.fog.far=mix(W.A.f,W.c.nuit?48:62,P.voile);W.scene.fog.near=mix(W.A.n,2,P.voile);P.suis=999}
 for(const d of dust)if(d.t<d.L){d.t+=dt;const k=d.t/d.L;d.m.position.addScaledVector(d.v,dt);d.m.scale.setScalar(1.5+k*5);d.m.material.opacity=d.a*(1-k);if(k>=1)d.m.visible=false}
 shake*=Math.exp(-dt*6);if(cbT>0){cbT-=dt;if(cbT<=0)$('cb').classList.remove('on')}
 if(msgT>0){msgT-=dt;if(msgT<=0)$('msg').classList.remove('on')}}
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||.016);last=t;fdt=dt;if(document.hidden)return;
 const n=dt>.02?2:1;for(let i=0;i<n;i++)sim(dt/n);place();window.HOOD&&HOOD.maj(dt);window.PLEIN&&PLEIN.maj();window.VIE&&VIE.maj();camera(dt);visible();if(mode==='play')hud(dt);snd.up(mode==='play'||mode==='film');mir.maj(dt);window.BEAU?BEAU.rend(dt):R.render(W.scene,cam);mir.rendre()}
list();setImg(save.img);pick(clamp(save.ch|0,0,CH.length-1));show('pick');size();
if(document.fonts&&document.fonts.load)document.fonts.load('700 40px "Barlow Condensed"').then(drawDoor).catch(()=>{});
requestAnimationFrame(frame);
window.jeu={sim,get P(){return P},get W(){return W},K,saute(){if(P.ch){if(!P.ch.fini)chargeFin();P.ch=null;W.scene.remove(pelle);P.gear=save.easy?1:0}},V:()=>V,save,leverStep,leverDrop,inp,shift,range,step,at,CH,start,R,get mode(){return mode}};
