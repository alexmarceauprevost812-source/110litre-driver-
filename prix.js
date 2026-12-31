'use strict';
/* Vrais prix relevés en ligne. Pour mettre le jeu à jour, change les chiffres ici.
   Pièces en dollars canadiens avant taxes. Les prix américains sont convertis au taux "usd".
   p : [adaptable ou courant, d'origine ou haut de gamme]. h : heures de garage (estimation).
   pose : 1 = prix déjà posé. vie : durée de vie en km (estimation pour le jeu, chemin forestier). */
const PRIX={
 date:'29 décembre 2026',usd:1.4339,diesel:2.245, /* le moulin vend moins cher que l'dépanneur : estimation */ moulin:.9,taxes:1.14975,garage:140,remorque:240,remKm:5,recup:2643,
 tonnes:49.9,
 // chiffres de jeu. Plafond d'une semaine à 2 chauffeurs : 12 tours au tonnage max, 20 000 $ de paye, 9 000 $ de fuel, 2 300 $ brut par chauffeur
 balance:172000,
 // Girardville : plafond de 20 000 $. Chapais : 14 000 à 16 000 $, fuel moins cher (5 500 $ : estimation)
 secteurs:{g:{n:'Girardville',tour:1667,litres:400},c:{n:'Chapais',tour:1334,litres:235}}, voy:12,heures:97,tour:1667,litres:400,chauf:4600,assurance:15000,plaque:3300,taux:.0795,mois:60,depart:40000,marge:-25000,
 objectif:100000,inspect:250,camions:[{n:'La réguine, 2013',d:'Pas chère. Va falloir que tu connaisses ta mécanique',p:69998,km:1250000,e:[17,58]},
  {n:'Le vieux 2013',d:'Pas cher, mais il est magané',p:130000,km:1050000,e:[38,72]},
  {n:'Le 2017',d:'Bon milieu, il a travaillé fort',p:158112,km:700000,e:[55,85]},
  {n:'Le 2020',d:'Encore solide, gros paiements',p:289849,km:450000,e:[76,96]}],trailer:75000};
