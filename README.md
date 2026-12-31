# Voyage de bois

Jeu de camion de bois en 3D, en québécois. 110 000 livres de bois, un vrai bras de vitesse, des côtes, de la bouette pis de la neige.

![Un camion chargé passe entre les roules de bois, dans la grande coupe](images/grande-coupe.jpg)

## Des images du jeu

| | |
|---|---|
| ![Dans la cabine, les roules de bois su'l bord](images/cabine.jpg)<br>Dans la cabine, les roules de bois su'l bord | ![La chargeuse met la première arrime en avant](images/chargement.jpg)<br>La chargeuse met la première arrime en avant |
| ![La grosse montagne, en 3 avec les 6 têtes de Jacob](images/montagne.jpg)<br>La grosse montagne, en 3 avec les 6 têtes de Jacob | ![Trop à pic : le loader te pousse jusqu'en haut](images/cote-a-loader.jpg)<br>Trop à pic : le loader te pousse jusqu'en haut |
| ![Le bûcher d'hiver, à -18](images/hiver.jpg)<br>Le bûcher d'hiver, à -18 | ![Rendu au moulin, la balance en avant](images/moulin.jpg)<br>Rendu au moulin, la balance en avant |

Au garage, le calendrier suit les vraies saisons :

![Le calendrier du garage, en septembre](images/calendrier.jpg)

## Installer sur ton ordinateur

**Windows 11 :** ouvre PowerShell, colle ça, pis fais Entrée :

```powershell
irm https://raw.githubusercontent.com/alexmarceauprevost812-source/110litre-driver-/main/installer.ps1 | iex
```

**Linux :** ouvre un terminal, pis colle ça :

```bash
curl -fsSL https://raw.githubusercontent.com/alexmarceauprevost812-source/110litre-driver-/main/installer.sh | bash
```

Un raccourci « Voyage de bois » apparaît sur ton bureau. Une fois installé, le jeu part même sans Internet. Pour le mettre à jour, double-clique sur « Mettre a jour Voyage de bois », ou colle la même commande encore. Pour l'enlever, efface le raccourci pis le dossier `%LOCALAPPDATA%\VoyageDeBois` (Windows) ou `~/.local/share/voyage-de-bois` (Linux).

## Jouer

Ouvre `index.html` dans un navigateur. Garde tous les fichiers dans le même dossier. Sans Internet, le jeu marche pareil, juste la police d'écriture change.

| Touche | Ce que ça fait |
|---|---|
| W ou flèche du haut | Gaz |
| S | Clutch : arrêté, pèse dessus pour rentrer une vitesse, en avant ou sur le reculons. En roulant, t'en as pas besoin |
| A et D, ou les flèches | Tourner |
| Espace ou flèche du bas | Frein. Un petit coup donne 10 PSI, tiens-le pour monter à 90 |
| 2, F ou clic sur le pommeau | Lève ou descend la clanche, basse ou haute |
| Q | Descend tes vitesses. Un p'tit coup : une demie. Une seconde : une pleine. Deux secondes, ou deux coups vites : deux vitesses. Trois secondes : direct dans la bonne, de la 5e à la 1re |
| X | Jacob : 6, 4, 2 têtes, fermé |
| 4, 5, 6 | Jacob à 2, 4 ou 6 têtes. 0 le ferme |
| E | Monte une vitesse pleine |
| Souris sur le bras | Dans la cabine, pogne le pommeau pis rentre ta vitesse. Tiens-le ferme jusqu'au fond |
| Clic sur le bouton gris, ou V | Coupe ta vitesse en deux, comme sur une 18. Dans le garage, tu peux mettre une 13, bouton rouge : ça coupe juste en haute |
| Switchs JACOB dans le dash | La première l'allume, la deuxième choisit 2, 4 ou 6 têtes |

La Low est en bas à gauche sur le bras, sous le reculons. Deux km/h, mais c'est elle qui décolle un voyage dans une côte.

| Touche | Ce que ça fait |
|---|---|
| R | Monte tes vitesses. Un p'tit coup : une demie. Une seconde : une vitesse pleine. Deux secondes : il en saute une, de la 1re à la 3e. Il lève la haute tout seul |
| Y | Parler au CB |
| B | Béquilles du trailer |
| T et G | Auxiliaire : monte ou baisse |
| H | Criard |
| C | Changer de vue |

Sur téléphone, tout se fait avec les boutons à l'écran.

## Mon camion

Trois modèles (classique, hors-route, long nez), Cummins 600 ou Caterpillar, tes couleurs, tes lumières, ton nom sur la porte. Le moteur change les prix de réparation, le son pis la conduite : gros torque à 1600 tours pour le Cummins, qui monte vite en tours, 1250 pour le Cat, plus gros pis plus lent. Un moteur toffe environ 5 ans.

Le code des injecteurs : d'origine, crinqué ou au boutte. Crinqué pas mal, ça prend le gros radiateur pis la fan 12 pales. L'hiver, 8 pales. Le moteur à l'urée est silencieux, plus fort sur le Jacob, mais plus endormi. Les autres font de la boucane noire.

## Le pyro

En montant, checke ton pyro. Passé 1250 °F, slaque ou baisse une vitesse, même si le moteur serait capable de rester en 5. Trop longtemps passé 1300, le turbo fond. Ce sont des chiffres de jeu, avec la sonde avant le turbo : pour un vrai camion, demande à ton mécano.

## Tes roues et l'inspection

Le chaud et le froid font slaquer les nuts. Aux panneaux « Arrêt, tire, roues » (le carré jaune sur le GPS), arrête-toi, fais le tour, resserre, check ton bois. Si tu passes tout droit, t'as un avis. Si ça wobble, arrête : tu peux faire un flat ou perdre un set de roues.

## Verser

Au centre du chemin, le camion est solide : il penche et balance, mais il verse pas. Au printemps, l'été et l'automne, le bord renfonce et peut faire virer ton voyage. L'hiver, le bord est gelé dur, c'est le fossé qui est dangereux.

## La niveleuse

Elle gratte le chemin devant toi. Derrière elle, plus de trous ni de planche à laver. Appelle-la au CB avant de passer, elle se tasse.

## Carrière

3 tours dans le jeu, c'est une semaine pleine. Tu commences avec un camion de base, pis les morceaux se débarrent avec les semaines.

1. Tu regardes ton camion rouler vide sur le grand chemin. Écoute la radio : le chargeur et les gars chargés te disent comment est la virée et qui écoute pas.
2. Au chemin secondaire, tu prends le volant. Là, deux trucks se rencontrent pas.
3. Au bout, une virée en T : fais ta loupe, dépasse le T, recule ton trailer dedans, ressors le nez vers le moulin. Des fois elle est trop courte : à vide, mets ta lift en pivot, le trailer vire plus serré.
4. Le chargeur arrive en arrière de toi. C'est lui le boss : il fait la première arrime en avant pour ta traction, pis il te dit recule, avance ou prochaine roule. Étire tes miroirs pour voir plus large que le trailer.
5. Chargé, tu fais 10 km de chemin secondaire. Les gars à l'écoute se parquent d'avance dans une loupe : quand tu les vois, ils sont déjà parqués. Des fois, un gars te demande de prendre la loupe : tu rentres de face, t'attends, tu ressors par l'autre bout. Un gars pas à l'écoute, ça arrive à peu près un tour sur trois. Le face à face, c'est rare.
6. Tu regardes ton voyage descendre au moulin, pis tu vois ta paye et ta note de recul sur 10.

Les chauffeurs jasent à la radio et te parlent par ton nom (dans « Mon camion »). Réponds avec les boutons, ou N et M au clavier. Ce qu'ils disent du chemin est vrai.

Au début, tu passes à l'atelier : l'image de ta compagnie, des stickers, du chrome et des lumières LED blanches. Plus t'en mets, plus tu vois loin la nuit. En carrière ça se paye, en mode libre c'est gratuit.

Ton camion de carrière et ton camion du mode libre sont séparés.

## Mode propriétaire

- Achète une réguine ou un camion plus neuf. Tu commences avec 40 000 $, tu gagnes à 100 000 $.
- Chaque usagé a un passé caché : ben entretenu, parké un hiver, défaut dans le block. Fais-le inspecter avant d'acheter.
- La paye rentre. Le diesel, les paiements, l'assurance et les bris sortent.
- Rouge, c'est cassé. Jaune, ça a mangé le coup ou ça se change en même temps.
- Fais réparer au garage, ou répare toi-même étape par étape.
- Le bon tour : fais ton chemin assez vite, sans avis, et ta semaine compte 12 tours au lieu de 11.
- Dans « Mes chiffres », mets ta paye par tour, ton fuel et tes chauffeurs.

> Ce sont des chiffres de jeu, pas un revenu garanti. À Girardville, ça s'est déjà dit qu'un camion pouvait aller à 20 000 $ dans une semaine, avec le bon tour pis la balance au tonnage max.

## L'auxiliaire

Une deuxième boîte de gears derrière la transmission, avec un petit bras à côté du siège. Tu l'installes dans « Mon camion ». Low sert à décoller chargé dans les côtes : plus fort et moins vite, High court plus sur le grand chemin. Lâche le fuel pour la changer. Les rapports du jeu sont des estimations.

## La loi des ponts

Le pont prend 172 000 livres avec les 2 béquilles à terre. Chargé, garde-les à terre le plus possible. Personne va savoir si tu les avais levées en passant, c'est à toi d'y penser. Le poids est vérifié à la balance, à l'arrivée. Trop pesant, le surplus est pas payé, c'est noté à ton dossier et, des fois, y a une amende. Les montants sont des chiffres de jeu, dans l'ordre de grandeur du Code de la sécurité routière du Québec.

Ce qui compte le plus sur le chantier, c'est la sécurité : 30 km/h sur les ponts. À 37, c'est deux semaines off sans paye.

Sur un ordinateur, y a pas de pédales à l'écran : gaz avec la flèche du haut, frein avec Espace ou la flèche du bas, clutch avec S. Sur un téléphone, elles sont en bas à droite, pis tu tournes en glissant ton doigt sur le volant. Tu peux changer ça dans le garage.

## Le studio de chemins

Dans le menu, « Studio : crée ton chemin ». Dessine ton chemin sur la carte, en glissant ou point par point. Lève des montagnes, creuse des vallées, mets des montées pis des descentes, ou tire la ligne du profil. Place tes ponts, tes parkings pis la pelle. Choisis la température pis la sorte de chemin, pis roule-le. Tu peux en garder 10. « Au hasard » t'en invente un.

## Le moulin

Chargé, tu conduis le grand chemin jusqu'au moulin, pis y est plus long qu'avant. Rendu là, ça travaille : les billots montent, la scie vire, les planches sortent, le loader les range. Tu peux remettre l'animation avec le bouton « Chargé, jusqu'au moulin ».

Au bout du grand chemin, tu rentres dans la cour. Embarque sur la balance, à droite, pis arrête : ton poids s'affiche au tableau. Après, va te placer à côté de la grosse pelle. Elle te vide en trois bouchées.

En carrière, tu choisis : regarder l'animation du grand chemin ou le conduire toi-même, vide jusqu'à la sortie du chemin secondaire, pis chargé jusqu'au moulin.

## Le gars de la chargeuse te guide

Quand tu recules ou t'avances à lui, il te dit combien de pieds y te reste : « 15 pieds… 10… 5… Woh ! Bouge pus ». Pareil au reculons dans le T. Il te dit aussi de quel bord ton derrière s'en va pis comment braquer pour te reprendre. Vide, ton truck braque pas mal plus serré que chargé.

## Charger dans une côte ou une descente

La place où tu charges change : des fois c'est plat, des fois c'est dans une côte, des fois dans une descente. Dans une côte, décolle en Low. Dans une descente, décolle en 3 : la gravité fait le reste. À plat, chargé, la 3 fait forcer ta clutch.

Quand y mouille, la niveleuse gratte pas.

## Jaser en attendant

Pendant qu'il te charge ou qu'il te vide, le gars de la chargeuse jase : une joke, sa fin de semaine, pis il te demande la tienne. Réponds avec les deux boutons (N et M), ou parle dans ton casque. Il finit sa phrase avant de te dire de reculer.

## Débarquer pendant le chargement

Pèse sur « Débarque » : serre tes roues, vérifie tes pneus (tu peux sauver un flat), pis lave tes vitres. À sec, tes vitres se salissent quasiment pas. Quand y mouille pis que t'en suis un de proche, c'est l'enfer : ton pare-brise pis tes lumières se remplissent de bouette. Slaque, pis arrête à bonne place pour les laver (« Débarque » sort dès que t'es arrêté pis sale). Ça paye pas plus que rester assis, mais le gars de la chargeuse le remarque.

## Rester concentré

Quand un truck s'en vient, la jase à la radio arrête pis le jeu te le dit avec son kilomètre pis la loupe qui te reste. Dans la loupe, y te dit si ton derrière dépasse encore dans l'chemin pis de combien de pieds avancer, pour pas finir nez à nez.

## Truck en panne dans le grand chemin

C'est rare, au volant comme dans l'animation. Arrête, débarque faire le tour, pis dis au CB c'qu'y a de brisé. Après : baisse tes pattes, débranche l'air, tire ta pin, pinne son trailer juste pour le tasser su'l bord, dépinne-le, pis retourne chercher le tien. Ou ben attends la dépanneuse, ça prend quinze minutes.

## Les airlifts

Dans « Mon camion » : la grosse suspension à l'air avec les essieux. Un trailer de 110 000 livres en prend 2, le plus gros en avant, le plus petit en arrière. De même, y a moins de poids sur le camion : ses pneus pis ses lames durent plus longtemps. Ton voyage penche moins dans les grosses courbes, ça cogne moins dans les trous pis ça pousse mieux en montant. L'été, tes pneus chauffent moins : tu peux rouler à 75 avec deux gros, à 70 avec deux moins chers, au lieu de 60. En carrière, le gros est à 20 000 $. Le moins cher est à 11 000 $ (estimation pour le jeu) : y fait la job, mais des fois une balloune perce, 340 $.

## Un 2e camion

En carrière, dans « Au garage », onglet « Mes trucks ». Ça prend l'argent (15 % comptant pis un coussin) et le moulin qui veut : c'est lui qui a l'dernier mot. Y regarde surtout s'y aurait trop de trucks dans sa flotte, pis ton dossier, qui monte quand tu roules sans avis pis qui descend quand tu verses. La réponse prend 2 à 3 semaines. S'il dit non, tu peux redemander. Après, engage deux chauffeurs : chacun a sa paye, sa vitesse pis sa façon de maganer un truck. Y roulent pendant que tu fais tes tours.

## Le vendredi, c'est l'entretien

En carrière, à la fin de ta semaine : graisse ton truck à toutes les semaines, change ton huile aux 200 heures (à deux chauffeurs, le truck vire environ 97 heures par semaine, ça fait aux 2 semaines), pis ajuste ta clutch dans la cloche aux mois. Tu le fais toi-même dans tes 5 heures du vendredi, tu payes juste les pièces. Si tu sautes le graissage, ton truck s'use plus vite pis tes joints pètent plus souvent.

## Réparer dans l'bord du chemin

L'alternateur : quand ta lumière de batterie allume, arrête-toi à bonne place : tasser la strap, 4 bolts, 2 fils. Le plus long, c'est sortir les outils. Le joint de driveline : y peut péter en décollant chargé dans une côte, surtout si t'es pas en Low. C'est 8 bolts à changer, quinze minutes. Le tuyau d'antigel : quand ça boucane blanc, c'est deux collets pis un tuyau à changer. Si t'attends trop, le moteur meurt.

## Le chemin défonce

À force de passer chargé, surtout quand y mouille, le bord droit défonce. Trop défoncé, tu verses : passe à côté, tranquillement, pis dis-le à la niveleuse au CB. Au prochain voyage, c'est réparé.

## L'antenne du CB

Des fois ton antenne tombe, des fois y a de l'eau dans l'contact, surtout quand y mouille. Tu pognes pus personne pis y t'entendent pas. Arrête à bonne place : sèche le contact, ou visse ton antenne de spare, ça prend deux minutes. T'en as une dans l'truck.

## La sableuse

L'hiver, appelle la sableuse au CB : a sable les côtes pis les détours. Les boutes drettes, a les laisse de même.

## La chaleur

La température est en haut de l'écran. À 22 °C pis plus, chargé, reste à 60, sinon tes pneus chauffent pis y pètent.

## Les trois chaînes

Une fois chargé, tu passes une chaîne par arrime : en avant, dans l'milieu, en arrière. Pour chacune, sors le p'tit bras en bas de ton trailer, la chargeuse passe la chaîne par-dessus ton bois, pis barre ton tendeur en deux coups (bouton orange, ou Entrée). Si tu pars avant d'avoir fini, tu perds du bois pis t'as un avis ; plus y te manque de chaînes, plus t'en perds. Au moulin, ôte tes trois chaînes avant de te faire vider.

## Manquer sa vitesse dans une grosse côte

Chargé, dans une côte de plus de 8 % (7 % l'hiver), si t'arrêtes, tu redécolles pas. Pèse sur « Viens me pousser ! » ou sur Y : la chargeuse te pousse juste pour décoller, elle se tasse à côté pis elle arrête. Là, tu donnes le full. Ou ben recule en bas pis reprends ton élan. Se faire pousser coûte 240 $ en carrière.

Si c'est un autre truck qui t'a fait arrêter (face à face ou nez à nez), t'es pas pogné : tu peux redécoller dans la côte, en Low ou en 1, pis monter tes vitesses.

## Manquer son tour au reculons

Ton trailer s'en va sur le bord en reculant ? Arrête pis appelle la chargeuse (bouton ou Y) avant d'être dans l'clos. Elle te redresse dans l'milieu du chemin, pis ça coûte rien.

## Attendre la chargeuse

Elle est pas toujours à côté : ça peut prendre du temps avant qu'elle arrive. En attendant, dis au CB « Camion bloque le chemin ! » (bouton ou Y), les autres vont attendre. Si tu l'dis pas, t'as un avis. « Passe l'attente » saute ce bout-là.

## Parler au CB avec ton casque

Pèse sur « Casque » une fois pis donne la permission à ton micro. Après, clique sur « CB » (ou Y) pis parle : « Chargé au 12 », « Camion bloque le chemin », « Viens me pousser », ou jase. Les gars te répondent. Ça prend Chrome ou Edge pis internet : c'est le navigateur qui transforme ta voix en texte, pis il l'envoie à son service pour ça. Le jeu garde rien. Ce sont les chauffeurs du jeu qui répondent, pas d'autres joueurs.

Le héros s'appelle Alex ou Marceau, tu choisis en haut du menu. Tu peux écrire un autre nom dans « Mon camion ». À la radio, les gars t'appellent par ton nom.

Le gaz au fond pis le moteur au boutte : grosse fumée noire par les deux pipes. Les moteurs à l'urée en font moins.

Arrêté au chargement, pèse sur « Cruise » (ou U) : le moteur vire à 1 000 tours, ta pression d'huile est meilleure. Au ralenti longtemps, tu glaces tes cylindres pis y s'usent ovales : en carrière, ton moteur s'use plus vite. La cruise se ferme toute seule quand tu pars.

## Les pneus

Voyage fini, fais le tour de tes pneus avant de remonter. Si t'as un flat, tu le changes au garage. Un flat au chargement : passe ta chaîne sur l'essieu pis lève-le un peu, sinon le pneu d'à côté prend toute la charge pis t'en fais un 2e sur le même essieu.

## Nez à nez

Des fois, la loupe est trop loin : le gars vide met son devant dans l'fossé pour te donner d'la place. Passe ben à droite, tranquillement.

T'es chargé, l'autre est vide : c'est lui qui recule jusqu'au parking en arrière. Il lève sa clanche pour aller plus vite. Toi aussi, sur le reculons, lève la tienne avec 2 : tu recules plus vite, pis ta clutch glisse un peu.

## Dans l'clos

T'as pris le fossé, ou ben t'es viré sur le côté ? Pèse sur « Chus dans l'clos ! » ou sur Y. La chargeuse s'en vient, elle te vide, elle te sort de là, pis elle te recharge. Chargé, la niveleuse est pas capable de te sortir. Si t'es vide, elle te tire avec une chaîne. Ça te coûte une minute. En carrière, le dépannage sort de ta caisse, pis virer sur le côté brise du stock.

## La sortie à gauche

Le chemin le plus dur, copié à l'oeil d'un vrai trajet de nuit. Les virages pis les distances sont estimés. Après la pelle pis les buttes de terre, tu sors à gauche dans un petit chemin de terre.

## L'arrêt obligatoire du 50

En carrière, chargé dans l'grand chemin, t'arrêtes au kilomètre 50, à peu près. Tasse-toi à droite dans l'élargi, vérifie ton voyage, pis regarde tes pneus pis tes roues. Des fois, le bois s'est tassé pis une chaîne a slaqué : redonne un coup de bras. T'as l'temps ? Lave tes vitres. Le jeu te dit à combien est le truck en arrière : s'y est proche, laisse-le passer avant, sinon y garroche sa poussière dans tes vitres propres. Si tu passes tout drette, c'est un avis, pis tu peux perdre du bois.

## Le frein à aimants

Ça se pose dans « Mon camion », 20 000 $ en carrière. Un bras à 4 positions su'l dash : touche Z pour monter d'un cran, Majuscule-Z pour fermer, ou le bouton à l'écran. Ça tient fort à haute vitesse, sans user tes brakes, pis presque rien à basse vitesse. Laisse pas ça longtemps : les aimants chauffent, y viennent rouges, pis y brûlent. Réparer, c'est 6 000 $ (estimation).

## L'internet satellite

Un p'tit plat blanc dans l'milieu du toit, 500 $ posé pis 110 $ par mois en carrière, dans « Mon camion ». C'est pas pour texter.

- **Brisé dans l'bois :** appelle le garage. Y te guide pour le faire toi-même, ou y t'envoie le truck de service pour 250 $.
- **Le groupe des chauffeurs :** le gars de la chargeuse écrit où y s'en va quand a embarque su'l fardier. Sans ça, des fois tu montes pour rien : deux heures pis du fuel de perdu.
- En roulant, le jeu te lit les messages. Pour ouvrir l'écran, faut être arrêté.

Les autres chauffeurs ont le leur su'l toit. En mode libre, y est déjà posé. Les prix du service pis du fuel sont des estimations.

## Les wipers pis le lave-vitre

Les wipers partent tout seuls quand la vitre se salit ou quand y mouille. La saleté reste dans les coins, où y passent pas : pour une vitre ben propre, arrête pis lave-la à main. En carrière, remplis ton lave-vitre chaque vendredi. Tu peux laisser faire le mécanicien, mais des fois y l'oublie, pis t'en manques dans la semaine.

## La chaleur dans la cabine

L'hiver, la chaleur se fait toute seule, aux pieds pis dans la vitre. Quand tes wipers gèlent, arrête-toi pis va les secouer.

La neige qui fond fait de l'eau, pis l'eau gèle su' les wipers. Pleins de glace, y laissent des barres d'eau pis tu vois mal. Arrête à bonne place, débarque, pis secoue-les dans la vitre : quatre coups pour casser la glace.

## Le calendrier

Au garage, onglet « Calendrier ». La carrière suit les vraies saisons, sur le chemin vide, le secondaire pis le grand chemin : l'hiver du 1er décembre à la fin mars, le dégel jusqu'au 8 mai (le transport arrête), l'été, pis l'automne. Tes trois tours de la semaine sont marqués. Tu peux passer au mois suivant. En mode libre, chaque chemin garde sa saison à lui.

## L'équipe de bûcheux

Des fois, tu charges dans même fourche qu'eux autres : l'abatteuse coupe, le porteur sort le bois, les gars sont là avec leur pickup, pis y te parlent au CB.

## Les roules de bois

Y a du bois cordé sur le bord des chemins, des arbres couchés à terre, des souches, pis un porteur qui sort ça. Huit chemins de plus : La grande coupe, Le rang des roules, Le bûcher d'hiver, La coupe de nuit, Le chemin du bouleau, Le brûlé, La plantation pis Le plateau. Accroche pas les roules.

## Les détours serrés

Six nouveaux chemins, plus trois en carrière : Les épingles, Le serpent, Le tour du lac, Les lacets d'la montagne, Trail du labyrinthe, Le croche. Les épingles se prennent en 5, à 27 km/h. Une pancarte jaune te montre la vitesse à prendre, pis le jeu t'avertit à temps pour freiner. À droite, prends large : ton trailer coupe.

## La côte à loader

À des places, c'est trop à pic (14 %) : chargé, ton camion est pas assez fort. Le loader attend en bas. Arrête à côté de lui, prends ta 1re ou ta 1 haute, pis donne du gaz quand y te touche. Y te pousse jusqu'en haut. En 2 ou plus haut, ça monte pas. Vide, a se monte toute seule. C'est dans « Les côtes à loader », pis dans « Chemin de la grosse butte » en carrière.

## Les grosses montagnes

« La grosse montagne » : deux descentes de 650 mètres à 11 %, pis une épingle drette en bas. Baisse en 3 avant de descendre, mets tes 6 têtes de Jacob : y reste à 12 km/h sans toucher aux brakes. En 5 ou en 6, y s'emballe, y débarque de vitesse, tes brakes brûlent pis tu vires pas en bas. En carrière, le grand chemin chargé passe par là des fois.

## Dans la virée, ça brise

Ton trailer va trop loin dans l'fossé : tu peux arracher un booster de brake, une came, un pad ou une lumière d'en arrière. Répare ça à la chargeuse. Sinon, une brake arrachée fait chauffer les plaquettes, le drum casse par la chaleur pis tes brakes sont finies. Pas de pad, tu garroches des roches aux autres.

Trop au fond, t'es pris : appelle, pis c'est la chargeuse ou un autre truck qui te sort avec sa chaîne. Quand la virée est ben longue, on vire à deux : l'autre est déjà dedans, place-toi à côté.

## La chargeuse brise

Des fois, un hose hydraulique pète sur la clame : débarque, va donner un coup de main au gars. Plus rare, son turbo lâche : tu l'embarques, pis vous allez à la chargeuse de spare, dans l'autre chemin ou à 40 km sur le grand chemin. Rendu là, suis ses ordres pour te placer.

## La côte à swinger

« Le chemin neuf, vide » : le chemin vient d'être fait, y est pas compacté. Vide, faut swinger la côte : 55 ou 60 en bas, pis descends tes vitesses 8, 7, 6, 5, jusqu'à la 2 haute. Dans les basses vitesses, lâche un peu l'fuel : y est trop fort, le truck sautille pis tu restes pris. Pris, recule en bas pis reprends ton élan.

## La morène, quand y mouille

Des chemins sont en morène, d'autres en gravelle. Quand y mouille, la morène devient d'la bouette : chargé, tu sors pus d'la fauche. En carrière, la carte du tour te le dit. Des fois la 2e chargeuse a du bois sur un chemin de gravelle, tu vas là. Sinon le transport arrête jusqu'à temps que ça sèche. Tu peux l'essayer pareil : la chargeuse va te pousser jusque sur le dur. En mode libre, c'est « La morène, sous la pluie ». Tes pneus se remplissent de bouette en roulant : dans une côte, ça pogne pus. Débarque, gratte-les, pis repars.

## Les côtes

La carte montre le profil des 500 mètres en avant : orange, ça monte. Rouge, ça monte en masse.

## Le rond de course

Une seule largeur, des côtes à 13 %, des camions qui s'en viennent. Écoute le CB, regarde les P sur le GPS et parque-toi à droite juste avant de rencontrer. Pas de place, c'est 3 minutes de perdues.

## Fichiers

- `index.html` : la page et les menus
- `jeu.js` : les chemins, le camion et la conduite
- `prix.js` : les prix, les pièces et l'entretien. C'est ici qu'on met les prix à jour
- `garage.js` : les dessins et la mécanique
- `proprio.js` : l'argent, l'usure, les bris et la bible
- `carriere.js` : la carrière, les animations et la cour de la pelle
- `radio.js` : la jase entre chauffeurs et tes réponses
- `atelier.js` : les lumières, le chrome et les stickers, avec leurs prix
- `BIBLE.md` : la bible à lire, avec les sources

## Le sableur
- **Au fond du chemin** : l'hiver, des fois le sableur s'en va virer en même temps que toi. Vous vous parlez au CB : tu l'laisses virer en premier pis y te sable toute en r'sortant, ou ben tu passes en premier pis y est pogné en arrière, y peut pus sabler.
- **Dans les côtes** : y monte vraiment pas vite, pis y la sable ben noire. Dans les grosses, y recule pour la r'faire encore plus noire. La côte reste bonne pour plusieurs voyages, tant qu'y r'neige pas. Si tu l'pousses dans l'derrière, a s'ra moins noire.
- **Le pit de sable** : su'a carte. C'est là qu'y se r'pose quand sa job est faite, dans les jambes à personne.
- **La boîte vide** : des fois y a pus d'sable. Y retourne se charger au pit, un bon quinze minutes. Tu peux l'attendre arrêté.

## Partir en back dans une côte glacée
Chargé, la côte est à glace vive pis t'arrêtes dedans : même les brakes au fond, le truck part à reculons, pis vite. Lâche le frein, garde-lé drette dans tes miroirs, y r'pogne en bas ou su'l sable. L'essieu levé ou une côte sablée, ça aide.

## Le temps d'la chasse
- L'automne, du 15 septembre à la fin octobre en carrière, ou su'l chemin **Le temps d'la chasse** en mode libre : des pickups de chasseurs dans les détours. La plupart ont pas d'CB pis sont pas su'a carte. Garde ta droite, ça passe à quelques pieds.
- Y en a qui roulent le nez dans l'bois, y en a d'arrêtés su'l bord. Klaxonne.
- **Y prend l'bois** : des fois le pickup se tire dans l'bois pour pas te frapper. Arrête en avant de lui, sors ta p'tite chaîne, attache-la après l'trailer pis tire ben doucement. Trop vite, la chaîne casse.
- **Le pickup est fini** : des fois y évite l'face à face, mais y fesse un arbre ou une roche. Tout l'monde est correct, la towing vient chercher le reste.

## Lever le hood
- Au garage, le vendredi ou quand tu veux : le hood bascule pis tu vois ton moteur, **Cummins rouge** ou **Caterpillar jaune**. Pèse su'a pièce, dévisse, change, revisse.
- **Le metering** : la p'tite pièce qui donne le fuel, su'l côté chauffeur. Quatre p'tites vis. Quand a coule dans l'bois, tu lèves le hood su'l bord du chemin.
- Plus une pièce a de voyages, plus a l'a des chances de lâcher. Change-la avant.

## Le gros fan, la poulie pis l'moteur
- **Fan ON / OFF** (bouton ou touche O) : quand y décolle, y prend à peu près 50 forces. Su' OFF, y décolle tout seul quand ça chauffe : en pleine côte, chargé, ça fait toquer l'moteur. Mets-lé ON avant la côte.
- **La poulie** : quand le bérigne du centre est fini, a crie. Change-la, sinon a pète la strap du fan pis l'moteur surchauffe.
- **Le moteur peut sauter** : si l'huile a pas été changée depuis trop longtemps, y cogne. Arrête tout d'suite pis rajoute de l'huile, sinon une bielle passe dans l'side du block.

## Paramètres
Le son, les voix, la caméra qui brasse, les vitesses, pis **toutes les touches** : pèse su' l'action, pèse su' la touche que tu veux. Si a servait déjà, les deux s'échangent.

## Le moteur monté
Crinqué ou au boutte, le moteur vire pas égal à bas régime : y boite, l'aiguille danse. Pis quand tu pèses su'l fuel, y crache noir le temps qu'le turbo se réveille.

## Le jeu plus beau : douze mots
| | |
|---|---|
| ![Automne au coucher du soleil](images/beau-automne.jpg) | ![Matin d'hiver](images/beau-hiver.jpg) |
| ![La rivière fait miroir](images/beau-riviere.jpg) | ![De nuit](images/beau-nuit.jpg) |

1. **Procedural noise** : du grain dans l'herbe, la neige, le bois pis le chemin
2. **Normal maps** : du relief au sol, pis les traces de pneus dans la neige
3. **Roughness map** : la glace pis la bouette brillent, le reste non
4. **Ambient occlusion** : de l'ombre dans les coins
5. **HDRI sky** : le ciel se reflète su'a peinture, le soleil éblouit
6. **Soft shadows** : la forêt se couche su'l chemin
7. **Planar reflection** : la rivière fait miroir
8. **Subsurface scattering** : la neige s'illumine face au soleil
9. **Particles** : chaque roue crache d'la neige, d'la bouette ou d'la poussière
10. **Volumetric light** : les phares percent la nuit pis la brume
11. **Motion blur** : on sent la vitesse
12. **Color grade** : les couleurs d'un film

Dans Paramètres, « Beauté du jeu » : au boutte, moyenne, simple, ou auto (ça baisse tout seul si l'ordi force). Tout est dessiné par le code, aucune image d'ailleurs.

## L'air qui gèle
Quand y fait ben frette, l'eau dans l'air gèle : l'airlift gonfle pus, les brakes du trailer restent collées, ou ben y répondent pus.
- **Dans l'bois** : arrête-toi. D'l'alcool dans l'air du trailer (plus long, mais ça protège les prochains voyages), ou ben la torche au propane su'a valve (vite, mais ça peut r'geler, pis tu peux brûler la hose). Jamais les deux : l'alcool prend en feu.
- **Vide tes tinques à air** aux premiers frettes. Sinon l'eau gèle dedans, pis ça reste gelé toute l'hiver.
- **Au garage** : nettoie les valves, change celles d'l'airlift, ou change-les toutes.
- **Une boîte avec un globe chauffant** autour des valves d'airlift : ça gèle encore des fois, mais ben moins souvent.

Prix vus su'l web en décembre 2026, avant taxes : méthanol 24,99 $, valve de hauteur 139,83 $, relais R-12 77,48 $, torche au propane 60,94 $, boîte étanche 39,67 $, globe 3,99 $. En dollars US : quick release 25,15, metering 370 à 405, tuyau du rad 32,53, poulie 59,95.

## La vie de chauffeur
- **La fatigue** : la nuit pis les longues routes, tes yeux ferment tu-seuls pis l'truck tire d'un bord. Le café la cache un boutte, l'criard te réveille deux secondes, mais y a juste dormir qui l'enlève.
- **Le camp** (carrière) : soupe, jase avec les gars, va t'coucher. Y savent c'qui t'attend demain.
- **Le change de chauffeur** (carrière) : après ton tour, un autre embarque. Dis-y c'qui cloche, pis fais l'tour du truck quand y te l'redonne : des fois, y oublie de quoi.
- **Le plein** : 1 200 litres dans tes deux tanks. Un voyage peut en prendre 400. Le moulin vend son fuel moins cher que l'dépanneur ; au relais, tu payes le prix d'la pompe.
- **Le diesel qui fige** : au gros frette, mets d'l'antigel. Sinon, change ton filtre su'l bord du chemin.
- **Le block heater** : branche ton truck pour la nuit, sinon y veut pas partir. Pis oublie pas ta corde en partant.

## Deux nouveaux chemins
- **Le voyage du Nord** : 420 km de montagnes, le soleil se lève pis y se couche en route. Un relais au milieu : diesel, soupe pis un lit.
- **Le feu d'forêt** : le garde-feu t'arrête, l'avion largue son eau, pis tu passes vite. En carrière, l'été, y a des tours dans la boucane, pis des fois les bois ferment.

Prix vus su'l web en décembre 2026, avant taxes : antigel à diesel 31,99 $, antigel d'urgence 19,99 $, rallonge à grand froid 56,99 $. Le diesel est à 2,245 $ du litre ; le rabais du moulin, 10 %, est une estimation.