const PIECES=[
 {k:'moteur',
  avec:['turbo','inj','eau'],petit:['Courroies et hoses','Antigel','Mounts de moteur'],coup:{turbo:15,eau:8},
  et:['Barre tes roues, débranche les batteries, vide l\'huile et l\'antigel','Débarque le turbo, les lignes, la culasse pis la pan','Sors pistons et liners, passe ton doigt dans les bearings','Mets les liners, pistons et bearings neufs, propres pis huilés','Remplis, laisse monter la pression d\'huile, règle les valves, écoute-le tourner'],
  n:'Moteur (in-frame)',kit:5448,kh:50,g:'mot',vie:730000,dure:'Environ 5 ans dans le bois. Mal entretenu ou avec un défaut dans le block, 2 ans',p:[25810,35848],h:0,pose:1,fatal:1,neuf:[43971,68827],neufH:28,
  signe:'Il mange de l\'huile, il fume bleu',cause:'Huile et filtres négligés, moteur forcé en bas de son gros torque : 1600 tours le Cummins, 1250 le Cat',suite:'Une bielle sort. Là c\'est un moteur réusiné au complet, pas juste un in-frame.',src:['Fleetrabbit et ATL Diesel (estimation É.-U.)','https://fleetrabbit.com/article/truck-engine-rebuild-vs-replace-calculator-2026']},
 {k:'turbo',
  avec:['huile'],petit:['Gaskets et ligne d\'huile du turbo','Filtre à air'],coup:{moteur:8,dpf:20},
  et:['Laisse-le refroidir, débranche les batteries','Débarque les clamps, la ligne d\'huile pis les boulons de la bride','Regarde les ailettes pis cherche les morceaux dans l\'intercooler','Pose le neuf avec un gasket neuf, mets de l\'huile dans la ligne avant','Pars-le au ralenti, regarde si ça coule, donne pas de gaz tout de suite'],
  n:'Turbo réusiné',g:'mot',vie:480000,p:[3596,6061],h:5,eff:'force',
  signe:'Le turbo siffle, tu perds de la force en côte',cause:'Filtre à air plein de poussière, huile vieille, moteur arrêté trop chaud',suite:'Les ailettes cassent et rentrent dans le moteur.',src:['Highway & Heavy Parts','https://highwayandheavyparts.com/product/5459711rx-cummins-isx-turbocharger-remanufactured-5459711/']},
 {k:'inj',
  avec:['huile'],petit:['Tubes et seals d\'injecteurs'],coup:{dpf:15,moteur:6},
  et:['Ferme le diesel, laisse tomber la pression, débranche les batteries','Débarque le cover, les lignes pis les clamps','Regarde les bouts : noir ou mouillé, y en a un qui pissait','Mets les neufs avec des seals neufs, bien à fond','Purge le diesel, rentre les codes dans l\'ordinateur, écoute le ralenti'],
  n:'Injecteurs (les 6)',g:'mot',vie:420000,p:[3441,10260],h:7,eff:'force',
  signe:'Le ralenti tousse, ça boit plus de diesel',cause:'Eau ou saleté dans le diesel, filtres pas changés',suite:'Un piston percé.',src:['DTIS Fuel System','https://dtisfuelsystem.com/product/4327147-set/']},
 {k:'rock',
  avec:['inj'],petit:['Gasket du cover de valves','Pushrods et rouleaux à regarder','Réglage des valves'],coup:{moteur:12,inj:10},
  et:['Moteur frette, débranche les batteries, débarque le cover de valves','Dévisse les shafts de rockers égal, un ti peu chaque','Ramasse tous les morceaux, compte-les, regarde la came pis les rouleaux','Pose les rockers neufs, huile partout, serre égal','Règle toutes les valves pis le Jacob, vire-le à la main avant de le partir'],
  n:'Rockers (le jeu complet)',g:'mot',vie:1500000,p:[2861,4087],h:6,eff:'force',
  signe:'Ça claque dans le haut du moteur',cause:'Le Cat à 2300 tours sur le Jacob. Valves jamais réglées',suite:'Un morceau tombe dans le moteur, pis le piston mange la valve.',src:['ATL Diesel, prix pour le Cat','https://atldiesel.com/products/2216991-caterpillar-c15-acert-complete-rocker-assembly-remanufactured-r-c15arckasm-nxs']},
 {k:'eau',
  avec:[],petit:['Courroie et tensionneur','Thermostat','Hoses et antigel'],coup:{moteur:10},
  et:['Laisse refroidir, ouvre jamais un rad chaud, vide l\'antigel','Débarque la courroie pis les boulons de la pompe','Regarde le trou en dessous : s\'il coulait, le seal est fini','Gratte la surface, pose la neuve avec son seal','Remplis, purge l\'air, fais-le chauffer pis check les fuites'],
  n:'Pompe à eau',g:'mot',vie:400000,p:[502,716],h:4,fatal:1,
  signe:'Ça coule en avant, la température monte',cause:'Bearing fini, antigel jamais vérifié',suite:'Le moteur surchauffe, la tête fend.',src:['Frontier Truck Parts','https://frontiertruckparts.com/product/cummins-isx-water-pump-4089910-2/']},
 {k:'comp',
  avec:[],petit:['Cartouche du sécheur d\'air','Hose de décharge'],coup:{ch:10},
  et:['Barre tes roues, vide toutes les tanks d\'air','Débarque les lignes d\'air, d\'huile, d\'eau pis les boulons','Regarde dans la ligne : du carbone, ça veut dire qu\'il passait de l\'huile','Pose le réusiné avec son gasket','Monte la pression, regarde le cut-out pis écoute les fuites'],
  n:'Compresseur à air réusiné',g:'mot',vie:500000,p:[1201,1577],h:5,eff:'frein',
  signe:'L\'air monte tranquillement, y a de l\'huile dans les tanks',cause:'Fuites d\'air qui le font forcer tout le temps',suite:'Pus d\'air, les freins collent pis tu bouges pus.',src:['Select Reman Exchange','https://selectremanexchange.com/product/dw-remanufactured-bendix-air-compressor-ba-921-3/']},
 {k:'dpf',
  avec:['nox'],petit:['Clamps et gaskets d\'exhaust'],coup:{turbo:8},
  et:['Laisse refroidir comme il faut, ça chauffe en maudit','Débarque les clamps pis les sensors','Regarde si c\'est de la cendre ou de l\'huile. De l\'huile, ça vient d\'en avant','Pose le neuf dans le bon sens, clamps neufs','Remets les compteurs à zéro dans l\'ordinateur'],
  n:'Filtre à particules (DPF)',g:'mot',vie:640000,p:[3262],h:4,eff:'force',
  signe:'Il régénère tout le temps',cause:'Trop de ralenti, injecteur ou turbo qui passe de l\'huile',suite:'L\'ordinateur coupe la puissance.',src:['Vander Haag\'s','https://www.vanderhaags.com/detailview.php?part=24776106']},
 {k:'nox',
  avec:[],petit:['Fil et connecteur'],coup:{dpf:5},
  et:['Coupe le courant, laisse refroidir','Débranche pis dévisse la sonde','Regarde si le fil a frotté quelque part','Mets la neuve avec de l\'anti-seize','Efface les codes, fais un tour'],
  n:'Capteur NOx',g:'mot',vie:230000,p:[502,799],h:1,eff:'force',
  signe:'Lumière de moteur allumée',cause:'Vibration, saleté, ralenti',suite:'L\'ordinateur te met au ralenti.',src:['Tamerx','https://www.tamerx.com/cummins-nox-sensor-2022-2026-oem-6304162-18527.html']},
 {k:'emb',
  avec:['uj'],petit:['Flywheel à resurfacer ou à changer','Pilot bearing','Seal arrière du moteur','Fourchette et bushings'],coup:{trans:8,uj:8},
  et:['Barre tes roues, mets un bon jack à transmission en dessous','Débarque le driveshaft, la transmission pis le pressure plate','Regarde le flywheel : bleu ou fendu, il est fini','Centre les disques avec l\'outil, serre égal en étoile','Règle le jeu de la pédale pis le clutch brake'],
  n:'Embrayage 15,5 pouces',g:'emb',vie:420000,p:[1504,2735],h:10,fatal:1,
  signe:'La clutch patine en côte, ça sent le brûlé',cause:'Départs chargés en côte, pied sur la pédale',suite:'Le flywheel brûle avec.',src:['Advanced Truck Parts','https://advancedtruckparts.com/products/309701-20-genuine-eaton%C2%AE-advantage-self-adjust-clutch-15-5']},
 {k:'trans',
  avec:['emb','uj'],petit:['Huile de transmission','Mounts','Lignes d\'air du shifter'],coup:{emb:20,uj:20,diff:8},
  et:['Barre tes roues, vide l\'huile, mets le jack à transmission','Débarque le driveshaft, les lignes d\'air, le bras pis la bell housing','Regarde l\'huile : de la limaille partout, ça a mangé du métal','Aligne le shaft tout droit, force pas avec les boulons','Mets l\'huile, vérifie la haute et la basse, passe toutes les vitesses'],
  n:'Transmission 18 vitesses réusinée',g:'trans',vie:800000,p:[7449,10781],h:10,fatal:1,
  signe:'Une vitesse ressort toute seule, ça grogne',cause:'Vitesses rentrées à moitié, huile jamais changée',suite:'Les dents cassent, y a de la limaille partout.',src:['Diesel Sales','https://dieselsales.com/product/fuller-rtlo18918b/']},
 {k:'uj',
  avec:['diff'],petit:['Bearing de centre','Straps et boulons neufs'],coup:{trans:8,diff:12},
  et:['Barre tes roues, transmission au neutre, chandelles','Débarque les straps, soutiens le driveshaft, il est pesant','Regarde le yoke : marqué, il va manger le neuf','Mets le neuf, garde les yokes en ligne','Graisse jusqu\'à temps que ça sorte des quatre bouts'],
  n:'Joints du driveshaft',g:'trans',vie:120000,p:[265,337],h:1.5,fatal:1,
  signe:'T\'as du slack dans tes joints, ça cogne quand tu embrayes',cause:'Joint mal serré ou pas graissé, on-off sur le fuel contre le Jacob',suite:'Le driveshaft tombe à terre.',src:['TruckSpring','https://www.truckspring.com/products/Universal-Joint-Spicer-Greaseable-SPL250__SPL250-3X.aspx']},
 {k:'diff',
  avec:['uj'],petit:['Seals de roues','Huile de différentiel'],coup:{uj:20,pt:6},
  et:['Barre l\'autre essieu, chandelles, vide l\'huile','Sors les axes, débranche le driveshaft, dévisse la pumpkin','Regarde le bouchon magnétique pis le fond du housing, ramasse la limaille','Rentre la neuve avec le jack, silicone propre','Mets l\'huile, vérifie la barrure, fais un tour à vide'],
  n:'Différentiel',g:'trans',vie:700000,p:[3420,4711],h:8,fatal:1,
  signe:'Le derrière chigne, limaille sur le bouchon',cause:'Roues qui patinent pis qui pognent d\'un coup sur la glace ou la bouette',suite:'L\'essieu barre. Remorquage obligatoire.',src:['Vander Haag\'s','https://www.vanderhaags.com/detailview.php?manufacturer=meritor&model=rt-46-160&inventorytype=rear-pda&partnumber=3200B1978&wcf=parentmodel']},
 {k:'lame',
  avec:['pt'],petit:['U-bolts neufs, on réutilise jamais les vieux','Bushings et pin de centre','Amortisseurs'],coup:{pt:15,ch:8},
  et:['Barre tes roues, lève le frame, chandelles solides','Coupe les U-bolts pis sors les pins','Regarde les hangers : si c\'est ovale, ça prend une réparation','Mets le pack neuf, pin de centre dans son trou','Resserre les U-bolts après le premier voyage chargé'],
  n:'Lames de ressort arrière (les 2)',g:'sus',vie:260000,p:[1450,2360],h:6,eff:'penche',
  signe:'Le camion penche même vide',cause:'Trous et planche à laver pris trop vite',suite:'L\'essieu se déplace, le voyage penche.',src:['Vander Haag\'s','https://www.vanderhaags.com/Search-Results.php?inventorytype=leaf-spring-rear']},
 {k:'frein',
  avec:['ch'],petit:['Slack adjusters','Seals de roues','Bushings de S-cam'],coup:{pt:6,pr:6},
  et:['Barre les roues qui restent à terre, cage les spring brakes','Débarque les roues pis les tambours','Regarde les tambours : fendus ou bleus, dehors','Pose les bandes neuves, ressorts neufs, rouleaux graissés','Ajuste la course, fais un test avant de charger'],
  kit:2667,kh:21,n:'Freins, 6 essieux posés (tambours et bandes)',g:'frein',vie:130000,p:[6024,12905],h:0,pose:1,eff:'frein',
  signe:'Ça freine long, ça chauffe',cause:'Descentes au frein au lieu du Jacob',suite:'Pus de freins dans une descente chargé.',src:['Johnson & Towers (prix par essieu, É.-U., 2025)','https://www.johnsontowers.com/special-brake-drum-reman-shoe-kits/']},
 {k:'hose',n:'Hose de turbo ou d\'eau',g:'sus',vie:120000,p:[190,484],h:1,fatal:1,
  avec:[],petit:['Clamps neuves','Les autres hoses du même âge','Antigel'],coup:{},
  et:['Laisse refroidir, ouvre jamais une hose chaude','Desserre les clamps, coupe la hose si elle colle','Regarde où elle frottait, sinon la neuve va percer pareil','Mets la neuve droite, clamps neuves','Remplis si c\'est l\'eau, pars-le, check si ça coule'],
  signe:'Ça suinte, la hose est molle ou gonflée',cause:'Vibration, frottement, vieux caoutchouc',suite:'Elle pète. Pus d\'eau ou pus de pression, t\'arrêtes là.',src:['Big Rig World','https://bigrigworld.com/air-brake-engine-other-hoses.html']},
 {k:'ch',
  avec:['frein'],petit:['Slack adjuster','Hose d\'air'],coup:{frein:10},
  et:['Barre tes roues. Cage le ressort, ça peut tuer du monde','Débranche les hoses, débarque les deux nuts pis la pin','Regarde la tige : si elle est croche, le bracket a bougé','Pose la neuve, coupe la tige de la bonne longueur','Monte l\'air, check les fuites, mesure la course'],
  n:'Chambre à air de frein',g:'frein',vie:300000,p:[154,328],h:.75,eff:'frein',
  signe:'Tu entends l\'air sortir quand tu freines',cause:'Bouette, sel, roches',suite:'Hors service à la vérification.',src:['TruckPro','https://www.truckpro.com/p/bendix-chamber-assembly-spring-and-service-brake-nt3030std-78ds/bwnt3030std-78/']},
 {k:'pd',
  avec:[],petit:['Alignement','Kingpins et bouts de tie rod'],coup:{},
  et:['Barre tes roues, lève le devant, chandelle','Dévisse les nuts en étoile','Brasse la roue : si ça joue, c\'est le bearing ou la kingpin','Mets la roue, surface propre, serre en étoile','Resserre les nuts après 80 à 160 km'],
  n:'Pneus de direction (2)',g:'pneu',vie:100000,p:[662],h:1,eff:'pneu',
  signe:'Le volant shake',cause:'Alignement pas faite, roches',suite:'Un devant qui pète chargé, c\'est le fossé.',src:['Pneus Québec','https://pneusquebec.net/11r24-5-intrasuper-is-26/']},
 {k:'pt',
  avec:[],petit:['Jantes','Valves','Nuts et studs'],coup:{ch:6},
  et:['Barre tes roues, lève l\'essieu, chandelle','Débarque les doubles, vide l\'air avant','Regarde les jantes : fendues, elles vont au scrap','Mets les deux pneus de la même grandeur ensemble','Mets la pression, resserre après 80 à 160 km'],
  n:'Pneus de traction (8)',g:'pneu',vie:90000,p:[2784,3104],h:4,eff:'pneu',
  signe:'Coupures dans les flancs, pus de crampons',cause:'Roches, souches, roues qui patinent',suite:'Il éclate et abîme la jante.',src:['Pneus Québec','https://pneusquebec.net/11r24-5-lotour-fr208/']},
 {k:'pr',
  avec:[],petit:['Jantes','Valves','Garde-boue'],coup:{ch:5},
  et:['Trailer vide, barre-la, lève l\'essieu','Débarque les roues, vide l\'air avant','Regarde les seals : de l\'huile sur le tambour, faut le faire','Mets les neufs, doubles égaux','Mets la pression, resserre après 80 à 160 km'],
  n:'Pneus de remorque (12)',g:'pneu',vie:110000,p:[3672],h:6,eff:'pneu',
  signe:'Usure en escalier',cause:'Tournants serrés, mauvaise pression',suite:'Il éclate et arrache les garde-boue.',src:['Pneus Québec','https://pneusquebec.net/collections/pneus-24-5']},
 {k:'bat',
  avec:['alt'],petit:['Câbles et cosses'],coup:{alt:10,dem:10},
  et:['Coupe tout, lunettes, enlève le négatif en premier','Débarque les cosses pis la barre','Regarde les câbles : verts en dedans, ils sont finis','Mets les 4 neuves ensemble, jamais une seule','Positif en premier, négatif en dernier, graisse les cosses'],
  n:'Batteries (4)',g:'elec',vie:180000,p:[739,852],h:1,cour:1,
  signe:'Il force pour partir le matin',cause:'Grands frettes, vibration',suite:'Il part pas, tu perds ta journée.',src:['Camions Sicard, Québec','https://www.camionsicard.ca/produit/batt-12v-gr31-cca925/']},
 {k:'alt',
  avec:['bat'],petit:['Courroie et tensionneur'],coup:{bat:25},
  et:['Enlève le négatif des batteries','Détends la courroie, débranche les fils','Regarde la courroie : fendue, change-la','Pose le neuf, poulie en ligne','Pars-le : vise autour de 14 volts'],
  n:'Alternateur',g:'elec',vie:190000,p:[443,614],h:1.5,cour:1,
  signe:'Les lumières baissent au ralenti',cause:'Poussière, courroie lousse, trop de lumières',suite:'Les batteries se vident, il meurt.',src:['Truck Service Co','https://store.truckserviceco.com/genuine-delco-remy-28si-new-alternator-1/']},
 {k:'dem',
  avec:['bat'],petit:['Câble du démarreur','Dents du flywheel à regarder'],coup:{bat:15},
  et:['Enlève le négatif des batteries, barre tes roues','Débranche les fils, soutiens-le, c\'est pesant','Regarde les dents du flywheel dans le trou','Pose le neuf, contacts propres','Rebranche, essaye-le trois coups'],
  n:'Démarreur',g:'elec',vie:420000,p:[519,697],h:1.5,cour:1,
  signe:'Il fait clac, il vire pas',cause:'Batteries faibles, démarrages longs',suite:'Il part pas, faut un camion de service.',src:['Truck Service Co','https://store.truckserviceco.com/genuine-delco-remy-39mt-new-starter-8200308/']}];
// Entretien. km et h : le premier atteint. sem : semaines. use : ce qui s'use plus vite si tu sautes ton tour.
/* Dans le bois, y a deux moteurs : le Cummins 600 pis le Caterpillar. Prix américains convertis au taux "usd". */
const MOTEURS={
 cum:{n:'Cummins 600',moteur:{},turbo:{},inj:{}},
 cat:{n:'Caterpillar',
  moteur:{kit:6437,p:[22942],neuf:[28678,43017],src:['Diesel Power Group, prix de départ (É.-U.)','https://dieselpowergroup.com/engine-model/cat-c15/']},
  turbo:{p:[3750],src:['JM Turbo, les deux turbos du C15 ACERT','https://www.jmturbo.ca/turbocharger-fit-caterpillar-c15-acert-twin-turbocharger-high-pressure-turbo']},
  inj:{p:[2151,3298],src:['DTIS Diesel','https://dtisdiesel.com/product/20r1298-c-15-6-injectors-set-2400-00-1200-00-core-free-shipping-in-all-orders/']}},
 ure:{n:'À l\'urée',moteur:{},turbo:{},inj:{}}};
for(const k of['moteur','turbo','inj'])Object.assign(MOTEURS.cum[k],(({p,kit,neuf,src})=>({p,kit,neuf,src}))(PIECES.find(p=>p.k===k)));
/* Le passé d'un usagé : c : chances, m : usure du moteur. Un défaut de block part juste avec un autre moteur. */
const PASSES={
 bon:{c:.35,m:.85,n:'Ben entretenu, les factures sont là'},
 normal:{c:.3,m:1,n:'Entretien correct, rien de caché'},
 parke:{c:.2,m:1.35,n:'Il a été parké tout un hiver : seals secs, batteries faibles, hoses fatiguées'},
 block:{c:.15,m:2.5,n:'Défaut dans le block : ce moteur-là fera pas plus que 2 ans'}};
const poseMoteur=m=>{const M=MOTEURS[m]||MOTEURS.cum;for(const k of['moteur','turbo','inj'])Object.assign(PIECES.find(p=>p.k===k),MOTEURS.cum[k],M[k])};
const ENTRETIEN=[
 {k:'huile',et:['Barre tes roues, moteur tiède, bac en dessous','Ôte le bouchon pis les filtres','Regarde l\'huile : brillante, c\'est du métal. Laiteuse, c\'est de l\'antigel','Filtres neufs, seal huilé, bouchon neuf','Remplis, pars-le, check la pression pis le niveau'],n:'Vidange et filtres à huile et diesel',km:40000,h:200,sem:2,p:612,hr:1.5,use:['moteur','turbo','inj'],d:'Dans l\'bois, aux 200 heures : un truck à deux chauffeurs vire environ 97 heures par semaine, ça fait aux 2 semaines, le vendredi. 3 seaux de 15W-40 et le kit de filtres. Quantité d\'huile estimée.',src:['Cummins X15, service sévère','https://mart.cummins.com/imagelibrary/data/assetfiles/0064269.pdf']},
 {k:'graisse',et:['Barre tes roues, cale-les','Nettoie toutes les zerks','Cherche ce qui joue pendant que t\'es en dessous','Pompe jusqu\'à temps que la vieille graisse sorte','Mesure la course des freins'],n:'Graissage et ajustement des freins',sem:1,p:0,hr:1,est:1,use:['uj','ch','frein','lame'],d:'À toutes les semaines, le vendredi. Main-d\'oeuvre seulement.'},
 {k:'aju',et:['Barre tes roues, cale-les','Ouvre la trappe en d\'sous de la cloche','Ajuste la clutch : un pouce et demi de jeu à la pédale','Graisse le bearing pis la fourche','Ferme la trappe, essaye ta pédale'],n:'La cloche : ajustement de la clutch',sem:4,p:0,hr:.7,est:1,use:['emb'],d:'Aux mois, le vendredi. Main-d\'oeuvre seulement.'},
 {k:'htrans',et:['Barre tes roues, transmission chaude, bac en dessous','Ôte le bouchon du bas','Regarde l\'aimant du bouchon','Remets le bouchon, remplis jusqu\'au bord du trou','Fais un tour pis regarde encore le niveau'],n:'Huile de transmission',h:500,p:0,hr:1,coter:1,use:['trans'],d:'Hors route, saleté sévère : aux 500 heures, niveau vérifié aux 40 heures.',src:['Eaton TRSM0890','https://www.eaton.com/content/dam/eaton/products/transmissions/vehicle-transmissions/service-manuals/eaton-fuller-heavy-duty-transmissions-service-manual-trsm-0890-en-us.pdf']},
 {k:'hdiff',et:['Barre tes roues, bac en dessous','Ôte les bouchons des deux différentiels','Regarde la limaille sur l\'aimant','Remets les bouchons, remplis jusqu\'au bord','Nettoie les reniflards'],n:'Huile de différentiels',km:193000,p:0,hr:1,coter:1,use:['diff'],d:'Environ 120 000 milles, source secondaire.',src:['Fleetrabbit','https://fleetrabbit.com/blogs/post/eaton-allison-transmission-fluid-pm']},
 {k:'valves',et:['Moteur frette, débranche les batteries','Débarque le cover de valves','Regarde les cames pis les rouleaux','Règle chaque cylindre au point avec la feeler gauge','Cover, gasket neuf, écoute-le'],n:'Réglage des valves',km:800000,h:10000,p:0,hr:3,use:['moteur','inj'],d:'Main-d\'oeuvre seulement.',src:['Cummins X15','https://mart.cummins.com/imagelibrary/data/assetfiles/0064269.pdf']},
 {k:'verif',n:'Vérification mécanique SAAQ',sem:26,p:250,hr:0,use:[],d:'Camion lourd, 210 à 250 $ chez un mandataire. Aux 6 mois dans le jeu.',src:['Certi-Centre','http://www.certicentre.com/inspections-mecaniques.aspx']}];
// Conduite douce : ce qui sauve la réguine
const DOUX=['Au chargement, la première arrime va en avant : le poids colle sur tes essieux de truck pis t\'as ta traction pour reculer','Virée trop courte, à vide : mets de l\'air dans ta lift. Elle descend plus bas que les essieux fixes, lève l\'arrière, pis ton trailer pivote dessus. Chargé, ça marche pas ben','Reculer chargé, ça va jamais ben : vire avant de te faire charger','Chargé dans une côte, décolle en Low, pis mets l\'auxiliaire sur la low si t\'en as une : la clutch force moins pis la driveline mange pas de coup','Check ton pyro en montant : passé 1250, slaque ou baisse une vitesse, même si le moteur serait capable de rester en 5','Après une grosse côte, laisse-le tourner au ralenti 3 à 5 minutes avant de l\'arrêter, le turbo doit refroidir','Avec un Cat, jamais 2300 tours sur le Jacob : les rockers sautent. Baisse tes tours avant. Le Cummins l\'endure mieux','Jacob toujours ouvert, joue avec 2, 4 ou 6 têtes pour ajuster ta descente','Pas de on-off sur le fuel à 6 têtes : la driveline mange les contre-coups','Petite vitesse, 10 PSI sur la pédale : ça use un peu, ça chauffe pas','Dans la planche à laver pis les têtes de roche, baisse tes têtes et mets un peu de frein','70 à 90 PSI, c\'est pour les urgences'];
const FILPRIX=11; // union 4/0, 7,99 $ US chez FinditParts
const JANTE=990.56; // jante d'aluminium 22,5 x 8,25, amazon.ca, vue le 30 décembre 2026
const AUTRES=[['Radiateur','1 196 $','Olson Radiator','https://www.olsonradiator.ca/product-page/2008-2014-kenworth-t800-truck-radiator'],['Coussin d\'air','268 à 452 $','OH Canada Supply','https://ohcanadasupply.ca/heavy-duty-fleet/air-springs'],['Slack adjuster','173 à 320 $','OH Canada Supply','https://ohcanadasupply.ca/heavy-duty-fleet/new-slack-adjusters'],['Jante d\'aluminium','991 $','Amazon','https://www.amazon.ca/Alcoa-Wheels-22-5x8-25-Polished-10x285mm/dp/B09TL9K5SR'],['Chaînes à neige doubles','299 $','Toronto Trailers','https://torontotrailers.com/product/11x22-5-dual-v-bar-tire-chains/'],['Huile de transmission synthétique, 18,9 L','462 $','Sinto','https://www.sintoexpert.com/en/cd-50-189l-2'],['Chaîne 3/8 grade 70','75 à 90 $','Princess Auto','https://www.princessauto.com/en/product/PA1000003039']];
const ROUES={n:'Tes roues pis ton inspection',l:['Le chaud et le froid font slaquer les nuts. Un chauffeur qui resserre pas ses roues, truck et trailer, c\'est mal vu','Environ aux 60 km, tu t\'arrêtes : fais le tour, regarde tes roues, resserre, check ton bois pis tes chaînes. Sur les chantiers, c\'est obligatoire','Serre en étoile, à la clé dynamométrique, au torque du fabricant. Après une roue changée, resserre après 80 à 160 km','Signes : traces de rouille ou lignes brillantes autour des nuts, trous ovales, roue qui wobble','Si tu continues : le pneu tourne sur le rim, casse la valve pis fait un flat, le centre de la roue s\'accote pis finit, ou tu perds un set de roues','Une jante d\'aluminium neuve : 990,56 $ sur amazon.ca']};
const SPARE={n:'Ce que tu traînes dans le truck',d:'Pour te dépanner sur le bord du chemin. C\'est une liste de départ, ajoute les tiennes :',l:['Hoses d\'air et raccords, clamps de toutes les grandeurs','Hoses de radiateur et antigel','Belts du moteur','Croisillon de driveshaft et ses boulons','Filtre à diesel, antigel à air','Fuses, lumières, bout de gros fil, unions et crimpeuse','Huile à moteur','Nuts, studs, clé de roues et barre','Chaîne et binder de spare','Tape, tie-wraps, lampe, gants secs']};
const PYRO={n:'Le pyro, la fan pis le radiateur',l:['Le pyromètre lit la chaleur du gaz d\'échappement au turbo, pas le métal. Dans le jeu, la sonde est avant le turbo. Après le turbo, ça lit souvent 200 à 300 °F de moins : sache où est la tienne','Banks, un fabricant de pièces diesel, donne environ 1250 °F en continu, 1300 °F au maximum, avant le turbo. J\'ai trouvé aucune limite chiffrée publiée par Caterpillar ou Cummins : demande à ton mécano','Forcer en bas des tours dans une grosse vitesse : beaucoup de fuel, pas assez d\'air, ça chauffe. Une vitesse plus bas, le moteur respire plus pis le pyro descend. Rendu haut dans les tours, slaque le fuel à la place','Ce qui lâche en premier : le turbo, les soupapes d\'échappement, le collecteur, la tête. Sur les vieux moteurs, l\'aluminium des pistons aussi. Les dégâts s\'additionnent','Signes : boucane noire, perte de force, boost plus bas, sifflement. Filtre à air bouché ou fuite de boost, le pyro monte aussi','Moteur crinqué pas mal : ça prend le gros radiateur, le kit d\'ordi du moteur pis la fan 12 pales pour tirer plus d\'air. L\'hiver, normalement, 8 pales','Caterpillar demande au moins 3 minutes de ralenti après une grosse charge, Cummins 3 à 5'],src:[['Banks Power','https://official.bankspower.com/tech_article/why-egt-is-important/'],['ISSPRO','https://www.isspro.com/service-tech-support/tech-corner.html']]};
const FICHES={n:'Le feeling pis la fiche',l:['Dans le jeu, le gros torque est à 1600 tours pour le Cummins et à 1250 pour le Caterpillar : c\'est le feeling d\'un chauffeur de bois. Sur papier, les deux fiches disent 2 050 lb-pi à 1200 tours','Le manuel du Caterpillar C15 dit de jamais dépasser 2100 tours avec le frein moteur, ni 2300 en aucun temps','Pour le Cummins, un extrait de manuel dit de pas dépasser les tours gouvernés avec le frein moteur. Des chauffeurs disent qu\'il l\'endure, mais la compagnie le garantit pas','Y a pas deux trucks montés pareils : modèle, gears, code des injecteurs. Un moteur plus crinqué tire plus, chauffe plus pis dure moins','Moteur à l\'urée : silencieux, pas de boucane noire, le plus fort sur le Jacob. Mais plus endormi au changement de vitesse, pis un peu moins de tire. Le Cummins 600 et le Cat sans urée sont plus primes. Dans le jeu, les prix du moteur à l\'urée sont ceux du Cummins']};
const ACOTER=['Fan 8 ou 12 pales','Gros radiateur pour moteur crinqué','Filtre à air','Antigel','Huile de différentiel','Amortisseurs','Bearings et seals de roues','Rechapage','Phares et pare-brise','Poteaux de trailer','Réparation de carrosserie après un renversement'];
