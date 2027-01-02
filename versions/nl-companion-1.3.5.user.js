// ==UserScript==
// @name         Nexus Legacy Companion
// @namespace    https://github.com/foolio1000/nl-companion
// @version      1.3.5
// @description  Badges, planet tables, Ally Help and fleet templates for Nexus Legacy.
// @homepageURL  https://github.com/Foolio1000/nl-companion-dist
// @supportURL   https://github.com/Foolio1000/nl-companion-dist/issues
// @include      /^https:\/\/s\d+\.nexuslegacy\.space\//
// @run-at       document-start
// @grant        none
// @noframes
// @updateURL    https://raw.githubusercontent.com/Foolio1000/nl-companion-dist/main/nl-companion.user.js
// @downloadURL  https://raw.githubusercontent.com/Foolio1000/nl-companion-dist/main/nl-companion.user.js
// ==/UserScript==
"use strict";
const NLC_VERSION = "1.3.5";
"use strict";(()=>{var FR={Common:"Commun",Rare:"Rare",Epic:"Épique",Legendary:"Légendaire","Artifact identified":"Artéfact identifié","Flagship module recovered":"Module du vaisseau amiral récupéré","Crew member\
 recruited":"Membre d’équipage recruté",Players:"Joueurs","Player messages":"Messages de joueurs","Artifacts and Xenoarchaeology":"Artéfacts et xénoarchéologie","Artifact recovered":"Artéfact r\
écupéré","Artifact received from a player":"Artéfact reçu d’un joueur","Artifact expired":"Artéfact expiré","Xeno survey complete":"Étude xéno terminée","Dig results":"Résultats de fouille",
"Archaeologist ranks":"Rangs d’archéologue","Mining and outposts":"Extraction et avant-postes","Asteroid field depleted":"Champ d’astéroïdes épuisé","Outpost adrift":"Avant-poste à la dérive",
"Outpost construction started":"Construction d’avant-poste commencée","Outpost construction aborted":"Construction d’avant-poste interrompue","Outpost operational":"Avant-poste opérationnel","Ne\
w asteroid fields detected":"Nouveaux champs d’astéroïdes détectés","Resource eruptions detected":"Éruptions de ressources détectées","Genesis, expeditions and wormholes":"Genesis, expédition\
s et trous de ver","Genesis base found":"Base Genesis trouvée","Genesis base attack results":"Résultats d’attaque de base Genesis","Genesis Core signal":"Signal du Noyau Genesis","Genesis Core res\
ults":"Résultats du Noyau Genesis","Recovery beacon deployed":"Balise de récupération déployée","Wormhole collapsed, full or left early":"Trou de ver effondré, plein ou quitté plus tôt","Plane\
ts and fleets":"Planètes et flottes","Resource shipment received":"Livraison de ressources reçue","Population transfer":"Transfert de population",Overcrowding:"Surpopulation","Allied defense arrived":"\
Défense alliée arrivée","AI Officer":"Officier IA","Capital ships moved or lost":"Vaisseaux capitaux déplacés ou perdus","Holiday truce":"Trêve des fêtes","Attacks and spying":"Attaques et espi\
onnage","Spying on you":"Espionnage contre vous","Your spies caught":"Vos espions repérés","Cyber attacks on you":"Cyberattaques contre vous","Your cyber attacks":"Vos cyberattaques","Mines at your \
planets":"Mines autour de vos planètes","Your mines":"Vos mines","Mine scans":"Scans de mines",Stations:"Stations","Station capture started":"Capture de station commencée","Stations under capture, o\
verview":"Stations en cours de capture, aperçu","Station capture cancelled":"Capture de station annulée","Station fleet returning":"Retour de la flotte de station","Alliance and diplomacy":"Alliance\
 et diplomatie","Invites and applications":"Invitations et candidatures","Council votes":"Votes du conseil","Alliance changes":"Changements dans l’alliance","Alliance trade delivered":"Commerce d’al\
liance livré","Alliance wars and pacts":"Guerres et pactes d’alliance","Personal pacts":"Pactes personnels","Arc project":"Projet Arc",Rift:"Faille",Other:"Autre","Market order filled":"Ordre du ma\
rché exécuté","Pirate King event":"Événement du Roi des pirates","Helper and mentor ranks":"Rangs d’entraide et de mentor","Looking for mentors":"Recherche de mentors","Spatial anchors about to\
 expire":"Ancres spatiales bientôt expirées","Command Center expired":"Centre de commandement expiré",Discord:"Discord","Mining Vessel":"Vaisseau minier","Gas Collector":"Collecteur de gaz","Ice Dr\
ill":"Foreuse à glace",Excavator:"Excavateur",Ore:"Minerai",Silicates:"Silicates",Hydrogen:"Hydrogène",Alloys:"Alliages","Cryo Ice":"Cryo-Glace","Quantum Dust":"Poussière quantique","Plasma Core":"\
Noyau de plasma","Bio Extract":"Bio-Extrait","Dark Matter":"Matière noire",Antimatter:"Antimatière","Storage full: {0}, {1}":"Stockage plein : {0}, {1}","Ship maintenance":"Entretien de vaisseaux","\
Ship repairs":"Réparation de vaisseaux","{0} ship":"{0} vaisseau","{0} ships":"{0} vaisseaux","Battle reports":"Rapports de bataille","Mining reports with losses":"Rapports d’extraction avec pertes",
"Minefield reports":"Rapports de champs de mines","Field scan reports":"Rapports de scan de champs","Swarm scout reports":"Rapports d’éclaireurs de l’Essaim","Spy reports":"Rapports d’espionnage",
"Cyber reports":"Rapports de cyberattaque","Survey reports with losses":"Rapports de sondage avec pertes","Pirate reports with losses":"Rapports de pirates avec pertes","Station attack":"Attaque de st\
ation","Station attack: {0}":"Attaque de station : {0}","your station":"votre station","Storage full":"Stockage plein","Build idle":"Construction inactive","Build idle: {0}":"Construction inactive : {\
0}","Building repairs":"Réparation de bâtiments","Building repairs: {0}, {1}":"Réparation de bâtiments : {0}, {1}","{0} building":"{0} bâtiment","{0} buildings":"{0} bâtiments","Negative energy":"\
Énergie négative","Negative energy: {0}, {1} short":"Énergie négative : {0}, il manque {1}","Research idle":"Recherche inactive","Research idle: {0}":"Recherche inactive : {0}","Free artifact slot":"\
Emplacement d’artéfact libre","Free artifact slot: {0} of {1} active":"Emplacement d’artéfact libre : {0} sur {1} actifs","Artifact ready to study":"Artéfact prêt à étudier","Artifacts ready\
 to study":"Artéfacts prêts à étudier","Trader summon ready":"Appel du marchand prêt","Trader: summon ready":"Marchand : appel prêt","Shipyard idle":"Chantier naval inactif","Shipyard idle: {0}":"\
Chantier naval inactif : {0}","Unread reports, without routine ones":"Rapports non lus, sans ceux de routine","Wormhole run waiting":"Traversée de trou de ver en attente","Wormhole: run waiting for y\
ou":"Trou de ver : une traversée vous attend","Wormhole runs waiting for you":"Traversées de trou de ver qui vous attendent","Contracts to claim":"Contrats à réclamer","Genesis bases":"Bases Genes\
is","Genesis base: {0}":"Base Genesis : {0}","Genesis base: found":"Base Genesis : trouvée","New Genesis reports":"Nouveaux rapports Genesis","Genesis Core signal or decision":"Signal ou décision du \
Noyau Genesis","Genesis Core: decision needed":"Noyau Genesis : décision à prendre","Genesis Core: signal found":"Noyau Genesis : signal trouvé","Xeno reports unread":"Rapports xéno non lus","Xeno\
 reports":"Rapports xéno","Dig site ready":"Site de fouille prêt","Dig site ready: {0}":"Site de fouille prêt : {0}","Expedition slot open":"Place d’expédition libre","Expedition slots open":"Pl\
aces d’expédition libres","Patrol slot open":"Place de patrouille libre","Patrol slots open":"Places de patrouille libres","Route paused":"Route en pause","Route paused: {0} to {1}":"Route en pause\
 : {0} vers {1}","Pirate camps to attack":"Camps pirates à attaquer","Wormholes to explore":"Trous de ver à explorer","Anomalies and freight":"Anomalies et fret","Anomalies to investigate":"Anomalie\
s à examiner","Freight to collect":"Fret à collecter","Debris to collect":"Débris à collecter","Build idle on moons":"Construction inactive sur les lunes","Moon Dockyard idle":"Chantier naval luna\
ire inactif","Moon Dockyard idle: {0}":"Chantier naval lunaire inactif : {0}","Storage full on moons":"Stockage plein sur les lunes","Negative energy on moons":"Énergie négative sur les lunes","Outp\
ost to relocate":"Avant-poste à déplacer","Relocate: {0}":"À déplacer : {0}","Outpost storage full":"Stockage d’avant-poste plein","Jobs you haven’t asked help for":"Travaux sans demande d’aid\
e","Not asked for help yet":"Aide pas encore demandée","Allies you can help now":"Alliés que vous pouvez aider maintenant","Allies you can help":"Alliés que vous pouvez aider","Unspent perks":"Poin\
ts de talent non dépensés","Perks to spend":"Points de talent à dépenser","Open crew slot":"Place d’équipage libre","Crew slots open":"Places d’équipage libres","Leader idle":"Chef inactif",
"Unread messages":"Messages non lus","System messages":"Messages système","Player message: {0}":"Message de joueur : {0}","Idle mining ships":"Vaisseaux miniers inactifs","{0} idle: {1}, {2}":"Inacti\
fs : {0} {1}, {2}"," and {0} more":" et {0} de plus","Fleet slots: {0} of {1} in use":"Emplacements de flotte : {0} sur {1} utilisés","TO DO":"À FAIRE","Add a task":"Ajouter une tâche","Bring back \
the last task you ticked":"Rétablit la dernière tâche cochée",Undo:"Annuler",Add:"Ajouter","To do":"À faire",Close:"Fermer","Not saved: the list is full. Tick something off first.":"Non enregistr\
é : la liste est pleine. Cochez d’abord une tâche.","Not saved: your browser’s storage for this site is full.":"Non enregistré : le stockage de votre navigateur pour ce site est plein.","Nothin\
g to do.":"Rien à faire.","Click to change":"Cliquez pour modifier","Done: {0}":"Terminé : {0}","Change task":"Modifier la tâche","Use the game’s own button: Alliance, then Help requests.":"Utili\
sez le bouton du jeu : Alliance, puis Demandes d’aide.","This has changed in the meantime, so nothing was sent.":"Cela a changé entre-temps, rien n’a donc été envoyé.","Help is on its way to {\
0}":"L’aide est en route vers {0}","That planet can’t be chosen now.":"Cette planète ne peut pas être choisie maintenant.","Not asked yet":"Pas encore demandé","Allies asking for help":"Alliés \
qui demandent de l’aide","Can’t help now":"Aide impossible pour l’instant","Your requests":"Vos demandes","You helped":"Vous avez aidé","No more help needed":"Plus besoin d’aide","Help would \
save less than {0} minute. You can change this in settings.":"L’aide ferait gagner moins de {0} minute. Vous pouvez changer cela dans les réglages.","Help would save less than {0} minutes. You can \
change this in settings.":"L’aide ferait gagner moins de {0} minutes. Vous pouvez changer cela dans les réglages.","The job finishes before your shuttle gets there.":"Le travail se termine avant l’\
arrivée de votre navette.","Arrives in":"Arrivée dans","Brigade there":"Brigade sur place",Paused:"En pause","No free slot":"Aucun emplacement libre","No free shuttle":"Aucune navette libre","Out of\
 range":"Hors de portée","Needs {0} hydrogen":"Nécessite {0} hydrogène","Allies can make it up to {0} shorter.":"Les alliés peuvent le raccourcir de {0} au maximum.","Allies can make it less than \
a minute shorter.":"Les alliés peuvent le raccourcir de moins d’une minute.","Ask for help":"Demander de l’aide","{0} {1} has started":"{0} {1} a commencé","Not now":"Pas maintenant",All:"Tous",
Buildings:"Bâtiments",Research:"Recherche",Job:"Travail",Who:"Qui",Brigades:"Brigades","Here or on the way":"Sur place ou en route","Time left":"Temps restant",Saves:"Gain","Allies’ jobs: what your b\
rigade takes off. Yours: the most help can take off, then what it has taken off so far.":"Travaux des alliés : ce que votre brigade fait gagner. Les vôtres : ce que l’aide peut faire gagner au maximum\
, puis ce qu’elle a déjà fait gagner.",Flight:"Vol","To send help, research {0}":"Pour envoyer de l’aide, recherchez {0}","Experience Exchange":"Échange d’expériences","{0} free shuttle":"{0\
} navette libre","{0} free shuttles":"{0} navettes libres","{0} free fleet slot":"{0} emplacement de flotte libre","{0} free fleet slots":"{0} emplacements de flotte libres","Next free fleet slot in {\
0}":"Prochain emplacement de flotte libre dans {0}","Helped {0} time":"A aidé {0} fois","Helped {0} times":"A aidé {0} fois","{0} more to {1}":"encore {0} pour {1}","Ally Help":"Aide aux alliés",Find:"\
Rechercher","Find a job, player or planet":"Rechercher un travail, un joueur ou une planète","Nearest planet":"Planète la plus proche","{0} shuttle":"{0} navette","{0} shuttles":"{0} navettes",Filter:"\
Filtre",Loading:"Chargement","Sort by {0}":"Trier par {0}",Action:"Action","Ask for all":"Tout demander","Nothing found.":"Aucun résultat.","Nobody is asking for help, and none of your buildings or r\
esearch is running.":"Personne ne demande d’aide, et aucun de vos bâtiments ni aucune de vos recherches n’est en cours.","{0} left":"reste {0}","Ends {0} server time":"Fin {0}, heure du serveur",
"up to {0}":"jusqu’à {0}","so far":"jusqu’ici","{0} hydrogen from {1}":"{0} hydrogène depuis {1}","{0} hydrogen":"{0} hydrogène","Send help":"Aider","The storage has no room for this when it la\
nds.":"Le stockage n’aura pas de place pour ceci à l’arrivée.","Resources on their way":"Ressources en route","From {0}":"Depuis {0}",Landing:"Arrivée","Lands {0} server time":"Arrivée {0}, heu\
re du serveur",Total:"Total","Over storage":"En trop","Load all":"Tout charger","Nothing to load here":"Rien à charger ici","Load 100% of every resource here":"Charger 100% de chaque ressource présen\
te ici","Nothing to load":"Rien à charger","Partial load":"Chargement partiel","{0} will still need":"{0} aura encore besoin de","{0} has no transports for it.":"{0} n’a pas de transports pour cela.",
"{0} has too few transports for more.":"{0} n’a pas assez de transports pour plus.",Mining:"Extraction","Xeno dig":"Fouille xéno","Moon Attack":"Attaque lunaire",Scattered:"Dispersion","Outpost Att\
ack":"Attaque d’avant-poste","Station Attack":"Attaque de station","Raid on Pirates":"Raid contre les pirates","Moon Collection":"Collecte lunaire","Station Collection":"Collecte à la station","Hub\
 Delivery":"Livraison au hub","Hub Pickup":"Récupération au hub","Station Supply":"Ravitaillement de station","Moon Garrison":"Garnison lunaire","Station Garrison":"Garnison de station","Ally help":"\
Aide à un allié",Returning:"Retour",Deliver:"Livraison",Deploy:"Déploiement",Recall:"Rappel",Gift:"Cadeau",Spy:"Espionnage",Colonize:"Colonisation",Collect:"Collecte",Supply:"Ravitaillement","Colle\
ct Debris":"Collecte de débris","Collect Salvage":"Récupération","Artifact Deliver":"Livraison d’artéfact","Artifact Pickup":"Récupération d’artéfact","Artifact Transfer":"Transfert d’artéf\
act","Alliance Trade":"Commerce d’alliance","Build Outpost":"Construction d’avant-poste","Dismantle Outpost":"Démantèlement d’avant-poste",Anomaly:"Anomalie",Freight:"Fret",Wormhole:"Trou de v\
er","The game warned about unsupported automation, so the Companion stopped. It sends the game nothing and stays off until you turn it on again.":"Le jeu a averti d’une automatisation non autorisée, l\
e Companion s’est donc arrêté. Il n’envoie rien au jeu et reste désactivé jusqu’à ce que vous le réactiviez.",Settings:"Réglages",Guide:"Guide",OK:"OK",Moons:"Lunes",Outposts:"Avant-poste\
s",Leader:"Chef","The {0} module is off":"Le module {0} est désactivé","The game refused the data for this one":"Le jeu a refusé les données pour celui-ci","Needs Command Center":"Nécessite le Cen\
tre de commandement","Stopped working. The others are not affected":"Ne fonctionne plus. Les autres ne sont pas touchés","Nexus Legacy Companion is off because version 0.5 is running. To use the new \
one, turn 0.5 off in Tampermonkey and reload.":"Nexus Legacy Companion est désactivé car la version 0.5 est active. Pour utiliser la nouvelle, désactivez la 0.5 dans Tampermonkey et rechargez la page.",
Badges:"Badges","Planet tables":"Tableaux de planète",Templates:"Modèles",PVE:"PVE",Logistics:"Logistique",General:"Général","The game refused this ({0}).":"Le jeu a refusé ({0}).","No answer fro\
m the game.":"Aucune réponse du jeu.","The Companion is off.":"Le Companion est désactivé.","Switch to Cards and use the game’s own button.":"Passez à Cartes et utilisez le bouton du jeu.","Noth\
ing was sent. Please click again.":"Rien n’a été envoyé. Cliquez à nouveau.","The last action is still on its way.":"La dernière action est encore en cours.","The Companion may not send this.":"\
Le Companion n’est pas autorisé à envoyer ceci.","Nothing was sent. The Companion can’t reach this part of the game. {0}":"Rien n’a été envoyé. Le Companion n’a pas accès à cette partie du jeu. \
{0}","The game had a fault. Check whether it went through before you try again.":"Le jeu a rencontré une erreur. Vérifiez si l’action est passée avant de réessayer.","No answer from the game. Ch\
eck whether it went through before you try again.":"Aucune réponse du jeu. Vérifiez si l’action est passée avant de réessayer.","The game wants to check that it’s you. {0}":"Le jeu veut vérifi\
er que c’est bien vous. {0}",Launch:"Lancer",Include:"Inclure","Leader: {0}":"Chef : {0}","Dark Matter Rift":"Faille de matière noire","Quantum Cluster":"Amas quantique","Plasma Nebula":"Nébuleuse \
de plasma","Gas Cloud":"Nuage de gaz","Ice Field":"Champ de glace","Ore Belt":"Ceinture de minerai","Cryo-Ice":"Cryo-Glace","Dead Space":"Espace Mort","Open Space":"Espace Ouvert","Sentinel Space":"Es\
pace Sentinelle","Belt {0}":"Champ {0}","{0} can’t go to {1} belts, so they stay here.":"{0} : ne peut pas aller sur un champ de type {1}, reste donc ici.","{0} has {1} of {2} {3}.":"{0} : {1} sur {\
2} {3}.","This template has no ship that mines {0}":"Ce modèle n’a aucun vaisseau qui extrait : {0}","None of this template’s mining ships are on {0}":"Aucun des vaisseaux miniers de ce modèle n’\
est sur {0}","No {0} on {1}":"Pas de {0} sur {1}","The game doesn’t say how much a {0} can carry":"Le jeu n’indique pas la capacité de {0}","This belt needs {0} {1}. {2} has {3}.":"Ce champ deman\
de {0} {1}. {2} en a {3}.","The {0} on {1} are enough for {2} {3}. This belt needs {4}.":"{0} sur {1} : assez pour {2} {3}. Ce champ en demande {4}.","Too few {0} on {1} for this template":"Pas assez \
de {0} sur {1} pour ce modèle","No {0} on {1}, and this template needs them":"Pas de {0} sur {1}, et ce modèle en a besoin","Open the belt in Galaxy and use the game’s own Mine button.":"Ouvrez le\
 champ dans Galaxie et utilisez le bouton d’extraction du jeu.","No free fleet slot":"Aucun emplacement de flotte libre","{0} (whole fleet)":"{0} (flotte entière)","No escort":"Sans escorte","Only \
mining ships, with 1 Excavator for its 20% more yield":"Seulement des vaisseaux miniers, avec 1 Excavateur pour ses 20% de rendement en plus","Can’t mine {0}":"Ne peut pas extraire : {0}","This temp\
late chooses the mining ships":"Ce modèle choisit les vaisseaux miniers","Mining ships":"Vaisseaux miniers","The game didn’t answer.":"Le jeu n’a pas répondu.","Loading the belts…":"Chargement\
 des champs…","The game doesn’t say where {0} is.":"Le jeu n’indique pas où se trouve {0}.","No {0} belt fits these filters.":"Aucun champ ne correspond à ces filtres : {0}.","No {0} belt righ\
t now.":"Aucun champ pour le moment : {0}.","{0} mining ships work at {1}%.":"{0} vaisseaux miniers travaillent à {1}%.","The more ships you have on one belt, the slower each one mines. They still fi\
ll up.":"Plus vous avez de vaisseaux sur un champ, plus chacun extrait lentement. Ils se remplissent quand même.","A larger fleet mines slower per ship.":"Dans une flotte plus grande, chaque vaisseau\
 extrait plus lentement.","Mine {0}":"Extraire : {0}","The game didn’t say":"Le jeu ne l’a pas indiqué","No escort. Pirates can attack this fleet.":"Pas d’escorte. Les pirates peuvent attaquer ce\
tte flotte.","The game rates this escort as too weak for pirates here.":"Le jeu juge cette escorte trop faible pour les pirates ici.","{0}, empties the belt":"{0}, vide le champ","{0}, leaves {1}":"{0\
}, laisse {1}","{0} of {1}":"{0} sur {1}",Never:"Jamais","{0}% damage":"{0}% de dégâts","mining ships":"vaisseaux miniers","{0} has only {1} {2}.":"{0} n’a que {1} {2}.","The {0} on {1} are enough\
 for only {2} {3}.":"{0} sur {1} : assez pour seulement {2} {3}.","An Excavator that only comes along for its bonus doesn’t count. Up to 5 mining ships in Sentinel Space, that Excavator included, get \
no warning, because pirates leave them alone.":"Un Excavateur qui vient seulement pour son bonus ne compte pas. Dans l’espace Sentinelle, jusqu’à 5 vaisseaux miniers, cet Excavateur compris, ne donnen\
t pas d’avertissement, car les pirates les laissent tranquilles.","Fewer than {0} {1}, your minimum.":"Moins de {0} {1}, votre minimum.","Pirates bring as much against a few mining ships as against \
{0}, so a small fleet needs more escorts per mining ship.":"Les pirates envoient autant contre quelques vaisseaux miniers que contre {0} : une petite flotte a donc besoin de plus d’escortes par vaisse\
au minier.","No mining ships are picked":"Aucun vaisseau minier n’est choisi","You already have a fleet or outpost there":"Vous avez déjà une flotte ou un avant-poste là-bas","This belt is out of\
 range":"Ce champ est hors de portée","Not enough hydrogen on {0}":"Pas assez d’hydrogène sur {0}","Mining fleet launched to {0}":"Flotte minière lancée vers {0}",any:"aucun","Launch planet":"Pl\
anète de départ",Template:"Modèle",Space:"Espace","Min. richness":"Richesse min.","Min. left":"Restant min.",Resource:"Ressource","Launch Mining":"Lancer une extraction","No belts right now":"Aucun\
 champ pour le moment",Escort:"Escorte","Ask again":"Redemander",Belt:"Champ",Distance:"Distance",Richness:"Richesse",Left:"Restant","Efficiency loss":"Perte d’efficacité","Launch to {0}":"Lancer v\
ers {0}","{0} left ({1}%)":"reste {0} ({1}%)","{0} here":"{0} ici",Max:"Max","Send the leader along":"Envoyer aussi le chef",Hold:"Soute","Mining efficiency":"Efficacité minière","Travel, one way":"\
Trajet, aller simple","Escort retreats at":"L’escorte se retire à","As you last chose in the game’s own mining window":"Selon votre dernier choix dans la fenêtre d’extraction du jeu","Galactic\
 Highway":"Autoroute galactique",Yes:"Oui","Sending…":"Envoi…","Send fleet":"Envoyer la flotte",ly:"al","Back in {0}":"De retour dans {0}","On a mission":"En mission","At {0}":"À {0}","On another\
 planet":"Sur une autre planète","Arrives in {0}":"Arrive dans {0}","On the way":"En route","Ready in {0}":"Prêt dans {0}","Not ready":"Pas prêt","Both expeditions are out.":"Les deux expéditions s\
ont en cours.","All {0} expeditions are out.":"Les {0} expéditions sont en cours.","This patrol uses {0}, and {1} of {2} is free.":"Cette patrouille utilise {0}, et {1} sur {2} est libre.","This patr\
ol uses {0}, and {1} of {2} are free.":"Cette patrouille utilise {0}, et {1} sur {2} sont libres.","Choose the second planet below.":"Choisissez la seconde planète ci-dessous.","Choose the system to \
patrol below.":"Choisissez le système à patrouiller ci-dessous.","No ships are picked.":"Aucun vaisseau n’est choisi.","This zone needs at least {0}.":"Cette zone demande au moins {0}.","A Hunt ne\
eds recon ships, such as Scouts.":"Une Chasse demande des vaisseaux de reconnaissance, comme des Éclaireurs.","The game can’t send this fleet. Look at its send button below.":"Le jeu ne peut pas en\
voyer cette flotte. Regardez son bouton d’envoi ci-dessous.","Nothing was launched.":"Rien n’a été lancé.","{0} base":"{0} base","{0} bases":"{0} bases","No bases":"Aucune base","{0} wormhole":"\
{0} trou de ver","{0} wormholes":"{0} trous de ver","No wormholes":"Aucun trou de ver","{0} camp":"{0} camp","{0} camps":"{0} camps","No camps":"Aucun camp","Dead Zone":"Zone morte","Patrol launched f\
rom {0}":"Patrouille lancée depuis {0}","Patrol launched":"Patrouille lancée","Expedition launched to {0}":"Expédition lancée vers {0}","Expedition launched":"Expédition lancée","{0} has fewer s\
hips than the game’s list showed. Press Launch again.":"{0} a moins de vaisseaux que la liste du jeu n’indiquait. Appuyez à nouveau sur Lancer.","This planet":"Cette planète","Launch from":"Dépa\
rt de","Launch anyway":"Lancer quand même","No template":"Aucun modèle","None for {0} yet":"Aucun pour {0}","Fleet slots":"Emplacements de flotte","{0} and the leader":"{0} et le chef",Expedition:"E\
xpédition",h:"h",Patrol:"Patrouille","{0} from {1} to {2}":"{0} de {1} à {2}","{0} from {1}":"{0} de {1}","No ships picked":"Aucun vaisseau choisi","Expeditions out":"Expéditions en cours","Patrols\
 out":"Patrouilles en cours",Sent:"Envoyé","Next back in {0}.":"Prochain retour dans {0}.","{0} dig":"Fouille : {0}","No dig site yet":"Pas encore de site de fouille","main entrance":"entrée principa\
le","side entrance":"entrée secondaire",careful:"prudent",fast:"rapide","{0} clues reveal one. You have {1}.":"{0} indices en révèlent un. Vous en avez {1}.","Digs out":"Fouilles en cours","Send di\
g":"Lancer la fouille","One dig is under way.":"Une fouille est en cours.","No dig site yet.":"Pas encore de site de fouille.","Nearest: {0}":"Proche : {0}","No planet in the Dead Zone":"Aucune planèt\
e dans la Zone morte","A move can’t be cancelled.":"Un déplacement ne peut pas être annulé.","To use the game’s own Relocate, turn the PVE module off in Companion settings.":"Pour utiliser le b\
outon Déplacer du jeu, désactivez le module PVE dans les réglages du Companion.","Relocate {0}":"Déplacer {0}","The game didn’t say what this costs.":"Le jeu n’a pas indiqué le coût.","{0} i\
s on its way to {1}":"{0} est en route vers {1}","The outpost":"L’avant-poste","{0} is on its way":"{0} est en route","The game gave no list of belts. Close this and try again in a minute, or type a\
 field ID.":"Le jeu n’a pas fourni la liste des champs. Fermez et réessayez dans une minute, ou saisissez un ID de champ.","No full belts of this kind in Dead Space right now.":"Aucun champ plein d\
e ce type dans l’Espace Mort pour le moment.","Field ID":"ID du champ","Field ID of another belt":"ID d’un autre champ","Other belt {0}":"Autre champ {0}","Resource {0}":"Ressource {0}","Hydrogen \
in this outpost {0}":"Hydrogène dans cet avant-poste {0}",Resources:"Ressources",Travel:"Trajet",Relocate:"Déplacer","Open the system in Galaxy and use the game’s own Survey.":"Ouvrez le système d\
ans Galaxie et utilisez le sondage du jeu.","Loading the systems…":"Chargement des systèmes…","No system can be surveyed right now.":"Aucun système ne peut être sondé pour le moment.","Survey \
launched to {0}":"Sondage lancé vers {0}","Survey planet {0}":"Planète de sondage {0}","Launch Surveys":"Lancer des sondages","{0} Probe":"{0} Sonde","{0} Probes":"{0} Sondes",System:"Système",Survey:"\
Sonder","Survey {0}":"Sonder {0}","System {0}":"Système {0}","Needs the Anomaly Scanning research":"Nécessite la recherche Détection d’anomalies","The ships on {0} aren’t known yet":"Les vaisse\
aux sur {0} ne sont pas encore connus","No Probes on {0}":"Aucune Sonde sur {0}","Send from ":"Envoyer depuis ",Energy:"Énergie",Utility:"Infrastructure",Military:"Militaire",Defense:"Défense","Flee\
t Defense":"Défense contre les flottes","Ground Defense":"Défense terrestre",Lab:"Labo","Leader or deputy":"Chef ou adjoint","Wrong planet":"Mauvaise planète","Not on this planet":"Pas sur cette pl\
anète","Built on":"Construit sur","Needs {0}":"Nécessite {0}","Requirements not met":"Conditions non remplies",Dead:"Espace Mort",Open:"Espace Ouvert",Sentinel:"Espace Sentinelle","During the upgrad\
e, research here pauses and nothing new can start.":"Pendant l’amélioration, la recherche est en pause ici et rien de nouveau ne peut commencer.","During the upgrade, light and medium ships here pa\
use, and new orders and repairs can’t start. Maintain still works.":"Pendant l’amélioration, les vaisseaux légers et moyens sont en pause ici, et aucune commande ni réparation ne peut commencer. Ent\
retenir fonctionne toujours.","During the upgrade, heavy ships here pause, and new orders and repairs can’t start. Maintain still works.":"Pendant l’amélioration, les vaisseaux lourds sont en pause \
ici, et aucune commande ni réparation ne peut commencer. Entretenir fonctionne toujours.","The upgrade is paused until it is repaired.":"L’amélioration est en pause jusqu’à la réparation.","Hi\
t by a player. The repair started in time, so this level is safe.":"Touché par un joueur. La réparation a commencé à temps, ce niveau est donc protégé.","Hit by a player. This level is safe unti\
l {0}. Start the repair before then to keep it.":"Touché par un joueur. Ce niveau est protégé jusqu’à {0}. Commencez la réparation avant pour le garder.","Hit by a player. The next successful a\
ttack can cost this level.":"Touché par un joueur. La prochaine attaque réussie peut coûter ce niveau.","Hit by a player.":"Touché par un joueur.","Works on Ice planets (Cryo-Ice) and Volcanic pla\
nets (Plasma Core).":"Fonctionne sur les planètes de glace (Cryo-Glace) et les planètes volcaniques (Noyau de plasma).","At level {0}:":"Au niveau {0} :","Needs:":"Nécessite :","Levels {0} in the q\
ueue are cancelled too":"Les niveaux {0} dans la file sont aussi annulés","Level {0} in the queue is cancelled too":"Le niveau {0} dans la file est aussi annulé","demolish to level {0}":"démolition \
au niveau {0}",repair:"réparation","level {0}":"niveau {0}","Paused for repair":"En pause pour réparation","Your allies can see your request":"Vos alliés voient votre demande","Ask for help, up to \
{0} shorter":"Demander de l’aide, jusqu’à {0} de moins","Allies saved {0}.":"Les alliés ont fait gagner {0}.","No more brigades needed.":"Plus besoin de brigades.","Brigades: {0} here, {1} on th\
e way.":"Brigades : {0} ici, {1} en route.",d:"j",m:"m",s:"s","Damaged {0}%":"Endommagé à {0}%","Bring missing":"Apporter le reste",Repair:"Réparer","Repair paid up to {0}%":"Réparation payée jusqu\
’à {0}%","New damage came in during the repair. Topping up pays for the rest.":"De nouveaux dégâts sont survenus pendant la réparation. Compléter paie le reste.","Top up repair":"Compléter","R\
epair paused":"Réparation en pause","Being repaired":"En réparation",Damaged:"Endommagé","Queue full":"File pleine","{0} of {1} in the queue":"{0} sur {1} dans la file",Queue:"File",Upgrade:"Amélio\
rer",Build:"Construire","{0} Buildings":"{0} : bâtiments",slots:"emplacements","+1 building slot":"+1 emplacement de bâtiment","+2 pact slots":"+2 emplacements de pacte","Faster research, builds":"R\
echerche et construction plus rapides","Alliance trade orders":"Ordres de commerce d’alliance","More ship types":"Plus de types de vaisseaux","Shoots down shuttles":"Abat des navettes","Guards your \
storage":"Protège votre stockage","Hides part of your stock":"Cache une partie de votre stock","Destroys some shuttles":"Détruit quelques navettes","−2% attacker accuracy":"−2% précision des attaq\
uants","+1 auto-delivery route":"+1 route de livraison automatique","−5% building time":"−5% temps de construction","+15% silicates per neighbor":"+15% silicates par voisin","+10% ship HP":"+10% P\
V des vaisseaux","+15% max population":"+15% population max","Trains garrison troops":"Entraîne des troupes de garnison","{0}{1} storage":"{0}{1} stockage","{0}{1} rare storage":"{0}{1} stockage rare",
"{0}{1} population":"{0}{1} population","{0}{1} population growth":"{0}{1} croissance de population","Opens Lab {0} research":"Recherches de Labo {0}","+{0} shield HP":"+{0} PV de bouclier","{0} atk, \
{1} HP":"{0} att., {1} PV","{0} HP":"{0} PV","{0} energy":"{0} énergie","{0} shield HP":"{0} PV de bouclier","{0} attack, {1} HP":"{0} attaque, {1} PV","−{0}% attacker accuracy":"−{0}% précision de\
s attaquants","{0} before bonuses":"{0} avant bonus","uses {0}":"consomme {0}"," and ":" et ","{0} weapon, {1} armor.":"Arme : {0}, armure : {1}.","{0} armor.":"Armure : {0}.",energy:"énergie","solar\
 energy":"énergie solaire","build speed":"vitesse de construction",storage:"stockage","rare storage":"stockage rare","max population":"population max","population growth":"croissance de population",attack:"\
attaque","laser attack":"attaque laser","kinetic attack":"attaque cinétique","plasma attack":"attaque plasma","missile attack":"attaque missile","ion attack":"attaque ion","bomber attack":"attaque bo\
mbardier","dreadnought attack":"attaque dreadnought","planetary siege":"siège planétaire","ship HP":"PV des vaisseaux","research speed":"vitesse de recherche","yard speed":"vitesse des chantiers","s\
hip cost":"coût des vaisseaux","fleet size":"taille de flotte","ship speed":"vitesse des vaisseaux","fuel cost":"coût en carburant",cargo:"cargaison","damage taken":"dégâts subis","shield regen":"\
régén. de bouclier","market fee":"frais de marché",garrison:"garnison","planetary defense":"défense planétaire","ship shields":"boucliers des vaisseaux","hull repair":"réparation de coque",dodge:"\
esquive","first-round attack":"attaque au premier tour",piercing:"perforation","missiles vs capitals":"missiles contre capitaux","shield disable":"désactivation de bouclier","AA intercept":"intercept\
ion AA","counter-intel":"contre-espionnage","transport speed":"vitesse de transport","building HP":"PV des bâtiments","morale loss":"perte de moral","cyber attack":"cyberattaque","shuttle cargo":"car\
gaison des navettes","market commission":"commission de marché","colony slot":"emplacement de colonie","colony slots":"emplacements de colonie","moon slot":"emplacement de lune","moon slots":"emplace\
ments de lune","fleet slot":"emplacement de flotte","fleet slots":"emplacements de flotte","hangar slot":"place de hangar","hangar slots":"places de hangar","Unlocks {0}":"Débloque {0}","jump cooldow\
n":"recharge de saut","probe range":"portée des sondes","Bio-Extract":"Bio-Extrait",Sun:"dim.",Mon:"lun.",Tue:"mar.",Wed:"mer.",Thu:"jeu.",Fri:"ven.",Sat:"sam.",Jan:"janv.",Feb:"févr.",Mar:"mars",Apr:"\
avr.",May:"mai",Jun:"juin",Jul:"juil.",Aug:"août",Sep:"sept.",Oct:"oct.",Nov:"nov.",Dec:"déc.","{0} and {1}":"{0} et {1}",Unavailable:"Indisponible",Completed:"Terminé",Hidden:"Masqué","You get 90\
% of the resources back. 10% are lost.":"Vous récupérez 90% des ressources. 10% sont perdus.","It may have started already. Then you get 90% of the resources back and 10% are lost.":"Cela a peut-êtr\
e déjà commencé. Vous récupérez alors 90% des ressources et 10% sont perdus.",Economy:"Économie",Science:"Science","Lab {0}":"Labo {0}","Era {0}, {1}":"Ère {0}, {1}","opened by {0} technologies\
 of Era {1}. You have {2}":"ouverte par {0} technologies de l’Ère {1}. Vous en avez {2}","Alliance project":"Projet d’alliance","Needs Lab {0}":"Nécessite Labo {0}","Needs Era {0}":"Nécessite Èr\
e {0}","Era {0} is {1}":"Ère {0} : {1}","Lab is on the Arc":"Le labo travaille sur l’Arc","The lab is upgrading":"Le labo est en amélioration","The lab is upgrading until {0}":"Le labo est en amél\
ioration jusqu’à {0}","Gives:":"Donne :","At level {0} of {1}:":"Au niveau {0} sur {1} :","era {0}":"ère {0}",On:"Sur","{0} is running here":"{0} est en cours ici","{0} Research":"{0} : recherche",
"Lab upgrade, no new research":"Labo en amélioration, pas de nouvelle recherche","Lab upgrade until {0}, no new research":"Labo en amélioration jusqu’à {0}, pas de nouvelle recherche",finished:"t\
erminées",fragment:"fragment",fragments:"fragments","Paused while the lab is upgrading":"En pause pendant l’amélioration du labo",Combat:"Combat",Civil:"Civil",Recon:"Reco",Special:"Spécial","Lig\
ht Ships":"Vaisseaux légers","Medium Ships":"Vaisseaux moyens","Heavy Ships":"Vaisseaux lourds","Capital Ships":"Vaisseaux capitaux","Planetary Shipyard":"Chantier naval planétaire","Orbital Shipyar\
d":"Chantier naval orbital","The {0} is upgrading until {1}":"{0} en amélioration jusqu’à {1}","The {0} is upgrading":"{0} en amélioration","repair ×{0}":"réparation ×{0}","dismantle ×{0}":"d\
émantèlement ×{0}","You get 90% of the resources back for the repair. 10% are lost.":"Vous récupérez 90% des ressources de la réparation. 10% sont perdus.","You get 90% of the resources back for\
 ships that are not finished. 10% are lost. Finished ships stay.":"Vous récupérez 90% des ressources des vaisseaux non terminés. 10% sont perdus. Les vaisseaux terminés restent.","You get 90% of t\
he resources back for ships that are not finished. 10% are lost.":"Vous récupérez 90% des ressources des vaisseaux non terminés. 10% sont perdus.","{0} damaged":"{0} endommagé","{0} damaged@more":"\
{0} endommagés","Enter how many, from 1 to {0}":"Entrez combien, de 1 à {0}","Not enough resources":"Ressources insuffisantes",Maintain:"Entretenir","Shipyard, {0}":"Chantier naval, {0}","Repair Shi\
p, {0}":"Vaisseau de réparation, {0}","The shipyard is busy":"Le chantier naval est occupé","{0} before your bonuses":"{0} avant vos bonus","{0} shield":"{0} bouclier","{0} weapon":"Arme : {0}","{0}\
 armor":"Armure : {0}",laser:"laser",kinetic:"cinétique",plasma:"plasma",missile:"missile",ion:"ion",light:"légère",medium:"moyenne",heavy:"lourde",shielded:"bouclier",Laser:"Laser",Kinetic:"Cinéti\
que",Plasma:"Plasma",Missile:"Missile",Ion:"Ion",Light:"Légère",Medium:"Moyenne",Heavy:"Lourde",Shielded:"Bouclier","{0} mining cargo":"{0} cargaison minière","Rapid fire:":"Tir rapide :","Mines pe\
r cycle:":"Extraction par cycle :","+20% mining yield for its whole fleet":"+20% de rendement minier pour toute sa flotte","Moon Dockyard":"Chantier naval lunaire","Needs {0} {1}":"Nécessite {0} {1}",
"Not enough workers":"Pas assez de travailleurs",Bring:"Apporter","Bring what is missing for this many":"Apporter ce qui manque pour cette quantité",Full:"Pleine","Upgrade until {0}, no new heavy shi\
ps":"Amélioration jusqu’à {0}, pas de nouveaux vaisseaux lourds","Upgrade, no new heavy ships":"Amélioration, pas de nouveaux vaisseaux lourds","Upgrade until {0}, no new light or medium ships":"\
Amélioration jusqu’à {0}, pas de nouveaux vaisseaux légers ou moyens","Upgrade, no new light or medium ships":"Amélioration, pas de nouveaux vaisseaux légers ou moyens","{0} Shipyard":"{0} : ch\
antier naval","Repair Ships":"Vaisseaux de réparation",Planetary:"Planétaire",Orbital:"Orbital","free workers":"travailleurs libres","The page changed in the meantime, so nothing was sent.":"La page\
 a changé entre-temps, rien n’a donc été envoyé.","Enter how many, from 1 to 100,000.":"Entrez combien, de 1 à 100,000.","On its way":"En route","Everything missing is on its way":"Tout ce qui \
manque est en route","Lands {0}":"Arrivée {0}","Still needed after what is on its way: {0}":"Encore nécessaire après ce qui est en route : {0}","{0}, with a full refund.":"{0}, avec remboursement c\
omplet.","Demolish all {0} levels of {1}?":"Démolir les {0} niveaux de {1} ?","Demolish 1 level of {0}?":"Démolir 1 niveau de {0} ?","It takes {0} and can’t be stopped once it starts.":"Cela prend\
 {0} et ne peut pas être arrêté une fois commencé.",Demolish:"Démolir","{0} is on your research plan.":"{0} est dans votre plan de recherche.","{0} level {1} is off your research plan. Level {2} \
is still on it.":"{0} niveau {1} n’est plus dans votre plan de recherche. Le niveau {2} y est encore.","{0} is off your research plan.":"{0} n’est plus dans votre plan de recherche.","The last act\
ion is still on its way, so this one was not sent.":"La dernière action est encore en cours, celle-ci n’a donc pas été envoyée.","Cancel {0}, {1}?":"Annuler {0}, {1} ?","Cancel it":"Annuler","Yo\
ur storage can’t hold everything you get back. You lose {0}.":"Votre stockage ne peut pas contenir tout ce que vous récupérez. Vous perdez {0}.","Your storage can’t hold everything you get back.":"\
Votre stockage ne peut pas contenir tout ce que vous récupérez.","Not enough for {0}: {1} needed.":"Pas assez pour {0} : il faut {1}.","{0} more {1}":"{0} {1} de plus","Not enough workers for {0}: {\
1} needed, {2} live here.":"Pas assez de travailleurs pour {0} : il en faut {1}, {2} vivent ici.","Build {0} {1}?":"Construire {0} {1} ?","{0} more needed":"Il en manque {0}","Workers from {0}":"Trava\
illeurs de {0}","This needs {0} more worker than are free. Choose how many each building gives up. They then make less.":"Il faut {0} travailleur de plus que les libres. Choisissez combien chaque bâti\
ment en cède. Ils produisent alors moins.","This needs {0} more workers than are free. Choose how many each building gives up. They then make less.":"Il faut {0} travailleurs de plus que les libres. \
Choisissez combien chaque bâtiment en cède. Ils produisent alors moins.","Take them and build":"Les prendre et construire","How many {0} to dismantle":"Nombre à démanteler : {0}","Dismantle {0}?":"\
Démanteler {0} ?","How many of your {0}:":"Combien sur vos {0} :",Dismantle:"Démanteler","You have no other planet to bring it from.":"Vous n’avez pas d’autre planète d’où l’apporter.","Lo\
oking at your hubs…":"Recherche dans vos hubs…","Your hubs couldn’t be read, so they aren’t listed.":"Vos hubs n’ont pas pu être lus, ils ne sont donc pas listés.","Short of {0}":"Manque :\
 {0}","Has all of it":"A tout ce qu’il faut","Fleets already on their way aren’t known yet, so they aren’t counted.":"Les flottes déjà en route ne sont pas encore connues, elles ne sont donc pas\
 comptées.","What is already on its way is left out.":"Ce qui est déjà en route n’est pas compté.","Bring to {0}":"Apporter à {0}","The game’s supply form was not found. Switch to Cards and use\
 Supply there.":"Le formulaire de ravitaillement du jeu est introuvable. Passez à Cartes et utilisez-y le ravitaillement.","Your storage is too full for all of it. At today’s stock you could lose {0}\
.":"Votre stockage est trop plein pour tout recevoir. Avec le stock actuel, vous pourriez perdre {0}.","Your storage is too full for all of it. At today’s stock you would lose {0}.":"Votre stockage \
est trop plein pour tout recevoir. Avec le stock actuel, vous perdriez {0}.",Keep:"Conserver",Artifacts:"Artéfacts",Recycling:"Recyclage",Projects:"Projets",Shipyard:"Chantier naval","Hide completed":"\
Masquer terminées","Hides research you have finished.":"Masque les recherches terminées.",Levelable:"Faisables","Shows only research this planet has the lab level, era and earlier research for.":"Mo\
ntre seulement les recherches pour lesquelles cette planète a le niveau de labo, l’ère et les recherches préalables.",Affordable:"Payables","Shows only research this planet has the resources for.":"\
Montre seulement les recherches que les ressources de cette planète permettent.",Plan:"Plan","Shows everything in your research plan, whatever its type or era.":"Montre tout votre plan de recherche, \
quels que soient le type ou l’ère.",Available:"Disponibles","Shows only ships you can build on this planet.":"Montre seulement les vaisseaux que vous pouvez construire sur cette planète.",Here:"Ic\
i","Shows only ships that are on this planet now.":"Montre seulement les vaisseaux présents sur cette planète.",Building:"Bâtiment",Level:"Niveau",Effect:"Effet",Time:"Temps",ROI:"ROI","Return on i\
nvestment: how many days until the extra output has paid for the upgrade. Uses your resource values configured":"Retour sur investissement : nombre de jours avant que la production supplémentaire ait \
payé l’amélioration. Utilise les valeurs de ressources réglées",Ship:"Vaisseau",HP:"PV",Attack:"Attaque",Speed:"Vitesse",Cargo:"Fret",Crew:"Équipage","{0}, {1} of {2}":"{0}, {1} sur {2}","Show \
fewer":"Afficher moins","Show {0} more":"Afficher {0} de plus",Waiting:"En attente","Starts {0}":"Début {0}","Collect {0}":"Récupérer {0}",Cancel:"Annuler","How many {0} to repair":"Nombre à répare\
r : {0}","Repair at":"Réparer à","Clear search":"Effacer la recherche","Ship name":"Nom du vaisseau","Name or effect":"Nom ou effet","Find by ship name":"Rechercher par nom de vaisseau","Find by nam\
e or effect":"Rechercher par nom ou effet","More filters":"Autres filtres",Era:"Ère","All eras":"Toutes les ères",View:"Affichage",Table:"Tableau",Cards:"Cartes","Unhide all":"Tout réafficher","Not\
hing matches these filters.":"Rien ne correspond à ces filtres.","{0} RSS per energy":"{0} RSS par énergie","{0} workers":"{0} travailleurs","{0} free workers":"{0} travailleurs libres",Unhide:"Réaf\
ficher","How many {0}":"Nombre : {0}","Not enough for one":"Pas assez pour un seul","Fragments {0}":"Fragments {0}","Open page":"Ouvrir la page","Demolish 1 level":"Démolir 1 niveau","Demolish all le\
vels":"Démolir tous les niveaux","Remove from plan":"Retirer du plan","Your plan is still loading":"Votre plan est en cours de chargement","Add to plan":"Ajouter au plan",Hide:"Masquer",here:"ici","B\
ring in templates":"Importer des modèles","The game’s own templates can’t be read right now.":"Les modèles du jeu ne peuvent pas être lus pour le moment.","Bring in {0}":"Importer {0}","{0} is \
used for":"{0} sert pour","Choose a target":"Choisir une cible","Whole fleet":"Flotte entière","Saved in the game":"Enregistrés dans le jeu","Saved in 0.5":"Enregistrés dans la 0.5","There is nothi\
ng to bring in that isn’t here already.":"Il n’y a rien à importer qui ne soit déjà ici.","Template name":"Nom du modèle",Save:"Enregistrer","Save to {0}":"Enregistrer dans {0}","Save as new":"\
Enregistrer comme nouveau","No name":"Sans nom","{0} {1} per mining ship":"{0} {1} par vaisseau minier","{0} for fighters":"{0} pour les chasseurs","{0} for bombers":"{0} pour les bombardiers","{0} fo\
r shuttles":"{0} pour les navettes","carriers: {0}":"porte-nefs : {0}","Heavy Drones":"Drones lourds","Screen Drones":"Drones écrans","Torpedo Drones":"Drones torpilleurs","AI Battleships":"Cuirassés\
 IA",Cruisers:"Croiseurs","Glass Drones":"Drones de verre",Outpost:"Avant-poste",Ambush:"Embuscade",Forge:"Forge","Genesis Core":"Noyau Genesis","depth 1":"prof. 1","depth 2":"prof. 2","depth 3":"prof\
. 3","depth 4":"prof. 4",Scavenger:"Pillard",Raider:"Assaillant",Marauder:"Maraudeur","Dread Fleet":"Flotte de la Terreur",Watch:"Veille",Sweep:"Nettoyage",Hunt:"Chasse",Salvage:"Récupération",Route:"\
Route",Ruins:"Ruines",Observatory:"Observatoire",Spire:"Flèche",Necropolis:"Nécropole",Raid:"Pillage",Garrison:"Garnison",Transfer:"Transfert","Not saved: there is no room for more templates. Delete\
 some first.":"Non enregistré : il n’y a plus de place pour d’autres modèles. Supprimez-en d’abord.","Choose your mining ships. The escort follows.":"Choisissez vos vaisseaux miniers. L’escort\
e suit.","{0} is short {1}":"Il manque sur {0} : {1}","{0} is short {1}. Click again to launch without them.":"Il manque sur {0} : {1}. Cliquez encore une fois pour lancer sans eux.","Can’t go here: {\
0}":"Ne peut pas aller ici : {0}","Saved {0}":"{0} enregistré","Discard your changes?":"Abandonner vos modifications ?","Keep editing":"Continuer",Discard:"Abandonner","{0} copy":"{0} copie","Delete \
{0}?":"Supprimer {0} ?","It can’t be brought back.":"Il ne pourra pas être rétabli.",Delete:"Supprimer","Brought in {0}":"{0} importé","Brought in {0} templates":"{0} modèles importés","Used fo\
r":"Sert pour",Ships:"Vaisseaux",Fighter:"Chasseur",Bomber:"Bombardier","Assault Shuttle":"Navette d’assaut","{0} saved":"Enregistrés : {0}","New template":"Nouveau modèle","No ships":"Aucun vaiss\
eau","No templates yet. Make one here, bring in the ones you have, or save a fleet from a send window.":"Aucun modèle pour l’instant. Créez-en un ici, importez ceux que vous avez, ou enregistrez une f\
lotte depuis une fenêtre d’envoi.","Give it a name first":"Donnez-lui d’abord un nom","Add a ship first":"Ajoutez d’abord un vaisseau","This fleet is too heavy to get in":"Cette flotte est trop\
 lourde pour entrer",Copy:"Copier","Fleet mass {0} of {1}":"Masse de la flotte {0} sur {1}","Add a ship":"Ajouter un vaisseau",Name:"Nom",Kind:"Type","How {0} is counted":"Façon de compter {0}","per \
mining ship":"par vaisseau minier","in total":"au total","Remove {0}":"Retirer {0}","Carrier Hangar Assignment":"Affectation des hangars de porte-nefs","{0} / {1} carriers":"{0} / {1} porte-nefs","{0}\
 carriers":"Porte-nefs : {0}","covers {0} of {1}":"couvre {0} sur {1}","Carriers for {0}":"Porte-nefs pour {0}","Fewer {0}":"Moins : {0}","More {0}":"Plus : {0}","Left menu":"Menu de gauche",Fleet:"Fl\
otte",Messages:"Messages","Fleet page":"Page Flotte","Total unread":"Total non lus","Fleet tabs":"Onglets de Flotte",Reports:"Rapports",Espionage:"Espionnage",Surveys:"Sondages",Pirates:"Pirates","Pir\
ates, dot":"Pirates, point",Expeditions:"Expéditions",Anomalies:"Anomalies","Dig sites":"Sites de fouille",Wormholes:"Trous de ver",Dispatch:"Envoi","Wormhole runs":"Traversées de trou de ver","New \
wormholes":"Nouveaux trous de ver",Genesis:"Genesis",Xeno:"Xéno",Debris:"Débris","Mentor requests":"Demandes de mentor","Each conversation":"Chaque conversation",Alliance:"Alliance","Alliance tabs":"\
Onglets d’Alliance",Chat:"Chat",Diplomacy:"Diplomatie",Operations:"Opérations","Closed chat button":"Bouton du chat fermé","Chat button, unread":"Bouton du chat, non lus","Each channel":"Chaque ca\
nal","Top bar":"Barre du haut","Invasion event":"Événement d’invasion","Companion guide":"Guide du Companion","The Companion is off. Turn it on in Companion settings.":"Le Companion est désactivé.\
 Activez-le dans les réglages du Companion.","Off. Turn it on in Companion settings.":"Désactivé. Activez-le dans les réglages du Companion.","What each badge means":"Ce que signifie chaque badge",
"Fleet tabs only":"Onglets de Flotte seulement","Idle reminders":"Rappels d’inactivité","Planetary Shipyard idle":"Chantier naval planétaire inactif","Orbital Shipyard idle":"Chantier naval orbita\
l inactif","Dockyard idle":"Chantier naval lunaire inactif","Construction idle":"Construction inactive","Hidden reminder: {0}":"Rappel masqué : {0}","Hide for 24 hours":"Masquer pendant 24 heures","H\
ide for 3 days":"Masquer pendant 3 jours","Hide for 7 days":"Masquer pendant 7 jours","Hide indefinitely":"Masquer indéfiniment","Show reminder again":"Réafficher le rappel","Station Operations":"Op\
érations de station","{0}: {1} to look at":"{0} : {1} à voir","{0}m left":"reste {0}m","{0}h {1}m left":"reste {0}h {1}m","{0}d {1}h left":"reste {0}j {1}h","See what’s new":"Voir les nouveautés",
"Nexus Legacy Companion was updated to {0}.":"Nexus Legacy Companion est passé à la version {0}.",Overview:"Aperçu","Companion settings":"Réglages Companion","Version {0}":"Version {0}","Report a \
problem":"Signaler un problème","What’s new":"Nouveautés","The module settings can’t be shown.":"Les réglages du module ne peuvent pas être affichés.","Settings are saved for each player and \
server.":"Les réglages sont enregistrés par joueur et par serveur.",Companion:"Companion","Copy details":"Copier les détails","Copies what the Companion sent in the hour before, for finding the cau\
se":"Copie ce que le Companion a envoyé durant l’heure précédente, pour trouver la cause","No details were saved":"Aucun détail n’a été enregistré",Copied:"Copié","Couldn’t copy":"Copie \
impossible","Your browser’s storage for this site is full, so changes last only until you close or reload this page.":"Le stockage de votre navigateur pour ce site est plein, les changements ne dure\
nt donc que jusqu’à la fermeture ou au rechargement de cette page.","You have more planets and moons than the Companion can save, so it reads some of them again after a reload.":"Vous avez plus de \
planètes et de lunes que le Companion ne peut en enregistrer, il en relit donc certaines après un rechargement.","The Companion has reached its limit of reads for this hour. Badges can be late until\
 {0} UTC.":"Le Companion a atteint sa limite de lectures pour cette heure. Les badges peuvent avoir du retard jusqu’à {0} UTC.","Module is on":"Le module est activé","Module is off. Your choices a\
re kept for when you turn it on again.":"Le module est désactivé. Vos choix sont gardés pour quand vous le réactiverez.","{0} module":"Module {0}","Unread messages is off under Our Badges, so none\
 of these show.":"Messages non lus est désactivé sous Nos badges, aucun de ceux-ci ne s’affiche donc.","On its Fleet tab only":"Sur son onglet de Flotte seulement","{0}: badge when more than this \
many are idle":"{0} : badge quand plus que ce nombre sont inactifs","Our Badges":"Nos badges","Idle Mining Ships":"Vaisseaux miniers inactifs","Shows a badge on Mining when more than this many are idl\
e. Leave a box empty for no badge.":"Affiche un badge sur Extraction quand plus que ce nombre sont inactifs. Laissez une case vide pour n’avoir aucun badge.","The Game’s Own Badges":"Les badges du\
 jeu","Hidden until you turn one on. New ones the game adds always show.":"Masqués jusqu’à ce que vous en activiez un. Les nouveaux badges du jeu s’affichent toujours.","New game badges found on\
 this page, not on our list yet: {0}":"Nouveaux badges du jeu trouvés sur cette page, pas encore dans notre liste : {0}","{0}: lowest tier with a badge":"{0} : palier le plus bas avec un badge","{0} \
only":"{0} seulement","{0} or higher":"{0} ou plus","Lowest tier that gets a badge":"Palier le plus bas qui a un badge","Value of {0}":"Valeur de {0}","Restore defaults":"Rétablir les valeurs par défa\
ut","Resource values":"Valeurs des ressources","ROI and RSS per energy use these.":"Le ROI et les RSS par énergie les utilisent.","Offer to ask for help when a building or research starts":"Proposer \
de demander de l’aide quand un bâtiment ou une recherche commence","Least time help must save before the Ask buttons work, in minutes":"Temps minimum que l’aide doit faire gagner pour activer les b\
outons de demande, en minutes","The two badges are in the Badges settings, under Ally Help.":"Les deux badges sont dans les réglages des badges, sous Aide aux alliés.","Fill in the matching template\
 when a send window opens":"Appliquer le modèle correspondant à l’ouverture d’une fenêtre d’envoi","Launch bar":"Barre de lancement","At the top of the Genesis, Xenoarchaeology, Expeditions, \
Patrol, Wormholes and Pirates tabs":"En haut des onglets Genesis, Xénoarchéologie, Expéditions, Patrouille, Trous de ver et Pirates","Relocate an outpost":"Déplacer un avant-poste","A list of belt\
s instead of the game’s form":"Une liste de champs au lieu du formulaire du jeu","Launch surveys":"Lancer des sondages","The nearest systems, at the foot of the Surveys tab":"Les systèmes les plus p\
roches, en bas de l’onglet Sondages","Launch mining":"Lancer une extraction","Minimum fleet size for Launch mining":"Taille minimale des flottes pour Lancer une extraction","Fewest mining ships in a\
 fleet":"Nombre minimal de vaisseaux miniers par flotte","Recommended: on, with {0} ships. Launch mining plans at least that many, unless your template is for a whole fleet, and warns you when a fleet\
 has fewer. You can still send it. The reason: pirates bring as much against a few mining ships as against 10 (5 in the Rift), so a small fleet needs many more escorts per mining ship. From about 20 t\
hat evens out. The game has no such minimum: 20 is our pick.":"Recommandé : activé, avec {0} vaisseaux. Lancer une extraction en prévoit au moins autant, sauf si votre modèle est une flotte entière, e\
t vous avertit quand une flotte en a moins. Vous pouvez quand même l’envoyer. La raison : les pirates envoient autant contre quelques vaisseaux miniers que contre 10 (5 dans la Faille), et une petite \
flotte a donc besoin de bien plus d’escortes par vaisseau minier. À partir de 20 environ, cela s’équilibre. Le jeu n’a pas de tel minimum : 20 est notre choix.","The nearest belts on the Minin\
g page, with your mining template":"Les champs les plus proches sur la page Extraction, avec votre modèle d’extraction","Fills in the Dispatch page and counts what is already on its way":"Remplit l\
a page Envoi et compte ce qui est déjà en route","On Buildings, Research, Shipyard and moons":"Sur Bâtiments, Recherche, Chantier naval et les lunes","Tone down the UI":"Interface plus sobre","Turn\
 this on if the game looks too loud to you. The left menu gets plain line icons, and lists of fleets and reports lose the picture at the front of each row, and icons that only repeat the words next to\
 them are gone.":"Activez ceci si le jeu vous semble trop chargé. Le menu de gauche reçoit de simples icônes au trait, les listes de flottes et de rapports perdent l’image au début de chaque ligne, et\
 les icônes qui ne font que répéter les mots voisins disparaissent.","In use and in total, in the game’s top bar":"Utilisés et au total, dans la barre du haut du jeu","To-do list":"Liste de tâch\
es","Your own list, on the right edge of every page":"Votre propre liste, sur le bord droit de chaque page","Looking for the planet in the galaxy…":"Recherche de la planète dans la galaxie…","The\
 game’s galaxy search doesn’t find this planet.":"La recherche de galaxie du jeu ne trouve pas cette planète.","The game’s galaxy search didn’t answer. Try again in a moment.":"La recherche d\
e galaxie du jeu n’a pas répondu. Réessayez dans un instant.",Finishing:"Presque fini","Starting…":"Démarrage…",Off:"Désactivé","Companion {0} is out. You have {1}.":"Le Companion {0} est s\
orti. Vous avez la {1}.","Companion {0} is ready.":"Le Companion {0} est prêt.","Update now":"Mettre à jour","Reload now":"Recharger","Release notes":"Notes de version",Later:"Plus tard","Reloading \
the game…":"Rechargement du jeu…","Refresh the page to finish.":"Rechargez la page pour terminer.","Your browser’s storage for this site is full, so this couldn’t be saved. The Companion is still \
off.":"Le stockage de votre navigateur pour ce site est plein, ceci n’a donc pas pu être enregistré. Le Companion est toujours désactivé.","Off in this tab until you reload it. Your browser’s st\
orage for this site is full, so this couldn’t be saved.":"Désactivé dans cet onglet jusqu’à son rechargement. Le stockage de votre navigateur pour ce site est plein, ceci n’a donc pas pu être enregi\
stré.","Something broken? Turn this off to go back to the base game. The page reloads.":"Un problème ? Désactivez ceci pour revenir au jeu de base. La page se recharge.","Stopped on {0} at {1} serv\
er time, because the game warned about unsupported automation. It sends the game nothing until you turn it on again.":"Arrêté le {0} à {1}, heure du serveur, car le jeu a averti d’une automatisation n\
on autorisée. Rien n’est envoyé au jeu jusqu’à ce que vous le réactiviez.","The game says access comes back by itself after a few minutes. Wait until the game works normally.":"Le jeu indique \
que l’accès revient de lui-même après quelques minutes. Attendez que le jeu fonctionne normalement.","Off. You’re playing the base game, and your settings are kept.":"Désactivé. Vous jouez au j\
eu de base, et vos réglages sont gardés.","Version {0} arrived after that.":"La version {0} est arrivée après.","Version {0} arrived after you turned this off.":"La version {0} est arrivée après q\
ue vous avez désactivé ceci.","French is a beta. Its translation hasn’t been confirmed, so some of it may be wrong. If something is, press Report a problem in Companion settings.":"Le français est\
 en bêta. Sa traduction n’a pas été confirmée, elle peut donc contenir des erreurs. Si vous en voyez une, appuyez sur Signaler un problème dans les réglages du Companion.","French is a beta, a\
nd its translation hasn’t been confirmed.":"Le français est en bêta, et sa traduction n’a pas été confirmée.","Research@do":"Rechercher","Badges are the numbers on the left menu and the Fleet\
 tabs. Each one counts things waiting for you, such as an empty build queue or full storage.":"Les badges sont les nombres affichés dans le menu de gauche et sur les onglets de Flotte. Chacun compte c\
e qui vous attend, comme une file de construction vide ou un stockage plein.","Badge settings":"Réglages des badges","How badges work":"Comment fonctionnent les badges","How to use them":"Comment les\
 utiliser","Hover over a badge on the left menu to see what it counted. Click a line to go there. The page scrolls to the report, artifacts or storage it means.":"Survolez un badge du menu de gauche p\
our voir ce qu’il a compté. Cliquez sur une ligne pour y aller. La page défile jusqu’au rapport, aux artéfacts ou au stockage concerné.","Click the badge to go straight to the first one, or fo\
r Messages to the newest unread one.":"Cliquez sur le badge pour aller directement au premier élément, ou pour Messages, au plus récent non lu.","Choose which badges you see in Companion settings, \
or turn them all off.":"Choisissez les badges affichés dans les réglages du Companion, ou désactivez-les tous.","To pick which messages get a badge, open Messages in the badge settings. For artifac\
ts, flagship modules and crew you choose the lowest tier. At first those three show only Legendary, and routine kinds are off. A message without a badge makes no sound either. It still arrives and sta\
ys unread.":"Pour choisir quels messages ont un badge, ouvrez Messages dans les réglages des badges. Pour les artéfacts, les modules du vaisseau amiral et l’équipage, vous choisissez le palier le plus\
 bas. Au départ, ces trois-là n’affichent que Légendaire, et les types de routine sont désactivés. Un message sans badge ne fait pas de son non plus. Il arrive quand même et reste non lu.","If\
 you mute a planet or moon in the game’s own planet list, its build or shipyard badge is hidden here too.":"Si vous mettez une planète ou une lune en sourdine dans la liste des planètes du jeu, son \
badge de construction ou de chantier naval est masqué ici aussi.","In that list, an icon shows when a build queue, shipyard or lab is idle. A flask is the lab. On a planet with two shipyards, P is th\
e Planetary Shipyard and O the Orbital Shipyard.":"Dans cette liste, une icône indique qu’une file de construction, un chantier naval ou un labo est inactif. Une fiole désigne le labo. Sur une planète\
 avec deux chantiers navals, P est le Chantier naval planétaire et O le Chantier naval orbital.","Overview, Buildings, Research and Shipyard have the same icons on the right of the header, for the pl\
anet you’re on. They show only while their badge is on in settings. Mute one there and it’s muted everywhere.":"Aperçu, Bâtiments, Recherche et Chantier naval ont les mêmes icônes à droite de l’en\
-tête, pour la planète où vous êtes. Elles ne s’affichent que si leur badge est activé dans les réglages. Si vous en masquez une là, elle est masquée partout.","Click an icon to hide only th\
at badge on that planet, for 24 hours, 3 days, 7 days or for good. The icon is then struck through. Click it again to change that.":"Cliquez sur une icône pour masquer seulement ce badge sur cette pla\
nète, pendant 24 heures, 3 jours, 7 jours ou définitivement. L’icône est alors barrée. Cliquez à nouveau dessus pour changer cela.","To get a badge for idle mining ships, enter a number in sett\
ings. It shows when more than that many are idle.":"Pour avoir un badge sur les vaisseaux miniers inactifs, entrez un nombre dans les réglages. Il s’affiche quand plus que ce nombre sont inactifs.",
"What they change":"Ce qu’ils changent","The game’s own count badges are hidden. You can turn any of them back on in settings.":"Les badges de comptage du jeu sont masqués. Vous pouvez réactiver c\
hacun d’eux dans les réglages.","Some Fleet tab badges count things you could do, such as pirate camps to attack. The Fleet number in the menu leaves those out.":"Certains badges des onglets de Flo\
tte comptent des choses que vous pourriez faire, comme des camps pirates à attaquer. Le nombre de Flotte dans le menu ne les compte pas.","Moons, Outposts and Leader get links in the left menu once y\
ou have them, as long as one of their badges is on.":"Lunes, Avant-postes et Chef ont un lien dans le menu de gauche dès que vous en avez, tant qu’un de leurs badges est activé.","Badges never bui\
ld, send or buy anything.":"Les badges ne construisent, n’envoient et n’achètent jamais rien.","Good to know":"Bon à savoir","With about 40 planets and moons or more, some badges can take an hou\
r or longer to appear the first time.":"À partir d’environ 40 planètes et lunes, certains badges peuvent mettre une heure ou plus à apparaître la première fois.","Without Command Center, a few \
badges don’t work. Settings shows which.":"Sans le Centre de commandement, quelques badges ne fonctionnent pas. Les réglages indiquent lesquels.","Planet tables show Buildings, Research and Shipyar\
d as a list, grouped by type.":"Les tableaux de planète affichent Bâtiments, Recherche et Chantier naval sous forme de liste, groupée par type.","Table settings":"Réglages des tableaux","How plane\
t tables work":"Comment fonctionnent les tableaux de planète","Click a section heading to open or close it. It stays that way on every planet.":"Cliquez sur le titre d’une section pour l’ouvrir ou la\
 fermer. Elle reste ainsi sur chaque planète.","Click a column heading to sort. A third click brings back the game’s order. Each page remembers its sorting.":"Cliquez sur un titre de colonne pour t\
rier. Un troisième clic rétablit l’ordre du jeu. Chaque page se souvient de son tri.","A cost in red is more than the planet holds. Hover over it to see how much more you need.":"Un coût en rouge \
dépasse ce que la planète possède. Survolez-le pour voir combien il manque.","Bring missing, or Bring in the Shipyard, asks which planet or Market hub to bring it from and opens the page to send it\
. With Logistics on, the cargo and ships are filled in.":"Apporter le reste, ou Apporter dans le Chantier naval, demande de quelle planète ou de quel hub du marché l’apporter et ouvre la page d’envoi.\
 Avec Logistique activé, la cargaison et les vaisseaux sont remplis.","Hide moves a row to the Hidden section at the bottom. A building is hidden on that planet only.":"Masquer déplace une ligne dans\
 la section Masqué, en bas. Un bâtiment n’est masqué que sur cette planète.","Damaged buildings you can repair are at the top, even if you hid them.":"Les bâtiments endommagés que vous pouvez ré\
parer sont en haut, même si vous les avez masqués.","Search looks in every type. It finds names, descriptions and effects, and in Research also what something unlocks. In the Shipyard it finds ship \
names only.":"La recherche porte sur tous les types. Elle trouve les noms, les descriptions et les effets, et dans Recherche aussi ce que chaque élément débloque. Dans le Chantier naval, elle ne trouv\
e que les noms de vaisseaux.","The boxes above the list filter it, and each page remembers them. Hover over one to see what it does.":"Les cases au-dessus de la liste la filtrent, et chaque page s’en \
souvient. Survolez-en une pour voir ce qu’elle fait.","Click a row to see every effect and what is still needed, with links to the game’s page for it.":"Cliquez sur une ligne pour voir tous les ef\
fets et ce qui manque encore, avec des liens vers la page du jeu correspondante.","With Command Center, an opened research has a button to add it to your plan or take it off.":"Avec le Centre de comma\
ndement, une recherche ouverte a un bouton pour l’ajouter à votre plan ou l’en retirer.","What the numbers mean":"Ce que signifient les nombres","ROI is how many days it takes the extra output to\
 pay for the upgrade, at the resource values in settings.":"Le ROI est le nombre de jours qu’il faut à la production supplémentaire pour payer l’amélioration, selon les valeurs de ressources des régla\
ges.","RSS per energy is what an energy building costs for each unit of energy it adds.":"RSS par énergie est le coût d’un bâtiment d’énergie pour chaque unité d’énergie ajoutée.","Green \
marks the lowest ROI you can choose, and the lowest RSS per energy.":"Le vert marque le ROI le plus bas que vous pouvez choisir, et le RSS par énergie le plus bas.","All clock times are server time.":"\
Toutes les heures sont celles du serveur.","While the Research Lab or a shipyard is upgrading, the game takes no new research or ships there, so those buttons are grey. Maintain still works.":"Pendant\
 l’amélioration du labo de recherche ou d’un chantier naval, le jeu n’y accepte ni nouvelle recherche ni nouveau vaisseau, ces boutons sont donc gris. Entretenir fonctionne toujours.","If a shi\
p order needs more crew than you have free, you choose which buildings give up workers.":"Si une commande de vaisseaux demande plus d’équipage que vous n’en avez de libre, vous choisissez quels bâtime\
nts cèdent des travailleurs.","Each click does what the game’s own button does, once.":"Chaque clic fait ce que fait le bouton du jeu, une seule fois.","Demolish and Dismantle ask you first. Cancel\
 asks only when you don’t get everything back.":"Démolir et Démanteler demandent d’abord confirmation. Annuler ne la demande que si vous ne récupérez pas tout.","Demolish all levels, Plan and \
Add to plan need Command Center.":"Démolir tous les niveaux, Plan et Ajouter au plan nécessitent le Centre de commandement.","Ally Help is one page for asking your alliance for help with buildings a\
nd research, and for helping them with theirs. It’s in the left menu, above Alliance.":"Aide aux alliés est une page unique pour demander à votre alliance de l’aide avec vos bâtiments et recherches,\
 et pour l’aider avec les siens. Elle est dans le menu de gauche, au-dessus d’Alliance.","Ally Help settings":"Réglages d’Aide aux alliés","How Ally Help works":"Comment fonctionne Aide aux al\
liés","How to use it":"Comment l’utiliser","Ask for help sends one request to your alliance. Ask for all does that for every job whose button isn’t grey, one a second, and stops if the game refuses\
 one.":"Demander de l’aide envoie une demande à votre alliance. Tout demander le fait pour chaque travail dont le bouton n’est pas gris, un par seconde, et s’arrête si le jeu en refuse un.","S\
end help sends a brigade by shuttle. Hover over the flight time to see the hydrogen it needs and the planet it leaves from.":"Aider envoie une brigade par navette. Survolez le temps de vol pour voir l\
’hydrogène nécessaire et la planète de départ.","Click a planet’s name to open it. Yours opens on Buildings or Research, an ally’s in the galaxy view.":"Cliquez sur le nom d’une planète pour\
 l’ouvrir. Les vôtres s’ouvrent sur Bâtiments ou Recherche, celles d’un allié dans la vue galaxie.","If more than one planet has shuttles, Send from lets you choose which one to use.":"Si plu\
sieurs planètes ont des navettes, Envoyer depuis permet de choisir laquelle utiliser.","When you start research, or a building on a planet that wasn’t building, a small window beside your click offer\
s to ask for help. You can turn it off in settings.":"Quand vous lancez une recherche, ou un bâtiment sur une planète qui ne construisait pas, une petite fenêtre à côté de votre clic propose de demand\
er de l’aide. Vous pouvez la désactiver dans les réglages.","The job that saves the most time comes first in each section. Click a heading to sort by it. Your filter, sorting and closed sections a\
re remembered.":"Dans chaque section, le travail qui fait gagner le plus de temps vient en premier. Cliquez sur un titre pour trier. Votre filtre, votre tri et les sections fermées sont gardés en mémo\
ire.","“Up to” is a fifth of the full time, the most we have seen help take off.":"« Jusqu’à » correspond à un cinquième du temps total, le plus que nous ayons vu l’aide faire gagner.","A\
sk for help is grey when help would save less than 10 minutes. You can change that in settings. The small window has no such limit.":"Demander de l’aide est gris quand l’aide ferait gagner moins de 10\
 minutes. Vous pouvez changer cela dans les réglages. La petite fenêtre n’a pas cette limite.","Send help is grey when the job finishes before your shuttle gets there.":"Aider est gris quand le tr\
avail se termine avant l’arrivée de votre navette.","You can only send help after you research Experience Exchange. Asking doesn’t need it.":"Vous ne pouvez envoyer de l’aide qu’après avoir reche\
rché Échange d’expériences. Ce n’est pas nécessaire pour en demander.","The game’s own list is still there: open Alliance, then Help requests.":"La liste du jeu est toujours là : ouvrez Alli\
ance, puis Demandes d’aide.","Templates are fleets you save once and use again. Each is for one exact target, such as Ambush 2, and shows up when you send a fleet there. The Templates tab on the Fle\
et page lists them all.":"Les modèles sont des flottes que vous enregistrez une fois et réutilisez. Chacun est prévu pour une cible précise, comme Embuscade 2, et apparaît quand vous y envoyez une flo\
tte. L’onglet Modèles de la page Flotte les liste tous.","Template settings":"Réglages des modèles","How templates work":"Comment fonctionnent les modèles","Open a send window and the template y\
ou last used for that target is filled in. Click another one to switch. You can turn this off in settings; the PVE launch bar still fills in what you choose there.":"Ouvrez une fenêtre d’envoi et le d\
ernier modèle utilisé pour cette cible est appliqué. Cliquez sur un autre pour changer. Vous pouvez désactiver cela dans les réglages ; la barre de lancement PVE applique quand même ce que vous y choi\
sissez.","Change the ships or carriers there, then click Save to update the template, or Save as new for a second one.":"Changez-y les vaisseaux ou les porte-nefs, puis cliquez sur Enregistrer pour me\
ttre à jour le modèle, ou sur Enregistrer comme nouveau pour en créer un second.","On the Templates tab, click a row to change it. New template starts an empty one.":"Dans l’onglet Modèles, cliquez\
 sur une ligne pour la modifier. Nouveau modèle en commence un vide.","Bring in templates copies the ones you saved in the game or in version 0.5 of the Companion. The originals stay as they are.":"I\
mporter des modèles copie ceux que vous avez enregistrés dans le jeu ou dans la version 0.5 du Companion. Les originaux restent inchangés.","A mining template is a whole fleet or an escort. For an \
escort, you choose the mining ships in the window and the rest follows.":"Un modèle d’extraction est une flotte entière ou une escorte. Pour une escorte, vous choisissez les vaisseaux miniers dans la \
fenêtre et le reste suit.","In an escort, each ship is counted per mining ship, rounded up, or in total.":"Dans une escorte, chaque vaisseau est compté par vaisseau minier, arrondi au supérieur, ou a\
u total.","If the planet doesn’t have every ship, you get what is there and see what is missing.":"Si la planète n’a pas tous les vaisseaux, vous obtenez ceux qui s’y trouvent et voyez ce qui manque\
.","Templates never send a fleet. You press the button that does.":"Les modèles n’envoient jamais de flotte. C’est vous qui appuyez sur le bouton d’envoi.","There are none for Deliver, Swarm hi\
ves, the Pirate King or temporary events. The game’s own stay in those windows.":"Il n’y en a pas pour Livraison, les ruches de l’Essaim, le Roi des pirates ni les événements temporaires. Ceux du je\
u restent dans ces fenêtres.","They are saved in this browser, for each player and server.":"Ils sont enregistrés dans ce navigateur, par joueur et par serveur.","PVE puts a launch bar at the top of\
 six Fleet tabs: Genesis, Xenoarchaeology, Expeditions, Patrol, Wormholes and Pirates. It shows what you’re about to send and how many are out. It also lists belts to mine or move an outpost to, and s\
ystems to survey.":"PVE place une barre de lancement en haut de six onglets de Flotte : Genesis, Xénoarchéologie, Expéditions, Patrouille, Trous de ver et Pirates. Elle montre ce que vous allez envoye\
r et combien sont en cours. PVE liste aussi les champs où extraire ou déplacer un avant-poste, et les systèmes à sonder.","PVE settings":"Réglages PVE","How PVE works":"Comment fonctionne PVE","E\
xpeditions and Patrol":"Expéditions et Patrouille","Choose the zone, depth, mode and hours with the game’s own buttons. They’re the same the next time you open the tab.":"Choisissez la zone, la p\
rofondeur, le mode et les heures avec les boutons du jeu. Ils sont les mêmes la prochaine fois que vous ouvrez l’onglet.","Choose the planet and template in the bar, then press Launch. The template\
 is filled in again for the next one.":"Choisissez la planète et le modèle dans la barre, puis appuyez sur Lancer. Le modèle est de nouveau appliqué pour le lancement suivant.","On Expeditions, ti\
ck Leader to send your leader along, if they’re on that planet. You tick it again for each launch.":"Dans Expéditions, cochez Chef pour envoyer aussi votre chef, s’il est sur cette planète. Il faut \
le cocher à chaque lancement.","These fleets leave from the planet on screen. Opening the tab, or choosing a planet in the bar, switches the whole game to that planet.":"Ces flottes partent de la pla\
nète à l’écran. Ouvrir l’onglet, ou choisir une planète dans la barre, fait passer tout le jeu sur cette planète.","When the planet is short of ships for your template, Launch changes to Laun\
ch anyway. Press it again to send what is there.":"S’il manque des vaisseaux sur la planète pour votre modèle, Lancer devient Lancer quand même. Appuyez encore une fois pour envoyer ce qui s’y trouve.",
"Launch is off when the game can’t send the fleet, and the bar says why.":"Lancer est désactivé quand le jeu ne peut pas envoyer la flotte, et la barre explique pourquoi.","When a fleet leaves":"Q\
uand une flotte part","After a launch with one of our buttons, a green message at the bottom says the fleet is on its way. If the game refuses, it’s red and gives the reason. Relocate, surveys and min\
ing from our tables, and Send help count as launches too.":"Après un lancement avec un de nos boutons, un message vert en bas indique que la flotte est en route. Si le jeu refuse, il est rouge et donn\
e la raison. Déplacer, les sondages et l’extraction depuis nos tableaux, ainsi qu’Aider, comptent aussi comme des lancements.","You also hear the game’s launch sound, unless the game is muted or \
Fleet sounds is at 0.":"Vous entendez aussi le son de lancement du jeu, sauf si le jeu est muet ou si Sons de flotte est à 0.","Our launch buttons are off until the game answers, so a double click se\
nds one fleet. Without an answer they come back after half a minute, and the message says so.":"Nos boutons de lancement sont désactivés jusqu’à la réponse du jeu, un double clic n’envoie donc qu’une \
flotte. Sans réponse, ils reviennent après une demi-minute, et le message l’indique.","Genesis, Wormholes and Pirates":"Genesis, Trous de ver et Pirates","Each row has its own planet and template.\
 Nearest is the closest planet that has all the ships of the template, or if none does, some of them.":"Chaque ligne a sa propre planète et son propre modèle. Proche désigne la planète la plus proche \
qui a tous les vaisseaux du modèle ou, si aucune ne les a, une partie d’entre eux.","Nearest knows the ships on your other planets once their counts are loaded, which needs Command Center. Otherwis\
e it goes by distance alone.":"Proche connaît les vaisseaux de vos autres planètes une fois leurs nombres chargés, ce qui nécessite le Centre de commandement. Sinon, seule la distance compte.","La\
unch from in the bar is for every row on the tab. Change a row’s planet to make an exception for this visit.":"Départ de, dans la barre, vaut pour toutes les lignes de l’onglet. Changez la planète d\
’une ligne pour faire une exception pendant cette visite.","Attack or Enter opens the game’s window with both filled in. You send it from there.":"Attaquer ou Entrer ouvre la fenêtre du jeu avec l\
es deux remplis. Vous envoyez la flotte depuis là.","A Genesis attack also gets the retreat setting you last chose. Check it before you send.":"Une attaque Genesis reçoit aussi le dernier réglage de \
retrait que vous avez choisi. Vérifiez-le avant l’envoi.",Xenoarchaeology:"Xénoarchéologie","Send dig opens the game’s window with your planet, your template, and Careful or Fast as you last chos\
e it.":"Lancer la fouille ouvre la fenêtre du jeu avec votre planète, votre modèle, et Prudent ou Rapide selon votre dernier choix.","Relocate on the Outposts page opens a list of the 10 nearest fu\
ll belts in Dead Space. It starts with what the outpost mines, and Resource switches to another kind.":"Déplacer, sur la page Avant-postes, ouvre une liste des 10 champs pleins les plus proches dans l\
’Espace Mort. Elle commence par ce que l’avant-poste extrait, et Ressource permet de passer à un autre type.","Relocate in a row sends the outpost there at once, without asking first. A move can’\
t be cancelled.":"Déplacer, dans une ligne, y envoie l’avant-poste immédiatement, sans demander confirmation. Un déplacement ne peut pas être annulé.","The hydrogen comes from the outpost itsel\
f. If it holds too little, the cost is red and the button is off.":"L’hydrogène vient de l’avant-poste lui-même. S’il n’en a pas assez, le coût est rouge et le bouton est désactivé.","Bel\
ts with a quest, an eruption or a fleet or outpost of yours aren’t listed, nor is one you sent an outpost to in the last 6 hours. For any other belt, type its field ID in the last row.":"Les champs \
avec une quête, une éruption, ou une flotte ou un avant-poste à vous ne sont pas listés, ni ceux où vous avez envoyé un avant-poste ces 6 dernières heures. Pour tout autre champ, saisissez son ID dans\
 la dernière ligne.","The game doesn’t say which belts other players’ outposts are on. If it refuses a belt, its answer is in the row.":"Le jeu n’indique pas sur quels champs se trouvent les avan\
t-postes des autres joueurs. S’il refuse un champ, sa réponse est dans la ligne.","The table at the foot of the Surveys tab lists the 10 nearest systems you can survey. Distances are from the surve\
y planet, which you choose above it.":"Le tableau en bas de l’onglet Sondages liste les 10 systèmes les plus proches que vous pouvez sonder. Les distances partent de la planète de sondage, que vous ch\
oisissez au-dessus.","Survey sends 1 Probe there at once, without your leader. The row leaves and the next system moves up.":"Sonder y envoie 1 Sonde immédiatement, sans votre chef. La ligne disparaît\
 et le système suivant prend sa place.","Systems aren’t listed for 4 hours after a survey, while a survey of yours is on its way, or before you have fully explored them.":"Les systèmes ne sont pas \
listés pendant les 4 heures qui suivent un sondage, tant qu’un de vos sondages est en route, ou avant que vous les ayez entièrement explorés.","Survey is off when the planet has no Probes or no f\
leet slot is free. Hover over it to see why.":"Sonder est désactivé quand la planète n’a pas de Sonde ou qu’aucun emplacement de flotte n’est libre. Survolez-le pour savoir pourquoi.","The ta\
ble on Mining, under Missions, lists the 10 nearest belts of one resource. Choose the resource, the launch planet and your mining template above it.":"Le tableau dans Extraction, sous Missions, liste \
les 10 champs les plus proches d’une ressource. Choisissez au-dessus la ressource, la planète de départ et votre modèle d’extraction.","You can list belts in one kind of space only, or set the \
least richness and the least percent left.":"Vous pouvez ne lister que les champs d’un seul type d’espace, ou fixer la richesse minimale et le pourcentage restant minimal.","Each row shows how man\
y mining ships empty that belt. The number is amber when the planet has too few ships or escorts, and the hover says which. A row plans at least 20, unless the template is for a whole fleet. With fewe\
r, the launch window says why that’s risky, and you can still send the fleet. You can change that minimum or turn it off in PVE settings.":"Chaque ligne indique combien de vaisseaux miniers vident c\
e champ. Le nombre est orange quand la planète a trop peu de vaisseaux ou d’escortes, et le survol précise lesquels. Une ligne en prévoit au moins 20, sauf si le modèle est une flotte entière. En dess\
ous, la fenêtre de lancement explique pourquoi c’est risqué, et vous pouvez quand même envoyer la flotte. Vous pouvez changer ce minimum ou le désactiver dans les réglages PVE.","Click Excavato\
r to mine with Excavators instead. Ships that can’t mine the resource are gray.":"Cliquez sur Excavateur pour extraire avec des Excavateurs. Les vaisseaux qui ne peuvent pas extraire la ressource so\
nt gris.","Launch opens a window with the fleet filled in. Change any number, tick the leader if they should come along, then press Send fleet.":"Lancer ouvre une fenêtre avec la flotte remplie. Chang\
ez les nombres voulus, cochez le chef s’il doit venir, puis appuyez sur Envoyer la flotte.","Templates that follow the mining ships keep their ratio of escorts. A template for a whole fleet sends it\
s own numbers. No escort sends the mining ships and 1 Excavator.":"Les modèles qui suivent les vaisseaux miniers gardent leur proportion d’escortes. Un modèle de flotte entière envoie ses propres nomb\
res. Sans escorte envoie les vaisseaux miniers et 1 Excavateur.","A large fleet mines slower, and Efficiency loss shows by how much. The fleet still brings home the same amount.":"Une grande flotte ex\
trait plus lentement, et Perte d’efficacité indique à quel point. La flotte rapporte quand même la même quantité.","The retreat setting and the Galactic Highway are as you last chose them in th\
e game’s own mining window.":"Le réglage de retrait et l’Autoroute galactique suivent votre dernier choix dans la fenêtre d’extraction du jeu.","Belts with a fleet or outpost of yours, or rese\
rved for a quest or an alliance, aren’t listed.":"Les champs avec une flotte ou un avant-poste à vous, ou réservés à une quête ou à une alliance, ne sont pas listés.","Logistics helps you mov\
e resources between your planets.":"Logistique vous aide à déplacer des ressources entre vos planètes.","Logistics settings":"Réglages de Logistique","How Logistics works":"Comment fonctionne Logi\
stique","In the planet tables, click Bring missing and pick a planet. The Dispatch page opens with the cargo and transports filled in. Check them, then press Dispatch Fleet yourself.":"Dans les tablea\
ux de planète, cliquez sur Apporter le reste et choisissez une planète. La page Envoi s’ouvre avec la cargaison et les transports remplis. Vérifiez-les, puis appuyez vous-même sur Envoyer la flotte.",
"Market hubs where you have some of it are listed below your planets. Pick one and the game’s Pickup window opens with the amounts and this planet’s transports filled in. Check them, then press Pick U\
p yourself.":"Les hubs du marché où vous en avez sont listés sous vos planètes. Choisissez-en un et la fenêtre de retrait du jeu s’ouvre avec les quantités et les transports de cette planète remplis. \
Vérifiez-les, puis confirmez vous-même le retrait.","It never loads more than the planet or hub has or the transports can carry. From a planet, it leaves the hydrogen the flight needs. A hub pickup \
burns hydrogen of the planet it is for, and that isn’t added.":"Logistique ne charge jamais plus que ce que la planète ou le hub possède ou que les transports peuvent porter. Depuis une planète, il \
laisse l’hydrogène nécessaire au vol. Une récupération au hub consomme l’hydrogène de la planète de destination, et il n’est pas ajouté.","If that doesn’t cover everything, Partial load s\
hows what will still be missing.":"Si cela ne couvre pas tout, Chargement partiel indique ce qui manquera encore.","Change any number you like. It won’t be filled in again.":"Changez les nombres que\
 vous voulez. Ils ne seront pas remplis à nouveau.","On Fleet, under Dispatch, a delivery or transfer has a Load all button above its resources. It loads 100% of every resource there.":"Dans Flotte, \
sous Envoi, une livraison ou un transfert a un bouton Tout charger au-dessus de ses ressources. Il charge 100% de chaque ressource présente.","Once you pick ships, the hydrogen the flight needs stays\
 behind.":"Une fois les vaisseaux choisis, l’hydrogène nécessaire au vol reste sur place.","It picks no ships and doesn’t check their room. Fit transports to cargo picks them, and the game warns w\
hen they can’t carry it all.":"Il ne choisit aucun vaisseau et ne vérifie pas leur capacité. Le bouton du jeu qui adapte les transports à la cargaison les choisit, et le jeu avertit quand ils ne peu\
vent pas tout porter.","Buildings, Research, Shipyard and your moons’ pages list the fleets bringing resources there, the next to land first. The list is hidden when nothing is coming.":"Bâtiments, \
Recherche, Chantier naval et les pages de vos lunes listent les flottes qui y apportent des ressources, la prochaine à arriver en premier. La liste est masquée quand rien n’arrive.","It shows tran\
sfers, deliveries, hub pickups and loaded fleets coming home. A hub pickup is there from the moment it leaves, with the time it is back. Fleets still mining or exploring aren’t in it, because their ca\
rgo can change.":"Elle montre les transferts, les livraisons, les récupérations au hub et les flottes chargées qui rentrent. Une récupération au hub y figure dès son départ, avec l’heure de son retour\
. Les flottes encore en extraction ou en exploration n’y sont pas, car leur cargaison peut changer.","Over storage, in red, is what won’t fit once everything has landed.":"En trop, en rouge, est c\
e qui ne tiendra pas dans le stockage une fois que tout sera arrivé.","Hover over an amount for the exact number, over a countdown for the landing time, or over a mission for its number of ships.":"S\
urvolez une quantité pour le nombre exact, un compte à rebours pour l’heure d’arrivée, ou une mission pour son nombre de vaisseaux.","Already on its way":"Déjà en route","Bring missing counts\
 deliveries, transfers, hub pickups and loaded fleets coming home as if they had landed, and brings only the rest.":"Apporter le reste compte les livraisons, les transferts, les récupérations au hub e\
t les flottes chargées qui rentrent comme s’ils étaient arrivés, et n’apporte que ce qui manque.","When everything is already coming, the button says On its way. Hover over it to see when the l\
ast of it lands.":"Quand tout arrive déjà, le bouton affiche En route. Survolez-le pour voir quand le dernier chargement arrive.","General holds small tools that work on every page: your fleet slots\
, your to-do list, a left menu that fits and a switch for a calmer look.":"Général regroupe de petits outils qui fonctionnent sur chaque page : vos emplacements de flotte, votre liste de tâches, un me\
nu de gauche qui tient à l’écran et une option pour une interface plus calme.","General settings":"Réglages généraux","How General works":"Comment fonctionne Général","The top bar shows how m\
any fleet slots you use and how many you have, such as 7/12. It turns yellow when all are in use, and counts down to the next free one in minutes and seconds.":"La barre du haut indique combien d’empl\
acements de flotte vous utilisez et combien vous en avez, comme 7/12. Elle devient jaune quand tous sont utilisés, et affiche le temps avant le prochain libre en minutes et secondes.","Fleets on thei\
r way home still count. Patrols, logistics routes and moves of the Command Vessel don’t.":"Les flottes sur le chemin du retour comptent encore. Les patrouilles, les routes logistiques et les déplace\
ments du vaisseau amiral ne comptent pas.","Click a heading in the left menu, such as Social, to close that group. Click it again to open it.":"Cliquez sur un titre du menu de gauche, comme Social, po\
ur fermer ce groupe. Cliquez à nouveau pour l’ouvrir.","A closed group shows its badges on the heading.":"Un groupe fermé affiche ses badges sur son titre.","The links at the bottom are icons. Hov\
er over one to see its name.":"Les liens du bas sont des icônes. Survolez-en une pour voir son nom.","The puzzle piece opens this guide and the settings.":"La pièce de puzzle ouvre ce guide et les ré\
glages.","On a phone or in a narrow window you get the game’s own menu.":"Sur un téléphone ou dans une fenêtre étroite, vous avez le menu du jeu.","Click TO DO on the right edge of the page to o\
pen your list. Click anywhere else to close it.":"Cliquez sur À FAIRE, sur le bord droit de la page, pour ouvrir votre liste. Cliquez n’importe où ailleurs pour la fermer.","Type a task and press \
Enter. New ones go on top.":"Saisissez une tâche et appuyez sur Entrée. Les nouvelles vont en haut.","Tick a task when it’s done. Undo brings back the last one you ticked, for up to 24 hours.":"Co\
chez une tâche quand elle est faite. Annuler rétablit la dernière cochée, pendant 24 heures au maximum.","Click a task’s text to change it.":"Cliquez sur le texte d’une tâche pour le modifier.",
"Turn this on in General settings if the game looks too busy for you. It’s off until you do.":"Activez ceci dans les réglages généraux si le jeu vous semble trop chargé. C’est désactivé tant que vou\
s ne le faites pas.","The left menu gets plain line icons.":"Le menu de gauche reçoit de simples icônes au trait.","Fleets, reports and System messages lose the picture at the front of the row. A pl\
ayer’s own picture on a message stays.":"Les flottes, les rapports et les messages Système perdent l’image au début de la ligne. L’image propre à un joueur sur un message reste.","These pictu\
res go too: the large mission on Overview, the ship on the Flagship button, the Construction queue, and the choices in Patrol and Expeditions.":"Ces images disparaissent aussi : la grande mission dans\
 Aperçu, le vaisseau du bouton Vaisseau amiral, la file de construction, et les choix dans Patrouille et Expéditions.","The pictures of your outposts on Mining get smaller.":"Les images de vos avant\
-postes dans Extraction deviennent plus petites.","Icons that only repeat the words next to them go. Icons without words stay.":"Les icônes qui ne font que répéter les mots voisins disparaissent. Les \
icônes sans mots restent.","Colors, text and backgrounds stay as they are.":"Les couleurs, le texte et les arrière-plans restent inchangés.","Something wrong? Press Report a problem at the top of C\
ompanion settings.":"Un problème ? Appuyez sur Signaler un problème en haut des réglages du Companion.","The Companion follows the language you choose in the game. We have English and French so far\
, and any other language shows English.":"Le Companion suit la langue choisie dans le jeu. Pour l’instant, nous avons l’anglais et le français ; toute autre langue s’affiche en anglais.","If th\
e game ever warns about unsupported automation, the whole Companion stops at once and says so. It stays off until you turn it on again at the top of Companion settings.":"Si le jeu avertit d’une autom\
atisation non autorisée, tout le Companion s’arrête aussitôt et l’indique. Il reste désactivé jusqu’à ce que vous le réactiviez en haut des réglages du Companion.","Only you see your to-\
do list. It’s saved in this browser, for each player and server.":"Vous seul voyez votre liste de tâches. Elle est enregistrée dans ce navigateur, par joueur et par serveur.","With General off, th\
e slots and the list are hidden, and the left menu and the look are the game’s own. Your tasks and choices are kept.":"Quand Général est désactivé, les emplacements et la liste sont masqués, et le m\
enu de gauche et l’apparence sont ceux du jeu. Vos tâches et vos choix sont gardés.","A station attack alarm is running.":"Une alarme d’attaque de station est en cours.","At least one resource o\
n the planet has reached its storage limit.":"Au moins une ressource de la planète a atteint sa limite de stockage.","The planet’s build queue is empty.":"La file de construction de la planète est \
vide.","A building is damaged and you can repair it now. An upgrade blocks most repairs, but not of defenses or raid damage.":"Un bâtiment est endommagé et vous pouvez le réparer maintenant. Une améli\
oration bloque la plupart des réparations, mais pas celles des défenses ni des dégâts de pillage.","The planet uses more energy than it makes, and nothing in the build queue covers the gap.":"La p\
lanète consomme plus d’énergie qu’elle n’en produit, et rien dans la file de construction ne comble l’écart.","The planet’s lab isn’t researching anything and could start something. Being s\
hort of resources doesn’t hide it.":"Le labo de la planète ne recherche rien et pourrait commencer quelque chose. Manquer de ressources ne le masque pas.","You have room to activate another artifac\
t, and one on a planet to use.":"Vous avez de la place pour activer un autre artéfact, et il y en a un à utiliser sur une planète.","You have an unidentified artifact that isn’t on its way somewher\
e, and a free study slot.":"Vous avez un artéfact non identifié qui n’est pas en transit, et un emplacement d’étude libre.","You can summon the trader.":"Vous pouvez appeler le marchand.","A sh\
ipyard on the planet has an empty queue and isn’t being upgraded. The Planetary and the Orbital Shipyard count separately.":"Un chantier naval de la planète a une file vide et n’est pas en améliorat\
ion. Le Chantier naval planétaire et le Chantier naval orbital comptent séparément.","Damaged ships on a planet or moon can be repaired there now. Mining Vessels and Ice Drills count under maintena\
nce instead.":"Des vaisseaux endommagés sur une planète ou une lune peuvent y être réparés maintenant. Les Vaisseaux miniers et les Foreuses à glace comptent plutôt dans l’entretien.","Mining\
 Vessels or Ice Drills on a planet or moon are damaged.":"Des Vaisseaux miniers ou des Foreuses à glace sur une planète ou une lune sont endommagés.","Routine reports are left out, such as a mining\
, survey or pirate trip that went well. Expedition and wormhole reports aren’t counted.":"Les rapports de routine ne sont pas comptés, comme une extraction, un sondage ou un raid pirate qui s’est bi\
en passé. Les rapports d’expédition et de trou de ver ne sont pas comptés.","A wormhole run needs your decision.":"Une traversée de trou de ver attend votre décision.","A finished contract is r\
eady to claim.":"Un contrat terminé est prêt à être réclamé.","A Genesis base is open and no attack on it is under way.":"Une base Genesis est ouverte et aucune de vos attaques n’y est en cours.",
"A report has arrived since you last opened the Genesis tab.":"Un rapport est arrivé depuis votre dernière ouverture de l’onglet Genesis.","A Core signal was found, or a Core run needs your decisi\
on.":"Un signal du Noyau a été trouvé, ou une opération du Noyau attend votre décision.","You have unread Xeno reports.":"Vous avez des rapports xéno non lus.","A dig site is open and you haven’\
t started digging.":"Un site de fouille est ouvert et vous n’avez pas commencé à fouiller.","You have fewer than two expeditions running, and the research to send one.":"Vous avez moins de deux ex\
péditions en cours, et la recherche nécessaire pour en envoyer une.","You can send another patrol.":"Vous pouvez envoyer une patrouille de plus.","A logistics route is switched off. A click shows yo\
ur paused routes.":"Une route logistique est désactivée. Un clic affiche vos routes en pause.","None of your fleets is on a mission to the camp.":"Aucune de vos flottes n’est en mission vers le camp\
.","The wormhole is open and you have no fleet or run there.":"Le trou de ver est ouvert et vous n’y avez ni flotte ni traversée.","A survey found something and none of your fleets is on a mission \
to it.":"Un sondage a trouvé quelque chose et aucune de vos flottes n’est en mission vers ce lieu.","You can collect debris, and none of your fleets is on a mission to it. This badge is grey.":"Vou\
s pouvez collecter des débris, et aucune de vos flottes n’est en mission vers eux. Ce badge est gris.","More ships of one type are idle than the number you set. No number means no badge.":"Plus de \
vaisseaux d’un type sont inactifs que le nombre que vous avez fixé. Sans nombre, pas de badge.","The moon’s build queue is empty.":"La file de construction de la lune est vide.","The moon’s docky\
ard has an empty queue and isn’t being upgraded.":"Le chantier naval de la lune a une file vide et n’est pas en amélioration.","At least one resource on the moon has reached its storage limit.":"\
Au moins une ressource de la lune a atteint sa limite de stockage.","The moon uses more energy than it makes, and nothing in the build queue covers the gap.":"La lune consomme plus d’énergie qu’elle n\
’en produit, et rien dans la file de construction ne comble l’écart.","A building or research is running, you haven’t asked for help with it, and its Ask for help button isn’t grey.":"Un bâti\
ment ou une recherche est en cours, vous n’avez pas demandé d’aide, et son bouton Demander de l’aide n’est pas gris.","Allies are asking for help, and your shuttle would get there in time. Wi\
th no shuttle free, everyone who still needs help counts.":"Des alliés demandent de l’aide, et votre navette y arriverait à temps. Sans navette libre, tous ceux qui ont encore besoin d’aide comptent.",
"The outpost is drifting, or its asteroid field has run out. An outpost under construction can’t move yet.":"L’avant-poste est à la dérive, ou son champ d’astéroïdes est épuisé. Un avant-poste en co\
nstruction ne peut pas encore être déplacé.","At least one resource at the outpost has reached its storage limit, and the outpost isn’t moving.":"Au moins une ressource de l’avant-poste a atteint\
 sa limite de stockage, et l’avant-poste n’est pas en déplacement.","You have perk points to spend.":"Vous avez des points de talent à dépenser.","Your leader is ready, and you have spare crew \
that fits an empty slot.":"Votre chef est prêt, et vous avez un membre d’équipage disponible qui convient à une place vide.","Your leader is ready, has no mission and is below the level limit.":"\
Votre chef est prêt, n’a pas de mission et est sous la limite de niveau.","You have unread messages from players or the game, of the types you chose.":"Vous avez des messages non lus de joueurs ou \
du jeu, des types que vous avez choisis.","The artifacts changed in the meantime, so nothing was sent.":"Les artéfacts ont changé entre-temps, rien n’a donc été envoyé.","You have no resource p\
acks.":"Vous n’avez aucun pack de ressources.","Resource packs":"Packs de ressources","Needs the Market Access research":"La recherche Accès au marché est requise","Artifact Analysis needed":"Anal\
yse d’artéfacts requise","Research Artifact Analysis to study the artifacts you find.":"Recherchez Analyse d’artéfacts pour étudier les artéfacts que vous trouvez.","Deactivate transcended art\
ifact?":"Désactiver l’artéfact transcendé ?","Destroy active artifact?":"Détruire l’artéfact actif ?","Deactivate":"Désactiver","Destroy artifact":"Détruire l’artéfact","Discard artifact\
?":"Jeter l’artéfact ?","It becomes permanent. This can’t be undone, and it uses:":"Il devient permanent. C’est irréversible, et cela utilise :","Transcend":"Transcender","The game’s Transfer \
was not found. Switch to Cards and use it there.":"Le bouton Transférer du jeu est introuvable. Passez à Cartes et utilisez-le là.","Deliver to a hub":"Livrer à un hub","Hub":"Hub","Probes":"Sonde\
s","Send":"Envoyer","All fleet slots are in use.":"Tous les emplacements de flotte sont utilisés.","Artifact":"Artéfact","From":"Depuis","The Market hubs could not be read.":"Les hubs du marché n’on\
t pas pu être lus.","The ships on this planet could not be read.":"Les vaisseaux de cette planète n’ont pas pu être lus.","Planet #{0}":"Planète n° {0}","{0} is being activated":"{0} est en cou\
rs d’activation","{0} will stop providing its bonus. Reactivating it will take 12 hours.":"{0} cessera de fournir son bonus. Sa réactivation prendra 12 heures.","{0} will stop providing its bonus a\
nd will be permanently destroyed. Its remaining duration will be lost.":"{0} cessera de fournir son bonus et sera définitivement détruit. Sa durée restante sera perdue.","Permanently discard all {0\
} {1} artifacts in this stack? Lower-rarity artifacts may be required for transcendence. This cannot be undone.":"Jeter définitivement les {0} artéfacts de cette pile ({1}) ? Les artéfacts de rareté i\
nférieure peuvent être nécessaires pour la Transcendance. Cette action est irréversible.","Permanently discard {0}? Lower-rarity artifacts may be required for transcendence. This cannot be undone.":"\
Jeter définitivement {0} ? Les artéfacts de rareté inférieure peuvent être nécessaires pour la Transcendance. Cette action est irréversible.","The game takes {0} at a time. Press again for the \
rest.":"Le jeu en accepte {0} à la fois. Appuyez encore pour le reste.","Transcend {0}?":"Transcender {0} ?","{0} of your {1} fragments":"{0} de vos {1} fragments","{0} is transcended":"{0} est trans\
cendé","{0} has no Probes.":"{0} n’a aucune Sonde.","{0} has {1} Probes.":"{0} a {1} Sondes.","Not enough hydrogen: {0} needed, {1} here.":"Pas assez d’hydrogène : {0} nécessaires, {1} ici.","o\
f {0}":"sur {0}","Transcended":"Transcendé","Unidentified":"Non identifiés","Active":"Actifs","Inventory":"Inventaire","At a hub or listed for sale":"À un hub ou en vente","Elsewhere":"Ailleurs","B\
eing studied":"En cours d’étude","Waiting to be studied":"En attente d’étude","Unidentified artifact":"Artéfact non identifié","+{0}/cycle {1}":"+{0}/cycle {1}","Qty":"Qté","Rarity":"Rareté",
"Scope":"Portée","Planet":"Planète","Start":"Activation","How long activating takes":"Durée de l’activation","Lasts":"Durée","How long it works once active":"Durée de son effet une fois actif",
"All effects":"Tous les effets","All planets":"Toutes les planètes","Can transcend":"Peut transcender","Reset filters":"Réinitialiser les filtres","Transfer multiple":"Transfert multiple","Done mark\
ing":"Fin du marquage","Mark for recycling":"Marquer à recycler","{0} marked, worth {1} shards":"{0} marqués, pour {1} éclats","Clear marks":"Effacer les marques","Marked only":"Marqués seulement",
"Open Recycling":"Ouvrir Recyclage","You have no artifacts.":"Vous n’avez aucun artéfact.","No artifacts match.":"Aucun artéfact ne correspond.","Global":"Global","At a hub":"À un hub","For sale":"\
En vente","in {0}":"dans {0}","Permanent":"Permanent","Study":"Étudier","Needs the Artifact Analysis research":"La recherche Analyse d’artéfacts est requise","Destroy":"Détruire","Open Market":"M\
arché","Delivering, {0}":"Livraison, {0}","arriving":"arrive","Delivering":"En livraison","On its way to {0}":"En route vers {0}","Activate":"Activer","It isn’t on a planet":"Il n’est sur aucune pl\
anète","You have transcended this effect, so this one is spare":"Vous avez déjà transcendé cet effet, celui-ci est donc en trop","Sends 1 to a hub, to sell":"En envoie 1 à un hub, pour le vendre",
"None":"Aucun","Try again":"Réessayer","The marks could not be read.":"Les marques n’ont pas pu être lues.","Studying one takes 1 hour.":"Chaque étude prend 1 heure.","To transcend":"Pour transce\
nder","{0} (you have {1}), and one each of:":"{0} (vous en avez {1}), et un de chaque :","Turning it on again takes 12 hours.":"Le réactiver prend 12 heures.","It’s gone for good if you stop it.":"\
Il est perdu pour de bon si vous l’arrêtez.","Not for sale yet. List it in the Market.":"Pas encore en vente. Mettez-le en vente au Marché.","Discard one":"En jeter un","{0} of {1} artifact":"{0} \
artéfact sur {1}","{0} of {1} artifacts":"{0} artéfacts sur {1}","{0} artifact":"{0} artéfact","{0} artifacts":"{0} artéfacts","{0} marked artifact can’t be recycled now.":"{0} artéfact marqué n\
e peut pas être recyclé maintenant.","{0} marked artifacts can’t be recycled now.":"{0} artéfacts marqués ne peuvent pas être recyclés maintenant.","Mark all shown ({0})":"Marquer tous les aff\
ichés ({0})","{0} to activate":"{0} pour activer","{0} of {1} study slots used":"{0} emplacements d’étude sur {1} utilisés","{0} of {1} slots used":"{0} emplacements sur {1} utilisés","{0} plane\
ts":"{0} planètes","Ends {0}":"Fin {0}","Identified {0}":"Identifié {0}","All {0} artifact slots are in use":"Les {0} emplacements d’artéfact sont utilisés","All {0} study slots are in use":"Les\
 {0} emplacements d’étude sont utilisés","Arrives {0}":"Arrivée {0}","Needs {0} fragments, you have {1}":"Il faut {0} fragments, vous en avez {1}","Missing: a matching {0}":"Manque le corresponda\
nt : {0}","How many {0} to recycle":"Combien de {0} à recycler","Activating also takes {0} energy.":"L’activation coûte aussi {0} d’énergie.","{0} fragments":"{0} fragments","✗ no {0} with {1}":"\
✗ aucun {0} avec {1}","Transfer from {0}":"Transférer depuis {0}","Discard all {0}":"Jeter les {0}","The Artifacts tab of Research lists every artifact you have, with what it costs to activate. Cop\
ies of the same one on the same planet share a row. Cards brings back the game’s page.":"L’onglet Artéfacts de la Recherche liste tous vos artéfacts, avec leur coût d’activation. Les exemplaires ide\
ntiques sur la même planète partagent une ligne. Cartes ramène la page du jeu.","Click an artifact to see what transcending it takes, or to transfer or discard it.":"Cliquez sur un artéfact pour vo\
ir ce qu’il faut pour le transcender, ou pour le transférer ou le jeter.","Deliver sends one to a Market hub with a Probe, and remembers the hub you chose. It’s green when you have already transcen\
ded that effect, so the artifact is spare.":"Livrer en envoie un à un hub du marché avec une Sonde, et retient le hub choisi. Il est vert quand vous avez déjà transcendé cet effet : l’artéfact est alo\
rs en trop.","Transcend asks first, and names the artifacts it will use. The game uses the weakest matching ones.":"Transcender demande d’abord confirmation et nomme les artéfacts qui seront utilisés.\
 Le jeu prend les plus faibles qui correspondent.","Mark for recycling puts a number on each row. These are the game’s own marks, so they also count on the Recycling tab.":"Marquer à recycler met un\
 nombre sur chaque ligne. Ce sont les marques du jeu, elles comptent donc aussi dans l’onglet Recyclage.","Resource packs have a tab of their own.":"Les packs de ressources ont leur propre onglet."};var BOOKS={fr:FR};var book=null;var now="en";function speak(code){const next=[code,code?.split("-")[0]].find(c=>c&&Object.hasOwn(BOOKS,c))??"en";if(next===now)return false;now=next;book=BOOKS[next]??null;
return true}var spoken=()=>now;var find=key2=>book&&Object.hasOwn(book,key2)?book[key2]:key2.replace(/@\w+$/,"");var fill=(text,parts)=>parts.length?text.replace(/\{(\d)\}/g,(all,i)=>i in parts?String(
parts[i]):all):text;function tr(text,...parts){if(typeof text==="string")return find(text);return fill(find(text.reduce((all,x,i)=>`${all}{${i-1}}${x}`)),parts)}var many=(n,one2,more,...parts)=>fill(find(
(now==="fr"?Math.abs(n)<2:n===1)?one2:more),parts);var word=text=>text;function said(words2){const out2={};for(const k2 of Object.keys(words2))Object.defineProperty(out2,k2,{enumerable:true,get:()=>find(
words2[k2])});return out2}var mix=(text,...parts)=>text.split(/(\{\d\})/).filter(Boolean).map(x=>/^\{\d\}$/.test(x)?parts[Number(x[1])]??"":x);var BETA={fr:[word("French is a beta, and its translation\
 hasn’t been confirmed."),word("French is a beta. Its translation hasn’t been confirmed, so some of it may be wrong. If something is, press Report a problem in Companion settings.")]};var beta=(long=false)=>{
const lines2=BETA[now];return lines2?find(lines2[long?1:0]):""};var named=(_,otherwise)=>otherwise;var found=()=>true;var askNames=(from,there)=>{named=from;found=there};var namesThere=()=>found();var gameName=(kind,key2,sent2)=>now===
"en"?sent2:named(`entities:${kind}.${key2}`,sent2);var gameText=(kind,key2,sent2)=>now==="en"||!sent2?sent2:named(`entities:${kind}.${key2}_desc_s0`,"")||named(`entities:${kind}.${key2}_desc`,sent2);/*!
 * Line icons from Lucide 1.96.0, https://lucide.dev
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * crosshair, log-out, moon
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */var DRAWN={"book-open":"<path d='M12 5v16'/><path d='M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 \
0 1 4-2z'/>","building-2":"<path d='M10 12h4'/><path d='M10 8h4'/><path d='M14 21v-3a2 2 0 0 0-4 0v3'/><path d='M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2'/><path d='M6 \
21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16'/>",calculator:"<rect width='16' height='20' x='4' y='2' rx='2'/><line x1='8' x2='16' y1='6' y2='6'/><line x1='16' x2='16' y1='14' y2='18'/><path d='M16 10h.01'/>\
<path d='M12 10h.01'/><path d='M8 10h.01'/><path d='M12 14h.01'/><path d='M8 14h.01'/><path d='M12 18h.01'/><path d='M8 18h.01'/>",crosshair:"<circle cx='12' cy='12' r='10'/><line x1='22' x2='18' y1='\
12' y2='12'/><line x1='6' x2='2' y1='12' y2='12'/><line x1='12' x2='12' y1='6' y2='2'/><line x1='12' x2='12' y1='22' y2='18'/>",crown:"<path d='M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.5\
16.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z'/><path d='M5 21h14'/>","door-open":"<p\
ath d='M10 21H2'/><path d='M10 3H7a2 2 0 0 0-2 2v16'/><path d='M14 12h.01'/><path d='M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z'/><path d='M22 21h-3'/>","flask-\
conical":"<path d='M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2'/><path d='M6.453 15h11.094'/><path d='M8.5 2h7'/>",globe:"<circle cx='12' cy\
='12' r='10'/><path d='M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20'/><path d='M2 12h20'/>",handshake:"<path d='m11 17 2 2a1 1 0 1 0 3-3'/><path d='m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0\
-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4'/><path d='m21 3 1 11h-2'/><path d='M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3'/><path d='M3 4h8'/>","heart-handshak\
e":"<path d='M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.1\
24 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762'/>","layout-dashboard":"<rect width='7' height=\
'9' x='3' y='3' rx='1'/><rect width='7' height='5' x='14' y='3' rx='1'/><rect width='7' height='9' x='14' y='12' rx='1'/><rect width='7' height='5' x='3' y='16' rx='1'/>","log-out":"<path d='m16 17 5-\
5-5-5'/><path d='M21 12H9'/><path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'/>",mail:"<path d='m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'/><rect x='2' y='4' width='20' height='16' rx='2'/>",moon:"<path\
 d='M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401'/>",orbit:"<path d='M20.341 6.484A10 10 0 0 1 10.266 21.85'/><path d='M3.659 17.516A1\
0 10 0 0 1 13.74 2.152'/><circle cx='12' cy='12' r='3'/><circle cx='19' cy='5' r='2'/><circle cx='5' cy='19' r='2'/>",outpost:"<path d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v\
8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16'/><circle cx='12' cy='12' r='2.5'/>",pickaxe:"<path d='m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999'/><path d='M15.973 4.027A13 13 0 0 0 5.902 \
2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024'/><path d='M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069'/><path d='M18.352 3.352a1\
.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z'/>",puzzle:"<path d='M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.\
5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 \
19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.4\
14 2.414 0 0 1 3.414 0z'/>",rocket:"<path d='M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5'/><path d='M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09'/><path d='M9 1\
2a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z'/><path d='M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05'/>",route:"<path d='M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H\
15'/><circle cx='18' cy='19' r='3'/><circle cx='6' cy='5' r='3'/>",shield:"<path d='M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 \
0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'/>",store:"<path d='M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5'/><path d='M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.5\
48 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244'/><path d='M4 10.95V19a2 2 0 0 0 2 2h\
12a2 2 0 0 0 2-2v-8.05'/>",swords:"<path d='m13 19 6-6'/><path d='M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5'/><path d='m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3\
H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586'/><path d='m16 16 4 4'/><path d='m19 21 2-2'/><path d='m5 14 4 4'/><path d='m5 21-2-2'/><path d='M7.5 16.5 4 20'/>",trophy:"<path d='M10 14.66V17a1 1 0 0 1-\
1 1 2 2 0 0 0-2 2v2'/><path d='M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2'/><path d='M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3'/><path d='M4 22h16'/><path d='M6 9a6 6 0 0 0 12 0V3a1 1 0 \
0 0-1-1H7a1 1 0 0 0-1 1z'/><path d='M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3'/>"};var MENU=[["nav/overview","layout-dashboard"],["nav/buildings","building-2"],["nav/research","flask-conical"],
["nav/shipyard","rocket"],["nav/logistics","route"],["nav/market","store"],["nav/fleet","swords"],["nav/mining","pickaxe"],["moons/barren","moon"],["sections/outposts","outpost"],["ui-icons/flagship",
"crown"],["nav/galaxy","globe"],["ui-icons/m-ally-help","heart-handshake"],["nav/alliance","shield"],["nav/stationOperations","shield"],["nav/diplomacy","handshake"],["nav/rankings","trophy"],["nav/me\
ssages","mail"],["nav/riftProject","orbit"],["nav/guide","book-open"],["nav/commandCenter","layout-dashboard"],["nav/battleSimulator","calculator"],["nav/warGames","crosshair"],["nav/lobby","door-open"],
["nav/logout","log-out"]];var drawn=name=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' str\
oke-linecap='round' stroke-linejoin='round'>${DRAWN[name]}</svg>`.replace(/[<>#]/g,encodeURIComponent)}")`;var FLASK=drawn("flask-conical");var PUZZLE=drawn("puzzle");var has=picture=>`[style*="/${picture}\
."]`;var link=picture=>`.sidebar-link-icon${has(picture)}`;var CALM_ICONS=[`:root{${[...new Set(MENU.map(([,name])=>name))].map(name=>`--nlc-i-${name}:${drawn(name)}`).join(";")}}`,...MENU.map(([picture,
name])=>`${link(picture)}{--nlc-i:var(--nlc-i-${name})}`),`${MENU.map(([picture])=>link(picture)).join(",")}{color:inherit!important;background:currentColor!important;-webkit-mask:var(--nlc-i) center/\
19px no-repeat!important;mask:var(--nlc-i) center/19px no-repeat!important;box-shadow:none!important;filter:none!important;transform:none!important;border-radius:0!important}`].join("\n");var none=list5=>`${list5.trim().split(/\s*\n\s*/).join(",")}{display:none!important}`;var MENU_COLOR=`.sidebar-link:not(.logout-btn,.sidebar-notice-link,.sidebar-poll-link,.active) .sidebar-link-icon{\
color:#5cc4f5!important}
.sidebar-link.sidebar-link-premium .sidebar-link-icon{color:#facc15!important}`;var F=".fleet-page--command";var RECORD=":is(.expedition-mission-card,.expedition-report-card)";var PICTURES=none(`
${F} .command-mission-art
.fleet-page .report-card>:is(.rep-icon-tile,.rep-battle-avatars)
${F} ${RECORD}>.command-record-art
${F} .command-event-art
${F} .wormhole-run-header>.fleet-activity-art
${F} .command-pirate-art
${F} .pirate-camp-card::before
.salvage-event-art
:is(.genesis-report,.genesis-intro,.xeno-report,.xeno-intro)>img
:is(.genesis-base-art,.genesis-core-art,.genesis-core-panel)>img
:is(.genesis-base-art,.genesis-core-art)::after
.system-item:not(:has(.system-avatar)) .system-illustration`);var EMPTY=`${F} :is(.command-debris-art,.command-mine-art,.command-wormhole-art){visibility:hidden!important;width:0!important;height:0!im\
portant;min-height:0!important;margin:0!important;border:0!important}`;var ROWS=`${F} .mission-card{grid-template-columns:0 minmax(0,1fr) auto!important;column-gap:4px!important}
@container fleet-layout (max-width:900px){${F} .mission-card{grid-template-columns:minmax(0,1fr) auto!important;column-gap:8px!important}${F} .mission-header{padding-left:0!important}}
.fleet-page .report-card{grid-template-columns:minmax(0,1fr) auto!important}
${F} .surveys-tab .report-card{grid-template-columns:minmax(0,1fr)!important}
.fleet-page .report-card>.rep-card-actions{grid-column:auto!important}
${F} ${RECORD}:has(>.command-record-art){min-height:0!important;padding-left:10px!important}
${F} .expedition-report-card:has(>.command-record-art)>.expedition-report-header{min-height:0!important;padding-left:0!important}
${F} .pirate-camp-card{padding-left:12px!important}
:is(.genesis-report,.genesis-intro,.genesis-base-card,.genesis-core-signal,.genesis-core-run,.genesis-core-panel,.xeno-report){grid-template-columns:minmax(0,1fr)!important}
.xeno-intro{grid-template-columns:minmax(0,1fr) auto!important}
:is(.genesis-base-art,.genesis-core-art){min-height:0!important;aspect-ratio:auto!important;background:none!important}
:is(.genesis-base-art>.genesis-status,.genesis-core-art>.genesis-core-badge){position:static!important;margin:10px 0 0 14px}.genesis-base-art>.genesis-status{display:inline-block}
.system-item:not(:has(.system-avatar)){grid-template-columns:minmax(0,1fr)!important;padding-left:16px!important}
.system-item:has(.system-avatar){--scene:none!important}
${F} .debris-tab :is(.command-debris-mission,.command-debris-field),${F} .wormhole-card{padding-left:0!important}
${F} .debris-tab .command-debris-mission{grid-template-columns:0 minmax(0,1fr) auto!important}
${F} .debris-tab .command-debris-field{grid-template-columns:0 minmax(0,1fr) 140px 154px 34px!important}
${F} .wormhole-card{grid-template-columns:0 minmax(160px,1fr) 90px minmax(140px,.75fr) minmax(115px,.55fr) auto!important}
${F} .wormhole-card[data-nlc-pve]{grid-template-columns:0 minmax(130px,1fr) 80px minmax(120px,.75fr) minmax(100px,.55fr) auto auto!important}
${F} .command-mine-list.owned{grid-template-columns:0 minmax(0,1fr) minmax(0,max-content)!important}
${F} :not(.owned)>.command-mine-row{grid-template-columns:0 minmax(0,1fr) auto!important}
@media(max-width:900px){${F} .command-mine-row{grid-template-columns:0 minmax(0,1fr) auto!important}}
@media(max-width:1200px){${F} .wormhole-card,${F} .wormhole-card[data-nlc-pve]{grid-template-columns:0 minmax(0,1fr) minmax(125px,.6fr) auto!important}}
@media(max-width:760px){.xeno-intro{grid-template-columns:minmax(0,1fr)!important}}
@media(max-width:600px){.fleet-page .report-card{grid-template-columns:minmax(0,1fr)!important}${F} .command-wormhole-art{display:none!important}${F} .wormhole-card,${F} .wormhole-card[data-nlc-pve]{g\
rid-template-columns:minmax(0,1fr) auto!important;padding-left:8px!important}${F} :is(.wormhole-info,.wormhole-card>.nlc-pv-row){grid-column:1/-1!important}${F} .wormhole-header{grid-column:1!importan\
t}${F} .wormhole-card .wormhole-btn{grid-column:2!important}${F} .command-mine-row{grid-template-columns:0 minmax(0,1fr)!important}}
@container fleet-layout (max-width:900px){${F} .debris-tab .command-debris-mission{grid-template-columns:0 minmax(0,1fr)!important}${F} .debris-tab .command-debris-field{grid-template-columns:0 minmax\
(0,1fr) auto!important;column-gap:0!important;padding-left:10px!important}}`;var PLACES=`.progression-main-art,.progression-complete-art,${F} :is(.command-mode-card,.command-destination-card)>.fleet-a\
ctivity-art,${F} .patrol-v2-preset-icon:has(>.fleet-activity-art),.ov-construction-queue-item>.entity-image{display:none!important}
.progression-complete{grid-template-columns:minmax(0,1fr)!important;grid-template-areas:none!important;padding-left:16px!important}
.progression-main,.progression-main.variant-pinned{grid-template-columns:minmax(0,1fr)!important;grid-template-areas:"body" "actions"!important;grid-template-rows:auto!important;padding-left:16px!impo\
rtant}
${F} :is(.command-mode-card,.command-destination-card):has(>.fleet-activity-art){padding-left:12px!important}
.ov-construction-queue-item{grid-template-columns:auto minmax(0,1fr) auto!important}
@media(max-width:640px){.ov-construction-queue-item{grid-template-columns:auto minmax(0,1fr)!important}.ov-construction-queue-status{grid-column:2!important}}
@media(min-width:961px){.topbar-command-core-art{display:none!important}.topbar-command-core{padding-left:16px!important}}
@media(min-width:961px) and (max-width:1480px){.topbar-command-core{padding-left:8px!important}}`;var OUTPOSTS="@media(min-width:481px){.outpost-selector-img{width:96px!important;height:96px!important\
}}";var BUTTONS=`
  add-rule-btn alliance-council-btn alliance-hero-btn alliance-public-back alliance-public-message ally-help-ask-btn artifact-bulk-transfer-open artifact-discard-btn back-btn
  bld-tab blocked-unblock-btn btn-xs btn-alliance-primary btn-alliance-small btn-invite spy-report-simulate outpost-rename-save
  build-btn cancel-build-btn cc-fleet-recall cc-fleet-refresh cc-hero-cta cc-infra-entry collect-salvage-btn colonize-btn colony-system-back
  combat-command-plan combat-engagement-report combat-sim-edit-fleets construction-supply-button construction-supply-trigger damage-repair-btn deactivate-btn demolish-btn dispatch-btn
  dockyard-build-btn entity-btn entity-hero-back entity-tab exchange-submit field-action-btn fleet-empty-cta foreign-fleet-defend-btn
  foreign-refuel-btn garrison-refuel-btn genesis-btn genesis-link gift-btn guild-open guild-visit-primary investigate-btn kick-btn
  leadership-dispatch-option-action leadership-quest-action linked-btn logi-bulk-btn logi-create-btn logi-route-gates map-action-btn mark-read-btn market-btn-danger-small
  market-btn-primary market-btn-small market-cosmetic-confirm-buy mentor-btn mining-repair-btn moon-discovery-scan moon-dispatch-btn moon-fleet-scrap-btn moon-fleet-tab
  moon-garrison-repair-btn moon-panel-submit moon-sensor-reports-clear ov-asteroid-mine-btn planet-card-relocation planet-relocation-store player-profile-back player-profile-btn profile-btn
  queue-cancel-btn rankings-tab ready-ships-btn report-back-btn res-branch-tab research-btn research-detail-cancel-btn research-detail-start-btn
  rp-primary rp-secondary scout-btn so-back so-danger moon-xeno-survey-btn spy-tab staged-combat-panel__retreat station-btn
  station-mini-btn store-category-tab survey-btn transfer-btn xeno-btn xeno-link pk-rules-button chat-find-mentor
  alliance-public-apply logi-empty-cta compact-combat-toggle research-plan-btn carrier-assignment-save combat-sim-run legal-back lobby-store-back
  connection-status-btn step-hint-hide system-delete-read ps-order-toolbar-btn colony-panorama-expand profile-genesis-copy music-mini-btn
  fleet-supply-toggle shard-open shard-trader-toggle chat-delete-confirm-btn chat-delete-cancel-btn chat-msg-delete chat-msg-report game-menu-btn
  upgrade-btn sy-repair-chip repair-building-btn-main fleet-supply-collapsed bread-item rmp-primary attack-alarm-offer pk-gathering-message-link`.trim().split(/\s+/).map(c=>`.${c}`).join(",");var INSIDE=`\

  leadership-tabs leadership-branch-chips leadership-respec-panel dead-space-shield-controls quest-journal-navigation diplomacy-card-actions pact-proposal
  territory-storage-access-toolbar territory-management-status combat-auto-retreat command-mine-actions qol-tools guild-toolbar cc-fleet-error-state
  market-hub-card-header market-cosmetic-actions market-artifact-toggle-row market-artifact-payment-modes shard-checkout
  so-observation-tools so-actions game-chat-sections chat-channel-tabs chat-translation-preview-actions global-chat-report
  so-layout-toggle station-tabs station-report-share territory-capital-candidate territory-management-actions alliance-council-vote-actions
  player-profile-panel-title pk-mobile-tabs`.trim().split(/\s+/).map(c=>`.${c}`).join(",");var PLACED='.fleet-clear-unread-btn:not(.read-reports-delete),.btn-tiny:not(.btn-repair),.pk-text-button:not(\
.pk-all-rewards),.recall-btn:not([style*="4px 8px"]),.mining-page-header .btn-small,.leadership-callsign-trigger,.so-heading button:not([aria-label]),.field-card button:not([class]),.swarm-outline:not\
(.small),.swarm-donate:not(.small),.artifact-bulk-selection-header .spy-max-btn,.research-timer .cancel-btn,.outpost-form .btn-small,.btn-repair[title$="from outpost resources"],.defense-repair-top-up\
>span:first-child,:is(.moon-overview-summary,.combat-sim-defense-toggle)>span,:is(.fleet-templates-section,.mining-modal) button[style*=flex]:not([class],[aria-label]),.game-content [role=tab],:is(.ma\
rket-book-advanced,.report-participants)>summary';var TITLES=`:is(.section-label,.alliance-council-heading,.alliance-vulnerability-title,.combat-command-section-title,.cc-fleet-detail-label,.leadershi\
p-reward-heading,.flight-speed-label,.market-hub-section-title,.market-hub-storage-heading,.market-section-header,.fill-panel-header,.blocked-panel-title,.outpost-retirement-card-title,.moon-repair-sh\
ip-queue-title,.moon-scrap-header,.moon-panel-header,.moon-dispatch-header,.genesis-section-header,.defense-section-label,.score-card-heading,.repair-dialog-header,.survey-salvage-title,.pk-section-ti\
tle,.alliance-pending-heading,.game-menu-setting-label,.spy-section h5,:is(.spy-modal-header,.colonize-modal-header) h3),:is(.territory-management-section-heading,.combat-engagements-panel__header)>di\
v,:is(.alliance-announcement-header,.carrier-assignment-header)>span,:is(.inventory-mark-heading,.guild-visit-heading)>strong`;var WORDS=`${none(`
.section-icon
:is(.foreign-fleet-type,.moon-dispatch-type-btn,.dispatch-type-btn,.hostile-option-heading) .mission-type-icon
.progression-ship-glyph
.game-content :is(h1,h2,h3,h4) .ui-icon:not([style*="/lgWarning."])
.game-content :is(h1,h2,h3,h4)>:is(svg:first-child:not([class*=triangle-alert],[class*=chevron],.info-icon),img[src^="/images/nav/"])
.cc-category-icon-pill
.logi-section-title svg
.logi-hub-card [style*="/lgHub."]
.station-operations-link .ui-icon
.nlc-tab-icon
.mission-type-badge :is(.ui-icon,[style*="/icons/"])
:is(.fleet-tab,.alliance-tab,.quest-journal-tabs button,.logi-mode-pill,.logi-filter-chip,.market-tabs button,.cc-tab,.category-tab,.branch-tab,.rankings-tabs button) :is(.ui-icon,.finder-game-icon,[s\
tyle*="/icons/"],svg)`)}
@media(min-width:769px){.ov-mission-type-chip .mission-type-icon,.progression-btn .ui-icon:not(.progression-btn-round-icon),:is(${BUTTONS},${PLACED},:is(${INSIDE}) button)>:is(.ui-icon,svg:not([class*\
=spin],[class*=external-link],[class*=arrow-right],[class*=chevron-right])):first-child,:is(${TITLES})>:is(.ui-icon:not([style*="/lgWarning."]),svg:not([class*=spin],[class*=triangle-alert],[class*=ch\
evron])):first-child,.mining-idle a>img:first-child,.territory-management-section-heading>div>svg:first-child,:is(.spy-modal-header,.colonize-modal-header) h3>.mission-type-icon,.staged-combat-panel__\
header>.ui-icon,:is(.profile-tabs button,.mining-tab,.msg-tab,.message-inbox,.message-compose)>img:first-child{display:none!important}.cc-infra-entry{grid-template-columns:minmax(0,1fr) auto!important\
}.staged-combat-panel__header{grid-template-columns:minmax(0,1fr) 20px!important}}
.dead-space-shield-description{margin-left:0!important}`;var CALM_CSS=[CALM_ICONS,MENU_COLOR,PICTURES,EMPTY,ROWS,PLACES,OUTPOSTS,WORDS].join("\n");var TOKENS=`
:root{
--nlc-panel:var(--vault-surface-solid,#081020);--nlc-raised:#0c182c;--nlc-edge:var(--vault-edge,rgba(120,200,255,.3));--nlc-soft:rgba(120,200,255,.12);
--nlc-hover:rgba(60,110,170,.28);--nlc-shade:rgba(5,6,11,.82);--nlc-accent:var(--vault-accent,#7ed4ff);--nlc-ink:var(--vault-text,#f1f6ff);--nlc-ink2:#d9e6f7;--nlc-dim:#c0cce0;
--nlc-warn:#fbbf24;--nlc-field:#050a14;--nlc-knob:#8fa3bd;--nlc-on:#2c79ad;
--nlc-grey-edge:rgba(192,204,224,.35);--nlc-grey-fill:rgba(192,204,224,.14);
--nlc-head:Orbitron,Rajdhani,sans-serif;--nlc-label:Rajdhani,"Exo 2",sans-serif;--nlc-body:Inter,system-ui,sans-serif;
--nlc-s1:13px;--nlc-s2:14px;--nlc-s3:16px;--nlc-s4:22px;--nlc-radius:8px;--nlc-z:5200}`;var CSS2=`${TOKENS}
.nlc-b{cursor:pointer}
.nlc-b.nlc-grey,.nlc-tag{border-color:var(--nlc-grey-edge);background:var(--nlc-grey-fill);color:var(--nlc-dim)}
.fleet-tab .nlc-b{margin-left:4px}
.nlc-shape{width:28px;height:28px;margin:-4px 0;background:var(--nlc-accent);-webkit-mask:var(--nlc-shape) center/24px no-repeat;mask:var(--nlc-shape) center/24px no-repeat}
.nlc-corner:focus-visible,.nlc-b:focus-visible,.nlc-pop button:focus-visible,.nlc-set button:focus-visible,.nlc-set a:focus-visible,.nlc-new :focus-visible,.nlc-set input:focus-visible,.nlc-set select\
:focus-visible,.nlc-set summary:focus-visible{outline:2px solid var(--nlc-accent);outline-offset:2px}
.nlc-pop{position:fixed;z-index:var(--nlc-z);box-sizing:border-box;width:max-content;min-width:220px;max-width:min(420px,calc(100vw - 16px));max-height:calc(100vh - 16px);overflow-y:auto;padding:6px;b\
ackground:var(--nlc-panel);border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);box-shadow:0 12px 32px var(--nlc-shade)}
.nlc-pop button{display:flex;align-items:baseline;justify-content:space-between;gap:16px;width:100%;min-height:34px;padding:7px 10px;border:0;border-radius:6px;background:none;color:var(--nlc-ink2);fo\
nt:500 var(--nlc-s2)/1.35 var(--nlc-body);text-align:left;cursor:pointer}
.nlc-pop button:hover,.nlc-pop button:focus{background:var(--nlc-hover);color:var(--nlc-ink)}
.nlc-comp-pop{min-width:150px}
.nlc-pop em{flex:none;font-style:normal;color:var(--nlc-dim);font-size:var(--nlc-s1);font-variant-numeric:tabular-nums}
.qol-idle-trigger[data-nlc-off]{display:none!important}
.qol-idle .nlc-idle-b{grid-row:1}
.planet-switcher-dropdown:is([data-nlc-two],[data-nlc-lab]) .ps-item>.qol-idle{grid-template-columns:repeat(3,var(--idle-size))}
.planet-switcher-dropdown[data-nlc-two][data-nlc-lab] .ps-item>.qol-idle{grid-template-columns:repeat(4,var(--idle-size))}
.planet-switcher-dropdown .qol-idle .nlc-idle-b:is([data-yard=O],[data-idle=research]){grid-column:3}
.planet-switcher-dropdown[data-nlc-two] .qol-idle .nlc-idle-b[data-idle=research]{grid-column:4}
.planet-switcher-dropdown:is([data-nlc-two],[data-nlc-lab]) .ps-gate:last-child{margin-right:100px}.planet-switcher-dropdown[data-nlc-two][data-nlc-lab] .ps-gate:last-child{margin-right:132px}
@media(pointer:coarse){.planet-switcher-dropdown:is([data-nlc-two],[data-nlc-lab]) .ps-gate:last-child{margin-right:130px}.planet-switcher-dropdown[data-nlc-two][data-nlc-lab] .ps-gate:last-child{marg\
in-right:172px}}
/* Four icons at full size leave no room for the name on a phone. */
@media(max-width:540px){.planet-switcher-dropdown[data-nlc-two][data-nlc-lab] .ps-item>.qol-idle{--idle-size:30px}.planet-switcher-dropdown[data-nlc-two][data-nlc-lab] .ps-gate:last-child{margin-right\
:140px}}
.nlc-idle-b[data-yard]>.nlc-idle-i{transform:translate(-3px,-4px)}
.nlc-idle-b[data-yard]::before{content:attr(data-yard);position:absolute;right:3px;bottom:2px;font:700 10px/1 var(--nlc-body)}
.nlc-idle-i{width:17px;height:17px;background:currentColor;-webkit-mask:var(--nlc-idle) center/contain no-repeat;mask:var(--nlc-idle) center/contain no-repeat}
.nlc-idle-b{--nlc-idle:url(/images/ui-icons/shipyard.webp)}.nlc-idle-b[data-idle=building]{--nlc-idle:url(/images/ui-icons/upgrade.webp)}.nlc-idle-b[data-idle=research]{--nlc-idle:${FLASK}}
/* The same icons on the right of a page's header. The colours are the planet list's. */
.nlc-idles{position:relative;z-index:1;display:flex;flex:none;gap:6px;margin-left:auto;justify-self:end;align-self:center}
.nlc-idles .nlc-idle-b{position:relative;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;margin:0;padding:0;border:1px solid #ffc86238;border-radius:6px;background\
:linear-gradient(#ffc86214 0 0),var(--nlc-panel);color:#ffd58a;cursor:pointer}
.nlc-idles .nlc-idle-b:hover{border-color:currentColor;background:linear-gradient(#ffc86230 0 0),var(--nlc-panel)}
.nlc-idles .nlc-idle-b:focus-visible{outline:2px solid var(--nlc-accent);outline-offset:2px}
.nlc-idles .nlc-idle-i{width:19px;height:19px}
.nlc-idles .is-muted{border-color:transparent;background:rgba(8,16,32,.75);color:#7893ab}.nlc-idles .is-muted:hover{background:linear-gradient(#7ed4ff14 0 0),var(--nlc-panel)}
.nlc-idles .is-muted::after{content:"";position:absolute;width:24px;height:1.5px;background:currentColor;box-shadow:0 0 0 1.5px var(--nlc-panel);transform:rotate(-45deg);pointer-events:none}
.ov-hero:has(>.nlc-idles){grid-template-columns:auto minmax(0,1fr) auto}
@media(max-width:480px){.sy-hero:has(>.nlc-idles){grid-template-columns:minmax(0,1fr)}:is(.bld-hero,.res-hero)>.nlc-idles{align-self:flex-end}}
@media(max-width:760px),(pointer:coarse){.nlc-idles .nlc-idle-b{width:38px;height:38px}}
.nlc-new{position:fixed;top:0;left:0;right:0;z-index:899;box-sizing:border-box;display:flex;flex-wrap:wrap;gap:0 16px;align-items:center;justify-content:center;min-height:34px;padding:2px 48px;padding\
-top:calc(2px + env(safe-area-inset-top,0px));background:var(--nlc-panel);border-bottom:1px solid var(--nlc-edge);color:var(--nlc-ink2);font:400 var(--nlc-s2)/1.4 var(--nlc-body)}
.nlc-new a,.nlc-new button{border:0;background:none;color:var(--nlc-accent);font:600 var(--nlc-s2)/28px var(--nlc-label);text-decoration:underline;cursor:pointer}.nlc-new a:hover,.nlc-new button:hover\
{color:var(--nlc-ink)}
.nlc-new button{position:absolute;right:8px;bottom:2px;width:30px;padding:0;font-size:20px;text-decoration:none}
body:has(>.nlc-update)>.nlc-new{display:none}
.nlc-shade{position:fixed;inset:0;z-index:var(--nlc-z);display:flex;align-items:center;justify-content:center;padding:16px;background:var(--nlc-shade)}
.nlc-set{box-sizing:border-box;width:min(1080px,100%);max-height:100%;overflow-y:auto;padding:22px;background:var(--nlc-panel);border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);color:va\
r(--nlc-ink2);font:400 var(--nlc-s3)/1.5 var(--nlc-body);text-align:left}
.nlc-set:focus{outline:none}
.nlc-set header{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:6px}
.nlc-set h2{margin:0;font:700 var(--nlc-s4)/1.2 var(--nlc-head);color:var(--nlc-ink)}.nlc-set h2 small{font:400 var(--nlc-s2)/1.2 var(--nlc-body);color:var(--nlc-dim);white-space:nowrap}
.nlc-outs{display:flex;flex-wrap:wrap;gap:8px;margin-right:auto}.nlc-set a.nlc-btn{display:inline-flex;align-items:center;text-decoration:none}
@media(max-width:700px){.nlc-set header:has(.nlc-outs){flex-wrap:wrap}.nlc-set header:has(.nlc-outs) h2{flex:1}.nlc-outs{order:3;width:100%}}
.nlc-mod{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:18px 0 2px}
.nlc-mod .nlc-btn{margin-left:auto}
.nlc-all{display:flex;align-items:center;gap:14px;margin:12px 0 18px;padding:0 0 16px;border-bottom:1px solid var(--nlc-edge)}
.nlc-all small{display:block;font-size:var(--nlc-s2);color:var(--nlc-dim)}
.nlc-card{margin:14px 0;border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);overflow:hidden}
.nlc-bar{position:relative;display:flex;align-items:center;gap:14px;padding:12px 16px;background:var(--nlc-raised);border-bottom:1px solid var(--nlc-edge)}
.nlc-bar small{display:block;font-size:var(--nlc-s2);color:var(--nlc-dim)}
.nlc-bar:has(+[hidden]){border-bottom:0}.nlc-bar .nlc-sw{z-index:1}
.nlc-set .nlc-fold{padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.nlc-fold::before{content:"";position:absolute;inset:0}.nlc-bar:has(.nlc-fold:hover){background:rgba(148,163,184,.16)}
.nlc-set .nlc-fold:focus-visible{outline:none}.nlc-fold:focus-visible::before{outline:2px solid var(--nlc-accent);outline-offset:-2px;border-radius:var(--nlc-radius)}
.nlc-bar>div{padding-right:26px}.nlc-fold::after{content:"";position:absolute;right:20px;top:50%;width:9px;height:9px;margin-top:-7px;border:solid var(--nlc-dim);border-width:0 2px 2px 0;transform:rot\
ate(45deg)}
.nlc-fold[aria-expanded=false]::after{margin-top:-5px;transform:rotate(-45deg)}
.nlc-in{padding:14px 16px 16px}
.nlc-in>.nlc-btn+div>.nlc-row:first-child{margin-top:12px}
.nlc-set h3{margin:0;font:700 var(--nlc-s4)/1.2 var(--nlc-label);color:var(--nlc-ink)}
.nlc-set h4{margin:14px 0 4px;font:700 var(--nlc-s3)/1.3 var(--nlc-label);color:var(--nlc-accent)}
.nlc-set h5{margin:16px 0 2px;font:600 var(--nlc-s2)/1.4 var(--nlc-label);color:var(--nlc-dim)}
.nlc-set p{margin:0 0 10px;font-size:var(--nlc-s2);color:var(--nlc-dim);max-width:68ch}
.nlc-all .nlc-copy{margin-top:8px}
.nlc-set p.nlc-warn{color:var(--nlc-warn)}
.nlc-set [hidden]{display:none!important}
.nlc-part{border-top:1px solid var(--nlc-edge)}.nlc-in>.nlc-btn+div>.nlc-part:first-child{margin-top:14px}.nlc-part .nlc-part:first-of-type{border-top:0}
.nlc-set .nlc-part>:is(h4,h5){position:relative;margin:0;padding:10px 34px 10px 0}.nlc-set .nlc-part>h5{font-size:var(--nlc-s3);color:var(--nlc-ink)}.nlc-part>:is(h4,h5):hover{background:rgba(148,163,\
184,.1);box-shadow:-8px 0 rgba(148,163,184,.1)}
.nlc-part>div{padding-bottom:12px}.nlc-part .nlc-part{padding-left:16px}
.nlc-row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:40px;border-top:1px solid var(--nlc-soft)}
.nlc-row>span:first-child{min-width:0}
.nlc-row small{display:block;font-size:var(--nlc-s1);color:var(--nlc-dim)}
.nlc-set .nlc-sw{position:relative;flex:none;width:42px;height:24px;padding:0;border:1px solid var(--nlc-edge);border-radius:12px;background:var(--nlc-field);cursor:pointer}
.nlc-set .nlc-sw::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:var(--nlc-knob)}
.nlc-set .nlc-sw[aria-checked=true]{border-color:var(--nlc-accent);background:var(--nlc-on)}
.nlc-set .nlc-sw[aria-checked=true]::after{left:21px;background:var(--nlc-ink)}
.nlc-set input.nlc-num{flex:none;box-sizing:border-box;width:84px;height:32px;padding:0 8px;border:1px solid var(--nlc-edge);border-radius:4px;background:var(--nlc-field);color:var(--nlc-ink);font:500\
 var(--nlc-s3) var(--nlc-body)}
.nlc-set .nlc-btn{--c:56,189,248;--t:#7fd3ff;--a:0;--h:.12;min-height:30px;padding:0 14px;border:1px solid rgba(var(--c),.55);border-radius:6px;background:rgba(var(--c),var(--a));color:var(--t);font:6\
00 var(--nlc-s3) var(--nlc-label);cursor:pointer}
.nlc-set .nlc-btn.bad{--c:248,90,90;--t:#ff8585;--a:.17;--h:.28}.nlc-set .nlc-btn:hover{background:rgba(var(--c),var(--h));color:#fff}
.nlc-corner{position:fixed;right:16px;bottom:96px;z-index:calc(var(--nlc-z) - 1);min-height:40px;padding:0 14px;border:1px solid rgba(56,189,248,.55);border-radius:6px;background:var(--nlc-panel);colo\
r:#7fd3ff;font:600 var(--nlc-s3) var(--nlc-label);cursor:pointer}
.nlc-note{position:fixed;right:16px;bottom:16px;z-index:var(--nlc-z);display:flex;gap:14px;align-items:center;max-width:min(440px,calc(100vw - 32px));padding:12px 14px;background:var(--nlc-panel);bord\
er:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);color:var(--nlc-ink2);font:400 var(--nlc-s2)/1.45 var(--nlc-body)}
.nlc-say{position:fixed;left:50%;bottom:calc(24px + var(--safe-area-bottom,env(safe-area-inset-bottom,0px)));z-index:calc(var(--nlc-z) + 1);transform:translateX(-50%);box-sizing:border-box;width:max-c\
ontent;max-width:min(560px,calc(100vw - 32px));padding:11px 18px;border:1px solid #2fbf6b;border-radius:8px;background:#07281a;color:#9af0b9;font:600 15px/1.45 "Exo 2",sans-serif;box-shadow:0 8px 24px\
 rgba(5,6,11,.8);pointer-events:none;animation:nlc-say .16s ease-out}
.nlc-say[hidden]{display:none}.nlc-say.bad{border-color:#c9505a;background:#3a1620;color:#ffc2c6}
@keyframes nlc-say{from{opacity:0;transform:translate(-50%,8px)}}@media(prefers-reduced-motion:reduce){.nlc-say{animation:none}}
.nlc-note.nlc-warned{border-color:var(--nlc-warn);flex-wrap:wrap}
.nlc-note button{flex:none;min-height:32px;padding:0 12px;border:1px solid rgba(56,189,248,.55);border-radius:6px;background:none;color:#7fd3ff;font:600 var(--nlc-s2) var(--nlc-label);cursor:pointer}
.nlc-set .nlc-guide p{font-size:var(--nlc-s3);color:var(--nlc-ink2)}
.nlc-set p.nlc-off,.nlc-set .nlc-guide p.nlc-off{color:var(--nlc-accent)}
.nlc-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 32px}
.nlc-two>:last-child:nth-child(odd){grid-column:1/-1}
.nlc-guide ul{margin:0;padding-left:20px;max-width:68ch;list-style:disc}
.nlc-guide li{margin:0 0 6px}
.nlc-guide details{margin-top:18px;border-top:1px solid var(--nlc-soft)}
.nlc-guide summary{padding:10px 0;font:700 var(--nlc-s3)/1.3 var(--nlc-label);color:var(--nlc-accent);cursor:pointer}
.nlc-list{columns:2;column-gap:32px}
.nlc-list section,.nlc-list>.nlc-row{break-inside:avoid}
.nlc-set .nlc-list h5{margin:0;padding-top:12px}
.nlc-set .nlc-pick{flex:none;width:160px;height:32px;padding:0 6px;border:1px solid var(--nlc-edge);border-radius:4px;background:var(--nlc-field);color:var(--nlc-ink);font:500 var(--nlc-s2) var(--nlc-\
body)}
.nlc-list dl{margin:0}
.nlc-list dt{padding-top:6px;border-top:1px solid var(--nlc-soft);color:var(--nlc-ink);font-size:var(--nlc-s2);font-weight:500}
.nlc-list dd{margin:0 0 8px;font-size:var(--nlc-s2);color:var(--nlc-dim)}
@media(max-width:400px){.nlc-part .nlc-part{padding-left:8px}.nlc-row:has(.nlc-pick){flex-wrap:wrap;gap:2px 12px;padding:6px 0}}@media(max-width:820px){.nlc-two{grid-template-columns:minmax(0,1fr);gap\
:8px}.nlc-list{columns:1}}
`;var BAR_CSS=`${TOKENS.replace(":root",".nlc-update")}
.nlc-update{position:fixed;top:0;left:0;right:0;z-index:var(--nlc-z);display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;justify-content:center;padding:6px 12px;background:var(--nlc-panel);bor\
der-bottom:1px solid var(--nlc-edge);color:var(--nlc-ink2);font:400 var(--nlc-s2)/1.45 var(--nlc-body)}
.nlc-update a,.nlc-update button{min-height:28px;padding:0 4px;border:0;background:none;color:var(--nlc-accent);font:600 var(--nlc-s2)/28px var(--nlc-label);text-decoration:underline;cursor:pointer}
.nlc-update a:focus-visible,.nlc-update button:focus-visible{outline:2px solid var(--nlc-accent);outline-offset:2px}
`;var waiting=new Map;function addStyle(doc2,id3,css){const root=doc2.head??doc2.documentElement;if(!root){if(!waiting.size){const o=new MutationObserver(()=>{if(!doc2.documentElement)return;o.disconnect();
const all=[...waiting];waiting.clear();for(const[i,c]of all)addStyle(doc2,i,c)});o.observe(doc2,{childList:true})}waiting.set(id3,css);return}let s=doc2.getElementById(id3);if(!s){s=doc2.createElement(
"style");s.id=id3;root.append(s)}if(s.textContent!==css)s.textContent=css}function el(doc2,tag,cls="",text){const e=doc2.createElement(tag);if(cls)e.className=cls;if(text!==void 0)e.textContent=text;return e}var STYLE="nlc-calm-style";var LAST="calm";var Calm=class{doc;saved;settings;constructor(doc2,saved2,settings){this.doc=doc2;this.saved=saved2;this.settings=settings}apply(on){const last=this.saved.read(
LAST)===true;const calm=on&&(!!this.settings.data.calm||!this.settings.known&&last);if(this.settings.known&&calm!==last)this.saved.write(LAST,calm);if(calm)addStyle(this.doc,STYLE,CALM_CSS);else this.
stop()}stop(){this.doc.getElementById(STYLE)?.remove()}};var WIDE="(min-width:961px)";var SHUT="aside.sidebar .sidebar-section[data-nlc-shut]";var HEAD="aside.sidebar .sidebar-section-label[aria-expanded]";var FOOT="aside.sidebar .sidebar-footer";var GROUPS=`\
@media${WIDE}{
aside.sidebar .sidebar-section{position:relative}
${HEAD}{cursor:pointer}
${HEAD}:hover{opacity:1;color:var(--nlc-ink)}
${HEAD}:focus-visible{outline:2px solid var(--nlc-accent);outline-offset:-2px;border-radius:6px}
${HEAD}::before{content:"";flex:none;width:5px;height:5px;margin:-3px 1px 0 0;border:solid var(--nlc-accent);border-width:0 2px 2px 0;transform:rotate(45deg)}
${HEAD}[aria-expanded=false]::before{margin:0 2px 0 -1px;transform:rotate(-45deg)}
${HEAD}::after{order:1}
${HEAD}>.sidebar-badge{order:2;letter-spacing:0;text-transform:none}
${SHUT}>.sidebar-link{position:absolute;inset:0;height:auto;min-height:0;padding:0;opacity:0;pointer-events:none}
${SHUT}:has(>.sidebar-link.active)>.sidebar-section-label{color:var(--nlc-accent);opacity:1}
}`;var ROW=`@media${WIDE} and (hover:hover){
${FOOT}{position:relative;flex-direction:row;justify-content:space-between;gap:2px;padding-block:5px}
${FOOT} .sidebar-link{position:static;flex:0 1 40px;width:auto;min-width:0;min-height:34px;padding:0;justify-content:center;overflow:visible;transform:none}
${FOOT} .logout-btn{margin-left:8px}
${FOOT} .sidebar-link-label{position:absolute;left:50%;bottom:calc(100% + 5px);padding:5px 12px;transform:translateX(-50%);background:var(--nlc-panel);border:1px solid var(--nlc-edge);border-radius:6p\
x;color:var(--nlc-ink);opacity:0;pointer-events:none}
${FOOT} .sidebar-link:is(:hover,:focus-visible):not([aria-expanded=true]) .sidebar-link-label{opacity:1}
}`;var GROUPS_CSS=`${GROUPS}
${ROW}`;var STYLE2="nlc-groups-style";var LAST2="menu";var HEADING="aside.sidebar .sidebar-nav .sidebar-section>.sidebar-section-label";var Groups=class{win;doc;saved;settings;moved;on=false;wide;watch;nav=null;last;constructor(win2,saved2,settings,moved){
this.win=win2;this.doc=win2.document;this.saved=saved2;this.settings=settings;this.moved=moved;this.last=saved2.read(LAST2);this.wide=win2.matchMedia(WIDE);this.watch=new win2.MutationObserver(seen=>{
if(seen.some(r=>r.type==="characterData")||this.wide.matches&&this.doc.querySelector(`${HEADING}:not([aria-expanded])`))this.check()})}apply(wanted4){const general=this.settings.isModuleOn("general");
if(this.settings.known&&!general&&this.last!==false)this.keep(false);const on=wanted4&&(this.settings.known||this.last!==false);if(on!==this.on){this.on=on;if(on){addStyle(this.doc,STYLE2,GROUPS_CSS);
this.doc.addEventListener("click",this.onClick);this.doc.addEventListener("keydown",this.onKey);this.wide.addEventListener("change",this.again);this.watch.observe(this.doc.body,{childList:true,subtree:true})}else{
this.doc.getElementById(STYLE2)?.remove();this.doc.removeEventListener("click",this.onClick);this.doc.removeEventListener("keydown",this.onKey);this.wide.removeEventListener("change",this.again);this.
watch.disconnect();this.nav=null}}this.again()}stop(){this.apply(false)}heading(link2){return link2.closest(".sidebar-section[data-nlc-shut]")?.querySelector(":scope>.sidebar-section-label")??null}check(){
const works=this.on&&this.wide.matches;const shut=works?this.shut():[];const nav=this.on?this.doc.querySelector("aside.sidebar .sidebar-nav"):null;if(nav&&nav!==this.nav)this.watch.observe(nav,{characterData:true,
subtree:true});this.nav=nav;for(const head of this.doc.querySelectorAll(HEADING)){const group=head.parentElement;const name=nameOf(group);if(!works||!name){this.plain(group,head);continue}const closed=shut.
includes(name);set(head,"role","button");set(head,"tabindex","0");set(head,"aria-expanded",String(!closed));set(group,"data-nlc-shut",closed?"":null);for(const a of group.querySelectorAll(":scope>.sid\
ebar-link"))set(a,"inert",closed?"":null);this.count(group,head,closed)}}again=()=>{this.check();this.moved()};plain(group,head){if(!head.hasAttribute("aria-expanded"))return;for(const a of["role","ta\
bindex","aria-expanded"])head.removeAttribute(a);group.removeAttribute("data-nlc-shut");for(const a of group.querySelectorAll(":scope>.sidebar-link"))a.removeAttribute("inert");this.count(group,head,false)}count(group,head,closed){
const theirs=closed?[...group.querySelectorAll(".sidebar-link .sidebar-badge:not(.nlc-b)")].filter(b=>this.win.getComputedStyle(b).display!=="none"):[];const n=theirs.reduce((all,b)=>all+(parseInt(b.textContent??
"",10)||0),0);let sum2=head.querySelector(":scope>.nlc-sum");if(!n){sum2?.remove();return}if(!sum2){sum2=el(this.doc,"span");head.append(sum2)}const look=`${theirs[0].className} nlc-sum`;if(sum2.className!==
look)sum2.className=look;const text=`${n}${theirs.some(b=>b.textContent?.includes("+"))?"+":""}`;if(sum2.textContent!==text)sum2.textContent=text}shut(){const{last}=this;const was=Array.isArray(last)?
last.filter(x=>typeof x==="string"):[];if(!this.settings.known)return was;const shut=this.settings.left("menu").shut??[];if(last===false||shut.length!==was.length||shut.some(x=>!was.includes(x)))this.
keep(shut);return shut}keep(last){this.last=last;this.saved.write(LAST2,last)}onClick=e=>{const head=this.headOf(e);if(head)this.flip(head)};onKey=e=>{if(e.key!=="Enter"&&e.key!==" ")return;const head=this.
headOf(e);if(!head||e.target!==head)return;e.preventDefault();if(!e.repeat)this.flip(head)};headOf(e){return e.target instanceof this.doc.defaultView.Element?e.target.closest(HEADING):null}flip(head){
const name=nameOf(head.parentElement);if(!name||!this.wide.matches)return;const close=!this.shut().includes(name);const next=was=>[...was.filter(x=>x!==name),...close?[name]:[]];this.keep(next(this.shut()));
this.settings.leave("menu",was=>{const shut=next(was.shut??[]);return{shut:shut.length?shut:void 0}});this.again()}};var nameOf=group=>group.querySelector(':scope>a[data-hint^="nav:"]')?.dataset.hint.
slice(4)??null;function set(e,name,value){if(e.getAttribute(name)===value)return;if(value===null)e.removeAttribute(name);else e.setAttribute(name,value)}var FREE=new Set(["patrol","leadership_move"]);var OUT=new Set(["outbound","returning","in_combat","raiding","mining","exploring","surveying","stationed","collecting","inside_wormhole"]);var takesSlot=m=>!m.
route&&!FREE.has(m.type)&&OUT.has(m.status);var STRAIGHT_BACK=new Set(["ally_help","deliver","investigate","market_pickup","rogue_base_attack"]);var STAYS=new Set(["surveying","collecting"]);function freeAt(m){
if(m.status==="returning")return m.returnsAt;if(m.arrivesAt===void 0)return void 0;if(m.status==="outbound"&&m.type==="relocate_outpost")return m.arrivesAt;if(m.leftAt===void 0)return void 0;const flight=m.
arrivesAt-m.leftAt;if(m.status==="outbound")return STRAIGHT_BACK.has(m.type)?m.arrivesAt+flight:void 0;return STAYS.has(m.status)&&m.homeAt!==void 0?m.homeAt+flight:void 0}var holding=(s,now2)=>s.missions.
filter(m=>takesSlot(m)&&!((freeAt(m)??Infinity)<=now2));var usedSlots=(s,now2)=>holding(s,now2).length;function nextSlotAt(s,now2){const out2=holding(s,now2);const over=out2.length-s.maxSlots;if(over<
0)return null;if(out2.some(m=>freeAt(m)===void 0&&(m.status==="returning"||m.status==="outbound"&&STRAIGHT_BACK.has(m.type))))return null;const times2=out2.flatMap(m=>freeAt(m)??[]).sort((a,b)=>a-b);return times2[over]??
null}function slotsNow(known2,game,now2){const s=known2??(game&&{maxSlots:game.max,missions:game.list.map(m=>({id:Number(m.id),type:String(m.missionType),status:String(m.status),route:!!m.logisticsRouteId,
ships:[]}))});return s&&s.maxSlots>0?{used:usedSlots(s,now2),total:s.maxSlots}:null}var RES_NAMES=said({ore:word("Ore"),silicates:word("Silicates"),hydrogen:word("Hydrogen"),alloys:word("Alloys"),cryoIce:word("Cryo-Ice"),quantumDust:word("Quantum Dust"),plasmaCore:word("Plasma Core"),
bioExtract:word("Bio-Extract"),darkMatter:word("Dark Matter"),antimatter:word("Antimatter")});var inText=r=>["ore","silicates","hydrogen","alloys"].includes(r)?RES_NAMES[r].toLowerCase():RES_NAMES[r];
var full=n=>Math.round(n).toLocaleString("en-US").replace("-","−");var few=n=>n<9.95?String(+n.toFixed(1)):full(n);function short(n){if(n>=999500)return`${(n/1e6).toFixed(n>=9995e4?0:n>=9995e3?1:2)}\
M`;if(n>=9999.5)return`${+(n/1e3).toFixed(n>=99950?0:1)}K`;return full(n)}var tiny=n=>n>=1e3?`${+(n/1e3).toFixed(n>=9950?0:1)}K`:full(n);var UNITS=[[86400,word("d")],[3600,word("h")],[60,word("m")],[1,
word("s")]];function span(seconds){const s=Math.max(0,Math.round(seconds));const i=UNITS.findIndex(([n2])=>s>=n2);if(i<0)return"0s";const[n,u]=UNITS[i];const next=UNITS[i+1];const rest=next?Math.floor(
s%n/next[0]):0;return`${Math.floor(s/n)}${tr(u)}${rest?` ${rest}${tr(next[1])}`:""}`}var DAYS=[word("Sun"),word("Mon"),word("Tue"),word("Wed"),word("Thu"),word("Fri"),word("Sat")];var MONTHS=[word("Ja\
n"),word("Feb"),word("Mar"),word("Apr"),word("May"),word("Jun"),word("Jul"),word("Aug"),word("Sep"),word("Oct"),word("Nov"),word("Dec")];function when(t,now2){const d=new Date(t);const two=n=>String(n).
padStart(2,"0");const clock=`${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`;return t-now2<6*864e5?`${tr(DAYS[d.getUTCDay()])} ${clock}`:`${d.getUTCDate()} ${tr(MONTHS[d.getUTCMonth()])} ${clock}`}
var until=(t,now2)=>Math.floor(t/864e5)===Math.floor(now2/864e5)?when(t,now2).slice(-5):when(t,now2);var SPELLED={"œ":"oe","æ":"ae","ø":"o","ß":"ss"};var plain=s=>s.toLowerCase().normalize("NFD").
replace(/\p{Mn}|[œæøß]|[_-]+/gu,c=>SPELLED[c]??(/^[_-]/.test(c)?" ":""));var words=key2=>key2.replace(/_/g," ").trim().replace(/\b\w/g,c=>c.toUpperCase());var and=l=>l.length<2?l.join(""):tr`${l.slice(
0,-1).join(", ")} and ${l[l.length-1]}`;var STILL_MS=400;function h(doc2,tag,cls,a,...kids){const e=doc2.createElement(tag);if(cls)e.className=cls;if(tag==="button")e.setAttribute("type","button");for(const[k2,v]of Object.entries(a)){if(typeof v===
"function")e.addEventListener(k2,v);else if(v===true)e.setAttribute(k2,"");else if(v!==false&&v!==void 0)e.setAttribute(k2,String(v))}for(const k2 of kids)if(k2||k2==="")e.append(k2);return e}var Sheet=class{root;doc;now;parts=new Map;tip;told=null;away=null;say;sayTimer=null;layout="";moved=0;pressed="";working=false;constructor(doc2,now2,parts){
this.doc=doc2;this.now=now2;this.root=h(doc2,"div","nlc-t",{});for(const[name,tag,cls]of parts){const at3=h(doc2,tag,cls,{});this.parts.set(name,{at:at3,was:""});this.root.append(at3)}this.say=h(doc2,
"div","t-say",{role:"status",hidden:true});this.root.append(this.say);this.tip=h(doc2,"div","nlc-t-tip",{hidden:true,role:"tooltip"});this.root.addEventListener("pointerover",this.over);this.root.addEventListener(
"focusin",this.focused);this.root.addEventListener("focusout",e=>{if(e.target===this.told&&!this.told.matches(":hover"))this.hideSoon()});this.root.addEventListener("pointerleave",()=>this.hideSoon());
this.tip.addEventListener("pointerenter",()=>this.stay());this.tip.addEventListener("pointerleave",()=>this.hideSoon());this.root.addEventListener("keydown",e=>{if(e.target instanceof HTMLInputElement)
e.stopPropagation()});this.root.addEventListener("keydown",e=>{if(e.repeat&&(e.key==="Enter"||e.key===" ")){e.preventDefault();e.stopPropagation()}},true);doc2.addEventListener("scroll",this.hideTip,true)}remove(){
this.doc.removeEventListener("scroll",this.hideTip,true);const win2=this.doc.defaultView;if(this.away!==null)win2?.clearTimeout(this.away);if(this.sayTimer!==null)win2?.clearTimeout(this.sayTimer);this.
tip.remove();this.root.remove()}tell(text,bad=false){const win2=this.doc.defaultView;if(this.sayTimer!==null)win2.clearTimeout(this.sayTimer);this.say.textContent=text;this.say.classList.toggle("bad",
bad);this.say.hidden=false;this.sayTimer=win2.setTimeout(()=>{this.say.hidden=true},bad?9e3:4e3)}get inUse(){return this.doc.activeElement instanceof HTMLSelectElement&&this.root.contains(this.doc.activeElement)}at(name){
return this.parts.get(name).at}placed(layout){if(layout!==this.layout){this.layout=layout;this.moved=Date.now()}}get inHand(){const table=this.at("table");return table.matches(":hover")||!!table.querySelector(
":focus-visible")}part(name,from,build){const p=this.parts.get(name);const now2=spoken()+JSON.stringify(from);if(now2===p.was)return;p.was=now2;const old=p.at.contains(this.doc.activeElement)?this.doc.
activeElement:null;const key2=old?.dataset.k;const caret=old instanceof HTMLInputElement&&old.selectionStart!==null?[old.selectionStart,old.selectionEnd]:null;const kids=build().filter(k2=>!!k2);p.at.
replaceChildren(...kids,...p.at.querySelectorAll(":scope>[data-nlc-keep]"));if(!this.tip.hidden)this.hideTip();if(!key2)return;const again=p.at.querySelector(`[data-k="${CSS.escape(key2)}"]`);again?.focus(
{preventScroll:true});if(caret&&again instanceof HTMLInputElement)again.setSelectionRange(caret[0],caret[1])}tick(){const now2=this.now();for(const e of this.root.querySelectorAll("[data-ends]")){const left=Math.
round((Number(e.dataset.ends)-now2)/1e3);const text=left>0?span(left):e.dataset.done??tr("Finishing");if(e.textContent!==text)e.textContent=text}for(const e of this.root.querySelectorAll("[data-from]")){
const from=Number(e.dataset.from);e.style.width=`${Math.min(100,Math.max(0,(now2-from)/(Number(e.dataset.to)-from)*100)).toFixed(1)}%`}}img(src,alt){const i=h(this.doc,"img","",{src,alt,loading:"lazy",
decoding:"async"});i.addEventListener("error",()=>{i.style.visibility="hidden"},{once:true});return i}button(cls,k2,text,click,off2=false){const start=k2.startsWith("go:")&&!cls;return h(this.doc,"but\
ton",`go${cls?` ${cls}`:""}`,{"data-k":k2,"aria-disabled":off2?"true":void 0,"data-tip":typeof off2==="string"&&off2?off2:void 0,click:e=>{const{detail}=e;if(off2||detail>1||detail===1&&Date.now()<this.
moved+STILL_MS)return;this.pressed=start?k2:"";click()}},start&&off2&&this.working&&k2===this.pressed?tr("Starting…"):text)}search(holds,label2,text,change){const box=h(this.doc,"input","",{type:"se\
arch",placeholder:holds,"aria-label":label2,"data-k":"find",input:()=>change(box.value)});box.value=text;return h(this.doc,"span","find",{},box,h(this.doc,"button","go q2",{"data-k":"clear","aria-labe\
l":tr("Clear search"),click:()=>{box.value="";change("");this.root.querySelector('[data-k="find"]')?.focus({preventScroll:true})}},"×"))}planet(k2,name,open2){return h(this.doc,"a","to pl",{role:"lin\
k",tabindex:0,"data-k":k2,"data-tip":name.length>12?name:void 0,click:e=>{const{detail}=e;if(detail>1||detail===1&&Date.now()<this.moved+STILL_MS)return;open2()},keydown:e=>{if(e.key==="Enter")open2()}},
name)}over=e=>{const t=e.target.closest?.("[data-tip]");if(t)this.show(t);else this.hideSoon()};uncover(t){const cell=t.closest(".held :is(thead th, .row > td)");const last=cell?.parentElement.lastElementChild;
if(!cell||!last||cell===last||this.doc.defaultView.getComputedStyle(last).position!=="sticky")return;const under=t.getBoundingClientRect().right-last.getBoundingClientRect().left;if(under>0)cell.closest(
".t-scroll").scrollLeft+=Math.ceil(under)+6}focused=e=>{const t=e.target;if(t.matches(":focus-visible"))this.uncover(t);if(t.matches("[data-tip]:focus-visible"))this.show(t)};stay(){if(this.away!==null)
this.doc.defaultView.clearTimeout(this.away);this.away=null}hideSoon(){if(this.tip.hidden||this.away!==null)return;this.away=this.doc.defaultView.setTimeout(this.hideTip,this.tip.classList.contains("l\
ink")?300:0)}hideTip=()=>{this.stay();this.tip.hidden=true};tipMore(_t){return[]}show(t){this.stay();this.told=t;const{tip,doc:doc2}=this;tip.classList.toggle("link",!!t.dataset.link);tip.textContent=
t.dataset.tip;for(const k2 of this.tipMore(t))if(k2)tip.append(k2);if(!tip.isConnected)doc2.body.append(tip);tip.hidden=false;const r=t.getBoundingClientRect();const wide=doc2.defaultView.innerWidth;tip.
style.left=`${Math.max(8,Math.min(wide-tip.offsetWidth-8,r.right-tip.offsetWidth))}px`;tip.style.top=`${r.top-tip.offsetHeight-6<4?r.bottom+6:r.top-tip.offsetHeight-6}px`}};var TABLE_CSS=`
@keyframes nlc-late{from{visibility:hidden}to{visibility:visible}}
[data-nlc-t=table]>:not(.nlc-t,.ark-panel,.eternal-rules-panel){display:none!important}
.nlc-t,.nlc-t-tip,.nlc-ask{--f:'Exo 2',sans-serif;--panel:var(--nlc-panel);--raised:var(--nlc-raised);--edge:var(--nlc-edge);--soft:var(--nlc-soft);--accent:var(--nlc-accent);--ink:var(--nlc-ink);--in\
k2:var(--nlc-ink2);--dim:var(--nlc-dim);--low:#93a4bd;--warn:var(--nlc-warn);--short:#ff7373;--good:#4ade80;--hover:rgba(60,110,170,.2)}
.nlc-t{display:grid;gap:12px;margin-bottom:16px;color:var(--ink2);font:15px/1.45 var(--f);text-align:left}
.nlc-t *,.nlc-t-tip,.nlc-ask *{box-sizing:border-box}.nlc-t>*,.nlc-t div,.nlc-t section{min-width:0}
.nlc-t [hidden]{display:none!important}
.nlc-t button,.nlc-ask button{margin:0;font:600 15px var(--f);letter-spacing:normal;text-transform:none;color:var(--ink2);cursor:pointer}
.nlc-t :focus-visible,.nlc-ask :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.nlc-t .t-seg button{min-height:30px;padding:0 11px;border:1px solid transparent;border-radius:6px;background:none;font-size:15px;font-weight:500;color:var(--ink2)}
.nlc-t .t-seg button:hover{background:var(--hover);color:var(--ink)}
.nlc-t .t-seg,.nlc-t .ticks{display:inline-flex;flex-wrap:wrap;gap:2px;align-items:center;padding:3px;border:1px solid rgba(120,200,255,.14);border-radius:9px;background:rgba(8,16,32,.7)}
.nlc-t .t-seg button[aria-pressed=true]{border-color:rgba(126,212,255,.55);background:rgba(56,189,248,.18);color:#a9e1ff}
.nlc-t .ticks{gap:0}.nlc-t .tick{display:inline-flex;align-items:center;gap:8px;min-height:30px;margin:0;padding:0 9px;font:500 15px var(--f);color:var(--ink2);cursor:pointer}.nlc-t .tick+.tick{border\
-left:1px solid rgba(120,200,255,.14)}
.nlc-t .tick:hover{color:var(--ink)}.nlc-t .tick input{color-scheme:dark;width:18px;height:18px;margin:0;accent-color:#38bdf8}
.nlc-t .t-more{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;width:100%}
.nlc-t .t-panel{background:var(--panel);border:1px solid rgba(120,200,255,.1);border-radius:10px}
.nlc-t .t-head{position:relative;overflow:hidden;display:flex;flex-wrap:wrap;gap:4px 28px;align-items:center;min-height:68px;padding:12px 20px}
.nlc-t .t-art{position:absolute;inset:0;background:center 46%/cover;opacity:.55}
.nlc-t .t-head::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#081020 12%,rgba(8,16,32,.72) 60%,rgba(8,16,32,.25))}
.nlc-t .t-head h1,.nlc-t .t-facts{position:relative;z-index:1}
.nlc-t h1{margin:0;font:600 22px/1.2 Orbitron,sans-serif;color:var(--ink)}
.nlc-t .t-facts{display:flex;flex-wrap:wrap;gap:2px 20px;font:500 16px var(--f);color:var(--dim)}
.nlc-t .t-facts b{color:var(--ink);font-weight:600}.nlc-t .t-facts b.w,.nlc-t .t-facts .up{color:var(--warn)}.nlc-t .t-facts .up{font-weight:600}
.nlc-t .t-queue{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.nlc-t .q{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:4px 14px;align-items:center;padding:9px 12px;border-radius:10px;font-variant-numeric:tabular-nums;background:linear-gradie\
nt(rgba(56,189,248,.06) 0 0),var(--panel);border:1px solid rgba(120,200,255,.22)}
.nlc-t .q>img{width:40px;height:40px;border-radius:7px;object-fit:cover}
.nlc-t .q strong{font-size:16px;font-weight:600;color:var(--ink)}.nlc-t .q strong span{font-weight:500;color:var(--dim);margin-left:7px}
.nlc-t .q p{margin:0;font-size:13.5px;color:var(--dim)}.nlc-t .q .t{text-align:right;font-size:15px;color:var(--ink);font-weight:600}.nlc-t .q .t small{display:block;font-size:13px;font-weight:400;col\
or:var(--dim)}
.nlc-t .q.now{padding:10px 14px;background:linear-gradient(rgba(240,169,27,.07) 0 0),var(--panel);border-color:rgba(240,169,27,.5)}
.nlc-t .q.now.wide{grid-column:1/-1}.nlc-t .q.now>img{width:48px;height:48px;grid-row:1/3}
.nlc-t .q.now strong{font-size:17px}.nlc-t .q.now .t{font-size:17px;color:#ffd166}
.nlc-t .t-bar{grid-column:2/-1;height:4px;border-radius:2px;background:rgba(255,209,102,.18);overflow:hidden}.nlc-t .t-bar i{display:block;height:100%;background:#f0a91b}
.nlc-t .q.hurt{grid-column:1/-1;background:linear-gradient(rgba(248,90,90,.09) 0 0),var(--panel);border-color:rgba(248,90,90,.5)}.nlc-t .q.hurt .act{flex-wrap:wrap;justify-content:flex-end}
.nlc-t .q input,.nlc-ask .give input{width:76px;height:26px;margin:0;padding:0 8px;text-align:right;font:500 14px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radiu\
s:6px}.nlc-t .q.hurt strong span{color:var(--short)}.nlc-t .q .rare{display:inline-flex;align-items:center;gap:3px;margin-right:10px}.nlc-t .q .rare img{width:20px;height:20px}
.nlc-t .yard{display:flex;flex-direction:column;gap:8px}.nlc-t .yard h2{margin:0;font:700 15px var(--f);color:var(--accent)}
.nlc-t .t-queue>.rest{grid-column:1/-1;justify-self:center;width:auto;padding:0 14px}.nlc-t .q .act{display:flex;gap:8px;align-items:center}.nlc-t .q .act .go{width:auto;padding:0 12px}
.nlc-t .t-tools{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;padding:6px 8px}
.nlc-t .t-gap{flex:1}
.nlc-t .find{position:relative;display:block;width:230px;max-width:100%}
.nlc-t input[type=search]{box-sizing:border-box;height:36px;width:100%;margin:0;padding:0 38px 0 36px;font:500 16px var(--f);color:var(--ink);background:linear-gradient(rgba(56,189,248,.1) 0 0),#050a1\
4;border:1px solid rgba(92,196,245,.75);border-radius:8px;appearance:none}
.nlc-t input[type=search]::-webkit-search-cancel-button{display:none}.nlc-t input[type=search]::placeholder{color:#b9c9de}
.nlc-t .find::before{content:"";position:absolute;left:11px;top:10px;width:16px;height:16px;background:var(--accent);-webkit-mask:var(--glass) center/contain no-repeat;mask:var(--glass) center/contain\
 no-repeat;--glass:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round'%3E%3Ccircle cx='10' cy='10\
' r='7'/%3E%3Cpath d='m15.5 15.5 6 6'/%3E%3C/svg%3E");pointer-events:none}
.nlc-t .find .go{position:absolute;right:5px;top:5px;width:26px;height:26px;min-height:0;padding:0 0 2px;font-size:24px;line-height:1;color:var(--ink)}.nlc-t .find .go::after{content:"";position:absol\
ute;inset:-6px}.nlc-t .find input:placeholder-shown+.go{display:none}
.nlc-t input::placeholder{color:var(--low)}
.nlc-t .t-scroll{overflow-x:auto}
.nlc-t table{width:100%;min-width:1120px;border-collapse:collapse;border-spacing:0;table-layout:fixed;font-variant-numeric:tabular-nums}
.nlc-t th,.nlc-t td{padding:0 6px;border:0;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle;background:none;text-transform:none;letter-spacing:normal}
.nlc-t .tight :is(th,td){padding:0 5px}
.nlc-t td{font-size:14px;color:var(--ink2)}
.nlc-t th.l,.nlc-t td.l{text-align:left}.nlc-t th:first-child,.nlc-t td:first-child{padding-left:16px}.nlc-t th:last-child,.nlc-t td:last-child{padding-right:12px}
.nlc-t thead th{overflow:visible;height:36px;border-bottom:1px solid rgba(120,200,255,.16)}
.nlc-t thead tr th:first-child{border-top-left-radius:9px}.nlc-t thead tr th:last-child{border-top-right-radius:9px}
.nlc-t thead button{display:inline-flex;align-items:center;gap:5px;height:34px;padding:0;border:0;background:none;color:#a3b4cc;font-size:13.5px;font-weight:500}
.nlc-t thead button:hover,.nlc-t thead [aria-sort] button{color:var(--accent)}
.nlc-t thead img{width:24px;height:24px}
.nlc-t .group td{--band:30px;height:calc(var(--band) + 12px);padding:12px 12px 0 16px;text-align:left;background:linear-gradient(90deg,#5cc4f5 0 3px,rgba(56,189,248,.19) 3px,rgba(56,189,248,.07)) 0 10\
0%/100% var(--band) no-repeat}
.nlc-t tbody .group:first-child td{height:var(--band);padding-top:0}
.nlc-t .group button:not(.go),.nlc-t .group div{display:flex;align-items:center;gap:8px;width:100%;height:var(--band);padding:0;border:0;background:none;font:600 13px var(--f);letter-spacing:.07em;tex\
t-transform:uppercase;color:var(--accent)}
.nlc-t .group span{color:#a3b4cc;font-weight:500;letter-spacing:0}
.nlc-t .group .go.all{justify-content:center;width:auto;height:24px;min-height:0;padding:0 12px;letter-spacing:normal;text-transform:none;white-space:nowrap}
.nlc-t .group button:not(.go):hover{color:#b8e6ff}.nlc-t .row{cursor:pointer}
.nlc-t .row td{height:37px;border-top:1px solid rgba(120,200,255,.08)}.nlc-t .group+.row td{border-top:0}
.nlc-t .row:hover td{background:var(--hover)}
.nlc-t .row.open td{background:rgba(60,110,170,.14)}
.nlc-t .name button{display:block;width:100%;height:35px;padding:0;border:0;background:none;font:600 15px var(--f);color:var(--ink);text-align:left;overflow:hidden;text-overflow:ellipsis}
.nlc-t .dim{color:var(--low)}.nlc-t .short{color:var(--short)}.nlc-t .good{color:var(--good)}
.nlc-t .lv{color:var(--dim)}.nlc-t .lv b{color:#5cc4f5;font-weight:500}
.nlc-t td .rare{display:inline-flex;vertical-align:middle;align-items:center;gap:3px;margin-left:7px}.nlc-t td .rare:first-child{margin-left:0}.nlc-t td .rare img{width:22px;height:22px}
.nlc-t .go,.nlc-ask .go{--c:56,189,248;--t:#b8e6ff;--a:.3;--h:.42;width:100%;height:26px;min-height:0;padding:0 4px;border:1px solid rgba(var(--c),.55);border-radius:6px;background:rgba(var(--c),var(-\
-a));color:var(--t);font-weight:600;font-size:13.5px}
.nlc-t .row td>.go{display:block;width:auto;min-width:min(108px,100%);max-width:100%;margin-left:auto}
.nlc-t .go:hover,.nlc-ask .go:hover{background:rgba(var(--c),var(--h));color:#fff}
.nlc-t .t-head .go{background:linear-gradient(rgba(var(--c),var(--a)) 0 0),var(--panel)}.nlc-t .t-head .go:hover{background:linear-gradient(rgba(var(--c),var(--h)) 0 0),var(--panel)}
.nlc-t .go.q2,.nlc-ask .go.q2{--t:#7fd3ff;--a:0;--h:.14}
.nlc-t .go.bad,.nlc-ask .go.bad{--c:248,90,90;--t:#ff8585;--a:.17;--h:.28}
.nlc-t .go.need{--c:240,169,27;--t:#ffc84a;--a:.17;--h:.28}
:is(.nlc-t,.nlc-ask) .go[aria-disabled=true],:is(.nlc-t,.nlc-ask) .go[aria-disabled=true]:hover,.nlc-ask .go:disabled{border-color:rgba(148,163,184,.2);background:none;color:#8294ae;cursor:default}
.nlc-t .best{display:inline-block;padding:1px 7px;margin:0 -7px;border-radius:9px;background:rgba(74,222,128,.18);color:#6ff0a0}.nlc-t .fx .best{margin:0}
.nlc-t .frag{display:flex;align-items:center;gap:8px;margin:0;font:500 14px var(--f);color:#b9c6d8}.nlc-t .frag select{width:auto;height:26px;font:500 14px var(--f);color:inherit;background:#050812;bo\
rder:1px solid var(--soft);border-radius:6px;padding:0 6px}
.nlc-t .why{display:block;font:500 14px/17px var(--f);color:var(--low);white-space:normal;text-align:right}.nlc-t .why .to{white-space:normal;text-align:right;vertical-align:bottom}.nlc-t td.rares{pad\
ding-top:3px;padding-bottom:3px;white-space:normal}
.nlc-t .buy{display:grid;grid-template-columns:50px 42px minmax(0,1fr);gap:4px}.nlc-t .buy .go{padding:0 1px}
.nlc-t .buy input{width:100%;height:26px;margin:0;padding:0 6px;text-align:right;font:500 14px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}
.nlc-t .more td{padding:2px 16px 14px!important;text-align:left;white-space:normal;background:rgba(60,110,170,.14)}
.nlc-t .more div{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;justify-content:space-between}.nlc-t .more p{margin:0;max-width:92ch;font-size:14px;color:var(--dim)}
.nlc-t .more .facts{flex:1 1 560px;display:grid;gap:4px;justify-content:stretch}.nlc-t .more .facts b{color:var(--ink2);font-weight:600}.nlc-t .more .facts .hot{color:var(--warn)}
.nlc-t .to{padding:0;border:0;background:none;color:var(--accent);font:inherit;text-decoration:underline;text-underline-offset:3px}.nlc-t .to:hover{color:var(--ink)}.nlc-t .to.no{color:var(--short)}.n\
lc-t .why .to{color:inherit}
.nlc-t .pl{color:inherit;cursor:pointer;text-decoration-color:rgba(126,212,255,.45)}.nlc-t .pl:hover,.nlc-t .why .pl:hover{color:var(--accent);text-decoration-color:currentColor}
.nlc-t .more nav{display:flex;flex-wrap:wrap;gap:8px}.nlc-t .more nav button{width:auto;padding:0 12px}
.nlc-t .none{padding:12px 16px!important;text-align:left!important;color:var(--low);white-space:normal!important}
.nlc-t .t-say{position:fixed;left:50%;bottom:24px;z-index:var(--nlc-z);transform:translateX(-50%);max-width:min(560px,calc(100vw - 32px));padding:11px 16px;border:1px solid var(--edge);border-radius:8\
px;background:#0f2238;color:var(--ink);box-shadow:0 8px 24px rgba(5,6,11,.8)}
.nlc-t .t-say.bad{border-color:#c9505a;background:#3a1620}
.nlc-t-tip{position:fixed;z-index:calc(var(--nlc-z) + 1);max-width:300px;padding:7px 11px;border:1px solid var(--edge);border-radius:7px;background:#0f2238;color:var(--ink);font:400 14px/1.45 var(--f)\
;box-shadow:0 8px 24px rgba(5,6,11,.8);pointer-events:none}
.nlc-t-tip.link{pointer-events:auto}.nlc-t-tip b{display:block;color:var(--short)}
.nlc-t-tip button{padding:0;border:0;background:none;color:var(--accent);font:600 14px var(--f);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.nlc-set.nlc-small{width:min(460px,100%)}
.nlc-ask{font:400 15px/1.45 var(--f)}.nlc-ask p{margin:0 0 12px}.nlc-ask p:last-of-type{margin-bottom:0}.nlc-ask:has(.nlc-from) p{margin-bottom:12px}
.nlc-ask input{margin-left:6px}.nlc-ask .short{color:var(--short)}.nlc-ask .short:empty{display:none}.nlc-ask .gives{max-height:min(320px,45vh);margin:10px 0;overflow-y:auto}.nlc-ask .give{display:fle\
x;align-items:center;justify-content:space-between;gap:12px;min-height:38px;padding-right:4px}.nlc-ask .back{display:flex;flex-wrap:wrap;gap:6px 16px;margin:12px 0;color:var(--ink);font-weight:600}.nl\
c-ask .back span{display:inline-flex;align-items:center;gap:5px}.nlc-ask .back img{width:22px;height:22px}
.nlc-ask footer{display:flex;justify-content:flex-end;gap:10px;margin-top:16px}.nlc-ask footer .go{width:auto;height:32px;padding:0 16px}
.nlc-ask .from{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;min-height:40px;margin-top:8px;padding:6px 14px;border:1px solid rgba(56,189,248,.55);border-radius:7px\
;background:none;color:var(--ink);text-align:left}.nlc-ask .from:hover{background:rgba(56,189,248,.12)}.nlc-ask .from small{color:var(--dim);font-size:13.5px;font-weight:500}
.nlc-set .nlc-vals+.nlc-btn{margin-top:12px}.nlc-set .nlc-vals{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 32px}
.nlc-set .nlc-vals img{width:26px;height:26px;margin-right:8px;vertical-align:middle}
/* Resources on their way. Purple, so it can't be taken for a queue. */
.nlc-t .t-in{overflow-x:auto;border:1px solid #8b6fd6;border-radius:10px;background:linear-gradient(rgba(139,111,214,.09) 0 0),var(--panel)}.nlc-t .t-in table{min-width:0;table-layout:auto}
.nlc-t .t-in td{height:34px;padding:0 10px;border-top:1px solid rgba(139,111,214,.2);font-size:14.5px}.nlc-t .t-in tr:first-child td{border-top:0}
.nlc-t .t-in td:first-child{width:104px;padding-left:16px;font-weight:600;color:#cbb8ff}.nlc-t .t-in td:nth-child(2){width:210px}.nlc-t .t-in td:last-child{width:110px;padding-right:16px;color:var(--i\
nk)}
.nlc-t .t-in .r{display:inline-flex;vertical-align:middle;align-items:center;gap:5px}.nlc-t .t-in .r img{width:20px;height:20px}
.nlc-t .t-in .sum td{border-top-color:#8b6fd6;font-weight:600;color:var(--ink)}.nlc-t .t-in .over td{font-weight:600;color:var(--short)}
[data-nlc-covered]{display:none!important}
@media(min-width:761px){.nlc-t .held :is(.row>td,thead th):last-child{--cut:linear-gradient(transparent 0 0);--on:var(--cut);position:sticky;right:0;z-index:1;background:var(--cut),var(--on),var(--pan\
el)}.nlc-t .held .row:hover>td:last-child{--on:linear-gradient(var(--hover) 0 0)}.nlc-t .held .row.open>td:last-child{--on:linear-gradient(rgba(60,110,170,.14) 0 0)}
.nlc-t .t-scroll:has(>.held){container-type:inline-size}.nlc-t .held .group>td{overflow:visible}.nlc-t .held .group .go.all{position:sticky;right:12px}.nlc-t .held .more>td{overflow:visible}.nlc-t .he\
ld .more>td>div{position:sticky;left:16px;max-width:calc(100cqw - 32px)}}
@media(min-width:761px){@container(max-width:1141px){.nlc-t .held:not(.slim) .row>td:last-child{--cut:linear-gradient(90deg,rgba(120,200,255,.3) 0 1px,transparent 1px)}}@container(max-width:779px){.nl\
c-t .slim .row>td:last-child{--cut:linear-gradient(90deg,rgba(120,200,255,.3) 0 1px,transparent 1px)}}}
@media(max-width:1000px){.nlc-t .t-queue{grid-template-columns:minmax(0,1fr)}}
@media(max-width:760px){.nlc-t .q,.nlc-t .q.now{grid-template-columns:auto minmax(0,1fr) auto}.nlc-t .q .act{grid-column:1/-1}.nlc-t .t-bar{grid-column:1/-1}.nlc-t .q.now>img{grid-row:auto}.nlc-set .n\
lc-vals{grid-template-columns:minmax(0,1fr)}
.nlc-t .name,.nlc-t thead th:first-child{position:sticky;left:0;background:var(--panel)!important;z-index:1}.nlc-t .t-seg button,.nlc-t .tick{min-height:44px}.nlc-t .row .name button,.nlc-t .go{min-he\
ight:36px}.nlc-t .row td>.go{width:100%;min-width:0}.nlc-t .group td{--band:36px}.nlc-t .group .go.all{min-height:32px}.nlc-t :is(.buy,.q) input{height:36px}.nlc-t .row td{height:44px}.nlc-t .row.open\
 .name{background:linear-gradient(rgba(60,110,170,.14) 0 0),var(--panel)!important}}
`;var PAGES_CSS=`
.nlc-shade:has(.nlc-from){align-items:flex-start;padding-top:min(9vh,90px)}
.buildings-page:not([data-nlc-t])>*,.research-page:not([data-nlc-t])>*,.shipyard-page:not([data-nlc-t])>*{animation:nlc-late .45s step-end}
[data-nlc-t=cards]>:is(.bld-hero,.bld-queue-panel,.res-hero,.res-active-banner,.sy-hero,.shipyard-queue-section){display:none!important}
[data-nlc-t=table]:has(>:is(.ark-panel,.eternal-rules-panel)){display:flex;flex-direction:column}[data-nlc-t=table]>:is(.ark-panel,.eternal-rules-panel){order:-1;margin-bottom:12px}
[data-nlc-t=tab]>:is(.res-hero,.res-active-banner,.res-branch-tabs){display:none!important}
`;var ARTIFACTS_CSS=`
[data-nlc-art=table] .artifacts-page,[data-nlc-art=packs] .artifacts-page>:not(.resource-packs){display:none!important}
.nlc-t .t-seg button i{font-style:normal;font-size:13px;color:var(--low);margin-left:6px}
/* The filters go on in the panel with the tabs, over the room the game leaves between the parts of its page. */
.nlc-art{margin-top:calc(-1*var(--gap,0px))}[data-nlc-art=table]>.nlc-t:has(+.nlc-art){margin-bottom:0}[data-nlc-art=table]>.nlc-t:has(+.nlc-art:not(:has(>.t-note:not([hidden]))))>.t-tools{border-bott\
om:0;border-radius:10px 10px 0 0}
.nlc-art>.t-note:not([hidden]){margin-top:12px;padding:10px 16px;color:var(--dim)}.nlc-art>.t-note b{color:var(--warn)}
.nlc-art>.t-note[hidden]+.t-tools{border-top:0;border-radius:0 0 10px 10px}.nlc-art>.t-tools:empty{min-height:6px;padding:0}
.nlc-art .t-tools select{width:auto;max-width:190px;height:36px;margin:0;padding:0 8px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--soft);border-radius:8px}
.nlc-art .t-tools :not(.find)>.go{width:auto;height:32px;padding:0 14px}.nlc-art .count{color:var(--dim);font-variant-numeric:tabular-nums}
.nlc-art .marks{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;width:100%;padding:8px 6px 4px;border-top:1px solid var(--soft)}.nlc-art .marks b{color:var(--ink)}.nlc-art .marks p{flex-ba\
sis:100%;margin:0;font-size:14px}.nlc-art .hot{color:var(--warn)}
.nlc-art table{min-width:1142px}.nlc-art :is(th,td){padding:0 5px}
.nlc-art .pill{display:inline-block;min-width:78px;padding:0 7px;border:1px solid rgba(var(--p),.5);border-radius:99px;background:rgba(var(--p),.13);color:rgb(var(--q));font-size:13px;font-weight:600;\
line-height:20px;text-align:center}
.nlc-art .pC{--p:156,163,175;--q:200,207,219}.nlc-art .pR{--p:74,158,255;--q:130,188,255}.nlc-art .pE{--p:168,85,247;--q:205,160,255}.nlc-art .pL{--p:234,179,8;--q:250,208,80}.nlc-art .pT{--p:45,212,1\
91;--q:110,231,215}
.nlc-art .two{display:grid;grid-template-columns:1fr 1fr;gap:4px}.nlc-art .two .go{min-width:0;padding:0}.nlc-art .two>.go:only-child{grid-column:1/-1;justify-self:end;width:auto;min-width:calc(50% - \
2px);padding:0 8px}
.nlc-t .go.sell{--c:74,222,128;--t:#8ff5b5;--a:.16;--h:.28}
.nlc-art .rec{display:flex;gap:5px;align-items:center;justify-content:flex-end;color:var(--dim)}.nlc-art .rec input{width:48px;height:26px;margin:0;padding:0 6px;text-align:right;font:500 14px var(--f\
);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}.nlc-art .rec .go{width:auto;min-width:48px;padding:0 8px}.nlc-art .rec.on{color:var(--warn)}
.nlc-art .more .facts p{max-width:none}.nlc-art .more .facts{flex:1 1 300px}.nlc-art .parts{display:flex;flex-wrap:wrap;gap:2px 16px}.nlc-art .long{font-size:12.5px}.nlc-art small{font-size:13px;color\
:var(--low)}
.nlc-ask dl{display:grid;grid-template-columns:auto 1fr;gap:8px 18px;align-items:center;margin:0 0 12px}.nlc-ask dt{font-weight:400;color:var(--dim)}.nlc-ask dd{margin:0;text-align:right;color:var(--i\
nk);font-variant-numeric:tabular-nums}.nlc-ask dd small{color:var(--dim)}.nlc-ask dd.short{color:var(--short)}
.nlc-ask dd :is(select,input){width:auto;max-width:240px;height:32px;margin:0;padding:0 8px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}.n\
lc-ask dd input{width:70px;text-align:right}.nlc-ask ul{margin:0 0 12px;padding-left:20px}
@media(max-width:760px){.nlc-art .t-gap{display:none}.nlc-art .rec input{height:36px}}
`;var HELP_CSS=`
[data-nlc-help] .alliance-page:not([data-nlc-t])>*{animation:nlc-late .45s step-end}
.nlc-help table{min-width:780px}
.nlc-help th:nth-child(1){width:27%}.nlc-help th:nth-child(2){width:21%}.nlc-help th:nth-child(3),.nlc-help th:nth-child(4){width:11%}.nlc-help th:nth-child(5){width:16%}.nlc-help th:nth-child(6){widt\
h:10%}.nlc-help th:nth-child(7){width:14%}
.nlc-help .group div>button:first-child{width:auto}.nlc-help .row{cursor:default}
.nlc-help .job strong{font-size:15px;font-weight:600;color:var(--ink)}.nlc-help .job small{display:none}
.nlc-help .sub{margin-left:7px;color:var(--low)}.nlc-help .who{display:flex}.nlc-help .who>span{overflow:hidden;text-overflow:ellipsis}.nlc-help .who .sub{min-width:56px}
.nlc-help .link{height:auto;padding:0;border:0;background:none;color:var(--accent);font-size:16px;text-decoration:underline;text-underline-offset:3px}
.nlc-help .frag{font-size:15px;color:var(--dim)}.nlc-help .frag select{height:36px;font-size:15px;color:var(--ink)}
.nlc-offer{box-sizing:border-box;position:fixed;right:20px;bottom:20px;z-index:calc(var(--nlc-z) - 1);width:min(390px,calc(100vw - 40px));padding:16px 18px;background:var(--raised);border:1px solid va\
r(--accent);border-radius:10px;box-shadow:0 10px 34px rgba(5,6,11,.9);color:var(--dim)}
.nlc-offer h2{margin:0 0 4px;font:700 17px/1.3 var(--f);color:var(--ink)}.nlc-offer nav{display:flex;gap:10px}.nlc-offer nav .go{width:auto;height:30px;padding:0 16px}.nlc-offer p:last-of-type{margin-\
bottom:12px}
@media(max-width:760px){.nlc-help table{min-width:0}.nlc-help th:nth-child(1){width:40%}.nlc-help th:nth-child(5){width:25%}.nlc-help th:nth-child(7){width:35%}
.nlc-help :is(th,.row td):is(:nth-child(2),:nth-child(3),:nth-child(4),:nth-child(6)){display:none}
.nlc-help .row td{height:52px}.nlc-help .row td:nth-child(5){white-space:normal;line-height:1.25}.nlc-help td .sub{display:block;margin:0;font-size:12px}
.nlc-help .job small{display:block;overflow:hidden;text-overflow:ellipsis;color:var(--low);font-size:12.5px;line-height:1.2}.nlc-help .row .go{padding:0 4px;font-size:13px}.nlc-help th:first-child,.nl\
c-help td:first-child{padding-left:10px}
.nlc-help .find{flex:1 1 230px}.nlc-help .t-gap{display:none}}
`;var TEMPLATES_CSS=`
.nlc-unsaved-modal{position:fixed;left:0;bottom:0;width:1px;height:1px;pointer-events:none}
[data-nlc-tpl-tabs]~:not(.nlc-t){display:none!important}
[data-nlc-tpl-row=rest]>:not(:first-child),[data-nlc-tpl-row=all]{display:none!important}
.nlc-tab-icon{flex:none;width:16px;height:16px;background:currentColor;-webkit-mask:var(--nlc-saved) center/contain no-repeat;mask:var(--nlc-saved) center/contain no-repeat;--nlc-saved:url("data:image\
/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M6 3h12v18l-6-4.5L6 21z'/%3E%3C/svg%3E")}
.nlc-t .f{height:34px;width:100%;margin:0;padding:0 10px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}
.nlc-t .st{display:grid;grid-template-columns:30px minmax(0,1fr) 30px;border:1px solid var(--edge);border-radius:6px;overflow:hidden;background:#050a14}
.nlc-t .st button{height:30px;padding:0;border:0;background:none;color:#7fd3ff}.nlc-t .st button:hover{background:rgba(56,189,248,.12);color:var(--ink)}.nlc-t .st :focus-visible{outline-offset:-2px}
.nlc-t .st input{width:100%;height:30px;margin:0;padding:0 2px;border:0;background:none;color:var(--ink);text-align:center;font:600 15px var(--f)}
.nlc-tp{margin:0 0 14px}
.nlc-tp .tp{display:grid;gap:8px;padding:10px 12px;border:1px solid rgba(120,200,255,.3);border-radius:8px;background:linear-gradient(rgba(56,189,248,.07) 0 0),var(--panel)}
.nlc-tp .r{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.nlc-tp .r>span{margin-right:2px;font-weight:600;color:#cfeaff}.nlc-tp i{font-style:normal}
.nlc-tp .t-seg{max-width:100%}.nlc-tp .chip{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nlc-tp .go{width:auto;max-width:100%;padding:0 12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nlc-tp .f{width:200px;height:26px}.nlc-tp .amb{color:var(--warn);font-weight:600}
.nlc-t-tip{white-space:pre-line}
.nlc-tpl{margin-top:12px}.nlc-tpl .t-head nav{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:8px;margin-left:auto}.nlc-tpl .t-head .go{width:auto;height:30px;padding:0 14px}
.nlc-tpl table{min-width:760px}.nlc-tpl th:nth-child(1),.nlc-tpl th:nth-child(2){width:23%}.nlc-tpl th:nth-child(4){width:9%}
.nlc-tpl .fresh{padding:4px 16px 14px}
.nlc-tpl .ed,.nlc-tpl .more .ed{display:grid;grid-template-columns:minmax(240px,300px) minmax(0,1fr);gap:14px 32px;align-items:start;justify-content:stretch;padding-top:10px}
.nlc-tpl .ed>div{display:grid;gap:8px;justify-content:stretch;align-items:stretch}.nlc-tpl .ed label{display:grid;gap:3px;color:var(--dim);font-size:14px}.nlc-tpl .ed p{margin:0;font-size:14px;color:v\
ar(--dim)}.nlc-tpl .ed p.short{color:var(--short)}
.nlc-tpl .ed .sh{display:grid;grid-template-columns:minmax(0,1fr) 134px 34px;gap:8px;align-items:center;max-width:430px;color:var(--ink);font-size:15px}.nlc-tpl .ed .sh.per{grid-template-columns:minma\
x(0,1fr) 134px 150px 34px;max-width:560px}
.nlc-tpl .x{height:30px;padding:0;border:1px solid rgba(248,90,90,.55);border-radius:6px;background:rgba(248,90,90,.17);color:#ff8585}.nlc-tpl .x:hover{background:rgba(248,90,90,.28);color:#fff}
.nlc-tpl .ed footer{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}.nlc-tpl .ed footer .go{width:auto;padding:0 14px}
.nlc-tpl .ed .kind{justify-self:start}
.nlc-tpl .ed .car{display:block;max-width:560px;padding:8px 12px;border:1px solid var(--soft);border-radius:6px;background:var(--nlc-raised)}.nlc-tpl .car p{display:flex;justify-content:space-between;\
max-width:none!important}
.nlc-tpl .car .line{display:grid;grid-template-columns:minmax(0,1fr) 134px;gap:10px;align-items:center;padding:5px 0;font-weight:600}.nlc-tpl .car small{display:block;color:var(--low);font-weight:500}\

.nlc-bring h3{margin:14px 0 4px;font:700 15px var(--f);color:var(--accent)}.nlc-bring label{display:flex;align-items:center;gap:10px;min-height:40px;border-top:1px solid var(--soft);color:var(--ink);c\
ursor:pointer}
.nlc-bring label input{flex:none;width:18px;height:18px;margin:0}.nlc-bring label span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nlc-bring label small{margin-left:auto;col\
or:var(--low);font-size:14px;white-space:nowrap}.nlc-bring label :is(select,small){flex:none}
.nlc-bring label select{width:180px;height:30px;margin-left:auto;padding:0 6px;font:500 14px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}.nlc-bring p.ba\
d{margin:12px 0 0;color:var(--short)}
@media(max-width:760px){.nlc-tp .f{height:36px}.nlc-tpl .ed,.nlc-tpl .more .ed{grid-template-columns:minmax(0,1fr)}.nlc-tpl .t-head nav{margin-left:0}.nlc-tpl .ed .sh.per{grid-template-columns:minmax(\
0,1fr) 120px 34px}.nlc-tpl .sh.per select{grid-row:2;grid-column:1/3}.nlc-tpl table{min-width:640px}.nlc-tpl .more td{position:sticky;left:0}.nlc-tpl .ed{max-width:calc(100vw - 72px)}}
`;var PVE_CSS=`
.nlc-pv{display:flex;flex-wrap:wrap;gap:10px 28px;align-items:center;padding:12px 16px;border:1px solid rgba(120,200,255,.3);border-radius:10px;background:linear-gradient(rgba(56,189,248,.07) 0 0),var\
(--panel)}
.nlc-pv .sum{flex:1 1 220px}.nlc-pv h2{margin:0;font:600 20px/1.2 Orbitron,sans-serif;letter-spacing:normal;text-transform:none;color:var(--ink)}.nlc-pv .sum p{margin:3px 0 0;width:fit-content;color:v\
ar(--dim)}
.nlc-pv .av{display:flex;flex-wrap:wrap;gap:8px 24px}.nlc-pv .av>div{display:grid;gap:4px;font-size:14px;color:var(--dim)}.nlc-pv .av b{font-size:19px;color:var(--ink);font-variant-numeric:tabular-num\
s}.nlc-pv .av .full b{color:var(--warn)}.nlc-pv .av:empty{display:none}
.nlc-pv .pips{display:flex;gap:4px}.nlc-pv .pips i{width:22px;height:7px;border:1px solid #5f8fb8;border-radius:2px;background:#0b1a2b}.nlc-pv .pips .on{border-color:#7ed4ff;background:#7ed4ff}.nlc-pv\
 .pips .next{border-color:#7ed4ff;background:repeating-linear-gradient(45deg,#7ed4ff 0 3px,transparent 3px 6px)}
.nlc-pv .pick{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-left:auto}.nlc-pv label{display:grid;gap:3px;margin:0;font:500 13.5px var(--f);letter-spacing:normal;text-transform:none;\
color:var(--dim)}
:is(.nlc-pv,.nlc-pv-row) select{box-sizing:border-box;width:228px;height:34px;margin:0;padding:0 6px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radi\
us:6px;cursor:pointer}.nlc-pv select:disabled,.nlc-pv-row select:disabled{color:var(--low);cursor:default;opacity:1}
.nlc-pv .pick .go{width:auto;min-width:104px;height:34px;padding:0 20px;font-size:15px}
.nlc-pv .lead{display:grid;gap:3px;font:500 13.5px var(--f);color:var(--dim)}.nlc-pv .lead button{display:inline-flex;align-items:center;gap:8px;box-sizing:border-box;max-width:190px;height:34px;margi\
n:0;padding:0 11px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px;cursor:pointer}
.nlc-pv .lead button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nlc-pv .lead i{display:grid;place-items:center;flex:none;box-sizing:border-box;width:18px;height:18px;border:2px so\
lid #7f93af;border-radius:4px;font:700 13px/1 var(--f);color:#050a14}
.nlc-pv .lead [aria-checked=true]{border-color:#7ed4ff}.nlc-pv .lead [aria-checked=true] i{border-color:#7ed4ff;background:#7ed4ff}.nlc-pv .lead [aria-checked=true] i::before{content:"✓"}.nlc-pv .lead\
 [aria-disabled]{color:var(--low);border-color:var(--soft);cursor:default}.nlc-pv .lead [aria-disabled] i{opacity:.5}
.nlc-pv .note{flex-basis:100%;color:var(--warn);font-weight:500}
.nlc-pv .host{flex-basis:100%}.nlc-pv .nlc-tp{margin:0}.nlc-pv .nlc-tp .tp{padding:0;border:0;background:none}
.nlc-pv-row{margin:0}.nlc-pv-row .pick{display:flex;flex-wrap:wrap;gap:8px}.nlc-pv-row select{width:196px;height:32px;font-size:14px}
[data-nlc-pve] .pirate-camp-info>.nlc-pv-row{margin-left:auto}
.genesis-base-actions>.nlc-pv-row{flex:0 1 auto}
.wormhole-card[data-nlc-pve]{grid-template-columns:56px minmax(130px,1fr) 80px minmax(120px,.75fr) minmax(100px,.55fr) auto auto!important}
@media(max-width:1200px){.wormhole-card[data-nlc-pve]{grid-template-columns:56px minmax(0,1fr) minmax(125px,.6fr) auto!important}.wormhole-card>.nlc-pv-row{grid-column:2/-1}}
@media(max-width:760px){.nlc-pv{padding:10px 12px}.nlc-pv .pick{width:100%;margin:0}.nlc-pv label{flex:1 1 130px}.nlc-pv select{width:100%;height:44px}.nlc-pv .lead{flex:1 1 130px}.nlc-pv .lead button\
{width:100%;max-width:none;height:44px}.nlc-pv .pick .go{flex:1 1 100%;height:44px}
.wormhole-card[data-nlc-pve]{grid-template-columns:44px minmax(0,1fr) auto!important}
.nlc-pv-row,.pirate-camp-info>.nlc-pv-row,.genesis-base-actions>.nlc-pv-row{flex:1 1 100%;margin:0}.nlc-pv-row select{flex:1 1 150px;width:0;height:40px}}
/* The survey table. */
.nlc-sv{max-width:620px;gap:10px;margin:14px 0 0}.nlc-t.nlc-sv .tab-section-title{margin:0;padding:2px 10px;border-left-color:#7ed4ff;font-size:.95rem;line-height:1.5}
.nlc-sv .top{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;color:var(--dim)}.nlc-sv label{display:inline-flex;align-items:center;gap:10px;min-width:0}.nlc-sv .probes b{color:var(--ink);f\
ont-variant-numeric:tabular-nums}.nlc-sv .zero b{color:var(--short)}
.nlc-sv select{width:auto;max-width:220px;height:34px;margin:0;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px;padding:0 8px}
.nlc-sv table{min-width:0}.nlc-sv thead th{color:#a3b4cc;font:500 13.5px var(--f)}.nlc-sv th:nth-child(2){width:28%}.nlc-sv th:nth-child(3){width:140px}.nlc-sv .row{cursor:default}.nlc-sv .row td{heig\
ht:38px;font-size:14.5px}.nlc-sv .pl{font-weight:600;color:var(--accent);text-decoration:none}.nlc-sv .pl:hover{text-decoration:underline}.nlc-sv .none .go{width:auto;margin-left:10px;padding:0 12px}
@media(max-width:700px){.nlc-sv select{height:44px}.nlc-sv .row td{height:48px}.nlc-sv th:nth-child(3){width:124px}}
/* The Relocate window. */
.nlc-set:has(>.nlc-rl){width:min(860px,100%)}.nlc-rl{margin:8px 0 0}
.nlc-rl .top{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;justify-content:space-between;color:var(--dim)}.nlc-rl label{display:inline-flex;align-items:center;gap:10px}.nlc-rl .top b{col\
or:var(--ink);font-variant-numeric:tabular-nums}
.nlc-rl select{width:auto;height:34px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px;padding:0 8px}
.nlc-shade:has(.nlc-rl){align-items:flex-start;padding-top:min(9vh,90px)}
.nlc-rl table{min-width:0}.nlc-rl thead th{color:#a3b4cc;font:500 13.5px var(--f)}.nlc-rl td{font-size:14.5px}.nlc-rl .row{cursor:default}.nlc-rl td.name{font-weight:600;color:var(--ink)}.nlc-rl .name\
 small{display:none;color:var(--dim);font:500 12.5px/1.3 var(--f)}
.nlc-rl th:nth-child(1){width:24%}.nlc-rl th:nth-child(2),.nlc-rl th:nth-child(3){width:11%}.nlc-rl th:nth-child(4){width:14%}.nlc-rl th:nth-child(5){width:13%}.nlc-rl th:nth-child(6){width:11%}
/* Every row is as high as the next, whatever the game says in it, so nothing moves under a click. */
.nlc-rl .rich{--g:0%;display:inline-block;min-width:54px;padding:2px 6px;margin:0 -8px 0 0;border-radius:99px;background:color-mix(in srgb,#4ce666 var(--g),#7f9888);color:#06121f;font-size:13px;font-w\
eight:700;line-height:17px;text-align:center}.nlc-rl td:has(>.rich){overflow:visible}.nlc-rl small .rich{min-width:0;margin:0 3px;padding:0 4px;font-size:12px;line-height:15px}
.nlc-rl .row td{height:40px}.nlc-rl .says{white-space:normal}.nlc-rl .says span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;padding-left:14px;text-align:left;f\
ont-size:13px;line-height:1.25}
.nlc-rl .id td{height:46px;border-top-color:var(--edge)}.nlc-rl .id label{font-weight:600;color:var(--ink)}.nlc-rl .id input{width:104px;height:34px;margin:0;padding:0 8px;font:500 15px var(--f);color\
:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}.nlc-rl .sub{margin-left:12px;color:var(--dim)}
.nlc-rl .line{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;min-height:28px;color:var(--warn)}.nlc-rl .line .go{width:auto;padding:0 12px}
@media(max-width:700px){.nlc-rl table,.nlc-rl thead,.nlc-rl tbody{display:block}.nlc-rl tr{display:grid;grid-template-columns:minmax(0,1fr) 62px 56px 84px}.nlc-rl :is(th,td){display:block;padding:0 4p\
x!important}.nlc-rl :is(tr,.row) .w{display:none}.nlc-rl th:nth-child(n){width:auto}
.nlc-rl :is(.name,thead th:first-child){position:static}.nlc-rl thead th{height:28px;font-size:12.5px;line-height:28px}.nlc-rl .row td{display:flex;align-items:center;justify-content:flex-end;height:7\
4px;font-size:13.5px}.nlc-rl .row td.l{display:block;padding-top:7px!important}.nlc-rl .name>span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;white-space:norma\
l;line-height:1.2}.nlc-rl .name small{display:block;white-space:normal}
.nlc-rl .says{grid-column:span 2}.nlc-rl .row td>.go{font-size:13px;padding:0 2px}.nlc-rl .none{grid-column:1/-1}
.nlc-rl .id td.l,.nlc-rl .id td{height:98px}.nlc-rl .id label{display:grid;gap:2px}.nlc-rl .id input{width:104px;max-width:100%}.nlc-rl .sub{display:block;margin:3px 0 0;white-space:normal;font-size:1\
2.5px;line-height:1.2}}
/* The mining table and its window. */
.nlc-mn{max-width:1000px;margin:14px 0 20px}.nlc-t.nlc-mn .tab-section-title{margin:0;padding:2px 10px;border-left-color:#7ed4ff;font-size:.95rem;line-height:1.5}
.nlc-mn .bar{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}.nlc-mn label{display:inline-flex;align-items:center;gap:8px;margin:0;font:500 15px var(--f);letter-spacing:normal;text-transfo\
rm:none;color:var(--dim)}
.nlc-mn select,.nlc-mn input,.nlc-mw input{box-sizing:border-box;width:auto;max-width:220px;height:34px;margin:0;padding:0 8px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px sol\
id var(--edge);border-radius:6px}.nlc-mn input{width:60px;text-align:right}
.nlc-mn .kinds,.nlc-mn .g{display:flex;flex-wrap:wrap;gap:8px}.nlc-mn .ships{display:flex;flex-wrap:wrap;gap:10px 26px}.nlc-mn .ships p{margin:0 0 4px;font-size:13.5px;color:var(--dim)}
.nlc-mn .kind{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 12px 0 8px;border:1px solid rgba(56,189,248,.4);border-radius:6px;background:#0a1322}.nlc-mn .kind img{width:22px;hei\
ght:22px}
.nlc-mn .tile{display:flex;align-items:center;gap:9px;min-width:150px;padding:5px 12px 5px 5px;border:1px solid transparent;border-radius:6px;background:var(--panel);text-align:left;font:500 13.5px/1.\
3 var(--f);color:var(--dim)}.nlc-mn .tile img{width:40px;height:40px;border-radius:4px;object-fit:cover}.nlc-mn button.tile{border-color:rgba(56,189,248,.4)}
.nlc-mn .tile b{display:block;font-size:16px;line-height:1.25;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}.nlc-mn .tile.zero b{color:var(--short)}
.nlc-mn :is(.kind,button.tile):hover{background:var(--hover)}.nlc-mn :is(.kind,button.tile)[aria-pressed=true]{border-color:#7ed4ff;background:#14324c;color:#fff}
.nlc-mn :is(.kind,button.tile)[aria-disabled]{border-color:rgba(148,163,184,.25);background:none;cursor:default}.nlc-mn .kind[aria-disabled],.nlc-mn .tile.gray,.nlc-mn .tile.gray b{color:#8294ae}.nlc-\
mn .kind[aria-disabled] img,.nlc-mn .tile.gray img{filter:grayscale(1);opacity:.45}
.nlc-mn table{min-width:0}.nlc-mn thead th{color:#a3b4cc;font:500 13.5px var(--f)}.nlc-mn .row{cursor:default}.nlc-mn .row td{height:38px;font-size:14.5px}.nlc-mn .pl{font-weight:600;color:var(--accen\
t);text-decoration:none}.nlc-mn .pl:hover{text-decoration:underline}.nlc-mn .none{text-align:left}.nlc-mn .none .go{width:auto;margin-left:10px;padding:0 12px}
/* The names of the mining ships take turns up there. The room is for the longest, so nothing moves. */
.nlc-mn th.zone{width:112px}.nlc-mn th.far{width:74px}.nlc-mn th.ri{width:76px}.nlc-mn th.left{width:124px}.nlc-mn th.n{width:calc(var(--wide)*.95 + 14px)}.nlc-mn th.eff{width:140px}.nlc-mn th.esc{wid\
th:66px}.nlc-mn th.do{width:118px}
.nlc-mn .left small{display:inline-block;width:42px;font-size:13px;color:var(--dim)}.nlc-mn td.few,.nlc-mw .few{color:var(--warn)}.nlc-mn td.ri{overflow:visible}
:is(.nlc-mn,.nlc-mw) .rich{--g:0%;display:inline-block;min-width:54px;padding:2px 6px;border-radius:99px;background:color-mix(in srgb,#4ce666 var(--g),#7f9888);color:#06121f;font-size:13px;font-weight\
:700;line-height:17px;text-align:center}
@media(max-width:1240px){.nlc-mn :is(.zone,.esc){display:none}}
@media(max-width:700px){.nlc-mn table{min-width:340px}.nlc-mn select{max-width:100%;min-width:0}.nlc-mn select,.nlc-mn .bar input{height:44px}.nlc-mn .tile{min-width:0;flex:1 1 140px}.nlc-mn :is(.ri,.\
eff){display:none}.nlc-mn .row td{height:48px}.nlc-mn :is(th,td){padding:0 4px}.nlc-mn :is(th,td):first-child{padding-left:10px}.nlc-mn :is(th,td):last-child{padding-right:6px}.nlc-mn td.belt{white-sp\
ace:normal;line-height:1.2}.nlc-mn th.far{width:52px}.nlc-mn th.left{width:60px}.nlc-mn .left small{display:block;width:auto}.nlc-mn th.n{width:66px;white-space:normal;line-height:1.2}.nlc-mn th.do{wi\
dth:74px}.nlc-mn .row td>.go{min-width:0;width:100%;height:34px}}
.nlc-set:has(>.nlc-mw){width:min(580px,100%)}.nlc-shade:has(.nlc-mw){align-items:flex-start;padding-top:min(9vh,90px)}.nlc-mw{gap:10px;margin:4px 0 0}
.nlc-mw .about{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;color:var(--dim)}.nlc-mw .about img{width:20px;height:20px;margin-right:5px;vertical-align:-4px}
.nlc-mw table{min-width:0}.nlc-mw td{height:46px;border-top:1px solid rgba(120,200,255,.1);font-size:14.5px}.nlc-mw td.l{font-weight:600;color:var(--ink);padding-left:0}.nlc-mw td img{width:36px;heigh\
t:36px;margin-right:10px;border-radius:4px;vertical-align:middle}.nlc-mw .here{width:110px;color:var(--dim)}.nlc-mw .num{width:104px;overflow:visible}.nlc-mw .num input{width:92px;text-align:right}.nl\
c-mw .mx{width:72px;padding-right:0}.nlc-mw .mx:empty{padding:0}
.nlc-mw .lead{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}.nlc-mw .lead button{display:inline-flex;align-items:center;gap:9px;min-height:32px;padding:0;border:0;background:none;font:50\
0 15px var(--f);color:var(--ink)}.nlc-mw .lead i{display:grid;place-items:center;box-sizing:border-box;width:18px;height:18px;border:2px solid #7ed4ff;border-radius:4px;font:700 13px/1 var(--f);color:\
#050a14}.nlc-mw .lead [aria-checked=true] i{background:#7ed4ff}.nlc-mw .lead [aria-checked=true] i::before{content:"✓"}.nlc-mw .lead [aria-disabled]{color:var(--low);cursor:default}.nlc-mw .lead [aria\
-disabled] i{border-color:#7f93af;opacity:.5}.nlc-mw .lead .no{color:var(--dim)}
.nlc-mw dl{display:grid;grid-template-columns:auto 1fr;gap:4px 18px;margin:0;padding-top:10px;border-top:1px solid rgba(120,200,255,.16)}.nlc-mw dt{color:var(--dim);font-weight:400}.nlc-mw dd{margin:0\
;text-align:right;color:var(--ink);font-variant-numeric:tabular-nums}.nlc-mw dd.few{color:var(--warn)}.nlc-mw dd.short{color:var(--short)}
.nlc-set .nlc-mw p{max-width:none;margin:0;padding:8px 12px;border:1px solid rgba(251,191,36,.4);border-radius:6px;background:#2a1f06;font-size:14.5px;color:#fcd34d}.nlc-mw .foot{display:flex;justify-\
content:flex-end}.nlc-mw .foot .go{width:auto;min-width:140px;height:36px;font-size:15px}
@media(max-width:700px){.nlc-mw .here{display:none}.nlc-mw td.l{white-space:normal;line-height:1.2}.nlc-mw .num{width:88px}.nlc-mw .num input{width:76px}.nlc-mw .mx{width:58px}.nlc-mw td img{width:28p\
x;height:28px;margin-right:6px}.nlc-mw .num input{height:40px}.nlc-mw .foot .go{width:100%;height:44px}}
`;var LOAD_CSS=`
.nlc-load{display:grid;gap:4px;margin:0 0 10px;padding:9px 12px;border:1px solid var(--nlc-edge);border-left:3px solid var(--nlc-warn);border-radius:7px;background:var(--nlc-panel);color:var(--nlc-ink\
2);font:400 14px/1.45 'Exo 2',sans-serif;text-align:left}
.hub-pickup-modal .nlc-load{margin:10px 16px}.nlc-load b{color:var(--nlc-warn);font-weight:700}.nlc-load div{display:flex;flex-wrap:wrap;gap:4px 14px;color:var(--nlc-ink);font-weight:600}
.nlc-load-all{--c:56,189,248;margin-left:auto;height:26px;padding:0 12px;border:1px solid rgba(var(--c),.55);border-radius:6px;background:none;color:#7fd3ff;font:600 13.5px 'Exo 2',sans-serif;letter-s\
pacing:normal;text-transform:none;white-space:nowrap;cursor:pointer}
.nlc-load-all:hover{background:rgba(var(--c),.14);color:#fff}.nlc-load-all[aria-disabled=true],.nlc-load-all[aria-disabled=true]:hover{border-color:rgba(148,163,184,.2);background:none;color:#8294ae;c\
ursor:default}@media(max-width:760px){.nlc-load-all{height:36px}}
.nlc-load div span{display:inline-flex;align-items:center;gap:5px}.nlc-load img{width:20px;height:20px}
`;var TODO_CSS=`
.nlc-todo{position:fixed;top:50%;right:0;z-index:890;width:min(320px,calc(100vw - 48px));transform:translate(100%,-50%);transition:transform .2s ease;pointer-events:none}
.nlc-todo.open{transform:translate(0,-50%)}.nlc-todo>*{pointer-events:auto}.nlc-todo [hidden]{display:none!important}
.nlc-todo .nlc-todo-tab{position:absolute;right:100%;top:50%;transform:translateY(-50%);width:32px;padding:14px 0;border:1px solid var(--accent);border-right:0;border-radius:8px 0 0 8px;background:var\
(--panel);color:var(--accent);font:700 13px/1 var(--nlc-label);letter-spacing:.08em}
.nlc-todo .nlc-todo-tab:hover{background:var(--raised)}
.nlc-todo-tab span{display:block;margin:auto;writing-mode:vertical-rl;transform:rotate(180deg)}
.nlc-todo-pane{display:flex;flex-direction:column;min-height:130px;max-height:min(70vh,calc(100vh - 2*var(--top,0px) - 16px));visibility:hidden;transition:visibility .2s;background:var(--panel);border\
:1px solid var(--edge);border-right:0;border-radius:10px 0 0 10px;box-shadow:-10px 8px 30px rgba(5,6,11,.7)}
.nlc-todo.open .nlc-todo-pane{visibility:visible;transition:none}
.nlc-todo header{flex:none;display:flex;justify-content:space-between;align-items:center;padding:4px 4px 0 14px;font:700 16px var(--nlc-label);letter-spacing:.08em;color:var(--accent)}
.nlc-todo header button{width:36px;height:36px;padding:0;border:0;background:none;color:#7fd3ff;font-size:20px}.nlc-todo header button:hover{color:var(--ink)}
.nlc-todo form{flex:none;display:flex;gap:8px;margin:0;padding:4px 14px 12px}.nlc-todo form .go{flex:none;width:auto;height:36px;padding:0 13px}
.nlc-todo input{width:100%;min-width:0;height:36px;margin:0;padding:0 10px;border:1px solid var(--edge);border-radius:7px;background:#050a14;color:var(--ink);font:500 15px var(--f)}.nlc-todo input::pl\
aceholder{color:var(--low)}
.nlc-todo .nlc-todo-say{flex:none;margin:0;padding:0 14px 12px;font-size:14px;color:var(--warn)}
.nlc-todo ul{margin:0;padding:0;list-style:none;overflow-y:auto;overscroll-behavior:contain}
.nlc-todo li{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:start;padding-right:12px;border-top:1px solid var(--soft)}.nlc-todo li:hover{background:var(--hover)}
.nlc-todo li.none{display:block;padding:10px 14px;background:none;font-size:14px;color:var(--dim)}
.nlc-todo .tick{display:grid;place-items:center;width:44px;height:40px;padding:0;border:0;background:none}
.nlc-todo .tick i{width:20px;height:20px;border:2px solid #7f93af;border-radius:5px}.nlc-todo .tick:hover i{border-color:var(--good);background:rgba(74,222,128,.25)}
.nlc-todo .text{min-height:40px;padding:9px 0;border:0;background:none;color:var(--ink);font-weight:500;line-height:1.4;text-align:left;white-space:normal;overflow-wrap:anywhere}
.nlc-todo li input{height:32px;margin:4px 0}.nlc-todo :is(.text,.tick):focus-visible{outline-offset:-2px}
@media(prefers-reduced-motion:reduce){.nlc-todo,.nlc-todo-pane{transition:none}}
`;var SLOTS_CSS=`
.nlc-slots{flex:none;display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;height:40px;padding:0 10px;border:1px solid var(--vault-edge-soft,var(--nlc-soft));border-radius:6px;backgroun\
d:rgba(60,110,170,.1);color:var(--nlc-ink);font:700 15px/1 var(--nlc-label);font-variant-numeric:tabular-nums;white-space:nowrap;cursor:default}
.nlc-slots img{width:20px;height:20px}
.nlc-slots span{font-weight:600;color:var(--nlc-ink)}
.nlc-slots span[hidden]{display:none}
.nlc-slots i{display:inline-block;width:.6em;text-align:center;font-style:normal}
.nlc-slots.full{border-color:rgba(251,191,36,.5);color:var(--nlc-warn)}
@media(max-width:480px){.nlc-slots{flex-direction:column;justify-content:center;gap:3px;padding:0 6px;font-size:13px}.nlc-slots img{display:none}.nlc-slots span{font-size:12px}}
`;var STYLE3="nlc-slots-style";var BAR=".topbar .topbar-left";function countdown(ms){const s=Math.max(0,Math.ceil(ms/1e3));return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}var Slots=class{win;doc;fleets;on=false;root=null;count;wait;now;freeAt=null;timer=null;constructor(win2,fleets,now2){
this.win=win2;this.doc=win2.document;this.now=now2;this.fleets=fleets}get shown(){return!!this.root?.isConnected}apply(on){this.on=on;this.check()}stop(){this.apply(false)}check(){const s=this.on?this.
fleets():void 0;const bar=s?.maxSlots?this.doc.querySelector(BAR):null;if(!s||!bar)return this.remove();if(!this.root)this.build();if(bar.lastElementChild!==this.root)bar.append(this.root);this.freeAt=
nextSlotAt(s,this.now());this.tick();const used=usedSlots(s,this.now());const text=`${used}/${s.maxSlots}`;if(this.count.textContent===text)return;this.count.textContent=text;this.root.classList.toggle(
"full",used>=s.maxSlots);const says=tr`Fleet slots: ${used} of ${s.maxSlots} in use`;this.root.title=says;this.root.setAttribute("aria-label",says)}tick(){if(this.timer!==null)this.win.clearTimeout(this.
timer);this.timer=null;const left=this.freeAt===null?null:this.freeAt-this.now();if(left!==null&&left<=0)return this.check();const text=left===null?"":countdown(left);if(this.wait.textContent!==text){
const places2=[...this.wait.childNodes];if(places2.length===text.length)places2.forEach((e,i)=>{const t=e.firstChild??e;if(t.data!==text[i])t.data=text[i]});else this.wait.replaceChildren(...[...text].
map(c=>c===":"?c:h(this.doc,"i","",{},c)));this.wait.hidden=!text}if(left!==null)this.timer=this.win.setTimeout(()=>this.tick(),(left-1)%1e3+1)}build(){addStyle(this.doc,STYLE3,SLOTS_CSS);this.count=h(
this.doc,"b","",{});this.wait=h(this.doc,"span","",{});this.wait.hidden=true;this.root=h(this.doc,"div","nlc-slots",{role:"img"},h(this.doc,"img","",{src:"/images/ui-icons/fleets.webp",alt:""}),this.count,
this.wait)}remove(){if(this.timer!==null)this.win.clearTimeout(this.timer);this.timer=null;if(!this.root)return;this.root.remove();this.root=null;this.doc.getElementById(STYLE3)?.remove()}};var TEXT_MAX=255;var UNDO_MS=864e5;var clean=text=>text.replace(/\s+/g," ").trim().slice(0,TEXT_MAX);function readKept(raw2){const list5=[];for(const r of Array.isArray(raw2?.list)?raw2.list:[]){const text=typeof r?.
text==="string"?clean(r.text):"";if(!text||!Number.isInteger(r.id)||r.id<1||list5.some(t=>t.id===r.id))continue;list5.push({id:r.id,text,...Number.isFinite(r.done)?{done:r.done}:{}})}return{list:list5,
next:Math.max(Number.isInteger(raw2?.next)?raw2.next:1,1,...list5.map(t=>t.id+1))}}function lastDone(k2,now2){return k2.list.filter(t=>t.done!==void 0&&now2-t.done<UNDO_MS).sort((a,b)=>b.done-a.done)[0]}
var TaskList=class{kept=readKept(null);open=false;saved;now;name=null;constructor(saved2,now2){this.saved=saved2;this.now=now2}load(who){this.name=`tasks:${who}`;const raw2=this.saved.read(this.name);
this.kept=readKept(raw2);this.open=raw2?.open===true}reloadIf(name){if(name!==this.name)return false;this.kept=readKept(this.saved.read(this.name));return true}get todo(){return this.kept.list.filter(
t=>t.done===void 0)}get canUndo(){return lastDone(this.kept,this.now())!==void 0}change(fn){if(!this.name)return"full";const next=readKept(this.saved.read(this.name));fn(next);next.list=next.list.filter(
t=>t.done===void 0||this.now()-t.done<UNDO_MS);let r;while((r=this.saved.write(this.name,{v:1,open:this.open,...next}))==="too-big"){const old=next.list.filter(t=>t.done!==void 0).sort((a,b)=>a.done-b.
done)[0];if(!old)break;next.list=next.list.filter(t=>t!==old)}if(r==="saved")this.kept=next;return r}add(text){const t=clean(text);return t?this.change(k2=>{k2.list.unshift({id:k2.next++,text:t})}):"s\
aved"}edit(id3,text){const t=clean(text);return t?this.change(k2=>{const x=k2.list.find(y=>y.id===id3);if(x)x.text=t}):"saved"}tick(id3){return this.change(k2=>{const x=k2.list.find(y=>y.id===id3);if(x&&
x.done===void 0)x.done=Math.max(this.now(),...k2.list.map(y=>(y.done??0)+1))})}undo(){return this.change(k2=>{const x=lastDone(k2,this.now());if(x)delete x.done})}setOpen(open2){if(this.open===open2)return;
this.open=open2;this.change(()=>void 0)}};function pressIt(el2){if(el2.disabled)return;const win2=el2.ownerDocument.defaultView;el2.dispatchEvent(new win2.MouseEvent("click",{bubbles:true,cancelable:true,composed:true,detail:1}))}function typeIn(input,text){
const win2=input.ownerDocument.defaultView;Object.getOwnPropertyDescriptor(win2.HTMLInputElement.prototype,"value").set.call(input,text);input.dispatchEvent(new win2.Event("input",{bubbles:true}))}var Visit=class{path;shows;planet;arrived=false;open=true;closed=new Set;constructor(path,shows,planet){this.path=path;this.shows=shows;this.planet=planet}left(planet){if(this.planet===void 0||planet===
void 0)return false;if(planet===this.planet)this.arrived=true;return this.arrived&&planet!==this.planet}shut(saved2,about){return saved2.filter(s=>!about.has(s)||this.closed.has(s))}closes(section2,saved2,shown){
if(!saved2.includes(section2))return false;if(shown.has(section2))return this.closed.delete(section2);this.closed.add(section2);return true}};var latest=0;var asked=null;function takeAsked(path){const to=asked&&Date.now()<asked.until&&asked.to.path.split("?")[0]===path?asked.to:null;if(to)asked=null;return{table:!!to?.table,visit:to?.shows?
new Visit(path,to.shows,to.planet):null}}function push(win2,path,usr=null){const s=win2.history.state;win2.history.pushState({usr,key:`nlc${Date.now().toString(36)}`,idx:(s?.idx??0)+1},"",path);win2.dispatchEvent(
new PopStateEvent("popstate",{state:win2.history.state}))}function stopGoing(){latest++}async function until2(win2,run,fn,ms=4e3){const end=Date.now()+ms;while(Date.now()<end&&run===latest){const v=fn();
if(v)return v;await new Promise(r=>win2.setTimeout(r,60))}return null}var SCROLLS=".game-content";var PAGE_MS=1e4;var TAB_MS=150;async function toTop(win2,run,from){const box=()=>win2.document.querySelector(
SCROLLS);const page=win2.location.pathname;const kind=p=>p.split("/")[1];const same2=kind(from.page)===kind(page);const end=Date.now()+(same2?TAB_MS:PAGE_MS);const there=await until2(win2,run,()=>{if(win2.
location.pathname!==page)return"left";const e=box()?.firstElementChild;return same2?Date.now()>=end&&"in":e&&e!==from.shown&&"in"},PAGE_MS);if(there==="in")box()?.scrollTo({top:0,behavior:"instant"})}
async function go(win2,to,state=to.state??null){const run=++latest;asked=null;const here=win2.location.pathname+win2.location.search===to.path&&to.planet===void 0;const from={page:win2.location.pathname,
shown:win2.document.querySelector(SCROLLS)?.firstElementChild};if(to.planet!==void 0){push(win2,`/planets/${to.planet}`);const moved=await until2(win2,run,()=>win2.location.pathname==="/overview");if(run!==
latest||!moved)return;if(to.path==="/overview")return void toTop(win2,run,from)}if(to.table||to.shows)asked={to,until:Date.now()+2e4};if(to.state||win2.location.pathname+win2.location.search!==to.path)
push(win2,to.path,state);if(!here||!to.find)void toTop(win2,run,from);for(const selector of to.press??[]){const b=await until2(win2,run,()=>win2.document.querySelector(selector));if(!b||run!==latest)return;
pressIt(b)}const search=to.clear?win2.document.querySelector(to.clear):null;if(search?.value)typeIn(search,"");if(!to.find)return;if("to"in to.find)return hold(win2,run,to.find);const{each,name,text,press:press2}=to.
find;const row4=()=>until2(win2,run,()=>[...win2.document.querySelectorAll(each)].find(x=>!name||x.querySelector(name)?.textContent?.trim()===text?.trim()));let at3=await row4();if(!at3||run!==latest)
return;const back=()=>win2.document.querySelector(".chat-view .chat-back-btn");if(press2&&at3.classList.contains("active")&&back()){pressIt(back());await until2(win2,run,()=>!back());at3=await row4();
if(!at3||run!==latest)return}if(press2)pressIt(at3);else at3.scrollIntoView({block:"nearest"})}var HOLD_MS=6e3;async function hold(win2,run,{each,or:or2,to,open:open2,stay,ms=HOLD_MS}){const doc2=win2.
document;let moved=false;const stop=()=>{moved=true};const moves=["wheel","pointerdown","touchstart","keydown"];for(const m of moves)win2.addEventListener(m,stop,{capture:true,passive:true});let at3=null;
let second=false;let end=Date.now()+ms;await until2(win2,run,()=>{if(moved||Date.now()>end)return true;if(open2)for(const b of doc2.querySelectorAll(open2))pressIt(b);const kept2=stay&&at3?.isConnected?
at3:null;if(!kept2||second){const first2=doc2.querySelector(each);const next=first2??kept2??(or2?doc2.querySelector(or2):null);if(next&&!at3)end=Date.now()+ms;second=!first2;at3=next??at3}if(at3?.isConnected)
at3.scrollIntoView({block:to});return false},2*ms+1e3);for(const m of moves)win2.removeEventListener(m,stop,{capture:true})}var STYLE4="nlc-todo-style";var Todo=class{d;doc;list;on=false;known=false;stale=false;editing=new Map;root=null;tab;rows;box;back;say;constructor(d){this.d=d;this.doc=d.win.document;this.list=new TaskList(
d.saved,()=>Date.now())}load(who){this.remove();this.known=true;this.list.load(who);this.check()}otherTab(name){const was=JSON.stringify(this.list.todo);if(!this.list.reloadIf(name)||!this.root)return;
this.back.hidden=!this.list.canUndo;if(JSON.stringify(this.list.todo)===was)return;if(this.typing())this.stale=true;else this.draw()}apply(on){this.on=on;this.check()}stop(){this.on=false;this.remove()}relabel(){
if(!this.root||[...this.editing.values()].some(e=>e.end()!=="saved"))return;const typed2=this.box.value;this.remove();this.check();if(this.root)this.box.value=typed2}check(){if(!this.on||!this.known||
!this.d.signedIn())return this.remove();if(!this.root)this.build();if(!this.root.isConnected)this.doc.body.append(this.root);const e=this.doc.querySelector(SCROLLS);const bar=`${e?e.offsetWidth-e.clientWidth:
0}px`;if(this.root.style.right!==bar)this.root.style.right=bar;const top=`${e?Math.max(0,Math.round(e.getBoundingClientRect().top)):0}px`;if(this.root.style.getPropertyValue("--top")!==top)this.root.style.
setProperty("--top",top)}remove(){if(!this.root)return;this.doc.removeEventListener("pointerdown",this.outside,true);this.root.remove();this.root=null;this.editing.clear();this.stale=false;this.doc.getElementById(
STYLE4)?.remove()}build(){const{doc:doc2}=this;addStyle(doc2,STYLE4,TODO_CSS);this.tab=h(doc2,"button","nlc-todo-tab",{"aria-expanded":"false",click:()=>this.show(!this.list.open)},h(doc2,"span","",{},
tr("TO DO")));this.box=h(doc2,"input","",{type:"text",maxlength:TEXT_MAX,placeholder:tr("Add a task"),"aria-label":tr("Add a task"),autocomplete:"off"});this.back=h(doc2,"button","go q2",{title:tr("Br\
ing back the last task you ticked"),click:()=>{this.did(this.list.undo());if(this.back.hidden)this.box.focus()}},tr("Undo"));this.rows=h(doc2,"ul","",{});this.say=h(doc2,"p","nlc-todo-say",{role:"stat\
us",hidden:true});const add2=h(doc2,"button","go",{},tr("Add"));add2.type="submit";const form=h(doc2,"form","",{submit:e=>{e.preventDefault();this.add()}},this.box,add2,this.back);this.root=h(doc2,"se\
ction","nlc-ask nlc-todo",{"aria-label":tr("To do"),keydown:e=>this.key(e)},this.tab,h(doc2,"div","nlc-todo-pane",{},h(doc2,"header","",{},tr("TO DO"),h(doc2,"button","",{"aria-label":tr("Close"),click:()=>this.
shut()},"×")),form,this.say,this.rows));doc2.addEventListener("pointerdown",this.outside,true);this.draw();this.place()}place(){this.root.classList.toggle("open",this.list.open);this.tab.setAttribute(
"aria-expanded",String(this.list.open))}show(open2){this.list.setOpen(open2);if(open2)this.draw();this.place();if(open2)this.box.focus({preventScroll:true})}shut(){this.show(false);this.tab.focus({preventScroll:true})}outside=e=>{
if(this.list.open&&!this.root?.contains(e.target))this.show(false)};key(e){if(!this.list.open)return;e.stopPropagation();if(e.repeat&&e.key==="Enter")e.preventDefault();if(e.key==="Escape"&&!e.isComposing)
this.shut()}add(){if(this.did(this.list.add(this.box.value)))this.box.value="";this.rows.scrollTop=0;this.box.focus({preventScroll:true})}did(r){if(r==="saved")this.settle();else this.tell(r);this.draw();
return r==="saved"}typing(){return[...this.editing.values()].some(e=>e.field===this.doc.activeElement)}settle(){let r="saved";for(const e of[...this.editing.values()])if(e.field!==this.doc.activeElement){
const x=e.end();if(x!=="saved")r=x}this.tell(r)}tell(r){this.say.textContent=r==="too-big"?tr("Not saved: the list is full. Tick something off first."):r==="full"?tr("Not saved: your browser’s storage\
 for this site is full."):"";this.say.hidden=r==="saved"}draw(){if(!this.root)return;this.stale=false;this.back.hidden=!this.list.canUndo;const top=this.rows.scrollTop;const now2=this.doc.activeElement;
const had=now2&&this.rows.contains(now2)?{id:now2.closest("li")?.dataset.id,cls:now2.className}:null;const{todo}=this.list;for(const id3 of this.editing.keys())if(!todo.some(t=>t.id===id3))this.editing.
delete(id3);const all=todo.map(t=>this.editing.get(t.id)?.li??this.row(t));this.rows.replaceChildren(...all.length?all:[h(this.doc,"li","none",{},tr("Nothing to do."))]);this.rows.scrollTop=top;if(had)
(this.rows.querySelector(`li[data-id="${had.id}"] ${had.cls?`.${had.cls}`:"input"}`)??this.box).focus({preventScroll:true})}row(t){const{doc:doc2}=this;const text=h(doc2,"button","text",{title:tr("Cli\
ck to change"),click:()=>this.edit(t,li,text)},t.text);const box=h(doc2,"button","tick",{role:"checkbox","aria-checked":"false","aria-label":tr`Done: ${t.text}`,click:e=>{if(e.detail>1)return;const at3=[
...this.rows.children].indexOf(li);if(!this.did(this.list.tick(t.id)))return;const rest=this.rows.querySelectorAll(".tick");(rest[Math.min(at3,rest.length-1)]??this.box).focus({preventScroll:true})}},
h(doc2,"i","",{}));const li=h(doc2,"li","",{"data-id":t.id},box,text);return li}edit(t,li,text){const{doc:doc2}=this;let over=false;const end=(keep,focus)=>{if(over)return"saved";if(keep&&i.value.trim()&&
i.value!==t.text){const r=this.list.edit(t.id,i.value);if(r!=="saved")return r;t.text=this.list.kept.list.find(x=>x.id===t.id)?.text??t.text;text.textContent=t.text;i.previousElementSibling?.setAttribute(
"aria-label",tr`Done: ${t.text}`)}over=true;if(this.editing.get(t.id)?.li===li)this.editing.delete(t.id);i.replaceWith(text);if(focus)text.focus({preventScroll:true});if(this.stale)this.d.win.setTimeout(
()=>{if(this.stale&&!this.typing())this.draw()},300);return"saved"};const done=(keep,focus)=>{if(over)return;const r=end(keep,focus);if(r==="saved")this.settle();else this.tell(r)};const i=h(doc2,"inp\
ut","",{type:"text",maxlength:TEXT_MAX,"aria-label":tr("Change task"),autocomplete:"off",blur:()=>done(true,false),keydown:e=>{const k2=e;if(k2.isComposing)return;if(k2.key==="Enter"){k2.preventDefault();
done(true,true)}if(k2.key==="Escape"){k2.stopPropagation();done(false,true)}}});i.value=t.text;this.editing.set(t.id,{li,field:i,end:()=>end(true,false)});text.replaceWith(i);i.focus({preventScroll:true});
i.select()}};var ACTIONS=[/^buildings\/planets\/\d+\/buildings\/\d+\/(?:upgrade|cancel|demolish|repair)$/,/^research\/\d+\/(?:start|cancel)$/,/^planets\/\d+\/shipyard\/(?:build|repair|scrap|cancel\/\d+|claim\/\d+)$/,
/^planets\/\d+\/maintenance-repair$/,/^outposts\/\d+\/relocate$/,/^fleet\/survey$/,/^fleet\/mine$/,/^artifacts\/\d+\/(?:study|cancel-study|activate|deactivate|transcend)$/,/^artifacts\/(?:discard|inventory-marks)$/,
/^fleet\/artifact-deliver$/,/^ally-help\/requests(?:\/\d+\/send)?$/,/^command-center\/research-plan$/,/^command-center\/research-plan\/\d+$/];var DELETES=/^command-center\/research-plan\/\d+$/;var NOT_SENT="\
NOT_SENT";var OPEN="OPEN";var no=(message,status=0,code="",data=null)=>({ok:false,status,code,message,data});var kept=message=>no(message,0,NOT_SENT);var Sender=class{win;game;allowed;busy=false;instead;constructor(win2,game,allowed2,instead=word(
"Switch to Cards and use the game’s own button.")){this.instead=instead;this.win=win2;this.game=game;this.allowed=allowed2}async send(path,body,late){if(!this.clicked)return kept(tr("Nothing was sen\
t. Please click again."));if(this.busy||this.asking)return kept(tr("The last action is still on its way."));return this.one(path,body,late)}get clicked(){return this.win.navigator.userActivation?.isActive!==
false}async askAll(bodies,still){if(!this.clicked)return kept(tr("Nothing was sent. Please click again."));let last=kept(tr("The last action is still on its way."));if(this.busy||this.asking)return last;
this.asking=true;try{for(const[i,body]of bodies.entries()){if(i)await new Promise(done=>{this.win.setTimeout(done,BETWEEN_MS)});if(i&&!still())return last;last=await this.one("ally-help/requests",body);
if(!last.ok)return last}return last}finally{this.asking=false}}asking=false;wait(){this.longer?.()}longer=null;async one(path,body,late){if(!ACTIONS.some(a=>a.test(path)))return kept(tr("The Companion\
 may not send this."));const client=this.game.sends;if(!client)return kept(tr`Nothing was sent. The Companion can’t reach this part of the game. ${tr(this.instead)}`);if(!this.allowed(path))return kept(
tr("The Companion is off."));this.busy=true;let timer;try{const answer=viaGame(client,path,body,this.instead);return await Promise.race([answer,new Promise(done=>{const limit=ms=>{this.win.clearTimeout(
timer);timer=this.win.setTimeout(()=>{done(no(tr(LOST),0,OPEN));if(late)void answer.then(late)},ms)};this.longer=()=>limit(ASKED_MS);limit(NO_ANSWER_MS)})])}finally{this.longer=null;if(timer!==void 0)
this.win.clearTimeout(timer);this.busy=false}}};var NO_ANSWER_MS=3e4;var ASKED_MS=12e4;var asksFirst=body=>/^(?:HUMAN_CHALLENGE|SUDO_REQUIRED|WRONG_TOKEN_KIND)/.test(String(body?.code??""));var BETWEEN_MS=1e3;
var FAULT=word("The game had a fault. Check whether it went through before you try again.");var LOST=word("No answer from the game. Check whether it went through before you try again.");async function viaGame(client,path,body,instead){
try{return{ok:true,data:(await(DELETES.test(path)?client.delete(`/${path}`):client.post(`/${path}`,body))).data}}catch(e){const r=e?.response;return r?refusal(Number(r.status)||0,r.data,instead):no(tr(
LOST))}}function refusal(status,data,instead){const code=String(data?.code??"");if(/HUMAN_CHALLENGE|SUDO/.test(code))return no(tr`The game wants to check that it’s you. ${tr(instead)}`,status,code,data);
const said3=data?.message??data?.error;return no(typeof said3==="string"&&said3&&said3.length<200?said3:tr`The game refused this (${status}).`,status,code,data)}var PAUSE_MS=500;var LIST_PAUSE_MS=600;var GOOD_MS=4e3;var BAD_MS=9e3;var SFX="nexus:sfx";var SOUND="fleet-launch";var LaunchNote=class{win;at=null;hide=null;rest=null;late=null;current=null;heard=false;watchers=[];stopped=false;constructor(win2){
this.win=win2;win2.addEventListener(SFX,this.onSound)}get resting(){return this.current!==null||this.rest!==null}onRested(fn){this.watchers.push(fn)}start(pause=PAUSE_MS){if(this.stopped||this.resting)
return null;this.close();this.heard=false;const waits2=s=>this.current===s;const shot={get open(){return waits2(shot)},ok:text=>{this.tell(text,false);this.sound();this.end(shot)},no:reason=>{this.tell(
reason,true);this.end(shot)},wait:()=>{if(this.current===shot)this.limit(shot,ASKED_MS+1e3)}};this.current=shot;this.rest=this.win.setTimeout(()=>{this.rest=null;this.rested()},pause);this.limit(shot,
NO_ANSWER_MS+1e3);return shot}stop(){this.stopped=true;this.win.removeEventListener(SFX,this.onSound);for(const t of[this.hide,this.rest,this.late])if(t!==null)this.win.clearTimeout(t);this.hide=this.
rest=this.late=null;this.current=null;this.watchers=[];this.at?.remove();this.at=null}limit(shot,ms){if(this.late!==null)this.win.clearTimeout(this.late);this.late=this.win.setTimeout(()=>shot.no(tr(LOST)),
ms)}end(shot){if(this.current!==shot)return;if(this.late!==null)this.win.clearTimeout(this.late);this.late=null;this.current=null;this.rested()}rested(){if(!this.resting)for(const fn of this.watchers)
fn()}onSound=e=>{if(e.detail?.name===SOUND)this.heard=true};sound(){if(!this.stopped&&!this.heard)this.win.dispatchEvent(new this.win.CustomEvent(SFX,{detail:{name:SOUND}}))}close(){if(this.hide!==null)
this.win.clearTimeout(this.hide);this.hide=null;if(this.at)this.at.hidden=true}tell(text,bad){if(this.stopped)return;this.close();const doc2=this.win.document;if(!this.at?.isConnected){this.at=el(doc2,
"div","nlc-say");this.at.setAttribute("role","status");doc2.body.append(this.at)}this.at.textContent=text;this.at.classList.toggle("bad",bad);this.at.hidden=false;this.hide=this.win.setTimeout(()=>this.
close(),bad?BAD_MS:GOOD_MS)}};var RES=["ore","silicates","hydrogen","alloys","cryoIce","quantumDust","plasmaCore","bioExtract","darkMatter","antimatter"];var RARE=new Set(["cryoIce","quantumDust","plasmaCore","bioExtract","darkMat\
ter","antimatter"]);var EXACT={votes:"451716y5ywt1t93jvx42lxciyw4omyz0l3ukld0zlge322lkbpqqdrhh3b6nmpx2jsp39yy7lg931gyp6k9sful7m9vb3icukd1i6yeuj6xgkh0i87hwsxf34c4k5",fields:"yl1cvsagdq3t0dxiia0skcn7eqqw1y4ei4tcr035sqbygvo\
db6q8zz7ry9nadxfm0qoijdipvbtv036fb1ha1ayw4zu8acsxs8gve9kvq5oethtknd76cro6kviad",reward:"784kklrtfpnr5q65ruadttfgetmnsn8osz2iqgnwbvirozor4a93p3n96g05qlt1ilh9hhqhoaxmxywnfnyq4vowwep9ygrxy47pqwex677zq4ak\
uw1rq1g6zjab2",alliance:"juijzclmvrthnxyzpeazzogow08ydsu49kzbikhgdcmu2my0evcrzk9lm7m75qx1su0b9qlcbxqhmihvk4zdb2m6v2jz0w4za0263d3qmy6ejvaps47amywblpc604arwje5ifcj0eqckgbxtoiradbm6nx44ix3t7zo1ky83vjauv0\
b3e2d3s6ym7xi0k7vhy762ozmn0planha1k3s4mfwrgbrr6v8i6soj8w0b0v7gnav",expired:"jv9v3wxl0zu2tpswla5de6a0b43fcqagk14lnjxyoh5n0srpw6jhu3l4oq7kzgrzw3n7f60dnsy2g663d7qla4108r4bf7afyup2jfaoxe1btfl46tzeeg8cybcv\
o",identified:"we29goxulyc6i7k37992p2i9fm4qi1a1siap30sqk4zmkvs3tgr0cotgv6up2kmw6occk1y4exj8guni8jqr3lzg4phx5qzu6qszqurd0wjmn9ps053ova0jrnypp",recovered:"miv5n0bwwdfzw3937yg1x14v77nd0cgcubyv6v7i7ysizmi\
32eziofll93wtc5dzulx9rxutggyplgtbfln1yorc2glgd7q9pcauznh0a7no1gb7wb7bhho4p21u3",gift:"zthyv8i55jqy1uvjgwxa1tn5o1ljfhhlr80ww0rkccqa6ulyzl86cy6eh03u3as4s0891aq196hsuyu9sucpohglwhbgqyd8h5se9sujqi62lp5ns7\
kc0uj8",depleted:"l472jece3jl4lp4dpgck41210k2robuh9uvyf83kx45fndbxkredyxgul34jvqxhyurhwvi5ha4maccto94fsu878ifcf77ixvn12bfvsjnl6iavrc69rw30",hacked:"80dmzia1tcr9x21ixng7al0wzgpqmo9ygveudwl6w7gz7niurg1u\
1vu2womd7hwf5mwsbxo62sfyfhjyloid7hwvtehnk5nv20bv1c39a9zx72xi7xm28og46et975rxghm7v2jfk8v3qu9g92qvo9gx02emcia8hm6ezbkxaz56ltinc2kjej265yx8k3x6zuw3gs8atgu12axen0u5jddf372lsfblxdqyu5b9n142hacuzfazxjjdsjmn\
2pfbtte1z3w0kbz6rrbxfs9a3vlok88wdvvhpybbvtxdwkfhwt6m1vb4e0x6ne0jn69add615e8ijg4ifwhnl59kbf7ubnn3l4l5h1doayjubz2nvqozjxxs19uoiyy481y5vwqydz8vqvdg7l6amjai848flrbwxs5k9k9ee7sf3g1pagb9hqz3uiyjpnnjd9qs5b1e\
pxc4spq6k3jvtdz0r3sd60goybu7irm6nr8rt8",hacks:"fsrfn6rmkwgu9dnhmdh4sp7zqnc8yg1wolwul978wqvssa4s0dv2trm1h47r7jt84lfmcgwvg0uuxg9m3es77xdj6aaj925ifuojde2b06qcngwbt7f0b6vi3yl8w8ivmw568ddbz4cjgiqyi6v5wvj7d\
tnl3wx1srj2av5exmogogrqnlhw1zsyblvtro2yrneyvr61615opwsqnxx46bhucu78axnrze01ugqvy0mu17m3mmu492sr97w0lsex5murquumkmf8i7oyz6ayf4d7slyp41z31usf7jl0qcfen73hvqakq93qu4ic6v8yuag1fqvak7wyy3daujeev5a8749lgg51m\
x8fj5qbrol9f1es9fhky24pq6yirltsq6b53b1yt8wqgtevuofnmu8jeichoo3bqsjd76ftcr6qkc296zq2slrrm348fe7phthczb4tnbdtn406iybrqjnyap059u8hgn7pnke047arh8l69az2knhrovqbfop0m2675s3ficzmbuqxvgf1kptpxignkk4xpsnxjser9\
7zy1i9j69ma49c5pftmyy6bnptjlm7nbavs74oi53k1pts8aksw778h4th7cd5gf4rua4fxqfxzz21dfpp",pacts:"aic8bh5c106r0lzhi7snv7spymhafgauyrtpzjivl767o1igich1i05eawkyv5bsky5q7veevk5ry9xe1q5342lto4w75dk4ninyf81gbz7vy\
c62f4erdxvn9z8ga15q1cqu015qslfsiqsd359e6c5dm9a94tjcu91ueki2lckkjpa",eruption:"zn3og0lbqqbupoq6fvv321gqhrb2cfd463j6gus0ygcu3shw8xfvbxqs01u0eznkynw2lx3g0anbmt7f87hee1yumpmpx4egic4cj86qwrg09po1bcyfl6tk4a\
u9r",spied:"kd5o5i8xxh9794aiq9t0amwb3tmc3tyg3b6zmdgtiy1a58e3qzgmze9v7526h31rsi2nbaj42t7i9e2a3vf424bzdkev819okviq9jdu3yt42r37il8k6wqv5o88bm0qxkj9r034sxgbp4t4y5mx2xlqtivtx7h8mxmpmvvc7yqkmczagepbavfc3xfi\
dx7wjxvcyzmquazqzgih4q2lb8wj7gq41bvdxwy11dut9bn4t12pek53uya3uj9khqiodqzouqzhzku46k6ej45re0lnjz7h7fny0vqsyfl2bolz90t8m1xie4f7xp02xr6vhz7y70jhwdoysor1wdhucz540m6p6kjzkldww1t6kepnrwdct3vhf6mddxlxn7a9aak9\
d8897w51kf3ezyha70xy4zy5eezs4oi7rkb50ubb2xc9745tcvy3h8252icwjwv4ds6kqcxsejc4v7or6v923i03kxbolsn0v7qece479koq38md5fx8p1fxqbe34ysjrxx3svek1gp6yubwh3a9a6m26559dc9w837l1nmal2ymi2ecetezbjysh9ihbvjwsvkvu7yw\
kowf6685r05edod916lqzt4iwp19kuyoxigzdoknrrzzxmf01wkdmbqxegdq52enfbmzkpv5b588e6bbqz1u58n3ulime4lxp1yany5dw9uk306ds9i2xhijgb486jgm5nqxkk8n2ojkzalt9l1m1p9kretgonq3q15otgjduxsut3y863mxcmh4m81ddbhafj6ya15j\
poa0o72niy4az6u6ipjjxhdo5wt5rpvagitwslpileapv4mp9t1vtvnwcr7jik93ylnthzr5mrs0bmqfq3l1os0mk8n05vxikqz49i315qjy9f17tcxgb5vzmxc77anmmcaece8tyzuptogioxqlfo3xike6j1mml6r1kjucf2yhxim2q9bltsuog5tm8i9rb41cmoco\
o9r1tr32vprtf6aepngj83",spies:"rzg90xrm85u8h6tvk2uebl3q9ug75anzlswjxsdjc0fgvvn6ym3pv62vzxs1y8p2nnbeqy27ihldwv2f98g5erpj1102hb2fgmfvwru6pl0nd69h1jei6zdgv6n0817ostcdsicvodza3cnb7r9vwkk1843zdgfiv1yc784s1\
fcvzi5hqzbxh6crd1qv34akja6m9rv0h1p689qf9n3f5zpmydgy4sw3w57n0jwlvl5l2o4poyytafny0r735y81ga9mb6e2zu402n7ilrgsdaj6c2wfq5ui54xdvwcpdtqizs7b5vro1j5kpu3cbzk04q8xcyupf6euxqqdyf95k0bsp8cqeettdnabh3v3oqgggq8te\
ahe736z3gklt0qnp2kt97mx5eea9eb0tp5b7yic6gu29fz5i070105clhdoj4rwzx5fry6s3q8mqtd3tpnvd7x3hvc8w63wrfxvlzdpfiqk0zg5h7h5savqjwfz9va7f1dna6xzke4ekwrmpyixrawm6cn72u108mcqii58dv9cstudoxwxxy64ootl3igrjr9r425y5\
p80q34rt6tg9buureyv9cfi259inz5zy0nr6c7a2dag9nz8wlm979ahn",beacon:"fe0wvjoq53a5b774hnej68coe9ov73hh6d4qz8z13ublm1l3ubhfal4ysak0u8i5qdx6paoru6c5nx8ihwz5p4ncqsf7ena0hf8bwj5rspw92qbigkl1e32jd65ufsc8q2",shipment:"\
25nru7qhz6ejbyi4xg86jjzdp9cwsr4dxgga0701970fr6vrjl2q8f3d271cozkveezzq35hdp59429rcqjcp016p1hfgumeemawfcuiwah7r9ynznxsh6t19vxrl2btfh",trade:"c6lgba36pdc6flwdv27gcm54p7qyklrugd5a0gvauq5ft18jvk52dit5009gc\
ywgw9639zwvvh5j4mov6d7lyqktuedv684kzmuyikcse4if88sw6qo2n5si5iahrsf6bq",officer:"d0kq3t734076tvezd4kifjc516iwalbcam394pk1mm7y0abeykzbordqw2sthui7rckojlcoa1m9mzo5zxmchzmblwxrebeahiw4onrbz6oit7ui5366u04g\
mv1ek56kp50fs0gy2c21xso0byploer86kvhs58pdi57r0chnaj4chkilmpzw5xgazbzoz779v9z863ynww2wiv5cpzvodvy57fj47tlme8vc50g5ys227upb2l1ucwjlq",garrison:"ewets32sk5ypxagcq28gzzawj59nd4brerwqeqhtjo8k3yt7q2mcvlgbp4\
lxpnpcx929r91kslrwe6g6kiiq9l59vsrys76cewqp31hw8m7wycigpfcunm0870r8ighfjmsf1l9hbpaxq7rsb6ai348e5pw8vdxux7672of6zt33h667yiapj5pl11ibyvckvv3lopvkw2pdne0ax0gfq0o1nn5plhdgwv27v93ccnt505fie2j6qb1sxzdgpreo7i\
h3v4ngijte0ndbc2s0uah4lnzdmxpdmr17j4lqdzgp4erndh4jxvomfv9ggrkufetbqfmccwja8xo0r08fuaags93fr1l5u4fb2pn8kgiag",market:"mbcpmawdrex3yg025kyhafx20rkxkmbrjfxtvqf7uvmusyalw89tji0mybpldt6er7rv4yigub87s6axpla\
b25qkg9vpsrrf77wf885au7lgyhlc4uuxguye",mined:"zu83zdpa03yua2mpe7pv1x8mh6g1f12mr5j1vhm98gdvzeehtzt7xywyalmtq2du14vx456plo4p703flhv2papze67bky74h42hufw2wq5huaejp3rzcke49h5bd9wx1awkgz90pllj4bxrq4zi0omha9\
wscbylmmlqvc5gqw9i02nlbwcwowb9ua5a41n3avy83vllju7nsx5cnoab89zh38ijz4p264p7xl3k4tp4s4rlorzakpwy2rgsiffsa7p6os5tzlihhbkmrtnjemfczcazlipmi88w3u4l1u2g7a8a53z2zfk8vh60nek33jxiygxndxpwv37q1sec1uqinmjckk9e8k\
y",mines:"qyuqdi2ycx5luvf3heny007jyovrkxu9c9c3s53zpcpmds0cwrizgfkae8z0e4nyo5vrl5w4aeg5bct649iy3lmdojv8dj3cyzrgu0jzmnvg7n856hsja0opvv70mmqdpq433ra5edwow730v7oaxqjjw2hucjtzk7rqqqtmrjeixviea6u3leupxkyxh3\
swjugb67ntv91lpd9indaot6ze45vr9gshf7rkxamrkdj5ny64oslmd4akjvn5oel6p9os0iyl0rs2qmob61e5yxznn0qpk4yjps8dz36hc8jyfqnlhepm4q9lzywvyh2ucfkdt2t5olqdared25gsafkcxrd9l0s8yaigh3jaglg3nyt7ww47gqaojbgteqh4809du5\
mduxnjbhjgnve6xorpeiiqa3ympown8i6ztieqwgin8rap183wz8yp1b3mys33d35b4j47fcktx76t3u",mineScan:"3v98w58vkml1dce0a0hunuooyv5ns1e32wf4nrwv620i1zbb6kwqjfyipqhhjps0ym2d9arhd8lwy72tacn0c5yb9zfmav6l4zq7c1a1nyl0\
2g4l7tz6z0de9rpr0plir4onn7ohbma07vqa6zuywt1xphen0ori3cdskgea0hqgxbgv6y0b9vdf7ol8n3dt75r9wvq501g9a4maicds1z4ko9am6mog85e4r32lazdwq5eaymgjksg6k28up2ow5kp4wdmrarjf33juz9kvydl93ghtel32fqawyqai94joflpllitf\
wtrmq2238zioo1u08y97el3n1n14n9sgqooys6uk3lds7a1u1edtjqt4viv8cvtpdctcdx1u8z3o9mxglv4e0zjjfzh6ag20yfbyjvlsb29pyqs9j3lz2njmvdmn598rgjc1sbiggk733xsph7ysubv7p9ojr3ifcmqene8j04m5pjkbbphioapsjaij7wja51jvsqwg\
ty6gwwa",aborted:"adnm2dpn21gcm3w8fkp3tqty6is3a1lsbkmet4stjnto76tpp7twj73r53u92tr5cfay7vvaoykuwoajqkbtltkhjhl9kausv9891ozcnt3ha9b1lim2e4xu8ho21",building:"kkxmjwgpor2d0xtmtye9x2iwj6zf2bzb68jwowot1t99a\
dqwaj7hh049k2xm9biga85s3d9x3172jkm5eosr2nt5lacm0mq3x5rzk7wopxtq51qaippvmkli1c4fn",operational:"zp7nqy0ylsgpooatm4nhee2n21axmufwvilmxx706xaq9wmzv2szcf4ymnmgqsiz48dtjdzofc9758petdnvhtzhp2itzfac1sct2c8m1\
h20k93ezhao9qo01tqtz",adrift:"ryhjfo87zp03j0h014r01nz5zj83mjcdg9gxncbyvq3oueg6agebm164ddte5a0hsll21dmovkfzro4dfaj4rmd098p11qlvs905lrmts627x8dhnymudwk8",rift:"2lfv5agyq0xparphce901l2q8fd8ytmzqw00w8iiv1\
gv3xqlwco29d71pb9nuoxibrtpneqf32nr66wgjviytfab2vjs8g5gtrjmynl09xshtjl9474f9h8a5vsg590ni0lkx5rx6wdu49oj8khjbhf7ri8x7jswupxs1we8qe4hm2thrncuf1c4zz1r9x3m8hgu4icuhro0m1y29htxa34fmyuj9gucv60pbxztq09pzapkc0\
sr6gvq9vdcps00tde8ppjx7ocmcnwpcob5ne04of08trw5qr4zr8hi2vdprgh3g3w8rl9u2iuclj73ot1u4l93g8o7avrmqmhpcmmhq3wr4pqjg4e7wzq9l50ll7lk7r8mvm944ppz37z272bnixfs98770i0hvf0bnyvciolxh3s828zzhmeeek7bn7xxyewlg3cqws\
11eqdtq1xgvzehf0prl1a73e0334kq0chgi0o5ggo5qqjs4dirm8e8vtc812x4wmdppya9jbzoqux2tsiutdkwcuekzevq63jsx7cqz6tmzavbw4o70n7aob7grthyupp4klcrpp31mvsnbqirf3nepk8798cd6wv2dnvtaa5kke3915hev9cyd4yhuy1mlg2ewxtpe0\
w7hdzymymw970o8954uccytdi1ibwg5zyeawp1yh4e4fkskc04bsmnn1je9g4po0ifgamlspkbjfi9nopl0j0ue3reulc5rvk63xtt059nsq",personal:"dxndb29e7izo3ocku8intmvczhl2v1w9jchatp88ism966yv2e1278sf2oltiirfsv2i55rbqibncbxx\
yruhl7fhkmvri6s49spurcqzovltbwmuzxm41ikdhmy0enkuvalsh74smcw8vuzu551zssaw2jrsscfh38ut9h1eiaztd5uobj3v2lyd2timsretg4figt1r8tz02y43euj6sfkd998uwmbf1e1vydmc4526937snrl1rxydoq4g1sk81jjkk7t0jgsa9bvyxcsy1ftb\
ursailf8nav4yabuprhadhtwes7tb26y6lahulhmwlk1ybxhbr8wfxkzqjlooib0einve2kj67sosjv20vty1076r7sld03epgas1rhr284ekjn3jcpa35v1ksswr8uxtxp8si5zj4h1hhoi7a3z4ij2m02bwqdz1fdavx2v2a8jcb5x9f01lg6ln5drdtgbxq3hcluz\
hj8k3rdurcr3l8mfardui2z5794vxrwrkz51g2y6d6g4zfsclhi70437gdq4nvxxutn76nog129dm7vmg2vxu51aa7z4tat1jngbb8nowf7slmyibiuezd1d6buer1fgahxrvcwobfrxrbqqxhs9jyxt9knmctfgn7zouw7zop4av8zmw7rg9omxju2ur19cg4aa471v\
ve7i4v5aebpjx6ip5ct9l5j9jhkdx2hbofi7sln7wpje0c0moca13q4a624mnc42e1fb4956fj957yceafkavpnj9h3big06fcj260tzxfysuerr85lsc7zjsvzwghigde72asd3tgas5tjmizijfxuzr2iwdpq87u9czohhxzl54hxe7yfu2j3us860ysaib2fou4b0\
v2749",commandCenter:"n2n7ypah0y5863289k00vvcxkbacotj1ye8jtftnoml8ya3je4g0lfwypknbzvq1xv1q78dm8zszjpjt16key4251vifj0vobrcqckc9rniaqvoh2n8zr5zg6kz9u",wormhole:"mplzect7sj9bifqkdexp2laz1qjr46v27iggkc7su\
40g2l4go3d0pabhyz81zehd2b78g2yspv4jijsbb9ty4qo17vprag8jydahlfmxhdqfvru9cgc8nba0cq0afpd0al49grstpslpmsvu02u0ygsivehqtjwrlmdf0ucbf4o49aasusf8oj5as2sw8kt2bqn8ilahd09bxv215dush3r4g56046k1j73p3wszzjuio818h\
s0g0gwalmsp5xw6a83p1qszjppiiixahyp9grde4z7nub6jq96n9ohvsfa9ihpgt7qy83wt13e4wzg08htixorddydbva3j9km6151we1cn4gxb7rj84cdnp2gjks5q8ou1q8kl9tw2",xeno:"4xu1u3aqmz4wif8lbmstyr9uplg65lbgc3ezhixebtdzjhzlu3963\
kvve7uhi423t1wa4b80arxsfi6mtqob9qbhyajnju40vvy4d6pdlpj8submgtjlb3ehv8ox30cbema9ighrd4m3cckw49jfocqglb0ymgkk2l57knpks4gto2xqcmqnnsw1chl0ewrpd3p",archaeologist:"pk2dzknuoilikyfvbpv4569egabbujm03nk9gs05x\
t4cix4ej9b4p4cwk73lfy88tdbpod668jbn4bs47xp8kekzymrqdiw6bmh3hv5whjhwl1gp1ep",dig:"23ro2frr4abpo9z1opfvwdu0d2w6rsc9q4ssvno0r8dumksh9gd75y2vcqbgf6cuoc0w65y21eeb9lcahrfad8p8mh61duix2wv4xmyj0q0fzlf888yp665\
8s70xtgxlbj4w6t4rpqk5aqfmxajb5a1wr6ocfi69lkilvghkvwy43rkr6t9nrz85gv23rxt8uhj1av89gvp12r3yapztjgwmnjsbjng0od87367qdfsfoz2tldk4fk73e14b2izwfzineidn6jvifs18nw1blxuflxali4hpw4s468s6k9s1j057dnrfkpg2s6g7wfa\
eyl6pe4cazphsoi7f4vzhgbww7y2w4kqyxyaommjpsfy5yuum37lscllr3cj3lfcxjys6ms380io92k5mvs3p3gan5kelu3292aquc48d4kud5c02876pf2mdgillkty52fzax9p7smvenzov9pk5nfzc64rra77ltrsdma4a3vtayo5lejqni0q20ljo7on7hf0",base:"\
xiu52k0yhvrfqhe8aohkwwb7kngdfi8x6tidgd4oionrzhcbz7m9qu6wk67mzwqf7jcjevt4y9onz5sd2cctg3jaytnqyn2m9oqm666frgou39w1c0dsodxz",baseResult:"ff2hinff94dr1wxayei18729v64qz33g2egei5q9j5xecbyovc0ghn3xg38xvnpe4e\
p51cg2mxlmfv5aqv1nlws2ygghfiaowonzcgskg5hfq12g54l1bkd8mwiw8uuvw9dl5mtdi0bvhd6mvudcaf3y2bdx2vd340d8xmsm4m6dvf6sh1s5bi2c3z8jcaisfokwdzguw6osh6s5a824xrjousaegkz8ervdsezkegt9338lqydlccyxddk5wkyyr7o4hzztgc\
dzhtq5yfyuw3uezh71kf5p28sz39pugupdzwc315m8eojykxqxclnmfmau6yjekk1h179zk3algudkt1ahq167sxn386lp1bcav74ad48n2vgcp27p",core:"1m89hit0c1c5ebf0fv7lerqe2iaq91cg1m1cb0bu4vxho5xucawx24lygk4g52yvinr7n3sbr44qqf\
fkatbm6lgebeoucm4s5jzxeyvoksl03vsrybxvjhv5bae21zo3wt",coreResult:"7xsqgnj3q5slb48hl1c44deq2a66o5rrbmgeexr616ax6hp2bagblp6j63jog0rkhb9b1uutoko45ron4nycuvmk02hkocr3f0lx8me2s0xskboka7yblgh3iyz0e9aq3bdono\
nxy6a4yjjavs82k14op206z5ggkiss9yw721p6cz68oozyu269jprjg7aq2b83hw3ran323l6xaox9zcd5omexdyx55ivf4vqxv83flakwmvn8d5u410jjfzjabjdanc984sd5sf52fz2jwt7rj1osvzpnoez7kno9s04kahlcnl3xi95b274gdav1a1o189mratd5q2\
h7dvqtqkgtbko1te7jsraqf4do5rabkthv2i4llo514i7nvh22xbuey0ejx02qa9t11j3ft0uicxvaq4d0urzo4oo6ishk0o11bm8nsxznlbjk2qy6n3oh3dbeqcet8tr8p75ezbmn9vxq91usuj7c1vbmcr3kh613bl29mkq6pdayq26eoqrthrpdgof1733js49pkr\
aal1ira4p6dhxx7cmgvhao9mezf8wgd0k4z0x3b88oh7k5pgbp1t9698euqzo2h3m15b84seeyujwxy0g86cqsj2jm08oi1ncrsb2sh98d2jqvcyuo38p3o1hn7z2o1icldgwd7r04dlvysap9edpr1onptxah5mjbz9i33cj9fhc14rb6ews7d9cli3vj35jp0cts34\
msm9qwt3sb8pqpav7buap9kk71bdhdyut5nmul60lm0fv7kgwudbk7iptqfgb96bgrhtk7128w3cx9q1gg8uk8xtth2b6o87nvw0zzsj3v4iyuxe3n0tanw7z71fbxlkxjpg79yqu155nikdgcclxd9vm624wfubmbotup2ynnm",discord:"qihm3q7ybz5f6s8irz\
q9oili2s3o41a4ir2og14qupyympe5jk2o2ddp2v5c5bomi6ouaie68uylzvl00fgg143pfxz47ib2e3k245epfskre6advg68efsna9m1qlt1nxur1ivdi3521oq62fu4ebv317oyaepyi7q7glo9s7z8z7m71vf21c7kr2brh7hziywotklmftamivvhvbfyslk2nn\
7ja3i1drex1pllw31bjmi65jmym0obmh",captures:"fph2477ne3631zabley8zhpn8ecp7a854vjqhoed0ctburez38nz15is6qqfp91h9",capture:"fobxvj9wvr1gurzve9jn0tq98wlcvp8tm0bhek5pu3zept6tnadilke0b7wo29yci3il3iih715zrfcm\
i5f4oadnk1fbo1vg7to5kbty5go32axyj7j0livpzqcktz37uc2vlkdc5ssu9inb881wyxdjup6o6ppi1k3ub8emnohzj3omdt5eprurl",captureOff:"3ydv9ee2kg771i87nhl0tamzjiqcml1fr8doef89psn3cxi4w3agcszspsxutvlcgb85zfhtwscy9abeb\
o1az5y4evdyk7zpovrnvyby27lr0w2wbq2vv9fm",stationFleet:"jkv7j36ssm3lotpp6lqpmyeuj7bjcodev3b8l9hxr86jtp91rnlxdkwqssbjbjddk8lbwggua7e3hfkn7kn6nkzzy4q2nnl2k36t65vdp0fsn6w0tm8eroi876ziq",pirateKing:"je6fru\
66nbu67k9t3i0aid7gn08awsvqqs9km9n8c0ryin2rfcexhf2sn445tiw5e0cfk08fvmbksn3dzv739asywbr29p30h4k1f3k4coqynr0oi2z07c2h24bpyjbnhiqf51pxvcpgp6c2824volorvlkl05webrcn88tac6a38hvsr15ra088xb73yob3exwi5zzaulqogb\
pc189bjhnubp9wzzo0n7m9fsnytpjm8n2zubqxn95i9cxz2e34v4dcj1vd46v5zndn48cioq2if5rixsqs6978ok5etoto0dvpg24dw79djk75cgxfzdde7xj7njfu9g8851ec23110l1qh25q97wtlpnzf0acwpz3ip9uv3jr9zz002biej44vzdkdsoxbdnfkmrxh2\
2s6v0j5y1dqidpsesi2gty4tops5ak3z1r5lvyg2hgm8zncmyaoehbedhlarffi5uuf8fmmqach9mv5078wp6w5bb4h27h1780v1ke2nvh4d0o6ixyylabrlfrp5sey5s1ngujnj2y313e91zzo4uqawgn5lqs3eqvra39tdu54aolrm4ms681r3e95zzsdc9x0ru4ms\
r244as0pwuz717dgq6bn2e2qkmp7vgsc3b1jw1547qtj3k10vkrhtfdxyiyksnuc9vsxj04g7jxex53xw8ie8jqqnd5zlty32uzw2lzicj4d0ffdr8ct8h07hzuihic3n3f9y6k67yytmhvy3nxunvjqnou3g0hj0pol4ko0gqoj388l5t2dm0l52eurd6756rigjjgy\
fizcx9mr6hftam8q5t97crbzp6ko3hwjq9cpbmxi5amao3u66xk9im7twytocvlvmnuqp40od501u9fbu5qb2zrxib7ngptkdovqnzdvq8ayg8eqh9brg5kt1qgvwj42ad3c29ms3t6kjs1fmwvijv8cehnnntqrq9d2bc1ablhtklq4snnxhx2yz5d4t1va96aumeyr\
y7tij7rinzp0hraho4qobui34stkq7x4rf5u1omf3b0cixp5r31ydnlsatjqtwp8e21ufyqfu9g8fgnhuoiswp4qmunprzp950g345kzkryi7djgw8yxp4nhbezum94q01kfn1gqxuyx0ok9ybfecpy0u1lziuqy56hg9wfd3kstammpxukfzur9qoy0gbdkic47zk66\
tgd5prsuh0mxhyd6nfkazdrt5ja0xniamiy9n19xl17b8tkwqszwh6225m2pxnlvcdn68g6liddv1nlpcnu6lsbkw93xnhp32fq9puqx9lnmgvo25g1rwyr2kh3cnwpdl2icy4zrqhmdrs8jyruvp8x20hkl80fqlbpxbh9ae4w5kvwl3lh0o61jg40z0r74kym7e0im\
sq8dlf7xcybt9nv0rpet7m2aim6xrnil966z5l4w9ld8xren23u7j5zgec0ft52otd1gw5ck3ruqm0ha2lrzkc35a4r4be8v1z0okaax9lj5xv22f5em2esibkbmllcp1btoze3yvifpys237sf8gj2j07i6kd1nbsgq92n65embgnqpbaknqjhzf1sp2irh70cf0pi7\
vvocsm5t9zzur3j3rzz2btdlm0535gkdpuusm6738rt8kx864jv4eggxy9qwhppg5e76tgtwghmfr2c6u0f1v8e2cdyqlx1u7482e9nx5v3u418k81j33so0agin1sak8v34kcpvbpgt7u8g3g5wsjxbi76i4j87j4r754p92qfv9etq3dxebd9wjpqsfhtz85fovn0w\
wzarfw1gbk0y3umdr1mx17zo18iuce6t3x14ut4swjwmag5lzc1g5svgv2udgnndumhp4470mwtwfgr5rwnyx74a9zn8la0cwoifox6yhu14ubx49ub0wr7uf34oerqtrrqnfxa4u1ws43dahnv9dn8dac5g6t5f7hc5b2pp6lxmik2yjcx3oa02a3if16syflafsk8t\
jmf1fcffeisvlhc7dc8krjehg32viusuf11k7rsiz24l08l8rwzx264lffpnp73ezpm4lwjolzfofac3iprbipbg654szqa3w2gd9zncqnchkg9irf8rnqfuqjtb1amsyy8tonov5ict9yibz2dm36xkzltqfbzdmhvqb0iar1gq99okaghtrfdygvd6a9j8ktm57p6m\
v2g5fkk8gpr2cjemg74dmgb6wscomc9ofb64jxgulnjjuywopui9qzp5suyuqhgg0svy9ux9o51yw5k8ofg1n4sfktsmx8b2nzqf70xz193ui6xg1ygs2x51xh36inw8tka3vkkjv3wym0hf53mee2gtu4adld6531eci7xxzeyjn30kd2flmq9im5jqte96kfeqac8m\
15ui5w9ih41xv3l0aqiwhd60ig0dexz1wkkcpmiahjzmsg9jn00yfdszr4e7rf8olikk3kc2dcnqk6e6pntg",capital:"tlnq4fbmwo4hrh1s1ninvlmsyqtv9guoci7s2igpqyaclmc2i275ihyr4gr3ijmnau9evfy1jqtrh1ozdtvin4a8m1pkocmno09ogh8f7\
7xjn5ajq38m5g9a5zykereoujhv1flcbmqtpdwu6dh946gattk8qigt204c4r1epbf1egu7zb9g197gjyitbk7o2qk1egi64wz4hfl1ubin4e1uav06reu03efbgumz9flzdjeana1n5dsffswfv34hw7kxc4p8hif86mztkq975zv8iilstlyh0p2gjb8shgcxa80wg\
cj2l712k57099c0ptdxkdzg15icuhjtgvzc1zlb88terju4ysib6bf3l3p4iaiek39rh2e30n2byp465fohvt9k1cvhdvx6g4ulzylkrrfg99puzc5l76vnk1yslglienx9nljw0g13nrk01l8yxf3zk2c72wd2metzxgjobpq0iip34g2lok5i5ur55i9dq0zyinapn\
lwmsuhhwvv4nou50c4t6og0givpelcbtvvothqbi4rqw1fggev7xhge2vspy1gyig926y24nrczn8i4r4ptou5s8zri5ojg82ji7b12ek8fo4as1v4yd8halr7gyp4vrht",anchors:"779fs3vllek3ni5bppynaz23q7nl3cr7e2vg705vokjhkb88udya6133umv\
ucjmyexlp8jcob4vcht8e5o3czfc9wvx6noss271nbyuj2qh89kwn21gjeu4xo1ifa",ranks:"wpj4e06ggcz3uih10m4x8gnfj2b8akhihjjvggl03yxa8shp7flxzy3701qanbzdcawvfreh1vfsid7tmnasvwt7xd2ddadh31ref8g2sahx9rg8g0kjl98f6uns5\
8xv8mcszi57pn451pwb21lziomir1vxlwowg95dpc7lj9avolt2h45fo76lzwie24be1ccw7fvz04jwziq7fk08xil6s36vop5l069j2s6y7e8",mentors:"h5jsvx926dg2krfqbfsjvahpzn4gcmd65atm6zv1aoedqbmyx9ptm8tlbkku7ez7ynpdmja4yauyvtu\
wte4ctu448g5gjn8qvngg5s790ln8fk2kdsaa6qsbomvty",truce:"1qzyshvp8zmy5q5o3wzi102qxzoneeepv8kidmqp0c2h6on4lzpssgkctk3j9zhil9vcpspnw8duyqhr9jqnt9x0u0zn3qej1jfo40mconswno5ng2duclpi4ltnd3k9xhvranf5fa7ca69hr\
fdyea9yys7nn84msk63ujj70unr2uy6a8jzjy6ytkbbov6y099864yfso4os15upvgahnf7kw0j2gm5loqo656q96qezpj4y1wegjwf0i"};var PATTERNS={invites:"Запрошення в альянс: [*] *\nЗаявка в альянс: [*] *\nЗаявка в альянс схв\
алена: [*] *\n联盟邀请：[*] *\n联盟申请：[*] *\n联盟申请通过：[*] *\nİttifak Daveti: [*] *\nİttifak Başvurusu: [*] *\nİttifak Başvurusu Kabul Edildi: [*] *\nAllians-inbjudan: [*] *\nAllians-ansökan: [*] *\nAllians-ansökan acce\
pterad: [*] *\nPoziv u savez: [*] *\nPrijava za savez: [*] *\nPrijava za savez prihvaćena: [*] *\nPovabilo v zavezništvo: [*] *\nPrijava v zavezništvo: [*] *\nPrijava v zavezništvo sprejeta: [*] *\nPozvánka \
do aliancie: [*] *\nŽiadosť o vstup do aliancie: [*] *\nŽiadosť o vstup prijatá: [*] *\nInvitație în alianță: [*] *\nCerere în alianță: [*] *\nCerere în alianță acceptată: [*] *\nПриглашение в альянс: [*] *\
\nЗаявка в альянс одобрена: [*] *\nConvite de Aliança: [*] *\nCandidatura de Aliança: [*] *\nCandidatura de Aliança Aceite: [*] *\nCandidatura de Aliança Aceita: [*] *\nZaproszenie do sojuszu: [*] *\nWniosek\
 do sojuszu: [*] *\nWniosek do sojuszu zaakceptowany: [*] *\nAllianseinnbydelse: [*] *\nAlliansesøknad: [*] *\nAlliansesøknad godtatt: [*] *\nInvito di alleanza: [*] *\nCandidatura di alleanza: [*] *\nCandid\
atura di alleanza accettata: [*] *\nAlliantie-uitnodiging: [*] *\nAlliantieaanvraag: [*] *\nAlliantieaanvraag geaccepteerd: [*] *\nSzövetségi meghívó: [*] *\nSzövetségi jelentkezés: [*] *\nSzövetségi jelent\
kezés elfogadva: [*] *\nPrijava u savez: [*] *\nPrijava u savez prihvaćena: [*] *\nInvitation d'alliance : [*] *\nCandidature d'alliance : [*] *\nCandidature d'alliance acceptée : [*] *\nLiittokutsu: [*] *\n\
Liittohakemus: [*] *\nLiittohakemus hyväksytty: [*] *\nInvitación de alianza: [*] *\nSolicitud de alianza: [*] *\nSolicitud de alianza aceptada: [*] *\nAlliance Invite: [*] *\nAlliance Application: [*] *\nAl\
liance Application Accepted: [*] *\nAllianz-Einladung: [*] *\nAllianz-Bewerbung: [*] *\nAllianz-Bewerbung angenommen: [*] *\nΠρόσκληση συμμαχίας: [*] *\nΑίτηση συμμαχίας: [*] *\nΑίτηση συμμαχίας έγινε δεκτή\
: [*] *\nAlliance-invitation: [*] *\nAlliance-ansøgning: [*] *\nAlliance-ansøgning accepteret: [*] *\nPozvánka do aliance: [*] *\nŽádost o vstup do aliance: [*] *\nŽádost o vstup přijata: [*] *\nПокана за ал\
ианс: [*] *\nКандидатура за алианс: [*] *\nКандидатура за алианс приета: [*] *",alliance:"Набір призупинено: [*] *\n招募已暂停：[*] *\nÜye alımı duraklatıldı: [\
*] *\nRekryteringen pausad: [*] *\nRegrutovanje pauzirano: [*] *\nVpis začasno ustavljen: [*] *\nNábor pozastavený: [*] *\nRecrutare în pauză: [*] *\nНабор приостановлен: [*] *\nRecrutamento em pausa: [*] *\n\
Recrutamento pausado: [*] *\nRekrutacja wstrzymana: [*] *\nRekruttering satt på pause: [*] *\nReclutamento in pausa: [*] *\nRekrutering gepauzeerd: [*] *\nToborzás szüneteltetve: [*] *\nRegrutiranje pauzira\
no: [*] *\nRecrutement en pause : [*] *\nRekrytointi keskeytetty: [*] *\nReclutamiento en pausa: [*] *\nRecruiting paused: [*] *\nRekrutierung pausiert: [*] *\nΗ στρατολόγηση ανεστάλη: [*] *\nRekruttering sa\
t på pause: [*] *\nNábor pozastaven: [*] *\nНаборът е спрян: [*] *",arc:"[*] Оголошено проект Arc\n[*] Проект Arc запущено\n[*] Проект Arc скасовано\n[*] Проект Arc завершено\n[*] Оновлення\
 Arc\nПроєкт стоїть: *\n[*] Arc 项目已宣布\n[*] Arc 项目已启动\n[*] Arc 项目已取消\n[*] Arc 项目已完成\n[*] Arc 更新\n研究项目已停止：*\n[*] Arc projesi duyuruldu\n[*] Arc projesi başlatıldı\n[*] Arc projesi iptal edildi\n[*] Arc projesi tam\
amlandı\n[*] Arc güncellemesi\nAraştırma projesi durdu: *\n[*] Arc-projekt tillkännagivet\n[*] Arc-projekt startat\n[*] Arc-projekt avbrutet\n[*] Arc-projekt avslutat\n[*] Arc-uppdatering\nForskningsprojekt s\
tår still: *\n[*] Najavljen projekat Arc\n[*] Arc projekat pokrenut\n[*] Arc projekat otkazan\n[*] Arc projekat završen\n[*] Arc ažuriranje\nIstraživački projekat stoji: *\n[*] Najavljen projekt Arc\n[*] Arc \
projekt zagnan\n[*] Arc projekt preklican\n[*] Arc projekt zaključen\n[*] Posodobitev Arc\nRaziskovalni projekt stoji: *\n[*] Oznámený projekt Arc\n[*] Projekt Arc spustený\n[*] Projekt Arc zrušený\n[*] Proje\
kt Arc dokončený\n[*] Aktualizácia Arc\nVýskumný projekt stojí: *\n[*] Proiect Arc anunțat\n[*] Proiect Arc pornit\n[*] Proiect Arc anulat\n[*] Proiect Arc completat\n[*] Actualizare Arc\nProiect de cercetare\
 oprit: *\n[*] Объявлен проект Arc\n[*] Проект Arc запущен\n[*] Проект Arc отменён\n[*] Проект Arc завершён\n[*] Обновление Arc\nПроект стоит: *\n[*] Projecto Arc anunciado\n[*] Projecto Arc iniciado\n[*] Proj\
ecto Arc cancelado\n[*] Projecto Arc concluído\n[*] Actualização Arc\nProjeto de investigação parado: *\n[*] Projeto Arc anunciado\n[*] Projeto Arc iniciado\n[*] Projeto Arc cancelado\n[*] Projeto Arc conclu\
ído\n[*] Atualização Arc\nProjeto de pesquisa parado: *\n[*] Ogłoszono projekt Arc\n[*] Projekt Arc rozpoczęty\n[*] Projekt Arc anulowany\n[*] Projekt Arc ukończony\n[*] Aktualizacja Arc\nProjekt badawczy sto\
i: *\n[*] Arc-prosjekt kunngjort\n[*] Arc-prosjekt startet\n[*] Arc-prosjekt avbrutt\n[*] Arc-prosjekt fullført\n[*] Arc-oppdatering\nForskningsprosjekt står stille: *\n[*] Progetto Arc annunciato\n[*] Proget\
to Arc avviato\n[*] Progetto Arc annullato\n[*] Progetto Arc completato\n[*] Aggiornamento Arc\nProgetto di ricerca fermo: *\n[*] Arc-project aangekondigd\n[*] Arc-project gestart\n[*] Arc-project geannuleer\
d\n[*] Arc-project voltooid\n[*] Arc-update\nOnderzoeksproject staat stil: *\n[*] Arc-projektet bejelentettek\n[*] Arc-projekt elindult\n[*] Arc-projekt megszakítva\n[*] Arc-projekt befejezve\n[*] Arc-frissít\
és\nKutatási projekt áll: *\n[*] Arc projekt započet\n[*] Arc projekt otkazan\n[*] Arc projekt dovršen\nIstraživački projekt stoji: *\n[*] Projet Arc annoncé\n[*] Projet Arc lancé\n[*] Projet Arc annulé\n[*] P\
rojet Arc terminé\n[*] Mise à jour Arc\nProjet de recherche à l’arrêt : *\n[*] Arc-projekti ilmoitettu\n[*] Arc-projekti käynnistetty\n[*] Arc-projekti peruutettu\n[*] Arc-projekti valmis\n[*] Arc-päivitys\nT\
utkimusprojekti seisoo: *\n[*] Proyecto Arc anunciado\n[*] Proyecto Arc iniciado\n[*] Proyecto Arc cancelado\n[*] Proyecto Arc completado\n[*] Actualización de Arc\nProyecto de investigación detenido: *\n[*]\
 Arc project announced\n[*] Arc project started\n[*] Arc project cancelled\n[*] Arc project completed\n[*] Arc update\nResearch project stopped: *\n[*] Arc-Projekt angekündigt\n[*] Arc-Projekt gestartet\n[*] \
Arc-Projekt abgebrochen\n[*] Arc-Projekt abgeschlossen\n[*] Arc-Aktualisierung\nForschungsprojekt steht: *\n[*] Ανακοινώθηκε το έργο Arc\n[*] Ξεκίνησε το έργο Arc\n[*] Το έργο Arc ακυρώθηκε\n[*] Το έργο Arc \
ολοκληρώθηκε\n[*] Ενημέρωση Arc\nΤο ερευνητικό έργο σταμάτησε: *\n[*] Arc-projekt annonceret\n[*] Arc-projekt startet\n[*] Arc-projekt annulleret\n[*] Arc-projekt færdigt\n[*] Arc-opdatering\nForskningsprojek\
t står stille: *\n[*] Oznámen projekt Arc\n[*] Projekt Arc zahájen\n[*] Projekt Arc zrušen\n[*] Projekt Arc dokončen\n[*] Aktualizace Arc\nVýzkumný projekt stojí: *\n[*] Обявен проект Arc\n[*] Стартира проект\
 Arc\n[*] Проектът Arc отменен\n[*] Проектът Arc завършен\n[*] Актуализация на Arc\nИзследователският проект спря: *",overcrowding:"\
Перенаселення на *\n* 出现人口过载\n* üzerinde aşırı kalabalık\nTrångboddhet på *\nPrenatrpanost na *\nPrenaseljenost na *\nPreľudnenie na *\nSupraaglomerare pe *\nПеренаселение на *\nSobrepovoamento em *\nSuperpopul\
ação em *\nPrzeludnienie na *\nOverbefolkning på *\nSovraffollamento su *\nOverbevolking op *\nTúlnépesedés a(z) * bolygón\nPrenapučenost na *\nSurpopulation sur *\nYlitäysiä asukkaita *-planeetalla\nSobrepobl\
ación en *\nOvercrowding on *\nÜberbevölkerung auf *\nΥπερπληθυσμός στον/στην *\nPřelidnění na *\nПренаселеност на *",population:"Звіт про перевезення населен\
ня: *\n人口转运报告：*\nNüfus Transfer Raporu: *\nRapport om befolkningsöverföring: *\nIzveštaj o prenosu stanovništva: *\nPoročilo o prenosu prebivalstva: *\nHlásenie o presune populácie: *\nRaport transfer popula\
ție: *\nОтчёт о перевозке населения: *\nRelatório de transferência de população: *\nRaport transferu populacji: *\nRapport om befolkningsoverføring: *\nRapporto trasferimento popolazione: *\nBevolkingstrans\
ferrapport: *\nNépességszállítási jelentés: *\nIzvješće o prijenosu populacije: *\nRapport de transfert de population : *\nVäestönsiirtoraportti: *\nInforme de traslado de población: *\nPopulation Transfer \
Report: *\nBevölkerungstransfer-Bericht: *\nΑναφορά μεταφοράς πληθυσμού: *\nRapport om befolkningsoverførsel: *\nHlášení o přesunu populace: *\nДоклад за превоз на население: *",
personal:"Ви розірвали * з *\n* розірвав(-ла) ваш *\n你打破了与 * 的*\n* 打破了你的*\n* ile aranızdaki * sizin saldırınızla bozuldu\n* saldırdı: aranızdaki * bozuldu\nDu bröt din * med *\n* bröt din *\nPrekršili ste * s\
a *\n* prekršio je vaš *\nPrekršili ste * z *\n* je prekršil vaš *\nPorušili ste * s *\n* porušil váš *\nAți rupt * cu *\n* a rupt *\nВы разорвали * с *\n* разорвал(а) ваш *\nQuebrou o acordo com *: *\n* quebrou\
 o acordo consigo: *\nVocê rompeu o acordo com *: *\n* rompeu o acordo com você: *\nZerwałeś swój * z *\n* zerwał twój *\nDu brøt *-en din med *\n* brøt *-en din\nHai infranto il patto con * (*)\n* ha infrant\
o il tuo patto (*)\nU heeft uw * met * verbroken\n* heeft uw * verbroken\nMegszegted a(z) * játékossal kötött egyezményt: *\n* megszegte a veled kötött egyezményt: *\nPrekršili ste * s *\nVous avez rompu vo\
tre * avec *\n* a rompu votre *\nRikoit *-sopimuksen * kanssa\n* rikkoi *-sopimuksesi\nRompiste tu * con *\n* rompió tu *\nYou broke your * with *\n* broke your *\nDu hast deinen Pakt mit * gebrochen (*)\n* ha\
t deinen Pakt gebrochen (*)\nΈσπασες τη(ν) * με *\nΟ/Η * έσπασε τη(ν) * σου\nDu brød din * med *\n* brød din *\nPorušil jste dohodu (*) s *\n* porušil vaši dohodu (*)\nНарушихте *-а с *\n* наруши *-а ви",
baseResult:"Базу Генезису захоплено: *\n已攻占创世基地：*\nGenesis üssü ele geçirildi: *\nGenesis-bas intagen: *\nGenesis baza zauzeta: *\nBaza Genesis zavzeta: *\nZákladňa Genesis dobytá: *\nBază Genesis cucerită: \
*\nБаза Генезиса взята: *\nBase Génesis tomada: *\nBase Gênesis tomada: *\nBaza Genesis zdobyta: *\nGenesis-base inntatt: *\nBase Genesis conquistata: *\nGenesis-basis ingenomen: *\nGenesis bázis bevéve: *\nBa\
se Genesis prise : *\nGenesis-tukikohta vallattu: *\nGenesis base taken: *\nGenesis-Basis erobert: *\nΗ βάση Genesis κατελήφθη: *\nGenesis-base indtaget: *\nZákladna Genesis dobyta: *\nБазата на Генезис е пр\
евзета: *",captures:"Захоплення наших станцій: *\n我方正被占领的空间站：*\nEle geçirilmekte olan istasyonlarımız: *\nНаши станции под захватом: *\nAs nossas estações em captura: *\nNossas estações em captura: *\
\nNasze przejmowane stacje: *\nLe nostre stazioni in fase di conquista: *\nElfoglalás alatt álló állomásaink: *\nNos stations en cours de capture : *\nNuestras estaciones bajo captura: *\nOur stations under\
 capture: *\nUnsere Stationen unter Eroberung: *\nNaše stanice v obsazování: *",pirateKing:"Оголошений збір: *\nЗапрошення до спільного страйку: *\nЗбір скасовано: *\nМенше години до страйку на *\n15 х\
вилин або менше до удару на *\nПеремога: *\nБойова розсилка: *\nПіратський штаб переможений: *\n集合宣布：*\n联合进攻邀请：*\n聚会取消：*\n距离 * 进攻还有不到一小时\n距离 * 进攻还有 15 分钟或更短时间\n胜利：*\n战斗调度：*\n击败海盗总部：*\nToplantı duyuruldu: *\nOrtak \
saldırı daveti: *\nToplantı iptal edildi: *\n* saldırıine bir saatten az kaldı\n*'deki saldırıya 15 dakika veya daha az kaldı\nZafer: *\nSavaş gönderimi: *\nKorsan karargahı mağlup edildi: *\nSammankomst til\
lkännagav: *\nInbjudan till gemensam anfall: *\nSammankomst inställd: *\nMindre än en timme till anfallet på *\n15 minuter eller mindre till anfallet på *\nSeger: *\nStridsutskick: *\nPiratens högkvarter bes\
egrade: *\nNajavljen skup: *\nPoziv na zajednički napad: *\nSkup otkazan: *\nManje od sat vremena do napada na *\n15 minuta ili manje do napada na *\nPobeda: *\nBorbena depeša: *\nGusarski štab poražen: *\nNap\
ovedano zbiranje: *\nVabilo na skupno napad: *\nZbor odpovedan: *\nManj kot ena ura do udarca na *\n15 minut ali manj do udarca na *\nZmaga: *\nBojno sporočilo: *\nPiratski štab poražen: *\nOhlásené zhromažde\
nie: *\nPozvánka na spoločný útok: *\nZhromaždenie zrušené: *\nMenej ako hodinu do útoku na *\n15 minút alebo menej do úderu na *\nVíťazstvo: *\nBojové odoslanie: *\nPorazené veliteľstvo pirátov: *\nAdunare a\
nunțată: *\nInvitație la atac comună: *\nAdunare anulată: *\nMai puțin de o oră până la greva de pe *\n15 minute sau mai puțin până la lovitura de pe *\nVictorie: *\nTrimiterea bătăliei: *\nCartierul general\
 al piraților învins: *\nОбъявлен сбор: *\nПриглашение на совместный удар: *\nСбор отменён: *\nДо удара по цели «*»: меньше часа\nДо удара по цели «*»: не больше 15 минут\nПобеда: *\nДонесение о бое: *\nРазгр\
ом штаба: *\nReunião anunciada: *\nConvite de ataque conjunta: *\nReunião cancelada: *\nMenos de uma hora até ao ataque em *\n15 minutos ou menos até ao ataque em *\nVitória: *\nDespacho de batalha: *\nSede p\
irata derrotada: *\nMenos de uma hora até o ataque em *\n15 minutos ou menos até o ataque em *\nOgłoszono zgromadzenie: *\nZaproszenie do wspólnego ataku: *\nSpotkanie odwołane: *\nNiecała godzina do ataku \
na *\n15 minut lub mniej do uderzenia na *\nZwycięstwo: *\nKomunikat bojowy: *\nPokonana kwatera główna piratów: *\nSamling annonsert: *\nFelles angrepeinvitasjon: *\nSamling avlyst: *\nMindre enn én time til\
 angrepet på *\n15 minutter eller mindre til angrepet på *\nSeier: *\nKamputsendelse: *\nPirathovedkvarter beseiret: *\nAnnunciato il raduno: *\nInvito all’attacco congiunto: *\nRaduno annullato: *\nMeno di u\
n'ora all’attacco su *\nMancano 15 minuti o meno all’attacco su *\nVittoria: *\nInvio di battaglia: *\nQuartier generale dei pirati sconfitto: *\nBijeenkomst aangekondigd: *\nUitnodiging voor gezamenlijke a\
anval: *\nBijeenkomst geannuleerd: *\nMinder dan een uur tot de aanval op *\n15 minuten of minder tot de aanval op *\nOverwinning: *\nGevechtsverzending: *\nPiratenhoofdkwartier verslagen: *\nAz összejövetel\
 bejelentette: *\nKözös támadásfelhívás: *\nGyülekező lemondva: *\nKevesebb mint egy óra a * támadásig\n15 perc vagy kevesebb a * támadásig\nGyőzelem: *\nCsataküldés: *\nA kalózok főhadiszállása legyőzte: *\n\
Najavljeno okupljanje: *\nOkupljanje otkazano: *\nManje od jednog sata do udara na *\n15 minuta ili manje do udarca na *\nPobjeda: *\nBojna poruka: *\nPiratski stožer poražen: *\nRassemblement annoncé : *\nIn\
vitation à l’attaque commune : *\nRassemblement annulé : *\nMoins d'une heure avant l’attaque sur *\n15 minutes ou moins avant l’attaque sur *\nVictoire : *\nEnvoi de combat : *\nQuartier général des pirate\
s vaincu : *\nIlmoitettu kokoontuminen: *\nYhteishyökkäyskutsu: *\nKokoontuminen peruttu: *\nAlle tunti *:n hyökkäykseen\n15 minuuttia tai vähemmän, kunnes *-isku alkaa\nVoitto: *\nTaistelun lähetys: *\nMerir\
osvojen päämaja voitettu: *\nReunión anunciada: *\nInvitación a ataque conjunta: *\nReunión cancelada: *\nMenos de una hora para el ataque de *\nFaltan 15 minutos o menos para el ataque de *\nVictoria: *\nDe\
spacho de batalla: *\nCuartel general pirata derrotado: *\nGathering announced: *\nJoint strike invitation: *\nGathering cancelled: *\nLess than one hour until the strike on *\n15 minutes or less until the \
strike on *\nVictory: *\nBattle dispatch: *\nPirate headquarters defeated: *\nVersammlung angekündigt: *\nGemeinsame Angriff-Einladung: *\nVersammlung abgesagt: *\nWeniger als eine Stunde bis zum Angriff auf\
 *\n15 Minuten oder weniger bis zum Angriff auf *\nSieg: *\nGefechtsversand: *\nPiratenhauptquartier besiegt: *\nΑνακοινώθηκε η συγκέντρωση: *\nΠρόσκληση κοινής επίθεσης: *\nΗ συγκέντρωση ακυρώθηκε: *\nΛιγότε\
ρο από μία ώρα μέχρι την επίθεση στο *\n15 λεπτά ή λιγότερο μέχρι την επίθεση στο *\nΝίκη: *\nΑποστολή μάχης: *\nΗττήθηκε το αρχηγείο πειρατών: *\nIndsamling annonceret: *\nInvitation til fælles angreb: *\nS\
amling aflyst: *\nMindre end en time til angrebet på *\n15 minutter eller mindre, indtil angrebet på *\nSejr: *\nKampudsendelse: *\nPirathovedkvarteret besejret: *\nOhlášeno shromáždění: *\nPozvánka na spole\
čnou stávku: *\nShromáždění zrušeno: *\nMéně než hodinu do úderu na *\n15 minut nebo méně do úderu na *\nVítězství: *\nBitevní odeslání: *\nPoražené velitelství pirátů: *\nОбявено събиране: *\nПокана за съвме\
стна атака: *\nСъбирането е отменено: *\nПо-малко от час до удара на *\n15 минути или по-малко до удара на *\nБойно изпращане: *\nПиратският щаб е победен: *"};
var TEXTS={module:"Отримано модуль Флагмана: * (#). Він доступний у розділі «Флагман» > «Огляд».\n已获得旗舰模块：*（#）。可在“旗舰 > 概览”中查看。\nAmiral gemisi modülü elde edildi: * (#). Amiral gemisi > Genel Bakış bölüm\
ünde kullanılabilir.\nKommandoskeppsmodul hittad: * (#). Den finns under Flaggskepp > Översikt.\nPronađen modul komandnog broda: * (#). Dostupan je u Zastavnom brodu > Pregled.\nPridobljen modul poveljni\
ške ladje: * (#). Na voljo je v Zastavni ladji > Pregled.\nZískaný modul veliteľskej lode: * (#). Je dostupný v sekcii Vlajková loď > Prehľad.\nModul pentru nava de comandă recuperat: * (#). Este dispon\
ibil în Nava amiral > Prezentare generală.\nПолучен модуль Флагмана: * (#). Он доступен в разделе «Флагман» > «Обзор».\nMódulo da Nave capitânia recuperado: * (#). Está disponível em Nave capitânia > Vi\
são geral.\nZdobyto moduł Okrętu flagowego: * (#). Jest dostępny w Okręcie flagowym > Przegląd.\nKommandoskipsmodul funnet: * (#). Den er tilgjengelig under Flaggskip > Oversikt.\nModulo dell’Ammiraglia \
recuperato: * (#). È disponibile in Ammiraglia > Panoramica.\nCommandoschipmodule geborgen: * (#). Deze is beschikbaar onder Vlaggenschip > Overzicht.\nZászlóshajó-modul megszerezve: * (#). Elérhető a Z\
ászlóshajó > Áttekintés alatt.\nPronađen modul zapovjednog broda: * (#). Dostupan je u Zastavnom brodu > Pregled.\nModule de vaisseau amiral récupéré : * (#). Il est disponible dans Vaisseau amiral > Vu\
e d’ensemble.\nKomentolaivan moduuli löydetty: * (#). Se on käytettävissä kohdassa Lippulaiva > Yleiskatsaus.\nMódulo del Buque insignia recuperado: * (#). Está disponible en Buque insignia > Resumen.\nF\
lagship module recovered: * (#). It is available in Flagship > Overview.\nNeues # Flaggschiff-Modul geborgen: *. Es ist unter Flaggschiff > Übersicht verfügbar.\nΑνακτήθηκε μονάδα σκάφους διοίκησης: * (\
#). Είναι διαθέσιμη στη Ναυαρχίδα > Επισκόπηση.\nKommandoskibsmodul fundet: * (#). Det er tilgængeligt under Flagskib > Oversigt.\nZískán modul Vlajkové lodi: * (#). Je k dispozici v sekci Vlajková loď \
> Přehled.\nОткрит е модул за командния кораб: * (#). Достъпен е във Флагман > Преглед.",crew:"Найнято члена екіпажу: * (#). Він доступний у розд\
ілі «Флагман» > «Огляд».\n已招募船员：*（#）。可在“旗舰 > 概览”中查看。\nMürettebat üyesi katıldı: * (#). Amiral gemisi > Genel Bakış bölümünde kullanılabilir.\nBesättningsmedlem rekryterad: * (#). Personen finns under Fla\
ggskepp > Översikt.\nRegrutovan je član posade: * (#). Dostupan je u Zastavnom brodu > Pregled.\nPridružen član posadke: * (#). Na voljo je v Zastavni ladji > Pregled.\nPrijatý člen posádky: * (#). Je do\
stupný v sekcii Vlajková loď > Prehľad.\nMembru al echipajului recrutat: * (#). Este disponibil în Nava amiral > Prezentare generală.\nНанят член экипажа: * (#). Он доступен в разделе «Флагман» > «Обзор\
».\nTripulante recrutado: * (#). Está disponível em Nave capitânia > Visão geral.\nZrekrutowano członka załogi: * (#). Jest dostępny w Okręcie flagowym > Przegląd.\nBesetningsmedlem rekruttert: * (#). Pe\
rsonen er tilgjengelig under Flaggskip > Oversikt.\nMembro dell’equipaggio reclutato: * (#). È disponibile in Ammiraglia > Panoramica.\nBemanningslid gerekruteerd: * (#). Deze is beschikbaar onder Vlagg\
enschip > Overzicht.\nLegénységi tag csatlakozott: * (#). Elérhető a Zászlóshajó > Áttekintés alatt.\nRegrutiran član posade: * (#). Dostupan je u Zastavnom brodu > Pregled.\nMembre d’équipage recruté : \
* (#). Il est disponible dans Vaisseau amiral > Vue d’ensemble.\nMiehistön jäsen värvätty: * (#). Hän on käytettävissä kohdassa Lippulaiva > Yleiskatsaus.\nTripulante reclutado: * (#). Está disponible e\
n Buque insignia > Resumen.\nCrew member recruited: * (#). They are available in Flagship > Overview.\nNeues # Besatzungsmitglied rekrutiert: *. Es ist unter Flaggschiff > Übersicht verfügbar.\nΣτρατολογ\
ήθηκε μέλος πληρώματος: * (#). Είναι διαθέσιμο στη Ναυαρχίδα > Επισκόπηση.\nBesætningsmedlem rekrutteret: * (#). Personen er tilgængelig under Flagskib > Oversigt.\nPřijat člen posádky: * (#). Je k disp\
ozici v sekci Vlajková loď > Přehled.\nПрисъедини се член на екипажа: * (#). Достъпен е във Флагман > Преглед.",identified:"Ваша наукова команда і\
дентифікувала # артефакт: *! Він готовий до активації.\n你的研究团队鉴定出一件#遗物：*！它已可激活。\nAraştırma ekibiniz bir # eser tanımladı: *! Aktivasyona hazır.\nDitt forskningsteam har identifierat en # artefakt: *! Den\
 är redo att aktiveras.\nVaš istraživački tim identifikovao je # artefakt: *! Spreman je za aktivaciju.\nVaša raziskovalna ekipa je identificirala # artefakt: *! Pripravljen je za aktivacijo.\nVáš výskum\
ný tím identifikoval # artefakt: *! Je pripravený na aktiváciu.\nEchipa dvs. de cercetare a identificat un artefact #: *! Este gata pentru activare.\nВаша научная команда идентифицировала # артефакт: *!\
 Он готов к активации.\nA sua equipa de investigação identificou um artefacto #: *! Está pronto a ser activado.\nSua equipe de pesquisa identificou um artefato #: *! Ele está pronto para ser ativado.\nTw\
ój zespół badawczy zidentyfikował # artefakt: *. Jest gotowy do aktywacji.\nForskerteamet ditt har identifisert en # artefakt: *! Den er klar for aktivering.\nIl tuo team di ricerca ha identificato un a\
rtefatto #: *! È pronto per essere attivato.\nUw onderzoeksteam heeft een # artefact geïdentificeerd: *! Het is klaar voor activatie.\nKutatócsapatod azonosított egy # artefaktumot: *! Aktiválásra kész.\
\nVaš istraživački tim identificirao je # artefakt: *! Spreman je za aktivaciju.\nVotre équipe de recherche a identifié un artefact # : * ! Il est prêt à être activé.\nTutkimusryhmäsi tunnisti # esineen:\
 *! Se on valmis aktivoitavaksi.\nTu equipo de investigación identificó un artefacto #: *. Ya está listo para activarse.\nYour research team has identified an artifact: * (#)! It is now ready for activa\
tion.\nDein Forschungsteam hat ein # Artefakt identifiziert: *! Es ist nun aktivierungsbereit.\nΗ ερευνητική σου ομάδα ταυτοποίησε ένα # τέχνεργο: *! Είναι έτοιμο για ενεργοποίηση.\nDit forskningshold ha\
r identificeret en # artefakt: *! Den er klar til aktivering.\nVáš výzkumný tým identifikoval # artefakt: *! Je připraven k aktivaci.\nИзследователският ви екип идентифицира # артефакт: *! Готов е за ак\
тивиране."};var TIERS=["common|звичайний|普通|sıradan|vanlig|običan|navadni|bežný|comun|обычный|comum|zwykły|comune|gewoon|közönséges|obični|commun|tavallinen|común|gewöhnliches|κοινό|almindelig\
|běžný|обикновен","rare|рідкісний|稀有|nadir|sällsynt|redak|redki|vzácny|rar|редкий|raro|rzadki|sjelden|zeldzaam|ritka|rijetki|harvinainen|seltenes|σπάνιο|sjælden|vzácný|рядък",
"epic|very rare|епічний|史诗|destansı|episk|epski|epický|эпический|épico|epicki|epico|episch|epikus|épique|eeppinen|episches|επικό|епичен","legendary|легендарний|传说|ef\
sanevi|legendarisk|legendarni|legendárny|legendar|легендарный|lendário|legendarny|leggendario|legendarisch|legendás|légendaire|legendaarinen|legendario|legendäres|θρυλικό|legendární|легендарен"];var TIER_NAMES=[word("Common"),word("Rare"),word("Epic"),word("Legendary")];var TIERED=[{id:"identified",label:word("Artifact identified"),tiers:true},{id:"module",label:word("Flagship module recovere\
d"),tiers:true},{id:"crew",label:word("Crew member recruited"),tiers:true}];var k=(id3,label2)=>({id:id3,label:label2});var KINDS=[[word("Players"),[k("player",word("Player messages"))]],[word("Artifa\
cts and Xenoarchaeology"),[k("recovered",word("Artifact recovered")),k("gift",word("Artifact received from a player")),k("expired",word("Artifact expired")),k("xeno",word("Xeno survey complete")),k("d\
ig",word("Dig results")),k("archaeologist",word("Archaeologist ranks"))]],[word("Mining and outposts"),[k("depleted",word("Asteroid field depleted")),k("adrift",word("Outpost adrift")),k("building",word(
"Outpost construction started")),k("aborted",word("Outpost construction aborted")),k("operational",word("Outpost operational")),k("fields",word("New asteroid fields detected")),k("eruption",word("Reso\
urce eruptions detected"))]],[word("Genesis, expeditions and wormholes"),[k("base",word("Genesis base found")),k("baseResult",word("Genesis base attack results")),k("core",word("Genesis Core signal")),
k("coreResult",word("Genesis Core results")),k("beacon",word("Recovery beacon deployed")),k("wormhole",word("Wormhole collapsed, full or left early"))]],[word("Planets and fleets"),[k("shipment",word(
"Resource shipment received")),k("population",word("Population transfer")),k("overcrowding",word("Overcrowding")),k("garrison",word("Allied defense arrived")),k("officer",word("AI Officer")),k("capita\
l",word("Capital ships moved or lost")),k("truce",word("Holiday truce"))]],[word("Attacks and spying"),[k("spied",word("Spying on you")),k("spies",word("Your spies caught")),k("hacked",word("Cyber att\
acks on you")),k("hacks",word("Your cyber attacks")),k("mined",word("Mines at your planets")),k("mines",word("Your mines")),k("mineScan",word("Mine scans"))]],[word("Stations"),[k("capture",word("Stat\
ion capture started")),k("captures",word("Stations under capture, overview")),k("captureOff",word("Station capture cancelled")),k("stationFleet",word("Station fleet returning"))]],[word("Alliance and \
diplomacy"),[k("invites",word("Invites and applications")),k("votes",word("Council votes")),k("alliance",word("Alliance changes")),k("trade",word("Alliance trade delivered")),k("pacts",word("Alliance \
wars and pacts")),k("personal",word("Personal pacts")),k("arc",word("Arc project")),k("rift",word("Rift"))]],[word("Other"),[k("market",word("Market order filled")),k("pirateKing",word("Pirate King ev\
ent")),k("ranks",word("Helper and mentor ranks")),k("mentors",word("Looking for mentors")),k("anchors",word("Spatial anchors about to expire")),k("commandCenter",word("Command Center expired")),k("dis\
cord",word("Discord"))]]];var LABELS=new Map([...TIERED,...KINDS.flatMap(([,l])=>l)].map(x=>[x.id,x.label]));var labelOf=kind=>LABELS.get(kind??"");var FIRST_CHOICE=()=>({off:["recovered","xeno","dig",
"depleted","adrift","building","aborted","fields","eruption","base","baseResult","core","coreResult","wormhole","capital"],from:{identified:3,module:3,crew:3}});var wanted=(c,m)=>m.kind===void 0||!c.off.
includes(m.kind)&&(m.tier===void 0||m.tier>=(c.from[m.kind]??0));var chosen=c=>!!c&&(c.off.length>0||Object.keys(c.from).length>0);function short2(text){let h2=2166136261;for(let i=0;i<text.length;i++)
h2=Math.imul(h2^text.charCodeAt(i),16777619);return((h2>>>0)%60466176).toString(36).padStart(5,"0")}var plain2=s=>s.trim().toLowerCase().replace(/[_\s]+/g," ");var pattern=p=>new RegExp(`^${p.replace(
/[.+?^${}()|[\]\\]/g,"\\$&").replace(/\*/g,"[^]*").replace("#","([^]*?)")}$`);var exact;var patterns;var texts;var made=all=>Object.entries(all).flatMap(([kind,l])=>l.split("\n").map(p=>[p,kind])).sort(
([a],[b])=>b.replace(/[*#]/g,"").length-a.replace(/[*#]/g,"").length).map(([p,kind])=>[pattern(p),kind]);function sortMessage(subject,body){exact??=new Map(Object.entries(EXACT).flatMap(([kind2,all])=>(all.
match(/.{5}/g)??[]).map(s=>[s,kind2])));const text=subject.trim();let kind=exact.get(short2(text));if(!kind)kind=(patterns??=made(PATTERNS)).find(([p])=>p.test(text))?.[1];if(kind!=="reward"&&kind!=="\
identified")return kind?{kind}:{};const hit=(texts??=made(TEXTS)).flatMap(([p,of2])=>{const m=p.exec(body.trim());return m&&(kind==="reward"?of2!=="identified":of2===kind)?[[of2,m[1]]]:[]})[0];if(!hit)
return kind==="reward"?{}:{kind};const tier=TIERS.findIndex(words2=>words2.split("|").includes(plain2(hit[1])));return{kind:hit[0],...tier>=0?{tier}:{}}}var LEFT_PAGES=["help","templates","artifacts","menu"];var sortText=s=>s.dir>0?s.key:`-${s.key}`;function sortOf(text,keys){const key2=keys.find(k2=>k2&&(text===k2||text===`-${k2}`));return key2===void 0?
null:{key:key2,dir:text===key2?1:-1}}function flipSection(saved2,first2,name){const was=saved2??first2;const shut=was.includes(name)?was.filter(x=>x!==name):[...was,name];return shut.length===first2.length&&
first2.every(x=>shut.includes(x))?void 0:shut}function readLeft(raw2){const known2=LEFT_PAGES.flatMap(p=>{const l=raw2?.[p];if(!l||typeof l!=="object")return[];const one2={...unknown(l,["show","sort",
"shut","hub"]),...typeof l.show==="string"?{show:l.show}:{},...typeof l.sort==="string"?{sort:l.sort}:{},...Array.isArray(l.shut)?{shut:[...new Set(strings(l.shut))].slice(0,20)}:{},...Number.isInteger(
l.hub)&&Number(l.hub)>0?{hub:Number(l.hub)}:{}};return Object.keys(one2).length?[[p,one2]]:[]});const left={...unknown(raw2,LEFT_PAGES),...Object.fromEntries(known2)};return Object.keys(left).length?{
left}:{}}var MINING_DEFAULTS={least:true,ships:20};function readMining(raw2){const r=raw2&&typeof raw2==="object"?raw2:{};return{...unknown(raw2,["least","ships"]),least:r.least!==false,ships:Number.isInteger(
r.ships)&&Number(r.ships)>0?Number(r.ships):MINING_DEFAULTS.ships}}var HELP_DEFAULTS={offer:true,minutes:10};function readHelp(raw2){const r=raw2&&typeof raw2==="object"?raw2:{};const n=(v,d)=>typeof v===
"number"&&Number.isFinite(v)&&v>=0?v:d;return{...unknown(raw2,["offer","hours","minutes"]),offer:r.offer!==false,minutes:n(r.minutes,HELP_DEFAULTS.minutes)}}var FILTER_PAGES=["buildings","research","s\
hipyard"];function readFilters(raw2){const out2={};for(const p of FILTER_PAGES){const f=raw2?.[p];if(!f||typeof f!=="object")continue;const on=strings(f.on).slice(0,8);const one2={...unknown(f,["cat",
"era","on","sort","tab"]),...typeof f.cat==="string"?{cat:f.cat}:{},...Number.isInteger(f.era)&&Number(f.era)>=1&&Number(f.era)<=5?{era:Number(f.era)}:{},...on.length?{on}:{},...typeof f.sort==="strin\
g"?{sort:f.sort}:{},...typeof f.tab==="string"?{tab:f.tab}:{}};if(Object.keys(one2).length)out2[p]=one2}return Object.keys(out2).length?{filters:out2}:{}}function readShut(raw2){const out2={};for(const p of FILTER_PAGES){
const l=raw2?.[p];if(Array.isArray(l))out2[p]=[...new Set(strings(l))].slice(0,20)}return Object.keys(out2).length?{shut:out2}:{}}function readTables(raw2){const r=raw2&&typeof raw2==="object"?raw2:{};
const ids2=v=>Array.isArray(v)?[...new Set(v.filter(x=>Number.isInteger(x)))]:[];const values={};for(const k2 of RES){const n=r.values?.[k2];if(typeof n==="number"&&Number.isFinite(n)&&n>=0)values[k2]=
n}const buildings={};if(r.buildings&&typeof r.buildings==="object"){for(const[k2,v]of Object.entries(r.buildings))if(/^\d+$/.test(k2)&&ids2(v).length)buildings[k2]=ids2(v)}return{...unknown(raw2,["car\
ds","values","buildings","research","ships","filters","shut","repairs"]),cards:r.cards===true,values,buildings,research:ids2(r.research),ships:ids2(r.ships),...readFilters(r.filters),...readShut(r.shut),
...r.repairs===true?{repairs:true}:{}}}var strings=v=>Array.isArray(v)?v.filter(x=>typeof x==="string"):[];function unknown(raw2,known2){return raw2&&typeof raw2==="object"&&!Array.isArray(raw2)?Object.
fromEntries(Object.entries(raw2).filter(([k2])=>!known2.includes(k2))):{}}var KNOWN=["v","modulesOff","off","game","idle","messages","genesisSeen","tables","help","templates","mining","calm","left","s\
hut"];function readMessages(raw2){const r=raw2&&typeof raw2==="object"?raw2:{};const from=Object.fromEntries(Object.entries(r.from&&typeof r.from==="object"?r.from:{}).filter(x=>Number.isInteger(x[1])&&
x[1]>0&&x[1]<TIER_NAMES.length));return{...unknown(raw2,["off","from"]),off:[...new Set(strings(r.off))],from}}function readSettings(raw2){const isNew=!raw2||typeof raw2!=="object";const r=raw2&&typeof raw2===
"object"?raw2:{};const idle2={};if(r.idle&&typeof r.idle==="object"){for(const[k2,n]of Object.entries(r.idle))if(typeof n==="number"&&n>=0&&Number.isFinite(n))idle2[k2]=Math.floor(n)}return{...unknown(
raw2,KNOWN),v:1,modulesOff:strings(r.modulesOff),off:strings(r.off),game:strings(r.game),idle:idle2,messages:isNew?FIRST_CHOICE():readMessages(r.messages),...typeof r.genesisSeen==="number"?{genesisSeen:r.
genesisSeen}:{},tables:readTables(r.tables),help:readHelp(r.help),templates:{...unknown(r.templates,["fill"]),fill:r.templates?.fill!==false},mining:readMining(r.mining),...r.calm===true?{calm:true}:{},
...readLeft(r.left)}}var Settings=class{data=readSettings(void 0);problem=null;saved;name=null;early=[];listeners=new Set;constructor(saved2){this.saved=saved2}get known(){return this.name!==null}load(who){
this.name=`settings:${who}`;this.data=readSettings(this.saved.read(this.name));this.problem=null;const early=this.early.splice(0);if(early.length)return this.change(d=>{for(const fn of early)fn(d)});this.
tell()}change(fn){fn(this.data);if(!this.name)this.early.push(fn);if(this.name){const r=this.saved.write(this.name,this.data);this.problem=r==="saved"?null:r}this.tell()}left(page){return this.data.left?.[page]??
{}}leave(page,what){this.change(d=>{const{[page]:was,...others2}=d.left??{};const one2=Object.fromEntries(Object.entries({...was,...typeof what==="function"?what(was??{}):what}).filter(([,v])=>v!==void 0));
const left=Object.keys(one2).length?{...others2,[page]:one2}:others2;if(Object.keys(left).length)d.left=left;else delete d.left})}reloadIf(name){if(this.name!==name)return false;const seen=()=>JSON.stringify(
{...this.data,genesisSeen:0});const before=seen();this.load(name.slice("settings:".length));return seen()!==before}isModuleOn(id3){return!this.data.modulesOff.includes(id3)}isOn(badge){return!this.data.
off.includes(badge)}onChange(fn){this.listeners.add(fn)}tell(){for(const fn of this.listeners)fn()}};var LIMIT=2e4;var RELOAD_LIMIT=1e5;var SCRIPT_LIMIT=1e6;var SPARE=5e5;var GAME_LANGUAGE="i18nextLng";function gameLanguage(win2){try{return win2?.localStorage.getItem(GAME_LANGUAGE)?.toLowerCase()||null}catch{
return null}}var PREFIX="nlc1:";var SCRIPT=`${PREFIX}update-script`;var OLD_TEMPLATES="nl2.fl-tpl.v";var SWITCHED=`${PREFIX}switched`;var SIGNALS=`${PREFIX}signals`;var SPARABLE=["sent","warnings","re\
ads:","planets:","seen:","unread:","missed:"];var NOTICE="nexus_automation_guard_notice=";var MUTE_EVENT="nexus-idle-reminder";var MUTES="nexus-idle:v1:";function browserStorage(win2){const idleName=(player,kind,id3,queue3)=>`${MUTES}${win2.
location.hostname.split(".")[0]}:${player}:${kind}:${id3}:${queue3}`;const active=until3=>until3==="forever"||Number(until3)>Date.now();const inGame=name=>{const raw2=win2.localStorage.getItem(name);return raw2===
"forever"?raw2:raw2===null?null:Number(raw2)};const setInGame=(name,until3)=>until3===null?win2.localStorage.removeItem(name):win2.localStorage.setItem(name,String(until3));const yardsName=player=>`ya\
rds:${win2.location.hostname}:${player}`;const ownYards=player=>{const all=self.read(yardsName(player));return all&&typeof all==="object"?Object.fromEntries(Object.entries(all).filter(([,until3])=>active(
until3))):{}};const order3=until3=>!active(until3)?0:until3==="forever"?Infinity:until3;const muteYard=(player,id3,name,until3,yard)=>{const own=ownYards(player);const shared=inGame(name);const other=yard===
"planetary"?"orbital":"planetary";const now2=own[`${id3}:${other}`]??null;const want={[yard]:until3,[other]:order3(now2)>order3(shared)?now2:shared};const both2=[want.planetary,want.orbital].sort((a,b)=>order3(
a)-order3(b))[0];const next=order3(both2)?both2:null;for(const y of[yard,other]){if(active(want[y])&&want[y]!==next)own[`${id3}:${y}`]=want[y];else delete own[`${id3}:${y}`]}const longer=order3(next)>
order3(shared);if(longer)setInGame(name,next);if(self.writeFirst(yardsName(player),own)==="saved"&&!longer)setInGame(name,next)};const self={gameMining(player){const out2={retreat:50,highway:true};try{
const of2=(what,end="")=>win2.localStorage.getItem(`${what}:${win2.location.hostname.split(".")[0]}:${player}${end}`);out2.highway=of2("nexus-highway",":mine")!=="false";const r=JSON.parse(of2("nexus-\
mining-retreat")??"null");if([30,50,70].includes(r?.threshold))out2.retreat=r.threshold;if(r?.enabled===false)out2.retreat=null}catch{}return out2},writeFirst(name,value){let r=self.write(name,value);
try{for(const start of SPARABLE){if(r!=="full")return r;for(const k2 of Object.keys(win2.localStorage))if(k2.startsWith(PREFIX+start))win2.localStorage.removeItem(k2);r=self.write(name,value)}}catch{}
return r},automationNotice(){try{return win2.document.cookie.split("; ").find(c=>c.startsWith(NOTICE))?.slice(NOTICE.length)||null}catch{return null}},muted(player,kind,id3,queue3,yard){try{if(queue3===
"research")return`${id3}:research`in ownYards(player);return active(inGame(idleName(player,kind,id3,queue3)))||!!yard&&`${id3}:${yard}`in ownYards(player)}catch{return false}},mute(player,kind,id3,queue3,until3,yard){
try{const name=idleName(player,kind,id3,queue3);if(queue3==="research"){const own=ownYards(player);if(until3===null)delete own[`${id3}:research`];else own[`${id3}:research`]=until3;self.writeFirst(yardsName(
player),own)}else if(yard)muteYard(player,id3,name,until3,yard);else{for(const start of["",...SPARABLE]){if(start){for(const k2 of Object.keys(win2.localStorage))if(k2.startsWith(PREFIX+start))win2.localStorage.
removeItem(k2)}try{setInGame(name,until3);break}catch{}}}}catch{}win2.dispatchEvent(new Event(MUTE_EVENT))},read(name){try{const raw2=win2.localStorage.getItem(PREFIX+name);return raw2===null?void 0:JSON.
parse(raw2)}catch{return void 0}},write(name,value){const raw2=JSON.stringify(value);if(raw2.length>LIMIT)return"too-big";const save=()=>{try{win2.localStorage.setItem(PREFIX+name,raw2);return true}catch{
return false}};if(save())return"saved";try{if(win2.localStorage.getItem(SCRIPT)===null)return"full";win2.localStorage.removeItem(SCRIPT)}catch{return"full"}return save()?"saved":"full"},readOldTemplates(){
try{return JSON.parse(win2.localStorage.getItem(OLD_TEMPLATES)??"null")}catch{return null}},onOtherTab(fn){const h2=e=>{if(e.key?.startsWith(PREFIX))fn(e.key.slice(PREFIX.length));else if(e.key?.startsWith(
MUTES))fn(e.key)};win2.addEventListener("storage",h2);return()=>win2.removeEventListener("storage",h2)},takeReload(){try{const raw2=win2.sessionStorage.getItem(PREFIX+"reload");if(raw2===null)return void 0;
win2.sessionStorage.removeItem(PREFIX+"reload");return JSON.parse(raw2)}catch{return void 0}},keepForReload(value){try{const raw2=JSON.stringify(value);if(raw2.length<=RELOAD_LIMIT)win2.sessionStorage.
setItem(PREFIX+"reload",raw2)}catch{}},script(){try{return win2.localStorage.getItem(SCRIPT)}catch{return null}},keepScript(code){if(code.length>SCRIPT_LIMIT)return"too-big";const room=`${PREFIX}room`;
try{win2.localStorage.setItem(room," ".repeat(code.length+SPARE));win2.localStorage.removeItem(room);win2.localStorage.setItem(SCRIPT,code);return"saved"}catch{return"full"}},dropScript(){try{win2.localStorage.
removeItem(SCRIPT)}catch{}},dropSignals(){try{win2.localStorage.removeItem(SIGNALS)}catch{}},switched(){try{return win2.sessionStorage.getItem(SWITCHED)}catch{return null}},setSwitched(version){try{win2.
sessionStorage.setItem(SWITCHED,version);return true}catch{return false}}};return self}var PLACES2=[{id:"buildings",page:"/buildings",selector:".buildings-page"},{id:"research",page:"/research",selector:".research-page"},{id:"shipyard",page:"/shipyard",selector:".shipyard-page"}];var TABS=[
{id:"economy",page:"/research",selector:'button[data-hint="research-branch:economy"]',label:/economy/i},{id:"artifacts",page:"/research",selector:'button[data-hint="research-branch:artifacts"]',label:/artifacts/i},
{id:"recycling",page:"/research",selector:'button[data-hint="research-branch:recycling"]',label:/recycling/i},{id:"projects",page:"/research",selector:'button[data-hint="research-branch:projects"]',label:/projects/i}];
var ARC={id:"science",page:"/research",selector:'button[data-hint="research-branch:science"]',label:/science/i};var TYPES={buildings:{selector:".bld-tabs button.bld-tab",names:["All","Resource","Energy","Utility","Military","Defense"]},research:{selector:["military","economy","science"].map(b=>`button[data-hint\
="research-branch:${b}"]`).join(),names:["Military","Economy","Science"],address:["branch",["military","economy","science"]]},shipyard:{selector:".shipyard-filter-chips button.shipyard-filter-chip",names:[
"All","Combat","Civil","Recon","Special"],address:["class",["all","combat","utility","recon","special"]]}};var english=doc2=>(gameLanguage(doc2.defaultView)??(doc2.documentElement.lang||"en")).startsWith(
"en");function typeInAddress(page,search){const{names,address}=TYPES[page];const i=address?address[1].indexOf(new URLSearchParams(search).get(address[0])??""):-1;return names[i]??null}function typeButtons(doc2,page){
const{selector,names}=TYPES[page];const all=[...doc2.querySelectorAll(selector)];return all.length===names.length&&all.every((b,i)=>!english(doc2)||b.textContent.trim().toLowerCase().includes(names[i].
toLowerCase()))?all.map((b,i)=>[names[i],b]):[]}function findRelied(doc2,r){const all=doc2.querySelectorAll(r.selector);if(all.length!==1)return{problem:all.length?"more than one":"missing"};if(r.label&&
english(doc2)&&!r.label.test(all[0].textContent??""))return{problem:"another label"};return{ok:all[0]}}var looking=null;var SLOW_MS=800;var SYSTEM_MS=2e4;async function openPlanet(win2,game,p,tell){if(p.own){looking=null;return go(win2,{path:`/${p.page??"overview"}`,planet:p.id,...p.page==="research"?{
table:true}:{}})}const where=()=>win2.location.href+JSON.stringify(win2.history.state);const from=where();if(looking?.id===p.id)return;const mine=looking={id:p.id};const still=()=>looking===mine&&where()===
from;const slow=win2.setTimeout(()=>{if(still())tell(tr("Looking for the planet in the galaxy…"),false)},SLOW_MS);const system=await game.systemOf(p.id,p.find??[],still);win2.clearTimeout(slow);const open2=still();
if(looking===mine)looking=null;if(!open2)return;if(system)return go(win2,{path:`/galaxy?system=${system}&planet=${p.id}`,find:{each:".planet-card.focused",to:"nearest",ms:SYSTEM_MS}});tell(system===null?
tr("The game’s galaxy search doesn’t find this planet."):tr("The game’s galaxy search didn’t answer. Try again in a moment."),true)}function heldOf(s){const out2={};const jobs=s.data("jobs");if(jobs)out2.jobs=jobs;const activity=s.data("activity");if(activity)out2.activity=activity;const running2=s.data("research")?.running;if(running2)
out2.running=running2;const help=s.data("allyHelp");if(help)out2.help=help;const missions2=s.data("missions");if(missions2)out2.missions=missions2;return out2}function helpNeeds(d,o){if(!d.jobs)return[
"jobs"];if(!d.jobs.alliance)return["jobs"];return["jobs","activity",...d.jobs.jobs.some(j=>j.research!==null)||d.activity?.some(p=>p.researchEnds!=null)?["research"]:[],...o.allies&&!o.page?["allyHelp"]:
[],...o.page?["missions"]:[]]}var HELP_GO={path:"/alliance",state:{allianceTab:"help",nlcHelp:true}};var HELP_SECTIONS=[["ask",word("Not asked yet")],["can",word("Allies asking for help")],["no",word("Can’t help now")],["mine",word(
"Your requests")],["done",word("You helped")],["full",word("No more help needed")]];var askFor=j=>j.kind==="building"?{kind:"building",planetId:j.planet,buildingDefId:j.def}:{kind:"research",researchDefId:j.
def};var ownPlanet=(id3,kind)=>({id:id3,own:true,page:kind==="building"?"buildings":"research"});var MINUTE=6e4;var MOST=.2;function upTo(starts,ends,now2){if(starts==null||ends==null||ends<=starts)return null;
return Math.max(0,Math.floor(Math.min((ends-starts)*MOST,ends-now2)/MINUTE))*MINUTE}var tooLittle=(saves,minutes)=>saves!==null&&saves<minutes*MINUTE;var whyLittle=minutes=>many(minutes,"Help would sa\
ve less than {0} minute. You can change this in settings.","Help would save less than {0} minutes. You can change this in settings.",minutes);var LATE=word("The job finishes before your shuttle gets t\
here.");var saved=ms=>ms<MINUTE?"1m":span(ms/1e3);var sameLevel=(summary,job)=>!summary||summary===job;var oldRun=(r,p)=>!r.paused&&r.ends!==null&&!!p.researchEnds&&p.researchEnds<Number.MAX_SAFE_INTEGER&&
p.researchEnds>r.ends+MINUTE;function ownJobs(d,now2){if(!d.jobs?.alliance||!d.activity)return[];const planets=new Map(d.activity.map(p=>[p.id,p]));return d.jobs.jobs.flatMap(j=>{const base={key:j.key,
level:j.level,asked:j.asked,brigades:j.there+j.coming,saved:j.saved};if(j.building!==null){const p2=planets.get(j.planet??0);const q=p2?.build.items.find(i=>`b:${i.id}`===j.key);if(!p2||!q||q.ends!==null&&
q.ends<=now2)return[];return[{...base,kind:"building",def:j.building,planet:p2.id,place:p2.name,item:q.key,name:q.name??"",starts:q.starts??null,ends:q.ends}]}const r=d.running?.find(x=>x.id===j.research);
const p=r&&planets.get(r.planet);if(!r||!p||p.research?.key!==r.key||!sameLevel(p.research.level,j.level)||oldRun(r,p))return[];const ends=r.paused?null:p.researchEnds!=null&&p.researchEnds<Number.MAX_SAFE_INTEGER?
p.researchEnds:r.ends;if(ends!==null&&ends<=now2)return[];return[{...base,kind:"research",def:r.id,planet:p.id,place:p.name,item:r.key,name:r.name,starts:r.starts,ends}]})}function unknownJobs(d){if(!d.
jobs?.alliance||!d.activity)return{jobs:[],research:[]};const known2=new Set(d.jobs.jobs.map(j=>j.key));const jobs=d.activity.flatMap(p=>p.build.items.filter(i=>i.on&&i.id&&i.op==="upgrade"&&!known2.has(
`b:${i.id}`)).map(i=>`b:${i.id}`));const research2=[];for(const p of d.activity){if(!p.research)continue;const id3=`r:${p.id}:${p.research.key}:${p.research.level}`;const r=d.running?.find(x=>x.planet===
p.id&&x.key===p.research.key);if(!r||oldRun(r,p))research2.push(id3);if(r&&!d.jobs.jobs.some(j=>j.research===r.id&&sameLevel(p.research.level,j.level)))jobs.push(id3)}return{jobs,research:research2}}var canAsk=(j,now2)=>!j.
asked&&!j.brigades&&upTo(j.starts,j.ends,now2)!==null;var worthAsking=(j,now2,minutes)=>{const n=upTo(j.starts,j.ends,now2);return canAsk(j,now2)&&!!n&&!tooLittle(n,minutes)};function freeSlots(h2,m,now2){
if(!h2.slotFree)return 0;if(!m?.maxSlots)return null;return Math.max(1,m.maxSlots-usedSlots(m,now2))}var shuttles=h2=>h2.shuttles.reduce((n,s)=>n+s.count,0);var tooLate=(r,o,now2)=>!o.first||r.ends!==
null&&r.ends-now2<=o.seconds*1e3;function allyRow(r,h2,now2,nameOf3){if(!r.paused&&r.ends!==null&&r.ends<=now2)return null;const o=r.offer;const row4={id:`q${r.id}`,request:r.id,section:"can",kind:r.kind,
name:nameOf3(r.kind,r.key,""),level:r.level,who:r.who,place:r.place,brigades:r.brigades,ends:r.paused?null:r.ends,saves:r.cut>0?r.cut:null,about:"",...r.planet?{planet:{id:r.planet,own:false,find:[r.who,
r.place]}}:{}};if(r.sent){const flying=r.sent.flying&&(r.sent.arrives===null||r.sent.arrives>now2);return{...row4,section:"done",good:true,...flying?{note:tr("Arrives in"),...r.sent.arrives!==null?{arrives:r.
sent.arrives}:{}}:{note:tr("Brigade there")}}}if(r.full)return{...row4,section:"full"};if(r.paused)return{...row4,section:"no",note:tr("Paused")};if(!h2.tech)return row4;if(!h2.slotFree)return{...row4,
note:tr("No free slot")};if(!o)return{...row4,note:tr("No free shuttle")};if(!o.inRange)return{...row4,section:"no",note:tr("Out of range")};Object.assign(row4,{flight:o.seconds,fuel:o.fuel,from:o.from});
if(!o.fuelOk)return{...row4,section:"no",note:tr`Needs ${o.fuel} hydrogen`};return{...row4,button:{does:"send",...tooLate(r,o,now2)?{off:tr(LATE)}:{}}}}function helpRows(d,now2,minutes,nameOf3=(_k,key2,given)=>given||
key2){const own=d.help?.requests.filter(r=>r.own)??[];const listed=j=>own.some(r=>r.kind===j.kind&&r.key===j.item&&r.level===j.level&&(j.kind==="research"||r.planet===null||r.planet===j.planet));const out2=[];
for(const j of ownJobs(d,now2)){if(listed(j))continue;const row4={id:j.key,section:"mine",kind:j.kind,name:nameOf3(j.kind,j.item,j.name),level:j.level,who:"",place:j.place,brigades:j.brigades,ends:j.ends,
saves:j.saved>0?j.saved:null,about:"so far",planet:ownPlanet(j.planet,j.kind)};if(!j.asked&&!j.brigades){const n=upTo(j.starts,j.ends,now2);Object.assign(row4,{section:"ask",saves:n,about:"up to",ask:askFor(
j),button:{does:"ask",...tooLittle(n,minutes)?{off:whyLittle(minutes)}:{}}})}out2.push(row4)}for(const r of own){if(!r.paused&&r.ends!==null&&r.ends<=now2)continue;out2.push({id:`q${r.id}`,section:"mi\
ne",kind:r.kind,name:nameOf3(r.kind,r.key,""),level:r.level,who:"",place:r.place,brigades:r.brigades,ends:r.paused?null:r.ends,saves:r.saved>0?r.saved:null,about:"so far",...r.paused?{note:tr("Paused")}:
{},...r.planet?{planet:ownPlanet(r.planet,r.kind)}:{}})}for(const r of d.help?.requests??[]){const row4=r.own?null:allyRow(r,d.help,now2,nameOf3);if(row4)out2.push(row4)}return out2}function canHelp(d,now2){
if(!d.help?.tech)return 0;return d.help.requests.filter(r=>{if(r.own||r.sent||r.full||r.paused||r.ends!==null&&r.ends<=now2)return false;const o=r.offer;return!o||o.inRange&&o.fuelOk&&!tooLate(r,o,now2)}).
length}var BY_SAVES={key:"saves",dir:-1};function nextSort(s,key2){if(key2==="saves")return s.key==="saves"?{key:key2,dir:s.dir===1?-1:1}:BY_SAVES;return s.key!==key2?{key:key2,dir:1}:s.dir===1?{key:key2,
dir:-1}:BY_SAVES}function sortRows(rows2,s){const v=r=>s.key==="who"?r.who||r.place:r[s.key];return[...rows2].sort((a,b)=>{const x=v(a)??null;const y=v(b)??null;if(x===null||y===null)return Number(x===
null)-Number(y===null);return(typeof x==="string"?x.localeCompare(String(y)):x-Number(y))*s.dir})}var STARTED=/^buildings\/planets\/(\d+)\/buildings\/\d+\/upgrade$/;var RESEARCH=/^research\/(\d+)\/start$/;var WAIT_MS=9e4;var NEAR_MS=15e3;var CLICK_MS=5e3;var TOO_SOON_MS=500;var GAP=10;var Offer=class{d;started=[];offered=[];next=[];click=null;went=new Map;shownAt=0;spot=null;box=null;job="";sending=false;say=null;constructor(d){
this.d=d}get waiting(){return this.started.length>0}clicked(e){const b=e.target?.closest?.("button,a,[role=button]")?.getBoundingClientRect();const mouse=e.detail>0;if(!mouse&&!b)return;this.click={at:Date.
now(),spot:{x:mouse?e.clientX:b.left+b.width/2,top:Math.min(b?.top??Infinity,mouse?e.clientY:Infinity),bottom:Math.max(b?.bottom??0,mouse?e.clientY:0),page:this.page()}}}page(){return this.d.doc.location.
pathname}goes(path){if(STARTED.test(path)||RESEARCH.test(path))this.went.set(path,this.click&&Date.now()-this.click.at<CLICK_MS?this.click.spot:null)}wrote(path,at3){const spot2=this.went.get(path)??null;
this.went.delete(path);if(!this.d.settings().offer)return;const research2=Number(path.match(RESEARCH)?.[1]);if(research2)this.wait("research",research2,at3,spot2);const planet=Number(path.match(STARTED)?.[1]);
if(planet)this.wait("building",planet,at3,spot2)}wait(kind,id3,at3,spot2){this.started=[...this.started,{kind,id:id3,at:at3,spot:spot2}]}changed(){const now2=this.d.now();this.started=this.started.filter(
s=>!this.seen(s,now2));this.refresh();if(!this.box)this.showNext()}seen(s,now2){if(Date.now()-s.at>WAIT_MS)return true;if(this.d.activityAt()<s.at)return false;const held2=this.d.held();let key2="";if(s.
kind==="building"){const on=held2.activity?.find(p=>p.id===s.id)?.build.items.find(i=>i.on&&(i.ends===null||i.ends>now2));if(on?.starts==null)return false;if(Math.abs(on.starts-(now2-(Date.now()-s.at)))>
NEAR_MS)return true;key2=`b:${on.id}`}const j=ownJobs(held2,now2).find(x=>key2?x.key===key2:x.kind===s.kind&&x.def===s.id);if(!j||j.starts===null||j.ends===null)return false;const job=`${j.key} ${j.level}`;
if(!this.d.settings().offer||this.offered.includes(job)||!canAsk(j,now2))return true;this.next.push({key:j.key,spot:s.spot});this.offered=[...this.offered,job].slice(-20);return true}showNext(){const now2=this.
d.now();for(let k2=this.next.shift();k2;k2=this.next.shift()){const j=ownJobs(this.d.held(),now2).find(x=>x.key===k2.key&&canAsk(x,now2));if(j)return this.show(j,k2.spot)}}done(){this.close();this.showNext()}refresh(){
if(!this.box||this.sending)return;const j=this.open();if(!j)this.close();else if(this.say&&this.say.textContent!==this.text(j)){this.say.textContent=this.text(j);this.place()}}open(){const now2=this.d.
now();return ownJobs(this.d.held(),now2).find(x=>x.key===this.job&&canAsk(x,now2))}text(j){const most=upTo(j.starts,j.ends,this.d.now());return most?tr`Allies can make it up to ${saved(most)} shorter.`:
tr("Allies can make it less than a minute shorter.")}stop(){this.started=[];this.next=[];this.went.clear();this.click=null;this.close()}close(){this.d.doc.defaultView.removeEventListener("resize",this.
place);this.box?.remove();this.box=null;this.job="";this.say=null}place=()=>{const{box,spot:spot2}=this;if(!box||!spot2)return;const{clientWidth:wide,clientHeight:high}=this.d.doc.documentElement;const{
offsetWidth:w,offsetHeight:tall}=box;const below=spot2.bottom+GAP;const top=below+tall+GAP<=high?below:spot2.top-GAP-tall;const within3=(n,size,room)=>`${Math.round(Math.max(GAP,Math.min(n,room-size-GAP)))}\
px`;Object.assign(box.style,{right:"auto",bottom:"auto",left:within3(spot2.x-w/2,w,wide),top:within3(top,tall,high)})};show(j,spot2){this.close();const{doc:doc2}=this.d;const say=h(doc2,"p","",{role:"\
status"},this.text(j));const yes=h(doc2,"button","go",{click:e=>{if(meant(e))void this.ask(j,say,yes)}},tr("Ask for help"));const meant=e=>e.detail<2&&Date.now()-this.shownAt>TOO_SOON_MS;const title=tr`${this.
d.name(j.kind,j.item,j.name)} ${j.level} has started`;this.box=h(doc2,"section","nlc-ask nlc-offer",{"aria-label":title},h(doc2,"h2","",{},title),say,h(doc2,"nav","",{},yes,h(doc2,"button","go q2",{click:e=>{
if(meant(e))this.done()}},tr("Not now"))));this.job=j.key;this.say=say;this.spot=spot2?.page===this.page()?spot2:null;this.shownAt=Date.now();doc2.body.append(this.box);this.place();doc2.defaultView.addEventListener(
"resize",this.place)}async ask(j,say,yes){if(this.sending)return;if(!this.open())return this.done();this.sending=true;const r=await this.d.ask(askFor(j));this.sending=false;if(this.job!==j.key)return;
if(r.ok)return this.done();this.say=null;say.textContent=r.message;yes.remove();this.place()}};var HELP_PLACES={page:{id:"alliance",page:"/alliance",selector:".alliance-page"},source:{id:"source",page:"/alliance",selector:".ally-help-source select"},menu:{id:"menu",page:"/alliance",selector:'as\
ide.sidebar a.sidebar-link[data-hint="nav:alliance"]'}};var SHOWS=[word("All"),word("Buildings"),word("Research")];var HELP_SHUT=["done","full"];var newHelpUi=(l={})=>({show:SHOWS.find(x=>x===l.show)??"All",find:"",sort:sortOf(l.sort,COLS.map(([k2])=>k2).filter(
k2=>k2!==""))??BY_SAVES,shut:new Set(HELP_SHUT)});var COLS=[["name",word("Job"),"l"],["who",word("Who"),"l"],["brigades",word("Brigades"),"",word("Here or on the way")],["ends",word("Time left"),""],[
"saves",word("Saves"),"",word("Allies’ jobs: what your brigade takes off. Yours: the most help can take off, then what it has taken off so far.")],["flight",word("Flight"),""],["","",""]];var HelpView=class extends Sheet{act;constructor(doc2,act,now2){
super(doc2,now2,[["head","header","t-panel t-head"],["tools","div","t-panel t-tools"],["table","div","t-panel t-scroll"]]);this.root.classList.add("nlc-help");this.act=act}draw(s){const{ui}=s;this.part(
"head",[s.head],()=>this.head(s));if(!this.inUse)this.part("tools",[ui.show,s.sources,s.source,s.busy],()=>this.tools(s));this.part("table",[s.rows,s.busy,s.resting,s.sources,ui.show,ui.find,ui.sort,[
...ui.shut]],()=>this.table(s));this.placed(JSON.stringify([...this.at("table").querySelectorAll("tr")].map(r=>r.dataset.row??r.className)));this.tick()}head(s){const{doc:doc2}=this;const art=h(doc2,"\
div","t-art",{});art.style.backgroundImage="url(/api/images/page-heroes/alliance.webp)";const f=s.head;const b=(n,warn=false)=>h(doc2,"b",warn?"w":"",{},n);const facts=!f?[]:!f.tech?[h(doc2,"span","",
{},...mix(tr("To send help, research {0}"),h(doc2,"button","link",{"data-k":"tech",click:()=>this.act.research()},tr("Experience Exchange"))))]:[h(doc2,"span","",{},...mix(many(f.shuttles,"{0} free sh\
uttle","{0} free shuttles"),b(String(f.shuttles),!f.shuttles))),f.slots!==null&&h(doc2,"span","",{},...mix(many(f.slots,"{0} free fleet slot","{0} free fleet slots"),b(String(f.slots),!f.slots))),f.slotAt!==
null&&h(doc2,"span","",{},...mix(tr("Next free fleet slot in {0}"),h(doc2,"b","",{"data-ends":f.slotAt})))];const helped=f&&(f.helped>0||f.next)&&h(doc2,"span","",{},...mix(many(f.helped,"Helped {0} t\
ime","Helped {0} times"),b(full(f.helped))),...f.next?[", ",...mix(tr("{0} more to {1}"),b(full(f.next.left)),f.next.rank)]:[]);return[art,h(doc2,"h1","",{},tr("Ally Help")),h(doc2,"div","t-facts",{},
...facts,helped)]}tools(s){const{doc:doc2,act}=this;const{ui}=s;const find2=this.search(tr("Find"),tr("Find a job, player or planet"),ui.find,text=>{ui.find=text;act.redraw()});const from=s.sources.length>
1?h(doc2,"select","",{"data-k":"from",disabled:s.busy,change:()=>{const v=Number(from.value)||null;from.blur();act.from(v)}},h(doc2,"option","",{value:0,selected:s.source===null},tr("Nearest planet")),
...s.sources.map(x=>h(doc2,"option","",{value:x.planet,selected:x.planet===s.source},`${x.name}: ${many(x.count,"{0} shuttle","{0} shuttles",x.count)}`))):null;return[h(doc2,"div","t-seg",{role:"group",
"aria-label":tr("Filter")},...SHOWS.map(x=>h(doc2,"button","",{"aria-pressed":String(x===ui.show),"data-k":`show:${x}`,click:()=>{ui.show=x;act.left()}},tr(x)))),h(doc2,"span","t-gap",{}),from&&h(doc2,
"label","frag",{},tr("Send from "),from),find2]}table(s){const{doc:doc2}=this;const{ui}=s;if(!s.rows)return[h(doc2,"p","none",{},tr("Loading"))];const find2=ui.find.trim().toLowerCase();const rows2=sortRows(
s.rows.filter(r=>(ui.show==="All"||ui.show==="Buildings"===(r.kind==="building"))&&`${r.name}
${r.who}
${r.place}`.toLowerCase().includes(find2)),ui.sort);const head=COLS.map(([key2,name,cls,tip])=>h(doc2,"th",cls,{scope:"col","aria-sort":ui.sort.key===key2?ui.sort.dir>0?"ascending":"descending":void 0},
key2?h(doc2,"button","",{"data-k":`sort:${key2}`,"aria-label":tr`Sort by ${tr(name)}`,"data-tip":tip&&tr(tip),click:()=>{ui.sort=nextSort(ui.sort,key2);this.act.left()}},tr(name),ui.sort.key===key2&&(ui.
sort.dir>0?" ↑":" ↓")):h(doc2,"span","",{hidden:true},tr("Action"))));const body=h(doc2,"tbody","",{});for(const[id3,name]of HELP_SECTIONS){const list5=rows2.filter(r=>r.section===id3);if(!list5.length)
continue;const shut=ui.shut.has(id3)&&!find2;const all=id3==="ask"&&!shut?list5.filter(r=>r.button&&!r.button.off&&r.saves).map(r=>r.id):[];body.append(h(doc2,"tr","group",{},h(doc2,"td","",{colspan:COLS.
length},h(doc2,"div","",{},h(doc2,"button","",{"data-k":`group:${id3}`,"aria-expanded":String(!shut),click:()=>{if(!find2)this.act.section(id3)}},`${tr(name)} `,h(doc2,"span","",{},String(list5.length))),
all.length>1&&this.button("all","ask-all",tr("Ask for all"),()=>this.act.askAll(all),s.busy)))));if(!shut)for(const r of list5)body.append(this.row(r,s))}if(!rows2.length)body.append(h(doc2,"tr","",{},
h(doc2,"td","none",{colspan:COLS.length},s.rows.length?tr("Nothing found."):tr("Nobody is asking for help, and none of your buildings or research is running."))));return[h(doc2,"table","held slim",{},
h(doc2,"thead","",{},h(doc2,"tr","",{},...head)),body)]}row(r,s){const{doc:doc2}=this;const now2=this.now();const left=()=>r.ends===null?"":h(doc2,"span","",{"data-ends":r.ends});const from=r.from===void 0?
"":s.sources.find(x=>x.planet===r.from)?.name??"";const{planet}=r;const place=k2=>planet&&r.place?this.planet(`${k2}:${r.id}`,r.place,()=>this.act.planet(planet)):r.place;return h(doc2,"tr","row",{"da\
ta-row":r.id},h(doc2,"td","l job",{},h(doc2,"strong","",{},r.name)," ",h(doc2,"span","lv",{},h(doc2,"b","",{},String(r.level))),h(doc2,"small","",{},r.who||place("under"),...r.ends!==null?[" · ",...mix(
tr("{0} left"),left())]:[])),h(doc2,"td","l",{},r.who?h(doc2,"div","who",{},h(doc2,"span","",{},r.who),h(doc2,"span","sub",{},place("at"))):place("at")),h(doc2,"td","",{},r.brigades?String(r.brigades):
h(doc2,"span","dim",{},"0")),h(doc2,"td","",{},r.ends!==null&&h(doc2,"span","",{"data-tip":tr`Ends ${when(r.ends,now2)} server time`},left())),h(doc2,"td","",{},r.saves!==null&&(r.about==="up to"?tr`up to ${saved(
r.saves)}`:saved(r.saves)),r.saves!==null&&r.about==="so far"&&h(doc2,"span","sub",{},tr("so far"))),h(doc2,"td","",{},r.flight!==void 0&&h(doc2,"span","",{"data-tip":from?tr`${full(r.fuel??0)} hydrogen from ${from}`:
tr`${full(r.fuel??0)} hydrogen`},span(r.flight))),h(doc2,"td","",{},r.button?this.button("",`go:${r.id}`,r.button.does==="ask"?tr("Ask for help"):tr("Send help"),()=>r.button.does==="ask"?this.act.ask(
r):this.act.send(r),r.button.off??(s.busy||r.button.does==="send"&&s.resting)):r.note&&h(doc2,"span",r.good?"good":"why",{},r.note,r.arrives!==void 0&&" ",r.arrives!==void 0&&h(doc2,"span","",{"data-e\
nds":r.arrives}))))}};var GIVE_UP_MS=12e3;var GAME_FIRST_MS=3e3;var STYLE5="nlc-help-style";var ROOT="data-nlc-help";var INSTEAD=word("Use the game’s own button: Alliance, then Help requests.");var CHANGED=word("This has\
 changed in the meantime, so nothing was sent.");var AllyHelp=class{d;doc;sender;offer;on=false;view=null;place=null;ui=newHelpUi();visit=null;clock=null;since=0;sending=false;shot=null;choosing=null;failed=false;left=false;noData=false;player=null;seen=new Map;constructor(d){
this.d=d;this.doc=d.win.document;d.notes.onRested(()=>this.draw());this.sender=new Sender(d.win,d.game,path=>this.on&&!d.blocked()&&d.maySend(path),INSTEAD);this.offer=new Offer({doc:this.doc,held:()=>heldOf(
d.hub.store),activityAt:()=>d.hub.store.get("activity")?.sentAt??0,now:()=>d.hub.serverNow(),settings:()=>d.settings.data.help,name:this.nameOf,ask:body=>this.sender.send("ally-help/requests",body).then(
r=>{this.reread("jobs",r);return r})})}start(){if(this.on)return;this.on=true;addStyle(this.doc,STYLE5,HELP_CSS);this.d.win.addEventListener("popstate",this.onPop);this.doc.addEventListener("click",this.
onClick,true)}stop(){if(!this.on)return;this.on=false;this.d.win.removeEventListener("popstate",this.onPop);this.doc.removeEventListener("click",this.onClick,true);this.offer.stop();this.unmount();this.
endVisit();this.doc.documentElement.removeAttribute(ROOT);this.doc.getElementById(STYLE5)?.remove();this.seen.clear()}apply(on){if(on){this.start();this.changed()}else this.stop()}needs(allies){return this.
on?helpNeeds(heldOf(this.d.hub.store),{allies,page:!!this.view}):[]}get inAlliance(){return this.on&&!!heldOf(this.d.hub.store).jobs?.alliance}get isOpen(){const{win:win2}=this.d;const usr=win2.history.
state?.usr;const here=win2.location.pathname.replace(/\/$/,"")===HELP_GO.path;if(!here)this.left=false;else if(usr?.nlcHelp&&usr.allianceTab!=="help")this.left=true;return here&&!this.left&&!!usr?.nlcHelp&&
usr.allianceTab==="help"}pressed(){this.left=false}onClick=e=>{if(e.isTrusted)this.offer.clicked(e)};went(path){if(this.on)this.offer.goes(path)}wrote(path,at3){if(this.on)this.offer.wrote(path,at3)}changed(){
if(!this.on)return;const{player}=this.d.hub;if(player!==this.player){this.player=player;this.seen.clear();this.offer.stop();this.choosing=null;this.visit=null;this.ui=newHelpUi(this.d.settings.left("h\
elp"))}if(this.noData&&this.failed&&this.rows())this.failed=false;this.fillGaps();if(this.inAlliance)void this.d.game.ready();this.offer.changed();this.check();this.draw()}fillGaps(){const{hub}=this.d;
const gaps=unknownJobs(heldOf(hub.store));const now2=Date.now();const all=new Set;for(const name of["jobs","research"]){let ask2=false;for(const k2 of gaps[name]){const id3=`${name} ${k2}`;all.add(id3);
const s=this.seen.get(id3);if(!s)this.seen.set(id3,{at:now2,asked:false});else if(!s.asked&&now2-s.at>=GAME_FIRST_MS){s.asked=true;ask2=true}}if(ask2)hub.refresh(name,this.offer.waiting?"action":"time")}
for(const id3 of[...this.seen.keys()])if(!all.has(id3))this.seen.delete(id3)}onPop=()=>{this.d.win.setTimeout(()=>this.check(),0)};check(){if(!this.on)return;const open2=this.isOpen&&this.d.hub.player!==
null;if(this.doc.documentElement.hasAttribute(ROOT)!==open2)this.doc.documentElement.toggleAttribute(ROOT,open2);const found2=open2?findRelied(this.doc,HELP_PLACES.page):null;const at3=found2&&"ok"in found2?
found2.ok:null;if(!open2){this.failed=false;this.endVisit()}const out2=heldOf(this.d.hub.store).jobs?.alliance===false;if(!at3||this.failed||out2)return void this.unmount();const{visit}=takeAsked(HELP_GO.
path);if(visit){this.visit=visit;this.ui={...newHelpUi(),sort:this.ui.sort}}if(at3===this.place&&this.view?.root.parentElement===at3){if(visit)this.draw();if(at3.firstElementChild!==this.view.root)at3.
prepend(this.view.root);return}this.unmount();this.place=at3;this.view=new HelpView(this.doc,this.acts,()=>this.d.hub.serverNow());this.draw();if(this.view)at3.prepend(this.view.root);void this.d.game.
ready().then(()=>this.draw());this.tick();this.d.moved()}endVisit(){if(this.visit)this.ui=newHelpUi(this.d.settings.left("help"));this.visit=null}unmount(){if(this.clock!==null)this.d.win.clearTimeout(
this.clock);this.clock=null;const was=this.view;this.place?.removeAttribute("data-nlc-t");this.view?.remove();this.view=null;this.place=null;this.since=0;this.choosing=null;if(was&&this.on)this.d.moved()}tick(){
if(this.clock!==null)this.d.win.clearTimeout(this.clock);this.clock=null;if(!this.view)return;this.clock=this.d.win.setTimeout(()=>{this.clock=null;if(this.doc.visibilityState==="visible"){this.check();
this.draw()}this.tick()},1e3)}nameOf=(kind,key2,given)=>this.d.game.text(`entities:${kind==="research"?"research":"buildings"}.${key2}`,given||words(key2));rows(){const d=heldOf(this.d.hub.store);return d.
help&&!d.help.nameless?helpRows(d,this.d.hub.serverNow(),this.d.settings.data.help.minutes,this.nameOf):null}askable(ids2){const d=heldOf(this.d.hub.store);const now2=this.d.hub.serverNow();const{minutes}=this.
d.settings.data.help;const ok=new Set(ownJobs(d,now2).filter(j=>worthAsking(j,now2,minutes)).map(j=>j.key));return(this.rows()??[]).filter(r=>ids2.includes(r.id)&&r.section==="ask"&&r.ask&&ok.has(r.id)).
sort((a,b)=>(b.saves??0)-(a.saves??0)).map(r=>r.ask)}draw(){const{view}=this;if(!view||!this.place||this.d.blocked())return;try{const d=heldOf(this.d.hub.store);const c=this.choosing;if(c&&(d.help?.source===
c.planet||Date.now()>c.until))this.choosing=null;const rows2=this.rows();if(rows2)this.since=0;else if(!this.since)this.since=Date.now();else if(Date.now()-this.since>GIVE_UP_MS){this.noData=true;this.
failed=true;return this.unmount()}const h2=d.help;const shut=this.d.settings.left("help").shut??HELP_SHUT;this.ui.shut=new Set(this.visit?.shut(shut,new Set([this.visit.shows.section??""]))??shut);view.
draw({ui:this.ui,busy:this.sending||!!this.choosing,resting:this.d.notes.resting,rows:rows2,sources:h2?.tech?h2.shuttles:[],source:this.choosing?this.choosing.planet:h2?.source??null,head:h2?{tech:h2.
tech,shuttles:shuttles(h2),slots:this.d.slotsShown()?null:freeSlots(h2,d.missions,this.d.hub.serverNow()),slotAt:this.d.slotsShown()||h2.slotFree?null:(d.missions&&nextSlotAt(d.missions,this.d.hub.serverNow()))??
h2.slotAt,helped:h2.helped,next:h2.next&&{rank:this.d.game.text(`alliance:help.ranks.${h2.next.rank}`,words(h2.next.rank)),left:h2.next.left}}:null});if(this.place.getAttribute("data-nlc-t")!=="table")
this.place.setAttribute("data-nlc-t","table")}catch(e){console.warn("[Nexus Legacy Companion] The Ally Help page could not be drawn, so the game’s own page is shown.",e);this.noData=false;this.failed=
true;this.unmount()}}acts={ask:r=>this.press(r,"ask",x=>this.sender.send("ally-help/requests",x.ask),"jobs"),send:r=>this.press(r,"send",(x,shot)=>this.shuttle(x,shot),"help"),askAll:ids2=>{const{player}=this.
d.hub;const all=this.askable(ids2);if(all.length)void this.act(()=>this.sender.askAll(all,()=>!!this.view&&this.d.hub.player===player),"jobs")},from:planet=>this.choose(planet),research:()=>void go(this.
d.win,{path:"/research/experience_exchange"}),planet:p=>void openPlanet(this.d.win,this.d.game,p,(text,bad)=>this.view?.tell(text,bad)),left:()=>{const{show,sort}=this.ui;const{settings}=this.d;const by=sortText(
sort);if(this.visit&&show!=="All")this.visit.open=false;settings.leave("help",{...this.visit?.open?{}:{show:show==="All"?void 0:show},sort:by===sortText(BY_SAVES)?void 0:by});this.draw()},section:id3=>{
if(this.visit?.closes(id3,this.d.settings.left("help").shut??HELP_SHUT,this.ui.shut))return this.draw();this.d.settings.leave("help",{shut:flipSection(this.d.settings.left("help").shut,HELP_SHUT,id3)});
this.draw()},redraw:()=>this.draw()};press(old,does,send,then){const r=this.rows()?.find(x=>x.id===old.id);if(!r?.button||r.button.does!==does||r.button.off||r.from!==old.from){this.draw();return this.
view?.tell(r?.button?.off??tr(CHANGED),true)}if(this.sending)return;const shot=does==="send"?this.d.notes.start(LIST_PAUSE_MS):null;if(does==="send"&&!shot)return;void this.act(()=>send(r,shot),then,!!shot)}async shuttle(r,shot){
this.shot=shot;const{player}=this.d.hub;const tell=x=>{if(x.ok)shot.ok(tr`Help is on its way to ${r.who}`);else shot.no(x.status>=500?tr(FAULT):x.message)};const first2=await this.sender.send(`ally-he\
lp/requests/${r.request}/send`,{sourcePlanetId:r.from},late=>{if(this.d.hub.player!==player)return;tell(late);if(this.on)this.reread("help",late)});tell(first2);return first2}refused(path,body){if(!this.
shot?.open||!/^ally-help\/requests\/\d+\/send$/.test(path)||!asksFirst(body))return;this.shot.wait();this.sender.wait()}async act(send,then,told=false){if(this.sending)return;this.sending=true;this.draw();
const r=await send();this.sending=false;if(!this.on)return;this.reread(then,r);if(!r.ok&&!told)this.view?.tell(r.message,true);this.draw()}reread(what,r){if(!r.ok&&r.code===NOT_SENT)return;if(what==="\
jobs")this.d.game.again("jobs",0);if(this.view)this.d.game.againHelp()}choose(planet){const f=findRelied(this.doc,HELP_PLACES.source);const list5="ok"in f?f.ok:null;const i=list5?[...list5.options].findIndex(
o=>o.value===(planet===null?"auto":String(planet))):-1;if(!list5||i<0)this.view?.tell(tr("That planet can’t be chosen now."),true);else if(list5.selectedIndex!==i&&this.d.game.may("ally-help")){list5.
selectedIndex=i;list5.dispatchEvent(new this.d.win.Event("change",{bubbles:true}));this.choosing={planet,until:Date.now()+6e3}}this.draw()}};var TRANSPORTS=new Set(["freighter","salvaged_freighter","transport_shuttle","tanker","bulk_carrier","ore_freighter"]);var FILE=/\/assets\/mountApp-[\w-]+\.js$/;var ESTIMATE="/fleet/fuel-estimate";var RATES=[
"sentinelSafe","noEscort","forcedRaid","definitions"];var SEARCH_MS=1e4;var has2=(o,...names)=>!!o&&names.every(n=>typeof o[n]==="function");function refused(e){const r=e?.response;const status=Number(
r?.status)||0;const said3=r?.data?.error??r?.data?.message;return{ok:false,stop:!status||status===429||status>=500||/HUMAN_CHALLENGE|SUDO/.test(String(r?.data?.code??"")),message:typeof said3==="strin\
g"&&said3&&said3.length<200?said3:status?tr`The game refused this (${status}).`:tr("No answer from the game.")}}var GameLink=class{win;load;found=null;client=null;data=null;user=null;help=null;view=null;rates=null;may;texts=null;constructor(win2,load=url=>import(url),may=()=>true){
this.win=win2;this.load=load;this.may=may}ready(){return this.found??=this.find().catch(e=>{console.warn("[Nexus Legacy Companion] The game’s own client was not found.",e)})}address(){const here=this.
win.location.origin;const names=[...[...this.win.document.querySelectorAll('link[rel="modulepreload"]')].map(l=>l.href),...this.win.performance.getEntriesByType("resource").map(e=>e.name)];return names.
find(n=>{try{const u=new URL(n);return u.origin===here&&FILE.test(u.pathname)}catch{return false}})??null}async find(){const url=this.address();if(!url)throw new Error("its file is not on this page");
for(const x of Object.values(await this.load(url))){if(!x)continue;if(typeof x.getState==="function"){let s;try{s=x.getState()}catch{continue}if(has2(s,"fetchPlanet","fetchShipyard","fetchResearch"))this.
data??=x;if(has2(s,"setCurrentPlanet","fetchUser"))this.user??=x;if(has2(s,"fetchMyJobs","ask"))this.help??=x;if(has2(s,"setSupplyDraft"))this.view??=x}else if(has2(x,"post","get","request")&&x.interceptors&&
String(x.defaults?.baseURL??"")==="/api")this.client??=x;else if(typeof x==="function"&&RATES.every(w=>String(x).includes(w)))this.rates??=x;else if(has2(x,"t","changeLanguage","getResourceBundle"))this.
texts??=x}if(!this.client)throw new Error("its request part was not recognised")}get sends(){return this.client}get canSupply(){return!!this.view}state(s){try{return s?.getState()??null}catch{return null}}planet(){
return Number(this.state(this.user)?.currentPlanetId)||null}player(){const u=this.state(this.user)?.user;return u?{commandCenter:!!u.commandCenterActive,fragments:Math.max(0,Math.floor(Number(u.precursorFragments)||
0))}:null}language(){const l=this.texts?.language;return typeof l==="string"&&l?l.toLowerCase():null}get hasTexts(){return!!this.texts}text(key2,otherwise){try{const said3=this.texts?.t(key2,{defaultValue:otherwise});
return typeof said3==="string"&&said3?said3:otherwise}catch{return otherwise}}shipDefs(){const l=this.state(this.data)?.shipDefs;return Array.isArray(l)&&l.length?l:null}async fleetTemplates(){if(!this.
may("command-center/fleet-templates"))return null;try{const old=this.state(this.data).fleetTemplates;await this.state(this.data).fetchFleetTemplates(true);const l=this.state(this.data).fleetTemplates;
return Array.isArray(l)&&l!==old?l:null}catch{return null}}campTier(id3){const l=this.state(this.data)?.pirateCamps;const c=Array.isArray(l)?l.find(x=>Number(x?.id)===id3):null;return c?.tier?String(c.
tier):null}researchLevel(key2){const l=this.state(this.data)?.researchList;const r=Array.isArray(l)?l.find(x=>x?.key===key2):null;const level=Math.max(0,Number(r?.level)||0);return r?.status==="comple\
ted"||(r?.status==="in_progress"||r?.status==="paused")&&level>=1?level:0}planets(){const l=this.state(this.user)?.planets;const at3=v=>v!==null&&v!==""&&Number.isFinite(Number(v))?Number(v):null;return(Array.
isArray(l)?l:[]).filter(p=>Number(p?.id)>0).map(p=>({id:Number(p.id),name:String(p.name??p.id),x:at3(p.systemX??null),y:at3(p.systemY??null),dead:p.securityZone==="dead"}))}setPlanet(id3){const s=this.
state(this.user);if(!has2(s,"setCurrentPlanet")||!this.planets().some(p=>p.id===id3)||!this.may(`planets/${id3}`))return false;try{s.setCurrentPlanet(id3);return true}catch{return false}}camp(id3){const l=this.
state(this.data)?.pirateCamps;const c=Array.isArray(l)?l.find(x=>Number(x?.id)===id3):null;return c?{tier:String(c.tier??""),x:c.systemX,y:c.systemY,dead:c.requiresDeadPlanetOrigin===true}:null}missions(){
const s=this.state(this.data);return Array.isArray(s?.fleetMissions)&&Number(s.maxFleetSlots)>0?{list:s.fleetMissions,max:Number(s.maxFleetSlots)}:null}get canRelocate(){const s=this.state(this.data);
return!!this.client&&has2(s,"fetchGalaxyFieldMarkers","estimateRelocateOutpost","fetchUserOutposts","fetchFleetMissions")&&Array.isArray(s.userOutposts)}outposts(){const l=this.state(this.data)?.userOutposts;
return Array.isArray(l)?l:[]}outpost(id3){return this.outposts().find(o=>Number(o?.id)===id3)??null}async belts(){if(!this.may("galaxy/field-index"))return null;try{const list5=()=>this.state(this.data).
galaxyFieldMarkers;const was=list5();await this.soon(this.state(this.data).fetchGalaxyFieldMarkers());for(let i=0;i<60&&list5()===was&&!was?.length;i++)await new Promise(done=>{this.win.setTimeout(done,
250)});const l=list5();return Array.isArray(l)&&l.length?l:null}catch{return null}}systemAt(id3){const l=this.state(this.data)?.galaxyMap;const s=Array.isArray(l)?l.find(x=>Number(x?.id)===id3):null;return s&&
Number.isFinite(s.x)&&Number.isFinite(s.y)?{x:s.x,y:s.y}:null}async moveCost(outpost3,field){if(!this.may(`outposts/${outpost3}/relocate/estimate`))return{ok:false,message:tr("The Companion is off."),
stop:true};try{return{ok:true,data:await this.soon(this.state(this.data).estimateRelocateOutpost(outpost3,field))}}catch(e){return refused(e)}}async movedAgain(){const s=this.state(this.data);try{if(this.
may("fleet/missions"))void Promise.resolve(s.fetchFleetMissions(true)).catch(()=>void 0);if(this.may("outposts"))await s.fetchUserOutposts(true)}catch{}}get canSurvey(){return!!this.client&&has2(this.
state(this.data),"fetchGalaxyMap","fetchSurveyCooldowns","fetchPlanetFleet","fetchFleetMissions")}map(){const l=this.state(this.data)?.galaxyMap;return Array.isArray(l)&&l.length?l:null}cooldowns(){const l=this.
state(this.data)?.surveyCooldowns;return Array.isArray(l)?l:[]}async readMap(){if(this.map())return true;return this.read("galaxy/map",()=>this.map(),async s=>{const asked2=await s.fetchGalaxyMap();for(let i=0;asked2===
false&&i<60&&!this.map()&&this.state(this.data)?.isGalaxyLoading;i++)await new Promise(done=>{this.win.setTimeout(done,250)})})}readCooldowns(){return this.read("fleet/survey-cooldowns",()=>this.state(
this.data)?.surveyCooldowns,s=>s.fetchSurveyCooldowns(true))}readFleets(){return this.read("fleet/missions",()=>this.state(this.data)?.fleetMissions,s=>s.fetchFleetMissions(true))}readShips(planet){return this.
read(`planets/${planet}/fleet`,()=>this.state(this.data)?.planetFleetById?.[planet]?.fleet,s=>s.fetchPlanetFleet(planet,true))}shipAt(planet,key2){const f=this.state(this.data)?.planetFleetById?.[planet];
if(!Array.isArray(f?.fleet)||!f.fleet.length&&(f.error||f.isLoading))return null;const s=f.fleet.find(x=>x?.definition?.key===key2);return{id:Number(s?.definition.id)||0,n:Math.max(0,Math.floor(Number(
s?.quantity)||0)),list:f.fleet}}fleetOf(planet){const f=this.state(this.data)?.planetFleetById?.[planet];if(!Array.isArray(f?.fleet)||!f.fleet.length&&(f.error||f.isLoading))return null;const ships={};
for(const x of f.fleet){const d=x?.definition;const n=Math.max(0,Math.floor(Number(x?.quantity)||0));if(!d?.key||!(Number(d.id)>0))continue;ships[d.key]={id:Number(d.id),n:n+(ships[d.key]?.n??0),hold:Number(
d.effectiveMiningCargoCapacity??d.miningCargoCapacity)||0,name:String(d.name??""),civil:d.shipClass==="civilian"}}return{list:f.fleet,ships}}artifacts(){const l=this.state(this.data)?.artifacts;return Array.
isArray(l)?l:null}readArtifacts(){return this.read("artifacts",()=>this.state(this.data)?.artifacts,s=>s.fetchArtifacts(true))}unlocks(feature){const l=this.state(this.data)?.researchList;return Array.
isArray(l)&&l.some(r=>Array.isArray(r?.effects)&&r.effects.some(e=>e?.type==="unlock_feature"&&e.feature===feature)&&this.researchLevel(String(r.key))>0)}home(){const l=this.state(this.user)?.planets;
return Array.isArray(l)?Number((l.find(p=>p?.isHomeworld)??l[0])?.id)||null:null}marketHubs(){const l=this.state(this.data)?.marketHubs;const at3=v=>v!=null&&v!==""&&Number.isFinite(Number(v))?Number(
v):null;return(Array.isArray(l)?l:[]).filter(x=>Number(x?.id)>0&&Number(x.systemId)>0&&x.isActive!==false).map(x=>({id:Number(x.id),name:String(x.name||x.systemName||x.id),system:Number(x.systemId),x:at3(
x.systemX),y:at3(x.systemY)}))}readMarketHubs(){return this.read("market/hubs",()=>this.state(this.data)?.marketHubs,s=>s.fetchMarketHubs())}get canMine(){const s=this.state(this.data);return!!this.client&&
has2(s,"fetchGalaxyFieldMarkers","fetchPlanetFleet","fetchFleetMissions")&&Array.isArray(s.userOutposts)}async miningCost(body){if(!this.client||!this.may(ESTIMATE.slice(1)))return{ok:false,message:tr(
"The Companion is off."),stop:true};try{return{ok:true,data:(await this.soon(this.client.post(ESTIMATE,body))).data}}catch(e){return refused(e)}}async leader(){if(!this.client||!this.may("leadership"))
return null;try{return(await this.soon(this.client.get("/leadership",{headers:{"x-bypass-read-cache":"1"}}))).data}catch{return null}}escortRisk(planet,ships,zone,leads){try{const book2=new Map((this.
shipDefs()??[]).map(s=>[s.id,s]));for(const x of this.state(this.data)?.planetFleetById?.[planet]?.fleet??[])if(x?.definition)book2.set(x.definition.id,x.definition);return String(this.rates?.({fleet:ships,
definitions:[...book2.values()],zone,training:false,forcedRaid:false,safeOpenMaxShips:0,hasAdditionalProtection:leads})?.risk??"")}catch{return""}}lacks(key2){const l=this.state(this.data)?.researchList;
return Array.isArray(l)&&l.some(x=>x?.key===key2)&&this.researchLevel(key2)===0}async read(address,list5,ask2){if(!this.may(address))return false;try{const was=list5();await this.soon(Promise.resolve(
ask2(this.state(this.data))));const now2=list5();return!!now2&&now2!==was}catch{return false}}soon(answer){let timer;return Promise.race([answer,new Promise((_,no2)=>{timer=this.win.setTimeout(()=>no2(
new Error("no answer")),2e4)})]).finally(()=>this.win.clearTimeout(timer))}planetName(id3){const l=this.state(this.user)?.planets;return String((Array.isArray(l)?l.find(p=>Number(p?.id)===id3):null)?.
name??"")}async systemOf(planet,words2,still){await this.ready();for(const q of new Set(words2.map(w=>w.trim()).filter(w=>w.length>1))){if(!still()||!this.client||!this.may("galaxy/search"))return void 0;
let timer;try{const late=new Promise(done=>{timer=this.win.setTimeout(()=>done(null),SEARCH_MS)});const r=await Promise.race([this.client.get(`/galaxy/search?q=${encodeURIComponent(q)}`),late]);const list5=r?.
data?.results;if(!Array.isArray(list5))return void 0;const system=Number(list5.find(x=>Number(x?.id)===planet)?.systemId);if(system>0)return system}catch{return void 0}finally{this.win.clearTimeout(timer)}}
return null}fleetAt(planet){const f=this.state(this.data)?.planetFleetById?.[planet];if(!Array.isArray(f?.fleet)||f.error)return null;return{loading:!!f.isLoading,empty:!f.fleet.length,transports:f.fleet.
filter(x=>TRANSPORTS.has(x?.definition?.key)).map(x=>({id:Number(x.definition.id),available:Math.max(0,Math.floor(Number(x.quantity)||0)),only:Array.isArray(x.definition.allowedCargo)?x.definition.allowedCargo.
map(String):[],capacity:Math.floor((Number(x.definition.cargoCapacity)||0)*(1+(Number(f.cargoBonus)||0)+(x.definition.key==="transport_shuttle"?Number(f.shuttleCargoBonus)||0:0)))}))}}againHelp(){const s=this.
state(this.help);if(!has2(s,"bumpList")||!this.may("ally-help"))return false;s.bumpList();return true}again(what,planet){const d=this.state(this.data);const f={planet:()=>d.fetchPlanet(planet,true),yard:()=>d.
fetchShipyard(planet,true),fleet:()=>d.fetchFleet(planet,true),research:()=>d.fetchResearch(true,planet),summary:()=>d.fetchActivitySummary(true),jobs:()=>this.state(this.help).fetchMyJobs(true),user:()=>this.
state(this.user).fetchUser()};const address={planet:`planets/${planet}`,yard:`planets/${planet}/shipyard`,fleet:`planets/${planet}/fleet`,research:"research",summary:"planets/activity-summary",jobs:"a\
lly-help/my-jobs",user:"auth/me"}[what];if(!this.may(address))return false;try{void Promise.resolve(f[what]()).catch(()=>void 0);return true}catch{return false}}get hubBalances(){const l=this.state(this.
data)?.hubBalances;return Array.isArray(l)?l:null}atHub(id3){return Object.fromEntries((this.hubBalances??[]).filter(b=>Number(b?.hubId)===id3&&Number(b.available)>=1).map(b=>[String(b.resource),Math.
floor(Number(b.available))]))}async hubs(){const s=()=>this.state(this.data);if(!has2(s(),"fetchHubBalances","fetchMarketHubs"))return null;try{if(!s().researchList?.length&&has2(s(),"fetchResearch")&&
this.may("research"))await this.soon(s().fetchResearch());if(s().researchList?.length&&!this.researchLevel("market_access"))return[];if(!this.may("market/my-balances"))return null;const was=this.hubBalances;
await this.soon(Promise.all([s().fetchHubBalances(),s().marketHubs?.length?null:s().fetchMarketHubs()]));if(this.hubBalances===was||!s().marketHubs?.length)return null;const at3=v=>v!==null&&v!==""&&Number.
isFinite(Number(v))?Number(v):null;return s().marketHubs.filter(h2=>h2?.isActive!==false).map(h2=>({id:Number(h2.id),name:String(h2.name??""),x:at3(h2.systemX),y:at3(h2.systemY),has:this.atHub(Number(
h2.id))}))}catch{return null}}supply(s){try{this.state(this.view).setSupplyDraft(s);return true}catch{return false}}};var CODE="UNSUPPORTED_AUTOMATION";var LOOK_MS=1e3;var HOUR=36e5;var MOST_SENT=60;var MOST_REPORTS=3;var ANSWER_MS=4e4;var SENT="sent";var WARNINGS="warnings";var Guard=class{d;over=false;timer=null;calls=[];constructor(d){
this.d=d}start(){if(!this.over&&this.timer===null)this.timer=this.d.win.setInterval(()=>this.look(),LOOK_MS)}stop(){this.over=true;if(this.timer!==null)this.d.win.clearInterval(this.timer);this.timer=
null}may(kind,what){if(this.over||this.d.off()||this.look())return false;const now2=Date.now();this.d.saved.write(SENT,[...this.sent(now2),[now2,kind,what]].slice(-MOST_SENT));return true}look(){if(this.
over)return false;const notice=this.d.saved.automationNotice();const w=this.warnings();if(!notice){if(w.handled!==null)this.d.saved.write(WARNINGS,{...w,handled:null});return false}if(short3(notice)===
w.handled)return false;this.trip({how:"cookie"});return true}refused(body,where,by){if(this.over||body?.code!==CODE)return;this.trip({how:"reply",where,by})}gameAsked(){const now2=Date.now();this.calls=
this.calls.filter(t=>t>now2-6e5&&t<=now2);this.calls.push(now2)}whose(path){const now2=Date.now();const l=this.sent(now2).filter(([at3,,what])=>what===path&&now2-at3<ANSWER_MS);return l.some(([,kind])=>kind===
"action")?"ours":l.length?"asked":"game"}accept(){const notice=this.d.saved.automationNotice();if(!notice)return true;const handled=short3(notice);const{reports:reports3}=this.warnings();for(const w of[
{handled,reports:reports3},{handled,reports:[]}])if(this.d.saved.write(WARNINGS,w)==="saved")return true;return false}report(){const r=this.warnings().reports.at(-1);if(!r)return"";const time5=t=>new Date(
t).toISOString().slice(0,19).replace("T"," ");return[`Automation warning, ${time5(r.at)} UTC, Companion ${r.version}`,r.how==="cookie"?"Seen in the game’s cookie.":`The game refused ${r.where}, whic\
h ${r.by==="ours"?"the Companion sent":r.by==="asked"?"the Companion had the game’s page send":"the game’s page sent by itself"}.`,`Sent by the game’s page in that tab, also for the Companion: ${r.
game[0]} in the last minute, ${r.game[1]} in the last ten.`,`The Companion’s requests in the hour before: ${r.sent.length}${r.sent.length===MOST_SENT?" or more":""}`,...r.sent.map(([at3,kind,what])=>`${time5(
at3)}  ${kind}  ${what}`)].join("\n")}trip(how){this.stop();const first2=!this.d.off();const sent2=this.sent(Date.now());this.d.warned();if(first2){const now2=Date.now();const within3=ms=>this.calls.filter(
t=>t>now2-ms).length;const w=this.warnings();const r={at:now2,version:this.d.version,...how,sent:sent2,game:[within3(6e4),within3(6e5)]};this.d.saved.write(WARNINGS,{...w,reports:[...w.reports,r].slice(
-MOST_REPORTS)})}}sent(now2){const l=this.d.saved.read(SENT);return Array.isArray(l)?l.filter(x=>Array.isArray(x)&&typeof x[0]==="number"&&x[0]>now2-HOUR&&x[0]<=now2+6e4):[]}warnings(){const w=this.d.
saved.read(WARNINGS);return{handled:typeof w?.handled==="string"?w.handled:null,reports:Array.isArray(w?.reports)?w.reports.filter(r=>typeof r?.at==="number"&&Array.isArray(r.sent)&&Array.isArray(r.game)):
[]}}};function short3(s){let n=5381;for(let i=0;i<s.length;i++)n=(Math.imul(n,33)^s.charCodeAt(i))>>>0;return n.toString(36)}var HEROES={"/buildings":".buildings-page>.bld-hero","/research":".research-page>.res-hero","/shipyard":".shipyard-page>.sy-hero"};var MOON={list:".moon-page>.moon-overview-missions",row:".moon-missio\
n-row",cargo:".moon-mission-cargo>span",pick:"select.moon-switcher"};var ROUTE_LIST={part:".logi-section:has(>.logi-routes-head)",search:".logi-routes-controls .logi-search input",paused:".logi-filter\
-chips .logi-filter-chip:nth-of-type(3)",folded:".logi-hub-group:not(:has(>.logi-routes-list)) .logi-hub-group-toggle"};var HEADERS={...HEROES,"/overview":".ov-hero"};var unread=kind=>`.reports-list .${kind}.unread`;var REPORT={battle:{each:unread("rep-battle")},mining:{each:`.reports-list :is(.rep-mining,.rep-raid).un\
read:is(:has(.rep-chip-lost),:has(.rep-outcome:not(.defender_won)))`,or:".reports-list :is(.rep-mining,.rep-raid).unread"},mine:{each:unread("rep-mine")},fieldScan:{each:`.espionage-tab ${unread("rep-\
survey")}`},swarmScout:{each:unread("rep-swarm-scout")},spy:{each:".espionage-tab .reports-list :is(.rep-spy,.rep-battle).unread"},cyber:{each:unread("rep-cyber")},survey:{each:`.surveys-tab ${unread(
"rep-survey")}:has(.survey-losses)`,or:`.surveys-tab ${unread("rep-survey")}`},pirate:{each:".pirates-tab .expedition-report-card.unread:not(.pirate-scout-report):is(:has(.expedition-losses),:has(.eve\
nt-defender_won),:has(.event-draw))",or:".pirates-tab .expedition-report-card.unread:not(.pirate-scout-report)"}};var XENO_REPORTS={unread:".xeno-report-list .xeno-report.unread",all:".xeno-reports"};
var GENESIS_REPORTS=".genesis-tab>.genesis-reports";var CORE={signal:".genesis-core .genesis-core-signal",run:".genesis-core .genesis-core-run"};var section=kind=>`.artifact-section:has(>.section-titl\
e.${kind})`;var ARTIFACTS={unknown:section("unidentified"),spare:section("inactive"),transcended:section("transcended"),ours:id3=>`.nlc-art .group[data-sec=${id3}]`,reset:".artifact-filter-row .artifa\
ct-filter-reset,.inventory-mark-actions input[type=checkbox]:checked"};var OUTPOST_STORAGE=".outpost-vitals-card";var BIG_GUNS=new Set(["missile_defense","laser_defense","railgun_defense","ion_defense","plasma_defense","shield_generator","ew_system"]);var GROUND=new Set(["aa_turret","garrison","defense_traps","st\
orage_cloaking"]);var raw=(per,level)=>level<=0?0:Math.floor(Math.abs(per)*level*1.07**level)*Math.sign(per);var DIAL=new Set(["ore_mine","silicate_mine","hydrogen_processor","alloy_foundry","rare_ext\
ractor","quantum_synthesizer","bio_complex","research_lab","p_shipyard","orbital_dock","construction_yard","molecular_assembler"]);var powerOf=(kind,key2,level)=>level===null||level===void 0||kind==="\
planet"&&!DIAL.has(key2)||!Number.isFinite(Number(level))?100:Number(level);var energyAt=(kind,per,level,power=100)=>(kind==="moon"?per*Math.max(0,level):raw(per,level))*power/100;function costPart(base,d,level,from){
if(base<=0||level<from||level<=0)return 0;const c=level<=10?base*d.costFactor**(level-1):base*d.costFactor**9*d.highFactor**(level-10);return Math.floor(d.doubleAfter>0&&level>d.doubleAfter?c*2:c)}function costAt(d,level){
const out2={};for(const r of RES){const c=costPart(d.base[r]??0,d,level,r==="alloys"?d.alloysFrom:1);if(c)out2[r]=c}return out2}var total=c=>RES.reduce((n,r)=>n+(c[r]??0),0);var TIME_CAP={garrison:15,
storage_cloaking:10,defense_traps:10};function timeWeight(d,level){const cap=TIME_CAP[d.key]??(BIG_GUNS.has(d.key)&&d.key!=="ew_system"?10:Infinity);return d.timeFactor**(Math.min(level,cap)-1)*(level>
cap?1.5**(level-cap):1)}function levelTime(b,level,speed){if(b.time!==null&&b.next>0)return Math.max(1,Math.round(b.time*timeWeight(b.def,level)/timeWeight(b.def,b.next)));return Math.max(1,Math.ceil(
Math.floor(b.def.time*timeWeight(b.def,level)/(BIG_GUNS.has(b.def.key)?3:1))*speed))}function output(b,p){const{def}=b;if(def.outputRes&&def.output>0)return[def.outputRes,def.output];if(def.key==="qua\
ntum_synthesizer")return["quantumDust",2];if(def.key==="bio_complex")return["bioExtract",1.35];if(def.key==="rare_extractor")return p.type==="ice"?["cryoIce",10]:p.type==="volcanic"?["plasmaCore",10]:
null;return null}function madeAt(b,p,level){const per=output(b,p)?.[1]??0;if(level<=0)return 0;if(b.def.key==="rare_extractor")return Math.floor(per*level*(1+.05*(level-1)));if(b.def.key==="bio_comple\
x")return per*level*1.07**level*(p.type==="terra"?2:1);return raw(per,level)}function gain(b,p){const out2={};const makes=output(b,p);const at3=b.power/100;if(makes){const extra=Math.round(at3*(madeAt(
b,p,b.next)-madeAt(b,p,b.next-1))*(p.makes[makes[0]]?.times??1));if(extra)out2[makes[0]]=extra}for(const[r,per]of b.def.uses){const n=Math.round(at3*(raw(per,b.next)-raw(per,b.next-1))*(p.makes[r]?.uses??
1));if(n)out2[r]=(out2[r]??0)-n}return out2}var storageAt=(d,level)=>level<=0?0:d.storageAll?Math.floor(d.storage*1.5**level):d.storage*level;var BARE={storage:1e4,people:200,growth:5};function roomGain(b,p){
const{def}=b;const{room}=p;const all=of2=>p.buildings.reduce((n,x)=>n+of2(x),0);const bonus=(has4,plain3)=>has4>0?has4/plain3:1;const step=of2=>of2(b.next)-of2(b.next-1);return{storage:Math.round(step(
l=>storageAt(def,l))*bonus(room.storage,BARE.storage+all(x=>storageAt(x.def,x.level)))),rare:def.storageAll?def.storage:0,people:Math.round(def.people*bonus(room.people,BARE.people+all(x=>x.def.people*
x.level))),growth:def.growth*bonus(room.growth,BARE.growth+all(x=>x.def.growth*x.level))}}function energyGain(b,p){const at3=level=>energyAt("planet",b.def.energy,level,b.power);const n=at3(b.next)-at3(
b.next-1);if(n<=0)return Math.round(n);const own=p.power[b.id];if(own&&own.raw>0)return Math.round(n*own.final/own.raw);const all=Object.values(p.power).filter(x=>x.raw>0);return Math.round(all.length?
n*all.reduce((t,x)=>t+x.final,0)/all.reduce((t,x)=>t+x.raw,0):n)}var LASER={weapon:"laser",armor:"medium"};var GUN_KIND={missile_defense:{weapon:"missile",armor:"heavy"},laser_defense:LASER,defense_platform:LASER,
railgun_defense:{weapon:"kinetic",armor:"heavy"},plasma_defense:{weapon:"plasma",armor:"medium"},ion_defense:{weapon:"ion",armor:"shielded"},ew_system:{armor:"light"}};var RAPID={fighter:{probe:5,spy_probe:5,
torpedo_frigate:4},interceptor:{fighter:4,scout:6,probe:5,spy_probe:5},cruiser:{fighter:4,scout:5,interceptor:2},battleship:{cruiser:4,missile_cruiser:4,interceptor:5},bomber:{missile_defense:3,laser_defense:3,
railgun_defense:3,plasma_defense:3,ion_defense:3,ew_system:3},missile_cruiser:{fighter:5,interceptor:4,bomber:3},carrier:{fighter:3,scout:5},torpedo_frigate:{battleship:3,dreadnought:2,titan:2},dreadnought:{
battleship:3,bomber:4,missile_cruiser:5,cruiser:7,interceptor:2,fighter:3,carrier:2},titan:{dreadnought:3,battleship:5,cruiser:8,missile_cruiser:5,bomber:5,carrier:5,fighter:15,interceptor:10,scout:20}};
var GUNS={missile_defense:[12,150],laser_defense:[10,170],railgun_defense:[9,130],plasma_defense:[6,170],ion_defense:[6,220],ew_system:[0,120],defense_platform:[10,170]};var spent=(d,level)=>{let n=0;
for(let l=1;l<=level;l++)n+=total(costAt(d,l));return n};function gunsAt(d,level){const g=GUNS[d.key];if(!g)return null;const n=spent(d,level);return{attack:Math.floor(n/1e3*g[0]),hp:Math.floor(n/1e3*
g[1])}}var shieldAt=(d,level)=>level<=0?0:Math.max(500*level,Math.floor(spent(d,level)/1e3*60));var partOf=key2=>BIG_GUNS.has(key2)?.8:GROUND.has(key2)?.5:.3;var repairCost=b=>shareOf(b,b.hitByPlayer?
.1:partOf(b.def.key)*b.damage/100);var topUpCost=(b,unpaid)=>shareOf(b,unpaid/100*partOf(b.def.key));function unpaidDamage(r,now2){const{starts,ends}=r;const done=!r.running||starts===null||ends===null?
0:ends<=starts?Number(now2>=ends):Math.max(0,Math.min(1,(now2-starts)/(ends-starts)));const paid2=Math.max(0,r.paid);const exact2=n=>Math.max(0,Math.round(n*1e8)/1e8);return exact2(exact2(Math.min(80,
r.damage)-paid2*done)-exact2(paid2-paid2*done))}function shareOf(b,share2){const out2={};for(const[r,n]of Object.entries(costAt(b.def,b.level)))out2[r]=Math.ceil(n*share2);return out2}var repairsAnytime=(key2,hitByPlayer)=>hitByPlayer||
BIG_GUNS.has(key2)||GROUND.has(key2);var canRepair=b=>b.damage>0&&!b.repairing&&(repairsAnytime(b.def.key,b.hitByPlayer)||!b.upgrading&&!b.pending);var ARTIFACT_SLOTS=3;function withFragments(seconds,n,bonus,mult){
if(n<=0)return seconds;return Math.max(1,Math.ceil(seconds*Math.max(.1,1-n*(.05+Math.max(0,bonus))*(1+Math.max(0,mult)))))}function evenly(buildings,wanted4){const l=buildings.filter(b=>!b.pinned&&b.workers>
0).sort((a,b)=>a.id-b.id);const all=l.reduce((n,b)=>n+b.workers,0);const left=all-Math.min(Math.max(0,wanted4),all);const keep=l.map(b=>{const x=b.workers*left/all;return{b,n:Math.floor(x),rest:x-Math.
floor(x)}});let more=left-keep.reduce((n,k2)=>n+k2.n,0);for(const k2 of[...keep].sort((a,b)=>b.rest-a.rest||a.b.id-b.b.id)){if(more<=0)break;k2.n++;more--}return new Map(keep.map(k2=>[k2.b.id,k2.b.workers-
k2.n]).filter(([,n])=>n>0))}function readyShips(o,now2){if(o.kind!=="build"||o.quantity<=1||o.status==="pending")return 0;let n=o.done;const from=o.at??o.starts;if(o.status==="in_progress"&&from!==null&&
o.ends!==null&&o.ends>from){const share2=Math.min(1,Math.max(0,(now2-from)/(o.ends-from)));n=Math.max(n,Math.min(o.quantity-1,Math.floor(o.units+(o.quantity-o.units)*share2+1e-6)))}return Math.max(0,n-
o.done)}var orderTime=(build,n,mult)=>Math.max(1,Math.ceil(build*n*mult));var repairTime=(build,n,mult)=>Math.max(1,Math.ceil(Math.ceil(build*.25)*n*mult));var repairShipTime=(build,n)=>Math.max(1,Math.
ceil(build*.5)*Math.max(1,n));var scrapTime=(build,n,mult)=>Math.max(1,Math.ceil(build*n*mult*.5));var MAINTENANCE={miner:15,ice_drill:25};var DEFAULT_VALUES={ore:1,silicates:2,hydrogen:1.5,alloys:8,cryoIce:3,
plasmaCore:6,bioExtract:10,quantumDust:6,darkMatter:6,antimatter:64};var worth=(a,values)=>RES.reduce((n,r)=>n+(a[r]??0)*values[r],0);var CACHE_GUARD_MS=3e4;var sureAt=e=>e.fresh?e.sentAt:e.sentAt-CACHE_GUARD_MS;var Store=class{entries=new Map;wrote=new Map;lately=new Map;listeners=new Set;get(key2){return this.entries.get(key2)}data(key2){
return this.entries.get(key2)?.data}all(prefix){const out2=[];for(const[k2,e]of this.entries)if(k2.startsWith(prefix))out2.push([k2,e]);return out2}put(key2,entry2){const held2=this.entries.get(key2);
const wroteAt=this.wrote.get(key2);if(wroteAt!==void 0&&sureAt(entry2)<wroteAt)return false;if(held2&&!isNewer(entry2,held2))return false;const did=this.lately.get(key2)?.filter(x=>sureAt(entry2)<x.at);
if(!did?.length)this.lately.delete(key2);this.entries.set(key2,did?.length?{...entry2,data:did.reduce((data,x)=>x.fn(data),entry2.data)}:entry2);for(const fn of this.listeners)fn(key2);return true}drop(which){
for(const k2 of[...this.entries.keys()])if(which(k2))this.entries.delete(k2)}markWritten(key2,at3){this.wrote.set(key2,Math.max(at3,this.wrote.get(key2)??0))}patch(key2,fn,at3){if(at3!==void 0)this.lately.
set(key2,[...this.lately.get(key2)??[],{at:at3,fn}]);const e=this.entries.get(key2);if(!e)return;this.entries.set(key2,{...e,data:fn(e.data),...at3!==void 0?{sentAt:Math.max(at3,e.sentAt),fresh:false}:
{}});for(const l of this.listeners)l(key2)}patchPart(key2,part,fn,at3){this.lately.set(key2,[...(this.lately.get(key2)??[]).filter(x=>x.part!==part),{at:at3,fn,part}]);const e=this.entries.get(key2);if(!e)
return;this.entries.set(key2,{...e,data:fn(e.data)});for(const l of this.listeners)l(key2)}onChange(fn){this.listeners.add(fn);return()=>this.listeners.delete(fn)}clockBack(now2){for(const[k2,e]of this.
entries)if(e.sentAt>now2)this.entries.delete(k2);for(const[k2,t]of this.wrote)if(t>now2)this.wrote.set(k2,now2);this.lately.clear()}clear(){this.entries.clear();this.wrote.clear();this.lately.clear()}dump(){
return[...this.entries]}writes(now2){return[...this.wrote].filter(([,t])=>t>now2-CACHE_GUARD_MS)}restore(rows2,wrote=[]){const acted=new Map(this.wrote);for(const[k2,t]of wrote){this.wrote.set(k2,Math.
max(t,this.wrote.get(k2)??0));const e=this.entries.get(k2);if(e&&sureAt(e)<t)this.entries.delete(k2)}for(const[k2,e]of rows2){if(sureAt(e)<(acted.get(k2)??-Infinity))continue;const now2=this.entries.get(
k2);if(!now2||!isNewer(now2,e))this.entries.set(k2,e)}}};function isNewer(next,held2){if(next.serverAt!==void 0&&held2.serverAt!==void 0){if(next.serverAt!==held2.serverAt)return next.serverAt>held2.serverAt;
if(next.revision!==void 0&&held2.revision!==void 0)return next.revision>=held2.revision;return next.sentAt>=held2.sentAt}if(next.sentAt<held2.sentAt)return false;if(held2.fresh&&!next.fresh&&!next.last&&
next.sentAt-held2.sentAt<CACHE_GUARD_MS)return false;return true}var AWAY_MS=10*6e4;var ROUND_MS=20*6e4;var FORMAT=4;var key=(kind,id3)=>`${kind}:${id3}`;function packUses(r,all){const list5=all[r.kind];for(const[k2,[,per]]of Object.entries(r.uses))if(!list5.some(x=>x[0]===
k2&&x[1]===per))list5.push([k2,per]);return list5.map(([k2,per])=>{const u=r.uses[k2];return u&&u[1]===per&&u[0]?`${u[0]}${u[2]===100?"":`*${u[2]}`}`:""}).join(",").replace(/,+$/,"")}function unpackUses(text,list5){
const levels=text.split(",");const out2={};list5.forEach(([k2,per],i)=>{const[level,power]=(levels[i]??"").split("*");if(level||!out2[k2])out2[k2]=[Number(level)||0,per,power===void 0?100:Number(power)||
0]});return out2}var drains=x=>{const list5=l=>Array.isArray(l)?l.filter(Array.isArray).map(([k2,per])=>[String(k2),Number(per)||0]):[];return{planet:list5(x?.planet),moon:list5(x?.moon)}};var pack=(r,all)=>[
r.kind==="moon"?1:0,r.id,r.name,r.produced,r.used,r.damaged,Object.entries(r.power).map(([k2,p])=>[k2,...p]),(r.lab?1:0)+(r.yard?2:0),r.readAt,r.energyAt,r.queue,r.landsAt??0,r.old==="all"?2:r.old?1:0,
r.oldAt??0,r.one??[],...r.dock===void 0?[]:[[r.labLevel??0,(r.arc?1:0)+(r.dock?2:0),...r.hurt??[]]],...r.dock===void 0||!r.uses?[]:[packUses(r,all)]];function unpack(raw2,all){if(!Array.isArray(raw2))
return null;const[kind,id3,name,produced,used,damaged3,power,flags,readAt,energyAt2,queue3,landsAt,old,oldAt,one2,more,uses]=raw2;if(![id3,produced,used,readAt,energyAt2].every(x=>typeof x==="number")||
!Array.isArray(power)||!Array.isArray(queue3))return null;return{kind:kind?"moon":"planet",id:id3,name:String(name??""),produced,used,damaged:typeof damaged3==="number"?damaged3:null,power:Object.fromEntries(
power.filter(Array.isArray).map(([k2,...p])=>[String(k2),p])),lab:!!(flags&1),yard:!!(flags&2),readAt,energyAt:energyAt2,queue:queue3.map(String),...Array.isArray(one2)&&one2.length?{one:one2.map(String)}:
{},...Array.isArray(more)?{labLevel:Number(more[0])||0,arc:!!(more[1]&1),dock:!!(more[1]&2),hurt:more.slice(2).map(String)}:{},...typeof uses==="string"?{uses:unpackUses(uses,all[kind?"moon":"planet"])}:
{},...landsAt?{landsAt}:{},...old?{old:old===2?"all":"energy",oldAt:Number(oldAt)||0}:{}}}function join(a,b){const full3=b.readAt>a.readAt||b.readAt===a.readAt&&(b.oldAt??0)>(a.oldAt??0)?b:a;const energy=b.
energyAt>a.energyAt?b:a;const out2={...full3,produced:energy.produced,used:energy.used,energyAt:energy.energyAt};const other=full3===a?b:a;if(full3.dock===void 0&&other.dock!==void 0)Object.assign(out2,
{labLevel:other.labLevel,arc:other.arc,dock:other.dock});delete out2.old;delete out2.oldAt;for(const x of[a,b])if(x.old&&x.oldAt>(x.old==="all"?out2.readAt:out2.energyAt)){out2.old=out2.old==="all"?"a\
ll":x.old;out2.oldAt=Math.max(out2.oldAt??0,x.oldAt)}return out2}var named2=l=>l.filter(q=>q.key).map(q=>`${q.key}>${q.target}`);var PlanetTable=class{rows=new Map;heavy=null;problem=null;name=null;lastSave="";seen="";near=new Set;due=new Set;built=new Map;rounds=new Map;d;constructor(d){
this.d=d}load(who){this.name=`planets:${who}`;this.seen=`seen:${who}`;this.rows.clear();const saved2=this.d.saved.read(this.name);this.take(saved2);if(saved2&&!(Number(saved2.v)>=FORMAT))for(const r of this.
rows.values())this.mark(r,"all",this.d.now());const away2=this.d.now()-(Number(this.d.saved.read(this.seen))||0);if(away2>AWAY_MS||away2<-6e4)for(const r of this.rows.values())this.mark(r,"all",this.d.
now());this.isOpen();this.onData("heavy");for(const kind of["place:","energy:"])for(const[k2]of this.d.store.all(kind))this.onData(k2);this.d.changed()}isOpen(){if(this.name)this.d.saved.write(this.seen,
this.d.now())}unload(){this.near.clear();this.due.clear();this.built.clear();this.rounds.clear();this.name=null;this.rows.clear()}otherTab(name){if(name!==this.name)return;this.take(this.d.saved.read(
name));this.check();this.d.changed()}inTime(row4){const latest2=this.d.now()+6e4;if(row4.readAt>latest2)row4.readAt=0;if(row4.energyAt>latest2)row4.energyAt=0;if(row4.oldAt!==void 0&&row4.oldAt>latest2)
row4.oldAt=this.d.now()}clockBack(){this.rounds.clear();for(const r of this.rows.values())this.inTime(r);this.save()}take(raw2){const{rows:rows2,heavy,uses}=raw2??{};const all=drains(uses);if(!this.heavy&&
Array.isArray(heavy))this.heavy=new Set(heavy.map(String));if(!Array.isArray(rows2))return;const known2=new Set(this.places().map(p=>key(p.kind,p.id)));for(const packed of rows2){const row4=unpack(packed,
all);if(!row4)continue;this.inTime(row4);const k2=key(row4.kind,row4.id);const mine=this.rows.get(k2);if(mine)this.rows.set(k2,join(mine,row4));else if(!known2.size||known2.has(k2))this.rows.set(k2,row4)}}save(){
if(!this.name)return;this.take(this.d.saved.read(this.name));const uses={planet:[],moon:[]};const all=[...this.rows.values()].map(r2=>pack(r2,uses));const heavy=this.heavy?{heavy:[...this.heavy]}:{};const text=JSON.
stringify([all,heavy,uses]);if(text===this.lastSave)return;this.lastSave=text;let r=this.d.saved.write(this.name,{v:FORMAT,...heavy,uses,rows:all});this.problem=r==="saved"?null:r;for(let n=Math.floor(
all.length*.8);r==="too-big"&&n>0;n=Math.floor(n*.8))r=this.d.saved.write(this.name,{v:FORMAT,...heavy,uses,rows:[...all].sort((x,y)=>Number(x[0])-Number(y[0])).slice(0,n)})}onData(k2){const what=k2.split(
":")[0];if(what==="place"||what==="energy"){const e=this.d.store.get(k2);if(e)this.fill(e.data,e.sentAt,sureAt(e))}else if(k2==="activity")this.compare();else if(k2==="incoming")this.incoming();else if(k2===
"heavy"){const h2=this.d.store.data(k2);if(!h2)return;this.heavy=new Set(h2);this.save()}}fill(p,at3,sure){const k2=key(p.kind,p.id);const held2=this.rows.get(k2);const full3=p.damaged!==void 0&&p.power!==
void 0;if(!full3&&!held2)return;const places2=this.places();if(!held2&&places2.length&&!places2.some(x=>key(x.kind,x.id)===k2))return;if(held2?.old&&sure<held2.oldAt)return;const row4=held2?{...held2}:
{kind:p.kind,id:p.id,name:"",produced:0,used:0,damaged:null,power:{},lab:false,yard:false,readAt:0,energyAt:0,queue:this.queueNow(p.kind,p.id)};if(p.name)row4.name=p.name;if(at3>=row4.energyAt){row4.produced=
p.produced;row4.used=p.used;row4.energyAt=at3}if(full3&&at3>=row4.readAt){row4.damaged=p.damaged;row4.power=p.power;row4.uses=p.uses??{};row4.hurt=p.hurt??[];row4.lab=!!p.lab;row4.labLevel=p.labLevel??
0;row4.arc=!!p.arc;row4.yard=!!p.yard;row4.dock=!!p.dock;if(p.one?.length)row4.one=p.one;else delete row4.one;row4.readAt=at3;if(row4.landsAt!==void 0&&sure+this.d.serverNow()-this.d.now()>row4.landsAt)
delete row4.landsAt}if(row4.old&&(full3||row4.old==="energy")){this.due.delete(k2);if(!this.near.delete(k2))this.rounds.set(k2,at3);delete row4.old;delete row4.oldAt}this.rows.set(k2,row4);this.save();
this.d.changed()}places(){return(this.d.store.data("activity")??[]).flatMap(p=>[{kind:"planet",id:p.id,name:p.name,queue:named2(p.build.items)},...p.moons.map(m=>({kind:"moon",id:m.id,name:m.name,queue:named2(
m.build.items)}))])}queueNow(kind,id3){return this.places().find(p=>p.kind===kind&&p.id===id3)?.queue??[]}reach(row4,k2){return row4.power[k2]||row4.uses?.[k2]||row4.one?.includes(k2)||k2==="research_\
lab"||k2==="orbital_dock"||k2.includes("shipyard")?"all":"energy"}done(kind,id3,building2,level){const k2=key(kind,id3);const row4=this.rows.get(k2);if(!row4)return;const item=`${building2}>${level}`;
this.mark(row4,this.reach(row4,building2),this.d.now(),true);if(row4.queue.includes(item)){row4.queue=row4.queue.filter(q=>q!==item);this.built.set(k2,(this.built.get(k2)??new Set).add(item))}this.save();
this.check()}compare(){const now2=this.places();if(!now2.length)return;const have2=new Set(now2.map(p=>key(p.kind,p.id)));for(const k2 of this.rows.keys())if(!have2.has(k2))this.rows.delete(k2);for(const p of now2){
const row4=this.rows.get(key(p.kind,p.id));if(!row4){this.onData(`place:${p.kind}:${p.id}`);continue}if(p.name)row4.name=p.name;const built=this.built.get(key(p.kind,p.id));for(const q of built??[])if(!p.
queue.includes(q))built.delete(q);const queue3=p.queue.filter(q=>!built?.has(q));const gone=row4.queue.filter(q=>!queue3.includes(q)).map(q=>q.split(">")[0]);if(gone.length)this.mark(row4,gone.some(k2=>this.
reach(row4,k2)==="all")?"all":"energy",this.d.now(),true);row4.queue=queue3}this.save();this.check()}incoming(){for(const f of this.d.store.data("incoming")??[]){const row4=this.rows.get(key(f.kind||"\
planet",f.id));if(row4&&f.at>this.d.serverNow())row4.landsAt=Math.max(row4.landsAt??0,f.at)}this.save()}mark(row4,what,at3,own=false){if((what==="all"?row4.readAt:row4.energyAt)>at3+CACHE_GUARD_MS)return;
if(own)this.near.add(key(row4.kind,row4.id));row4.old=row4.old==="all"?"all":what;row4.oldAt=Math.max(row4.oldAt??0,at3)}allChanged(at3){for(const k2 of this.rows.keys())this.due.add(k2);this.markOld(
"energy",at3)}markOld(what,at3,kind,id3){for(const r of this.rows.values())if(kind===void 0||r.kind===kind&&r.id===id3){this.mark(r,kind==="moon"?"all":what,at3,kind!==void 0)}this.save();this.check()}check(){
if(!this.name||!this.d.needed()||!this.d.mayRead())return;const now2=this.d.now();let landed=false;const spare=p=>{const r=this.rows.get(key(p.kind,p.id));return r?r.produced-r.used:-Infinity};for(const p of[
...this.places()].sort((a,b)=>spare(a)===spare(b)?0:spare(a)-spare(b))){const row4=this.rows.get(key(p.kind,p.id));const full3=`place:${p.kind}:${p.id}`;const path=`${p.kind}s/${p.id}`;if(!row4){this.
d.want(full3,path,"table",1);continue}if(!row4.uses&&row4.old!=="all")this.mark(row4,"all",now2);if(row4.landsAt!==void 0&&this.d.serverNow()>row4.landsAt+5e3){delete row4.landsAt;this.mark(row4,"all",
now2,true);landed=true}const near=this.near.has(key(p.kind,p.id));const why2=near?"time":"table";if(row4.old==="all")this.d.want(full3,path,why2,row4.oldAt);else if(row4.old==="energy"&&(near||this.due.
has(key(p.kind,p.id))||now2>=(this.rounds.get(key(p.kind,p.id))??0)+ROUND_MS)){if(p.kind==="planet")this.d.want(`energy:planet:${p.id}`,`${path}/resource-snapshot?verifyProduction=1`,why2,row4.oldAt);else
this.d.want(full3,path,why2,row4.oldAt)}}if(landed)this.save()}energyBuilding(kind,id3,building2){for(const[k2,p]of Object.entries(this.rows.get(key(kind,id3))?.power??{}))if(p[2]===building2)return{key:k2,
level:p[0]};return void 0}repairQueued(kind,id3){const r=this.rows.get(key(kind,id3));if(r?.damaged)r.damaged--;else r?.hurt?.pop()}list(kind){return[...this.rows.values()].filter(r=>r.kind===kind)}stop(){
this.name=null}};function shortfall(row4,queue3){const gap=Math.round(row4.used-row4.produced);if(gap<=0)return 0;const at3=(per,level,power)=>energyAt(row4.kind,per,level,power);const all=Object.values(
row4.power).reduce((n,[level,per,,times2])=>n+(times2===0?0:at3(per,level)),0);const usual=all>0&&row4.produced>0?row4.produced/all:1;let coming=0;const ends={};for(const q of queue3){const now2=(row4.
power[q.key]??row4.uses?.[q.key])?.[0];if(now2===void 0||q.op==="repair"||(q.op==="demolish"?q.target>=now2:q.target<=now2))continue;const other=ends[q.key];ends[q.key]=other===void 0?q.target:q.op===
"demolish"?Math.min(other,q.target):Math.max(other,q.target)}for(const[k2,target]of Object.entries(ends)){const p=row4.power[k2];const u=row4.uses?.[k2];if(p)coming+=(at3(p[1],target)-at3(p[1],p[0]))*
(p[3]??usual);else if(u)coming+=at3(u[1],target,u[2])-at3(u[1],u[0],u[2])}return coming>=gap?0:gap}var MINING_SHIPS=[["miner",word("Mining Vessel")],["gas_collector",word("Gas Collector")],["ice_drill",word("Ice Drill")],["excavator",word("Excavator")]];var MAINTAINED=new Set(["miner","ice_drill"]);
var RES_NAME=said({ore:word("Ore"),silicates:word("Silicates"),hydrogen:word("Hydrogen"),alloys:word("Alloys"),cryoIce:word("Cryo Ice"),quantumDust:word("Quantum Dust"),plasmaCore:word("Plasma Core"),
bioExtract:word("Bio Extract"),darkMatter:word("Dark Matter"),antimatter:word("Antimatter")});var HOUR2=36e5;var DONE=new Set(["completed","cancelled","failed","destroyed","lost","returned"]);var OUTPOSTS_TAB="\
.mining-tabs .mining-tab:nth-of-type(2)";var researchTab=id3=>({path:`/research?branch=${id3}`,press:[TABS.find(t=>t.id===id3).selector]});var PAUSED_ROUTES={path:"/logistics",press:[ROUTE_LIST.paused],
clear:ROUTE_LIST.search,find:{each:ROUTE_LIST.part,to:"start",open:ROUTE_LIST.folded}};var fleet=(tab2,find2)=>({path:`/fleet?tab=${tab2}`,...find2?{find:find2}:{}});var artifacts=(kind,section2,...more)=>({
...researchTab("artifacts"),shows:{artifacts:[section2,...more]},find:{each:`${ARTIFACTS.ours(section2)},${ARTIFACTS[kind]}`,or:more.length?`${more.map(ARTIFACTS.ours).join()},${ARTIFACTS.transcended}`:
void 0,to:"start",open:ARTIFACTS.reset}});var free=q=>q.items.length===0&&q.used===0;var colonies=c=>c.store.data("activity")??[];var moons=c=>colonies(c).flatMap(p=>p.moons);var missions=c=>c.store.data(
"missions")?.missions.filter(m=>!DONE.has(m.status));var ahead=(c,t)=>t==null||t>c.now;var row=(c,kind,id3)=>c.rows[kind].find(r=>r.id===id3);var research=c=>c.store.data("research");var upgrading=(q,key2)=>q.
items.some(i=>i.key===key2&&i.on&&i.op!=="repair");function fullOf(s,now2){const hours=Math.max(0,now2-s.asOf)/HOUR2;return Object.keys(s.cap).filter(r=>{const cap=s.cap[r];return cap>0&&(s.amount[r]??
0)+(s.rate[r]??0)*hours>=cap-.5})}function openYards(c,p){const r=row(c,"planet",p.id);return[...r?.yard&&!upgrading(p.build,"p_shipyard")?["Planetary Shipyard"]:[],...r?.dock&&!upgrading(p.build,"orb\
ital_dock")?["Orbital Shipyard"]:[]]}function idleYards(c,p){const open2=openYards(c,p);const{items}=p.yard;if(free(p.yard))return open2;if(!c.heavy||items.length===0||items.some(i=>!i.key))return[];return open2.
filter(y=>!items.some(i=>c.heavy.has(i.key)===(y==="Orbital Shipyard")))}var oneOfTwo=(r,y)=>r?.yard&&r.dock?{yard:y==="Orbital Shipyard"?"orbital":"planetary"}:{};function pickerYards(c,kind,id3){const r=row(
c,kind,id3);if(kind==="moon"){const m=moons(c).find(x=>x.id===id3);return m&&r?free(m.yard)&&r.yard&&!upgrading(m.build,"orbital_shipyard")?[{queue:"shipyard",name:"Dockyard"}]:[]:void 0}const p=colonies(
c).find(x=>x.id===id3);return p&&r?.dock!==void 0?idleYards(c,p).map(y=>({queue:"shipyard",name:y,...oneOfTwo(r,y)})):void 0}var buildIdle=p=>free(p.build);var researchIdle=(c,p)=>p.researchEnds===null&&
canResearch(c,p);var planetOf=(c,id3)=>colonies(c).find(p=>p.id===id3);var idleBuild=(c,id3)=>{const p=planetOf(c,id3);return p&&buildIdle(p)?[{queue:"building",name:"Construction"}]:[]};var idleResearch=(c,id3)=>{
const p=planetOf(c,id3);return p&&researchIdle(c,p)?[{queue:"research",name:"Research"}]:[]};function storage(c,kind,go2){const names=new Map;if(kind==="planet")for(const p of colonies(c))names.set(p.
id,p.name);if(kind==="moon")for(const m of moons(c))names.set(m.id,m.name);if(kind==="outpost"){for(const o of c.store.data("outposts")??[])if(!o.moving)names.set(o.id,o.name)}return c.store.all(`stoc\
k:${kind}:`).flatMap(([,e])=>{const name=names.get(e.data.id);const full3=name===void 0?[]:fullOf(e.data,c.now);return full3.length?[{id:`${kind}${e.data.id}`,text:tr`Storage full: ${name}, ${full3.map(
r=>RES_NAME[r]).join(", ")}`,go:go2(e.data.id)}]:[]})}function repairable(c,l,key2){if(l.ships.some(s=>s.key==="repair_ship"&&s.qty>0))return true;const r=l.kind==="planet"||l.kind==="moon"?row(c,l.kind,
l.id):void 0;if(!r)return true;if(r.kind==="moon")return r.yard&&!upgrading(moons(c).find(m=>m.id===l.id)?.build??NOTHING,"orbital_shipyard");const p=colonies(c).find(x=>x.id===l.id);if(!p||r.dock===void 0)
return true;const open2=openYards(c,p);return c.heavy?open2.includes(c.heavy.has(key2)?"Orbital Shipyard":"Planetary Shipyard"):open2.length>0}var NOTHING={items:[],used:0};function damaged(c,maintenance){
return(c.store.data("ships")??[]).flatMap(l=>{if(l.kind!=="planet"&&l.kind!=="moon")return[];const n=l.ships.filter(s=>MAINTAINED.has(s.key)===maintenance&&s.damaged>0&&(maintenance||repairable(c,l,s.
key))).reduce((a,s)=>a+s.damaged,0);if(!n)return[];return[{id:`${l.kind}${l.id}`,text:`${maintenance?tr("Ship maintenance"):tr("Ship repairs")}: ${l.name}, ${many(n,"{0} ship","{0} ships",n)}`,go:l.kind===
"planet"?{path:"/shipyard",planet:l.id}:moon(l.id,"garrison")}]})}var moon=(id3,view)=>{const tab2=v=>`nav.moon-workspace-tabs button[aria-controls="moon-view-${v}"]`;return{path:`/moons/${id3}`,...!view?
{}:view==="buildings"?{press:[tab2(view)]}:{press:[tab2("fleet"),`nav.moon-workspace-subtabs button[aria-controls="moon-fleet-view-${view}"]:enabled`]}}};var outpost=(c,id3)=>{const at3=(c.store.data(
"outposts")??[]).findIndex(o=>o.id===id3);return{path:"/mining",press:[OUTPOSTS_TAB,...at3>=0?[`.outpost-selector-row .outpost-selector-btn:nth-of-type(${at3+1})`]:[]]}};var REPORT_LINES=[["battle","r\
eports",word("Battle reports"),"battleReports"],["mining","reports",word("Mining reports with losses"),"miningReports"],["mine","reports",word("Minefield reports")],["fieldScan","espionage",word("Fiel\
d scan reports")],["swarmScout","reports",word("Swarm scout reports")],["spy","espionage",word("Spy reports")],["cyber","reports",word("Cyber reports")],["survey","surveys",word("Survey reports with l\
osses"),"surveyReports"],["pirate","pirates",word("Pirate reports with losses"),"pirateReports"]];function canResearch(c,p){const r=row(c,"planet",p.id);const easiest=research(c)?.lab;return!!r?.lab&&
!r.arc&&!upgrading(p.build,"research_lab")&&easiest!=null&&(r.labLevel??Infinity)>=easiest}function onBoard(c){const m=missions(c);return m&&new Set(m.flatMap(x=>x.artifacts??[]))}function reports(c){
const u=c.store.data("unread");if(!u)return[];return REPORT_LINES.flatMap(([kind,tab2,label2,list5])=>{let ids2;if(list5){const held2=c.store.data(list5);ids2=u[kind]>0&&held2?held2.filter(r=>r.alert).
map(r=>r.id):[]}else ids2=Array.from({length:u[kind]},(_,i)=>i);return ids2.map(i=>({id:`${kind}${i}`,text:tr(label2),group:tr(label2),go:fleet(tab2,{...REPORT[kind],to:"center",stay:true})}))})}var BADGES=[
{id:"station-attack",label:word("Station attack"),menu:"station",rank:0,needs:["alarms"],causes:c=>(c.store.data("alarms")??[]).filter(a=>ahead(c,a.at)).map(a=>({id:`${a.id}`,text:tr`Station attack: ${a.
name||tr("your station")}`,until:a.at,go:{path:"/alliance/station-operations"}}))},{id:"storage",label:word("Storage full"),menu:"overview",rank:1,needs:["activity","empire"],causes:c=>storage(c,"plan\
et",id3=>({path:"/overview",planet:id3}))},{id:"build-idle",label:word("Build idle"),menu:"buildings",rank:2,needs:["activity"],causes:c=>colonies(c).filter(p=>buildIdle(p)&&!c.muted("planet",p.id,"bu\
ilding")).map(p=>({id:`${p.id}`,text:tr`Build idle: ${p.name}`,go:{path:"/buildings",planet:p.id}}))},{id:"repairs",label:word("Building repairs"),menu:"buildings",rank:3,needs:["activity","table"],causes:c=>c.
rows.planet.flatMap(r=>{const queue3=colonies(c).find(p=>p.id===r.id)?.build.items??[];const n=(r.damaged??0)+(r.hurt??[]).filter(k2=>!queue3.some(q=>q.key===k2)).length;return n?[{id:`${r.id}`,text:tr`Building repairs: ${r.
name}, ${many(n,"{0} building","{0} buildings",n)}`,go:{path:"/buildings",planet:r.id,shows:{hurt:true}}}]:[]})},{id:"energy",label:word("Negative energy"),menu:"buildings",rank:3,needs:["activity","t\
able"],causes:c=>colonies(c).flatMap(p=>{const r=row(c,"planet",p.id);const n=r?shortfall(r,p.build.items):0;return n?[{id:`${p.id}`,text:tr`Negative energy: ${p.name}, ${n} short`,go:{path:"/building\
s",planet:p.id,shows:{cat:"Energy"}}}]:[]})},{id:"research-idle",label:word("Research idle"),menu:"research",rank:2,needs:["activity","table","research"],causes:c=>colonies(c).filter(p=>researchIdle(c,
p)&&!c.muted("planet",p.id,"research")).map(p=>({id:`${p.id}`,text:tr`Research idle: ${p.name}`,go:{path:"/research",planet:p.id,table:true}}))},{id:"artifacts",label:word("Free artifact slot"),menu:"\
research",rank:5,needs:["artifacts","missions"],causes:c=>{const a=c.store.data("artifacts");const away2=onBoard(c);return a&&away2&&a.active<c.artifactSlots&&a.spare.some(id3=>!away2.has(id3))?[{id:"\
active",text:tr`Free artifact slot: ${a.active} of ${c.artifactSlots} active`,go:artifacts("spare","inactive","transcended")}]:[]}},{id:"study",label:word("Artifact ready to study"),menu:"research",rank:5,
needs:["artifacts","research","missions"],causes:c=>{const a=c.store.data("artifacts");const slots2=research(c)?.study;const away2=onBoard(c);if(!a||slots2===void 0||!away2)return[];const n=Math.min(a.
unknown.filter(id3=>!away2.has(id3)).length,Math.max(0,slots2-a.studying.length));return Array.from({length:n},(_,i)=>({id:`${i}`,text:tr("Artifacts ready to study"),group:tr("Artifacts ready to study"),
go:artifacts("unknown","unidentified")}))}},{id:"trader",label:word("Trader summon ready"),menu:"research",rank:5,needs:["trader"],causes:c=>{const t=c.store.data("trader");return t&&(t.next===null||t.
next<=c.now)?[{id:"summon",text:tr("Trader: summon ready"),go:researchTab("recycling")}]:[]}},{id:"yard-idle",label:word("Shipyard idle"),menu:"shipyard",rank:2,needs:["activity","table"],causes:c=>colonies(
c).flatMap(p=>idleYards(c,p).filter(y=>!c.muted("planet",p.id,"shipyard",oneOfTwo(row(c,"planet",p.id),y).yard)).map(y=>({id:`${p.id}${y}`,text:tr`Shipyard idle: ${`${p.name}${row(c,"planet",p.id)?.dock?
`, ${tr(y)}`:""}`}`,go:{path:"/shipyard",planet:p.id}})))},{id:"ship-repairs",label:word("Ship repairs"),menu:"shipyard",rank:3,needs:["ships","activity","table"],causes:c=>damaged(c,false)},{id:"ship\
-maintenance",label:word("Ship maintenance"),menu:"shipyard",rank:3,needs:["ships"],causes:c=>damaged(c,true)},{id:"reports",label:word("Unread reports, without routine ones"),menu:"fleet",tab:c=>c.go.
path.split("tab=")[1]??"reports",rank:6,needs:["unread","battleReports","surveyReports","pirateReports","miningReports"],causes:reports},{id:"wormhole",label:word("Wormhole run waiting"),menu:"fleet",
tab:"wormholes",rank:1,needs:["wormholeRuns"],causes:c=>(c.store.data("wormholeRuns")??[]).filter(r=>r.waiting).map(r=>({id:`${r.id}`,text:tr("Wormhole: run waiting for you"),group:tr("Wormhole runs w\
aiting for you"),go:fleet("wormholes")}))},{id:"contracts",label:word("Contracts to claim"),menu:"fleet",tab:"pirates",rank:5,needs:["contracts"],causes:c=>(c.store.data("contracts")??[]).filter(b=>ahead(
c,b.until)).map(b=>({id:`${b.id}`,text:tr("Contracts to claim"),group:tr("Contracts to claim"),until:b.until,go:fleet("pirates")}))},{id:"genesis",label:word("Genesis bases"),menu:"fleet",tab:"genesis",
rank:5,needs:["bases"],causes:c=>(c.store.data("bases")?.open??[]).filter(b=>ahead(c,b.until)).map(b=>({id:`${b.id}`,text:b.place?tr`Genesis base: ${b.place}`:tr("Genesis base: found"),until:b.until,go:fleet(
"genesis")}))},{id:"genesis-reports",label:word("New Genesis reports"),menu:"fleet",tab:"genesis",rank:6,needs:["bases"],causes:c=>c.genesisSeen===void 0?[]:(c.store.data("bases")?.reports??[]).filter(
t=>t>c.genesisSeen).map((t,i)=>({id:`${t}-${i}`,text:tr("New Genesis reports"),group:tr("New Genesis reports"),go:fleet("genesis",{each:GENESIS_REPORTS,to:"start"})}))},{id:"genesis-core",label:word("\
Genesis Core signal or decision"),menu:"fleet",tab:"genesis",rank:1,needs:["core"],causes:c=>{const x=c.store.data("core");const out2=[];if(x?.decision&&ahead(c,x.decision.until))out2.push({id:`d${x.decision.
id}`,text:tr("Genesis Core: decision needed"),until:x.decision.until,go:fleet("genesis",{each:CORE.run,to:"start"})});if(x?.signal&&ahead(c,x.signal.until))out2.push({id:`s${x.signal.id}`,text:tr("Gen\
esis Core: signal found"),until:x.signal.until,go:fleet("genesis",{each:CORE.signal,to:"start"})});return out2}},{id:"xeno",label:word("Xeno reports unread"),menu:"fleet",tab:"xeno",rank:6,needs:["xen\
o"],causes:c=>(c.store.data("xeno")?.unread??[]).map(id3=>({id:`${id3}`,text:tr("Xeno reports"),group:tr("Xeno reports"),go:fleet("xeno",{each:XENO_REPORTS.unread,or:XENO_REPORTS.all,to:"center",stay:true})}))},
{id:"dig",label:word("Dig site ready"),menu:"fleet",tab:"xeno",rank:5,needs:["xeno"],causes:c=>{const s=c.store.data("xeno")?.site;return s&&ahead(c,s.ends)?[{id:"site",text:s.place?tr`Dig site ready: ${s.
place}`:tr("Dig site ready"),until:s.ends,go:fleet("xeno")}]:[]}},{id:"expedition-slot",label:word("Expedition slot open"),menu:"fleet",tab:"expeditions",rank:5,needs:["missions","research"],causes:c=>{
const m=missions(c);const n=m&&research(c)?.expeditions?Math.max(0,2-m.filter(x=>x.type==="expedition").length):0;return Array.from({length:n},(_,i)=>({id:`${i}`,text:tr("Expedition slots open"),group:tr(
"Expedition slots open"),go:fleet("expeditions")}))}},{id:"patrol-slot",label:word("Patrol slot open"),menu:"fleet",tab:"patrol",rank:5,needs:["patrol"],causes:c=>{const p=c.store.data("patrol");return Array.
from({length:p?Math.max(0,p.total-p.used):0},(_,i)=>({id:`${i}`,text:tr("Patrol slots open"),group:tr("Patrol slots open"),go:fleet("patrol")}))}},{id:"routes",label:word("Route paused"),menu:"logisti\
cs",rank:5,needs:["routes"],causes:c=>(c.store.data("routes")??[]).map(r=>({id:`${r.id}`,text:tr`Route paused: ${r.from} to ${r.to}`,go:PAUSED_ROUTES}))},{id:"camps",label:word("Pirate camps to attack"),
menu:"fleet",tab:"pirates",tabOnly:true,rank:7,needs:["camps","missions"],causes:c=>{const m=missions(c);return m?(c.store.data("camps")??[]).filter(x=>!m.some(y=>y.camp===x.id)).map(x=>({id:`${x.id}`,
text:tr("Pirate camps to attack"),group:tr("Pirate camps to attack"),go:fleet("pirates")})):[]}},{id:"wormholes",label:word("Wormholes to explore"),menu:"fleet",tab:"wormholes",tabOnly:true,rank:7,needs:[
"wormholes","missions","wormholeRuns"],causes:c=>{const m=missions(c);const runs=c.store.data("wormholeRuns");return m&&runs?(c.store.data("wormholes")??[]).filter(w=>ahead(c,w.ends)&&!m.some(x=>x.wormhole===
w.id)&&!runs.some(r=>r.wormhole===w.id)).map(w=>({id:`${w.id}`,text:tr("Wormholes to explore"),group:tr("Wormholes to explore"),until:w.ends,go:fleet("wormholes")})):[]}},{id:"surveys",label:word("Ano\
malies and freight"),menu:"fleet",tab:"surveys",tabOnly:true,rank:7,needs:["surveyWork","surveyReports","missions"],causes:c=>{const m=missions(c);if(!m)return[];return(c.store.data("surveyWork")??[]).
filter(s=>!m.some(x=>x.report===s.id)).flatMap(s=>[...s.open!==void 0&&s.open>c.now?[{id:`a${s.id}`,text:tr("Anomalies to investigate"),group:tr("Anomalies to investigate"),until:s.open,go:fleet("surv\
eys")}]:[],...s.freight!==void 0&&s.freight>c.now?[{id:`f${s.id}`,text:tr("Freight to collect"),group:tr("Freight to collect"),until:s.freight,go:fleet("surveys")}]:[]])}},{id:"debris",label:word("Deb\
ris to collect"),menu:"fleet",tab:"debris",tabOnly:true,grey:true,rank:8,needs:["debris","missions","research"],causes:c=>{const m=missions(c);return m&&research(c)?.salvage?(c.store.data("debris")??[]).
filter(d=>ahead(c,d.ends)&&!m.some(x=>x.debris===d.id)).map(d=>({id:`${d.id}`,text:tr("Debris to collect"),group:tr("Debris to collect"),until:d.ends,go:fleet("debris")})):[]}},{id:"moon-build",label:word(
"Build idle on moons"),menu:"moons",rank:2,needs:["activity"],causes:c=>moons(c).filter(m=>free(m.build)&&!c.muted("moon",m.id,"building")).map(m=>({id:`${m.id}`,text:tr`Build idle: ${m.name}`,go:moon(
m.id,"buildings")}))},{id:"moon-yard",label:word("Moon Dockyard idle"),menu:"moons",rank:2,needs:["activity","table"],causes:c=>moons(c).filter(m=>pickerYards(c,"moon",m.id)?.length&&!c.muted("moon",m.
id,"shipyard")).map(m=>({id:`${m.id}`,text:tr`Moon Dockyard idle: ${m.name}`,go:moon(m.id,"dockyard")}))},{id:"moon-storage",label:word("Storage full on moons"),menu:"moons",rank:1,needs:["activity","\
empire"],causes:c=>storage(c,"moon",id3=>moon(id3))},{id:"moon-energy",label:word("Negative energy on moons"),menu:"moons",rank:3,needs:["activity","table"],causes:c=>moons(c).flatMap(m=>{const r=row(
c,"moon",m.id);const n=r?shortfall(r,m.build.items):0;return n?[{id:`${m.id}`,text:tr`Negative energy: ${m.name}, ${n} short`,go:moon(m.id,"buildings")}]:[]})},{id:"relocate",label:word("Outpost to re\
locate"),menu:"outposts",rank:4,needs:["outposts"],causes:c=>(c.store.data("outposts")??[]).filter(o=>!o.moving&&!o.constructing&&(o.drifting||o.remaining===null||o.remaining<=0)).map(o=>({id:`${o.id}`,
text:tr`Relocate: ${o.name}`,go:outpost(c,o.id)}))},{id:"outpost-storage",label:word("Outpost storage full"),menu:"outposts",rank:1,needs:["outposts","empire"],causes:c=>storage(c,"outpost",id3=>({...outpost(
c,id3),find:{each:OUTPOST_STORAGE,to:"center"}}))},{id:"help-ask",label:word("Jobs you haven’t asked help for"),menu:"help",module:"allyHelp",rank:4,needs:["activity","jobs"],causes:c=>ownJobs(heldOf(
c.store),c.now).filter(j=>worthAsking(j,c.now,c.helpMinutes)).map(j=>({id:j.key,text:tr("Not asked for help yet"),group:tr("Not asked for help yet"),go:{...HELP_GO,shows:{section:"ask"}}}))},{id:"help\
-allies",label:word("Allies you can help now"),menu:"help",module:"allyHelp",rank:5,needs:["jobs"],causes:c=>Array.from({length:canHelp(heldOf(c.store),c.now)},(_,i)=>({id:`${i}`,text:tr("Allies you c\
an help"),group:tr("Allies you can help"),go:{...HELP_GO,shows:{section:"can"}}}))},{id:"perks",label:word("Unspent perks"),menu:"leader",rank:5,needs:["leader"],causes:c=>Array.from({length:c.store.data(
"leader")?.perks??0},(_,i)=>({id:`${i}`,text:tr("Perks to spend"),group:tr("Perks to spend"),go:{path:"/leadership",press:["nav.leadership-tabs button:nth-of-type(2)"]}}))},{id:"crew",label:word("Open\
 crew slot"),menu:"leader",rank:5,needs:["leader"],causes:c=>{const l=c.store.data("leader");return Array.from({length:l?.idle?Math.max(0,Math.min(l.slots-l.filled,l.fits??0)):0},(_,i)=>({id:`${i}`,text:tr(
"Crew slots open"),group:tr("Crew slots open"),go:{path:"/leadership?tab=crew",press:["nav.leadership-tabs button:nth-of-type(3)"]}}))}},{id:"leader-idle",label:word("Leader idle"),menu:"leader",rank:5,
needs:["leader"],causes:c=>{const l=c.store.data("leader");return l?.idle&&!l.capped?[{id:"idle",text:tr("Leader idle"),go:fleet("expeditions")}]:[]}},{id:"messages",label:word("Unread messages"),menu:"\
messages",rank:5,needs:["msgCount","msgSystem","msgTalks"],causes:c=>{const n=c.store.data("msgCount");if(!n)return[];const tab2=at3=>`.messages-tabs button.msg-tab:nth-of-type(${at3})`;const choice=chosen(
c.messages)?c.messages:null;const notes=(c.store.data("msgSystem")??[]).slice(0,choice?void 0:n.system);const players=choice&&!wanted(choice,{kind:"player"})?0:n.player;const system=notes.filter(x=>!choice||
wanted(choice,x)).map(x=>{const text=x.subject||tr(labelOf(x.kind)??"")||tr("System messages");return{at:x.at,cause:{id:`s${x.id}`,text,group:text,go:{path:"/messages",press:[tab2(1),tab2(2)],...x.subject?
{find:{each:".system-list .system-item",name:".system-subject",text}}:{}}}}});const talks=(c.store.data("msgTalks")??[]).flatMap(x=>Array.from({length:x.unread},(_,i)=>{const text=x.name?tr`Player message: ${x.
name}`:tr("Player messages");return{at:x.at,cause:{id:`p${x.id}-${i}`,text,group:text,go:{path:"/messages",press:[tab2(1)],...x.name?{find:{each:".conv-list .conv-item",name:".conv-name",text:x.name,press:true}}:
{}}}}})).slice(0,players);const others2=choice?0:n.system-notes.length;return[...Array.from({length:players-talks.length},(_,i)=>({id:`p${i}`,text:tr("Player messages"),group:tr("Player messages"),go:{
path:"/messages",press:[tab2(1)],find:{each:".conv-list .conv-item.unread",press:true}}})),...Array.from({length:others2},(_,i)=>({id:`s-${i}`,text:tr("System messages"),group:tr("System messages"),go:{
path:"/messages",press:[tab2(1),tab2(2)]}})),...[...talks,...system].sort((a,b)=>(b.at??0)-(a.at??0)).map(x=>x.cause)]}},{id:"idle-mining",label:word("Idle mining ships"),menu:"mining",rank:5,needs:["\
ships"],causes:c=>{const places2=c.store.data("ships");if(!places2)return[];return MINING_SHIPS.flatMap(([key2,name])=>{const over=c.idle[key2];if(over===void 0)return[];const at3=places2.map(p=>({kind:p.
kind,id:p.id,name:p.name,n:p.ships.filter(s=>s.key===key2).reduce((a,s)=>a+s.qty,0)})).filter(p=>p.n>0).sort((a,b)=>b.n-a.n);const n=at3.reduce((a,p)=>a+p.n,0);return n>over?[{id:key2,text:tr`${n} idle: ${tr(
name)}, ${at3.slice(0,3).map(p=>p.name).join(", ")}`+(at3.length>3?tr` and ${at3.length-3} more`:""),go:at3[0].kind==="moon"?moon(at3[0].id,"garrison"):at3[0].kind==="planet"?{path:"/shipyard",planet:at3[0].
id,shows:{keys:[key2]},find:{each:`.nlc-t [data-row="${key2}"]`,to:"center"}}:{path:"/mining"}}]:[]})}}];var isOn=(b,s)=>b.module&&s.modulesOff.includes(b.module)?false:b.id==="idle-mining"?Object.keys(s.idle).length>0:!s.off.includes(b.id);function needsOf(s,badges=BADGES){const needs2=new Set(badges.filter(
b=>isOn(b,s)).flatMap(b=>b.id==="messages"&&chosen(s.messages)?[...b.needs,"msgOlder"]:b.needs));if(needs2.has("ships")||needs2.has("empire"))for(const n of["missions","activity","outposts"])needs2.add(
n);return needs2}var urgent=(a,b)=>a.badge.rank-b.badge.rank||(a.cause.until??Infinity)-(b.cause.until??Infinity)||0;function workOut(ctx,s,badges=BADGES){const board={menu:new Map,tab:new Map,broken:new Set};
const add2=(m,k2,x)=>{const l=m.get(k2);if(l)l.push(x);else m.set(k2,[x])};for(const badge of badges){if(!isOn(badge,s))continue;let causes;try{causes=badge.causes(ctx)}catch(e){board.broken.add(badge.
id);console.warn("[Nexus Legacy Companion]",badge.id,e);continue}for(const cause2 of causes){const x={badge,cause:cause2};if(!badge.tabOnly)add2(board.menu,badge.menu,x);const tab2=typeof badge.tab===
"function"?badge.tab(cause2):badge.tab;if(tab2)add2(board.tab,tab2,x)}}for(const l of[...board.menu.values(),...board.tab.values()])l.sort((a,b)=>urgent(a,b)||0);return board}function linesOf(shown){const lines2=[];
const seen=new Map;for(const{badge,cause:cause2}of shown){const k2=cause2.group?`${badge.id}|${cause2.group}`:void 0;const have2=k2?seen.get(k2):void 0;if(have2){have2.count++;continue}const l={text:cause2.
group??cause2.text,go:cause2.go,count:1,...cause2.until!=null?{until:cause2.until}:{}};if(k2)seen.set(k2,l);lines2.push(l)}return lines2}var SFX2="nexus:sfx";var SOUND2="new-message";var SOON_MS=1e3;function isQuiet(name,p,c){if(name!=="new_message"&&name!=="station_capture_digest")return void 0;if(!c.ours)return!c.game;if(name==="stat\
ion_capture_digest")return!wanted(c.messages,{kind:"captures"});if(p?.messageType==="system"||p?.messageType==="alliance")return!wanted(c.messages,sortMessage(String(p.subject??""),String(p.body??"")));
return!!p?.conversationId&&!wanted(c.messages,{kind:"player"})}var Quiet=class{win;choice;since=null;constructor(win2,choice){this.win=win2;this.choice=choice;win2.addEventListener(SFX2,this.onSound,{
capture:true})}live(name,payload){const c=this.choice();const quiet=c?isQuiet(name,payload,c):false;if(quiet!==void 0)this.since=quiet?this.win.performance.now():null}stop(){this.win.removeEventListener(
SFX2,this.onSound,{capture:true})}onSound=e=>{if(this.since===null||e.detail?.name!==SOUND2)return;const late=this.win.performance.now()-this.since>SOON_MS;this.since=null;if(!late)e.stopImmediatePropagation()}};function apiPath(url,base){try{const u=new URL(url,base);if(u.origin!==new URL(base).origin||!u.pathname.startsWith("/api/"))return null;return{path:u.pathname.slice(5).replace(/\/$/,""),query:u.search.
slice(1)}}catch{return null}}function parse(body){if(typeof body!=="string")return body&&typeof body==="object"?body:void 0;try{return JSON.parse(body)}catch{return void 0}}function readFrame(data){if(typeof data!==
"string"||!data.startsWith("42"))return null;const at3=data.indexOf("[");if(at3<0)return null;const v=parse(data.slice(at3));return Array.isArray(v)&&typeof v[0]==="string"?[v[0],v[1]]:null}function listen(win2,hooks){
let on=true;let last=0;const idOf=method=>method==="GET"?0:++last;const safely=fn=>{if(!on)return;try{fn()}catch(e){console.warn("[Nexus Legacy Companion]",e)}};const finish=(c,sentAt,doneAt,ok,body,sentBody)=>{
if(c.method==="GET"){if(!ok)hooks.onFailed(c.path);else hooks.later(()=>safely(()=>{const json=parse(body());if(json===void 0)hooks.onFailed(c.path);else hooks.onReply({path:c.path,query:c.query,sentAt,
fresh:c.fresh,json})}))}else if(ok){hooks.later(()=>safely(()=>hooks.onWrite({method:c.method,path:c.path,doneAt,body:parse(sentBody),reply:()=>parse(body()),id:c.id})))}};const X=win2.XMLHttpRequest.
prototype;const{open:open2,send,setRequestHeader}=X;const calls2=new WeakMap;const all=new WeakMap;const ourOpen=function(method,url,...rest){safely(()=>{const path=apiPath(String(url),win2.location.href);
const m=String(method).toUpperCase();if(path!==null&&(m!=="GET"||hooks.wants(path.path)))calls2.set(this,{method:m,...path,fresh:false,id:idOf(m)});else calls2.delete(this);if(path!==null)all.set(this,
path.path);else all.delete(this)});return open2.call(this,method,url,...rest)};const ourHeader=function(name,value){safely(()=>{const c=calls2.get(this);if(c&&String(name).toLowerCase()==="x-bypass-re\
ad-cache")c.fresh=String(value)==="1"});return setRequestHeader.call(this,name,value)};const ourSend=function(body){const c=calls2.get(this);const any=all.get(this);if(any!==void 0){safely(()=>{hooks.
onCall();let told=false;this.addEventListener("readystatechange",()=>safely(()=>{if(told||this.readyState!==4||this.status<400||all.get(this)!==any)return;told=true;const type2=this.responseType;if(type2===
""||type2==="text"||type2==="json")hooks.onRefused(any,this.status,parse(type2==="json"?this.response:this.responseText),c?.id??0)}))})}if(c){safely(()=>{const sentAt=hooks.now();if(c.method==="GET")hooks.
onSent(c.path,sentAt);else hooks.onGo(c.path,c.id);let doneAt=0;const answered=()=>{if(!doneAt&&this.readyState>=2)doneAt=hooks.now()};this.addEventListener("readystatechange",answered);this.addEventListener(
"loadend",()=>safely(()=>{this.removeEventListener("readystatechange",answered);if(calls2.get(this)!==c){if(c.method==="GET")hooks.onFailed(c.path);return}if(!this.status&&c.method!=="GET")return hooks.
onLost(c.path,c.id);const type2=this.responseType;const readable=type2===""||type2==="text"||type2==="json";finish(c,sentAt,doneAt||hooks.now(),this.status>=200&&this.status<300&&readable,()=>type2===
"json"?this.response:this.responseText,body)}),{once:true})})}return send.call(this,body)};const gameFetch=win2.fetch;const ourFetch=function(input,init){const req=typeof input==="object"&&"url"in input?
input:null;let copy=null;safely(()=>{if(req&&!init?.body&&req.method!=="GET"&&!req.bodyUsed&&apiPath(req.url,win2.location.href))copy=req.clone()});const p=gameFetch.call(win2,input,init);safely(()=>{
const at3=apiPath(req?req.url:String(input),win2.location.href);const method=(init?.method??req?.method??"GET").toUpperCase();const id3=at3===null?0:idOf(method);if(at3!==null){hooks.onCall();if(id3)hooks.
onGo(at3.path,id3);p.then(async res=>{if(res.status<400)return;const said3=parse(await res.clone().text());safely(()=>hooks.onRefused(at3.path,res.status,said3,id3))}).catch(()=>void 0)}if(at3===null||
method==="GET"&&!hooks.wants(at3.path))return;const{path}=at3;const headers=new Headers(init?.headers??req?.headers);const c={method,...at3,fresh:headers.get("x-bypass-read-cache")==="1",id:id3};const sentAt=hooks.
now();if(method==="GET")hooks.onSent(path,sentAt);if(id3)p.catch(()=>safely(()=>hooks.onLost(path,id3)));p.then(async res=>{const doneAt=hooks.now();const sent2=init?.body??await copy?.text();const text=res.
ok?await res.clone().text():"";safely(()=>finish(c,sentAt,doneAt,res.ok,()=>text,sent2))}).catch(()=>safely(()=>{if(method==="GET")hooks.onFailed(path)}))});return p};const GameSocket=win2.WebSocket;const OurSocket=new Proxy(
GameSocket,{construct(target,args,newTarget){const ws=Reflect.construct(target,args,newTarget===OurSocket?target:newTarget);safely(()=>{ws.addEventListener("message",e=>safely(()=>{const f=readFrame(e.
data);if(f){hooks.later(()=>safely(()=>hooks.onEvent(f[0],f[1])));hooks.onLive(f[0],f[1])}else if(typeof e.data==="string"&&/^40(\W|$)/.test(e.data))hooks.onEvent("connect",void 0)}));ws.addEventListener(
"close",()=>safely(()=>hooks.onEvent("disconnect",void 0)))});return ws}});const undo=()=>{on=false;if(X.open===ourOpen)X.open=open2;if(X.send===ourSend)X.send=send;if(X.setRequestHeader===ourHeader)X.
setRequestHeader=setRequestHeader;if(win2.fetch===ourFetch)win2.fetch=gameFetch;if(win2.WebSocket===OurSocket)win2.WebSocket=GameSocket};try{X.open=ourOpen;X.setRequestHeader=ourHeader;X.send=ourSend;
win2.fetch=ourFetch;win2.WebSocket=OurSocket}catch(e){undo();throw e}return undo}var LIMITS={startDelay:4e3,spacing:1e3,tableSpacing:6e3,sameAddress:6e4,help:5*6e4,perHour:120,crowded:[[.4,15*6e4],[.67,5*6e4]],helpPerHour:12,tablePerHour:48,sure:{help:12,action:8,news:30,base:16,passing:12,
table:12},letGameGoFirst:2500,backoffMin:3e4,backoffMax:10*6e4,failWait:10*6e4,failWaitMax:60*6e4,timeout:2e4};var HOUR3=36e5;var HELP="allyHelp";var PRIORITY={action:0,time:1,event:2,start:3,back:4,table:5};
var forTable=r=>r==="table";var KINDS2=["news","table","action","base","passing"];var kindOf=(key2,r)=>key2===HELP?"help":r==="table"?"table":r==="action"?"action":r==="time"?"news":r==="event"?"passi\
ng":"base";var kindRead=([,key2,k2])=>key2===HELP?"help":KINDS2[k2]??"news";function readLogOf(raw2){const r=raw2;const p=r?.pause;return{reads:Array.isArray(r?.reads)?r.reads.filter(x=>Array.isArray(
x)&&typeof x[0]==="number"&&typeof x[1]==="string"):[],pause:p&&typeof p.until==="number"&&typeof p.count==="number"&&typeof p.at==="number"?{until:p.until,count:p.count,at:p.at}:{until:0,count:0,at:0}}}
var Reader=class{queue=new Map;flying=null;log=readLogOf(void 0);fails=new Map;timer=null;order=0;refusedHere=new Map;mine=new Map;stopped=false;taking=false;tab=Math.random().toString(36).slice(2,7);visit=0;d;constructor(d){
this.d=d}want(w){if(this.stopped||this.refused(w.key))return;const have2=this.d.copyFrom(w.key);if(have2!==void 0&&have2>=w.after)return;const wait=w.reason==="start"||forTable(w.reason)?0:LIMITS.letGameGoFirst;
const q=this.queue.get(w.key);const kinds2=[...new Set([...q?.kinds??[],kindOf(w.key,w.reason),...(w.reason==="time"||w.reason==="event")&&/^(place|energy|port):/.test(w.key)?["table"]:[]])];if(q&&kinds2.
length>q.kinds.length){q.kinds=kinds2;this.plan()}if(q&&q.after>=w.after&&PRIORITY[q.reason]<=PRIORITY[w.reason])return;const next={...w,notBefore:this.d.now()+wait,order:q?.order??this.order++,kinds:kinds2};
if(q){next.after=Math.max(q.after,w.after);if(PRIORITY[q.reason]<PRIORITY[w.reason])next.reason=q.reason;next.notBefore=Math.min(q.notBefore,next.notBefore)}this.queue.set(w.key,next);this.plan()}wake(){
this.plan()}reconnected(){this.fails.clear();this.plan()}got(key2,at3,sure){const q=this.queue.get(key2);if(q&&sure<at3&&sure<q.after)return;this.mine.set(key2,Math.max(at3,this.mine.get(key2)??-Infinity))}stop(){
this.stopped=true;this.queue.clear();this.d.clearTimer(this.timer)}forget(){this.visit++;this.queue.clear();this.refusedHere.clear();this.fails.clear();this.mine.clear()}heldUntil(){const now2=this.d.
now();this.refresh(now2);const wait=[...this.queue.values()].filter(q=>!forTable(q.reason)&&this.hourReady(q)>now2).sort((a,b)=>PRIORITY[a.reason]-PRIORITY[b.reason]);const at3=Math.max(0,...wait.map(
(q,i)=>this.hourReady(q,i)));return at3>now2+3*6e4?at3:null}refused(key2){return(this.refusedHere.get(key2)??0)>=2}waiting(){return[...this.queue.values(),...this.flying?[this.flying]:[]].map(({key:key2,
path,reason,after})=>({key:key2,path,reason,after}))}refresh(now2){const other=readLogOf(this.d.loadLog());const ahead2=([t])=>t>now2+6e4;const own=other.reads.length&&!other.reads.some(ahead2)?this.log.
reads.filter(r=>!ahead2(r)):this.log.reads;const all=new Map([...own,...other.reads].map(r=>[`${r[0]} ${r[1]} ${r[3]??""}`,r]));const late=[...all.values()].filter(ahead2);const by=Math.max(...late.map(
r=>r[0]))-(now2-LIMITS.sameAddress);const fair=p=>p.at<=now2+6e4&&p.until<=now2+LIMITS.backoffMax+6e4?p:{until:0,count:0,at:0};const[theirs,ours]=[fair(other.pause),fair(this.log.pause)];this.log={reads:[
...all.values()].map(r=>ahead2(r)?[r[0]-by,r[1],r[2],r[3]]:r).filter(([t])=>t>now2-HOUR3).sort((a,b)=>a[0]-b[0]),pause:theirs.at>ours.at?theirs:ours};if(late.length)this.d.saveLog(this.log)}readyAt(q){
let at3=Math.max(q.notBefore,this.log.pause.until,this.fails.get(q.key)?.until??0,this.hourReady(q),(this.mine.get(q.key)??-Infinity)+this.gap(q));for(const[t,key2,table]of this.log.reads)at3=Math.max(
at3,t+(key2===q.key?LIMITS.sameAddress:table===1&&forTable(q.reason)?LIMITS.tableSpacing:LIMITS.spacing));return at3}gap({key:key2,reason,kinds:kinds2}){if(reason!=="event"&&reason!=="time")return 0;if(key2===
HELP)return LIMITS.help;return LIMITS.crowded.find(([part])=>kinds2.every(k2=>this.roomFor(k2,Math.floor(LIMITS.sure[k2]*part))>0))?.[1]??0}hourReady({kinds:kinds2},before=0){return Math.min(...kinds2.
map(k2=>this.roomFor(k2,before)))}roomFor(kind,before=0){const used={help:0,action:0,news:0,base:0,passing:0,table:0};const reads=this.log.reads.filter(([t])=>t>this.d.now()-HOUR3);for(const r of reads)
used[kindRead(r)]++;let all=reads.length+before;used[kind]+=before;const kept2=k2=>k2===kind||k2==="help"&&!this.d.keepsHelp()?0:Math.max(0,LIMITS.sure[k2]-used[k2]);const full3=()=>all+(used[kind]<LIMITS.
sure[kind]?0:Object.keys(used).reduce((n,k2)=>n+kept2(k2),0))>=LIMITS.perHour||kind==="help"&&used.help>=LIMITS.helpPerHour||kind==="table"&&used.table>=LIMITS.tablePerHour;let at3=0;for(const r of reads){
if(!full3())break;all--;used[kindRead(r)]--;at3=r[0]+HOUR3}return at3}plan(){this.d.clearTimer(this.timer);this.timer=null;if(this.stopped||this.flying||this.taking||!this.queue.size||!this.d.visible())
return;const now2=this.d.now();this.refresh(now2);let at3=Infinity;for(const q of this.queue.values())at3=Math.min(at3,this.readyAt(q));this.timer=this.d.setTimer(()=>void this.pump(),Math.max(0,at3-now2))}async pump(){
this.timer=null;if(this.stopped||this.flying||this.taking||!this.d.visible())return;this.taking=true;let q=null;try{q=this.d.alone?await this.d.alone(()=>this.take()):this.take()}finally{this.taking=false}
if(!q)return this.plan();const visit=this.visit;let status=0;try{status=await this.d.send(q.path,q.reason!=="start"||q.after>1)}catch{status=0}this.flying=null;if(this.stopped)return;if(visit===this.visit)
this.done(q,status);else this.plan()}take(){if(this.stopped||!this.d.visible())return null;const now2=this.d.now();this.refresh(now2);for(const[k2,q2]of this.queue){const have2=this.d.copyFrom(k2);if(have2!==
void 0&&have2>=q2.after||!this.d.stillNeeded(k2))this.queue.delete(k2);else if(q2.notBefore<=now2&&this.d.gameIsReading(k2))q2.notBefore=now2+1e3}const ready=[...this.queue.values()].filter(q2=>this.readyAt(
q2)<=now2).sort((a,b)=>PRIORITY[a.reason]-PRIORITY[b.reason]||a.order-b.order);const q=ready[0];if(!q)return null;this.queue.delete(q.key);this.flying=q;this.mine.set(q.key,now2);const kind=q.kinds.find(
k2=>this.roomFor(k2)<=now2)??q.kinds[0];this.log.reads.push([now2,q.key,Math.max(0,KINDS2.indexOf(kind)),this.tab]);this.d.saveLog(this.log);return q}done(q,status){const now2=this.d.now();this.refresh(
now2);const{pause}=this.log;let again=false;if(status===429||status===403){if(status===403)this.refusedHere.set(q.key,(this.refusedHere.get(q.key)??0)+1);this.log.pause={until:now2+Math.min(LIMITS.backoffMin*
2**pause.count,LIMITS.backoffMax),count:pause.count+1,at:now2};this.d.saveLog(this.log);again=!this.refused(q.key);if(!again)this.d.gone?.(q.key)}else{const ok=status>=200&&status<300;if(ok){this.refusedHere.
delete(q.key);if(pause.count){this.log.pause={until:0,count:0,at:now2};this.d.saveLog(this.log)}}const have2=this.d.copyFrom(q.key);if(ok&&have2!==void 0&&have2>=q.after)this.fails.delete(q.key);else{
this.mine.delete(q.key);const n=(this.fails.get(q.key)?.n??0)+1;this.fails.set(q.key,{n,until:n<3?0:now2+Math.min(LIMITS.failWait*2**(n-3),LIMITS.failWaitMax)});again=true}}if(again&&!this.queue.has(q.
key))this.queue.set(q.key,q);this.plan()}};var E={building_queue_started:{reads:["activity"]},shipyard_queue_started:{reads:["activity"]},building_complete:{reads:["activity"]},moon_building_complete:{reads:["activity"]},outpost_building_complete:{
reads:["outposts"]},shipyard_complete:{reads:["activity"],ships:true},moon_shipyard_complete:{reads:["activity"],ships:true},research_complete:{reads:["activity","research","missions","patrol","empire"],
energy:true},production_rates_updated:{ships:true,energy:true},ally_help_updated:{reads:["allyHelp"]},timers_accelerated:{reads:["activity","missions"]},new_message:{reads:["msgCount"]},station_capture_digest:{
reads:["msgCount"]},wormhole_encounter_resolved:{reads:["wormholeRuns"]},wormhole_run_completed:{reads:["wormholeRuns","unread","missions","contracts"],tabs:["wormholes"]},survey_complete:{reads:["unr\
ead","missions"],tabs:["surveyReports","wormholes","camps"]},investigation_complete:{reads:["unread","missions","contracts"],tabs:["surveyReports","debris"]},expedition_complete:{reads:["unread","miss\
ions","contracts"]},patrol_complete:{reads:["missions","patrol"]},patrol_hunt_discovery:{reads:["missions"],tabs:["camps"]},camp_scout_result:{reads:["unread","missions"],tabs:["camps"]},garrison_arrived:{
reads:["missions"]},incoming_gift:{ships:true},market_order_filled:{ships:true},mining_pirate_raid:{reads:["unread","missions"]},artifact_activated:{reads:["artifacts"],energy:true},artifact_expired:{
reads:["artifacts"],energy:true},artifact_study_complete:{reads:["artifacts"]},xeno_survey_complete:{reads:["xeno"]},rogue_base_update:{reads:["bases"]},genesis_core_update:{reads:["core"]},station_capture_alarm:{
reads:["alarms"]},station_captured:{reads:["alarms"]},outpost_defense_arrived:{reads:["outposts"]}};var POWER=new Set(["energy_systems","advanced_solar","zero_point_energy"]);var NEWS=[[/g[eéê]n[eé]sis|генезис|创世/i,
["bases","core"]],[/art[eéi]fa[ckt]?t|артефакт|τεχν|\besine|\beser\b|遗物/i,["artifacts"]],[/ast[eé]ro[iïί]d|asteroi[tz]|aszteroid|астеро|αστεροειδ|小行星/i,["outpo\
sts"]],[/adrift|treibend|deriv|dérive|sodródik|drift|driver|ajelehtii|lebdi|başıboş|dryfuje|pluta|plava|παρασύρεται|дрейф|漂流/i,["outposts"]]];var newsIn=subject=>NEWS.flatMap(
([words2,keys])=>words2.test(subject)?keys:[]);var newsOf=m=>[...newsIn(m.subject),...m.kind==="crew"||m.kind==="module"?["leader"]:[]];function effectOf(name,payload,power=()=>void 0){if(name==="flee\
t_update")return fleet2(String(payload?.type??""),String(payload?.event??""));const e=E[name];if(!e)return void 0;if(name==="research_complete")return power(payload)===false?{reads:e.reads}:e;const kind=Number(
payload?.moonId)?"moon":"planet";const id3=Number(payload?.moonId)||Number(payload?.planetId);if(!id3||/^artifact_/.test(name))return e;const built=/building_complete$/.test(name)&&payload.buildingKey?
{built:{key:String(payload.buildingKey),level:Number(payload.newLevel)||0}}:{};return{...e,place:{kind,id:id3},...built}}var CARRIES=/^(ally_help|collect|collect_moon|deliver|supply|transfer|relocate_outpost)$/;
function fleet2(type2,event){const reads=["missions"];const tabs=[];if(event==="reports_created"||event==="arrived"&&!CARRIES.test(type2))reads.push("unread");if(type2.startsWith("wormhole")){reads.push(
"wormholeRuns");tabs.push("wormholes")}if(type2.startsWith("xeno"))reads.push("xeno");if(type2.startsWith("rogue"))reads.push("bases");if(type2.startsWith("genesis_core"))reads.push("core");if(type2.includes(
"patrol"))reads.push("patrol");if(type2.includes("pirates")&&event==="arrived"||event==="pirate_assault_complete"){reads.push("contracts");tabs.push("camps","debris")}if(type2==="collect_debris"||event===
"debris_complete")tabs.push("debris");if(type2==="collect_salvage")tabs.push("surveyReports");if(type2.startsWith("artifact_"))reads.push("artifacts");if(type2==="ally_help")reads.push("allyHelp");if(type2===
"relocate_outpost")reads.push("outposts");return{reads,tabs}}var real=l=>l.filter(m=>m.id>0);function flown(before,now2,own){const out2={at:[],unknown:false,landed:[],types:[]};const was=new Map(real(before).map(m=>[m.id,m]));const is=new Map(real(now2).map(m=>[
m.id,m]));const home=(m,more={})=>{if(m.from)out2.at.push({kind:m.from.kind,id:m.from.id,...more});else out2.unknown=true};const there=({to,type:type2})=>{if(to&&own(to.kind,to.id))out2.at.push({kind:to.
kind,id:to.id,.../transfer|garrison|deploy|station/.test(type2)?{}:{stock:true}})};const types=new Set;for(const[id3,m]of is)if(was.get(id3)?.status!==m.status)types.add(m.type);for(const[id3,m]of was)
if(!is.has(id3))types.add(m.type);out2.types=[...types];for(const[id3,m]of is){if(m.type==="ally_help")continue;const old=was.get(id3);if(!old)home(m,{left:true});else if(old.status!==m.status&&!m.recalled){
there(m);if(m.type==="relocate_outpost")out2.landed.push(id3)}}for(const[id3,m]of was){if(is.has(id3)||m.type==="ally_help")continue;const onWayBack=m.status==="returning"||m.recalled;if(!onWayBack)there(
m);if(m.type==="relocate_outpost"){if(!onWayBack)out2.landed.push(id3)}else if(onWayBack||!/transfer/.test(m.type))home(m)}return out2}var open=now2=>x=>(x.ends??x.until??Infinity)>now2;var ids=(l,now2)=>l.filter(open(now2)).map(x=>`${x.id}`);var LINES={activity:l=>l.flatMap(p=>[p,...p.moons].map(x=>`${x===p?"p":"m"}${x.id} ${[...x.build.
items,...x.yard.items].map(q=>`${q.key}>${q.target}`).sort().join(",")}`)),missions:s=>[...s.missions.filter(m=>m.id>0).map(m=>`${m.id} ${m.type} ${m.status}`),`slots ${s.maxSlots}`],outposts:l=>l.map(
o=>`${o.id} L${o.level}${o.busy?" busy":""}${o.moving?" moving":""}${o.drifting?" drifting":""}${o.belt?"":" no belt"}`),routes:l=>l.map(r=>`${r.id}`),camps:ids,wormholes:ids,debris:ids,contracts:ids,
surveyWork:(l,now2)=>l.filter(s=>Math.max(s.open??0,s.freight??0)>now2).map(s=>`${s.id}`),wormholeRuns:l=>l.map(r=>`${r.id}${r.waiting?" waiting":""}`),patrol:p=>[`${p.used} of ${p.total}`],unread:u=>Object.
entries(u).map(([k2,n])=>`${k2} ${n}`),artifacts:a=>[`active ${a.active}`,`studying ${a.studying.length}`,...a.unknown.map(id3=>`unknown ${id3}`),...a.spare.map(id3=>`spare ${id3}`)],bases:(b,now2)=>ids(
b.open,now2),core:(c,now2)=>[...c.signal?ids([c.signal],now2):[],...c.decision?ids([c.decision],now2).map(x=>`decision ${x}`):[]],xeno:(x,now2)=>[...x.unread.map(id3=>`report ${id3}`),...x.site&&open(
now2)(x.site)?["site"]:[]],alarms:(l,now2)=>l.filter(x=>(x.at??Infinity)>now2).map(x=>`${x.id}`),leader:l=>l?[`perks ${l.perks}`,`crew ${l.filled} of ${l.slots}`,l.idle?"idle":"away"]:[]};var KEEP=60;
var LATE_MS=15e3;var TWICE_MS=10*6e4;var Missed=class{toldAt=new Map;waiting=[];from;d;constructor(d){this.d=d;this.from=d.now()}told(list5,at3=this.d.now()){this.toldAt.set(list5,Math.max(at3,this.toldAt.
get(list5)??0))}restart(){this.from=this.d.now();this.waiting=[]}came(list5,old,next){const lines2=LINES[list5];if(!lines2||!old||sureAt(old)<this.from)return;const now2=this.d.serverNow();const[a,b]=[
lines2(old.data,now2),lines2(next.data,now2)];const change=[...b.filter(x=>!a.includes(x)).map(x=>`+${x}`),...a.filter(x=>!b.includes(x)).map(x=>`-${x}`)];if(change.length)this.waiting.push({list:list5,
since:sureAt(old),change:change.slice(0,6).join(" | ").slice(0,200),at:this.d.now()})}settle(){const now2=this.d.now();const due=this.waiting.filter(w=>w.at+LATE_MS<=now2);if(!due.length)return;this.waiting=
this.waiting.filter(w=>w.at+LATE_MS>now2);const real2=due.filter(w=>(this.toldAt.get(w.list)??-Infinity)<w.since);if(!real2.length)return;const raw2=this.d.read();const notes={from:Number(raw2?.from)||
now2,n:raw2?.n&&typeof raw2.n==="object"?{...raw2.n}:{},rows:Array.isArray(raw2?.rows)?raw2.rows:[]};for(const w of real2){if(notes.rows.some(([t,l,c])=>l===w.list&&c===w.change&&Math.abs(w.at-t)<TWICE_MS))
continue;notes.n[w.list]=(Number(notes.n[w.list])||0)+1;notes.rows.push([w.at,w.list,w.change])}notes.rows=notes.rows.slice(-KEEP);this.d.write(notes)}};var num=v=>{const n=Number(v);return Number.isFinite(n)?n:0};var str=v=>v===null||v===void 0?"":String(v);var list=v=>Array.isArray(v)?v:[];var time=v=>{const t=typeof v==="string"?Date.parse(v):NaN;return Number.
isFinite(t)?t:null};function request(r){const o=r.offer;const b=r.myBrigade;const kind=r.kind==="research"?"research":"building";return{id:num(r.id),kind,own:!!r.own,who:str(r.requester?.username),planet:r.
planetId==null?null:num(r.planetId),place:str(r.planetName),key:str(kind==="research"?r.researchKey:r.buildingKey),level:num(r.targetLevel),ends:time(r.endsAt),paused:!!r.paused,brigades:num(r.brigadesOnSite)+
num(r.brigadesInFlight),saved:num(r.reducedMs),full:!!r.capReached,cut:num(r.cutMs),sent:b?{flying:b.status==="flying",arrives:time(b.arrivesAt)}:null,offer:o?{from:num(o.sourcePlanetId),seconds:num(o.
travelSeconds),fuel:num(o.fuelCost),fuelOk:!!o.fuelOk,inRange:!!o.inRange,first:o.arrivesFirst!==false}:null}}function pickHelp(j,source){if(!Array.isArray(j?.requests))return null;const s=j.sender;const next=j.
helper?.next;return{alliance:j.inAlliance!==false,source,requests:j.requests.map(request),helped:num(j.helper?.count),next:next?{rank:str(next.titleValue),left:num(next.left)}:null,tech:!!s?.hasTech,shuttles:list(
s?.couriers).filter(c=>num(c.quantity)>0).map(c=>({planet:num(c.planetId),name:str(c.name),count:num(c.quantity)})),slotFree:s?.slotsFree!==false,slotAt:time(s?.slotFreeAt)}}var pickRunning=j=>list(j?.
activeResearches).map(r=>({id:num(r.id),key:str(r.key),name:str(r.name),planet:num(r.planetId),place:str(r.planetName),starts:time(r.startsAt),ends:time(r.endsAt),paused:r.status==="paused"}));function sentHelp(h2,id3,from,now2){
const r=h2.requests.find(x=>x.id===id3);if(!r||r.sent)return h2;return{...h2,requests:h2.requests.map(x=>x===r?{...x,brigades:x.brigades+1,sent:{flying:true,arrives:now2+(x.offer?.seconds??0)*1e3}}:x),
shuttles:h2.shuttles.map(s=>s.planet===from?{...s,count:s.count-1}:s).filter(s=>s.count>0)}}var withoutNames=h2=>({...h2,nameless:true,requests:h2.requests.map(r=>({...r,who:"",place:""}))});var num2=v=>{const n=Number(v);return Number.isFinite(n)?n:0};var or=(v,d)=>v===null||v===void 0||!Number.isFinite(Number(v))?d:Number(v);var str2=v=>v===null||v===void 0?"":String(v);var list2=v=>Array.
isArray(v)?v:[];var time2=v=>{const t=typeof v==="string"?Date.parse(v):typeof v==="number"?v:NaN;return Number.isFinite(t)?t:null};var camel=k2=>k2.replace(/_([a-z])/g,(_,c)=>c.toUpperCase());var resOf=k2=>{
const c=camel(str2(k2));return RES.includes(c)?c:null};function amounts(o){const out2={};if(o&&typeof o==="object")for(const[k2,v]of Object.entries(o)){const r=resOf(k2);if(r&&num2(v)>0)out2[r]=num2(v)}
return out2}var four=(o,prefix)=>amounts({ore:o?.[`${prefix}Ore`],silicates:o?.[`${prefix}Silicates`],hydrogen:o?.[`${prefix}Hydrogen`],alloys:o?.[`${prefix}Alloys`]});var need=r=>({type:str2(r?.type),
key:str2(r?.key),level:or(r?.level,1),zones:list2(r?.zones).map(str2)});var refund=r=>r&&typeof r==="object"?{target:num2(r.targetLevel),time:num2(r.timeSeconds),back:amounts(r.refund)}:null;function definition(d){
const uses=[];for(const n of["","2"]){const r=resOf(d[`consumptionResource${n}`]);if(r&&num2(d[`consumptionPerLevel${n}`])>0)uses.push([r,num2(d[`consumptionPerLevel${n}`])])}return{id:num2(d.id),key:str2(
d.key),name:str2(d.name),text:str2(d.description),category:str2(d.category),maxLevel:num2(d.maxLevel),base:four(d,"baseCost"),costFactor:or(d.costFactor,1),doubleAfter:num2(d.costDoubleAfter),highFactor:or(
d.highLevelFactor,1.5),alloysFrom:or(d.alloysFromLevel,1),time:num2(d.baseBuildTime),timeFactor:or(d.buildTimeFactor,1),energy:num2(d.energyPerLevel),output:num2(d.productionPerLevel),outputRes:resOf(
d.productionResource),storage:num2(d.storagePerLevel),storageAll:d.storageResource==="all",people:num2(d.populationPerLevel),growth:num2(d.populationGrowthPerLevel),uses,needs:list2(d.requirements).map(
need),met:d.requirementsMet!==false,disabled:str2(d.disabledReason)}}function building(b){const levels=list2(b.queueLevels).map(l=>({id:num2(l.queueId),target:num2(l.targetLevel),ends:time2(l.endsAt),
status:str2(l.status)}));const level=num2(b.level);return{id:num2(b.id),def:definition(b.definition),level,next:or(b.nextLevel,level+1),upgrading:!!b.isUpgrading,fixing:b.queueKind==="repair",pending:b.
queueStatus==="pending"||levels.some(l=>l.status==="pending"),repairing:b.queueKind==="repair"||["pending","in_progress","paused"].includes(str2(b.repairQueueStatus))||!!b.defenseRepair,hitByPlayer:!!b.
pvpEconomicDamagedAt,paused:!!b.pvpUpgradePaused,arc:!!b.arkLocked,pinned:!!b.workersPinned,safeUntil:time2(b.pvpEconomicLevelLossEligibleAt),saved:!!b.pvpEconomicRepairProtectsLevel,repair:b.defenseRepair?
{damage:num2(b.defenseRepair.damagePercent),paid:num2(b.defenseRepair.remainingPercent),running:!!b.defenseRepair.running,starts:time2(b.defenseRepair.startsAt),ends:time2(b.defenseRepair.endsAt)}:null,
power:powerOf("planet",str2(b.definition.key),b.powerLevel),damage:num2(b.damagePercent),started:time2(b.upgradeStartedAt),levels,workers:num2(b.assignedWorkers),cost:b.previewUpgradeCost?amounts(b.previewUpgradeCost):
null,time:b.previewBuildTimeSeconds==null?null:num2(b.previewBuildTimeSeconds),one:refund(b.demolishPreview?.oneLevel),all:refund(b.demolishPreview?.allLevels)}}function timesOf(r,v){if(v.workers==null)
return num2(v.base)>0&&num2(v.gross)>0?num2(v.gross)/num2(v.base):1;const plus=RARE.has(r)?(1+num2(v.research))*(1+num2(v.race)):num2(v.workers)*(1+["research","race","planetType","temperature","zone",
"station"].reduce((n,k2)=>n+num2(v[k2]),0));return plus*or(v.artifact,1)*or(v.energy,1)}function pickPlanet(j){const p=j?.planet;const all=j?.buildings??p?.buildings;if(!p||!Array.isArray(all)||!all.some(
b=>b?.definition?.id!=null))return null;const buildings=all.filter(b=>b?.definition?.id!=null).map(building);const e=j.resourceSnapshot?.energy;const makes={};for(const[k2,v]of Object.entries(j.productionBreakdown?.
breakdown??{})){const r=resOf(k2);if(r&&v)makes[r]={times:timesOf(r,v),uses:or(v.energy,1)}}const power={};for(const[k2,v]of Object.entries(j.productionBreakdown?.energyProducers??{}))if(v)power[num2(
v.id??v.buildingId??k2)]={raw:num2(v.rawBase),final:num2(v.final)};const population=Math.floor(num2(p.population));return{id:num2(p.id),name:str2(p.name),type:str2(p.planetType),zone:str2(j.systemInfo?.
securityZone??j.productionBreakdown?.securityZone??p.securityZone),used:or(p.usedBuildingSlots??j.usedBuildingSlots,0),max:or(p.maxBuildingSlots??j.maxBuildingSlots,0),queued:num2(j.buildQueueCount??p.
buildQueueCount),queueMax:or(j.buildQueueMax??p.buildQueueMax,1),speed:or(j.buildSpeedMult??p.buildSpeedMult,1),population,free:Math.max(0,population-buildings.reduce((n,b)=>n+b.workers,0)),energy:Math.
round(num2(e?.produced??p.energyProduced)-num2(e?.consumed??p.energyConsumed)),makes,room:{storage:num2(p.oreStorage),people:num2(p.maxPopulation),growth:num2(p.populationGrowthRate)},power,buildings}}
var order=o=>({id:num2(o.id),key:str2(o.shipKey??o.key),name:str2(o.shipName??o.name??o.shipKey),quantity:or(o.quantity,1),done:num2(o.completed),status:str2(o.status),kind:o.isRepair?"repair":str2(o.
operation)||"build",starts:time2(o.startsAt),ends:time2(o.endsAt),units:num2(o.progressUnits),at:time2(o.progressAt)});function mines(s){const own=MINING[str2(s.key)]??{};return Object.keys(FIELDS).filter(
f=>own[f]).map(f=>{const base=or(s.baseMiningRates?.[f],own[f]);return{field:f,base,n:or(s.effectiveMiningRates?.[f],base)}})}var FIELDS={ore:word("Ore Belt"),ice:word("Ice Field"),gas:word("Gas Cloud"),
quantum:word("Quantum Cluster"),plasma:word("Plasma Nebula"),dark:word("Dark Matter Rift")};var MINING={miner:{ore:40,plasma:15},gas_collector:{gas:15,quantum:3},ice_drill:{ice:20,dark:3},excavator:{ore:40,
ice:8,gas:13,plasma:24},freighter:{ore:12},salvaged_freighter:{ore:12}};function ship(s){return{id:num2(s.id),key:str2(s.key),name:str2(s.name),text:str2(s.description),group:str2(s.shipClass),size:str2(
s.shipSize)||"small",order:num2(s.sortOrder),cost:{...four(s,"cost"),...amounts(s.rareCosts)},time:num2(s.buildTime),crew:num2(s.populationCost),hp:num2(s.effectiveHp??s.hp),shield:num2(s.effectiveShieldHp??
s.shieldHp),attack:num2(s.effectiveAttack??s.attack),speed:num2(s.displaySpeed??s.effectiveSpeed??s.speed),cargo:num2(s.effectiveCargoCapacity??s.cargoCapacity),base:{hp:num2(s.hp),shield:num2(s.shieldHp),
attack:num2(s.attack),speed:num2(s.speed),cargo:num2(s.cargoCapacity)},mines:mines(s),hold:num2(s.effectiveMiningCargoCapacity??s.miningCargoCapacity),weapon:str2(s.weaponType),armor:str2(s.armorType),
open:s.available!==false,yardMet:s.shipyardMet!==false,researchMet:s.researchMet!==false,yardLevel:num2(s.requiredShipyardLevel),yardName:str2(s.shipyardName),needNames:list2(s.requirementNames).map(n=>str2(
n?.name??n)),needs:list2(s.requirements).map(need),repair:amounts(s.repairCostPerUnit)}}function pickYard(j){if(!Array.isArray(j?.ships))return null;const lane=j.repairShipLane??{};return{ships:j.ships.
map(ship),light:list2(j.planetaryQueueAll).map(order),heavy:list2(j.orbitalQueueAll).map(order),lane:list2(j.repairShipQueueAll).map(order),max:or(j.maxQueueSize,1),speed:[or(j.shipSpeedMult,1),or(j.orbitalShipSpeedMult,
1)],repairSpeed:[or(j.shipRepairSpeedMult,1),or(j.orbitalShipRepairSpeedMult,1)],scrapSpeed:[or(j.shipScrapSpeedMult,1),or(j.orbitalShipScrapSpeedMult,1)],repairOpen:[!!j.shipyardRepairOpen?.planetary,
!!j.shipyardRepairOpen?.orbital],repairShips:{free:num2(lane.freeShips),busy:!!lane.busy,queued:num2(lane.queued),max:or(lane.maxQueueSize,1)}}}function pickHere(j){if(!Array.isArray(j?.fleet))return null;
return{ships:j.fleet.map(f=>({id:num2(f.shipDefId??f.definition?.id),key:str2(f.definition?.key??f.shipKey),name:str2(f.definition?.name??f.shipName),quantity:num2(f.quantity),damaged:num2(f.damagedQuantity)}))}}
var running=r=>({id:num2(r.id),key:str2(r.key),name:str2(r.name),status:str2(r.status),pause:str2(r.pauseReason),starts:time2(r.startsAt),ends:time2(r.endsAt),planet:num2(r.planetId),planetName:str2(r.
planetName)});function pickResearch(j){if(!Array.isArray(j?.research)||!j.research.some(r=>r?.id!=null))return null;const active=list2(j.activeResearches).length?list2(j.activeResearches):j.activeResearch?
[j.activeResearch]:[];return{techs:j.research.filter(r=>r?.id!=null).map(r=>({id:num2(r.id),key:str2(r.key),name:str2(r.name),text:str2(r.description),era:num2(r.era),branch:str2(r.branch),category:str2(
r.category),maxLevel:or(r.maxLevel,1),lab:num2(r.requiredLabLevel),needs:list2(r.requirements).map(need),status:str2(r.status),eraOpen:r.eraUnlocked!==false,level:num2(r.level),effects:list2(r.effects).
map(e=>({type:str2(e.type),value:num2(e.value),resource:str2(e.resource),building:str2(e.buildingKey),ship:str2(e.shipKey),feature:str2(e.feature),slots:num2(e.slots)})),done:r.status==="completed"&&(!!r.
isMaxed||or(r.maxLevel,1)<=1),cost:{...four(r,"nextCost"),...amounts(r.nextRareCosts)},time:num2(r.nextResearchTime)})),running:active.map(running),arcHidden:!!j.s0RiftClosed,speed:or(j.researchSpeedMult,
1),fragBonus:num2(j.precursorFragmentEffectBonus),fragMult:num2(j.precursorFragmentEffectMultiplierBonus)}}var pickPlan=j=>Array.isArray(j)?j.map(x=>[num2(x?.researchDefId),num2(x?.targetLevel),num2(x?.
id)]).filter(([id3])=>id3>0):null;function pickJobs(j){if(!Array.isArray(j?.jobs))return null;return{alliance:!!j.inAlliance,jobs:j.jobs.map(x=>({key:str2(x.jobKey),level:num2(x.targetLevel),building:x.
kind==="building"?num2(x.buildingDefId):null,planet:x.planetId==null?null:num2(x.planetId),research:x.kind==="research"?num2(x.researchDefId):null,asked:!!x.requested,coming:num2(x.brigadesInFlight),there:num2(
x.brigadesOnSite),full:!!x.capReached,saved:num2(x.reducedMs)}))}}var num3=v=>Number(v)||0;function easiestLab(research2){const by=new Map(research2.map(r=>[r.key,r]));const has4=key2=>{const r=by.get(key2);return r&&(r.status==="completed"||num3(r.level)>=1)?num3(r.
level):0};const labs=research2.filter(r=>r.key!=="ark"&&r.status!=="in_progress"&&r.status!=="paused"&&r.eraUnlocked!==false&&!(r.status==="completed"&&(r.isMaxed||num3(r.maxLevel??1)<=1))&&(Array.isArray(
r.requirements)?r.requirements:[]).every(n=>n?.type!=="research"||has4(n.key)>=num3(n.level??1))).map(r=>num3(r.requiredLabLevel));return labs.length?Math.min(...labs):null}var ROLES=["ace_pilot","att\
ack_officer","auxiliary_engineer","chief_systems_engineer","computation_master","defense_officer","fleet_coordinator","planetary_advisor","planetary_engineer","scan_master","shipboard_advisor"];var PER_ROLE=2;
function crewFits(modules){const crew=modules.map(m=>({key:String(m?.key??""),on:!!m?.equipped,slot:String(m?.slot??"")})).map(m=>({...m,role:ROLES.find(r=>m.key.startsWith(`${r}_`))??(/^crew(_|$)/.test(
m.slot)?m.key:"")})).filter(m=>m.role);const aboard=new Set(crew.filter(m=>m.on).map(m=>m.key));const count4=new Map;for(const m of crew)if(m.on)count4.set(m.role,(count4.get(m.role)??0)+1);let n=0;for(const m of crew){
if(aboard.has(m.key)||(count4.get(m.role)??0)>=PER_ROLE)continue;aboard.add(m.key);count4.set(m.role,(count4.get(m.role)??0)+1);n++}return n}var num4=v=>typeof v==="number"&&Number.isFinite(v)?v:Number(v)||0;var time3=v=>{if(typeof v!=="string"&&typeof v!=="number")return void 0;const t=typeof v==="number"?v:Date.parse(v);return Number.isFinite(
t)?t:void 0};var list3=v=>Array.isArray(v)?v:[];var full2=(what,id3,data)=>data?[{key:`full:${what}:${id3}`,data}]:[];var port=(kind,id3,j)=>{const h2=pickHere(j);return h2?[{key:`port:${kind}:${id3}`,
data:h2.ships.map(s=>({key:s.key,def:s.id,name:s.name,qty:s.quantity,damaged:s.damaged}))}]:[]};var ONE_IS_ENOUGH=new Set(["molecular_assembler","dyson_sphere","quantum_nexus","diplomatic_embassy"]);var snake=k2=>k2.
replace(/[A-Z]/g,c=>`_${c.toLowerCase()}`);var camel2=k2=>k2.replace(/_([a-z])/g,(_,c)=>c.toUpperCase());var one=(name,data,serverAt)=>[{key:name,data,...serverAt!==void 0?{serverAt}:{}}];function queue(single,many2,used){
const rows2=list3(many2).length?list3(many2):single?[single]:[];return{items:rows2.map(r=>({key:String(r?.key??""),target:num4(r?.targetLevel),ends:time3(r?.endsAt)??null,op:String(r?.operation??""),id:num4(
r?.id),name:String(r?.name??""),starts:time3(r?.startsAt)??null,on:r?.status==="in_progress"})),used:num4(used?.used)}}function colony(p){return{id:num4(p.planetId),name:String(p.planetName??""),build:queue(
p.buildingQueue,p.buildingQueues,p.buildQueue),yard:queue(p.shipyardQueue,p.shipyardQueues,null),..."research"in p?{researchEnds:p.research?time3(p.research.endsAt)??Number.MAX_SAFE_INTEGER:null,research:p.
research?{key:String(p.research.key??""),level:num4(p.research.targetLevel)}:null}:{},moons:list3(p.moons).map(m=>({id:num4(m.id),name:String(m.name??""),build:queue(m.buildingQueue,m.buildingQueues,m.
buildQueue),yard:queue(m.shipyardQueue,m.shipyardQueues,null)}))}}function snapshotPieces(json){const out2=[];for(const s of[json?.resourceSnapshot,...list3(json?.resourceSnapshots)]){const kind=s?.locationType;
if(!s||!s.resources||!s.storage||kind!=="planet"&&kind!=="moon"&&kind!=="outpost")continue;const serverAt=time3(s.serverNow);const asOf=time3(s.resourcesUpdatedAt)??serverAt;if(asOf===void 0)continue;
const mult=s.productionMultiplier==null?1:Math.max(0,num4(s.productionMultiplier));const stock={kind,id:num4(s.locationId),asOf,amount:{},rate:{},cap:{}};for(const r of RES){if(s.resources[r]==null)continue;
stock.amount[r]=num4(s.resources[r]);stock.rate[r]=num4(s.productionRates?.[r])*mult;const cap=s.storage[r]??(RARE.has(r)?s.storage.rare:void 0);if(cap!=null)stock.cap[r]=num4(cap)}out2.push({key:`sto\
ck:${kind}:${stock.id}`,data:stock,...serverAt!==void 0?{serverAt}:{},...s.revision!=null?{revision:num4(s.revision)}:{}})}return out2}function energyPiece(json){const s=json?.resourceSnapshot;if(!s?.
energy||s.locationType!=="planet"&&s.locationType!=="moon")return[];const serverAt=time3(s.serverNow);const d={kind:s.locationType,id:num4(s.locationId),produced:num4(s.energy.produced),used:num4(s.energy.
consumed)};return[{key:`energy:${d.kind}:${d.id}`,data:d,...serverAt!==void 0?{serverAt}:{}}]}function placePieces(json,kind,id3){const p=json?.[kind]??json;const list_=p?.buildings??json?.buildings;if(!p||
!Array.isArray(list_))return[];const e=json?.resourceSnapshot?.energy;if(!e&&p.energyProduced==null)return[];const power={};const uses={};const times2={};for(const[k2,v]of Object.entries(json?.productionBreakdown?.
energyProducers??{}))if(num4(v?.rawBase)>0&&v.final!=null)times2[num4(v.id??v.buildingId??k2)]=Math.round(num4(v.final)/num4(v.rawBase)*1e3)/1e3;let damaged3=0;const hurt=[];let lab=0;let arc=false;let yard=false;
let dock=false;const only=[];for(const b of list_){const def=b.definition??b;const k2=String(def.key??b.key??b.buildingKey);if(ONE_IS_ENOUGH.has(def.key)&&(num4(b.level)>0||b.isUpgrading||list3(b.queueLevels).
length))only.push(def.key);if(num4(b.level)>0){if(k2==="research_lab"){lab=num4(b.level);arc=!!b.arkLocked}if(k2==="p_shipyard"||k2==="orbital_shipyard")yard=true;if(k2==="orbital_dock")dock=true}const per=num4(
def.energyPerLevel??b.energyPerLevel);if(per>0){const own=times2[num4(b.id)];const plant=[num4(b.level),per,num4(b.definition?.id??b.id)];power[k2]=own===void 0?plant:[plant[0],plant[1],plant[2],own]}
if(per<0)uses[k2]=[num4(b.level),per,powerOf(kind,k2,b.powerLevel)];const repairing=["pending","in_progress","paused"].includes(String(b.repairQueueStatus))||b.queueKind==="repair"||!!b.defenseRepair;
if(num4(b.damagePercent)>0&&!repairing){if(repairsAnytime(k2,!!b.pvpEconomicDamagedAt))damaged3++;else hurt.push(k2)}}const d={kind,id:id3,name:String(p.name??""),produced:num4(e?.produced??p.energyProduced),
used:num4(e?.consumed??p.energyConsumed),damaged:damaged3,hurt,power,uses,lab:lab>0,labLevel:lab,arc,yard,dock,one:only};const serverAt=time3(json?.resourceSnapshot?.serverNow);return[{key:`place:${kind}\
:${id3}`,data:d,...serverAt!==void 0?{serverAt}:{}}]}function empireStock(kind,row4,asOf){const mult=row4.productionMultiplier==null?1:Math.max(0,num4(row4.productionMultiplier));const stock={kind,id:num4(
row4.id),name:String(row4.name??""),asOf,amount:{},rate:{},cap:{}};for(const r of RES){if(row4[r]==null)continue;stock.amount[r]=num4(row4[r]);stock.rate[r]=num4(row4[`${r}Rate`])*mult;const cap=RARE.
has(r)?row4.rareResourceStorage??row4.rareStorage:row4[`${r}Storage`]??row4.storage??row4.basicStorage;if(cap!=null)stock.cap[r]=num4(cap)}return{key:`stock:${kind}:${stock.id}`,data:stock,serverAt:asOf}}
function anyLoss(v){if(Array.isArray(v))return v.some(r=>r&&typeof r==="object"?num4(r.lost??r.destroyed??r.quantity??1)>0:!!r);if(v&&typeof v==="object")return Object.entries(v).some(([k2,x])=>!k2.startsWith(
"_")&&num4(x)>0);return false}var reports2=(alert,when2=()=>true)=>(json,name)=>one(name,list3(json?.reports).filter(r=>!r.isRead&&when2(r)).map(r=>({id:num4(r.id),alert:alert(r)})));var surveyReports=reports2(
r=>anyLoss(r.shipsLost));var pirateReports=reports2(r=>r.outcome!=null&&r.outcome!=="attacker_won"||anyLoss(r.attackerLosses)||anyLoss(r.shipsLost)||anyLoss(r.cargoLost)||anyLoss(r.cargoStolen));var miningReports=reports2(
r=>r.reportType!=="delivery"&&(r.combatOutcome!=null&&r.combatOutcome!=="defender_won"||anyLoss(r.shipsLost)||anyLoss(r.cargoStolen)));var battleReports=reports2(r=>!(r.defenderId==null&&r.planetId==null&&
r.moonId==null));function leaderPart(j){const v=j?.vessel;return{...v&&typeof v==="object"?{perks:num4(v.unspentTalentPoints),slots:1+Math.floor(num4(v.level)),idle:v.status==="ready"&&!v.assignedMissionId&&
!v.travelEndsAt&&!v.recoveryEndsAt,mission:v.assignedMissionId==null?void 0:num4(v.assignedMissionId),back:Math.max(time3(v.travelEndsAt)??0,time3(v.recoveryEndsAt)??0)||void 0}:{},...Array.isArray(j?.
modules)?{filled:j.modules.filter(m=>/^crew_[1-9]\d*$/.test(String(m.slot))&&m.equipped).length,fits:crewFits(j.modules)}:{}}}var placeOf=(m,side)=>{for(const[kind,name]of[["moon","Moon"],["outpost","\
Outpost"],["station","Station"],["planet","Planet"]]){const id3=num4(m[`${side}${name}Id`]);if(id3)return{kind,id:id3,name:String(m[`${side}${name}Name`]??"")}}return void 0};function pickMission(m){const p=m.
raidParams??{};const out2={id:num4(m.id),type:String(m.missionType),status:String(m.status),route:m.logisticsRouteId!=null,ships:list3(m.fleetComposition).map(s=>({key:String(s.shipKey??""),qty:num4(s.
quantity)}))};const hurt=list3(m.fleetComposition).reduce((n,s)=>n+num4(s.damagedQuantity),0);if(hurt>0)out2.damaged=hurt;if(p.campId!=null)out2.camp=num4(p.campId);if(p.reportId!=null)out2.report=num4(
p.reportId);if(p.debrisId!=null)out2.debris=num4(p.debrisId);if(p.wormholeId!=null)out2.wormhole=num4(p.wormholeId);const began=time3(m.departsAt);if(began!==void 0)out2.leftAt=began;const a=time3(m.arrivesAt);
if(a!==void 0)out2.arrivesAt=a;const r=time3(m.returnArrivesAt);if(r!==void 0)out2.returnsAt=r;if(/^artifact_/.test(out2.type))out2.artifacts=(Array.isArray(m.cargo?.artifactIds)?m.cargo.artifactIds:[
m.cargo?.artifactId]).map(num4).filter(Boolean);const from=placeOf(m,"source");if(from)out2.from=from;const to=placeOf(m,"target");if(to)out2.to=to;if(/^market_/.test(out2.type)&&m.targetPlanetName)out2.
hub=String(m.targetPlanetName);const cargo=pickCargo(m.cargo);if(cargo)out2.cargo=cargo;const left=time3(m.returnDepartsAt);if(left!==void 0&&!p.continuousCollection)out2.homeAt=left;if(left!==void 0&&
a!==void 0&&left<a)out2.recalled=true;return out2}function pickCargo(cargo){const out2={};for(const r of RES){const n=Math.floor(num4(cargo?.[snake(r)]??cargo?.[r]));if(n>0)out2[r]=n}return Object.keys(
out2).length?out2:void 0}var ROUTES=[{name:"me",path:/^auth\/me$/,read:"auth/me",pick:j=>{const u=j?.user??j;return u?.id==null?[]:one("me",{id:num4(u.id),commandCenter:u.commandCenterActive!==false,artifactSlots:ARTIFACT_SLOTS+
Math.max(0,Math.floor(num4(u.activeLeaderBonuses?.activeArtifactSlots)))})}},{name:"activity",path:/^planets\/activity-summary$/,read:"planets/activity-summary",pick:j=>Array.isArray(j?.planets)?one("\
activity",j.planets.map(colony)):[]},{name:"empire",path:/^command-center\/empire-resources$/,read:"command-center/empire-resources",pick:j=>{const at3=time3(j?.serverNow);if(at3===void 0)return[];return[
...one("empire",true,at3),...list3(j.planets).map(r=>empireStock("planet",r,at3)),...list3(j.moons).map(r=>empireStock("moon",r,at3)),...list3(j.outposts).map(r=>empireStock("outpost",r,at3))]}},{name:"\
ships",path:/^command-center\/fleet-overview$/,read:"command-center/fleet-overview",pick:j=>Array.isArray(j?.locations)?one("ships",j.locations.map(l=>({kind:String(l.type),id:num4(l.id),name:String(l.
name??""),ships:list3(l.ships).map(s=>({key:String(s.shipKey),def:num4(s.shipDefId),name:String(s.shipName??s.shipKey),qty:num4(s.quantity),damaged:num4(s.damagedQuantity)}))})),time3(j.generatedAt)):
[]},{name:"missions",path:/^fleet\/missions$/,read:"fleet/missions",pick:j=>{if(!Array.isArray(j?.missions))return[];const data={maxSlots:num4(j.maxFleetSlots),missions:j.missions.map(pickMission)};return one(
"missions",data)}},{name:"outposts",path:/^outposts$/,read:"outposts",pick:j=>Array.isArray(j?.outposts)?[...one("outposts",j.outposts.map(o=>({id:num4(o.id),name:String(o.name??""),level:num4(o.level),
busy:!!o.isConstructing||o.constructionType!=null,constructing:!!o.isConstructing,builtAt:time3(o.constructionEndsAt),moving:!!o.isRelocating,drifting:!!o.isDrifting,...o.asteroidField?.fieldType?{belt:String(
o.asteroidField.fieldType)}:{},...typeof o.systemX==="number"&&typeof o.systemY==="number"?{x:o.systemX,y:o.systemY}:{},remaining:o.asteroidField?num4(o.asteroidField.remainingResources):null}))),...snapshotPieces(
j)]:[]},{name:"planet",path:/^planets\/(\d+)$/,pick:(j,m)=>[...snapshotPieces(j),...energyPiece(j),...placePieces(j,"planet",num4(m[1])),...full2("planet",num4(m[1]),pickPlanet(j))]},{name:"planetSmal\
l",path:/^planets\/(\d+)\/(resource-snapshot|fleet)$/,pick:(j,m)=>[...snapshotPieces(j),...energyPiece(j),...m[2]==="fleet"?[...port("planet",num4(m[1]),j),...full2("fleet",num4(m[1]),pickHere(j))]:[]]},
{name:"yard",path:/^planets\/(\d+)\/shipyard$/,pick:(j,m)=>{const y=pickYard(j);return[...y?.ships.length?one("heavy",y.ships.filter(s=>s.size==="large").map(s=>s.key)):[],...full2("yard",num4(m[1]),y)]}},
{name:"jobs",path:/^ally-help\/my-jobs$/,read:"ally-help/my-jobs",pick:j=>{const d=pickJobs(j);return d?one("jobs",d):[]}},{name:"allyHelp",path:/^ally-help$/,read:"ally-help",pick:(j,_m,query)=>{const d=pickHelp(
j,num4(new URLSearchParams(query).get("sourcePlanetId"))||null);return d?[{key:"allyHelp",data:d,last:true}]:[]}},{name:"moon",path:/^moons\/(\d+)$/,pick:(j,m)=>[...snapshotPieces(j),...energyPiece(j),
...placePieces(j,"moon",num4(m[1]))]},{name:"moonSmall",path:/^moons\/(\d+)\/fleet$/,pick:(j,m)=>[...snapshotPieces(j),...energyPiece(j),...port("moon",num4(m[1]),j)]},{name:"incoming",path:/^fleet\/incoming$/,
pick:j=>Array.isArray(j?.incoming)?one("incoming",j.incoming.flatMap(f=>{const at3=time3(f.arrivesAt);const kind=String(f.targetType??(f.targetPlanetId!=null?"planet":f.targetMoonId!=null?"moon":""));
const id3=num4(f.targetPlanetId??f.targetMoonId??f.targetId);return at3!==void 0&&id3?[{kind,id:id3,at:at3}]:[]})):[]},{name:"msgCount",path:/^messages\/unread-count$/,read:"messages/unread-count",pick:j=>j?.
count==null?[]:one("msgCount",{total:num4(j.count),system:num4(j.systemCount),player:num4(j.playerCount??num4(j.count)-num4(j.systemCount))})},{name:"msgSystem",path:/^messages\/system$/,read:"message\
s/system?page=1",pick:j=>Array.isArray(j?.notifications)?one("msgSystem",j.notifications.filter(n=>!n.isRead).map(noteOf)):[]},{name:"msgTalks",path:/^messages\/conversations$/,read:"messages/conversa\
tions",pick:j=>Array.isArray(j?.conversations)?one("msgTalks",j.conversations.filter(c=>num4(c.unreadCount)>0).map(c=>({id:num4(c.id),name:String(c.otherUsername??""),unread:num4(c.unreadCount),at:time3(
c.lastMessageAt)}))):[]},{name:"unread",path:/^fleet\/report-unread-summary$/,read:"fleet/report-unread-summary",pick:j=>{const c=j?.counts;if(!c)return[];const u={battle:num4(c.battle),spy:num4(c.spy),
fieldScan:num4(c.fieldScan),cyber:num4(c.cyber),pirate:num4(c.pirate),mining:num4(c.mining),mine:num4(c.mine),expedition:num4(c.expedition),survey:num4(c.survey),wormhole:num4(c.wormhole),swarmScout:num4(
c.swarmScout)};return one("unread",u)}},{name:"surveyReports",path:/^fleet\/survey-reports$/,read:"fleet/survey-reports",pick:j=>Array.isArray(j?.reports)?[...surveyReports(j,"surveyReports"),...one("\
surveyWork",j.reports.flatMap(r=>{const open2=!r.investigated&&r.eventType!=="nothing"?time3(r.anomalyExpiresAt):void 0;const freight=anyLoss(r.uncollectedLoot)?time3(r.salvageExpiresAt):void 0;return open2!==
void 0||freight!==void 0?[{id:num4(r.id),place:String(r.systemName??""),...open2!==void 0?{open:open2}:{},...freight!==void 0?{freight}:{}}]:[]}))]:[]},{name:"pirateReports",path:/^fleet\/pirate-reports$/,
read:"fleet/pirate-reports",pick:j=>Array.isArray(j?.reports)?pirateReports(j,"pirateReports"):[]},{name:"miningReports",path:/^fleet\/mining-reports$/,read:"fleet/mining-reports",pick:j=>Array.isArray(
j?.reports)?miningReports(j,"miningReports"):[]},{name:"battleReports",path:/^fleet\/reports$/,read:"fleet/reports",pick:j=>Array.isArray(j?.reports)?battleReports(j,"battleReports"):[]},{name:"wormho\
leRuns",path:/^fleet\/wormhole-runs$/,read:"fleet/wormhole-runs",pick:j=>Array.isArray(j?.runs)?one("wormholeRuns",j.runs.map(r=>({id:num4(r.id),wormhole:num4(r.wormholeId),waiting:r.questKey?/^encounter_[1-4]_choice$/.
test(String(r.questState?.phase??"")):r.status==="inside"&&num4(r.currentEncounter)<num4(r.totalEncounters)&&!r.nextEncounterAt}))):[]},{name:"wormholes",path:/^fleet\/wormholes$/,read:"fleet/wormhole\
s",pick:j=>Array.isArray(j?.wormholes)?one("wormholes",j.wormholes.filter(w=>!w.isCollapsed).map(w=>({id:num4(w.id),ends:time3(w.expiresAt)??null}))):[]},{name:"camps",path:/^fleet\/pirate-camps$/,read:"\
fleet/pirate-camps",pick:j=>Array.isArray(j?.camps)?[...one("camps",j.camps.filter(c=>!c.destroyedAt).map(c=>({id:num4(c.id),name:String(c.name??"")}))),...one("campsBack",j.camps.flatMap(c=>c.destroyedAt?
time3(c.respawnsAt)??[]:[]))]:[]},{name:"debris",path:/^fleet\/system-debris$/,read:"fleet/system-debris",pick:j=>Array.isArray(j?.debris)?one("debris",j.debris.map(d=>({id:num4(d.id),place:String(d.systemName??
""),ends:time3(d.expiresAt)??null}))):[]},{name:"contracts",path:/^fleet\/bounties$/,read:"fleet/bounties",pick:j=>Array.isArray(j?.bounties)?one("contracts",j.bounties.filter(b=>b.completedAt&&!b.claimedAt).
map(b=>({id:num4(b.id),kind:String(b.bountyType??""),until:time3(b.claimUntil??b.expiresAt)??null}))):[]},{name:"patrol",path:/^fleet\/patrol\/capacity$/,read:"fleet/patrol/capacity",pick:j=>j?.total==
null?[]:one("patrol",{total:num4(j.total),used:num4(j.used)})},{name:"artifacts",path:/^artifacts$/,read:"artifacts",pick:j=>{if(!Array.isArray(j))return[];const all=s=>j.filter(a=>a.status===s);const data={
active:all("active").length+all("activating").length,studying:all("studying").map(a=>time3(a.studyEndsAt)??null),unknown:all("unidentified").map(a=>num4(a.id)),spare:all("inactive").filter(a=>a.planetId!=
null).map(a=>num4(a.id))};return one("artifacts",data)}},{name:"packs",path:/^resource-packs$/,pick:j=>Array.isArray(j)?[{key:"packs",data:j.length,last:true}]:[]},{name:"artMarks",path:/^artifacts\/inventory-marks$/,
pick:(j,_m,query)=>{if(new URLSearchParams(query).get("kind")!=="artifact"||!Array.isArray(j?.markedIds)||!Array.isArray(j.eligible))return[];const data={marked:j.markedIds.map(num4),can:j.eligible.map(
e=>[num4(e.id),num4(e.value),e.manualOnly===true])};return[{key:"artMarks",data,last:true}]}},{name:"trader",path:/^artifacts\/trader$/,read:"artifacts/trader",pick:j=>j?.serverNow==null?[]:one("trade\
r",{next:time3(j.nextSummonAt)??null},time3(j.serverNow))},{name:"research",path:/^research$/,read:"research",pick:(j,_m,query)=>{if(!Array.isArray(j?.research))return[];const level=k2=>num4(j.research.
find(r=>r.key===k2)?.level);const facts={study:level("artifact_analysis"),power:j.research.filter(r=>r.id!=null&&POWER.has(String(r.key))).map(r=>num4(r.id)),salvage:level("salvage_operations")>0,expeditions:level(
"dead_zone_navigation")>0||level("rift_navigation")>0,lab:easiestLab(j.research)};return[...one("research",{...facts,running:pickRunning(j)}),...full2("research",num4(new URLSearchParams(query).get("p\
lanetId")),pickResearch(j))]}},{name:"xeno",path:/^xeno$/,read:"xeno",pick:j=>{if(!j||!Array.isArray(j.reports))return[];const site2=j.chain?.site;return one("xeno",{unread:j.reports.filter(r=>!r.isRead).
map(r=>num4(r.id)),site:site2&&!j.liveDig?{place:String(site2.moonName??""),ends:time3(j.chain.expiresAt)??null}:null})}},{name:"core",path:/^genesis-core$/,read:"genesis-core",pick:j=>{if(typeof j!==
"object"||!j||!("signal"in j))return[];const s=j.run?null:j.signal;const r=j.run;return one("core",{signal:s?{id:num4(s.id),until:time3(s.latestArrivalAt??s.expiresAt)??null}:null,decision:r&&r.windowEndsAt&&
!r.strikeAt?{id:num4(r.id),until:time3(r.windowEndsAt)??null}:null})}},{name:"bases",path:/^rogue-bases$/,read:"rogue-bases",pick:j=>Array.isArray(j?.bases)?one("bases",{open:j.bases.filter(b=>!b.attack&&
b.status!=="engaged").map(b=>({id:num4(b.id),place:String(b.sectorName??""),until:time3(b.deadlineAt)??null})),reports:[...list3(j.reports),...list3(j.scoutReports)].map(r=>time3(r.createdAt)??0).sort(
(a,b)=>b-a).slice(0,60)}):[]},{name:"routes",path:/^logistics\/routes$/,read:"logistics/routes",pick:j=>Array.isArray(j?.routes)?one("routes",j.routes.filter(r=>!r.isActive).map(r=>({id:num4(r.id),from:String(
r.sourcePlanetName??r.sourceMoonName??r.sourceOutpostName??r.sourceStationName??"?"),to:String(r.destinationPlanetName??r.destinationMoonName??r.destinationOutpostName??"?"),res:camel2(String(r.resourceType??
""))}))):[]},{name:"leader",path:/^leadership$/,read:"leadership",pick:j=>{if(typeof j!=="object"||!j||!("vessel"in j))return[];if(!j.vessel||j.enabled===false||j.unlocked===false)return one("leader",
null);return one("leader",{filled:0,...leaderPart(j),capped:j.levelCap!=null&&num4(j.vessel.level)>=num4(j.levelCap)})}},{name:"plan",path:/^command-center\/research-plan$/,pick:j=>{const l=pickPlan(j);
return l?one("plan",l):[]}},{name:"alarms",path:/^station-operations\/capture-alarms$/,read:"station-operations/capture-alarms",pick:j=>Array.isArray(j?.alarms)?one("alarms",j.alarms.filter(a=>a.alarm).
map(a=>({id:num4(a.stationId),name:String(a.stationName??""),at:time3(a.alarm.resolvesAt)??null}))):[]}];var noteOf=n=>({id:num4(n.id),subject:String(n.subject??""),at:time3(n.createdAt),...sortMessage(
String(n.subject??""),String(n.body??""))});function matchRoute(path){for(const route of ROUTES){const m=path.match(route.path);if(m)return{route,m}}return null}var routeByName=name=>ROUTES.find(r=>r.
name===name);var unnamed={key:"",target:0,ends:null,op:""};function busy(c,place,id3,which,building2){const b=building2===void 0?void 0:c.energyBuilding(place,id3,building2);const queued=b?{...unnamed,key:b.key,target:num4(
c.body?.targetLevel)||b.level+1}:unnamed;c.store.patch("activity",list5=>list5.map(p=>{if(place==="planet"&&p.id===id3)return{...p,[which]:{items:[...p[which].items,queued],used:p[which].used+1}};if(place===
"moon"&&p.moons.some(m=>m.id===id3))return{...p,moons:p.moons.map(m=>m.id===id3?{...m,[which]:{items:[...m[which].items,queued],used:m[which].used+1}}:m)};return p}))}function repaired(c,kind,id3){c.store.
patch("ships",list5=>list5.map(l=>l.kind===kind&&l.id===id3?{...l,ships:l.ships.map(s=>({...s,damaged:0}))}:l));if(kind==="outpost")c.again("ships");else c.shipsAt(kind,id3)}var REPORT_KIND={reports:{
count:"battle",list:"battleReports"},"survey-reports":{count:"survey",list:"surveyReports"},"pirate-reports":{count:"pirate",list:"pirateReports"},"mining-reports":{count:"mining",list:"miningReports"},
"spy-reports":{count:"spy"},"field-scan-reports":{count:"fieldScan"},"cyber-reports":{count:"cyber"},"mine-reports":{count:"mine"},"expedition-reports":{count:"expedition"},"wormhole-runs":{count:"wor\
mhole"},"swarm-scout-reports":{count:"swarmScout"}};var without=id3=>rows2=>rows2.filter(r=>r.id!==id3);function readReport(c,kind,id3){const k2=REPORT_KIND[kind];if(!k2)return;c.store.patch("unread",
u=>({...u,[k2.count]:Math.max(0,u[k2.count]-1)}));c.store.markWritten("unread",c.at);if(k2.list){c.store.patch(k2.list,without(id3));c.store.markWritten(k2.list,c.at)}}function outpost2(c,id3,change){
c.store.patch("outposts",l=>l.map(o=>o.id===id3?{...o,...change}:o))}function sent(c,type2,moon2=0){const b=c.body??{};const known2=c.reply?.mission;moon2||=num4(b.sourceMoonId);const m=num4(known2?.id)&&
known2.missionType?pickMission(known2):{id:-c.at,type:String(known2?.missionType??b.missionType??type2),status:"outbound",route:false,ships:[]};const cargo=pickCargo(b.cargo??b.resources);if(!m.cargo&&
cargo)m.cargo=cargo;if(!m.to&&num4(b.targetPlanetId)&&!num4(b.targetMoonId))m.to={kind:"planet",id:num4(b.targetPlanetId),name:""};if(!m.from&&(moon2||num4(b.sourcePlanetId)))m.from={kind:moon2?"moon":
"planet",id:moon2||num4(b.sourcePlanetId),name:""};for(const[k2,id3]of[["camp",b.campId],["report",b.reportId],["debris",b.debrisId],["wormhole",b.wormholeId]])if(id3!=null)m[k2]??=num4(id3);return m}
var add=(c,m)=>c.store.patch("missions",s=>({...s,missions:[...s.missions.filter(x=>x.id!==m.id),m]}));function launch(c,type2){const b=c.body??{};add(c,sent(c,type2));c.store.patch("ships",list5=>list5.
map(l=>l.kind==="planet"&&l.id===num4(b.sourcePlanetId)?{...l,ships:l.ships.map(s=>({...s,qty:Math.max(0,s.qty-sentOf(b.ships,s.def,s.key))}))}:l));if(b.attachLeader)c.store.patch("leader",l=>l&&{...l,
idle:false});c.again("missions");if(b.attachLeader)c.again("leader")}function out(c,moon2=0){if(!c.reply?.mission&&c.body?.missionType==="transfer"&&c.body.targetMoonId!=null&&!c.body.ordinaryMoonTravel){
for(const id3 of[moon2,num4(c.body.targetMoonId)])if(id3)c.shipsAt("moon",id3);return}add(c,sent(c,"sent",moon2))}function sentOf(ships,def,key2){if(Array.isArray(ships))return ships.filter(s=>s?.shipDefId!=
null?num4(s.shipDefId)===def:s?.shipKey===key2).reduce((a,s)=>a+num4(s.quantity),0);return ships&&typeof ships==="object"?num4(ships[def]??ships[key2]):0}var WRITES=[{path:/^buildings\/planets\/(\d+)\/buildings\/(\d+)\/upgrade$/,
does:(c,m)=>{busy(c,"planet",num4(m[1]),"build",num4(m[2]));c.again("activity")}},{path:/^buildings\/planets\/(\d+)\/buildings\/\d+\/(?:cancel|demolish)$/,does:c=>c.again("activity")},{path:/^buildings\/planets\/(\d+)\/buildings\/\d+\/repair$/,
does:(c,m)=>{c.repairQueued("planet",num4(m[1]));c.readPlace("planet",num4(m[1]),"all");c.again("activity")}},{path:/^buildings\/planets\/(\d+)\/buildings\/\d+\/(?:power|workers)(?:\/|$)/,does:(c,m)=>c.
readPlace("planet",num4(m[1]),"all")},{path:/^moons\/(\d+)\/buildings\/(\d+)\/upgrade$/,does:(c,m)=>{busy(c,"moon",num4(m[1]),"build",num4(m[2]));c.again("activity")}},{path:/^moons\/(\d+)\/buildings\/\d+\/(?:cancel|demolish)$/,
does:c=>c.again("activity")},{path:/^moons\/(\d+)\/buildings\/\d+\/power$/,does:(c,m)=>c.readPlace("moon",num4(m[1]),"energy")},{path:/^research\/\d+\/start$/,does:c=>{const id3=num4(c.body?.planetId);
c.store.patch("activity",l=>l.map(p=>p.id===id3?{...p,researchEnds:Number.MAX_SAFE_INTEGER,research:null}:p));c.again("activity")}},{path:/^command-center\/research-plan$/,does:c=>{const add2=[num4(c.
body?.researchDefId),num4(c.body?.targetLevel),num4(c.reply?.id)];if(c.method==="POST"&&add2[0])c.store.patch("plan",l=>l.some(x=>x[0]===add2[0]&&x[1]===add2[1])?l:[...l,add2],c.at)}},{path:/^command-center\/research-plan\/(\d+)$/,
does:(c,m)=>{if(c.method==="DELETE")c.store.patch("plan",l=>l.filter(x=>x[2]!==num4(m[1])),c.at)}},{path:/^research\/\d+\/cancel$/,does:c=>c.again("activity")},{path:/^ally-help\/requests$/,does:c=>{const b=c.
body??{};const mine=j=>b.kind==="research"?j.research===num4(b.researchDefId):j.building===num4(b.buildingDefId)&&j.planet===num4(b.planetId);c.store.patch("jobs",d=>({...d,jobs:d.jobs.map(j=>mine(j)?
{...j,asked:true}:j)}),c.at)}},{path:/^ally-help\/requests\/(\d+)\/send$/,does:(c,m)=>{const seconds=c.store.data("allyHelp")?.requests.find(r=>r.id===num4(m[1]))?.offer?.seconds;const flight=seconds===
void 0?{}:{leftAt:c.serverNow,arrivesAt:c.serverNow+seconds*1e3};c.store.patch("allyHelp",h2=>sentHelp(h2,num4(m[1]),num4(c.body?.sourcePlanetId),c.serverNow),c.at);c.store.patch("missions",s=>({...s,
missions:[...s.missions,{id:-c.at,type:"ally_help",status:"outbound",route:false,ships:[],...flight}]}));c.again("missions")}},{path:/^(planet|moon)s\/(\d+)\/shipyard\/build$/,does:(c,m)=>{busy(c,m[1],
num4(m[2]),"yard");c.again("activity")}},{path:/^(planet|moon)s\/(\d+)\/shipyard\/(?:cancel|claim)\/\d+$/,does:(c,m)=>{c.again("activity");c.shipsAt(m[1],num4(m[2]))}},{path:/^(planet|moon|outpost)s\/(\d+)\/(?:shipyard\/repair|maintenance-repair|field-repair)$/,
does:(c,m)=>{repaired(c,m[1],num4(m[2]));c.again("activity")}},{path:/^fleet\/bounties\/(\d+)\/claim$/,does:(c,m)=>{c.store.patch("contracts",without(num4(m[1])));c.again("contracts")}},{path:/^fleet\/bounties\/\d+\/reroll$/,
does:c=>c.again("contracts")},{path:/^fleet\/reports\/read-all$/,does:c=>{c.store.patch("unread",u=>Object.fromEntries(Object.keys(u).map(k2=>[k2,0])));c.store.markWritten("unread",c.at);for(const k2 of Object.
values(REPORT_KIND))if(k2.list){c.store.patch(k2.list,()=>[]);c.store.markWritten(k2.list,c.at)}}},{path:/^fleet\/([a-z-]+)\/(\d+)\/read$/,does:(c,m)=>readReport(c,m[1],num4(m[2]))},{path:/^fleet\/wormhole-runs\/(\d+)\/(?:continue|retreat|quest-choice)$/,
does:(c,m)=>{c.store.patch("wormholeRuns",l=>l.map(r=>r.id===num4(m[1])?{...r,waiting:false}:r));c.again("wormholeRuns")}},{path:/^fleet\/missions\/(\d+)\/recall$/,does:(c,m)=>{if(c.store.data("missio\
ns")?.missions.find(x=>x.id===num4(m[1]))?.type.includes("patrol"))c.again("patrol");c.store.patch("missions",s=>({...s,missions:s.missions.map(x=>{if(x.id!==num4(m[1]))return x;const{returnsAt:_,...rest}=x;
return{...rest,status:"returning",recalled:true}})}));c.again("missions")}},{path:/^fleet\/missions\/\d+\/partial-recall$/,does:c=>c.again("missions")},{path:/^fleet\/(system-debris\/(\d+)\/hide)$/,does:(c,m)=>{
c.store.patch("debris",without(num4(m[2])));c.store.markWritten("debris",c.at)}},{path:/^fleet\/system-debris\/hide-list$/,does:c=>{const ids2=new Set((Array.isArray(c.body?.ids)?c.body.ids:[]).map(num4));
c.store.patch("debris",l=>l.filter(d=>!ids2.has(d.id)));c.store.markWritten("debris",c.at)}},{path:/^fleet\/patrol$/,does:c=>{launch(c,"patrol");c.store.patch("patrol",p=>({...p,used:p.used+(c.body?.targetPlanetId!=
null?1:2)}));c.again("patrol")}},{path:/^fleet\/wormhole-run$/,does:c=>{launch(c,"wormhole");c.again("wormholeRuns")}},{path:/^fleet\/report-deletions$/,does:c=>{const kind=Object.entries(REPORT_KIND).
find(([,k2])=>k2.count===String(c.body?.reportType).replace(/_(\w)/g,(_,x)=>x.toUpperCase()))?.[0];const list5=kind&&REPORT_KIND[kind].list;if(list5&&c.store.data(list5)?.some(r=>r.id===num4(c.body.reportId)))
readReport(c,kind,num4(c.body.reportId));c.again("unread")}},{path:/^fleet\/(?:report-deletions\/read|report-saves|evacuation-rules)/,does:()=>void 0},{path:/^fleet\/(?:[a-z-]*estimate|supply-planet|leadership-raider-trail-prepare-trojan)$/,
does:()=>void 0},{path:/^fleet\/([a-z-]+)$/,does:(c,m)=>launch(c,m[1].replace(/-/g,"_"))},{path:/^artifacts\/trader\/summon$/,does:c=>{c.store.patch("trader",()=>({next:c.serverNow+36e5}));c.again("tr\
ader")}},{path:/^artifacts\/(\d+)\/study$/,does:(c,m)=>{c.store.patch("artifacts",a=>({...a,unknown:a.unknown.filter(id3=>id3!==num4(m[1])),studying:[...a.studying,null]}));c.again("artifacts")}},{path:/^artifacts\/(\d+)\/activate$/,
does:(c,m)=>{c.store.patch("artifacts",a=>({...a,active:a.active+1,spare:a.spare.filter(id3=>id3!==num4(m[1]))}));c.again("artifacts")}},{path:/^artifacts\/inventory-marks$/,does:c=>{const ids2=new Set(
(Array.isArray(c.body?.itemIds)?c.body.itemIds:[]).map(num4));if(c.body?.kind==="artifact")c.store.patch("artMarks",m=>({...m,marked:[...m.marked.filter(id3=>!ids2.has(id3)),...c.body.marked?ids2:[]]}))}},
{path:/^artifacts\//,does:c=>c.again("artifacts")},{path:/^xeno\/reports\/read$/,does:c=>{c.store.patch("xeno",x=>({...x,unread:[]}));c.again("xeno")}},{path:/^xeno\/(?:dig|chain\/abandon)$/,does:c=>{
c.store.patch("xeno",x=>({...x,site:null}));c.again("xeno","missions")}},{path:/^genesis-core\/signals\/\d+\/dispatch$/,does:c=>{c.store.patch("core",x=>({...x,signal:null}));c.again("core","missions")}},
{path:/^genesis-core\/runs\/\d+\//,does:c=>{c.store.patch("core",x=>({...x,decision:null}));c.again("core")}},{path:/^rogue-bases\/(\d+)\/(?:attack|abandon)$/,does:(c,m)=>{c.store.patch("bases",b=>({...b,
open:without(num4(m[1]))(b.open)}));c.again("bases","missions")}},{path:/^logistics\/routes\/(\d+)$/,does:(c,m)=>{if(c.method==="DELETE"||c.body?.isActive===true)c.store.patch("routes",without(num4(m[1])));
c.again("routes")}},{path:/^logistics\/routes\//,does:c=>c.again("routes")},{path:/^leadership\/(talents\/)?/,does:(c,m)=>{const now2=leaderPart(c.reply);c.store.patch("leader",l=>l&&{...l,...now2});c.
again("leader");if(m[1])c.again("missions")}},{path:/^outposts\/(\d+)\/relocate$/,does:(c,m)=>{outpost2(c,num4(m[1]),{moving:true});c.again("outposts")}},{path:/^outposts\/(\d+)\/(upgrade|buildings\/[\w-]+)$/,
does:(c,m)=>{outpost2(c,num4(m[1]),{busy:true,...m[2]==="upgrade"?{constructing:true}:{}});c.again("outposts")}},{path:/^outposts\/(?:build|defend|\d+\/(?:dispatch-mining|garrison|recall-garrison|supply))$/,
does:c=>c.again("outposts","missions")},{path:/^outposts\/\d+\/(?:[\w-]+\/)?estimate$/,does:()=>void 0},{path:/^outposts\//,does:c=>c.again("outposts")},{path:/^moons\/\d+\/scan\/(wormhole|activity)$/,
does:(c,m)=>c.againOnFleet(m[1]==="wormhole"?"wormholes":"camps")},{path:/^(?:moons\/(\d+)\/dispatch|(?:moons|stations)\/\d+\/(?:dispatch|send|recall)|(?:galaxy|moons)\/colonize|rift-seal\/(?:attack|defend|dispatch|spy)|(?:rogue-bases|pirate-king)\/\d+\/scout|swarm\/hives\/(?:strikes\/)?[\w-]+\/(?:attack|scout|strikes|join))$/,
does:(c,m)=>{out(c,num4(m[1]));c.again("missions")}},{path:/^(?:rift-seal\/recall\/\d+|swarm\/hives\/strikes\/[\w-]+\/strike-now)$/,does:c=>c.again("missions")},{path:/^messages\/system\/read$/,does:c=>{
c.store.patch("msgCount",n=>({...n,total:Math.max(0,n.total-n.system),system:0}));c.store.patch("msgSystem",()=>[]);c.store.markWritten("msgCount",c.at);c.store.markWritten("msgSystem",c.at)}},{path:/^messages\/system\/(\d+)(?:\/read)?$/,
does:(c,m)=>{const id3=num4(m[1]);const list5=c.store.data("msgSystem");if(list5&&!list5.some(x=>x.id===id3)&&c.method==="DELETE")return;c.store.patch("msgSystem",without(id3));c.store.patch("msgCount",
n=>({...n,total:Math.max(0,n.total-1),system:Math.max(0,n.system-1)}));c.store.markWritten("msgCount",c.at);c.store.markWritten("msgSystem",c.at)}},{path:/^messages\/conversations\/(\d+)(?:\/read)?$/,
does:(c,m)=>{const id3=num4(m[1]);const n=c.store.data("msgTalks")?.find(t=>t.id===id3)?.unread??0;c.store.patch("msgTalks",without(id3));c.store.patch("msgCount",x=>({...x,total:Math.max(0,x.total-n),
player:Math.max(0,x.player-n)}));c.store.markWritten("msgTalks",c.at);if(n)c.store.markWritten("msgCount",c.at);else c.again("msgCount")}}];function applyWrite(path,c){for(const r of WRITES){const m=path.
match(r.path);if(m){r.does(c,m);return true}}return false}var OLD_MS=10*6e4;var ROUTES_MS=20*6e4;var NEXT_RUN_MS=6*6e4;var CATCH_UP_MS=5*6e4;var FLEET=["camps","wormholes","debris","surveyReports"];var needOf=key2=>key2.startsWith("stock:")?"empire":key2.startsWith(
"port:")?"ships":key2.startsWith("place:moon:")?"empire":key2==="campsBack"?"camps":key2;var LONG_GAP_MS=5*6e4;var SHORT_GAP_MS=3e4;var TICK_MS=5e3;var ANSWER_MS2=3e3;var SHARED_MS=100;var NOT_AT_START=new Set(
["alarms","surveyWork",...FLEET]);var SIGN_IN=/^auth\/(?:login|login-from-lobby|register|logout|logout-all|verify-totp)(?:\/|$)/;var GAP_MS=2*6e4;var LISTS=[["battle","battleReports"],["survey","surve\
yReports"],["pirate","pirateReports"],["mining","miningReports"]];var PAGE=30;var MOST_NOTES=200;var LIVE_MS=2e3;var SHAPES=4;var Hub=class{store=new Store;reader;table;missed;player=null;commandCenter=true;artifactSlots=ARTIFACT_SLOTS;offset=0;timed="\
no";here=null;reading=new Map;d;stopListening;timers=[];started=false;stopped=false;lastTick;lostAt=null;slept=false;hiddenAt=null;missedUntil=0;saidOpen=0;releaseLock=null;asking=false;since=0;counted={};grew=new Map;realFetch;readsName;tabs=null;constructor(d){
this.d=d;this.readsName=`reads:${d.win.location.hostname}`;const{win:win2}=d;this.realFetch=win2.fetch;this.lastTick=Date.now();this.table=new PlanetTable({store:this.store,saved:d.saved,now:()=>Date.
now(),serverNow:()=>this.serverNow(),want:(key2,path,reason,after)=>this.reader.want({key:key2,path,reason,after}),needed:()=>d.needs().has("table"),mayRead:()=>this.started&&this.releaseLock!==null,changed:()=>d.
changed()});const notes=()=>`missed:${win2.location.hostname}:${this.player}`;this.missed=new Missed({now:()=>Date.now(),serverNow:()=>this.serverNow(),read:()=>d.saved.read(notes()),write:v=>{if(this.
player!==null&&!d.blocked())d.saved.write(notes(),v)}});this.reader=new Reader({now:()=>Date.now(),setTimer:(fn,ms)=>win2.setTimeout(fn,ms),clearTimer:id3=>win2.clearTimeout(id3),visible:()=>win2.document.
visibilityState==="visible",send:(path,fresh)=>this.send(path,fresh),copyFrom:key2=>{if(key2==="me")return this.player===null?void 0:Infinity;const e=this.store.get(key2);return e&&sureAt(e)},gameIsReading:key2=>{
const t=this.reading.get(key2);return t!==void 0&&Date.now()-t<LIMITS.timeout},stillNeeded:key2=>/^(place|energy):/.test(key2)?d.needs().has("table")&&this.releaseLock!==null||key2.startsWith("place:m\
oon:")&&this.commandCenter&&d.needs().has("empire"):key2==="me"||key2==="plan"||(key2.startsWith("port:")?this.portNeeded(key2)&&this.isOurs(key2):d.needs().has(key2))||this.isHere(key2),keepsHelp:()=>d.
helpOn(),alone:fn=>this.alone(fn),gone:key2=>{this.lostEmpire([key2]);d.changed()},loadLog:()=>d.saved.read(this.readsName),saveLog:l=>{if(!d.blocked())d.saved.write(this.readsName,l)}});this.store.onChange(
k2=>{this.table.onData(k2);if(k2==="missions")this.checkFleets();if(k2==="incoming")this.checkAttacks();if(k2==="activity"){for(const p of this.store.data(k2)??[])if(p.research?.key)this.studied.set(p.
id,p.research.key)}if(k2.startsWith("port:"))this.shipsCame(k2);if(k2==="missions"||k2==="leader")this.checkLeader();if(k2==="msgSystem"){this.checkNews();this.saveNotes();this.checkOlder()}if(k2==="u\
nread"||k2==="msgCount"||LISTS.some(([,l])=>l===k2))this.checkLists();d.changed()});this.stopListening=listen(win2,{wants:path=>matchRoute(path)!==null,onSent:(path,at3)=>{this.seeHere(path);for(const k2 of this.
keysOf(path))this.reading.set(k2,at3)},onFailed:path=>{for(const k2 of this.keysOf(path))this.reading.delete(k2)},onReply:r=>this.reply(r),onWrite:w=>this.write(w),onEvent:(name,payload)=>this.event(name,
payload),onLive:(name,payload)=>d.onLive?.(name,payload),onGo:(path,id3)=>d.onGo?.(path,id3),onLost:(path,id3)=>d.onLost?.(path,id3),onCall:()=>d.guard.gameAsked(),onRefused:(path,status,body,id3)=>{const by=d.
guard.whose(path);d.guard.refused(body,by!=="game"||matchRoute(path)?path:`${path.split("/")[0]}/…`,by);d.onRefused?.(path,status,body,id3)},later:fn=>{win2.setTimeout(fn,0)},now:()=>Date.now()});win2.
document.addEventListener("visibilitychange",this.onVisible);win2.addEventListener("pagehide",this.onLeave);this.restore();if(win2.BroadcastChannel){this.tabs=new win2.BroadcastChannel("nlc1");this.tabs.
addEventListener("message",this.onTab)}this.takeLock();this.timers.push(setInterval(()=>this.tick(),TICK_MS))}serverNow(){return Date.now()+this.offset}start(){this.started=true;if(this.player===null)
this.want("me","start",1);this.askTodo();this.needsChanged()}askTodo(){for(const q of this.todo.splice(0)){const[,kind,id3]=q.key.match(/^port:(planet|moon):(\d+)$/)??[];if(kind)this.shipsAt(kind,Number(
id3),q.after,q.reason);else this.want(q.key,q.reason,q.after)}}todo=[];needsChanged(){if(this.stopped)return;const needs2=this.d.needs();for(const q of this.reader.waiting())if(!needs2.has(needOf(q.key)))
this.miss(needOf(q.key),q.after);if(!this.started)return;const again=[...needs2].filter(n=>!this.needed.has(n));this.needed=new Set(needs2);if(again.length)this.askTabs();for(const n of again){const passed=this.
skipped.get(n);this.skipped.delete(n);if(passed!==void 0)this.want(n,n==="allyHelp"?"event":this.store.get(n)?"back":"start",passed)}this.askForMissing("start");this.checkLists();this.table.check();this.
reader.wake()}needed=new Set;skipped=new Map;miss(name,at3){this.skipped.set(name,Math.max(at3,this.skipped.get(name)??0))}stop(){this.stopped=true;this.stopListening();this.reader.stop();this.cut.abort();
this.table.stop();this.tabs?.close();for(const t of this.timers)clearInterval(t);this.releaseLock?.();this.d.win.document.removeEventListener("visibilitychange",this.onVisible);this.d.win.removeEventListener(
"pagehide",this.onLeave)}unavailable(name){return!this.commandCenter&&(name==="empire"||name==="ships")||this.reader.refused(name)}keysOf(path){const hit=matchRoute(path);if(!hit)return[];const n=hit.
route.name;if(n==="planet")return[`place:planet:${hit.m[1]}`,`full:planet:${hit.m[1]}`];if(n==="yard")return[`full:yard:${hit.m[1]}`];if(n==="research")return[n,`full:research:${this.here}`];if(n==="p\
lanetSmall")return[`energy:planet:${hit.m[1]}`,...hit.m[2]==="fleet"?[`port:planet:${hit.m[1]}`]:[]];if(n==="moonSmall")return[`port:moon:${hit.m[1]}`];if(n==="moon")return[`place:moon:${hit.m[1]}`];return[
n]}seeHere(path){const id3=Number(path.match(/^planets\/(\d+)$/)?.[1]);if(!id3||id3===this.here)return;this.here=id3;this.store.drop(k2=>k2.startsWith("full:")&&!this.isHere(k2));this.d.changed()}isHere(key2){
return key2.startsWith("full:")&&this.here!==null&&key2.endsWith(`:${this.here}`)}readPlan(){if(this.player===null)return;this.reader.want({key:"plan",path:"command-center/research-plan",reason:"actio\
n",after:Date.now()})}readHere(what){if(this.here===null)return;const path={planet:"",yard:"/shipyard",fleet:"/fleet",research:""}[what];this.reader.want({key:`full:${what}:${this.here}`,path:what==="\
research"?`research?planetId=${this.here}`:`planets/${this.here}${path}`,reason:"action",after:Date.now()})}keep(pieces,e){for(const p of pieces){if(p.key.startsWith("full:")&&!this.isHere(p.key))continue;
const entry2={data:p.data,sentAt:e.sentAt,fresh:e.fresh,...p.serverAt!==void 0?{serverAt:p.serverAt}:{},...p.revision!==void 0?{revision:p.revision}:{},...p.last?{last:p.last}:{}};const old=LINES[p.key]&&
this.lostAt===null?this.store.get(p.key):void 0;if(old&&this.finishTimes().some(([name,times2])=>name===p.key&&times2.some(t=>t-this.offset>sureAt(old)&&t-this.offset<=Date.now())))this.missed.told(p.
key);if(!this.store.put(p.key,entry2))continue;this.reader.got(p.key,e.sentAt,sureAt(entry2));this.missed.came(p.key,old,entry2)}}reply(r){if(this.stopped||this.d.blocked())return;for(const k2 of this.
keysOf(r.path))this.reading.delete(k2);const hit=matchRoute(r.path);if(!hit)return;if(r.sentAt<this.since)return;if(hit.route.name==="msgSystem")return this.notesCame(r);if(!firstPage(r.query))return;
const json=r.json;const said3=Date.parse(json?.serverNow??json?.resourceSnapshot?.serverNow??"");if(Number.isFinite(said3)){const guess2=said3-(r.sentAt+Date.now())/2;if(r.fresh||this.timed==="no"||this.
timed==="guess"&&guess2>this.offset)this.offset=guess2;if(r.fresh)this.timed="yes";else if(this.timed==="no")this.timed="guess"}const pieces=hit.route.pick(json,hit.m,r.query);if(hit.route.name==="me")
return this.signedIn(pieces[0]?.data);if(hit.route.name==="activity"&&this.player!==null){const had=this.store.data("activity");const got=pieces[0]?.data;if(had?.length&&got?.length&&!got.some(p=>had.
some(q=>q.id===p.id)))this.signedOut(r.sentAt)}this.keep(pieces,r)}notesCame(r){const all=r.json?.notifications;if(!Array.isArray(all)||this.player===null)return;const page=all.filter(n=>!n.isRead).map(
noteOf);const held2=this.store.data("msgSystem");const whole4=all.length>=PAGE&&page.length===all.length;const oldest=Math.min(...page.map(n=>n.id));const reaches=known2=>whole4&&oldest<=(known2.find(
n=>!this.loose.has(n.id))?.id??-1);if(firstPage(r.query)){const known2=held2??this.savedNotes();const joins2=reaches(known2);const was=this.rest;this.rest=!whole4?[]:joins2?was:known2;this.keep([{key:"\
msgSystem",data:joins2?together(page,known2.filter(n=>n.id<oldest)):page}],r);if(this.store.get("msgSystem")?.sentAt!==r.sentAt)this.rest=was;else for(const id3 of[...this.loose])if(id3>=oldest)this.loose.
delete(id3);return}const at3=Number(new URLSearchParams(r.query).get("page"));const asked2=this.older;if(!asked2||asked2.page===at3)this.keep([{key:"msgOlder",data:null}],r);if(asked2?.page!==at3)return;
this.older=null;if(!held2?.length||held2.at(-1).id!==asked2.last)return this.checkLists();const rest=this.rest??this.savedNotes();const joins=reaches(rest);const now2=together(held2,page,joins?rest:[]);
if(joins||!whole4)this.rest=[];if(!whole4)this.unlisted=Math.max(0,(this.store.data("msgCount")?.system??0)-now2.length);this.next={page:at3+1,last:now2.at(-1).id};for(const n of page)this.loose.delete(
n.id);this.store.patch("msgSystem",()=>now2);this.checkLists()}older=null;next=null;unlisted=0;rest;loose=new Set;cutTo=null;cutNotes(m){const n=m.data.system;if(n<(this.counted.msgSystem??0))this.unlisted=
0;if(n!==this.cutTo)this.cutTo=null;const l=this.store.get("msgSystem");if(!l||n>=l.data.length||m.sentAt<l.sentAt-LIVE_MS||n===this.cutTo)return;const sure=sureAt(m)>l.sentAt;if(sure)this.store.patch(
"msgSystem",x=>x.slice(0,n));if(sure&&n===0)return;this.cutTo=n;if(this.d.needs().has("msgOlder"))this.want("msgSystem","time",m.sentAt)}checkOlder(){if(!this.d.needs().has("msgOlder"))this.older=null;
if(!this.started||!this.d.needs().has("msgOlder")||this.older)return;const l=this.store.get("msgSystem");const n=this.store.get("msgCount");if(!l||!n||l.data.length<PAGE||l.data.length>=MOST_NOTES||n.
data.system-l.data.length<=this.unlisted)return;if(l.sentAt<(this.grew.get("msgSystem")??0))return;const last=l.data.at(-1).id;const page=Math.max(Math.floor(l.data.length/PAGE)+1,this.next?.last===last?
this.next.page:0);if((page-1)*PAGE>=n.data.system)return;this.older={page,last};this.reader.want({key:"msgOlder",path:`messages/system?page=${page}`,reason:"back",after:Date.now()+1})}savedNotes(){const raw2=this.
d.saved.read(this.notesName());return Array.isArray(raw2)?raw2.filter(x=>Array.isArray(x)&&Number.isInteger(x[0])).map(([id3,at3,kind,tier])=>({id:id3,subject:"",...typeof at3==="number"?{at:at3}:{},...typeof kind===
"string"&&kind?{kind}:{},...typeof tier==="number"?{tier}:{}})):[]}notesName(){return`unread:${this.d.win.location.hostname}:${this.player}`}saveNotes(){if(this.player===null||this.d.blocked())return;
const l=this.store.data("msgSystem")??[];const on=this.d.needs().has("msgOlder");if(on&&l.length&&l.length<MOST_NOTES&&(this.store.data("msgCount")?.system??Infinity)-l.length>this.unlisted)return;const rows2=l.
length>PAGE&&on?l.filter(n=>!this.loose.has(n.id)).map(n=>[n.id,n.at??0,n.kind??"",...n.tier===void 0?[]:[n.tier]]):[];const was=this.d.saved.read(this.notesName());if(rows2.length?JSON.stringify(was)!==
JSON.stringify(rows2):Array.isArray(was)&&was.length)this.d.saved.write(this.notesName(),rows2)}noteArrived(p){if(p?.messageType!=="system"||!Number(p.id)||!p.subject||typeof p.body!=="string")return;
const note=noteOf(p);if(!this.store.data("msgSystem")?.some(n=>n.id===note.id))this.loose.add(note.id);this.store.patch("msgSystem",l=>l.some(n=>n.id===note.id)?l:[note,...l].slice(0,MOST_NOTES),Date.
now())}signedOut(at3,ask2=true){this.since=at3;this.player=null;this.here=null;this.kept=null;this.counted={};this.older=null;this.unlisted=0;this.rest=void 0;this.next=null;this.loose.clear();this.cutTo=
null;this.grew.clear();this.skipped.clear();this.onFleet.clear();this.fleets=null;this.leftAt.clear();this.landings.clear();this.attacks.clear();this.studied.clear();this.routesAt=[];this.store.clear();
this.reader.forget();this.table.unload();if(this.started&&ask2)this.want("me","action",at3);this.d.changed()}signedIn(me){if(!me)return;const had=this.commandCenter;this.commandCenter=me.commandCenter;
if(this.player===me.id){const slots2=this.artifactSlots!==me.artifactSlots;this.artifactSlots=me.artifactSlots;if(had===me.commandCenter)return slots2?this.d.changed():void 0;if(had)this.lostEmpire(["\
ships","empire"]);else if(this.started)this.askForMissing("start");return this.d.changed()}if(this.player!==null)this.signedOut(this.since);this.player=me.id;this.missed.restart();this.artifactSlots=me.
artifactSlots;const who=`${this.d.win.location.hostname}:${me.id}`;this.table.load(who);this.d.onPlayer(who);if(!this.kept){this.askTabs()}this.useKept();if(this.started){this.askForMissing("start");this.
table.check()}}lostEmpire(keys){this.store.drop(k2=>keys.includes(k2)||keys.includes("empire")&&k2.startsWith("stock:")&&k2!==`stock:planet:${this.here}`)}path(name){if((name==="empire"||name==="ships")&&
!this.commandCenter)return void 0;return routeByName(name)?.read}want(name,reason,after){const path=this.path(name);if(!path||this.player===null&&name!=="me")return;if(name!=="me"&&!this.d.needs().has(
name))return this.miss(name,after);if(reason!=="start"&&reason!=="back")this.missed.told(name==="surveyReports"?"surveyWork":name);this.reader.want({key:name,path,reason,after})}portNeeded(key2){const needs2=this.
d.needs();return this.commandCenter&&(needs2.has("ships")||key2.startsWith("port:planet:")&&needs2.has("empire"))}shipsAt(kind,id3,after,reason,stockOnly=false){if(this.player===null||!this.commandCenter)
return;const needs2=this.d.needs();for(const n of stockOnly?["empire"]:["ships","empire"])if(!needs2.has(n))this.miss(n,after);const port2=`port:${kind}:${id3}`;if(this.portNeeded(port2)&&!(stockOnly&&
(kind==="moon"||!needs2.has("empire"))))this.reader.want({key:port2,path:`${kind}s/${id3}/fleet`,reason,after});if(kind==="moon"&&needs2.has("empire"))this.reader.want({key:`place:moon:${id3}`,path:`m\
oons/${id3}`,reason,after})}isOurs(key2){const c=this.store.data("activity");const[,kind,id3]=key2.split(":");return!c?.length||(kind==="moon"?c.flatMap(p=>p.moons):c).some(p=>p.id===Number(id3))}attacks=new Map;checkAttacks(){
const now2=this.serverNow();for(const[k2,f]of this.attacks)if(f.at>now2)this.attacks.delete(k2);for(const f of this.store.data("incoming")??[])if(f.at>now2)this.attacks.set(`${f.kind}:${f.id}:${f.at}`,
f)}shipsAnywhere(after){this.want("ships","event",after);this.want("empire","event",after)}shipsCame(k2){const e=this.store.get(k2);const[,kind,n]=k2.split(":");const id3=Number(n);const all=this.store.
get("ships");if(!e||!kind||all&&sureAt(all)>=e.sentAt)return;const c=this.store.data("activity")??[];const name=()=>(kind==="moon"?c.flatMap(p=>p.moons):c).find(p=>p.id===id3)?.name??"";this.store.patchPart(
"ships",k2,l=>l.some(p=>p.kind===kind&&p.id===id3)?l.map(p=>p.kind===kind&&p.id===id3?{...p,ships:e.data}:p):[...l,{kind,id:id3,name:name(),ships:e.data}],sureAt(e))}fleets=null;leftAt=new Map;studied=new Map;acting=false;flew=new Set;checkFleets(){
const e=this.store.get("missions");if(!e||this.acting)return;const before=this.fleets;this.fleets=e.data.missions;for(const m of this.fleets)this.flew.add(m.id);if(!before)return;const c=this.store.data(
"activity")??[];const own=(kind,id3)=>(kind==="outpost"?this.store.data("outposts")??[]:kind==="moon"?c.flatMap(p=>p.moons):kind==="planet"?c:[]).some(p=>p.id===id3);const f=flown(before,this.fleets,own);
const at3=e.sentAt-1e3;for(const p of f.at){const mine=p.left?this.leftAt.get(`${p.kind}:${p.id}`):void 0;if(mine&&--mine.n<=0)this.leftAt.delete(`${p.kind}:${p.id}`);this.changedAt(p.kind,p.id,mine&&
mine.at>at3-2*LIMITS.sameAddress?mine.at:at3,"event",p.stock)}for(const type2 of f.types){const e2=effectOf("fleet_update",{type:type2});for(const n of e2?.reads??[])if(n!=="missions")this.want(n,n===
"allyHelp"?"event":"time",at3);for(const n of e2?.tabs??[])this.wantOnFleet(n,"event",at3)}if(f.unknown)this.shipsAnywhere(at3);for(const id3 of f.landed)this.landed(id3)}changedAt(kind,id3,after,reason,stockOnly=false){
if(kind==="planet"||kind==="moon")this.shipsAt(kind,id3,after,reason,stockOnly);if(kind!=="outpost")return;this.want("outposts",reason,after);if(!stockOnly)this.want("ships",reason,after)}landed(fleet3){
if(this.landings.has(fleet3))return;this.landings.add(fleet3);const now2=Date.now();this.want("outposts","time",now2);this.want("routes","time",now2);this.routesLater(now2)}routesLater(now2){if(!this.
routesAt.some(t=>t>now2+NEXT_RUN_MS-LIMITS.sameAddress))this.routesAt.push(now2+NEXT_RUN_MS)}landings=new Set;routesAt=[];wantOnFleet(name,reason,after){this.missed.told(name==="surveyReports"?"survey\
Work":name);if(this.fleetOpen())return this.want(name,reason,after);this.onFleet.set(name,Math.max(after,this.onFleet.get(name)??0))}onFleet=new Map;fleetOpen(){return/^\/fleet(\/|$)/.test(this.d.win.
location.pathname)}refresh(name,reason){if(this.started&&!this.stopped)this.want(name,reason,Date.now())}askForMissing(reason){if(this.player===null)return;const lists=new Set([...LISTS.map(([,l])=>l),
"msgSystem","msgTalks"]);for(const n of this.d.needs())if(!this.store.get(n)&&!NOT_AT_START.has(n)&&!lists.has(n))this.want(n,reason,1);this.checkNews();this.checkLists()}checkNews(){if(!this.started)
return;for(const m of this.store.data("msgSystem")??[]){if(m.at===void 0)continue;const at3=Math.min(m.at-this.offset,Date.now());for(const k2 of newsOf(m)){const e=this.store.get(k2);if(e&&sureAt(e)<
at3)this.want(k2,"time",at3)}}}checkLeader(){const l=this.store.get("leader");const m=this.store.get("missions");if(!l?.data?.mission||!m)return;const{mission}=l.data;if(m.data.missions.some(x=>x.id===
mission))this.leaderOut=mission;else if(this.leaderOut===mission&&m.sentAt>l.sentAt){this.leaderOut=null;this.want("leader","time",m.sentAt)}}leaderOut=null;checkLists(){const u=this.store.get("unread");
if(!this.started)return;if(u)for(const[count4,list5]of LISTS)this.checkList(list5,u.data[count4],u.sentAt);const m=this.store.get("msgCount");if(!m)return;this.cutNotes(m);this.checkList("msgSystem",m.
data.system,m.sentAt);this.checkList("msgTalks",m.data.player,m.sentAt);this.checkOlder()}checkList(list5,n,at3){const before=this.counted[list5];this.counted[list5]=n;if(before===void 0||n>before)this.
grew.set(list5,at3);const l=this.store.get(list5);if(n<=0)return;const hidden=had=>list5==="msgSystem"&&this.d.needs().has("msgOlder")&&had<MOST_NOTES&&n-had>this.unlisted;if(!l)this.want(list5,before===
void 0?"start":"time",1);else if(l.data.length<n&&l.sentAt<this.grew.get(list5))this.want(list5,n>20&&!hidden(l.data.length)?"event":"time",this.grew.get(list5))}write(w){if(this.stopped||this.d.blocked())
return;if(SIGN_IN.test(w.path))return this.signedOut(w.doneAt,!w.path.includes("logout"));const mark=k2=>{this.store.markWritten(k2,w.doneAt);if(k2==="empire")for(const[s]of this.store.all("stock:"))this.
store.markWritten(s,w.doneAt)};this.d.onWrite?.(w.path,w.doneAt);this.d.onDone?.(w);if(w.path.startsWith("logistics/routes"))this.routesLater(w.doneAt);this.acting=true;const had=new Set((this.store.data(
"missions")?.missions??[]).map(m2=>m2.id));try{applyWrite(w.path,{store:this.store,at:w.doneAt,serverNow:this.serverNow(),body:w.body,reply:w.reply(),method:w.method,again:(...keys)=>{for(const k2 of keys){
mark(k2);this.want(k2,"action",w.doneAt)}},shipsAt:(kind,id3)=>{for(const k2 of[`port:${kind}:${id3}`,`stock:${kind}:${id3}`,...kind==="moon"?[`place:moon:${id3}`]:[]])this.store.markWritten(k2,w.doneAt);
this.shipsAt(kind,id3,w.doneAt,"action")},againOnFleet:(...keys)=>{for(const k2 of keys)this.wantOnFleet(k2,"action",w.doneAt)},energyBuilding:(kind,id3,building2)=>this.table.energyBuilding(kind,id3,
building2),repairQueued:(kind,id3)=>this.table.repairQueued(kind,id3),readPlace:(kind,id3,what)=>{this.store.markWritten(`place:${kind}:${id3}`,w.doneAt);this.store.markWritten(`energy:${kind}:${id3}`,
w.doneAt);this.table.markOld(what,w.doneAt,kind,id3);if(!this.d.needs().has("table"))return;const small=what==="energy"&&kind==="planet";this.reader.want({key:`${small?"energy":"place"}:${kind}:${id3}`,
path:small?`planets/${id3}/resource-snapshot?verifyProduction=1`:`${kind}s/${id3}`,reason:"action",after:w.doneAt})}})}finally{this.acting=false}const m=this.store.data("missions");if(m)this.fleets=m.
missions;for(const x of m?.missions??[]){this.flew.add(x.id);if(had.has(x.id)||!x.from||x.type==="ally_help")continue;const{kind,id:id3}=x.from;if(x.id<0)this.leftAt.set(`${kind}:${id3}`,{at:w.doneAt,
n:(this.leftAt.get(`${kind}:${id3}`)?.n??0)+1});this.store.markWritten(`port:${kind}:${id3}`,w.doneAt);this.changedAt(kind,id3,w.doneAt,"action")}this.keep(snapshotPieces(w.reply()),{sentAt:w.doneAt,fresh:true});
this.d.changed()}event(name,payload){if(this.stopped||this.d.blocked())return;const now2=Date.now();if(name==="disconnect"){this.lostAt??=now2;return}if(name==="connect"){if(this.lostAt!==null)this.reader.
reconnected();if(this.lostAt!==null)this.back(now2-this.lostAt,now2);this.lostAt=null;return}if(name==="new_message")this.noteArrived(payload);let p=payload;if(name==="fleet_update"&&!p?.type)p={...p,
type:this.fleets?.find(m=>m.id===Number(p?.missionId))?.type};if(name==="new_message"&&p?.messageType==="system")for(const n of newsOf(noteOf(p)))this.want(n,"time",now2);const e=effectOf(name,p,r=>{const ids2=this.
store.data("research")?.power;if(ids2?.length&&Number(r?.researchDefId))return ids2.includes(Number(r.researchDefId));const key2=this.studied.get(Number(r?.planetId));return key2===void 0?void 0:POWER.
has(key2)});if(!e)return;for(const n of e.reads??[])this.want(n,n==="allyHelp"||n==="empire"?"event":"time",now2);for(const n of e.tabs??[])this.wantOnFleet(n,"event",now2);const at3=e.place;if(e.ships&&
e.energy&&at3&&this.d.needs().has("table"))this.table.markOld("energy",now2,at3.kind,at3.id);else if(e.ships&&at3)this.shipsAt(at3.kind,at3.id,now2,"event");else if(e.ships)this.shipsAnywhere(now2);if(e.
energy&&at3)this.table.markOld("energy",now2,at3.kind,at3.id);else if(e.energy)this.table.allChanged(now2);if(e.built&&at3){this.table.done(at3.kind,at3.id,e.built.key,e.built.level);if(!this.d.needs().
has("table"))this.shipsAt(at3.kind,at3.id,now2,"event")}if(name!=="fleet_update")return;const id3=Number(p?.missionId);if(p?.type==="relocate_outpost"&&p.event==="arrived"&&id3)this.landed(id3);if(p?.
event==="returned"&&this.fleets&&!this.flew.has(id3))this.shipsAnywhere(now2)}back(gap,now2){this.lost(now2);if(gap>LONG_GAP_MS){this.table.markOld("all",now2-LONG_GAP_MS);this.readOld(now2-LONG_GAP_MS);
return}if(gap>GAP_MS)this.readOld(now2-gap);this.want("activity","event",now2);this.want("allyHelp","event",now2);if(gap>SHORT_GAP_MS)this.table.markOld("energy",now2)}lost(now2){this.missedUntil=now2;
this.missed.restart();for(const n of FLEET)if(this.store.get(n))this.onFleet.set(n,now2)}readOld(before){const needs2=this.d.needs();for(const r of ROUTES)if(!needs2.has(r.name)&&this.store.get(r.name))
this.miss(r.name,before);for(const n of needs2){const e=this.store.get(n);if(e&&!FLEET.includes(n)&&sureAt(e)<before)this.want(n,"back",before)}this.askForMissing("start")}onVisible=()=>{const now2=Date.
now();if(now2-this.lastTick<-6e4)this.clockBack(now2,now2-this.lastTick);if(this.d.win.document.visibilityState!=="visible"){this.lastTick=Math.min(this.lastTick,now2);this.hiddenAt=now2;this.releaseLock?.();
return}this.takeLock();const slept=this.slept||now2-this.lastTick>LONG_GAP_MS;const marked=this.slept&&now2-this.lastTick<=LONG_GAP_MS;this.slept=false;this.lastTick=now2;if(this.started&&this.hiddenAt!==
null){if(slept){if(!marked)this.table.markOld("all",now2-LONG_GAP_MS);this.readOld(now2-LONG_GAP_MS);this.lost(now2)}this.tick();this.table.check();if(this.reader.waiting().length)this.askTabs()}this.
hiddenAt=null;this.reader.wake();this.d.changed()};tick(){if(this.stopped)return;const now2=Date.now();const gap=now2-this.lastTick;if(gap<-6e4)this.clockBack(now2,gap);this.lastTick=now2;if(gap>LONG_GAP_MS)
this.table.markOld("all",now2-LONG_GAP_MS);if(Math.abs(now2-this.saidOpen)>=6e4){this.saidOpen=now2;this.table.isOpen()}if(this.d.win.document.visibilityState!=="visible"){if(gap>LONG_GAP_MS)this.slept=
true;return}if(gap>LONG_GAP_MS)this.back(gap,now2);if(!this.started)return;for(const[name,times2]of this.finishTimes()){const e=this.store.get(name);if(!e)continue;const passed=times2.map(t=>t-this.offset).
filter(t=>t>sureAt(e)&&t+2e3<now2);if(!passed.length)continue;if(FLEET.includes(name))this.wantOnFleet(name,"event",Math.max(...passed));else this.want(name,"time",Math.max(...passed))}this.catchUp(now2);
this.missed.settle();this.table.check();this.d.changed()}catchUp(now2){for(const[k2,f]of this.attacks)if(f.at+5e3<this.serverNow()){this.attacks.delete(k2);this.changedAt(f.kind||"planet",f.id,now2,"e\
vent")}for(const at3 of this.routesAt.filter(t=>t<=now2))this.want("routes","time",at3);this.routesAt=this.routesAt.filter(t=>t>now2);if(this.fleetOpen())for(const[name,at3]of this.onFleet){this.onFleet.
delete(name);this.want(name,"event",at3)}const needs2=this.d.needs();const routes=this.store.get("routes");if(routes&&needs2.has("routes")&&routes.sentAt<now2-ROUTES_MS)this.want("routes","back",sureAt(
routes)+1);const lists=new Set([...LISTS.map(([,l2])=>l2),"surveyWork",...FLEET]);for(const n of needs2){const e=this.store.get(n);if(e&&!lists.has(n)&&sureAt(e)<this.missedUntil&&e.sentAt<now2-CATCH_UP_MS)
this.want(n,"back",this.missedUntil)}const l=this.store.get("msgSystem");if(l&&needs2.has("msgOlder")&&l.sentAt<this.missedUntil)this.want("msgSystem","time",this.missedUntil)}heldUntil(){const t=this.
reader.heldUntil();return t===null?null:t+this.offset}clockBack(now2,gap){this.offset-=gap;this.since=Math.min(this.since,now2);this.store.clockBack(now2);this.table.clockBack();this.reader.forget();this.
grew.clear();this.skipped.clear();this.onFleet.clear();this.leftAt.clear();this.routesAt=this.routesAt.map(()=>now2);this.lost(now2);this.counted={};this.older=null;if(this.lostAt!==null)this.lostAt=now2;
if(this.started)this.askForMissing("start")}finishTimes(){const real2=l=>l.filter(t=>typeof t==="number"&&t<Number.MAX_SAFE_INTEGER);const a=this.store.data("activity")??[];const ends=c=>[...c.build.items,
...c.yard.items].map(i=>i.ends);const m=this.store.data("missions")?.missions??[];const landing=(l,type2)=>l.filter(x=>x.id>0&&x.type.startsWith(type2)).flatMap(x=>[x.arrivesAt,x.returnsAt]);return[["\
activity",real2(a.flatMap(p=>[p.researchEnds,...ends(p),...p.moons.flatMap(ends)]))],["missions",real2(m.filter(x=>x.id>0).flatMap(x=>[x.arrivesAt,x.homeAt,x.returnsAt]))],["allyHelp",real2([this.store.
data("allyHelp")?.slotAt])],["artifacts",real2([...this.store.data("artifacts")?.studying??[],...landing(m,"artifact_")])],["outposts",real2([...(this.store.data("outposts")??[]).map(o=>o.builtAt),...landing(
m,"relocate_outpost")])],["camps",real2(this.store.data("campsBack")??[])],["leader",real2([this.store.data("leader")?.back])]]}alone(fn){const{win:win2}=this.d;const{locks}=win2.navigator;if(!locks)return Promise.
resolve(fn());return new Promise((done,failed2)=>{locks.request("nlc1:read",()=>{done(fn());return new Promise(free2=>{win2.setTimeout(free2,SHARED_MS)})}).catch(failed2)})}takeLock(){const locks=this.
d.win.navigator.locks;if(this.releaseLock||this.asking||this.stopped||this.d.win.document.visibilityState!=="visible")return;if(!locks){this.releaseLock=()=>{this.releaseLock=null};return}this.asking=
true;const cancel=new AbortController;const leave=()=>{if(this.d.win.document.visibilityState!=="visible")cancel.abort()};this.d.win.document.addEventListener("visibilitychange",leave);locks.request("\
nlc1:planet-table",{signal:cancel.signal},()=>new Promise(done=>{this.asking=false;if(this.stopped||this.d.win.document.visibilityState!=="visible")return done();this.releaseLock=()=>{this.releaseLock=
null;done()};if(this.started)this.table.check()})).catch(()=>void 0).finally(()=>{this.asking=false;this.d.win.document.removeEventListener("visibilitychange",leave)})}cut=new AbortController;async send(path,fresh){
if(!this.d.guard.may("read",path))return 0;const sentAt=Date.now();const stop=new AbortController;for(const s of[this.cut.signal,AbortSignal.timeout(LIMITS.timeout)])s.addEventListener("abort",()=>stop.
abort(),{once:true,signal:stop.signal});const res=await this.realFetch.call(this.d.win,`/api/${path}`,{credentials:"same-origin",headers:{Accept:"application/json",...fresh?{"x-bypass-read-cache":"1"}:
{}},signal:stop.signal});if(res.ok){const[p,query=""]=path.split("?");this.reply({path:p,query,sentAt,fresh,json:await res.json()});const rows2=this.store.dump().filter(([k2,e])=>e.sentAt===sentAt&&!/^(place:planet|energy|full|incoming|msgOlder)/.
test(k2));if(rows2.length)this.tabs?.postMessage({read:rows2,v:SHAPES,player:this.player,host:this.d.win.location.hostname})}else this.d.guard.refused(await res.json().catch(()=>null),path,"ours");return res.
status}handOver(){if(this.player===null||this.stopped)return null;const needs2=this.d.needs();return{v:SHAPES,player:this.player,host:this.d.win.location.hostname,offset:this.offset,rows:this.store.dump().
filter(([k2])=>!/^(place|energy|port|incoming|msgOlder)/.test(k2)&&needs2.has(needOf(k2))).map(([k2,e])=>[k2,k2==="allyHelp"?{...e,data:withoutNames(e.data)}:e]),wrote:this.store.writes(Date.now()),todo:this.
reader.waiting().filter(q=>q.after>1&&!/^(place|energy):|^me$/.test(q.key))}}onLeave=()=>{const h2=this.handOver();if(h2)this.d.saved.keepForReload(h2)};restore(){const h2=this.readHandOver(this.d.saved.
takeReload());if(!h2)return;this.offset=h2.offset;this.timed="guess";this.kept=h2;this.missedUntil=Date.now()}readHandOver(raw2){const r=raw2;if(!r||r.v!==SHAPES||typeof r.player!=="number"||r.host!==
this.d.win.location.hostname||!Array.isArray(r.rows))return null;const now2=Date.now();return{v:SHAPES,player:r.player,host:r.host,offset:typeof r.offset==="number"?r.offset:0,rows:r.rows.filter(x=>Array.
isArray(x)&&typeof x[1]?.sentAt==="number"&&x[1].sentAt>now2-OLD_MS&&x[1].sentAt<=now2+6e4),wrote:Array.isArray(r.wrote)?r.wrote.filter(x=>Array.isArray(x)&&x[1]<=now2+6e4):[],todo:Array.isArray(r.todo)?
r.todo:[]}}kept=null;askTabs(){if(this.player===null)return;this.askedAt=Date.now();this.tabs?.postMessage({ask:this.player})}askedAt=0;onTab=e=>{if(this.stopped||this.player===null||this.d.blocked())
return;if(e.data?.ask===this.player){const h3=this.handOver();if(h3?.rows.length)this.tabs?.postMessage({give:h3});return}if(e.data?.read){const{read:read3,v,player,host}=e.data;if(v!==SHAPES||player!==
this.player||host!==this.d.win.location.hostname||!Array.isArray(read3))return;for(const[key2,x]of read3)if(typeof x?.sentAt==="number"&&this.d.needs().has(needOf(key2)))this.keep([{...x,key:key2,...key2===
"allyHelp"?{last:true}:{}}],x);this.d.changed();return}const h2=this.readHandOver(e.data?.give);if(!h2||h2.player!==this.player||Math.abs(Date.now()-this.askedAt)>ANSWER_MS2)return;this.kept=h2;this.useKept();
this.checkNews();this.checkLists();this.d.changed()};useKept(){const k2=this.kept;this.kept=null;if(k2?.player===this.player){const named7=this.store.data("allyHelp")?.nameless===void 0&&!!this.store.
get("allyHelp");const old=key2=>!this.commandCenter&&/^(ships|empire)$|^stock:/.test(key2);this.store.restore(k2.rows.filter(([key2])=>!(named7&&key2==="allyHelp")&&!old(key2)),k2.wrote);for(const[key2,
e]of k2.rows)if(this.store.get(key2)?.sentAt===e.sentAt)this.reader.got(key2,e.sentAt,sureAt(e));for(const q of k2.todo)this.todo.push(q);if(this.started)this.askTodo()}this.fleets=this.store.data("mi\
ssions")?.missions??this.fleets;for(const m of this.fleets??[])this.flew.add(m.id);this.table.onData("activity")}};function together(...lists){return[...new Map(lists.flat().map(n=>[n.id,n])).values()].
sort((a,b)=>b.id-a.id).slice(0,MOST_NOTES)}function firstPage(query){const q=new URLSearchParams(query);return["cursor","before","beforeId","after"].every(k2=>!q.get(k2))&&Number(q.get("page")??1)<=1&&
Number(q.get("offset")??0)<=0}var IN={planet:p=>({...p,buildings:p.buildings.map(b=>({...b,def:{...b.def,name:gameName("buildings",b.def.key,b.def.name),text:gameText("buildings",b.def.key,b.def.text)}}))}),research:r=>({...r,techs:r.
techs.map(t=>({...t,name:gameName("research",t.key,t.name),text:gameText("research",t.key,t.text)})),running:r.running.map(x=>({...x,name:gameName("research",x.key,x.name)}))}),yard:y=>{const order3=o=>({
...o,name:gameName("ships",o.key,o.name)});return{...y,light:y.light.map(order3),heavy:y.heavy.map(order3),lane:y.lane.map(order3),ships:y.ships.map(s=>{const needs2=s.needs.filter(n=>n.type==="resear\
ch");return{...s,name:gameName("ships",s.key,s.name),text:gameText("ships",s.key,s.text),yardName:s.yardName&&gameName("buildings",s.size==="large"?"orbital_dock":"p_shipyard",s.yardName),needNames:s.
needNames.map((n,i)=>needs2[i]?gameName("research",needs2[i].key,n):n)}})}},fleet:f=>({...f,ships:f.ships.map(s=>({...s,name:gameName("ships",s.key,s.name)}))})};var made2=new WeakMap;function inTheirWords(what,x){
if(spoken()==="en")return x;const had=made2.get(x);if(had?.in===spoken())return had.is;const is=IN[what](x);if(namesThere())made2.set(x,{in:spoken(),is});return is}var nameOf2=e=>e.getAttribute("aria-label")??e.textContent;var DOUBLE_MS=500;var Dialog=class{doc;title;small;note;shade=null;back=null;beside=null;closed=null;hold=null;opened=0;constructor(doc2,title,small=false,note=()=>""){
this.note=note;this.small=small;this.doc=doc2;this.title=title}get isOpen(){return!!this.shade?.isConnected}open(fill3){if(this.shade?.isConnected)return;this.back=this.doc.activeElement;const title=typeof this.
title==="string"?this.title:this.title();const shade=el(this.doc,"div","nlc-shade");const box=el(this.doc,"div",`nlc-set${this.small?" nlc-small":""}`);box.tabIndex=-1;box.setAttribute("role","dialog");
box.setAttribute("aria-modal","true");box.setAttribute("aria-label",title);const head=el(this.doc,"header");const shut=el(this.doc,"button","nlc-btn",tr("Close"));shut.type="button";shut.addEventListener(
"click",e=>{if(e.detail<2)this.leave()});const name=el(this.doc,"h2","",title);if(this.note())name.append(" ",el(this.doc,"small","",this.note()));head.append(name,...this.beside?.()??[],...this.small?
[]:[shut]);box.append(head);shade.append(box);shade.addEventListener("mousedown",e=>{if(e.target!==shade)return;e.preventDefault();if(Date.now()-this.opened>DOUBLE_MS)this.leave()});shade.addEventListener(
"keydown",e=>{e.stopPropagation();if(e.repeat&&(e.key==="Enter"||e.key===" "))e.preventDefault();if(e.key==="Escape")this.leave();if(e.key!=="Tab")return;const all=[...box.querySelectorAll("a,button,i\
nput,select,summary")].filter(x=>x.getClientRects().length);const first2=all[0];const last=all[all.length-1];const now2=this.doc.activeElement;const outside=!all.includes(now2);if(e.shiftKey&&(now2===
first2||outside)){e.preventDefault();last.focus()}else if(!e.shiftKey&&(now2===last||outside)){e.preventDefault();first2.focus()}});this.doc.body.append(shade);this.shade=shade;this.opened=Date.now();
fill3(box);(this.small?box.querySelector("button")??box:shut).focus({preventScroll:true})}refresh(fill3){const box=this.shade?.isConnected?this.shade.querySelector(".nlc-set"):null;if(!box)return;const top=box.
scrollTop;const was=box.contains(this.doc.activeElement)?this.doc.activeElement:null;while(box.childElementCount>1)box.lastElementChild.remove();fill3(box);box.scrollTop=top;const now2=this.doc.activeElement;
if(was?.isConnected||!was&&now2?.closest(".nlc-set"))return;const all=[...box.querySelectorAll("button,input,select,summary")];const same2=was&&all.find(x=>x.tagName===was.tagName&&nameOf2(x)===nameOf2(
was)&&x.getClientRects().length);(same2||all[0])?.focus({preventScroll:true});if(same2 instanceof HTMLInputElement){const v=same2.value;same2.value="";same2.value=v}}leave(){if(!this.hold?.())this.close()}close(){
if(!this.shade)return;this.shade.remove();this.shade=null;const back=this.back;const to=back&&!back.isConnected?[...this.doc.querySelectorAll(".nlc-set button")].find(x=>nameOf2(x)===nameOf2(back)):back;
if(to instanceof HTMLElement)to.focus();this.closed?.()}};var snake2=k2=>k2.replace(/[A-Z]/g,c=>`_${c.toLowerCase()}`);var resArt=r=>`/images/resources/${snake2(r)}.webp`;var headArt=p=>`/api/images/page-heroes/${p}.webp`;var GAS=new Set(["solar_plant","hydr\
ogen_processor","quantum_synthesizer"]);function itemArt(page,key2,planetType){const k2=encodeURIComponent(key2);if(page==="research")return`/api/images/research/${k2}.webp`;if(page==="shipyard")return`\
/api/images/ships/terran/${k2}.webp?v=20260517-ships-v1`;const kind=planetType==="gas_giant"&&GAS.has(key2)?"_gas_giant":key2!=="rare_extractor"?"":planetType==="ice"?"_ice":/^(volcanic|plasma)$/.test(
planetType)?"_plasma":"";return`/api/images/buildings/terran/${k2}${kind}.webp?v=20260517-buildings-v2`}var cargoKey=snake2;var PLAIN={terraforming_station:word("+1 building slot"),diplomatic_embassy:word("+2 pact slots"),quantum_nexus:word("Faster research, builds"),trade_hub:word("Alliance trade orders"),p_shipyard:word(
"More ship types"),orbital_dock:word("More ship types"),aa_turret:word("Shoots down shuttles"),garrison:word("Guards your storage"),storage_cloaking:word("Hides part of your stock"),defense_traps:word(
"Destroys some shuttles"),ew_system:word("−2% attacker accuracy"),logistics_hub:word("+1 auto-delivery route"),construction_yard:word("−5% building time"),silicate_resonance:word("+15% silicates p\
er neighbor"),lattice_forge:word("+10% ship HP"),hive_nexus:word("+15% max population"),spawning_pool:word("Trains garrison troops")};var list4=a=>Object.entries(a);var people=(n,plus)=>[n.storage>0&&
tr`${plus}${full(n.storage)} storage`,n.rare>0&&tr`${plus}${full(n.rare)} rare storage`,n.people>0&&tr`${plus}${full(n.people)} population`,n.growth>0&&tr`${plus}${+n.growth.toFixed(1)} population growth`].
filter(x=>!!x);function buildingEffect(b,extra,p){const{def}=b;const guns=gunsAt(def,b.next);const all=[...list4(extra).filter(([,n])=>n>0).map(([r,n])=>`+${full(n)} ${inText(r)}/${tr("h")}`),def.key===
"research_lab"&&tr`Opens Lab ${b.next} research`,def.key==="shield_generator"&&tr`+${full(shieldAt(def,b.next)-shieldAt(def,b.next-1))} shield HP`,guns&&(guns.attack?tr`${full(guns.attack)} atk, ${full(
guns.hp)} HP`:tr`${full(guns.hp)} HP`),PLAIN[def.key]&&tr(PLAIN[def.key]),...people(roomGain(b,p),"+"),...list4(extra).filter(([,n])=>n<0).map(([r,n])=>`${full(n)} ${inText(r)}/${tr("h")}`)];return all.
filter(Boolean).join(", ")}function buildingTotal(b,level,makes,p,short5=false){const{def}=b;const guns=gunsAt(def,level);const amounts2=[];if(makes&&level>0)amounts2.push(`${full(Math.floor(madeAt(b,
p,level)))} ${inText(makes[0])}/${tr("h")}`);if(def.energy>0)amounts2.push(tr`${full(raw(def.energy,level))} energy`);amounts2.push(...people({storage:storageAt(def,level),rare:def.storageAll?def.storage*
level:0,people:def.people*level,growth:def.growth*level},""));const uses=def.uses.map(([r,per])=>`${full(raw(per,level))} ${inText(r)}/${tr("h")}`);const rest=[...def.key==="shield_generator"?[tr`${full(
shieldAt(def,level))} shield HP`]:[],...guns?[guns.attack?tr`${full(guns.attack)} attack, ${full(guns.hp)} HP`:tr`${full(guns.hp)} HP`]:[],...def.key==="ew_system"?[tr`−${Math.min(20,2*level)}% attacker accuracy`]:
[]];const made3=amounts2.length?[short5?amounts2.join(", "):tr`${amounts2.join(", ")} before bonuses`]:[];const all=[...made3,...rest,...uses.length?[short5?`−${uses.join(", −")}`:tr`uses ${uses.join(
tr(" and "))}`]:[]];return all.join(", ")||(short5&&!def.key.startsWith("ew")?tr(PLAIN_DONE[def.key]??""):"")}var PLAIN_DONE=Object.fromEntries(["trade_hub","quantum_nexus","aa_turret","garrison","sto\
rage_cloaking","defense_traps","spawning_pool"].map(k2=>[k2,PLAIN[k2]]));function gunKind(key2){const g=GUN_KIND[key2];return g?g.weapon?tr`${tr(words(g.weapon))} weapon, ${tr(g.armor)} armor.`:tr`${tr(
words(g.armor))} armor.`:""}var PERCENT={production_bonus:"*",rare_production_bonus:"*",energy_bonus:word("energy"),solar_energy_bonus:word("solar energy"),build_speed_bonus:word("build speed"),storage_bonus:word(
"storage"),rare_storage_bonus:word("rare storage"),population_bonus:word("max population"),pop_capacity_bonus:word("max population"),pop_growth_bonus:word("population growth"),attack_bonus:word("attac\
k"),laser_attack_bonus:word("laser attack"),kinetic_attack_bonus:word("kinetic attack"),plasma_attack_bonus:word("plasma attack"),missile_attack_bonus:word("missile attack"),ion_attack_bonus:word("ion\
 attack"),bomber_attack_bonus:word("bomber attack"),dreadnought_attack_bonus:word("dreadnought attack"),planetary_attack_bonus:word("planetary siege"),ship_hp_bonus:word("ship HP"),research_speed_bonus:word(
"research speed"),shipyard_speed_bonus:word("yard speed"),ship_cost_bonus:`-${word("ship cost")}`,fleet_size_bonus:word("fleet size"),ship_speed_bonus:word("ship speed"),ftl_speed_bonus:word("ship spe\
ed"),fuel_cost_bonus:`-${word("fuel cost")}`,cargo_bonus:word("cargo"),damage_reduction:`-${word("damage taken")}`,shield_regen_bonus:word("shield regen"),trade_profit_bonus:`-${word("market fee")}`,garrison_bonus:word(
"garrison"),planetary_defense_bonus:word("planetary defense"),ship_shield_bonus:word("ship shields"),nanobot_repair_bonus:word("hull repair"),phase_shield_dodge:word("dodge"),fleet_tactics_bonus:word(
"first-round attack"),armor_pierce:word("piercing"),torpedo_bonus:word("missiles vs capitals"),ion_disable_chance:word("shield disable"),aa_intercept_bonus:word("AA intercept"),counter_intel_bonus:word(
"counter-intel"),transport_speed_bonus:word("transport speed"),building_hp_bonus:word("building HP"),morale_loss_reduction:`-${word("morale loss")}`,cyber_attack_bonus:word("cyber attack"),shuttle_cargo_bonus:word(
"shuttle cargo"),trade_commission_bonus:`-${word("market commission")}`};var COUNT={colony_slots:[word("colony slot"),word("colony slots")],moon_slots:[word("moon slot"),word("moon slots")],fleet_slots:[
word("fleet slot"),word("fleet slots")],carrier_hangar_bonus:[word("hangar slot"),word("hangar slots")]};var FIXED=new Set(["colony_slots","moon_slots","visibility_range","arm_visibility","galaxy_visi\
bility","torpedo_bonus"]);var opens=e=>e.building?gameName("buildings",e.building,words(e.building)):e.ship?gameName("ships",e.ship,words(e.ship)):tr(words(e.feature));function amount(e,levels){const by=FIXED.
has(e.type)?1:levels;if(e.type.startsWith("unlock_"))return{name:tr`Unlocks ${opens(e)}`};const what=COUNT[e.type];if(what){const n=(e.slots||e.value)*by;return{name:many(n,...what),n:`+${full(n)}`}}if(e.
type==="jump_cooldown_reduction"&&e.value>0)return{name:tr("jump cooldown"),n:by?`−${span(e.value*by)}`:`0${tr("m")}`};if(e.type==="probe_range_bonus"&&e.value>0)return{name:tr("probe range"),n:`+${full(
e.value*by)}`};const name=PERCENT[e.type];if(!name)return{name:tr(words(e.type))};if(!e.value)return null;const pct=`${+(Math.abs(e.value)*by*100).toFixed(1)}%`;if(name==="*"){const r=resOf(e.resource);
return{name:r?inText(r):tr(words(e.resource)),n:`+${pct}`}}return name.startsWith("-")?{name:tr(name.slice(1)),n:`−${pct}`}:{name:tr(name),n:`+${pct}`}}var together2=(l,levels)=>l.map(e=>amount(e,levels)).
filter(x=>!!x).map(x=>x.n?`${x.n} ${x.name}`:x.name).join(", ");function techEffect(t){return t.done?together2(t.effects,t.level):together2(t.level>0?t.effects.filter(e=>!e.type.startsWith("unlock_")):
t.effects,1)}function techParts(t){return t.effects.flatMap(e=>{if(e.building||e.ship)return[{text:tr`Unlocks ${opens(e)}`,to:[e.building?"buildings":"shipyard",e.building||e.ship]}];const next=amount(
e,t.done?t.level:t.level+1);if(!next?.name)return[];const name=next.name[0].toUpperCase()+next.name.slice(1);if(!next.n)return[{text:name}];if(t.done||FIXED.has(e.type))return[{text:`${name} ${next.n}`}];
return[{text:`${name} ${t.level?amount(e,t.level).n:"0"} → ${next.n}`}]})}var LAST3=[["lock",word("Unavailable")],["on",word("Unavailable")],["done",word("Completed")],["hid",word("Hidden")]];var DAMAGED=word("Damaged");var sectionOf=r=>LAST3.find(([s])=>s===r.state)?.[1]??
r.group;var said2=(text,warn=false)=>({parts:[{text}],...warn?{warn}:{}});function upgradeEnds(b,now2){if(!b?.upgrading||b.fixing)return null;const l=b.levels.find(x=>x.status!=="pending");if(l&&l.target<
b.level)return null;if(!l||l.ends===null)return void 0;return l.ends>now2?l.ends:null}var LOSES_10=word("You get 90% of the resources back. 10% are lost.");var MAY_LOSE_10=word("It may have started al\
ready. Then you get 90% of the resources back and 10% are lost.");function waits(now2){let ahead2=false;return({active,hold:hold2,starts,ends})=>{const begun=active||hold2?true:starts!==null?starts<=now2:
ahead2?false:null;ahead2=hold2||begun===false||ends!==null&&ends>now2;return begun}}var lacks=(cost,have2)=>Object.entries(cost).some(([r,n])=>n>Math.floor(have2[r]??0));var missing=(cost,have2)=>Object.
fromEntries(Object.entries(cost).map(([r,n])=>[r,n-Math.floor(have2[r]??0)]).filter(([,n])=>Number(n)>0));var share=(from,to,now2)=>from===null||to===null||to<=from?null:Math.min(1,Math.max(0,(now2-from)/
(to-from)));var CATS={resource:word("Resource"),energy:word("Energy"),storage:word("Utility"),utility:word("Utility"),military:word("Military"),defense:word("Defense")};var CAT_LIST=[word("Resource"),word("Energy"),
word("Utility"),word("Military"),word("Defense")];var GROUPS2=[DAMAGED,word("Resource"),word("Energy"),word("Utility"),word("Military"),word("Fleet Defense"),word("Ground Defense")];var GROUND2=new Set(
["garrison","storage_cloaking","defense_traps"]);var groupOf=(key2,cat)=>cat!=="Defense"?cat:GROUND2.has(key2)?"Ground Defense":"Fleet Defense";function check(n,c){if(n.type==="building"){const b=c.planet.
buildings.find(x=>x.def.key===n.key);return{text:`${n.key==="research_lab"?tr("Lab"):b?.def.name??gameName("buildings",n.key,words(n.key))} ${n.level}`,to:["buildings",n.key],met:(b?.level??0)>=n.level}}
if(n.type==="research"){if(!c.research)return null;const t=c.research.techs.find(x=>x.key===n.key);return{text:`${t?.name??gameName("research",n.key,words(n.key))}${n.level>1?` ${n.level}`:""}`,to:["r\
esearch",n.key],met:!!t&&t.level>=n.level}}if(n.type==="zone")return{text:and(n.zones.map(z=>tr(words(z)))),met:n.zones.includes(c.planet.zone)};if(n.type==="role")return{text:tr("Leader or deputy"),met:false};
return n.key?{text:words(n.key),met:false}:null}function locked(b,c,needs2){if(c.planet.zone==="sentinel"&&b.def.category==="defense")return[{text:tr("Sentinel Space")}];if(b.def.disabled)return[{text:b.
def.disabled==="rareExtractorPlanetTypeRestricted"?tr("Wrong planet"):tr("Not on this planet")}];if(b.level>0)return null;const at3=c.elsewhere.get(b.def.key);if(at3&&!b.levels.length)return[{text:tr(
"Built on"),at:at3}];if(b.def.met)return null;const why2=needs2.filter(n=>!n.met).map(n=>n.text===tr("Leader or deputy")?{text:n.text}:{...n,text:tr`Needs ${n.text}`});return why2.length?why2:[{text:tr(
"Requirements not met")}]}var STOPS={research_lab:word("During the upgrade, research here pauses and nothing new can start."),p_shipyard:word("During the upgrade, light and medium ships here pause, an\
d new orders and repairs can’t start. Maintain still works."),orbital_dock:word("During the upgrade, heavy ships here pause, and new orders and repairs can’t start. Maintain still works.")};function details(b,c,needs2,maxed){
const{def}=b;const out2=[];if(b.hitByPlayer){const paused=b.paused?tr("The upgrade is paused until it is repaired."):"";const hit=text=>[text,paused].filter(Boolean).join(" ");if(b.saved)out2.push(said2(
hit(tr("Hit by a player. The repair started in time, so this level is safe."))));else if(b.safeUntil!==null)out2.push(said2(hit(b.safeUntil>c.now?tr`Hit by a player. This level is safe until ${until(b.
safeUntil,c.now)}. Start the repair before then to keep it.`:tr("Hit by a player. The next successful attack can cost this level.")),true));else if(paused)out2.push(said2(hit(tr("Hit by a player.")),true))}
if(STOPS[def.key]&&b.level>0&&!maxed)out2.push(said2(tr(STOPS[def.key]),true));if(def.text)out2.push(said2(def.text));if(def.key==="rare_extractor")out2.push(said2(tr("Works on Ice planets (Cryo-Ice) \
and Volcanic planets (Plasma Core).")));const kind=gunKind(def.key);if(kind)out2.push(said2(kind));const level=maxed?b.level:b.next;const total4=buildingTotal(b,level,output(b,c.planet),c.planet);if(total4)
out2.push({label:tr`At level ${level}:`,parts:[{text:total4}]});if(needs2.length&&b.level===0)out2.push({label:tr("Needs:"),parts:needs2});return out2}function queue2(c){const all=c.planet.buildings.flatMap(
b=>b.levels.map(l=>({b,l,active:l.status==="in_progress"||l.status==="paused"&&b.upgrading})));all.sort((x,y)=>Number(y.active)-Number(x.active)||x.l.id-y.l.id);let free2=null;const start=waits(c.now);
return all.map(({b,l,active})=>{const down=l.target<b.level;const hold2=l.status==="paused";const length=l.target<=b.level?([b.one,b.all].find(x=>x?.target===l.target)?.time??NaN)*1e3:levelTime(b,l.target,
c.planet.speed)*1e3;const starts=active?b.started??(l.ends===null||Number.isNaN(length)?null:l.ends-length):free2;const ends=l.ends??(starts===null||hold2||Number.isNaN(length)?null:starts+length);free2=
hold2?null:ends;const higher=b.levels.map(x=>x.target).filter(t=>t>l.target).sort((x,y)=>x-y);const also=higher.length?higher.length>1?tr`Levels ${and(higher.map(String))} in the queue are cancelled too`:
tr`Level ${higher[0]} in the queue is cancelled too`:"";const begun=start({active,hold:hold2,starts,ends});const loses=begun===false?"":tr(begun?LOSES_10:MAY_LOSE_10);const job=active&&!down&&c.jobs?.
alliance?c.jobs.jobs.find(j=>j.building===b.def.id&&j.planet===c.planet.id):void 0;return{id:`b${l.id}`,name:b.def.name,label:down?tr`demolish to level ${l.target}`:l.target===b.level?tr("repair"):tr`level ${l.
target}`,art:{kind:"buildings",key:b.def.key},active:active||hold2,starts,ends,pct:active?share(starts,ends,c.now):null,...hold2?{paused:b.paused?tr("Paused for repair"):tr("Paused")}:{},...helpOf(job,
{building:b.def.id},upTo(starts,ends,c.now),c.minutes),...down?{}:{cancel:{id:l.id,...loses?{loses}:{},...also?{also}:{}}}}})}function helpOf(job,what,most,minutes){if(!job)return{};const n=job.there+
job.coming;if(!n)return job.asked?{note:tr("Your allies can see your request")}:{help:{...what,label:most?tr`Ask for help, up to ${saved(most)} shorter`:tr("Ask for help"),...tooLittle(most,minutes)?{
off:whyLittle(minutes)}:{}}};const less2=job.saved>=6e4?` ${tr`Allies saved ${savedText(job.saved)}.`}`:"";return{note:(job.full?tr("No more brigades needed."):tr`Brigades: ${job.there} here, ${job.coming} on the way.`)+
less2}}var savedText=ms=>{const m=Math.floor(ms/6e4);return m>=1440?`${Math.floor(m/1440)}${tr("d")} ${Math.floor(m%1440/60)}${tr("h")}`:m>=60?`${Math.floor(m/60)}${tr("h")} ${m%60}${tr("m")}`:`${m}${tr(
"m")}`};function row2(b,c){const p=c.planet;const{def}=b;const waiting2=b.levels.length>0||b.upgrading||b.pending;const maxed=def.maxLevel>0&&b.next>def.maxLevel;const top=b.repair?unpaidDamage(b.repair,
c.now):0;const repairs=canRepair(b)||top>0&&!!b.repair?.running;if(maxed&&waiting2&&!repairs)return null;const needs2=def.needs.map(n=>check(n,c)).filter(x=>!!x);const why2=maxed?null:locked(b,c,needs2);
const extra=maxed?{}:gain(b,p);const cat=CATS[def.category]??"Utility";const group=groupOf(def.key,cat);const lines2=details(b,c,needs2,maxed);const effect=maxed?buildingTotal(b,b.level,output(b,p),p,
true):buildingEffect(b,extra,p);const out2={id:def.id,own:b.id,key:def.key,name:def.name,cat,group,lines:lines2,words:plain([def.name,def.key,tr(cat),tr(group),effect,...lines2.filter(l=>!l.warn).flatMap(
l=>l.parts.map(x=>x.text))].join("\n")),state:"ready",level:maxed?[b.level]:[b.next-1,b.next],effect,cost:maxed?{}:b.cost??{},time:maxed?0:b.time??0,busy:waiting2};if(!maxed){out2.energy=energyGain(b,
p);const pay=worth(extra,c.values);const price=worth(out2.cost,c.values);if(pay>0&&price>0)out2.roi=price/pay/24;if(out2.energy>0&&price>0)out2.perEnergy=price/out2.energy}if(b.level>0&&!waiting2&&!b.
arc){if(b.one)out2.one=b.one;if(b.all&&b.level>1)out2.all=b.all}const full3=p.queued>=p.queueMax;if(b.damage>0&&!maxed&&!why2){out2.effect=tr`Damaged ${Math.round(b.damage)}%`;delete out2.roi;delete out2.
perEnergy}if(b.damage>0||top>0)out2.hurt=true;if(repairs)out2.group=DAMAGED;if(c.hidden.has(def.id)&&!repairs)out2.state="hid";else if(canRepair(b)){out2.cost=repairCost(b);out2.time=0;out2.effect=tr`Damaged ${Math.
round(b.damage)}%`;out2.state=lacks(out2.cost,c.have)?"short":"ready";out2.button=out2.state==="short"?{does:"bring",label:tr("Bring missing")}:{does:"repair",label:tr("Repair")}}else if(top>0&&b.repair.
running){out2.cost=topUpCost(b,top);out2.time=0;out2.effect=tr`Repair paid up to ${Math.floor(100-top)}%`;out2.lines.unshift(said2(tr("New damage came in during the repair. Topping up pays for the res\
t.")));out2.state=lacks(out2.cost,c.have)?"short":"ready";out2.button=out2.state==="short"?{does:"bring",label:tr("Bring missing")}:{does:"repair",label:tr("Top up repair")}}else if(maxed&&!(b.repairing&&
b.damage>0))out2.state="done";else if(why2){out2.state="lock";out2.why=why2[0].text;if(why2[0].to)out2.whyTo=why2[0].to;if(why2[0].at)out2.whyAt={...why2[0].at,own:true,page:"buildings"};if(why2.length>
1)out2.whyFull=why2.map(x=>x.text).join(". ")}else if(b.repairing)out2.why=b.repair&&!b.repair.running?tr("Repair paused"):tr("Being repaired");else if(b.damage>0)out2.why=tr("Damaged");else{out2.state=
lacks(out2.cost,c.have)?"short":"ready";out2.button=out2.state==="short"?{does:"bring",label:tr("Bring missing")}:full3?{does:"start",label:tr("Queue full"),off:tr`${p.queued} of ${p.queueMax} in the queue`}:
{does:"start",label:p.queued?tr("Queue"):b.level?tr("Upgrade"):tr("Build")}}return out2}function best(rows2,of2){const l=rows2.filter(r=>r[of2]!==void 0&&!r.busy&&!ONE_IS_ENOUGH.has(r.key)&&(r.state===
"ready"||r.state==="short")).sort((a,b)=>a[of2]-b[of2]);if(l.length>1)l[0].best=true}function buildingsPage(c){const p=c.planet;const open2=b=>b.level>0||b.def.met;const order3=b=>{const i=CAT_LIST.indexOf(
CATS[b.def.category]??"");return i<0?9:i};const list5=[...p.buildings].sort((a,b)=>Number(open2(b))-Number(open2(a))||order3(a)-order3(b)||a.def.id-b.def.id);const rows2=list5.map(b=>row2(b,c)).filter(
r=>!!r);best(rows2,"roi");best(rows2.filter(r=>r.cat==="Energy"),"perEnergy");return{title:tr`${p.name} Buildings`,cats:CAT_LIST,groups:GROUPS2,rows:rows2,cards:queue2(c),facts:[...p.max?[{bold:tr`${p.
used} of ${p.max}`,text:tr("slots"),after:true,warn:p.used>=p.max-1}]:[],{text:tr("Queue"),bold:tr`${p.queued} of ${p.queueMax}`},{text:tr("Energy"),bold:`${p.energy>0?"+":""}${p.energy.toLocaleString(
"en-US").replace("-","−")}`,warn:p.energy<0}]}}var DELIVERS=new Set(["deliver","gift","supply","supply_station","transfer","garrison","garrison_moon","garrison_station","market_deliver","alliance_trade"]);function entry(m,kind,id3){if(!m.cargo)return null;
const base={id:m.id,type:m.type,route:m.route,cargo:m.cargo,ships:m.ships.reduce((n,s)=>n+s.qty,m.damaged??0),...m.hub?{hub:m.hub}:{}};if(m.type==="market_pickup"&&m.status==="outbound")return m.from?.
kind===kind&&m.from.id===id3?{...base,kind:"pickup",from:null,at:freeAt(m)??null}:null;if(m.status==="outbound"){if(m.type!=="deliver"&&m.type!=="transfer"||m.to?.kind!==kind||m.to.id!==id3)return null;
return{...base,kind:m.type==="deliver"?"delivery":"transfer",from:m.from??null,at:m.arrivesAt??null}}if(m.status!=="returning"||m.from?.kind!==kind||m.from.id!==id3)return null;if(DELIVERS.has(m.type)&&
!m.recalled)return null;if(m.type==="market_pickup"&&m.recalled)return null;return{...base,kind:"returning",from:m.to??null,at:m.returnsAt??null}}function inbound(s,id3,stockAt2=0,kind="planet"){if(!s)
return null;return s.missions.flatMap(m=>entry(m,kind,id3)??[]).filter(x=>x.at===null||x.at>stockAt2).sort((a,b)=>(a.at??Infinity)-(b.at??Infinity)||a.id-b.id)}function totalOf(list5){const out2={};for(const x of list5)
for(const r of RES)if(x.cargo[r])out2[r]=(out2[r]??0)+x.cargo[r];return out2}function enoughAt(list5,need2){const left={...need2};const open2=()=>RES.some(r=>(left[r]??0)>0);if(!open2())return null;for(const x of list5){
for(const r of RES)if(left[r])left[r]-=x.cargo[r]??0;if(!open2())return x.at}return null}function stockAt(s,r,at3){const n=s.amount[r];if(n===void 0)return void 0;const grown=n+(s.rate[r]??0)*(Math.max(0,at3-s.asOf)/36e5);return Math.max(0,grown>n?Math.max(n,Math.min(s.cap[r]??Infinity,grown)):
grown)}var TIERS2=["common","rare","epic","legendary"];var TIER_NAMES2={common:word("Common"),rare:word("Rare"),epic:word("Epic"),legendary:word("Legendary"),transcended:word("Transcended")};var FRAGMENTS=100;
var PARTS=["common","rare","epic"];var RESTART=43200;var SECTIONS=[["unidentified",word("Unidentified")],["active",word("Active")],["transcended",word("Transcended")],["inactive",word("Inventory")],["\
hub",word("At a hub or listed for sale")],["else",word("Elsewhere")]];var SECTION={wait:"unidentified",study:"unidentified",prep:"active",on:"active",off:"transcended",inv:"inactive",send:"inactive",move:"\
inactive",back:"inactive",hub:"hub",sale:"hub",else:"else"};var sectionOf2=r=>SECTION[r.state];var num5=v=>Number.isFinite(Number(v))?Number(v):0;var id=v=>num5(v)||null;var time4=v=>{const t=typeof v===
"number"?v:Date.parse(String(v??""));return Number.isFinite(t)?t:null};var SPEEDS=new Set(["research_time_bonus","build_time_bonus","ship_build_time_bonus"]);var PRODUCES={ore:"ore_production_bonus",silicates:"\
silicate_production_bonus",hydrogen:"hydrogen_production_bonus",alloys:"alloys_production_bonus"};var effectKey=(type2,resource)=>type2==="resource_production_bonus"&&resource?PRODUCES[resource]??type2:
type2;var lower=s=>/^\p{Lu}\p{Ll}/u.test(s)?s[0].toLowerCase()+s.slice(1):s;function effectText(type2,value,label2,inside2=lower){if(type2==="antimatter_generation")return tr`+${Number.isInteger(value)?
full(value):String(value)}/cycle ${inside2(label2)}`;const n=Math.round(Math.abs(value)*100);return`${type2==="fuel_cost_bonus"||value<0&&!SPEEDS.has(type2)?"−":"+"}${n}% ${inside2(label2)}`}function readArtifacts(list5,names){
return list5.filter(a=>id(a?.id)).map(a=>{const d=a.definition??{};const key2=String(d.key??"");const type2=String(d.effectType??"");const resource=d.effectResource?String(d.effectResource):null;const label2=type2?
names.effect(type2,resource):"";const name=names.name(key2,String(d.name??""));const effect=type2?effectText(type2,num5(d.effectValue),label2,names.inside):"";const cost={};for(const[r,k2]of[["ore","O\
re"],["silicates","Silicates"],["hydrogen","Hydrogen"],["alloys","Alloys"]])if(num5(d[`activationCost${k2}`])>0)cost[r]=num5(d[`activationCost${k2}`]);return{id:num5(a.id),def:num5(a.artifactDefId??d.
id),key:key2,tier:TIERS2.find(t=>t===d.tier)??"common",planet:id(a.planetId),study:id(a.studyPlanetId),hub:id(a.hubId),status:String(a.status??""),forever:a.isTranscended===true||a.status==="transcend\
ed",prepEnds:time4(a.activationEndsAt),studyEnds:time4(a.studyEndsAt),expires:time4(a.expiresAt),got:time4(a.acquiredAt)??0,name,effect,kind:[String(d.scope??""),type2,resource??""].join(":"),does:type2&&
effectKey(type2,resource),label:label2&&label2[0].toUpperCase()+label2.slice(1),value:num5(d.effectValue),scope:String(d.scope??""),cost,energy:num5(d.activationCostEnergy),start:num5(d.activationTime),
lasts:num5(d.duration),words:plain([name,d.name,names.says(key2,String(d.description??"")),effect,type2].join(" "))}})}var CARRIES2=new Set(["artifact_transfer","artifact_deliver","artifact_pickup"]);
var OUT2=new Set(["outbound","returning","in_combat","raiding","mining","exploring","surveying","stationed","collecting","inside_wormhole"]);function readFlights(list5,names,hub){return list5.filter(m=>CARRIES2.
has(m?.missionType)&&OUT2.has(m.status)).flatMap(m=>{const ids2=(Array.isArray(m.cargo?.artifactIds)?m.cargo.artifactIds:[m.cargo?.artifactId]).map(num5).filter(n=>n>0);if(!ids2.length)return[];const back=m.
status==="returning";const planet=id(back?m.sourcePlanetId:m.targetPlanetId);const to=back?String(m.sourcePlanetName??""):String(m.targetPlanetName??"");const state=back||m.missionType==="artifact_pic\
kup"?"back":m.missionType==="artifact_deliver"?"send":"move";return[{id:num5(m.id),state,ids:ids2,planet:state==="send"?null:planet,to:state==="send"?hub(num5(m.cargo?.hubId)):planet&&names.own(planet)||
to,ends:time4(back?m.returnArrivesAt:m.arrivesAt)}]})}function partsFor(a,all,away2){return PARTS.map(tier=>({tier,a:all.filter(x=>x.id!==a.id&&x.status==="inactive"&&!x.forever&&!away2.has(x.id)&&x.tier===
tier&&x.kind===a.kind).sort((x,y)=>Math.abs(x.value)-Math.abs(y.value)||x.got-y.got||x.id-y.id)[0]??null}))}var RANK={transcended:0,legendary:1,epic:2,rare:3,common:4,"":5};var order2=(a,b)=>RANK[a.rarity]-
RANK[b.rarity]||(a.art?.kind.split(":")[1]??"").localeCompare(b.art?.kind.split(":")[1]??"")||(b.art?.value??0)-(a.art?.value??0)||a.name.localeCompare(b.name);function rowsOf({all,flights,canTranscend}){
const flying=new Map(flights.flatMap(f=>f.ids.map(n=>[n,f])));const away2=new Set(flying.keys());const forever=new Set(all.filter(a=>a.forever).map(a=>a.kind));const rows2=new Map;const put=(key2,state,a,more={})=>{
const was=rows2.get(key2);const where=a.planet??a.study;if(was){was.ids.push(a.id);was.on.push(where);const spot2=was.at.find(([p])=>p===where);if(spot2)spot2[1]++;else if(where)was.at.push([where,1]);
return}const known2=a.status!=="unidentified"&&a.status!=="studying";const idle2=state==="inv"||state==="off"&&a.planet!==null;rows2.set(key2,{key:key2,state,ids:[a.id],name:known2?a.name:state==="stu\
dy"?tr("Being studied"):state==="wait"?tr("Waiting to be studied"):tr("Unidentified artifact"),art:known2?a:null,rarity:!known2?"":a.forever?"transcended":a.tier,at:where?[[where,1]]:[],on:[where],cost:state===
"inv"?a.cost:{},start:!idle2?0:a.forever?RESTART:a.start,lasts:known2?a.lasts:0,ends:null,flight:null,parts:null,spare:false,...more})};for(const a of all){const f=["inactive","unidentified","in_trans\
it"].includes(a.status)?flying.get(a.id):void 0;const waits2=a.status==="unidentified";if(f)put(`fly:${f.id}:${waits2?0:a.def}:${a.forever}`,f.state,a,{flight:f,ends:f.ends});else if(a.status==="in_tr\
ansit")put(`fly:0:${a.def}:${a.forever}`,"move",a);else if(waits2)put("wait","wait",a);else if(a.status==="studying")put(`a:${a.id}`,"study",a,{ends:a.studyEnds});else if(a.status==="activating")put(`\
a:${a.id}`,"prep",a,{ends:a.prepEnds});else if(a.status==="active"||a.status==="transcended")put(`a:${a.id}`,"on",a,{ends:a.forever?null:a.expires,parts:canTranscend&&!a.forever&&a.tier==="legendary"?
partsFor(a,all,away2):null});else if(a.status==="inactive"&&a.forever)put(`a:${a.id}`,"off",a);else if(a.status==="inactive")put(`i:${a.def}:${a.planet??0}`,"inv",a,{parts:canTranscend&&a.tier==="lege\
ndary"?partsFor(a,all,away2):null,spare:a.tier!=="legendary"&&forever.has(a.kind)});else put(`h:${a.def}:${a.hub??0}:${a.status}`,a.status==="listed"?"sale":a.status==="hub_stored"?"hub":"else",a)}return[
...rows2.values()].sort(order2)}var whole=(r,fragments)=>!!r.parts&&fragments>=FRAGMENTS&&r.parts.every(p=>p.a);var valid=(c,rows2)=>({...c,effect:rows2.some(r=>r.art?.does===c.effect)?c.effect:"",planet:planetsOf(
rows2).includes(c.planet)?c.planet:0});var EVERYTHING={tiers:[],effect:"",planet:0,can:false};var isOpen=c=>!c.tiers.length&&!c.effect&&!c.planet&&!c.can;function choiceText(c){const q=new URLSearchParams;
if(c.tiers.length)q.set("rarity",c.tiers.join("."));if(c.effect)q.set("effect",c.effect);if(c.planet)q.set("planet",String(c.planet));if(c.can)q.set("can","1");return q.toString()||void 0}function choiceOf(text){
const q=new URLSearchParams(text);const tiers=(q.get("rarity")??"").split(".");return{tiers:TIERS2.filter(t=>tiers.includes(t)),effect:q.get("effect")??"",planet:num5(q.get("planet")),can:q.get("can")===
"1"}}var effectsOf=rows2=>[...new Map(rows2.flatMap(r=>r.art?.does?[[r.art.does,r.art.label]]:[]))].sort((a,b)=>a[1].localeCompare(b[1]));var planetsOf=rows2=>[...new Set(rows2.flatMap(r=>r.at.map(([p])=>p)))];
function filtered(rows2,c,find2,fragments,marked){const f=plain(find2).trim();const here=r=>c.planet&&r.at.length>1?{...r,ids:r.ids.filter((_,i)=>r.on[i]===c.planet),at:r.at.filter(([p])=>p===c.planet),
on:r.on.filter(p=>p===c.planet)}:r;return rows2.filter(r=>(!f||(r.art?.words??plain(`${r.name} ${tr("Unidentified artifact")}`)).includes(f))&&(!c.tiers.length||r.rarity!==""&&c.tiers.includes(r.rarity===
"transcended"?"legendary":r.rarity))&&(!c.effect||r.art?.does===c.effect)&&(!c.planet||r.at.some(([p])=>p===c.planet))&&(!c.can||whole(r,fragments))&&(!marked||r.ids.some(n=>marked.has(n)))).map(here)}
var count=rows2=>rows2.reduce((n,r)=>n+r.ids.length,0);var VALUE={name:r=>r.name,qty:r=>r.ids.length,rarity:r=>5-RANK[r.rarity],effect:r=>r.art?`${r.art.label}${String(Math.round(1e6-Math.abs(r.art.value)*
100)).padStart(8,"0")}`:"",scope:r=>r.art?.scope??"",planet:(r,names)=>r.at[0]?names.planet(r.at[0][0]):"",start:r=>r.start||Infinity,lasts:(r,_,now2)=>r.ends&&r.state==="on"?(r.ends-now2)/1e3:r.rarity===
"transcended"?1e12:r.lasts||Infinity};var SORTS=[...Object.keys(VALUE),"c:ore","c:silicates","c:hydrogen","c:alloys"];function sorted(rows2,sort,names,now2){if(!sort)return rows2;const of2=r=>sort.key.
startsWith("c:")?r.cost[sort.key.slice(2)]??Infinity:VALUE[sort.key](r,names,now2);const empty=v=>v===""||v===Infinity;return[...rows2].sort((a,b)=>{const x=of2(a);const y=of2(b);if(empty(x)||empty(y))
return Number(empty(x))-Number(empty(y));return(typeof x==="string"?x.localeCompare(String(y)):x-Number(y))*sort.dir})}function toMark(r,m,want){const can=new Set(m.can.map(([n2])=>n2));const have2=new Set(
m.marked);const ids2=r.ids.filter(n2=>can.has(n2));const on=ids2.filter(n2=>have2.has(n2));const n=Math.max(0,Math.min(ids2.length,Math.floor(want)||0));if(n===on.length)return null;return on.length>n?
{ids:on.slice(n),marked:false}:{ids:ids2.filter(x=>!have2.has(x)).slice(0,n-on.length),marked:true}}var pick=(r,marked)=>r.ids.find(n=>!marked.has(n))??r.ids[0];var PAGE2=".research-page .artifacts-page";var PACKS=".research-page .resource-packs";var PACK=".resource-packs-list .resource-pack";var MANY=".research-page .artifact-bulk-transfer-open";var CARD={head:"\
.artifact-card-header",place:".artifact-location",picture:"img.artifact-image",move:".artifact-details>button.deactivate-btn"};var WAITING={card:".artifact-card.unidentified",move:"button.deactivate-b\
tn"};var MARKS_CHANGED="inventory-marks-changed";var named3=(src,key2)=>src.split("?")[0].endsWith(`/${encodeURIComponent(key2)}.webp`);function cardsOf(doc2,section2,key2,planet){const all=key2===null?
doc2.querySelectorAll(WAITING.card):doc2.querySelectorAll(`${section2} .artifact-card`);return[...all].filter(c=>c.querySelector(CARD.place)?.textContent?.trim()===planet&&(key2===null||named3(c.querySelector(
CARD.picture)?.getAttribute("src")??"",key2)))}var COLS2=[{key:"name",name:word("Artifact"),width:221,left:true},{key:"qty",name:word("Qty"),width:36},{key:"rarity",name:word("Rarity"),width:104,left:true},{key:"effect",name:word("Effect"),width:194,
left:true},{key:"scope",name:word("Scope"),width:52,left:true},{key:"planet",name:word("Planet"),width:72,left:true},...["ore","silicates","hydrogen","alloys"].map(r=>({key:`c:${r}`,name:RES_NAMES[r],
width:39,res:r})),{key:"start",name:word("Start"),width:46,tip:word("How long activating takes")},{key:"lasts",name:word("Lasts"),width:81,tip:word("How long it works once active")},{key:"act",name:"",
width:0}];var PILL={common:"pC",rare:"pR",epic:"pE",legendary:"pL",transcended:"pT"};var ArtifactsView=class extends Sheet{act;typed=null;constructor(doc2,act,now2){super(doc2,now2,[["note","section",
"t-panel t-note"],["tools","div","t-panel t-tools"],["table","div","t-panel t-scroll"]]);this.root.classList.add("nlc-art");this.act=act}draw(s){const{ui,rows:rows2}=s;this.working=s.busy;const marked=new Set(
s.marks?.marked);const shown=filtered(rows2??[],ui.choice,ui.find,s.fragments,ui.marking&&ui.only?marked:null);this.at("note").hidden=!s.notice;this.part("note",s.notice,()=>s.notice?[h(this.doc,"b","",
{},s.notice[0])," ",s.notice[1]]:[]);this.part("tools",[rows2?.map(r=>[r.key,r.ids,r.at,r.art?.label]),ui.choice,ui.find,ui.marking,ui.only,s.marks,s.noMarks,s.busy,s.many,count(shown)],()=>this.tools(
s,shown,marked));this.part("table",[rows2,ui.choice,ui.find,ui.sort,ui.dir,[...ui.open],[...ui.shut],ui.marking,ui.only,ui.marking?s.marks:0,s.busy,s.fragments,s.slots,s.study,s.moves,s.noHub,rows2?.map(
r=>this.lacking(r,s)),rows2?.map(r=>r.at.map(([p])=>s.names.planet(p)))],()=>this.table(s,shown,marked));this.placed(JSON.stringify([ui.marking,[...this.at("table").querySelectorAll("tr")].map(r=>r.dataset.
row??r.className)]));this.tick()}lacking(r,s){const have2=r.at[0]&&s.have(r.at[0][0]);return have2?Object.entries(r.cost).filter(([k2,n])=>n>Math.floor(have2[k2]??0)).map(([k2])=>k2).join():""}select(k2,label2,all,now2,list5,pick2){
const{doc:doc2}=this;const e=h(doc2,"select","",{"data-k":k2,"aria-label":label2,change:()=>{const v=e.value;e.blur();pick2(v);this.act.filter();this.act.redraw()}},h(doc2,"option","",{value:""},all),
...list5.map(([v,name])=>h(doc2,"option","",{value:v,selected:v===now2},name)));e.setAttribute("data-now",now2);return e}tick_(k2,text,on,flip){return h(this.doc,"div","ticks",{},h(this.doc,"label","t\
ick",{},h(this.doc,"input","",{type:"checkbox","data-k":k2,checked:on,change:flip}),text))}tools(s,shown,marked){const{doc:doc2,act}=this;const{ui}=s;const rows2=s.rows??[];const c=ui.choice;if(!rows2.
length)return[];const changed=()=>{act.filter();act.redraw()};const find2=this.search(tr("Name or effect"),tr("Find by name or effect"),ui.find,text=>{ui.find=text;act.redraw()});const tiers=h(doc2,"d\
iv","t-seg",{role:"group","aria-label":tr("Rarity")},...TIERS2.map(t=>h(doc2,"button","",{"aria-pressed":String(c.tiers.includes(t)),"data-k":`tier:${t}`,click:()=>{c.tiers=TIERS2.filter(x=>x===t!==c.
tiers.includes(x));changed()}},tr(TIER_NAMES2[t]))));const all=count(rows2);const n=count(shown);const some=!isOpen(c)||!!ui.find.trim();return[h(doc2,"div","t-more",{},find2,tiers,this.select("effect",
tr("Effect"),tr("All effects"),c.effect,effectsOf(rows2),v=>{c.effect=v}),this.select("planet",tr("Planet"),tr("All planets"),c.planet?String(c.planet):"",planetsOf(rows2).map(p=>[String(p),s.names.planet(
p)]),v=>{c.planet=Number(v)||0}),this.tick_("can",tr("Can transcend"),c.can,()=>{c.can=!c.can;changed()})),h(doc2,"div","t-more",{},h(doc2,"span","count",{},some||ui.marking&&ui.only?many(all,"{0} of \
{1} artifact","{0} of {1} artifacts",full(n),full(all)):many(all,"{0} artifact","{0} artifacts",full(all))),some&&this.button("q2","reset",tr("Reset filters"),()=>{Object.assign(c,EVERYTHING,{tiers:[]});
ui.find="";changed()}),h(doc2,"span","t-gap",{}),s.many&&this.button("q2","many",tr("Transfer multiple"),()=>act.transferMany(),s.busy),this.button("q2","marking",ui.marking?tr("Done marking"):tr("Mar\
k for recycling"),()=>act.marking(!ui.marking))),ui.marking&&this.marks(s,shown,marked)]}marks(s,shown,marked){const{doc:doc2,act}=this;const{marks:m,ui}=s;if(!m)return h(doc2,"div","marks",{},...s.noMarks?
[h(doc2,"span","hot",{},tr("The marks could not be read.")),this.button("q2","marksagain",tr("Try again"),()=>act.readMarks())]:[tr("Loading")]);const can=new Map(m.can.map(([id3,worth3,hand])=>[id3,{
worth:worth3,hand}]));const worth2=m.marked.reduce((n,id3)=>n+(can.get(id3)?.worth??0),0);const gone=m.marked.filter(id3=>!can.has(id3)).length;const here=new Set(shown.flatMap(r=>r.ids));const more=[
...here].filter(id3=>can.get(id3)?.hand===false&&!marked.has(id3));const off2=m.marked.filter(id3=>here.has(id3)||!can.has(id3));return h(doc2,"div","marks",{},h(doc2,"span","",{},...mix(tr("{0} marke\
d, worth {1} shards"),h(doc2,"b","",{},full(m.marked.length)),h(doc2,"b","",{},full(worth2)))),this.button("q2","markall",tr`Mark all shown (${full(more.length)})`,()=>act.markAll(more),!more.length||
s.busy),this.button("q2","unmark",tr("Clear marks"),()=>act.clear(off2),!off2.length||s.busy),this.tick_("only",tr("Marked only"),ui.only,()=>{ui.only=!ui.only;act.redraw()}),h(doc2,"span","t-gap",{}),
this.button("q2","recycling",tr("Open Recycling"),()=>act.recycling()),gone>0&&h(doc2,"p","hot",{},many(gone,"{0} marked artifact can’t be recycled now.","{0} marked artifacts can’t be recycled now.",
full(gone))))}table(s,shown,marked){const{doc:doc2}=this;const{ui}=s;if(!s.rows)return[h(doc2,"p","none",{},tr("Loading"))];if(!s.rows.length)return[h(doc2,"p","none",{},tr("You have no artifacts."))];
const head=COLS2.map(c=>h(doc2,"th",c.left?"l":"",{scope:"col","aria-sort":ui.sort===c.key?ui.dir>0?"ascending":"descending":void 0},c.name?h(doc2,"button","",{"data-k":`sort:${c.key}`,"aria-label":tr`Sort by ${tr(
c.name)}`,"data-tip":c.tip?tr(c.tip):c.res&&tr`${tr(c.name)} to activate`,click:()=>this.sort(ui,c.key)},c.res?this.img(resArt(c.res),tr(c.name)):tr(c.name),ui.sort===c.key&&(ui.dir>0?" ↑":" ↓")):
h(doc2,"span","",{hidden:true},tr("Action"))));const body=h(doc2,"tbody","",{});const find2=ui.find.trim();for(const[id3,name]of SECTIONS){const list5=sorted(shown.filter(r=>sectionOf2(r)===id3),ui.sort?
{key:ui.sort,dir:ui.dir}:null,s.names,this.now());if(!list5.length)continue;const shut=ui.shut.has(id3)&&!find2;const used=id3==="unidentified"?tr`${s.study.used} of ${s.study.of} study slots used`:id3===
"active"?tr`${s.slots.used} of ${s.slots.of} slots used`:"";body.append(h(doc2,"tr","group",{"data-sec":id3},h(doc2,"td","",{colspan:COLS2.length},h(doc2,"button","",{"data-k":`group:${id3}`,"aria-exp\
anded":String(!shut),click:()=>{if(!find2)this.act.section(id3)}},`${tr(name)} `,h(doc2,"span","",{},[full(count(list5)),used].filter(Boolean).join(" · "))))));if(!shut)for(const r of list5)this.row(
r,s,marked,body)}if(!shown.length)body.append(h(doc2,"tr","",{},h(doc2,"td","none",{colspan:COLS2.length},tr("No artifacts match."))));return[h(doc2,"table","held",{},h(doc2,"colgroup","",{},...COLS2.
map(c=>{const e=h(doc2,"col","",{});if(c.width)e.style.width=`${c.width}px`;return e})),h(doc2,"thead","",{},h(doc2,"tr","",{},...head)),body)]}sort(ui,key2){if(ui.sort!==key2){ui.sort=key2;ui.dir=1}else if(ui.
dir>0)ui.dir=-1;else{ui.sort="";ui.dir=1}this.act.filter();this.act.redraw()}toggle(ui,key2){if(!ui.open.delete(key2))ui.open.add(key2);this.act.redraw()}row(r,s,marked,body){const{doc:doc2}=this;const open2=s.
ui.open.has(r.key);body.append(h(doc2,"tr",`row${open2?" open":""}`,{"data-row":r.key,click:e=>{if(!e.target.closest("a,button,input,select,label"))this.toggle(s.ui,r.key)}},...COLS2.map(c=>h(doc2,"td",
`${c.left?"l ":""}${c.key==="name"?"name":""}`.trim(),{},...this.cell(r,c,s,marked)))));if(!open2)return;const[facts,buttons]=this.more(r,s);body.append(h(doc2,"tr","more",{},h(doc2,"td","",{colspan:COLS2.
length},h(doc2,"div","",{},h(doc2,"div","facts",{},...facts),h(doc2,"nav","",{},...buttons)))))}place(r,id3,s){return this.planet(`at:${r.key}:${id3}`,s.names.planet(id3),()=>this.act.planet(id3))}left(ends,text,tip){
return h(this.doc,"span","",{"data-tip":tip(when(ends,this.now()))},...mix(text,h(this.doc,"span","",{"data-ends":ends})))}cell(r,c,s,marked){const{doc:doc2}=this;const none2=()=>h(doc2,"span","dim",{},
"–");if(c.res){const n=r.cost[c.res];if(!n)return[none2()];const have2=r.at[0]&&s.have(r.at[0][0]);const less2=have2?n-Math.floor(have2[c.res]??0):0;return[h(doc2,"span",less2>0?"short":"",{"data-ti\
p":`${full(n)} ${inText(c.res)}`,"data-less":less2>0?less2:void 0},n>=1e3&&n%100===0?`${n/1e3}K`:short(n))]}switch(c.key){case"name":return[h(doc2,"button","",{"data-k":`open:${r.key}`,"aria-expanded":String(
s.ui.open.has(r.key)),"data-tip":r.name.length>24?r.name:void 0,click:()=>this.toggle(s.ui,r.key)},r.name)];case"qty":return[full(r.ids.length)];case"rarity":return[r.rarity?h(doc2,"span",`pill ${PILL[r.
rarity]}`,{},tr(TIER_NAMES2[r.rarity])):none2()];case"effect":return[r.art?.effect?h(doc2,"span",r.art.effect.length>26?"long":"",{"data-tip":r.art.effect.length>29?r.art.effect:void 0},r.art.effect):
none2()];case"scope":return[r.art?.scope==="planet"?tr("Planet"):r.art?.scope==="global"?tr("Global"):r.art?.scope?r.art.scope:none2()];case"planet":{if(r.state==="hub"||r.state==="sale")return[h(doc2,
"span","",{"data-tip":r.art?.hub&&s.hubName(r.art.hub)||void 0},r.state==="hub"?tr("At a hub"):tr("For sale"))];if(!r.at.length||(r.state==="on"||r.state==="prep")&&r.art?.scope==="global")return[none2()];
return r.at.length===1?[this.place(r,r.at[0][0],s)]:[h(doc2,"span","",{"data-tip":r.at.map(([p,n])=>`${s.names.planet(p)} ${full(n)}`).join(", ")},tr`${r.at.length} planets`)]}case"start":return[r.start?
span(r.start):none2()];case"lasts":if(r.state==="prep")return[r.ends?this.left(r.ends,tr("in {0}"),at3=>tr`Starts ${at3}`):none2()];if(r.ends&&(r.state==="on"||r.state==="study"))return[this.left(r.ends,
"{0}",at3=>r.state==="on"?tr`Ends ${at3}`:tr`Identified ${at3}`)];return[r.rarity==="transcended"||r.art&&!r.lasts?tr("Permanent"):r.lasts?span(r.lasts):none2()];default:return this.action(r,s,marked)}}action(r,s,marked){
const{doc:doc2,act}=this;const{names,busy:busy2}=s;const can=s.ui.marking&&s.marks?r.ids.filter(id3=>s.marks.can.some(([x])=>x===id3)):[];if(can.length)return[this.number(r,can.length,can.filter(id3=>marked.
has(id3)).length,busy2)];const one2=(...b)=>[h(doc2,"div","two",{},...b)];const full_=s.slots.used>=s.slots.of&&tr`All ${s.slots.of} artifact slots are in use`;switch(r.state){case"wait":return one2(this.
button("",`go:${r.key}`,tr("Study"),()=>act.study(r),!s.study.of?tr("Needs the Artifact Analysis research"):s.study.used>=s.study.of?tr`All ${s.study.of} study slots are in use`:busy2));case"study":case"\
prep":return one2(this.button("bad",`stop:${r.key}`,tr("Cancel"),()=>act.stop(r),busy2));case"on":return one2(this.button("bad",`stop:${r.key}`,r.rarity==="transcended"?tr("Deactivate"):tr("Destroy"),
()=>act.stop(r),busy2));case"hub":case"sale":return one2(this.button("q2",`market:${r.key}`,tr("Open Market"),()=>act.market()));case"send":return[this.flying(r,r.ends?mix(tr("Delivering, {0}"),h(doc2,
"span","",{"data-ends":r.ends,"data-done":tr("arriving")})):[tr("Delivering")])];case"move":case"back":{const f=r.flight;return[this.flying(r,!f?.to?[tr("On its way")]:mix(tr("On its way to {0}"),f.planet&&
names.own(f.planet)?this.planet(`to:${r.key}`,f.to,()=>act.planet(f.planet)):f.to))]}case"else":return[];default:{const start=this.button("",`go:${r.key}`,tr("Activate"),()=>act.activate(r),!r.art?.planet?
tr("It isn’t on a planet"):full_||busy2);if(r.state==="off")return one2(start);return r.art.tier==="legendary"?one2(start,r.parts?this.transcend(r,s):this.deliver(r,s)):one2(start,this.deliver(r,s))}}}flying(r,text){
const f=r.flight;const at3=r.ends?tr`Arrives ${when(r.ends,this.now())}`:"";return h(this.doc,"span","why",{"data-tip":[r.state==="send"&&f?.to&&`${f.to}.`,at3].filter(Boolean).join(" ")||void 0},...text)}deliver(r,s){
const b=this.button(r.spare?"sell":"q2",`hub:${r.key}`,tr("Deliver"),()=>this.act.deliver(r),s.noHub||!r.art?.planet&&tr("It isn’t on a planet")||s.busy);b.dataset.tip??=r.spare?tr("You have transce\
nded this effect, so this one is spare"):tr("Sends 1 to a hub, to sell");return b}transcend(r,s){const gone=r.parts.filter(p=>!p.a).map(p=>tr(TIER_NAMES2[p.tier]));const why2=s.fragments<FRAGMENTS?tr`Needs ${FRAGMENTS} fragments, you have ${full(
s.fragments)}`:gone.length?tr`Missing: a matching ${gone.join(", ")}`:"";return this.button("q2",`tr:${r.key}`,tr("Transcend"),()=>this.act.transcend(r),whole(r,s.fragments)?s.busy:why2)}number(r,most,now2,busy2){
const{doc:doc2,act}=this;const own=this.typed?.key===r.key?this.typed:null;const box=h(doc2,"input","",{type:"text",inputmode:"numeric",autocomplete:"off",maxlength:5,"data-k":`mark:${r.key}`,value:String(
now2),"aria-label":tr`How many ${r.name} to recycle`,focus:()=>box.select(),input:()=>{box.value=box.value.replace(/\D/g,"");this.typed={key:r.key,text:box.value}},change:()=>{this.typed=null;const n=Math.
min(most,Number(box.value)||0);box.value=String(n);act.mark(r,n)},keydown:e=>{if(e.key==="Enter")box.blur()}});box.value=own?.text??String(now2);return h(doc2,"div",`rec${now2?" on":""}`,{},box,`/ ${full(
most)}`,this.button("q2",`all:${r.key}`,now2===most?tr("None"):tr("All"),()=>{this.typed=null;act.mark(r,now2===most?0:most)},busy2))}more(r,s){const{doc:doc2,act}=this;const{busy:busy2}=s;const p=(...kids)=>h(
doc2,"p","",{},...kids);const facts=[];const nav=[];if(r.art?.energy&&r.state==="inv")facts.push(p(tr`Activating also takes ${full(r.art.energy)} energy.`));if(r.parts){const few2=s.fragments<FRAGMENTS;
facts.push(p(h(doc2,"b","",{},tr("To transcend"))," ",...mix(tr("{0} (you have {1}), and one each of:"),h(doc2,"span",few2?"short":"",{},tr`${FRAGMENTS} fragments`),full(s.fragments))),h(doc2,"p","par\
ts",{},...r.parts.map(({tier,a})=>a?h(doc2,"span","",{},`✓ ${a.name} `,h(doc2,"small","",{},`(${tr(TIER_NAMES2[tier])})`)):h(doc2,"span","short",{},tr`✗ no ${tr(TIER_NAMES2[tier])} with ${s.names.
inside(r.art.label)}`))));if(r.state==="on")nav.push(this.transcend(r,s));else nav.push(this.deliver(r,s))}if(r.state==="on")facts.push(p(r.rarity==="transcended"?tr("Turning it on again takes 12 hour\
s."):tr("It’s gone for good if you stop it.")));if(r.state==="hub")facts.push(p(tr("Not for sale yet. List it in the Market.")));if(s.moves&&(r.state==="inv"||r.state==="off"||r.state==="wait"))for(const[
at3]of r.at)nav.push(this.button("q2",`move:${r.key}:${at3}`,r.at.length>1?tr`Transfer from ${s.names.planet(at3)}`:tr("Transfer"),()=>act.transfer(r,at3),busy2));if(r.state==="inv"&&r.art?.planet){nav.
push(this.button("bad",`drop:${r.key}`,r.ids.length>1?tr("Discard one"):tr("Discard"),()=>act.discard(r,false),busy2));if(r.ids.length>1)nav.push(this.button("bad",`dropall:${r.key}`,tr`Discard all ${full(
r.ids.length)}`,()=>act.discard(r,true),busy2))}if(r.state==="study"&&r.ends)facts.push(p(tr`Identified ${when(r.ends,this.now())}`));if(r.state==="wait")facts.push(p(tr("Studying one takes 1 hour.")));
if(!facts.length&&r.art)facts.push(p(h(doc2,"b","",{},r.art.name),` ${r.art.effect}`));return[facts,nav]}tipMore(t){return[!!t.dataset.less&&h(this.doc,"b","",{},tr`${full(Number(t.dataset.less))} more needed`)]}};var GIVE_UP_MS2=12e3;var SHIP="probe";var MOST_MARKS=500;var TYPING_MS=400;var CARD_MS=2e3;var MARKS_MS=6e3;var NEARLY_MS=1e4;var DELIVER="fleet/artifact-deliver";var CHANGED2=()=>tr("The artifacts ch\
anged in the meantime, so nothing was sent.");var ArtifactsTab=class{d;game;sender;view=null;ui=null;who=null;since=0;failed=false;sending=false;dialog=null;gone=new Map;shot=null;flying=[];landed=[];path="";marksFrom=0;delivery=null;visit=null;was=null;empty=null;constructor(d,game){
this.d=d;this.game=game;this.sender=new Sender(d.win,game,path=>!d.blocked()&&d.maySend(path));d.notes.onRested(()=>{this.delivery?.()})}arrive(v){if(v){this.visit=v;this.ui=null}}get cards(){return new URLSearchParams(
this.d.settings.left("artifacts").show).get("cards")==="1"}setCards(on){if(on!==this.cards)this.save(on)}get packs(){return this.d.win.document.querySelector(PAGE2)?this.d.win.document.querySelector(PACKS)?.
querySelectorAll(PACK).length??0:null}draw(place,after,tab2){const page=place?.querySelector(PAGE2.split(" ")[1]);if(!place||!after||tab2!=="artifacts"&&tab2!=="packs")return this.hide(place);if(!page)
return tab2==="packs"||!this.cards&&!this.failed?this.show(place,tab2==="packs"?"packs":"table"):void 0;if(tab2==="packs"){this.view?.remove();this.view=null;this.show(place,"packs");this.noPacks(after);
return}this.empty?.remove();if(this.cards||this.failed){this.close();place.removeAttribute("data-nlc-art");return}if(this.who!==this.d.hub.player){this.ui=null;this.gone.clear();this.flying=[];this.landed=
[];this.dialog?.close()}this.who=this.d.hub.player;if(!this.view){this.view=new ArtifactsView(this.d.win.document,this.acts,()=>this.d.hub.serverNow());this.since=Date.now()}if(this.view.root.previousElementSibling!==
after){after.after(this.view.root);const gap=this.d.win.getComputedStyle(place).rowGap;if(gap.endsWith("px"))this.view.root.style.setProperty("--gap",gap)}this.show(place,"table");if(this.view.inUse)return;
try{const rows2=this.rows();if(!rows2&&Date.now()-this.since>GIVE_UP_MS2)this.failed=true;else this.paint(rows2)}catch(e){console.warn("[Nexus Legacy Companion] The artifacts table could not be drawn,\
 so the game’s own page is shown.",e);this.failed=true}if(this.failed)this.draw(place,after,tab2)}get late(){const at3=this.d.win.document.querySelector("[data-nlc-art]");return at3?.getAttribute("d\
ata-nlc-art")==="table"&&!this.view?.root.isConnected&&!!at3.querySelector(PAGE2.split(" ")[1])}show(place,what){if(place.getAttribute("data-nlc-art")!==what)place.setAttribute("data-nlc-art",what)}close(){
this.dialog?.close();this.view?.remove();this.view=null;this.ui=null;this.visit=null}hide(place){place?.removeAttribute("data-nlc-art");this.close();this.empty?.remove();this.empty=null;this.failed=false}noPacks(after){
const doc2=this.d.win.document;if(!this.empty)this.since=Date.now();this.empty??=h(doc2,"div","nlc-t nlc-art",{},h(doc2,"p","t-panel none",{}));if(doc2.querySelector(PACKS)||this.d.hub.store.data("pac\
ks")!==0&&Date.now()-this.since<GIVE_UP_MS2)return this.empty.remove();if(!this.empty.isConnected)after.after(this.empty);const text=tr("You have no resource packs.");if(this.empty.textContent!==text)
this.empty.firstElementChild.textContent=text}names={name:(key2,sent2)=>this.game.text(`entities:artifacts.${key2}`,sent2),says:(key2,sent2)=>this.game.text(`entities:artifacts.${key2}_desc`,sent2),effect:(type2,resource)=>{
const key2=effectKey(type2,resource);return this.game.text(`artifacts:effects.${key2}`,key2.replace(/_/g," "))},planet:id3=>this.game.planetName(id3)||tr`Planet #${id3}`,own:id3=>this.game.planetName(
id3),inside:label2=>this.game.language()==="de"?label2:lower(label2)};hubName=id3=>this.game.marketHubs().find(x=>x.id===id3)?.name??"";flights(list5){const known2=readFlights(this.game.missions()?.list??
[],this.names,this.hubName);const now2=this.d.hub.serverNow();const idle2=new Set(list5.filter(a=>a.status==="inactive").map(a=>a.id));for(const[id3,f]of this.gone)if(known2.some(k2=>k2.ids.includes(id3))||
!idle2.has(id3)||(f.ends??0)<now2)this.gone.delete(id3);const same2=a=>b=>a.id===b.id&&a.state===b.state;const down=this.flying.filter(f=>!known2.some(same2(f)));this.flying=known2;if(down.length){this.
landed.push(...down);const over=()=>{this.landed=this.landed.filter(f=>!down.includes(f));this.d.redraw()};if(this.d.blocked())this.landed=[];else void this.game.readArtifacts().then(over,over)}const out2=new Set(
known2.flatMap(f=>f.ids));return[...this.landed.filter(f=>!f.ids.some(id3=>out2.has(id3))),...known2,...this.gone.values()]}list(){const raw2=this.game.artifacts();if(!raw2||!raw2.length&&!this.d.hub.
store.get("artifacts"))return null;const text=`${this.game.language()}:${this.game.hasTexts}`;if(this.was?.raw!==raw2||this.was.text!==text)this.was={raw:raw2,text,list:readArtifacts(raw2,this.names)};
return this.was.list}rows(){const all=this.list();return all&&rowsOf({all,flights:this.flights(all),canTranscend:this.game.unlocks("transcendent_artifacts")})}get fragments(){return this.game.player()?.
fragments??0}marks(){return this.d.hub.store.data("artMarks")??null}have(planet){const s=this.d.hub.store.data(`stock:planet:${planet}`);return s?Object.fromEntries(RES.map(r=>[r,stockAt(s,r,this.d.hub.
serverNow())??0])):null}choices(){if(!this.ui){const left=this.d.settings.left("artifacts");const sort=sortOf(left.sort,SORTS);this.ui={choice:this.visit?choiceOf(""):choiceOf(left.show),find:"",sort:sort?.
key??"",dir:sort?.dir??1,open:new Set,shut:new Set,marking:false,only:false}}return this.ui}paint(rows2){const{hub,settings}=this.d;const doc2=this.d.win.document;const ui=this.choices();if(rows2)Object.
assign(ui.choice,valid(ui.choice,rows2));const shut=settings.left("artifacts").shut??[];ui.shut=new Set(this.visit?.shut(shut,new Set(this.visit.shows.artifacts))??shut);const busy2=this.sending;const list5=this.
list()??[];const level=this.game.researchLevel("artifact_analysis")||(hub.store.data("research")?.study??0);const learnt=level>0||!hub.store.get("research");this.view.draw({rows:rows2,ui,names:this.names,
busy:busy2,fragments:this.fragments,slots:{used:list5.filter(a=>["active","activating","transcended"].includes(a.status)).length,of:hub.artifactSlots},study:{used:list5.filter(a=>a.status==="studying").
length,of:level},marks:this.marks(),noMarks:!this.marks()&&Date.now()-this.marksFrom>MARKS_MS,moves:this.game.planets().length>1,many:!!doc2.querySelector(MANY),noHub:this.game.lacks("market_access")?
tr("Needs the Market Access research"):"",notice:learnt?null:[this.game.text("artifacts:analysisRequired.title",tr("Artifact Analysis needed")),this.game.text("artifacts:analysisRequired.body",tr("Res\
earch Artifact Analysis to study the artifacts you find."))],have:p=>this.have(p),hubName:this.hubName})}save(cards=this.cards){const ui=this.ui;const was=this.d.settings.left("artifacts");if(ui&&this.
visit&&choiceText(ui.choice))this.visit.open=false;const q=new URLSearchParams(ui&&!this.visit?.open?choiceText(ui.choice):was.show);q.delete("cards");if(cards)q.set("cards","1");this.d.settings.leave(
"artifacts",{show:q.toString()||void 0,sort:ui?ui.sort?sortText({key:ui.sort,dir:ui.dir}):void 0:was.sort})}now(id3,state){return this.rows()?.find(r=>r.state===state&&r.ids.includes(id3))??null}best(r){
return pick(r,new Set(this.marks()?.marked))}acts={filter:()=>this.save(),redraw:()=>this.d.redraw(),section:s=>{const saved2=this.d.settings.left("artifacts").shut;if(!this.visit?.closes(s,saved2??[],
this.choices().shut))this.d.settings.leave("artifacts",{shut:flipSection(saved2,[],s)});this.d.redraw()},planet:id3=>void openPlanet(this.d.win,this.game,{id:id3,own:true},(text,bad)=>this.view?.tell(
text,bad)),study:r=>void this.act(`artifacts/${r.ids[0]}/study`),activate:r=>{const planet=r.art?.planet;if(planet)void this.act(`artifacts/${this.best(r)}/activate`,{planetId:planet},["planet"]).then(
ok=>{if(ok)this.view?.tell(tr`${r.name} is being activated`)})},stop:r=>{const id3=r.ids[0];if(r.state==="study")return void this.act(`artifacts/${id3}/cancel-study`);const send=()=>void this.act(`art\
ifacts/${id3}/deactivate`,void 0,["planet"]);const own=r.rarity==="transcended";if(r.state!=="on"&&(own||(r.ends??Infinity)-this.d.hub.serverNow()>NEARLY_MS))return send();this.ask(own?tr("Deactivate \
transcended artifact?"):tr("Destroy active artifact?"),[own?tr`${r.name} will stop providing its bonus. Reactivating it will take 12 hours.`:tr`${r.name} will stop providing its bonus and will be permanently destroyed. Its remaining duration will be lost.`],
own?tr("Deactivate"):tr("Destroy artifact"),true,()=>{if(this.now(id3,"on")||this.now(id3,"prep"))send();else this.view?.tell(CHANGED2(),true)})},transcend:r=>this.transcend(r),deliver:r=>this.deliver(
r),transfer:(r,planet)=>void this.transfer(r,planet),transferMany:()=>{const b=this.d.win.document.querySelector(MANY);if(b)pressIt(b)},discard:(r,all)=>{const ids2=all?r.ids:[this.best(r)];const what=`${tr(
TIER_NAMES2[r.art.tier])} ${r.name}`;this.ask(tr("Discard artifact?"),[ids2.length>1?tr`Permanently discard all ${full(ids2.length)} ${what} artifacts in this stack? Lower-rarity artifacts may be required for transcendence. This cannot be undone.`:
tr`Permanently discard ${what}? Lower-rarity artifacts may be required for transcendence. This cannot be undone.`],tr("Discard"),true,()=>{const still=this.now(ids2[0],"inv");if(still&&ids2.every(id3=>still.
ids.includes(id3)))void this.act("artifacts/discard",{artifactIds:ids2});else this.view?.tell(CHANGED2(),true)})},market:()=>void go(this.d.win,{path:"/market",state:{marketTab:"inventory"}}),marking:on=>{
const ui=this.choices();ui.marking=on;ui.only=false;if(on)this.readMarks();this.d.redraw()},mark:(r,n)=>{const m=this.marks();const x=m&&toMark(r,m,n);if(x)void this.mark(x.ids,x.marked)},markAll:ids2=>void this.
mark(ids2,true),clear:ids2=>void this.mark(ids2,false),recycling:()=>this.d.tab("recycling"),readMarks:()=>{this.readMarks();this.d.redraw()}};readMarks(){this.marksFrom=Date.now();this.d.win.setTimeout(
()=>{if(!this.marks())this.d.redraw()},MARKS_MS+100);if(this.game.may("artifacts/inventory-marks"))this.d.win.dispatchEvent(new this.d.win.Event(MARKS_CHANGED))}async mark(ids2,marked){if(!ids2.length)
return;await this.act("artifacts/inventory-marks",{kind:"artifact",marked,itemIds:ids2.slice(0,MOST_MARKS)},[],false);this.readMarks();if(ids2.length>MOST_MARKS)this.view?.tell(tr`The game takes ${MOST_MARKS} at a time. Press again for the rest.`)}async act(path,body,after=[],list5=true){
if(this.sending){this.view?.tell(tr("The last action is still on its way, so this one was not sent."),true);return false}const who=this.d.hub.player;const again=async()=>{if(this.d.hub.player!==who||this.
d.blocked())return;const here=this.game.planet();for(const w of after)if(w==="user"||here!==null)this.game.again(w,here??0);if(list5)await this.game.readArtifacts()};this.sending=true;this.path=path;this.
d.redraw();try{const r=await this.sender.send(path,body,()=>void again().then(()=>this.d.redraw()));if(r.ok||r.code!==NOT_SENT)await again();if(!r.ok)this.view?.tell(r.status>=500?tr(FAULT):r.message,
true);return r.ok}finally{this.sending=false;this.d.redraw()}}transcend(r){const a=r.art;const{state}=r;const id3=this.best(r);const same2=x=>JSON.stringify(x?.parts?.map(p=>p.a?.id));const{doc:doc2}=this;
this.ask(tr`Transcend ${a.name}?`,[tr("It becomes permanent. This can’t be undone, and it uses:"),h(doc2,"ul","",{},h(doc2,"li","",{},tr`${FRAGMENTS} of your ${full(this.fragments)} fragments`),...r.
parts.map(p=>h(doc2,"li","",{},`1 ${p.a.name} (${tr(TIER_NAMES2[p.tier])}, ${p.a.effect})`)))],tr("Transcend"),false,()=>{const now2=this.now(id3,state);const planet=a.planet??a.study??this.game.home();
if(!now2||!whole(now2,this.fragments)||same2(now2)!==same2(r)||!planet)return this.view?.tell(CHANGED2(),true);void this.act(`artifacts/${id3}/transcend`,{planetId:planet},["user"]).then(ok=>{if(ok)this.
view?.tell(tr`${a.name} is transcended`)})})}get doc(){return this.d.win.document}ask(title,says,yes,bad,then){const{doc:doc2}=this;this.dialog?.close();const who=this.d.hub.player;const d=new Dialog(
doc2,title,true);this.dialog=d;d.open(box=>box.append(h(doc2,"div","nlc-ask",{},...says.map(x=>typeof x==="string"?h(doc2,"p","",{},x):x),h(doc2,"footer","",{},h(doc2,"button","go q2",{click:()=>d.close()},
tr("Keep")),h(doc2,"button",bad?"go bad":"go",{click:e=>{if(e.detail>1)return;d.close();if(who===this.d.hub.player)then()}},yes)))))}async until(fn){for(const end=Date.now()+CARD_MS;;){const v=fn();if(v)
return v;if(Date.now()>end)return null;await new Promise(done=>{this.d.win.setTimeout(done,50)})}}async transfer(r,planet){const{doc:doc2}=this;for(const b2 of doc2.querySelectorAll(ARTIFACTS.reset))pressIt(
b2);const section2=r.state==="off"?ARTIFACTS.transcended:ARTIFACTS.spare;const cards=()=>cardsOf(doc2,section2,r.state==="wait"?null:r.art.key,this.names.planet(planet));const found2=await this.until(
()=>cards().length>0);const card2=found2&&cards().length===1?cards()[0]:null;const button=()=>cards()[0]?.querySelector(r.state==="wait"?WAITING.move:CARD.move);if(card2&&!button()){const head=card2.querySelector(
CARD.head);if(head)pressIt(head)}const b=card2&&await this.until(button);if(b)pressIt(b);else this.view?.tell(tr("The game’s Transfer was not found. Switch to Cards and use it there."),true)}refused(path,body){
if(!this.sending||path!==this.path||!asksFirst(body))return;if(path===DELIVER&&this.shot?.open)this.shot.wait();this.sender.wait()}deliver(r){const{doc:doc2,game}=this;const{win:win2,settings,hub,notes}=this.
d;const from=r.art.planet;const id3=this.best(r);this.dialog?.close();const d=new Dialog(doc2,tr("Deliver to a hub"),true);this.dialog=d;let n=1;let to=0;let cost=null;let fault="";let run=0;let typing=null;
const open2=()=>this.dialog===d&&d.isOpen;const hubs=()=>game.marketHubs();const probes=()=>game.shipAt(from,SHIP);const choose=h(doc2,"select","",{"aria-label":tr("Hub"),change:()=>{to=Number(choose.
value);settings.leave("artifacts",{hub:to});ask2()}});const count4=h(doc2,"input","",{type:"text",inputmode:"numeric",maxlength:5,"aria-label":tr("Probes"),input:()=>{count4.value=count4.value.replace(
/\D/g,"");n=Number(count4.value)||0;run++;cost=null;show();if(typing!==null)win2.clearTimeout(typing);typing=win2.setTimeout(()=>{typing=null;if(open2())ask2()},TYPING_MS)}});count4.value="1";const ships=h(
doc2,"small","",{});const time5=h(doc2,"dd","",{});const fuel=h(doc2,"dd","",{});const why2=h(doc2,"p","short",{role:"status"});const send=h(doc2,"button","go",{click:e=>{if(e.detail<2&&send.getAttribute(
"aria-disabled")!=="true")fly()}},tr("Send"));const reason=()=>{const slots2=slotsNow(hub.store.data("missions"),game.missions(),hub.serverNow());const p=probes();if(fault)return fault;if(slots2&&slots2.
used>=slots2.total)return tr("All fleet slots are in use.");if(p&&!p.n)return tr`${this.names.planet(from)} has no Probes.`;if(p&&n>p.n)return tr`${this.names.planet(from)} has ${full(p.n)} Probes.`;return cost&&
!cost.enough?tr`Not enough hydrogen: ${full(cost.fuel)} needed, ${full(cost.have)} here.`:""};const show=()=>{const p=probes();ships.textContent=p?tr`of ${full(p.n)}`:"";time5.textContent=cost?span(cost.
time):"–";fuel.textContent=cost?full(cost.fuel):"–";fuel.className=cost&&!cost.enough?"short":"";why2.textContent=reason();send.setAttribute("aria-disabled",String(!!why2.textContent||!cost||!p||n<
1||notes.resting))};const body=()=>({sourcePlanetId:from,ships:[{shipDefId:probes().id,quantity:n}]});const ask2=()=>{const mine=++run;const where=hubs().find(x=>x.id===to);cost=null;fault="";show();if(!where||
!probes()?.id||n<1||n>probes().n)return;void game.miningCost({...body(),targetSystemId:where.system,missionType:"artifact_deliver"}).then(x=>{if(mine!==run||!open2())return;if(!x.ok)fault=x.message;else
cost={fuel:Number(x.data?.fuelCost)||0,time:Number(x.data?.travelTime)||0,enough:x.data?.sufficient!==false,have:Number(x.data?.hydrogenAvailable)||0};show()})};const fly=()=>{const where=hubs().find(
x=>x.id===to);if(!where||!cost)return;if(!this.now(id3,"inv")){d.close();this.view?.tell(CHANGED2(),true);return}const shot=notes.start();if(!shot)return;const flight={id:-id3,state:"send",ids:[id3],to:where.
name,planet:null,ends:hub.serverNow()+cost.time*1e3};settings.leave("artifacts",{hub:to});const sent2=body();d.close();void this.fly({...sent2,hubId:to,artifactId:id3},r.name,from,flight,shot)};d.closed=
()=>{this.delivery=null;if(typing!==null)win2.clearTimeout(typing)};this.delivery=show;const row4=(name,...kids)=>[h(doc2,"dt","",{},name),h(doc2,"dd","",{},...kids)];d.open(box=>box.append(h(doc2,"di\
v","nlc-ask",{},h(doc2,"dl","",{},...row4(tr("Artifact"),`1 ${r.name}`),...row4(tr("From"),this.names.planet(from)),...row4(tr("Hub"),choose),...row4(tr("Probes"),count4," ",ships),h(doc2,"dt","",{},tr(
"Travel")),time5,h(doc2,"dt","",{},tr("Hydrogen")),fuel),why2,h(doc2,"footer","",{},h(doc2,"button","go q2",{click:()=>d.close()},tr("Close")),send))));show();void Promise.all([hubs().length?true:game.
readMarketHubs(),game.readShips(from)]).then(()=>{if(!open2())return;const list5=this.near(from);const kept2=settings.left("artifacts").hub;to=(list5.find(x=>x.id===kept2)??list5[0])?.id??0;choose.replaceChildren(
...list5.map(x=>h(doc2,"option","",{value:x.id,selected:x.id===to},x.name)));ask2();if(!list5.length||!probes()){fault=!list5.length?tr("The Market hubs could not be read."):tr("The ships on this plan\
et could not be read.");show()}})}near(from){const p=this.game.planets().find(x=>x.id===from);const far=x=>p?.x==null||p.y==null||x.x===null||x.y===null?Infinity:Math.hypot(x.x-p.x,x.y-p.y);return this.
game.marketHubs().sort((a,b)=>{const[x,y]=[far(a),far(b)];return x===y?0:x-y})}async fly(body,name,from,flight,shot){const who=this.d.hub.player;this.shot=shot;this.sending=true;this.path=DELIVER;this.
d.redraw();const answered=r=>{const unsure=!r.ok&&r.code!==NOT_SENT&&(!r.status||r.status>=500);if(r.ok)shot.ok(tr`${name} is on its way to ${flight.to}`);else shot.no(unsure&&r.status?tr(FAULT):r.message);
if(this.d.hub.player!==who||this.d.blocked()||!r.ok&&r.code===NOT_SENT)return;if(r.ok)this.gone.set(body.artifactId,flight);if(!r.ok&&r.code===OPEN)return;void Promise.all([this.game.readFleets(),this.
game.readShips(from),this.game.readArtifacts()]).then(()=>this.d.redraw());if(this.game.planet()===from)this.game.again("planet",from)};try{answered(await this.sender.send(DELIVER,body,answered))}finally{
this.sending=false;this.d.redraw()}}};var DELIVER2={form:".fleet-form",mission:'.fleet-form [data-hint="fleet:mission"]',cargo:".gift-cargo-section",head:".gift-cargo-section h3",grid:".gift-cargo-grid",group:".form-group",input:"input[ty\
pe=number]",apply:".gift-cargo-section .qol-tools button",ships:".ship-selection",tools:".fleet-selection-tools",room:".gift-cargo-section .cargo-capacity-label span",fuel:"[data-dispatch-metric=fuel]\
:not([data-unavailable])",send:".dispatch-btn"};var PICKUP={path:"/market",tab:"inventory",card:".market-hub-card",name:".market-hub-name",buttons:".market-hub-card-header button",form:".hub-pickup-mo\
dal",ship:".hub-pickup-ship-row",res:".hub-pickup-resource-row",input:"input[type=number]",foot:".spy-modal-footer",menu:".location-select-menu"};var shortOf=(need2,has4)=>Object.entries(need2).filter(([r,n])=>has4(r)<n).map(([r])=>r);function hubsFor(hubs,need2,at3){const wanted4=Object.keys(need2).filter(r=>need2[r]>0);const far=h2=>at3&&at3.
x!==null&&at3.y!==null&&h2.x!==null&&h2.y!==null?Math.hypot(h2.x-at3.x,h2.y-at3.y):Number.MAX_VALUE;return hubs.filter(h2=>wanted4.some(r=>(h2.has[cargoKey(r)]??0)>0)).map(h2=>({...h2,short:shortOf(need2,
r=>h2.has[cargoKey(r)]??0)})).sort((a,b)=>Number(a.short.length>0)-Number(b.short.length>0)||far(a)-far(b))}var CATS2={military:word("Military"),economy:word("Economy"),science:word("Science")};var CAT_LIST2=Object.values(CATS2);var TO_ADVANCE={1:4,2:4,3:5,4:5};var levelOf=t=>t&&(t.status==="completed"||t.level>=
1)?t.level:0;function needs(t,c,lab){const out2=[];for(const n of t.needs){if(n.type!=="research")continue;const had=c.research.techs.find(x=>x.key===n.key);out2.push({text:`${had?.name??gameName("res\
earch",n.key,words(n.key))}${n.level>1?` ${n.level}`:""}`,to:["research",n.key],met:levelOf(had)>=n.level})}if(!t.done&&lab<t.lab)out2.push({text:tr`Lab ${t.lab}`,to:["buildings","research_lab"],met:false});
if(!t.eraOpen)out2.push({text:tr`Era ${t.era}, ${eraCount(t,c)}`,met:false});return out2}function eraCount(t,c){const before=t.era-1;return tr`opened by ${TO_ADVANCE[before]??0} technologies of Era ${before}. You have ${c.
research.techs.filter(x=>x.era===before&&x.level>0).length}`}function locked2(t,c,lab,arc,list5){if(t.key==="ark")return[{text:tr("Alliance project")}];const why2=[];if(lab<t.lab)why2.push({text:tr`Needs Lab ${t.
lab}`,to:["buildings","research_lab"]});for(const n of list5)if(n.met===false&&n.to?.[0]==="research")why2.push({text:tr`Needs ${n.text}`,to:n.to});if(!t.eraOpen)why2.push({text:tr`Needs Era ${t.era}`,
more:tr`Era ${t.era} is ${eraCount(t,c)}`});if(arc)why2.push({text:tr("Lab is on the Arc")});return why2.length?why2:null}function researchPage(c){const lab=c.planet.buildings.find(b=>b.def.key==="res\
earch_lab");const level=lab?.level??0;const ends=upgradeEnds(lab,c.now);const upgrade=ends===null?"":ends===void 0?tr("The lab is upgrading"):tr`The lab is upgrading until ${until(ends,c.now)}`;const running2=c.
research.running.find(r=>r.planet===c.planet.id);const techs2=c.research.techs.filter(t=>!(t.key==="ark"&&c.research.arcHidden));const list5=techs2.map((t,i)=>({t,i})).sort((a,b)=>Number(b.t.eraOpen)-
Number(a.t.eraOpen)||a.t.lab-b.t.lab||a.i-b.i).map(x=>x.t);const rows2=[];for(const t of list5){const on=c.research.running.find(r2=>r2.id===t.id);if(on&&on.planet===c.planet.id)continue;const time5=t.
key==="ark"?t.time:Math.ceil(t.time*c.research.speed);const cat=CATS2[t.branch]??words(t.branch);const list6=needs(t,c,level);const why2=t.done||on?null:locked2(t,c,level,!!lab?.arc,list6);const effects=techParts(
t);const lines2=[...t.text?[said2(t.text)]:[],...effects.length?[{label:t.done?tr("Gives:"):t.maxLevel>1?tr`At level ${t.level+1} of ${t.maxLevel}:`:tr("Gives:"),parts:effects}]:[],...list6.length&&!t.
done?[{label:tr("Needs:"),parts:list6}]:[]];const effect=techEffect(t);const r={id:t.id,key:t.key,name:t.name,cat,group:cat,state:"ready",lines:lines2,words:plain([t.name,t.key,t.text,effect,...effects.
map(x=>x.text),tr(cat),t.category,tr`era ${t.era}`].join("\n")),era:t.era,level:t.done?[t.level]:[t.level,t.level+1],effect,cost:t.done?{}:t.cost,time:t.done?0:withFragments(time5,c.fragments.get(t.id)??
0,c.research.fragBonus,c.research.fragMult),lab:t.lab,labShort:!t.done&&level<t.lab,afford:!lacks(t.cost,c.have),startable:t.key!=="ark"&&!t.done&&!on&&t.eraOpen&&list6.every(n=>n.met!==false||n.to?.[0]===
"buildings")};const next=t.done?void 0:c.plan?.filter(([id3,to])=>id3===t.id&&to>t.level).sort((a,b)=>a[1]-b[1])[0];if(next)r.planned={level:next[1],entry:next[2]};if(c.hidden.has(t.id))r.state="hid";else if(t.
done)r.state="done";else if(on){r.state="on";r.why=tr("On");r.whyAt={id:on.planet,own:true,page:"research",name:on.planetName}}else if(why2){r.state="lock";r.why=why2[0].text;if(why2[0].to)r.whyTo=why2[0].
to;if(why2.length>1||why2[0].more)r.whyFull=why2.map(x=>x.more??x.text).join(". ")}else if(lacks(t.cost,c.have)){r.state="short";r.button={does:"bring",label:tr("Bring missing")}}else r.button={does:"\
start",label:tr("Research@do"),...upgrade||running2?{off:upgrade||tr`${running2.name} is running here`}:{}};rows2.push(r)}return{title:tr`${c.planet.name} Research`,cats:CAT_LIST2,groups:CAT_LIST2,rows:rows2,
cards:running2?[card(running2,c)]:[],facts:[{text:tr("Lab"),bold:String(level)},...upgrade?[{text:ends===void 0?tr("Lab upgrade, no new research"):tr`Lab upgrade until ${until(ends,c.now)}, no new research`,
bold:"",warn:true}]:[],{bold:tr`${techs2.filter(t=>t.done).length} of ${techs2.length}`,text:tr("finished"),after:true},...c.owned===null?[]:[{bold:full(c.owned),text:many(c.owned,"fragment","fragment\
s"),after:true}]]}}function card(r,c){const t=c.research.techs.find(x=>x.id===r.id);const hold2=r.status==="paused";const job=c.jobs?.alliance?c.jobs.jobs.find(j=>j.research===r.id):void 0;return{id:`\
r${r.id}`,name:r.name||(t?.name??""),label:tr`level ${(t?.level??0)+1}`,art:{kind:"research",key:r.key},active:true,starts:r.starts,ends:hold2?null:r.ends,pct:hold2?null:share(r.starts,r.ends,c.now),...hold2?
{paused:r.pause==="lab_upgrading"?tr("Paused while the lab is upgrading"):tr("Paused")}:{},...hold2?{}:helpOf(job,{research:r.id},upTo(r.starts,r.ends,c.now),c.minutes),cancel:{id:r.id,loses:tr(LOSES_10)}}}var CATS3={combat:word("Combat"),utility:word("Civil"),recon:word("Recon"),special:word("Special")};var SIZES={small:word("Light Ships"),medium:word("Medium Ships"),large:word("Heavy Ships"),capital:word(
"Capital Ships")};var sizeAt=s=>Object.keys(SIZES).indexOf(s.size);var LIGHT_YARD=word("Planetary Shipyard");var HEAVY_YARD=word("Orbital Shipyard");function wanted2(typed2){const n=Math.floor(Number(
typed2??"1"));return n>=1&&n<=1e5?n:null}var times=(a,n)=>Object.fromEntries(Object.entries(a).map(([r,x])=>[r,x*n]));var paid=(s,have2)=>Math.min(1e5,...Object.entries(s.cost).filter(([,n])=>n>0).map(
([r,n])=>Math.floor(Math.floor(have2[r]??0)/n)));function dismantled(s,n,y){const back={};for(const[r,c]of Object.entries(s.cost)){const x=Math.floor(c*.5)*n;if(x)back[r]=x}return{back,seconds:scrapTime(
s.time,n,y.scrapSpeed[s.size==="large"?1:0])}}function upgrading2(c,heavy){const ends=upgradeEnds(c.planet.buildings.find(b=>b.def.key===(heavy?"orbital_dock":"p_shipyard")),c.now);if(ends===null)return null;
const at3=ends===void 0?"":until(ends,c.now);const yard=tr(heavy?HEAVY_YARD:LIGHT_YARD);return{until:at3,why:at3?tr`The ${yard} is upgrading until ${at3}`:tr`The ${yard} is upgrading`}}function orders(list5,yard,max,c){
const sorted3=[...list5].sort((a,b)=>Number(b.status!=="pending")-Number(a.status!=="pending"));let free2=null;const start=waits(c.now);return sorted3.map(o=>{const active=o.status!=="pending";const hold2=o.
status==="paused";const starts=active?o.starts:o.starts??free2;const of2=c.yard.ships.find(s=>s.key===o.key);const ship2=o.kind==="build"?of2:void 0;free2=o.ends??(ship2&&starts!==null&&!hold2?starts+
orderTime(ship2.time,o.quantity,c.yard.speed[yard===HEAVY_YARD?1:0])*1e3:null);const begun=start({active,hold:hold2,starts,ends:free2});const collect=readyShips(o,c.now);return{id:`s${o.id}`,name:o.name||
gameName("ships",o.key,words(o.key)),label:o.kind==="repair"?tr`repair ×${o.quantity.toLocaleString("en-US")}`:o.kind==="scrap"?tr`dismantle ×${o.quantity.toLocaleString("en-US")}`:`×${o.quantity.toLocaleString(
"en-US")}`,art:{kind:"shipyard",key:o.key},yard,yardMax:max,active,starts,ends:hold2?null:o.ends,pct:active&&!hold2?share(o.starts,o.ends,c.now):null,...hold2?{paused:tr("Paused")}:{},...collect?{collect}:
{},...hold2||o.kind==="scrap"?{}:{cancel:{id:o.id,...begun===null?{loses:tr(MAY_LOSE_10)}:begun?{loses:o.kind==="repair"?tr("You get 90% of the resources back for the repair. 10% are lost."):o.kind===
"build"&&o.quantity>1?tr("You get 90% of the resources back for ships that are not finished. 10% are lost. Finished ships stay."):tr("You get 90% of the resources back for ships that are not finished.\
 10% are lost.")}:of2?{back:times(o.kind==="repair"?of2.repair:of2.cost,o.quantity)}:{}}}}})}function damaged2(c){const y=c.yard;const lane=y.repairShips;const byShip=(lane.free>0||lane.busy)&&lane.queued<
lane.max;const yardFor=heavy=>y.repairOpen[heavy?1:0]&&!upgrading2(c,heavy);const rank=x=>{if(MAINTENANCE[x.key])return 0;const s=y.ships.find(d=>d.id===x.id||d.key===x.key);return s&&Object.keys(s.repair).
length&&(byShip||yardFor(s.size==="large"))?1:2};return(c.here?.ships??[]).filter(x=>x.damaged>0).sort((a,b)=>rank(a)-rank(b)).map(x=>{const s=y.ships.find(d=>d.id===x.id||d.key===x.key);const base={id:`\
d${x.id}`,name:x.name||(s?.name??gameName("ships",x.key,words(x.key))),label:many(x.damaged,"{0} damaged","{0} damaged@more",x.damaged.toLocaleString("en-US")),art:{kind:"shipyard",key:x.key},active:false,
hurt:true,starts:null,ends:null,pct:null};const chosen3=c.fixes?.get(x.id);const typed2=chosen3?.typed??String(x.damaged);const n=Math.min(x.damaged,Math.max(0,Math.floor(Number(typed2)||0)));const none2=n?
"":tr`Enter how many, from 1 to ${full(x.damaged)}`;const fix={ship:x.id,most:x.damaged,typed:typed2,quantity:n};const each=MAINTENANCE[x.key];if(each){const cost2={alloys:each*n};const off3=none2||(lacks(
cost2,c.have)?tr("Not enough resources"):"");return{...base,...n?{cost:cost2}:{},fix:{...fix,label:tr("Maintain"),method:"maintain",ways:[],...off3?{off:off3}:{}}}}if(!s||!Object.keys(s.repair).length)
return base;const heavy=s.size==="large";const upgrade=upgrading2(c,heavy);const yard=yardFor(heavy);const time5={shipyard:repairTime(s.time,n,y.repairSpeed[heavy?1:0]),repair_ship:repairShipTime(s.time,
n)};const ways=byShip?[...yard?[{method:"shipyard",label:tr`Shipyard, ${span(time5.shipyard)}`}]:[],{method:"repair_ship",label:tr`Repair Ship, ${span(time5.repair_ship)}`}]:[];const method=byShip&&(!yard||
chosen3?.method==="repair_ship")?"repair_ship":"shipyard";const cost=times(s.repair,n);const off2=none2||(method==="shipyard"&&!yard?upgrade?.why??tr("The shipyard is busy"):lacks(cost,c.have)?tr("Not\
 enough resources"):"");return{...base,...n?{cost}:{},...ways.length||!n?{}:{seconds:time5[method]},fix:{...fix,label:tr("Repair"),method,ways,...off2?{off:off2}:{}}}})}function details2(s,c,yardAt){const heavy=s.
size==="large";const before=(n,now2)=>n&&n!==now2?{tip:tr`${full(n)} before your bonuses`}:{};const nameOf3=key2=>c.yard.ships.find(x=>x.key===key2)?.name??c.planet.buildings.find(b=>b.def.key===key2)?.
def.name??gameName("ships",key2,words(key2));const facts=[...s.shield?[{text:tr`${full(s.shield)} shield`,...before(s.base.shield,s.shield)}]:[],...s.weapon?[{text:tr`${tr(s.weapon)} weapon`}]:[],...s.
armor?[{text:tr`${tr(s.armor)} armor`}]:[],...s.hold?[{text:tr`${full(s.hold)} mining cargo`}]:[]];const first2=facts[0];if(first2)first2.text=first2.text[0].toUpperCase()+first2.text.slice(1);const rapid=Object.
entries(RAPID[s.key]??{});const list5=s.open||s.size==="capital"?[]:[...s.yardLevel?[{text:`${tr(heavy?HEAVY_YARD:LIGHT_YARD)} ${s.yardLevel}`,to:["buildings",heavy?"orbital_dock":"p_shipyard"],met:s.
yardMet&&yardAt>=s.yardLevel}]:[],...techs(s).map(t=>({...t,met:s.researchMet}))];return[...s.text?[said2(s.text)]:[],...facts.length?[{parts:facts}]:[],...rapid.length?[{label:tr("Rapid fire:"),parts:rapid.
map(([k2,n])=>({text:`${nameOf3(k2)} ×${n}`}))}]:[],...s.mines.length?[{label:tr("Mines per cycle:"),parts:s.mines.map(m=>({text:`${tr(FIELDS[m.field]??m.field)} ${full(m.n)}`,...before(m.base,m.n)}))}]:
[],...s.key==="excavator"?[said2(tr("+20% mining yield for its whole fleet"))]:[],...list5.length?[{label:tr("Needs:"),parts:list5}]:[]]}var calls=name=>spoken()==="en"?words(name):name;var techs=s=>{
const keys=s.needs.filter(n=>n.type==="research");return keys.length?keys.map((n,i)=>({text:s.needNames[i]?calls(s.needNames[i]):gameName("research",n.key,words(n.key)),to:["research",n.key]})):s.needNames.
map(n=>({text:calls(n)}))};function row3(s,c){const y=c.yard;const heavy=s.size==="large";const capital=s.size==="capital";const mine=c.here?.ships.find(x=>x.id===s.id||x.key===s.key);const here=mine?.
quantity??0;const{free:free2,population}=c.planet;const money=paid(s,c.have);const crewed=people2=>s.crew>0?Math.floor(people2/s.crew):Infinity;const most=Math.max(0,Math.min(money,crewed(free2)||crewed(
population)));const queue3=heavy?y.heavy:y.light;const upgrade=capital?null:upgrading2(c,heavy);const yardLevel=c.planet.buildings.find(b=>b.def.key===(heavy?"orbital_dock":"p_shipyard"))?.level??0;const count4=wanted2(
c.wanted?.get(s.id))??1;const lines2=details2(s,c,yardLevel);const cat=CATS3[s.group]??words(s.group);const group=SIZES[s.size]??words(s.size);const r={id:s.id,key:s.key,name:s.name,cat,group,state:"r\
eady",lines:lines2,words:plain(s.name),level:[0],effect:"",cost:s.cost,time:capital?0:orderTime(s.time,1,y.speed[heavy?1:0]),ship:{here,damaged:mine?.damaged??0,hp:s.hp,shield:s.shield,attack:s.attack,
speed:s.speed,cargo:s.cargo,crew:s.crew,most,free:free2,people:population,capital,open:s.open&&!capital,heavy,scrap:here>0&&!capital&&yardLevel>=s.yardLevel&&queue3.length<y.max,count:count4,wait:capital?
0:orderTime(s.time,count4,y.speed[heavy?1:0]),base:s.base}};if(c.hidden.has(s.id))r.state="hid";else if(capital){r.state="moon";r.why=tr("Moon Dockyard")}else if(!s.open){r.state="lock";const why2=[...s.
yardMet?[]:[tr`Needs ${s.yardName||tr(heavy?HEAVY_YARD:LIGHT_YARD)} ${s.yardLevel}`],...s.researchMet?[]:s.needNames.map(n=>tr`Needs ${calls(n)}`)];r.why=why2[0]??tr("Requirements not met");const to=!s.
yardMet?["buildings",heavy?"orbital_dock":"p_shipyard"]:techs(s)[0]?.to;if(why2.length&&to)r.whyTo=to;if(why2.length)r.whyFull=why2.join(". ")}else if(money>=1&&s.crew>population){r.state="short";r.why=
tr("Not enough workers")}else if(money<(Math.floor(Number(c.wanted?.get(s.id)??1))||1)){if(money<1)r.state="short";r.button={does:"bring",label:tr("Bring"),tip:tr("Bring what is missing for this many")}}else if(upgrade)
r.button={does:"build",label:tr("Build"),off:upgrade.why};else r.button=queue3.length>=y.max?{does:"build",label:tr("Full"),off:tr`${queue3.length} of ${y.max} in the queue`}:{does:"build",label:tr("B\
uild")};return r}function shipyardPage(c){const y=c.yard;const list5=[...y.ships].sort((a,b)=>sizeAt(a)-sizeAt(b)||a.order-b.order||a.yardLevel-b.yardLevel||a.id-b.id);const level=key2=>c.planet.buildings.
find(b=>b.def.key===key2)?.level??0;const ups=heavy=>{const u=upgrading2(c,heavy);return u?[{text:heavy?u.until?tr`Upgrade until ${u.until}, no new heavy ships`:tr("Upgrade, no new heavy ships"):u.until?
tr`Upgrade until ${u.until}, no new light or medium ships`:tr("Upgrade, no new light or medium ships"),bold:"",warn:true}]:[]};return{title:tr`${c.planet.name} Shipyard`,cats:["Combat","Civil","Recon",
"Special"],groups:Object.values(SIZES),rows:list5.map(s=>row3(s,c)),cards:[...orders(y.light,LIGHT_YARD,y.max,c),...orders(y.heavy,HEAVY_YARD,y.max,c),...orders(y.lane,word("Repair Ships"),y.repairShips.
max,c),...damaged2(c)],facts:[{text:tr("Planetary"),bold:String(level("p_shipyard"))},...ups(false),{text:tr("Orbital"),bold:String(level("orbital_dock"))},...ups(true),{bold:c.planet.free.toLocaleString(
"en-US"),text:tr("free workers"),after:true,warn:c.planet.free<=0}]}}var OVER=word("The storage has no room for this when it lands.");var BOX="t-in";var LABEL=word("Resources on their way");function drawComing(doc2,c,now2,img,link2){const amounts2=x=>c.cols.map(r=>h(doc2,
"td","",{},!!x[r]&&h(doc2,"span","r",{role:"img","aria-label":`${full(x[r])} ${inText(r)}`,"data-tip":`${full(x[r])} ${inText(r)}`},img(resArt(r),RES_NAMES[r]),short(x[r]))));const sum2=(cls,name,x,tip)=>h(
doc2,"tr",cls,{},h(doc2,"td","l",{},h(doc2,"span","",{"data-tip":tip},name)),h(doc2,"td","",{}),...amounts2(x),h(doc2,"td","",{}));return[h(doc2,"table","",{},h(doc2,"tbody","",{},...c.lines.map(l=>h(
doc2,"tr","",{"data-fleet":l.id},h(doc2,"td","l",{},h(doc2,"span","",{"data-tip":l.ships?many(l.ships,"{0} ship","{0} ships",full(l.ships)):void 0},l.what)),h(doc2,"td","l",{},h(doc2,"span","",{"data-\
tip":l.back?tr`From ${l.back}`:void 0},l.planet&&l.from?link2(l):l.from)),...amounts2(l.cargo),h(doc2,"td","",{},l.at!==null&&h(doc2,"span","",{"data-ends":l.at,"data-done":tr("Landing"),"data-tip":tr`Lands ${when(
l.at,now2)} server time`})))),c.total?sum2("sum",tr("Total"),c.total):"",c.over?sum2("over",tr("Over storage"),c.over,tr(OVER)):""))]}var PAGES=[["buildings",word("Buildings")],["research",word("Research")],["shipyard",word("Shipyard")]];var PLAN="plan";var TICKS={buildings:[],research:[["todo",word("Hide completed"),word("Hides res\
earch you have finished."),r=>r.level[1]!==void 0],["lab",word("Levelable"),word("Shows only research this planet has the lab level, era and earlier research for."),r=>!!r.startable&&!r.labShort],["pa\
y",word("Affordable"),word("Shows only research this planet has the resources for."),r=>!!r.startable&&!!r.afford],[PLAN,word("Plan"),word("Shows everything in your research plan, whatever its type or\
 era."),r=>!!r.planned]],shipyard:[["can",word("Available"),word("Shows only ships you can build on this planet."),r=>!!r.ship?.open],["here",word("Here"),word("Shows only ships that are on this plane\
t now."),r=>!!r.ship&&r.ship.here+r.ship.damaged>0]]};function filtered2(rows2,page,ui,planKnown){const find2=plain(ui.find).trim();const ticks=TICKS[page].filter(([id3])=>ui.on.has(id3)&&(id3!==PLAN||
planKnown));return rows2.filter(r=>(find2?r.words.includes(find2):ui.cat==="All"||r.cat===ui.cat)&&(page!=="research"||!ui.era||r.era===ui.era)&&ticks.every(([,,,ok])=>ok(r)))}var REPAIRS=3;var SHUT2=[
word("Completed"),word("Hidden")];var newUi=(f={},shut=SHUT2,sort=null)=>({cat:f.cat??"All",era:f.era??0,on:new Set(f.on),fixes:new Map,find:"",sort:sort?.key??"",dir:sort?.dir??1,open:new Set,all:false,
shut:new Set(shut),amounts:new Map,fragments:new Map,tab:f.tab??""});var costs=width=>["ore","silicates","hydrogen","alloys"].map(r=>({name:RES_NAMES[r],key:`c:${r}`,width,res:r}));var COLS3={buildings:[
{name:word("Building"),key:"name",width:216,left:true},{name:word("Level"),key:"level",width:66,left:true},{name:word("Effect"),key:"fx",width:176,left:true},{name:word("Energy"),key:"energy",width:66},
...costs(72),{name:word("Time"),key:"time",width:76},{name:word("ROI"),key:"roi",width:78,tip:word("Return on investment: how many days until the extra output has paid for the upgrade. Uses your resou\
rce values configured")},{name:"",key:"act",width:150}],research:[{name:word("Research"),key:"name",width:204,left:true},{name:word("Level"),key:"level",width:56,left:true},{name:word("Effect"),key:"f\
x",width:180,left:true},{name:word("Lab"),key:"lab",width:42},...costs(68),{name:word("Rare"),key:"rare",width:148},{name:word("Time"),key:"time",width:78},{name:"",key:"act",width:150}],shipyard:[{name:word(
"Ship"),key:"name",width:187,left:true},{name:word("Here"),key:"here",width:60},{name:word("HP"),key:"hp",width:59},{name:word("Attack"),key:"attack",width:59},{name:word("Speed"),key:"speed",width:52},
{name:word("Cargo"),key:"cargo",width:59},...costs(54),{name:word("Rare"),key:"rare",width:138},{name:word("Crew"),key:"crew",width:52},{name:word("Time"),key:"time",width:71},{name:"",key:"act",width:189}]};
var rares=c=>Object.entries(c).filter(([r])=>RARE.has(r));function sortValue(r,k2){if(k2==="name")return r.name;if(k2==="level")return r.level[0];if(k2==="fx")return r.perEnergy??r.effect;if(k2==="rar\
e")return rares(r.cost).reduce((n,[,x])=>n+x,0);if(k2.startsWith("c:"))return r.cost[k2.slice(2)]??0;if(k2==="time")return r.time;if(k2==="energy"||k2==="roi"||k2==="lab")return r[k2]??Infinity;return r.
ship?.[k2]??0}function sorted2(rows2,ui){if(!ui.sort)return rows2;const empty=v=>v===""||v===Infinity;return[...rows2].sort((a,b)=>{const x=sortValue(a,ui.sort);const y=sortValue(b,ui.sort);if(empty(x)||
empty(y))return Number(empty(x))-Number(empty(y));if(typeof x!==typeof y)return typeof x==="number"?-1:1;return(typeof x==="string"?x.localeCompare(y):x-y)*ui.dir})}var View=class extends Sheet{act;have;cards=[];constructor(doc2,act,have2,now2){
super(doc2,now2,[["head","header","t-panel t-head"],["coming","section",BOX],["queue","section","t-queue"],["tools","div","t-panel t-tools"],["table","div","t-panel t-scroll"]]);this.act=act;this.have=
have2}draw(s){const{ui,model}=s;this.working=s.busy;this.at("coming").setAttribute("aria-label",tr(LABEL));this.at("queue").setAttribute("aria-label",tr("Queue"));this.part("head",[s.page,model?.title,
model?.facts],()=>{const art=h(this.doc,"div","t-art",{});art.style.backgroundImage=`url(${headArt(s.page)})`;const name=PAGES.find(([id3])=>id3===s.page)[1];return[art,h(this.doc,"h1","",{},model?.title??
tr(name)),h(this.doc,"div","t-facts",{},...(model?.facts??[]).map(f=>{if(!f.bold)return h(this.doc,"span","up",{},f.text);const b=h(this.doc,"b",f.warn?"w":"",{},f.bold);return f.after?h(this.doc,"spa\
n","",{},b,` ${f.text}`):h(this.doc,"span","",{},`${f.text} `,b)}))]});this.part("coming",s.coming,()=>s.coming?drawComing(this.doc,s.coming,this.now(),(src,alt)=>this.img(src,alt),l=>this.planet(`fro\
m:${l.id}`,l.from,()=>this.act.planet(l.planet))):[]);this.at("coming").hidden=!s.coming;this.cards=model?.cards??[];this.part("queue",[ui.all,this.cards.map(c=>({...c,pct:0})),s.planetType,s.busy,this.
cards.map(c=>c.cost?this.lacking(c.cost):0)],()=>this.queue(s));this.at("queue").hidden=!this.cards.length;this.part("tools",[s.page,s.mode,ui.find?"":ui.cat,ui.era,[...ui.on],ui.tab,s.tabs,s.artCards,
s.plan,model?.cats],()=>this.tools(s));const table=this.at("table");table.hidden=s.mode!=="table";if(s.mode==="table")this.part("table",[s.page,model?.rows.map(r=>r.ship?{...r,ship:{...r.ship,most:0}}:
r),model?1:0,ui.cat,ui.era,[...ui.on],s.plan,ui.find,ui.sort,ui.dir,[...ui.open],[...ui.shut],[...ui.fragments],s.fragments,s.canPlan,s.busy,model?.rows.map(r=>this.lacking(r.cost))],()=>this.table(s));
const layout=JSON.stringify([s.mode,s.coming&&[s.coming.lines.length,!!s.coming.over],ui.all,this.cards.map(c=>c.id),[...ui.open],[...ui.shut],[...table.querySelectorAll("tr")].map(r=>r.dataset.row??r.
className)]);this.placed(layout);this.tick()}lacking(c){const have2=this.have();return Object.entries(c).filter(([r,n])=>n>Math.floor(have2[r]??0)).map(([r])=>r).join()}amount(r,n,text){return h(this.
doc,"span",`rare${n>Math.floor(this.have()[r]??0)?" short":""}`,{"data-tip":`${full(n)} ${inText(r)}`,"data-res":r,"data-n":n},this.img(resArt(r),RES_NAMES[r]),text)}queue(s){const active=this.cards.filter(
c=>c.active).length;const yards=[...new Set(this.cards.map(c=>c.yard).filter(y=>!!y))];const card2=c=>this.card(c,s,active===1&&!c.yard);return[...yards.map(y=>h(this.doc,"section","yard",{},h(this.doc,
"h2","",{},tr`${tr(y)}, ${this.cards.filter(c=>c.yard===y).length} of ${this.cards.find(c=>c.yard===y).yardMax}`),...this.cards.filter(c=>c.yard===y).map(card2))),...this.cards.filter(c=>!c.yard&&!c.hurt).
map(card2),...this.repairs(s.ui).map(card2),...this.rest(s.ui)]}repairs(ui){const hurt=this.cards.filter(c=>c.hurt);return ui.all?hurt:hurt.slice(0,REPAIRS)}rest(ui){const more=this.cards.filter(c=>c.
hurt).length-REPAIRS;if(more<=0)return[];const b=this.button("q2 rest","repairs",ui.all?tr("Show fewer"):tr`Show ${more} more`,()=>this.act.repairs(!ui.all));b.setAttribute("aria-expanded",String(ui.all));
return[b]}card(c,s,wide){const{doc:doc2}=this;const now2=this.now();const time5=c.hurt?c.seconds?span(c.seconds):"":c.paused?c.paused:c.active?h(doc2,"span","",{"data-ends":c.ends??void 0}):c.starts!==
null&&c.ends!==null?span((c.ends-c.starts)/1e3):"";const at3=c.hurt||c.paused?"":c.active?c.ends===null?"":when(c.ends,now2):c.starts===null?tr("Waiting"):tr`Starts ${when(c.starts,now2)}`;return h(doc2,
"div",`q${c.hurt?" hurt":c.active?` now${wide?" wide":""}`:""}`,{"data-card":c.id},this.img(itemArt(c.art.kind,c.art.key,s.planetType),""),h(doc2,"div","",{},h(doc2,"strong","",{},c.name,h(doc2,"span",
"",{},c.label)),c.note&&h(doc2,"p","",{},c.note),c.cost&&h(doc2,"p","",{},...Object.entries(c.cost).map(([r,n])=>this.amount(r,n,full(n))))),h(doc2,"div","t",{},time5,at3&&h(doc2,"small","",{},at3)),h(
doc2,"div","act",{},!!c.collect&&this.button("",`collect:${c.id}`,tr`Collect ${full(c.collect)}`,()=>this.act.collect(c),s.busy),c.help&&this.button("",`help:${c.id}`,c.help.label,()=>this.act.help(c),
c.help.off??s.busy),...this.fixing(c),c.fix&&this.button("",`fix:${c.id}`,c.fix.label,()=>this.act.fix(c),c.fix.off??s.busy),c.cancel&&this.button("bad",`cancel:${c.id}`,tr("Cancel"),()=>this.act.cancel(
c),s.busy)),c.active&&c.starts!==null&&c.ends!==null&&h(doc2,"div","t-bar",{},h(doc2,"i","",{"data-from":c.starts,"data-to":c.ends})))}fixing(c){const{doc:doc2,act}=this;const f=c.fix;if(!f)return[];const input=f.
most>1?h(doc2,"input","",{type:"text",inputmode:"numeric",autocomplete:"off",maxlength:7,"data-k":`fixn:${c.id}`,"aria-label":tr`How many ${c.name} to repair`,input:()=>{act.fixing(c,{typed:input.value.
replace(/\D/g,"")})},focus:()=>input.select()}):null;if(input)input.value=f.typed;const way=(method,label2)=>h(doc2,"button","",{"aria-pressed":String(method===f.method),"data-k":`way:${c.id}:${method}`,
click:()=>act.fixing(c,{method})},label2);return[input,f.ways.length>0&&h(doc2,"div","t-seg",{role:"group","aria-label":tr("Repair at")},...f.ways.map(w=>way(w.method,w.label)))]}tools(s){const{doc:doc2,
act}=this;const{ui}=s;const pick2=cat=>()=>{ui.cat=cat;ui.find="";act.filter();if(s.mode==="tab")act.tab("");else act.redraw()};const cats=s.mode==="cards"||!s.model?null:h(doc2,"div","t-seg",{role:"g\
roup","aria-label":tr("Filter")},...["All",...s.model.cats].map(c=>h(doc2,"button","",{"aria-pressed":String(s.mode==="table"&&c===(ui.find?"All":ui.cat)),"data-k":`cat:${c}`,click:pick2(c)},tr(c))),...s.
tabs.map(([id3,name,n])=>h(doc2,"button","",{"aria-pressed":String(s.mode==="tab"&&id3===ui.tab),"data-k":`tab:${id3}`,click:()=>act.tab(id3)},name,n!=null&&h(doc2,"i","",{},String(n)))));const find2=this.
search(...s.page==="shipyard"?[tr("Ship name"),tr("Find by ship name")]:[tr("Name or effect"),tr("Find by name or effect")],ui.find,text=>{ui.find=text;act.redraw()});const table=s.mode==="table";const known2=TICKS[s.
page].filter(([id3])=>id3!==PLAN||s.plan);const ticks=table&&known2.length>0&&h(doc2,"div","ticks",{role:"group","aria-label":tr("More filters")},...known2.map(([id3,name,tip])=>h(doc2,"label","tick",
{"data-tip":tr(tip)},h(doc2,"input","",{type:"checkbox","data-k":`tick:${id3}`,checked:ui.on.has(id3),change:()=>this.check(ui,id3)}),tr(name))));const eras=table&&s.page==="research"&&h(doc2,"div","t\
-seg",{role:"group","aria-label":tr("Era")},...[0,1,2,3,4,5].map(e=>h(doc2,"button","",{"aria-pressed":String(e===ui.era),"data-k":`era:${e}`,click:()=>{ui.era=e;act.filter();act.redraw()}},e?`E${e}`:
tr("All eras"))));const two=s.page==="research";return[cats,!two&&ticks,!two&&table&&find2,h(doc2,"span","t-gap",{}),!(s.mode==="tab"&&ui.tab==="packs")&&h(doc2,"div","t-seg",{role:"group","aria-label":tr(
"View")},...[[word("Table"),false],[word("Cards"),true]].map(([name,cards])=>h(doc2,"button","",{"aria-pressed":String(cards===(s.mode==="cards"||s.mode==="tab"&&s.artCards)),"data-k":`view:${name}`,click:()=>act.
mode(cards)},tr(name)))),two&&table&&h(doc2,"div","t-more",{},eras,ticks,h(doc2,"span","t-gap",{}),find2)]}check(ui,id3){if(!ui.on.delete(id3)){if(id3===PLAN){ui.cat="All";ui.era=0;ui.find="";ui.on.clear()}
ui.on.add(id3)}this.act.filter();this.act.redraw()}table(s){const{doc:doc2}=this;const{ui,model}=s;if(!model)return[h(doc2,"p","none",{},tr("Loading"))];const cols=COLS3[s.page];const find2=ui.find.trim();
const rows2=sorted2(filtered2(model.rows,s.page,ui,s.plan),ui);const head=cols.map(c=>h(doc2,"th",c.left?"l":"",{scope:"col","aria-sort":ui.sort===c.key?ui.dir>0?"ascending":"descending":void 0},c.name?
h(doc2,"button","",{"data-k":`sort:${c.key}`,"aria-label":tr`Sort by ${tr(c.name)}`,"data-tip":c.tip?tr(c.tip):c.res&&tr(c.name),"data-link":c.tip?1:void 0,click:()=>this.sort(ui,c.key)},c.res?this.img(
resArt(c.res),tr(c.name)):tr(c.name),ui.sort===c.key&&(ui.dir>0?" ↑":" ↓")):h(doc2,"span","",{hidden:true},tr("Action"))));const body=h(doc2,"tbody","",{});const last=LAST3.map(([,name])=>name);const names=[
...new Set([...model.groups,...rows2.map(sectionOf).filter(n=>!last.includes(n)),...last])];for(const name of names){const list5=rows2.filter(r=>sectionOf(r)===name);if(!list5.length)continue;const shut=ui.
shut.has(name)&&!find2;body.append(h(doc2,"tr","group",{},h(doc2,"td","",{colspan:cols.length},h(doc2,"div","",{},h(doc2,"button","",{"data-k":`group:${name}`,"aria-expanded":String(!shut),click:()=>{
if(!find2)this.act.section(name)}},`${tr(name)} `,h(doc2,"span","",{},String(list5.length))),name==="Hidden"&&!shut&&this.button("q2 all","unhide-all",tr("Unhide all"),()=>this.act.unhideAll())))));if(!shut)
for(const r of list5)this.row(r,s,cols,body)}if(!rows2.length)body.append(h(doc2,"tr","",{},h(doc2,"td","none",{colspan:cols.length},tr("Nothing matches these filters."))));return[h(doc2,"table",s.page===
"shipyard"?"held tight":"held",{},h(doc2,"colgroup","",{},...cols.map(c=>{const e=h(doc2,"col","",{});e.style.width=`${c.width}px`;return e})),h(doc2,"thead","",{},h(doc2,"tr","",{},...head)),body)]}flip(set2,x){
if(!set2.delete(x))set2.add(x);this.act.redraw()}toggle(ui,id3){if(ui.open.has(id3))ui.fragments.delete(id3);this.flip(ui.open,id3)}sort(ui,key2){if(ui.sort!==key2){ui.sort=key2;ui.dir=1}else if(ui.dir>
0)ui.dir=-1;else{ui.sort="";ui.dir=1}this.act.filter();this.act.redraw()}row(r,s,cols,body){const{doc:doc2}=this;const open2=s.ui.open.has(r.id);body.append(h(doc2,"tr",`row${open2?" open":""}`,{"data\
-row":r.key,click:e=>{if(!e.target.closest("a,button,input,select,label"))this.toggle(s.ui,r.id)}},...cols.map(c=>h(doc2,"td",[c.left&&"l",c.key==="name"&&"name",c.key==="fx"&&"fx",c.key==="rare"&&"ra\
res"].filter(Boolean).join(" "),{},...this.cell(r,c,s)))));if(open2)body.append(h(doc2,"tr","more",{},h(doc2,"td","",{colspan:cols.length},h(doc2,"div","",{},h(doc2,"div","facts",{},...r.lines.map(l=>this.
line(l))),this.more(r,s)))))}line(l){const{doc:doc2}=this;return h(doc2,"p",l.warn?"hot":"",{},!!l.label&&h(doc2,"b","",{},l.label),!!l.label&&" ",...l.parts.flatMap((p,i)=>[i>0&&", ",p.met&&"✓ ",this.
piece(p)]))}piece(p){const{to}=p;const no2=p.met===false;if(to)return h(this.doc,"button",`to${no2?" no":""}`,{click:()=>this.act.openPage(...to)},p.text);return no2||p.tip?h(this.doc,"span",no2?"shor\
t":"",{"data-tip":p.tip},p.text):p.text}cell(r,c,s){const{doc:doc2}=this;const none2=()=>h(doc2,"span","dim",{},"–");const num9=(n,base)=>n?h(doc2,"span","",{"data-tip":base&&base!==n?tr`${full(base)} before your bonuses`:
void 0},n>=1e5?short(n):full(n)):none2();const times2=r.ship?.count??1;if(c.res){const n=(r.cost[c.res]??0)*times2;return[n?h(doc2,"span",n>Math.floor(this.have()[c.res]??0)?"short":"",{"data-tip":`${full(
n)} ${inText(c.res)}`,"data-res":c.res,"data-n":n},short(n)):none2()]}switch(c.key){case"name":return[h(doc2,"button","",{"data-k":`open:${r.id}`,"aria-expanded":String(s.ui.open.has(r.id)),click:()=>this.
toggle(s.ui,r.id)},r.name)];case"level":return[r.level[1]===void 0?h(doc2,"span","lv",{},String(r.level[0])):h(doc2,"span","lv",{},`${r.level[0]} → `,h(doc2,"b","",{},String(r.level[1])))];case"fx":
return[r.perEnergy!==void 0?h(doc2,"span",r.best?"best":"",{},tr`${few(r.perEnergy)} RSS per energy`):r.effect?h(doc2,"span","",{"data-tip":r.effect.length>27?r.effect:void 0},r.effect):none2()];case"\
energy":return[r.energy?h(doc2,"span",r.energy>0?"good":"",{},`${r.energy>0?"+":""}${full(r.energy)}`):none2()];case"lab":return[r.lab?h(doc2,"span",r.labShort?"short":"",{},String(r.lab)):none2()];case"\
roi":return[r.roi!==void 0?h(doc2,"span",r.best&&r.perEnergy===void 0?"best":"",{},`${few(r.roi)}${tr("d")}`):none2()];case"time":{const t=r.ship?.wait??r.time;return[t?span(t):none2()]}case"rare":{const l=rares(
r.cost);return l.length?l.map(([x,n])=>this.amount(x,n*times2,tiny(n*times2))):[none2()]}case"crew":{const n=(r.ship?.crew??0)*times2;const less2=n>(r.ship?.free??0);return[n?h(doc2,"span",less2?"shor\
t":"",{"data-tip":[n>=1e4&&tr`${full(n)} workers`,less2&&tr`${full(r.ship.free)} free workers`].filter(Boolean).join(", ")||void 0},n>=1e4?short(n):full(n)):none2()]}case"act":return this.action(r,s);default:
return[num9(r.ship?.[c.key],r.ship?.base[c.key])]}}action(r,s){const{doc:doc2}=this;if(r.state==="hid")return[this.button("q2",`unhide:${r.id}`,tr("Unhide"),()=>this.act.hide(r,false))];const b=r.button;
if(!b){if(!r.why)return[];const{whyTo,whyAt}=r;if(whyAt)return[h(doc2,"span","why",{"data-tip":r.why.length+whyAt.name.length>16?`${r.why} ${whyAt.name}`:void 0},r.why," ",this.planet(`at:${r.id}`,whyAt.
name,()=>this.act.planet(whyAt)))];const needs2=tr("Needs {0}");const before=needs2.split("{0}")[0];const lead=whyTo&&r.why.startsWith(before);return[h(doc2,"span","why",{"data-tip":r.whyFull??(r.why.
length>17?r.why:void 0)},...lead?mix(needs2,h(doc2,"button","to",{"data-k":`why:${r.id}`,click:()=>this.act.openPage(...whyTo)},r.why.slice(before.length))):[r.why])]}const go2=this.button(b.does==="b\
ring"?"need":"",`go:${r.id}`,b.label,()=>this.act.press(r),b.off??s.busy);if(b.tip)go2.dataset.tip=b.tip;if(!r.ship)return[go2];const{amounts:amounts2}=s.ui;const input=h(doc2,"input","",{type:"text",
inputmode:"numeric",autocomplete:"off",maxlength:6,"data-k":`n:${r.id}`,"aria-label":tr`How many ${r.name}`,value:"1",input:()=>{input.value=input.value.replace(/\D/g,"");amounts2.set(r.id,input.value);
this.act.want(r)},focus:()=>input.select(),keydown:e=>{if(e.key==="Enter"){e.preventDefault();go2.click()}}});input.value=amounts2.get(r.id)??"1";const most=this.button("q2",`max:${r.id}`,tr("Max"),()=>{
input.value=String(this.most(r));amounts2.set(r.id,input.value);this.act.want(r)},r.state==="short"&&tr("Not enough for one"));return[h(doc2,"div","buy",{},input,most,go2)]}most=r=>r.ship?.most??1;more(r,s){
const{doc:doc2,act}=this;const hid=r.state==="hid";const waits2=r.state==="ready"||r.state==="short"||r.state==="lock"||hid;const frag=s.page==="research"&&s.fragments>0&&(r.state==="ready"||r.state===
"short");const select=frag?h(doc2,"select","",{"data-k":`frag:${r.id}`,change:()=>{s.ui.fragments.set(r.id,Number(select.value));select.blur();act.redraw()}},...Array.from({length:s.fragments+1},(_,n)=>h(
doc2,"option","",{value:n,selected:n===(s.ui.fragments.get(r.id)??0)},String(n)))):null;return h(doc2,"nav","",{},select&&h(doc2,"label","frag",{},...mix(tr("Fragments {0}"),select)),this.button("q2",
`page:${r.id}`,tr("Open page"),()=>act.openPage(s.page,r.key)),!!r.one&&this.button("bad",`less:${r.id}`,tr("Demolish 1 level"),()=>act.demolish(r,false),s.busy),!!r.all&&s.canPlan&&this.button("bad",
`none:${r.id}`,tr("Demolish all levels"),()=>act.demolish(r,true),s.busy),s.page==="research"&&s.canPlan&&(r.planned?this.button("q2",`plan:${r.id}`,tr("Remove from plan"),()=>act.unplan(r),r.planned.
entry?s.busy:tr("Your plan is still loading")):waits2&&this.button("q2",`plan:${r.id}`,tr("Add to plan"),()=>act.plan(r),s.busy)),!!r.ship?.scrap&&this.button("bad",`scrap:${r.id}`,tr("Dismantle"),()=>act.
dismantle(r),s.busy),!hid&&r.state!=="on"&&r.group!==DAMAGED&&this.button("q2",`hide:${r.id}`,tr("Hide"),()=>act.hide(r,true)))}tipMore(t){const{doc:doc2}=this;const less2=t.dataset.res?Number(t.dataset.
n)-Math.floor(this.have()[t.dataset.res]??0):0;return[less2>0&&h(doc2,"b","",{},tr`${full(less2)} more needed`),...t.dataset.link?[" ",h(doc2,"button","",{click:()=>{this.hideTip();this.act.values()}},
tr("here")),"."]:[]]}};var GIVE_UP_MS3=12e3;var STYLE6="nlc-table-style";var ASK_MS=2e3;var REREAD_MS=6e3;var OWN_READ_MS=65e3;var LOST_STORAGE="STORAGE_OVERFLOW_CONFIRMATION_REQUIRED";var CHANGED3=word("The page changed in\
 the meantime, so nothing was sent.");var HOW_MANY=word("Enter how many, from 1 to 100,000.");var valuesOf=s=>({...DEFAULT_VALUES,...s.data.tables.values});var Tables=class{d;doc;game;sender;on=false;view=null;place=null;page=null;uis=new Map;visit=null;model=null;clock=null;since=0;sending=false;awaiting=null;shown=null;chosenFor=null;held=null;above=null;asked=false;dialog=null;answer=null;failed=null;arc=false;carried=false;art;pressing=false;opened=false;noData=false;constructor(d,game){
this.d=d;this.doc=d.win.document;this.game=game;this.sender=new Sender(d.win,game,path=>this.on&&!d.blocked()&&d.maySend(path));this.art=new ArtifactsTab({win:d.win,hub:d.hub,settings:d.settings,notes:d.
notes,blocked:()=>!this.on||d.blocked(),maySend:d.maySend,tab:id3=>this.acts.tab(id3),redraw:()=>this.draw()},game)}start(){if(this.on)return;this.on=true;addStyle(this.doc,STYLE6,PAGES_CSS+ARTIFACTS_CSS);
this.doc.addEventListener("click",this.follow,true)}stop(){if(!this.on)return;this.on=false;this.doc.removeEventListener("click",this.follow,true);this.unmount();this.endVisit();this.doc.getElementById(
STYLE6)?.remove()}follow=e=>{if(this.page&&e.target instanceof this.d.win.Element&&this.mode()==="cards"){const type2=typeButtons(this.doc,this.page).find(([,b])=>b.contains(e.target))?.[0];const ui=this.
ui(this.page);if(type2&&(type2!==ui.cat||ui.tab)){ui.cat=type2;ui.tab="";this.acts.filter()}}if(this.page!=="research"||!(e.target instanceof this.d.win.Element))return;const t=TABS.find(x=>e.target.closest(
x.selector));if(!t)return;const tab2=t.id==="economy"?"":t.id;if(t.id==="artifacts"&&!this.pressing)this.art.arrive(takeAsked("/research").visit);if(this.pressing)return;if(this.ui("research").tab===tab2)
return;this.ui("research").tab=tab2;this.acts.filter();this.draw()};apply(on){if(on){this.start();this.changed()}else this.stop()}get shows(){return this.view!==null}changed(){if(!this.on)return;if(this.
noData&&this.page===null&&this.failed&&this.build(this.failed))this.failed=null;this.check();this.draw()}check(){if(!this.on)return;const path=this.d.win.location.pathname.replace(/\/$/,"");if(this.visit&&
this.visit.path!==path)this.endVisit();const place=PLACES2.find(p=>p.page===path);const found2=place&&findRelied(this.doc,place);const at3=found2&&"ok"in found2?found2.ok:null;const page=at3&&this.d.hub.
player!==null?place.id:null;if(page!==this.failed)this.failed=null;if(!at3||!page||this.failed)return void this.unmount();if(at3===this.place&&this.view?.root.isConnected&&this.view.root.parentElement===
at3){if(at3.firstElementChild!==this.view.root)at3.prepend(this.view.root);if(this.art.late)this.draw();return}this.unmount();this.page=page;this.place=at3;const save=this.fromAddress();this.view=new View(
this.doc,this.acts,()=>this.have(),()=>this.d.hub.serverNow());this.view.most=r=>this.most(r);this.draw();if(this.view)at3.prepend(this.view.root);void this.game.ready().then(()=>this.draw());this.tick();
if(save&&this.view)this.acts.filter()}fromAddress(){let save=false;const asked2=takeAsked(this.d.win.location.pathname.replace(/\/$/,""));if(this.page&&asked2.visit?.shows.artifacts)this.art.arrive(asked2.
visit);else if(this.page&&asked2.visit){this.visit=asked2.visit;const{sort,dir}=this.ui(this.page);this.uis.set(this.page,newUi({},[],sort?{key:sort,dir}:null))}const{search}=this.d.win.location;const branch=new URLSearchParams(
search).get("branch");if(this.page==="research"){const ui=this.ui("research");const has4=id3=>TABS.some(t=>t.id===(id3==="packs"?"artifacts":id3)&&t.id!=="economy"&&"ok"in findRelied(this.doc,t));const left=this.
d.settings.data.tables.filters?.research?.tab??"";const{table}=asked2;ui.tab=has4(branch)?branch:!branch&&!table&&has4(left)?left:"";const came=this.d.win.performance.getEntriesByType("navigation")[0];
if(branch==="artifacts"&&left==="packs"&&!this.opened&&!asked2.visit&&came?.type==="reload"&&new URL(came.name).pathname==="/research")ui.tab=left;this.opened=true;if(ui.tab&&ui.tab!==branch)this.press(
ui.tab);save=(!!branch||table)&&ui.tab!==left}const type2=this.page&&this.d.settings.data.tables.cards?typeInAddress(this.page,search):null;if(type2)this.ui(this.page).cat=type2;return save}endVisit(){
const page=PLACES2.find(p=>p.page===this.visit?.path);if(page)this.uis.delete(page.id);this.visit=null}about(){const s=this.visit?.shows;return new Set(s&&this.model?this.model.rows.filter(r=>s.hurt&&
r.hurt||s.keys?.includes(r.key)||s.cat===r.cat&&!LAST3.some(([state])=>state===r.state)).map(sectionOf):[])}unmount(){if(this.clock!==null)this.d.win.clearTimeout(this.clock);this.clock=null;this.dialog?.
close();this.place?.removeAttribute("data-nlc-t");this.art.hide(this.place);this.view?.remove();this.view=null;this.place=null;this.page=null;this.model=null;this.shown=null;this.held=null;this.above=
null;this.asked=false;this.arc=false;this.carried=false;this.since=0}tick(){if(this.clock!==null)this.d.win.clearTimeout(this.clock);this.clock=null;if(!this.view)return;this.clock=this.d.win.setTimeout(
()=>{this.clock=null;if(this.doc.visibilityState==="visible")this.draw();this.tick()},1e3)}ui(p){let u=this.uis.get(p);const{filters,shut}=this.d.settings.data.tables;if(!u)this.uis.set(p,u=newUi(filters?.[p],
shut?.[p],sortOf(filters?.[p]?.sort,COLS3[p].filter(c=>c.name).map(c=>c.key))));return u}full(what){const{hub}=this.d;const x=hub.here===null?null:hub.store.data(`full:${what}:${hub.here}`)??null;return x&&
inTheirWords(what,x)}have(){const{hub}=this.d;const s=hub.store.data(`stock:planet:${hub.here}`);const out2={};if(!s)return out2;for(const r of RES){const n=stockAt(s,r,hub.serverNow());if(n!==void 0)
out2[r]=n}return out2}room(){return this.d.hub.store.data(`stock:planet:${this.d.hub.here}`)?.cap??{}}build(page){const m=this.make(page);if(m){for(const r of m.rows)if(r.button?.does==="bring")this.coming(
r)}return m}toBring(cost,n){const all=times(cost,n);const have2=this.have();const{logistics,hub}=this.d;const list5=!logistics.isOn||hub.here===null?[]:logistics.coming(hub.here);const lands=totalOf(list5??
[]);return{list:list5,bare:missing(all,have2),less:missing(all,Object.fromEntries(RES.map(r=>[r,(have2[r]??0)+(lands[r]??0)])))}}coming(r){const{less:less2,bare,list:list5}=this.toBring(r.cost,r.ship?.
count??1);const kinds2=Object.keys(bare);if(!list5?.length||!kinds2.length||!kinds2.some(k2=>list5.some(x=>x.cargo[k2])))return;const now2=this.d.hub.serverNow();const at3=enoughAt(list5,bare);if(!Object.
keys(less2).length)r.button={does:"bring",label:tr("On its way"),off:at3===null?tr("Everything missing is on its way"):tr`Lands ${until(at3,now2)}`};else r.button={...r.button,tip:tr`Still needed after what is on its way: ${and(
Object.entries(less2).map(([k2,x])=>`${full(x)} ${inText(k2)}`))}`}}make(page){const planet=this.full("planet");const shown=this.game.planet();if(!planet||shown!==null&&shown!==planet.id)return null;const{
hub,settings}=this.d;const t=settings.data.tables;const base={planet,have:this.have(),now:hub.serverNow(),minutes:settings.data.help.minutes};const jobs=hub.store.data("jobs")??null;const research2=this.
full("research");if(page==="buildings"){const elsewhere=new Map(hub.table.list("planet").filter(r=>r.id!==planet.id).flatMap(r=>(r.one??[]).map(k2=>[k2,{id:r.id,name:r.name}])));return buildingsPage({
...base,research:research2,jobs,values:valuesOf(settings),hidden:new Set(t.buildings[planet.id]),elsewhere})}if(page==="research")return research2&&researchPage({...base,research:research2,jobs,hidden:new Set(
t.research),fragments:this.ui("research").fragments,owned:this.game.player()?.fragments??null,plan:this.plan()});const yard=this.full("yard");return yard&&shipyardPage({...base,yard,here:this.full("fl\
eet"),hidden:new Set(t.ships),wanted:this.ui("shipyard").amounts,fixes:this.ui("shipyard").fixes})}plan(){return this.game.player()?.commandCenter?this.d.hub.store.data("plan")??null:null}numberPlan(){
if(this.page!=="research"||this.mode()!=="table")return;let ask2=false;for(const[id3,level,entry2]of this.plan()??[]){const k2=`${id3}:${level}`;if(entry2)this.numbered.delete(k2);else if(!this.numbered.
has(k2)){this.numbered.add(k2);ask2=true}}if(ask2)this.d.hub.readPlan()}numbered=new Set;mode(){if(this.d.settings.data.tables.cards)return"cards";return this.page==="research"&&this.ui("research").tab?
"tab":"table"}draw(){const{view,page}=this;if(!view||!page||!this.place)return;if(this.d.blocked())return;const planet=this.full("planet")?.id;const{player:who}=this.d.hub;const onGame=this.game.planet();
const last=this.chosenFor;if(this.shown&&(this.shown.planet!==planet||this.shown.player!==who||onGame!==null&&onGame!==planet))this.moved();else if(last&&planet!==void 0&&(last.planet!==planet||last.player!==
who))this.moved();else if(view.inUse)return;try{const a=this.awaiting;if(a&&(Date.now()>a.until||a.keys.every(k2=>(this.d.hub.store.get(k2)?.sentAt??0)>=a.since)))this.awaiting=null;this.numberPlan();
if(this.visit?.left(planet))this.endVisit();this.model=this.build(page);this.shown=this.model&&planet!==void 0?{page,planet,player:who}:null;if(this.shown)this.chosenFor=this.shown;const ui=this.ui(page);
const shut=this.d.settings.data.tables.shut?.[page]??SHUT2;ui.shut=new Set(this.visit?.shut(shut,this.about())??shut);ui.all=!!this.d.settings.data.tables.repairs;if(this.model&&ui.cat!=="All"&&!this.
model.cats.includes(ui.cat))ui.cat="All";if(this.model)this.hold(this.model,view.inHand);if(!this.model&&this.since&&Date.now()-this.since>ASK_MS)this.askOnce(page);if(this.model)this.since=0;else if(!this.
since)this.since=Date.now();else if(Date.now()-this.since>GIVE_UP_MS3){this.noData=true;this.failed=page;return this.unmount()}const player=this.game.player();const most=Math.min(5,player?.fragments??
0);const{fragments}=this.ui("research");for(const[id3,n]of fragments)if(n>most)fragments.delete(id3);const mode=this.mode();view.draw({page,model:this.model,planetType:this.full("planet")?.type??"",ui:this.
ui(page),mode,busy:this.sending||!!this.awaiting,tabs:page==="research"?this.tabs():[],artCards:this.ui(page).tab==="artifacts"&&this.art.cards,fragments:most,canPlan:!!player?.commandCenter,plan:!!this.
plan(),coming:this.model&&planet!==void 0?this.panel(page,planet,view.inHand):null});if(this.place.getAttribute("data-nlc-t")!==mode)this.place.setAttribute("data-nlc-t",mode);this.art.draw(this.place,
view.root,mode==="tab"?this.ui(page).tab:"");this.showArc(mode);if(mode==="cards")this.carry()}catch(e){console.warn("[Nexus Legacy Companion] The table could not be drawn, so the game’s own page is s\
hown.",e);this.noData=false;this.failed=page;this.unmount()}}tabs(){const all=TABS.slice(1).filter(t=>"ok"in findRelied(this.doc,t)).map(t=>[t.id,tr(t.id[0].toUpperCase()+t.id.slice(1))]);return all.some(
([id3])=>id3==="artifacts")?[...all,["packs",tr("Resource packs"),this.art.packs]]:all}refused(path,body){this.art.refused(path,body)}carry(){if(this.carried||!this.page||this.ui(this.page).tab)return;
const all=typeButtons(this.doc,this.page);if(!all.length)return;this.carried=true;const to=all.find(([name])=>name===this.ui(this.page).cat)?.[1];if(to&&!to.classList.contains("active"))pressIt(to)}showArc(mode){
if(this.page!=="research")return;if(mode!=="table"){this.arc=false;return}const research2=this.full("research");const want=!!research2&&!research2.arcHidden&&this.ui("research").cat==="Science";if(want===
this.arc||!research2)return;if(want&&!this.game.may("research/arc"))return;this.arc=want;const f=findRelied(this.doc,want?ARC:TABS[0]);if("ok"in f)pressIt(f.ok)}moved(){const was=this.shown??this.chosenFor;
if(was&&was.player!==this.d.hub.player){this.visit=null;this.uis.clear();this.numbered.clear();this.fromAddress()}this.dialog?.close();this.shown=null;this.chosenFor=null;this.held=null;this.awaiting=
null;this.asked=false;for(const u of this.uis.values()){u.open.clear();u.amounts.clear();u.fixes.clear();u.fragments.clear()}}same(at3){const game=this.game.planet();return!!at3&&at3.page===this.page&&
at3.planet===this.full("planet")?.id&&(game===null||game===at3.planet)&&at3.player===this.d.hub.player}panel(page,planet,inHand){const{logistics}=this.d;const next=logistics.panel("planet",planet);const key2=`${page}\
:${planet}:${this.d.hub.player}`;const rows2=c=>c?c.lines.length+Number(!!c.total)+Number(!!c.over):0;const was=this.above?.key===key2?this.above:null;if(logistics.isOn&&inHand&&was&&rows2(was.c)!==rows2(
next))return was.c;this.above=logistics.isOn&&logistics.coming(planet)?{key:key2,c:next}:null;return next}hold(m,inHand){const{store,here}=this.d.hub;const from=JSON.stringify([...["full:planet","full\
:yard","full:fleet","full:research","stock:planet"].map(k2=>store.get(`${k2}:${here}`)?.sentAt),this.d.settings.data.tables]);if(inHand&&this.held?.from===from){for(const r of m.rows){const was=this.held.
rows.get(r.id);if(!was){this.held.rows.set(r.id,{...r});continue}r.state=was.state;for(const k2 of["button","why","whyFull","whyTo","whyAt","afford","best"]){if(was[k2]===void 0)delete r[k2];else Object.
assign(r,{[k2]:was[k2]})}}}else this.held={from,rows:new Map(m.rows.map(r=>[r.id,{...r}]))}}askOnce(page){const planet=this.game.planet()??this.d.hub.here;if(this.asked||planet===null)return;this.asked=
true;const want=this.full("planet")?.id===planet?[]:["planet"];if(page!=="buildings"&&!this.full(page==="research"?"research":"yard"))want.push(...page==="research"?["research"]:["yard","fleet"]);this.
readAgain(want,planet)}readAgain(what,planet){let own=false;for(const w of what)if(!this.game.again(w,planet)&&(w==="planet"||w==="yard"||w==="fleet"||w==="research")){this.d.hub.readHere(w);own=true}
return own}refresh(at3,what){if(!this.on||(this.game.planet()??this.d.hub.here)!==at3.planet||this.d.hub.player!==at3.player)return;const main=at3.page==="buildings"?"planet":at3.page==="shipyard"?"ya\
rd":"research";const keys=what.includes(main)?[`full:${main}:${at3.planet}`]:what.includes("jobs")?["jobs"]:[];const since=Date.now();const own=this.readAgain(what,at3.planet);if(keys.length)this.awaiting=
{keys,since,until:since+(own?OWN_READ_MS:REREAD_MS)}}press(id3){const t=TABS.find(x=>x.id===(id3==="packs"?"artifacts":id3));const f=t&&findRelied(this.doc,t);if(!f||!("ok"in f))return;this.pressing=true;
try{pressIt(f.ok)}finally{this.pressing=false}}acts={mode:cards=>{this.carried=false;const own=this.page==="research"&&this.ui("research").tab==="artifacts";if(own)this.art.setCards(cards);if(!own||!cards)
this.d.settings.change(d=>{d.tables.cards=cards});this.draw()},tab:id3=>{const ui=this.ui("research");ui.tab=id3;this.acts.filter();this.press(id3||"economy");this.draw()},want:r=>{this.held?.rows.delete(
r.id);this.draw()},fixing:(c,f)=>{const{fixes}=this.ui("shipyard");fixes.set(c.fix.ship,{...fixes.get(c.fix.ship),...f});this.draw()},filter:()=>{const p=this.page;const u=this.ui(p);const{visit}=this;
if(visit&&(u.cat!=="All"||u.era||u.on.size))visit.open=false;const f={...u.cat!=="All"?{cat:u.cat}:{},...u.era?{era:u.era}:{},...u.on.size?{on:[...u.on]}:{},...u.sort?{sort:sortText({key:u.sort,dir:u.
dir})}:{},...u.tab?{tab:u.tab}:{}};this.d.settings.change(({tables:t})=>{const{[p]:was,...rest}=t.filters??{};const{cat,era,on,sort:_,tab:__,...others2}=was??{};const later=visit?.open?{...others2,...cat?
{cat}:{},...era?{era}:{},...on?{on}:{}}:others2;const next=Object.keys({...later,...f}).length?{...rest,[p]:{...later,...f}}:rest;if(Object.keys(next).length)t.filters=next;else delete t.filters})},press:r=>{
const does=r.button?.does;if(does==="bring")return this.bring(r);if(does==="build")return this.buildShips(r);if(does==="repair")return void this.act(p=>`buildings/planets/${p}/buildings/${r.own}/repai\
r`,void 0,["planet","summary"]);if(does!=="start")return;if(this.page==="buildings")void this.act(p=>`buildings/planets/${p}/buildings/${r.id}/upgrade`,{targetLevel:r.level[1]},["planet","research","s\
ummary","jobs"]);else{const ui=this.ui("research");const n=Math.min(ui.open.has(r.id)&&ui.fragments.get(r.id)||0,this.game.player()?.fragments??0);void this.act(()=>`research/${r.id}/start`,p=>({planetId:p,
...n>0?{useFragments:n}:{}}),["research","planet","summary","user","jobs"]).then(ok=>{if(ok)this.ui("research").fragments.delete(r.id)})}},cancel:old=>{const c=this.fresh(old);const{loses,also,back}=c.
cancel;const says=[...loses?[loses,also?tr`${also}, with a full refund.`:""]:[],...this.over(back??{},true)].filter(Boolean);if(says.length)this.sure(c,says,()=>void this.cancel(c));else void this.cancel(
c)},collect:c=>void this.act(p=>`planets/${p}/shipyard/claim/${c.cancel?.id??Number(c.id.slice(1))}`,void 0,["yard","fleet","summary"]),help:c=>void this.act(()=>"ally-help/requests",p=>c.help.building?
{kind:"building",planetId:p,buildingDefId:c.help.building}:{kind:"research",researchDefId:c.help.research},["jobs"]),fix:c=>{const f=c.fix;const body={shipDefId:f.ship,quantity:f.quantity};const done=ok=>{
if(ok)this.ui("shipyard").fixes.delete(f.ship)};if(f.method==="maintain")void this.act(p=>`planets/${p}/maintenance-repair`,body,["fleet","yard","planet"]).then(done);else void this.act(p=>`planets/${p}\
/shipyard/repair`,{...body,method:f.method},["yard","fleet","planet","summary"]).then(done)},openPage:(page,key2)=>void go(this.d.win,{path:`/${page}/${encodeURIComponent(key2)}`}),planet:p=>void openPlanet(
this.d.win,this.game,p,(text,bad)=>this.view?.tell(text,bad)),demolish:(r,all)=>{const x=all?r.all:r.one;const name=all?tr`Demolish all ${r.level.length>1?r.level[1]-1:r.level[0]} levels of ${r.name}?`:
tr`Demolish 1 level of ${r.name}?`;this.ask(name,[this.back(x.back),tr`It takes ${span(x.time)} and can’t be stopped once it starts.`,...this.over(x.back)],tr("Demolish"),()=>void this.act(p=>`build\
ings/planets/${p}/buildings/${r.id}/demolish`,{targetLevel:x.target},["planet","summary"]))},dismantle:r=>this.dismantle(r),plan:r=>void this.act(()=>"command-center/research-plan",{researchDefId:r.id,
targetLevel:r.level[1]??r.level[0]},[]).then(ok=>{if(ok)this.view?.tell(tr`${r.name} is on your research plan.`)}),unplan:r=>{const{level,entry:entry2}=r.planned;void this.act(()=>`command-center/rese\
arch-plan/${entry2}`,void 0,[],x=>{if(x.code!==NOT_SENT)this.d.hub.readPlan();return false}).then(ok=>{if(!ok)return;const left=this.plan()?.filter(([id3,to])=>id3===r.id&&to>level).map(x=>x[1])??[];this.
view?.tell(left.length?tr`${r.name} level ${level} is off your research plan. Level ${left.sort((a,b)=>a-b).join(tr(" and "))} is still on it.`:tr`${r.name} is off your research plan.`)})},section:name=>{
const p=this.page;if(this.visit?.closes(name,this.d.settings.data.tables.shut?.[p]??SHUT2,this.ui(p).shut))return this.draw();this.d.settings.change(({tables:t})=>{const{[p]:_,...rest}=t.shut??{};const shut=flipSection(
t.shut?.[p],SHUT2,name);const next=shut?{...rest,[p]:shut}:rest;if(Object.keys(next).length)t.shut=next;else delete t.shut});this.draw()},repairs:all=>{this.d.settings.change(({tables:t})=>{if(all)t.repairs=
true;else delete t.repairs});this.draw()},hide:(r,on)=>{const planet=String(this.d.hub.here);this.ui(this.page).open.delete(r.id);this.ui(this.page).fragments.delete(r.id);this.d.settings.change(d=>{const t=d.
tables;const flip=(l=[])=>on?[...new Set([...l,r.id])]:l.filter(x=>x!==r.id);if(this.page==="buildings"){const l=flip(t.buildings[planet]);if(l.length)t.buildings[planet]=l;else delete t.buildings[planet]}else if(this.
page==="research")t.research=flip(t.research);else t.ships=flip(t.ships)});this.draw()},unhideAll:()=>{const planet=String(this.d.hub.here);this.d.settings.change(({tables:t})=>{if(this.page==="buildi\
ngs")delete t.buildings[planet];else if(this.page==="research")t.research=[];else t.ships=[]});this.draw()},values:()=>this.d.openValues(),redraw:()=>this.draw()};async act(path,body,after,refused2){const at3=this.
shown;if(this.sending||this.awaiting){this.view?.tell(tr("The last action is still on its way, so this one was not sent."),true);return false}if(!at3||!this.same(at3)){this.view?.tell(tr(CHANGED3),true);
return false}const{planet}=at3;this.sending=true;this.draw();const r=await this.sender.send(path(planet),typeof body==="function"?body(planet):body,()=>{this.refresh(at3,after);this.draw()});this.sending=
false;if(!this.on)return r.ok;if(r.ok||r.code!==NOT_SENT)this.refresh(at3,after.filter(w=>r.ok||w!=="user"));if(!r.ok&&this.same(at3)&&refused2?.(r)){this.draw();return false}if(!r.ok)this.view?.tell(
r.message,true);this.draw();return r.ok}fresh(c){return this.build(this.page)?.cards.find(x=>x.id===c.id&&x.cancel)??c}sure(c,says,then){this.ask(tr`Cancel ${c.name}, ${c.label}?`,says,tr("Cancel it"),
()=>{const now2=this.fresh(c);if(now2.cancel.loses&&now2.cancel.loses!==c.cancel.loses)return this.sure(now2,[now2.cancel.loses,...says.filter(x=>x!==c.cancel.loses)],then);then()})}async cancel(c,sure=false){
const{id:id3}=c.cancel;if(this.page==="research")return void await this.act(()=>`research/${id3}/cancel`,void 0,["research","planet","summary","jobs"]);if(this.page==="shipyard")return void await this.
act(p=>`planets/${p}/shipyard/cancel/${id3}`,void 0,["yard","fleet","planet","summary"]);await this.act(p=>`buildings/planets/${p}/buildings/${id3}/cancel`,{confirmStorageOverflow:sure},["planet","sum\
mary","jobs"],r=>{if(sure||r.code!==LOST_STORAGE)return false;const lost2=Object.entries(r.data?.lost??{}).flatMap(([k2,n])=>{const x=resOf(k2);return x&&Number(n)>0?[`${full(Number(n))} ${inText(x)}`]:
[]});const{loses,also}=c.cancel;this.sure(c,[!loses&&also?`${also}.`:"",lost2.length?tr`Your storage can’t hold everything you get back. You lose ${and(lost2)}.`:tr("Your storage can’t hold everythi\
ng you get back.")].filter(Boolean),()=>void this.cancel(c,true));return true})}most(r){const page=this.build("shipyard");return page?.rows.find(x=>x.id===r.id)?.ship?.most??r.ship?.most??0}buildShips(old){
const r=this.build("shipyard")?.rows.find(x=>x.id===old.id);const s=r?.ship;if(!r||!s)return;const{amounts:amounts2}=this.ui("shipyard");const typed2=amounts2.get(r.id);const at3=this.shown;const n=wanted2(
typed2);if(n===null)return this.view?.tell(tr(HOW_MANY),true);const less2=missing(times(r.cost,n),this.have());if(Object.keys(less2).length)return this.view?.tell(tr`Not enough for ${full(n)}: ${and(Object.
entries(less2).map(([k2,x])=>tr`${full(x)} more ${inText(k2)}`))} needed.`,true);const crew=s.crew*n;if(crew>s.people)return this.view?.tell(tr`Not enough workers for ${full(n)}: ${full(crew)} needed, ${full(
s.people)} live here.`,true);const send=extra=>void this.act(p=>`planets/${p}/shipyard/build`,{shipDefId:r.id,quantity:n,...extra},["yard","planet","summary"]).then(ok=>{if(!ok||!this.same(at3)||amounts2.
get(r.id)!==typed2)return;amounts2.delete(r.id);const box=this.view?.root.querySelector(`[data-k="n:${r.id}"]`);if(!box)return;box.value="1";box.blur()});if(crew<=s.free)return send({});this.workers(tr`Build ${full(
n)} ${r.name}?`,crew-s.free,extra=>send({workerReallocation:extra}))}workers(title,needed,then){const{doc:doc2}=this;const from=(this.full("planet")?.buildings??[]).filter(b=>b.workers>0).sort((a,b)=>b.
workers-a.workers||a.id-b.id);const share2=evenly(from,needed);const enough=[...share2.values()].reduce((n,x)=>n+x,0)>=needed;let own=!enough;const gives=new Map(from.map(b=>[b.id,share2.get(b.id)??0]));
const sum2=()=>[...gives.values()].reduce((n,x)=>n+x,0);const short5=h(doc2,"p","short",{role:"status"});const show=()=>{const less2=needed-sum2();short5.textContent=less2>0?tr`${full(less2)} more needed`:
"";this.answer?.setAttribute("aria-disabled",String(less2>0))};const rows2=from.map(b=>{const box=h(doc2,"input","nlc-num",{type:"text",inputmode:"numeric",maxlength:7,value:gives.get(b.id),"aria-labe\
l":tr`Workers from ${b.def.name}`,input:()=>{const n=Math.min(b.workers,Number(box.value.replace(/\D/g,""))||0);if(box.value!=="")box.value=String(n);gives.set(b.id,n);own=true;show()}});return h(doc2,
"label","give",{},`${b.def.name} (${full(b.workers)})`,box)});this.ask(title,[many(needed,"This needs {0} more worker than are free. Choose how many each building gives up. They then make less.","This\
 needs {0} more workers than are free. Choose how many each building gives up. They then make less.",full(needed)),h(doc2,"div","gives",{},...rows2),short5],tr("Take them and build"),()=>{then(own?{strategy:"\
manual",assignments:from.filter(b=>gives.get(b.id)).map(b=>({buildingId:b.id,assignedWorkers:b.workers-gives.get(b.id)}))}:{strategy:"proportional"})},false);show()}dismantle(r){const yard=this.full("\
yard");const ship2=yard?.ships.find(x=>x.id===r.id);const here=r.ship?.here??0;if(!yard||!ship2||!here)return;const{doc:doc2}=this;const out2=h(doc2,"div","",{});const count4=()=>Math.min(here,Math.max(
0,Math.floor(Number(box.value)||0)));const show=()=>{const x=dismantled(ship2,count4(),yard);out2.replaceChildren(...count4()?[this.back(x.back),h(doc2,"p","",{},tr`It takes ${span(x.seconds)} and can’t be stopped once it starts.`),
...this.over(x.back).map(t=>h(doc2,"p","",{},t))]:[])};const box=h(doc2,"input","nlc-num",{type:"text",inputmode:"numeric",maxlength:7,value:here,"aria-label":tr`How many ${r.name} to dismantle`,input:()=>{
box.value=box.value.replace(/\D/g,"");show()}});show();this.ask(tr`Dismantle ${r.name}?`,[h(doc2,"p","",{},h(doc2,"label","",{},`${tr`How many of your ${full(here)}:`} `,box)),out2],tr("Dismantle"),()=>{
const n=count4();if(n)void this.act(p=>`planets/${p}/shipyard/scrap`,{shipDefId:r.id,quantity:n},["yard","fleet","summary"])})}bring(r){const{hub,win:win2}=this.d;const here=this.full("planet");const n=this.
page==="shipyard"?wanted2(this.ui("shipyard").amounts.get(r.id)):1;if(n===null)return this.view?.tell(tr(HOW_MANY),true);const{less:less2,bare,list:list5}=this.toBring(r.cost,n);const others2=(hub.store.
data("activity")??[]).filter(p=>p.id!==here?.id);if(!here)return;if(!Object.keys(less2).length){this.held=null;return this.draw()}const held2=(id3,k2)=>hub.store.data(`stock:planet:${id3}`)?.amount[k2];
const lines2=others2.map((p,i)=>{const known2=!!hub.store.data(`stock:planet:${p.id}`);const short5=shortOf(less2,k2=>held2(p.id,k2)??0);return{p,i,note:known2?this.covers(short5):"",rank:!known2?1:short5.
length?2:0}}).sort((a,b)=>a.rank-b.rank||a.i-b.i);const from=(name,note,then)=>h(this.doc,"button","from",{click:()=>{this.dialog?.close();if(this.full("planet")?.id!==here.id)return this.view?.tell(tr(
CHANGED3),true);then()}},name,h(this.doc,"small","",{},note));const left=!list5?tr("Fleets already on their way aren’t known yet, so they aren’t counted."):list5.length&&Object.keys(bare).some(k2=>bare[k2]!==
less2[k2])?tr("What is already on its way is left out."):null;const rows2=h(this.doc,"div","nlc-from",{},...lines2.map(({p,note})=>from(p.name,note,()=>{if(!this.d.logistics.bring({from:p.id,to:here.id,
fromName:p.name,toName:here.name,need:less2}))return this.view?.tell(tr("The game’s supply form was not found. Switch to Cards and use Supply there."),true);void go(win2,{path:`/fleet?sourcePlanetId\
=${p.id}`},{fleetTab:"dispatch"})})));const looking2=h(this.doc,"p","",{role:"status"},tr("Looking at your hubs…"));this.ask(tr`Bring to ${here.name}`,[this.back(less2),...left?[left]:[],rows2,looking2],
"",()=>void 0);const asked2=this.dialog;void this.game.hubs().then(all=>{if(this.dialog!==asked2||!rows2.isConnected)return;const at3=this.game.planets().find(p=>p.id===here.id);const hubs=hubsFor(all??
[],less2,at3??null);rows2.append(...hubs.map(x=>from(x.name,this.covers(x.short),()=>{this.d.logistics.fromHub({hub:x.id,hubName:x.name,to:here.id,toName:here.name,need:less2});void go(win2,{path:PICKUP.
path},{marketTab:PICKUP.tab})})));if(!all)looking2.textContent=tr("Your hubs couldn’t be read, so they aren’t listed.");else if(!others2.length&&!hubs.length)looking2.textContent=tr("You have no o\
ther planet to bring it from.");else looking2.remove()})}covers(short5){return short5.length?tr`Short of ${and(short5.map(k2=>RES_NAMES[k2]))}`:tr("Has all of it")}back(a){const{doc:doc2}=this;return h(
doc2,"div","back",{},...Object.entries(a).filter(([,n])=>n>0).map(([r,n])=>h(doc2,"span","",{},h(doc2,"img","",{src:resArt(r),alt:RES_NAMES[r]}),full(n))))}over(a,may=false){const have2=this.have();const cap=this.
room();const lost2=Object.entries(a).map(([r,n])=>[r,Math.floor(Math.min(n,(have2[r]??0)+n-(cap[r]??Infinity)))]).filter(([,n])=>n>0);const what=and(lost2.map(([r,n])=>`${full(n)} ${inText(r)}`));return lost2.
length?[may?tr`Your storage is too full for all of it. At today’s stock you could lose ${what}.`:tr`Your storage is too full for all of it. At today’s stock you would lose ${what}.`]:[]}ask(title,says,yes,then,bad=true){
const{doc:doc2}=this;this.dialog?.close();const at3=this.shown;const d=new Dialog(doc2,title,true);this.dialog=d;d.open(box=>{box.append(h(doc2,"div","nlc-ask",{},...says.map(x=>typeof x==="string"?h(
doc2,"p","",{},x):x),h(doc2,"footer","",{},h(doc2,"button","go q2",{click:()=>d.close()},yes&&bad?tr("Keep"):tr("Close")),this.answer=yes?h(doc2,"button",bad?"go bad":"go",{click:e=>{if(e.detail>1||this.
answer?.getAttribute("aria-disabled")==="true")return;d.close();if(this.same(at3))then();else this.view?.tell(tr(CHANGED3),true)}},yes):null)))})}};var DRONES=[word("Heavy Drones"),word("Screen Drones"),word("Torpedo Drones")];var FORGE=[word("AI Battleships"),word("Cruisers"),word("Glass Drones")];var BASES=[["outpost",word("Outpost"),4e4,DRONES],
["ambush",word("Ambush"),1e5,DRONES],["forge",word("Forge"),25e4,FORGE]];var inParts=name=>name.split(", ").map(x=>tr(x)).join(", ");var of=(group,start,list5)=>list5.map(([k2,name])=>({key:`${start}:${k2}`,
group,get name(){return inParts(name)}}));var both=(a,b)=>a.flatMap(([k2,n])=>b.map(([l,m])=>[`${k2}:${l}`,`${n}, ${m}`]));var MINE="mine";var TARGETS=[...BASES.flatMap(([k2,name,limit,inside2])=>inside2.
map((note,i)=>({key:`gen:${k2}:${i}`,group:"Genesis",get name(){return`${tr(name)} ${i}`},get note(){return tr(note)},limit}))),{key:"gen:core",group:"Genesis",get name(){return tr("Genesis Core")},limit:4e5},
...of("Expeditions","ex",both([["dead",word("Dead Zone")],["rift",word("Rift")]],[["1",word("depth 1")],["2",word("depth 2")],["3",word("depth 3")],["4",word("depth 4")]])).filter(t=>t.key!=="ex:rift:\
1"),...of("Pirates","pc",[["scavenger",word("Scavenger")],["raider",word("Raider")],["marauder",word("Marauder")],["dread_fleet",word("Dread Fleet")]]),...of("Anomalies","an",[["open",word("Open Space")],
["sentinel",word("Sentinel Space")],["dead",word("Dead Zone")]]),...of("Patrol","pt",both([["watch",word("Watch")],["sweep",word("Sweep")],["hunt",word("Hunt")],["salvage",word("Salvage")]],[["orbital",
word("Orbital")],["system",word("System")],["route",word("Route")]])),...of("Dig sites","dig",[["ruins",word("Ruins")],["observatory",word("Observatory")],["spire",word("Spire")],["necropolis",word("N\
ecropolis")]]),...of("Wormholes","wh",[["c1","C1"],["c2","C2"],["c3","C3"],["c4","C4"]]),{key:MINE,group:"Mining",get name(){return tr("Mining")}},...of("Dispatch","go",[["attack",word("Attack")],["ra\
id",word("Raid")],["garrison",word("Garrison")],["transfer",word("Transfer")]])];var GROUPS3=[...new Set(TARGETS.map(t=>t.group))];var ORDER=new Map(TARGETS.map((t,i)=>[t.key,i]));var BY_KEY=new Map(TARGETS.
map(t=>[t.key,t]));var targetOf=key2=>BY_KEY.get(key2);var known=key2=>BY_KEY.has(key2)?key2:null;function ask(doc2,title,text,no2,yes,then){const dialog=new Dialog(doc2,title,true);dialog.open(box=>box.append(h(doc2,"div","nlc-ask",{},!!text&&h(doc2,"p","",{},text),h(doc2,"footer","",{},h(doc2,"b\
utton","go q2",{click:()=>dialog.close()},no2),h(doc2,"button","go bad",{click:()=>{dialog.close();then()}},yes)))));return dialog}function askBring(doc2,offers,bring){const dialog=new Dialog(doc2,tr(
"Bring in templates"),true);let shown=null;const chosen3=new Set;const fill3=box=>{const cancel=h(doc2,"button","go q2",{click:()=>dialog.close()},tr("Close"));if(!shown)return void box.append(h(doc2,
"div","nlc-ask",{},h(doc2,"p","",{role:"status"},tr("Loading")),h(doc2,"footer","",{},cancel)));const{list:list5,missing:missing2}=shown;const go2=h(doc2,"button","go",{click:()=>{if(!chosen3.size)return;
const no2=bring(list5.filter(o=>chosen3.has(o)));if(!no2)return dialog.close();says.textContent=no2;says.hidden=false}});const says=h(doc2,"p","bad",{role:"status",hidden:!missing2},tr("The game’s own\
 templates can’t be read right now."));const count4=()=>{go2.textContent=tr`Bring in ${chosen3.size}`;go2.toggleAttribute("disabled",!chosen3.size)};const row4=o=>{const tick=h(doc2,"input","",{type:"\
checkbox",change:()=>{if(tick.checked&&!o.t.to){tick.checked=false;pick2?.focus();return}if(tick.checked)chosen3.add(o);else chosen3.delete(o);count4()}});tick.checked=chosen3.has(o);const pick2=o.choice.
length>1?h(doc2,"select","",{"aria-label":tr`${o.t.name} is used for`,change:()=>{o.t.to=pick2.value;tick.checked=!!o.t.to;if(o.t.to)chosen3.add(o);else chosen3.delete(o);count4()}},!o.t.to&&h(doc2,"o\
ption","",{value:""},tr("Choose a target")),...o.choice.map(k2=>h(doc2,"option","",{value:k2,selected:k2===o.t.to},targetOf(k2).name))):null;return h(doc2,"label","",{},tick,h(doc2,"span","",{},o.t.name),
pick2??h(doc2,"small","",{},o.t.to===MINE?o.t.escort?tr("Escort"):tr("Whole fleet"):targetOf(o.t.to).name))};const part=(title,from)=>{const all=list5.filter(o=>o.from===from);return all.length?[h(doc2,
"h3","",{},title),...all.map(row4)]:[]};count4();box.append(h(doc2,"div","nlc-ask nlc-bring",{},...part(tr("Saved in the game"),"game"),...part(tr("Saved in 0.5"),"old"),!list5.length&&!missing2&&h(doc2,
"p","",{},tr("There is nothing to bring in that isn’t here already.")),says,h(doc2,"footer","",{},cancel,list5.length>0&&go2)))};dialog.open(fill3);void offers.then(o=>{shown=o;for(const x of o.list)
if(x.t.to)chosen3.add(x);dialog.refresh(fill3)});return dialog}var ROLES2=["fighter","bomber","shuttle"];var NAME_MAX=50;var MINERS=["miner","gas_collector","ice_drill"];var CRAFT={fighter:"fighter",bomber:"bomber",shuttle:"assault_shuttle"};var MOST2=9999999;var count2=v=>{
const n=Math.floor(Number(v));return Number.isFinite(n)&&n>0?Math.min(n,MOST2):0};var ratio=v=>{const n=Math.round(Number(v)*100)/100;return Number.isFinite(n)&&n>0?Math.min(n,1e3):0};var amount2=(v,per)=>per?
ratio(typeof v==="string"?v.replace(",","."):v):count2(typeof v==="string"?v.replace(/[\s,.]/g,""):v);function readTemplate(raw2){const to=known(String(raw2?.to??""));const id3=count2(raw2?.id);if(!to||
!id3||typeof raw2.name!=="string"||!raw2.name.trim())return null;const escort=to===MINE&&raw2.escort===true;const per=escort&&Array.isArray(raw2.per)?raw2.per.filter(k2=>typeof k2==="string"):[];const ships={};
for(const[k2,v]of Object.entries(raw2.ships??{})){if(!/^[a-z][a-z0-9_]{0,59}$/.test(k2)||escort&&MINERS.includes(k2))continue;const n=amount2(v,per.includes(k2));if(n)ships[k2]=n}const hangar={};for(const r of ROLES2){
const n=count2(raw2.hangar?.[r]);if(n)hangar[r]=n}const kept2=per.filter(k2=>k2 in ships);return{id:id3,name:raw2.name.trim().slice(0,NAME_MAX),to,ships,hangar,...escort?{escort:true,...kept2.length?{
per:kept2}:{}}:{}}}var total2=ships=>Object.values(ships).reduce((a,b)=>a+b,0);var miners=picked=>MINERS.reduce((a,k2)=>a+(picked[k2]??0),0);function wanted3(t,mining){if(!t.escort)return{...t.ships};
const out2={};if(mining>0)for(const[k2,n]of Object.entries(t.ships))out2[k2]=t.per?.includes(k2)?Math.ceil(+(n*mining).toFixed(4)):n;return out2}var slots=level=>({fighter:16+Math.max(0,Math.floor(level)),
bomber:level>=5?5:4,shuttle:level>=3?5:4});var rolesFor=mode=>ROLES2.filter(r=>r!=="shuttle"||mode!=="orbital");function trim(h2,ships,level,mode){const out2={};if(!mode)return out2;const each=slots(level);
let left=count2(ships.carrier);for(const r of rolesFor(mode)){const n=Math.min(count2(h2[r]),left,Math.ceil(count2(ships[CRAFT[r]])/each[r]));if(n>0)out2[r]=n;left-=Math.max(0,n)}return out2}var sameHangar=(a,b)=>ROLES2.
every(r=>(a[r]??0)===(b[r]??0));var sameShips=(a,b)=>[...new Set([...Object.keys(a),...Object.keys(b)])].every(k2=>(a[k2]??0)===(b[k2]??0));function fill2(t,home,by){const ships={};if(t.escort){for(const k2 of MINERS)
if(by.picked[k2])ships[k2]=by.picked[k2]}for(const[k2,n]of Object.entries(wanted3(t,miners(by.picked)))){const m=Math.min(n,home[k2]??0);if(m>0)ships[k2]=m}for(const[k2,n]of Object.entries(by.edits)){
const m=Math.min(n,home[k2]??0);if(m>0)ships[k2]=m;else delete ships[k2]}return{ships,hangar:trim(t.hangar,ships,by.level,by.mode)}}function short4(t,home,picked,edits){return Object.entries({...wanted3(
t,miners(picked)),...edits}).filter(([k2,n])=>n>(home[k2]??0)).map(([k2,n])=>[k2,n-(home[k2]??0)])}function withEdits(t,edits,hangar){const ships={...t.ships};let per=t.per??[];for(const[k2,n]of Object.
entries(edits)){if(t.escort&&MINERS.includes(k2))continue;per=per.filter(x=>x!==k2);if(n>0)ships[k2]=n;else delete ships[k2]}const{per:_,...rest}=t;return{...rest,ships,hangar:hangar??t.hangar,...per.
length?{per}:{}}}function mass(ships,book2){let n=0;for(const[k2,q]of Object.entries(ships)){const s=book2.get(k2);if(!s)return null;n+=s.hp*q}return n}function lines(t,name){const out2=Object.entries(
t.ships).map(([k2,n])=>t.per?.includes(k2)?tr`${n} ${name(k2)} per mining ship`:`${full(n)} ${name(k2)}`);const h2=ROLES2.filter(r=>t.hangar[r]).map(r=>`${tr({fighter:word("{0} for fighters"),bomber:word(
"{0} for bombers"),shuttle:word("{0} for shuttles")}[r]).replace("{0}",String(t.hangar[r]))}`);return h2.length?[...out2,tr`carriers: ${h2.join(", ")}`]:out2}var nextSort2=(s,key2)=>s?.key!==key2?{key:key2,
dir:1}:s.dir>0?{key:key2,dir:-1}:null;var natural=new Intl.Collator("en",{numeric:true,sensitivity:"base"});function sections(list5,sort,name){const at3=t=>ORDER.get(t.to);const by={name:(a,b)=>natural.
compare(a.name,b.name),to:(a,b)=>at3(a)-at3(b),ships:(a,b)=>natural.compare(lines(a,name).join(),lines(b,name).join()),total:(a,b)=>(a.escort?0:total2(a.ships))-(b.escort?0:total2(b.ships))};const cmp=(a,b)=>(sort?
by[sort.key](a,b)*sort.dir:0)||at3(a)-at3(b);return GROUPS3.map(g=>[g,list5.filter(t=>targetOf(t.to).group===g).sort(cmp)]).filter(([,l])=>l.length)}var TemplatesBox=class extends Sheet{act;scene=null;naming=null;constructor(doc2,act){super(doc2,()=>0,[["box","section","tp"]]);this.root.classList.add("nlc-tp");this.at("box").setAttribute("aria-lab\
el",tr("Templates"));this.act=act;this.root.addEventListener("keydown",e=>{if(e.key==="Escape"&&this.naming!==null){e.stopPropagation();this.name(null)}})}draw(s){if(this.scene?.target!==s.target||!s.
canSaveNew)this.naming=null;this.scene=s;this.part("box",[s,this.naming!==null],()=>this.build(s));this.placed(JSON.stringify([s.chips.map(c=>c.id),s.notes.length,s.saveTo,s.canSaveNew,this.naming!==null]))}name(to){
this.naming=to;if(this.scene)this.draw(this.scene);const i=this.at("box").querySelector("input");i?.focus({preventScroll:true});i?.select()}build(s){const{doc:doc2,act}=this;const row4=(...kids)=>h(doc2,
"div","r",{},...kids);const chips=s.chips.map(c=>h(doc2,"button","chip",{"data-k":`t:${c.id}`,"aria-pressed":String(c.on),"data-tip":c.tip,click:()=>act.pick(c.id)},c.name));const out2=[!s.bare&&row4(
h(doc2,"span","",{},tr("Templates")),...chips.length?[h(doc2,"div","t-seg",{role:"group","aria-label":tr("Templates")},...chips)]:[h(doc2,"i","dim",{},tr`None for ${s.target} yet`)]),...s.notes.map(n=>h(
doc2,"div",n.warn?"amb":"",{role:"status"},n.text))];if(this.naming!==null){const input=h(doc2,"input","f",{type:"text",maxlength:NAME_MAX,"aria-label":tr("Template name"),"data-k":"name",input:()=>{this.
naming=input.value},keydown:e=>{if(e.key==="Enter"){e.preventDefault();save()}}});input.value=this.naming;const save=()=>{if(input.value.trim()&&act.saveNew(input.value.trim()))this.name(null)};out2.push(
row4(input,this.button("","save",tr("Save"),save),this.button("bad","cancel",tr("Cancel"),()=>this.name(null))))}else if(s.canSaveNew){out2.push(row4(s.saveTo!==null&&this.button("","to",tr`Save to ${s.
saveTo}`,()=>act.saveTo()),this.button(s.saveTo!==null?"q2":"","new",tr("Save as new"),()=>this.name(s.target))))}return out2}};var starting=s=>TARGETS.filter(t=>t.key===s||t.key.startsWith(`${s}:`)).map(t=>t.key);var KINDS3={fleet:"go",mining:MINE,pirate_camp:"pc",wormhole:"wh",anomaly:"an",patrol:"pt",expedition:"ex",xeno_dig:"\
dig"};var ALL=TARGETS.map(t=>t.key);function guess(kind,name){const n=name.toLowerCase();const has4=re=>re.test(n);const one2=list5=>{const hit=list5.filter(([re])=>has4(re));return hit.length===1?hit[0][1]:
""};const digit=/(\d)/.exec(n)?.[1]??"";if(kind===MINE)return MINE;if(kind==="pc"){const g=one2([[/scav/,"scavenger"],[/raid/,"raider"],[/maraud/,"marauder"],[/dread/,"dread_fleet"]]);return g&&`pc:${g}`}
if(kind==="an"){const g=one2([[/open/,"open"],[/sentinel/,"sentinel"],[/dead/,"dead"]]);return g&&`an:${g}`}if(kind==="ex"){const z=one2([[/^r\s*\d|rift/,"rift"],[/^d(z)?\s*\d|dead/,"dead"]]);return z&&
ALL.includes(`ex:${z}:${digit}`)?`ex:${z}:${digit}`:""}if(kind==="wh"){const c=/c\s*([1-4])/.exec(n)?.[1];return c?`wh:c${c}`:""}if(kind==="dig"){const g=one2([[/ruin/,"ruins"],[/observ/,"observatory"],
[/spire/,"spire"],[/necro/,"necropolis"]]);return g&&`dig:${g}`}if(kind==="pt"){const m=one2([[/watch/,"watch"],[/sweep/,"sweep"],[/hunt/,"hunt"],[/salv/,"salvage"]]);const c=one2([[/orbit/,"orbital"],
[/system/,"system"],[/route/,"route"]]);return m&&c?`pt:${m}:${c}`:""}if(kind==="go"){const g=one2([[/attack/,"attack"],[/raid/,"raid"],[/garrison/,"garrison"],[/transfer/,"transfer"]]);return g&&`go:${g}`}
return""}function fromGame(list5,book2){return list5.flatMap(g=>{const kind=KINDS3[String(g?.templateType)];if(!kind)return[];const ships={};for(const c of Array.isArray(g.composition)?g.composition:[]){
const s=book2.get(Number(c?.shipDefId));if(s)ships[s.key]=(ships[s.key]??0)+Number(c.quantity)}return offer("game",String(g.name??""),guess(kind,String(g.name??"")),ships,g.hangarAssignments??{},starting(
kind))})}var OLD=[[/^gen:(\w+) (\d)$/,m=>`gen:${m[1]}:${m[2]}`],[/^core:genesis$/,()=>"gen:core"],[/^ex:(\w+):(\d)$/,m=>`ex:${m[1]}:${m[2]}`],[/^pc:dread(_fleet)?$/,()=>"pc:dread_fleet"],[/^pc:(\w+)$/,
m=>`pc:${m[1]}`],[/^(dead|open|sentinel)$/,m=>`an:${m[1]}`],[/^pt:(\w+):(\w+)$/,m=>`pt:${m[1]}:${m[2]}`],[/^xeno:(\w+)$/,m=>`dig:${m[1]}`],[/^mine(:all)?$/,()=>MINE],[/^wh:(c\d)$/,m=>`wh:${m[1]}`],[/^pvp:(attack|raid)$/,
m=>`go:${m[1]}`]];function fromOld(raw2){return(Array.isArray(raw2?.list)?raw2.list:[]).flatMap(o=>{const scope=String(o?.scope??"");const hit=OLD.map(([re,to])=>{const m=re.exec(scope);return m&&to(m)}).
find(x=>x&&ALL.includes(x))||"";const ships={...o?.ships&&typeof o.ships==="object"?o.ships:{}};if(hit!==MINE){const most=Object.fromEntries(ROLES2.map(r=>[r,ships[CRAFT[r]]??0]));return offer("old",String(
o?.name??""),hit,ships,trim(most,ships,0,"orbital"),hit?[hit]:ALL)}const per=Object.keys(ships).filter(k2=>k2!=="excavator"&&!MINERS.includes(k2));if(!per.length)return[];return offer("old",String(o?.
name??""),MINE,{...ships,excavator:1},{},[MINE],{escort:true,per})})}function offer(from,name,to,ships,hangar,choice,more={}){const t=readTemplate({id:1,name:name.trim()||tr("No name"),to:to||choice[0],
ships,hangar,...more});if(!t||!Object.keys(t.ships).length)return[];const{id:_,...rest}=t;return[{from,t:{...rest,to},choice}]}var have=(o,list5)=>list5.some(t=>t.name===o.t.name&&!!t.escort===!!o.t.escort&&
(!o.t.to||t.to===o.t.to)&&o.choice.includes(t.to)&&sameShips(t.ships,o.t.ships)&&sameHangar(t.hangar,o.t.hangar));var SETTLE_MS=400;var AGAIN=2;var SHIPS_MS=3e3;var SLOW_MS2=2e4;var HAND_MS=250;var Filler=class{form;template=null;edits={};hangarEdited=false;d;was={ships:{},hangar:{}};settling=null;lost=0;waiting;source;target;home;constructor(form,d,seen=null){
this.form=form;this.d=d;this.source=form.source;this.target=form.target;this.home=homeOf(form.home);this.waiting={since:d.now(),seen};this.look(form)}look(form,hand=0){const{d}=this;if(this.form.mode&&
!form.mode&&this.template)this.form.setHangar({});this.form=form;const again=this.renew();const home=homeOf(form.home);if(!this.source&&!this.d.left?.(form))this.source=form.source;if(form.source!==this.
source){this.source=form.source;this.lost=0;this.edits={};this.hangarEdited=false;this.was={ships:{},hangar:{}};this.settling=null;this.waiting={since:d.now(),seen:this.home}}if(form.target!==this.target){
this.target=form.target;if(!this.handMade||!total2(form.picked)){this.edits={};this.hangarEdited=false;this.waiting??={since:d.now(),seen:null}}this.template=null}if(this.waiting){const{since,seen}=this.
waiting;const there=Object.keys(form.home).length>0&&(seen===null||home!==seen)||d.now()-since>(d.loading?.(form)?SLOW_MS2:SHIPS_MS)||hand>since&&this.own;if(!there)return;this.waiting=null;this.lowered(
home,d.now()-hand<HAND_MS);this.home=home;return this.arrive()}this.lowered(home,d.now()-hand<HAND_MS);this.changes(this.late(hand),d.now()-hand<HAND_MS);if(again||home!==this.home){this.home=home;if(this.
template&&!Object.keys(this.edits).length&&!this.hangarEdited)this.put();else this.lower()}}lower(){const{form,template:t,edits}=this;if(this.d.loading?.(form))return;const ships={...form.picked};for(const k2 of new Set(
[...Object.keys(ships),...Object.keys(edits)])){if(form.blocked.includes(k2))continue;const n=Math.min(edits[k2]??ships[k2]??0,form.home[k2]??0);if(n>0)ships[k2]=n;else delete ships[k2]}if(!form.gone&&
sameShips(ships,form.picked))return;const next=t?.escort?fill2(t,form.home,{edits,picked:ships,level:form.level,mode:form.mode}).ships:ships;this.set({ships:next,hangar:trim(form.hangar,next,form.level,
form.mode)})}leave(){if(!this.template)return;if(!this.handMade)this.form.set({},{});else if(!this.hangarEdited)this.form.setHangar({});this.template=null;this.was={ships:{},hangar:{}};this.target=this.
source=this.home="";this.edits={};this.hangarEdited=false;this.settling=null;this.lost=0}renew(){const{template:t}=this;if(!t)return false;const now2=this.d.get(t.id);const same2=now2&&now2.to===t.to&&
content(now2)===content(t);if(same2){this.template=now2;return false}this.template=now2&&now2.to===this.target&&!this.handMade?now2:null;return!!this.template}get own(){return differ(this.form.picked,
this.was.ships).some(k2=>(this.form.picked[k2]??0)>0)}get handMade(){const own=Object.keys(this.edits).filter(k2=>!(this.template?.escort&&MINERS.includes(k2)));return own.length>0||this.hangarEdited}arrive(){
const{form}=this;if(this.own){this.template=null;this.was={ships:form.picked,hangar:form.hangar};this.edits={...form.picked};return}this.template??=this.d.best(form.target);if(this.template)this.put();else if(total2(
form.picked)>0)this.set({ships:{},hangar:{}});else this.was={ships:form.picked,hangar:form.hangar}}late(hand){const{form,was,settling}=this;const none2={ships:new Set,hangar:false};if(!settling)return none2;
const ships=new Set(differ(form.picked,was.ships).filter(k2=>(form.picked[k2]??0)===(settling.before.ships[k2]??0)));const hangar=!sameHangar(form.hangar,was.hangar);if((ships.size||hangar)&&this.d.now()-
settling.at<SETTLE_MS)return{ships,hangar};if(this.template&&total2(was.ships)>0&&!total2(settling.before.ships)&&!total2(form.picked)&&hand<settling.at&&this.lost<AGAIN){this.lost++;this.put();return{
ships:new Set(differ(form.picked,this.was.ships)),hangar:true}}this.settling=null;this.lost=0;const next={...was.ships};for(const k2 of ships)next[k2]=form.picked[k2]??0;this.was={ships:next,hangar:form.
hangar};return none2}lowered(home,byHand){const{form,was}=this;if(byHand||home===this.home)return;const less2=differ(form.picked,was.ships).filter(k2=>!(k2 in this.edits)&&(form.home[k2]??0)<(was.ships[k2]??
0)&&(form.picked[k2]??0)===(form.home[k2]??0));if(!less2.length||!total2(form.picked))return;this.was={ships:{...was.ships},hangar:form.hangar};for(const k2 of less2)this.was.ships[k2]=form.picked[k2]??
0}changes(late,byHand){const{form,was,template:t}=this;if(!byHand&&!late.ships.size&&total2(was.ships)>0&&!total2(form.picked)){const again=!!t&&!!this.d.again?.();if(!again)this.template=null;this.edits=
{};this.hangarEdited=false;this.was={ships:{},hangar:form.hangar};if(again)this.put();return}const changed=differ(form.picked,was.ships).filter(k2=>!late.ships.has(k2));if(changed.length){const ships={
...was.ships};for(const k2 of changed)ships[k2]=this.edits[k2]=form.picked[k2]??0;this.was={ships,hangar:form.hangar};if(!t)return;if(t.escort&&changed.some(k2=>MINERS.includes(k2)))return this.put();
const hangar=trim(t.hangar,ships,form.level,form.mode);if(!this.hangarEdited&&!sameHangar(hangar,form.hangar))this.set({ships,hangar})}else if(!late.hangar&&!sameHangar(form.hangar,was.hangar)){this.was=
{ships:was.ships,hangar:form.hangar};this.hangarEdited=true}}put(){const{form,template:t}=this;if(!t)return;const next=fill2(t,form.home,{edits:this.edits,picked:form.picked,level:form.level,mode:form.
mode});if(this.hangarEdited)next.hangar=trim(form.hangar,next.ships,form.level,form.mode);this.set(next)}set(next){this.was=next;if(!this.form.gone&&sameShips(this.form.picked,next.ships)&&sameHangar(
this.form.hangar,next.hangar))return;this.settling={at:this.d.now(),before:{ships:this.form.picked,hangar:this.form.hangar}};this.form.set(next.ships,next.hangar)}pick(t){this.lost=0;this.template=t;this.
edits={};this.hangarEdited=false;this.put()}none(){this.template=null;this.edits={};this.hangarEdited=false;this.waiting=null;this.set({ships:{},hangar:{}})}saved(t){this.template=t;const mining={};if(t.
escort){for(const k2 of MINERS)if(k2 in this.edits)mining[k2]=this.edits[k2]}this.edits=mining;this.hangarEdited=false}changedTemplate(){return this.template&&this.handMade&&total2(this.form.picked)>0?
withEdits(this.template,this.edits,this.hangarEdited?this.form.hangar:null):null}get canSaveNew(){return total2(this.form.picked)>0&&(!this.template||this.handMade)}get needsMiners(){return!!this.template?.
escort&&!miners(this.form.picked)}short(){const{form,template:t}=this;if(!t||this.waiting)return[];return short4(t,form.home,form.picked,this.edits).filter(([k2])=>!form.blocked.includes(k2)&&!(form.capped.
includes(k2)&&form.home[k2]))}cannot(){return this.template?Object.keys(this.template.ships).filter(k2=>this.form.blocked.includes(k2)):[]}get busy(){return!!this.settling||!!this.waiting}get arriving(){
return!!this.waiting}};var content=t=>JSON.stringify([t.ships,t.hangar,t.escort,t.per]);var homeOf=h2=>JSON.stringify(Object.entries(h2).sort());var differ=(a,b)=>[...new Set([...Object.keys(a),...Object.
keys(b)])].filter(k2=>(a[k2]??0)!==(b[k2]??0));var FLEET_PLACES={page:{id:"fleet",page:"/fleet",selector:".fleet-page"},after:{id:"ai",page:"/fleet",selector:'.fleet-page .fleet-tab[data-fleet-tab="ai_officer"]'}};var TOOLS=".fleet-selection-tools";
var DISPATCH={form:".fleet-form",ships:".ship-selection",row:".fleet-templates-section",mission:'[data-hint="fleet:mission"]'};var MINING2=".mining-modal";var GENESIS=".genesis-attack-modal";var NEVER="\
.pk-dispatch";var WINDOW={any:".spy-modal",body:".spy-modal-body",foot:".spy-modal-footer",part:".spy-modal-section",source:".source-select",list:".ship-select-list",row:".ship-select-row"};var INLINE={
panel:".patrol-v2",grid:".patrol-v2-ship-grid",choices:".patrol-v2-split"};var MOST3=6e3;function held(el2){for(const k2 in el2)if(k2.startsWith("__reactFiber$"))return el2[k2];return null}var inside=function*(f){for(let c=f.child;c;c=c.sibling)yield c};function around(el2){
const up=[];for(let f=held(el2);f;f=f.return){up.push(f);if(up.length>500)return[]}const top=up[up.length-1];const root=top?.stateNode?.current;if(!root||root!==top&&root!==top.alternate)return[];const out2=[
root];for(let i=up.length-2;i>=0;i--){const f=up[i];let next=null;for(const c of inside(out2[0]))if(c===f||c===f.alternate){next=c;break}if(!next)return[];out2.unshift(next)}return out2}function*within(f){
const todo=[f];for(let n=0;todo.length&&n<MOST3;n++){const next=todo.pop();yield next;if(next.sibling&&next!==f)todo.push(next.sibling);if(next.child)todo.push(next.child)}}var propsOf=f=>f?.memoizedProps&&
typeof f.memoizedProps==="object"?f.memoizedProps:{};var isFn=v=>typeof v==="function";var num6=v=>{const n=Math.floor(Number(v));return Number.isFinite(n)&&n>0?n:0};var hangarOf=a=>{const out2={};for(const r of ROLES2)if(num6(a?.[r]))out2[r]=num6(a[r]);return out2};var shipOf=d=>d&&num6(
d.id)&&typeof d.key==="string"?{id:num6(d.id),key:d.key,name:String(d.name??d.key),hp:Number(d.hp)||0}:null;var modeOf=m=>m===void 0?"orbital":m==="orbital"||m==="raid"||m==="defense"?m:null;function findForms(doc2,d){
const out2=[];const add2=make=>{try{const f=make();if(f&&!out2.some(x=>x.el===f.el))out2.push(f)}catch{}};for(const tools of doc2.querySelectorAll(TOOLS)){if(tools.closest(NEVER))continue;const dispatch=tools.
closest(DISPATCH.form);add2(()=>dispatch?dispatchForm(dispatch):sharedForm(tools,d))}for(const el2 of doc2.querySelectorAll(MINING2))add2(()=>miningForm(el2));for(const el2 of doc2.querySelectorAll(GENESIS))
add2(()=>genesisForm(el2));return out2}function sharedForm(tools,d){const row4=tools.parentElement;const up=around(row4);const at3=up.findIndex(f=>typeof propsOf(f).templateType==="string"&&isFn(propsOf(
f).setSelectedShips));if(at3<0)return null;const p=propsOf(up[at3]);const outer=up.slice(at3+1);const modal=row4.closest(WINDOW.any);const panel=row4.closest(INLINE.panel);const el2=modal??panel;const target=el2&&
sharedTarget(p.templateType,outer,el2,d);if(!el2||!target||!Array.isArray(p.availableShips))return null;const{ships,home}=supply(p.availableShips);const keys=byId(ships);const mode=isFn(p.setHangarAssignments)?
modeOf(p.hangarMode??void 0):null;const dig=p.templateType==="xeno_dig"?panelIn(el2):null;const grid=el2.querySelector(INLINE.grid);const from=sourceOf(el2);return{el:el2,target,...from,source:from.source||
String(d.planet()??""),ships,home,blocked:dig?blockedIn(el2,dig):[],capped:dig?["excavator"]:[],hands:grid?.parentElement??el2,picked:named4(p.selectedShips,keys),gone:Object.entries(p.selectedShips??
{}).some(([id3,n])=>num6(n)>0&&!keys.has(Number(id3))),hangar:hangarOf(p.hangarAssignments),mode,level:num6(p.carrierOperationsLevel),set(next,hangar){p.setSelectedShips(numbered(next,ships));if(mode)
p.setHangarAssignments(hangar);if(isFn(p.onLoad))p.onLoad()},setHangar(hangar){if(mode)p.setHangarAssignments(hangar)},row:row4,whole:false,before:modal?beforeShips(modal)??row4:inlineBefore(row4,el2)}}
function sharedTarget(type2,outer,el2,d){const from=has4=>propsOf(outer.find(f=>has4 in propsOf(f)&&typeof f.type!=="string"));if(type2==="pirate_camp"){const w=from("campId");if(w.questMode||w.pirateKing||
!num6(w.campId))return null;return known(`pc:${d.camp(num6(w.campId))??""}`)}if(type2==="wormhole")return known(`wh:${String(from("wormhole").wormhole?.wormholeClass??"").toLowerCase()}`);if(type2==="\
anomaly"){const w=from("report");return(w.mode??"investigate")==="investigate"?known(`an:${w.report?.securityZone}`):null}if(type2==="xeno_dig")return known(`dig:${chosen2(el2,SIDES)||from("chain").chain?.
trace}`);if(type2==="expedition")return known(`ex:${chosen2(el2,["dead","rift"])}:${chosen2(el2,["1","2","3","4"])}`);if(type2==="patrol")return known(`pt:${chosen2(el2,["watch","sweep","hunt","salvag\
e"])}:${chosen2(el2,["orbital","system","route"])}`);return null}var SIDES=["ruins","observatory","spire","necropolis"];function chosen2(el2,names){const on=[...el2.querySelectorAll("button")].filter(
b=>b.getAttribute("aria-pressed")==="true"||b.classList.contains("active")).map(b=>around(b)[0]?.key).filter(k2=>k2&&names.includes(k2));return on.length===1?on[0]:""}function fields(list5,defs){const out2=[];
for(const row4 of list5.querySelectorAll(WINDOW.row)){const f=around(row4)[0];if(!f||String(f.key).startsWith("dmg-"))continue;let ship2;let set2=null;for(const x of within(f)){const p=propsOf(x);const key2=p.
shipKey??(p.type==="ship"?p.entityKey:void 0);if(typeof key2==="string")ship2??=[...defs.values()].find(s=>s.key===key2);if(!set2&&typeof x.type!=="string"&&isFn(p.onChange)&&"max"in p&&"value"in p)set2=
p}if(!ship2||!set2)return null;out2.push({ship:ship2,now:num6(set2.value),most:num6(set2.max),blocked:!!set2.disabled,set:set2.onChange})}return out2}var blockedIn=(el2,panel)=>[...el2.querySelectorAll(
WINDOW.list)].flatMap(l=>fields(l,panel.defs)??[]).filter(f=>f.blocked).map(f=>f.ship.key);function panelIn(el2){const f=around(el2)[0];if(!f)return null;for(const x of within(f)){const p=propsOf(x);if(!Array.
isArray(p.shipDefinitions)||!isFn(p.onChange)||!("carrierOperationsLevel"in p))continue;const mode=modeOf(p.mode);return mode&&{defs:byNumber(p.shipDefinitions),hangar:hangarOf(p.assignments),level:num6(
p.carrierOperationsLevel),mode,set:p.onChange}}return null}function fieldForm(el2,target,lists,panel,defs,place){if(!target||!place.before)return null;const all=[];for(const l of lists){const f=fields(
l,defs);if(!f)return null;all.push(...f)}const ships=new Map;const home={};const picked={};for(const f of all){ships.set(f.ship.key,f.ship);if(f.blocked)continue;home[f.ship.key]=f.most;if(f.now)picked[f.
ship.key]=f.now}return{el:el2,target,...sourceOf(el2),ships,home,blocked:all.filter(f=>f.blocked).map(f=>f.ship.key),capped:[],hands:place.hands??el2,picked,hangar:panel?.hangar??{},mode:panel?.mode??
null,level:panel?.level??0,set(next,hangar){for(const f of all)if(!f.blocked&&f.now!==(next[f.ship.key]??0))f.set(next[f.ship.key]??0);panel?.set(hangar)},setHangar(hangar){panel?.set(hangar)},row:place.
row,whole:place.whole,before:place.before}}function genesisForm(el2){const w=propsOf(around(el2).find(f=>typeof f.type!=="string"&&("base"in propsOf(f)||"signal"in propsOf(f))));const target=w.signal?
known("gen:core"):w.base?known(`gen:${w.base.tier}:${numberOf(w.base)}`):null;const panel=panelIn(el2);return panel&&fieldForm(el2,target,[...el2.querySelectorAll(WINDOW.list)],panel,panel.defs,{row:null,
whole:false,before:beforeShips(el2)})}var INSIDE2=[/heavy_drone|ai_battleship/,/screen_drone|genesis_cruiser/,/torpedo_drone|glass_drone/];function numberOf(base){if(Number.isInteger(base.variant))return base.
variant;const seen=Array.isArray(base.garrison)?base.garrison.map(g=>String(g?.key)):[];const i=INSIDE2.findIndex(re=>seen.some(k2=>re.test(k2)));return i<0?"":i}function miningForm(el2){const panel=panelIn(
el2);const above=el2.querySelector(WINDOW.foot)?.previousElementSibling;const row4=above&&!above.matches(WINDOW.body)?above:null;const form=panel&&fieldForm(el2,MINE,[...el2.querySelectorAll(WINDOW.list)],
panel,panel.defs,{row:row4,whole:true,before:beforeShips(el2)});if(form)form.blocked=[...panel.defs.values()].map(s=>s.key).filter(k2=>!(k2 in form.home));return form}function dispatchForm(el2){const list5=el2.
querySelector(DISPATCH.ships);const pick2=el2.querySelector(DISPATCH.mission);const own=pick2&&around(pick2);if(!list5||!own)return null;const mission=pick2 instanceof HTMLSelectElement?pick2.value:propsOf(
own.find(f=>"value"in propsOf(f)&&propsOf(f)["data-hint"]==="fleet:mission")).value;const defs=new Map;for(const f of listDefs(el2))defs.set(f.id,f);return fieldForm(el2,known(`go:${mission}`),[list5],
panelIn(el2),defs,{row:el2.querySelector(DISPATCH.row),whole:true,before:list5,hands:list5})}function listDefs(el2){const out2=[];for(const row4 of el2.querySelectorAll(`${DISPATCH.ships} ${WINDOW.row}`)){
const f=around(row4)[0];if(!f)continue;for(const x of within(f)){const p=propsOf(x);if(p.type==="ship"&&typeof p.entityKey==="string"){out2.push({id:out2.length+1,key:p.entityKey,name:row4.querySelector(
".ship-name")?.textContent??p.entityKey,hp:0});break}}}return out2}function supply(list5){const ships=new Map;const home={};for(const x of list5){const s=shipOf(x?.definition);if(!s)continue;ships.set(
s.key,s);home[s.key]=num6(x.quantity)}return{ships,home}}var byNumber=list5=>new Map(list5.map(shipOf).filter(s=>!!s).map(s=>[s.id,s]));var byId=ships=>new Map([...ships.values()].map(s=>[s.id,s.key]));
function named4(sel,keys){const out2={};for(const[id3,n]of Object.entries(sel??{})){const k2=keys.get(Number(id3));if(k2&&num6(n))out2[k2]=num6(n)}return out2}function numbered(s,ships){const out2={};
for(const[k2,n]of Object.entries(s)){const d=ships.get(k2);if(d&&n>0)out2[d.id]=n}return out2}function sourceOf(el2){const none2={source:"",sourceName:"",setSource:null};const at3=el2.querySelector(WINDOW.
source);const f=at3?around(at3).find(x=>Array.isArray(propsOf(x).options)&&"value"in propsOf(x)):el2.matches(DISPATCH.form)?first(el2,p2=>Array.isArray(p2.options)&&"value"in p2&&isFn(p2.onChange)):void 0;
if(!f)return none2;const p=propsOf(f);const o=p.options.find(x=>String(x?.value)===String(p.value));return{source:String(p.value??"").replace(/^planet:/,""),sourceName:String(o?.label??"").replace(/\s*(?:[([·]| - [\d.,\s]+ly).*$/,
""),setSource:isFn(p.onChange)?id3=>{const to=p.options.find(x=>String(x?.value).replace(/^planet:/,"")===String(id3));if(!to||to.disabled)return false;p.onChange(String(to.value));return true}:null}}
function first(el2,is){const f=around(el2)[0];if(f){for(const x of within(f))if(typeof x.type!=="string"&&is(propsOf(x)))return x}return void 0}function beforeShips(el2){const part=el2.querySelector(WINDOW.
source)?.closest(WINDOW.part);let next=part?.nextElementSibling??null;while(next?.classList.contains("nlc-t"))next=next.nextElementSibling;return next??el2.querySelector(WINDOW.list)?.closest(WINDOW.part)??
null}function inlineBefore(row4,el2){const choices=el2.querySelector(INLINE.choices);if(choices)return choices;let at3=el2.querySelector(INLINE.grid);while(at3&&at3.parentElement!==row4.parentElement)
at3=at3.parentElement;return at3??row4}function readKept2(raw2){const list5=[];const other=[];const ids2=new Set;for(const r of Array.isArray(raw2?.list)?raw2.list:[]){const t=readTemplate(r);const id3=t?.id??Number(r?.id);if(!Number.isInteger(
id3)||id3<1||ids2.has(id3))continue;ids2.add(id3);if(t)list5.push(t);else other.push(r)}const last={};for(const[to,id3]of Object.entries(raw2?.last??{}))if(id3===0||list5.some(t=>t.id===id3&&t.to===to)||
other.some(t=>t.id===id3))last[to]=id3;return{list:list5,other,last,next:Math.max(Number(raw2?.next)||1,...[...ids2].map(id3=>id3+1))}}var TemplateStore=class{kept=readKept2(null);saved;name=null;constructor(saved2){
this.saved=saved2}load(who){this.name=who&&`templates:${who}`;this.kept=readKept2(this.name?this.saved.read(this.name):null)}reloadIf(name){if(!this.name||name!==this.name)return false;this.kept=readKept2(
this.saved.read(this.name));return true}change(fn){if(!this.name)return"full";const next=readKept2(this.saved.read(this.name));fn(next);const r=this.saved.write(this.name,{v:1,list:[...next.list,...next.
other],last:next.last,next:next.next});if(r==="saved")this.kept=next;return r}get(id3){return this.kept.list.find(t=>t.id===id3)}for(target){return this.kept.list.filter(t=>t.to===target)}best(target){
const all=this.for(target);if(this.kept.last[target]===0)return void 0;return all.find(t=>t.id===this.kept.last[target])??all[0]}put(t){return this.add([t])}add(all){let id3=0;const r=this.change(k2=>{
for(const t of all){id3=t.id||k2.next++;const i=k2.list.findIndex(x=>x.id===id3);if(i>=0)k2.list[i]={...t,id:id3};else k2.list.push({...t,id:id3})}});return r==="saved"?{id:id3}:{problem:r}}remove(id3){
return this.change(k2=>{k2.list=k2.list.filter(t=>t.id!==id3);for(const to in k2.last)if(k2.last[to]===id3)delete k2.last[to]})}used(t){if(this.kept.last[t.to]!==t.id)this.change(k2=>{k2.last[t.to]=t.
id})}none(target){if(this.kept.last[target]!==0)this.change(k2=>{k2.last[target]=0})}};var newTabUi=(l={})=>({sort:sortOf(l.sort,COLS4.map(([k2])=>k2)),shut:new Set,draft:null});var COLS4=[["name",word("Template"),"l"],["to",word("Used for"),"l"],["ships",word("Ships"),"l"],["total",word(
"Total"),""]];var ROLE_NAMES=said({fighter:word("Fighter"),bomber:word("Bomber"),shuttle:word("Assault Shuttle")});var TemplatesView=class extends Sheet{act;constructor(doc2,act){super(doc2,()=>0,[["h\
ead","header","t-panel t-head"],["fresh","div","t-panel fresh"],["table","div","t-panel t-scroll"]]);this.root.classList.add("nlc-tpl");this.act=act}draw(s){const{ui}=s;const known2=s.book.size;this.part(
"head",[s.list.length],()=>this.head(s));const fresh=ui.draft?.id===0?ui.draft:null;this.at("fresh").hidden=!fresh;this.part("fresh",[fresh,known2,s.level],()=>fresh?[this.editor(fresh,s)]:[]);this.part(
"table",[s.list,ui.sort,[...ui.shut],fresh?null:ui.draft,known2,s.level],()=>this.table(s));this.placed(JSON.stringify([!!fresh,fresh&&Object.keys(fresh.ships),...[...this.at("table").querySelectorAll(
"tr")].map(r=>r.dataset.row??r.className),ui.draft&&Object.keys(ui.draft.ships)]))}head(s){const{doc:doc2,act}=this;const art=h(doc2,"div","t-art",{});art.style.backgroundImage="url(/api/images/page-h\
eroes/fleet.webp)";return[art,h(doc2,"h1","",{},tr("Templates")),h(doc2,"div","t-facts",{},h(doc2,"span","",{},...mix(tr("{0} saved"),h(doc2,"b","",{},full(s.list.length))))),h(doc2,"nav","",{},this.button(
"q2","bring",tr("Bring in templates"),()=>act.bring()),this.button("","create",tr("New template"),()=>act.create()))]}table(s){const{doc:doc2,act}=this;const{ui}=s;const head=COLS4.map(([key2,name,cls])=>h(
doc2,"th",cls,{scope:"col","aria-sort":ui.sort?.key===key2?ui.sort.dir>0?"ascending":"descending":void 0},h(doc2,"button","",{"data-k":`sort:${key2}`,"aria-label":tr`Sort by ${tr(name)}`,click:()=>{ui.
sort=nextSort2(ui.sort,key2);act.sort()}},tr(name),ui.sort?.key===key2&&(ui.sort.dir>0?" ↑":" ↓"))));const body=h(doc2,"tbody","",{});for(const[group,list5]of sections(s.list,ui.sort,s.name)){const shut=ui.
shut.has(group);body.append(h(doc2,"tr","group",{},h(doc2,"td","",{colspan:COLS4.length},h(doc2,"button","",{"data-k":`group:${group}`,"aria-expanded":String(!shut),click:()=>act.section(group)},`${tr(
group)} `,h(doc2,"span","",{},String(list5.length))))));if(shut)continue;for(const t of list5){const open2=ui.draft?.id===t.id;const target=targetOf(t.to);const say=lines(t,s.name);body.append(h(doc2,
"tr",`row${open2?" open":""}`,{"data-row":t.id,click:()=>act.open(t.id)},h(doc2,"td","l name",{},h(doc2,"button","",{"data-k":`open:${t.id}`,"aria-expanded":String(open2)},t.name)),h(doc2,"td","l",{},
t.to===MINE?t.escort?tr("Escort"):tr("Whole fleet"):target.name,!!target.note&&h(doc2,"span","dim",{},` ${target.note}`)),h(doc2,"td","l",{"data-tip":say.join("\n")||void 0},say.join(", ")||h(doc2,"sp\
an","dim",{},tr("No ships"))),h(doc2,"td","",{},t.escort?"":full(total2(t.ships)))));if(open2)body.append(h(doc2,"tr","more",{},h(doc2,"td","",{colspan:COLS4.length},this.editor(ui.draft,s))))}}if(!s.
list.length)body.append(h(doc2,"tr","",{},h(doc2,"td","none",{colspan:COLS4.length},tr("No templates yet. Make one here, bring in the ones you have, or save a fleet from a send window."))));return[h(doc2,
"table","",{},h(doc2,"thead","",{},h(doc2,"tr","",{},...head)),body)]}editor(t,s){const{doc:doc2,act}=this;const set2=fn=>{fn();act.redraw()};const limit=targetOf(t.to).limit;const heavy=()=>limit===void 0?
null:mass(t.ships,s.book);const why2=()=>{const m=heavy();return!t.name.trim()?tr("Give it a name first"):!total2(t.ships)?tr("Add a ship first"):m!==null&&m>limit?tr("This fleet is too heavy to get i\
n"):""};const weight=h(doc2,"p","",{});const save=this.button("","e:save",tr("Save"),()=>{if(!why2())act.save()});const copy=this.button("q2","e:copy",tr("Copy"),()=>{if(!why2())act.copy()});const live=()=>{
const m=heavy();weight.hidden=m===null;weight.textContent=m===null?"":tr`Fleet mass ${full(m)} of ${full(limit)}`;weight.className=m!==null&&m>limit?"short":"";const no2=why2();for(const b of[save,copy])
if(no2){b.setAttribute("aria-disabled","true");b.dataset.tip=no2}else{b.removeAttribute("aria-disabled");delete b.dataset.tip}};live();const name=h(doc2,"input","f",{type:"text",maxlength:NAME_MAX,"da\
ta-k":"e:name",input:()=>set2(()=>{t.name=name.value})});name.value=t.name;const to=h(doc2,"select","f",{"data-k":"e:to",change:()=>set2(()=>retarget(t,to.value))},...GROUPS3.map(g=>h(doc2,"optgroup",
"",{label:tr(g)},...TARGETS.filter(x=>x.group===g).map(x=>h(doc2,"option","",{value:x.key,selected:x.key===t.to},x.name+(x.note?` (${x.note})`:""))))));const kind=(label2,escort)=>h(doc2,"button","",{
"data-k":`e:kind:${escort}`,"aria-pressed":String(!!t.escort===escort),click:()=>set2(()=>setKind(t,escort))},label2);const left=[...s.book.values()].filter(x=>!(x.key in t.ships)&&!(t.escort&&MINERS.
includes(x.key))).map(x=>({key:x.key,name:s.name(x.key)})).sort((a,b)=>a.name.localeCompare(b.name));const add2=h(doc2,"select","f",{"data-k":"e:add","aria-label":tr("Add a ship"),change:()=>{if(add2.
value)set2(()=>{t.ships[add2.value]=1})}},h(doc2,"option","",{value:""},tr("Add a ship")),...left.map(x=>h(doc2,"option","",{value:x.key},x.name)));return h(doc2,"div","ed",{},h(doc2,"div","",{},h(doc2,
"label","",{},tr("Name"),name),h(doc2,"label","",{},tr("Used for"),to),t.to===MINE&&h(doc2,"div","t-seg kind",{role:"group","aria-label":tr("Kind")},kind(tr("Whole fleet"),false),kind(tr("Escort"),true)),
weight),h(doc2,"div","",{},...Object.keys(t.ships).map(k2=>this.shipRow(t,k2,s,set2,live)),left.length>0&&h(doc2,"div","sh",{},add2),this.carriers(t,s)),h(doc2,"footer","",{},save,...t.id?[copy,this.button(
"bad","e:del",tr("Delete"),()=>act.remove())]:[this.button("bad","e:cancel",tr("Cancel"),()=>act.cancel())]))}shipRow(t,k2,s,set2,live){const{doc:doc2}=this;const per=!!t.per?.includes(k2);const name=s.
name(k2);const how=h(doc2,"select","f",{"data-k":`e:per:${k2}`,"aria-label":tr`How ${name} is counted`,change:()=>set2(()=>setPer(t,k2,how.value==="1"))},h(doc2,"option","",{value:"1",selected:per},tr(
"per mining ship")),h(doc2,"option","",{value:"",selected:!per},tr("in total")));return h(doc2,"div",`sh${t.escort?" per":""}`,{},h(doc2,"span","",{},name),this.stepper(`e:n:${k2}`,name,per?.05:1,()=>t.
ships[k2]??0,v=>{t.ships[k2]=Math.max(per?.01:1,amount2(v,per));tidy(t,s.level);live()}),t.escort&&how,h(doc2,"button","x",{"data-k":`e:rm:${k2}`,"aria-label":tr`Remove ${name}`,click:()=>set2(()=>{delete t.
ships[k2];if(t.per)t.per=t.per.filter(x=>x!==k2);tidy(t,s.level)})},"×"))}carriers(t,s){const{doc:doc2}=this;const have2=t.ships.carrier??0;const roles=rolesFor(modeOf2(t.to)).filter(r=>(t.ships[CRAFT[r]]??
0)>0);if(t.escort||!have2||!roles.length)return null;const each=slots(s.level);const given=roles.reduce((a,r)=>a+(t.hangar[r]??0),0);return h(doc2,"div","car",{},h(doc2,"p","",{},h(doc2,"b","",{},tr("\
Carrier Hangar Assignment")),h(doc2,"span","",{},tr`${given} / ${have2} carriers`)),...roles.map(r=>{const craft=t.ships[CRAFT[r]];const n=t.hangar[r]??0;return h(doc2,"div","line",{},h(doc2,"span","",
{},tr`${ROLE_NAMES[r]} carriers`,h(doc2,"small","",{},tr`covers ${full(Math.min(craft,n*each[r]))} of ${full(craft)}`)),this.stepper(`e:h:${r}`,tr`Carriers for ${ROLE_NAMES[r]}`,1,()=>t.hangar[r]??0,v=>{
t.hangar[r]=Math.min(amount2(v,false),have2-(given-n),Math.ceil(craft/each[r]));tidy(t,s.level)}))}))}stepper(k2,label2,by,now2,to){const{doc:doc2,act}=this;const step=d=>{to(Math.max(0,Math.round((now2()+
d)*100)/100));act.redraw()};const input=h(doc2,"input","",{type:"text",inputmode:by<1?"decimal":"numeric",autocomplete:"off",maxlength:9,"data-k":k2,"aria-label":label2,focus:()=>input.select(),input:()=>to(
input.value),change:()=>{input.value=String(now2());this.after()},keydown:e=>{if(e.key==="Enter")input.blur()}});input.value=String(now2());return h(doc2,"span","st",{},h(doc2,"button","",{"data-k":`${k2}\
:-`,"aria-label":tr`Fewer ${label2}`,click:()=>step(-by)},"-"),input,h(doc2,"button","",{"data-k":`${k2}:+`,"aria-label":tr`More ${label2}`,click:()=>step(by)},"+"))}later=null;after(){const win2=this.
doc.defaultView;if(this.later!==null)win2.clearTimeout(this.later);this.later=win2.setTimeout(()=>{this.later=null;if(this.root.isConnected)this.act.redraw()},250)}};var modeOf2=to=>to==="go:raid"?"ra\
id":to==="go:garrison"?"defense":"orbital";function tidy(t,level){t.hangar=trim(t.hangar,t.ships,level,modeOf2(t.to))}function setKind(t,escort){if(!!t.escort===escort)return;if(escort){t.escort=true;
t.hangar={};for(const k2 of MINERS)delete t.ships[k2];return}for(const k2 of t.per??[])if(t.ships[k2])t.ships[k2]=Math.max(1,Math.round(t.ships[k2]));delete t.escort;delete t.per}function setPer(t,k2,per){
if(per){t.per=[...t.per??[],k2];return}t.per=(t.per??[]).filter(x=>x!==k2);t.ships[k2]=Math.max(1,Math.round(t.ships[k2]))}function retarget(t,to){t.to=to;if(to!==MINE)setKind(t,false);t.hangar=trim(t.
hangar,t.ships,99,modeOf2(to))}var STYLE7="nlc-templates-style";var SEND=`${TOOLS},${MINING2},${GENESIS}`;var ROW2="data-nlc-tpl-row";var UNDER="data-nlc-tpl-tabs";var LOOK_MS2=1e3;var BUSY_MS=120;var EVENTS=["input","change","clic\
k","keyup"];var REFUSED={full:word("Not saved: your browser’s storage for this site is full."),"too-big":word("Not saved: there is no room for more templates. Delete some first.")};var Templates=class{d;doc;store;on=false;who=null;windows=new Map;failed=new WeakSet;timer=null;ui=newTabUi();tab=null;button=null;constructor(d){
this.d=d;this.doc=d.win.document;this.store=new TemplateStore(d.saved)}load(who){this.who=who;this.asking?.close();this.store.load(who);this.ui=newTabUi(this.d.settings.left("templates"));for(const el2 of[
...this.windows.keys()])this.drop(el2);this.check()}otherTab(name){const{draft}=this.ui;const clean2=draft&&!this.dirty;if(!this.store.reloadIf(name))return;if(clean2&&draft.id)this.ui.draft=copyOf(this.
store.get(draft.id));this.check()}start(){if(this.on)return;this.on=true;addStyle(this.doc,STYLE7,TEMPLATES_CSS);for(const e of EVENTS)this.doc.addEventListener(e,this.onAct,true)}link(){if(this.linked)
return;this.linked=true;void this.d.game.ready().then(()=>this.check())}linked=false;asking=null;stop(){if(!this.on)return;this.on=false;for(const e of EVENTS)this.doc.removeEventListener(e,this.onAct,
true);if(this.timer!==null)this.d.win.clearTimeout(this.timer);this.timer=null;this.asking?.close();for(const el2 of[...this.windows.keys()])this.drop(el2);this.close();this.mark();this.button?.remove();
this.button=null;this.doc.getElementById(STYLE7)?.remove()}apply(on){if(on){this.start();this.check()}else this.stop()}changed(){this.check()}check(){if(!this.on||this.d.blocked())return;const here=this.
who!==null&&this.d.hub.player!==null;this.placeTab(here);this.d.before?.();if(!this.on||this.d.blocked())return;this.look(here);this.d.after?.()}onAct=e=>{const t=e.target?.closest?.(".fleet-tab[data-\
fleet-tab]");if(e.type==="click"&&t)this.close();for(const w of this.windows.values())if(w.filler.form.hands.contains(e.target)&&!w.box.root.contains(e.target))w.hand=Date.now();if(this.windows.size||
t)this.soon(30)};soon(ms){if(this.timer!==null)this.d.win.clearTimeout(this.timer);this.timer=this.d.win.setTimeout(()=>{this.timer=null;this.check()},ms)}name=key2=>this.d.game.text(`entities:ships.${key2}`,
this.book().get(key2)?.name??words(key2));known={from:null,book:new Map};book(){const from=this.d.game.shipDefs();if(from&&from!==this.known.from)this.known={from,book:new Map(from.filter(s=>s?.id&&s.
key).map(s=>[s.key,{id:s.id,key:s.key,name:String(s.name??s.key),hp:Number(s.hp)||0}]))};return this.known.book}get isOn(){return this.on}list(to){return this.store.for(to)}best(to){return this.store.
best(to)??null}choose(to,id3){const t=id3===null?null:this.store.get(id3);if(t)this.store.used(t);else this.store.none(to);for(const{filler}of this.windows.values())if(filler.form.target===to&&filler.
form.el.isConnected){if(t)filler.pick(t);else filler.none()}this.check()}form(el2){const w=this.windows.get(el2);return w?{form:w.filler.form,template:w.filler.template,busy:w.filler.busy,arriving:w.filler.
arriving,short:w.filler.short()}:null}tip(t){return lines(t,this.name).join("\n")}look(here){if(here&&this.doc.querySelector(SEND))this.link();const forms=here?findForms(this.doc,{camp:id3=>this.d.game.
campTier(id3),planet:()=>this.d.game.planet()}).filter(f=>!this.failed.has(f.el)):[];const seen=new Set;for(const f of forms){seen.add(f.el);if(!this.windows.has(f.el)&&this.d.hold?.(f)){this.soon(BUSY_MS);
continue}try{this.fillIn(f)}catch(e){console.warn("[Nexus Legacy Companion] Templates don’t work in this window, so the game’s own are shown.",e);this.failed.add(f.el);this.drop(f.el)}}for(const[el2,
w]of[...this.windows]){if(!el2.isConnected||!here)this.drop(el2);else if(!seen.has(el2)){if(!this.failed.has(el2))w.filler.leave();w.box.root.remove();this.giveBack(w)}}if(this.timer===null&&this.windows.
size)this.soon([...this.windows.values()].some(w=>w.filler.busy)?BUSY_MS:LOOK_MS2)}fillIn(form){let w=this.windows.get(form.el);if(!w){let now2=null;const at3=()=>now2?.form??form;const led=this.d.leads?.(
form)?form.target:null;const filler2=new Filler(form,{now:()=>Date.now(),best:to2=>this.d.settings.data.templates.fill||to2===led||this.d.leads?.(at3())?this.store.best(to2)??null:null,get:id3=>this.store.
get(id3),again:()=>!!this.d.host?.(at3()),left:f=>this.d.left?.(f)??null,loading:f=>!!this.d.game.fleetAt(Number(f.source)||0)?.loading},this.d.left?.(form)??null);now2=filler2;const made3={hand:0,filler:filler2,
row:null,box:new TemplatesBox(this.doc,{pick:id3=>{const t2=this.store.get(id3);if(t2){filler2.pick(t2);this.store.used(t2)}this.check()},saveTo:()=>{const t2=filler2.changedTemplate();if(t2)this.keep(
made3,t2)},saveNew:name=>this.keep(made3,{id:0,name,to:filler2.form.target,ships:filler2.form.picked,hangar:filler2.form.hangar})})};this.windows.set(form.el,w=made3)}else w.filler.look(form,w.hand);if(w.
row!==form.row)this.giveBack(w);w.row=form.row;const hide=form.whole?"all":"rest";if(form.row&&form.row.getAttribute(ROW2)!==hide)form.row.setAttribute(ROW2,hide);const{filler,box}=w;const t=filler.template;
const to=filler.changedTemplate();const list5=all=>all.map(([k2,n])=>`${n.toLocaleString("en-US")} ${this.name(k2)}`).join(", ");const short5=filler.short();const cannot=filler.cannot();const host=this.
d.host?.(form)??null;box.draw({bare:!!host,target:targetOf(form.target).name,saveTo:to&&t.name,canSaveNew:filler.canSaveNew,chips:this.store.for(form.target).map(x=>({id:x.id,name:x.name,tip:lines(x,this.
name).join("\n"),on:x.id===t?.id})),notes:[...filler.needsMiners?[{text:tr("Choose your mining ships. The escort follows."),warn:false}]:[],...short5.length?[{text:tr`${this.place(form)} is short ${list5(
short5)}`,warn:true}]:[],...cannot.length?[{text:tr`Can’t go here: ${cannot.map(this.name).join(", ")}`,warn:true}]:[]]});if(host){if(box.root.parentElement!==host)host.append(box.root)}else if(box.
root.nextElementSibling!==form.before)form.before.before(box.root)}place(f){const planet=f.source===""?this.d.game.planet():/^\d+$/.test(f.source)?Number(f.source):null;return planet!==null&&this.d.game.
planetName(planet)||f.sourceName||tr("This planet")}keep(w,t){const r=this.store.put(t);if("problem"in r){w.box.tell(tr(REFUSED[r.problem]),true);return false}const saved2=this.store.get(r.id);w.filler.
saved(saved2);this.store.used(saved2);w.box.tell(tr`Saved ${saved2.name}`);this.check();return true}giveBack(w){w.row?.removeAttribute(ROW2);w.row=null}drop(el2){const w=this.windows.get(el2);if(!w)return;
this.giveBack(w);w.box.remove();this.windows.delete(el2)}placeTab(here){const found2=here?findRelied(this.doc,FLEET_PLACES.after):null;const beside=found2&&"ok"in found2?found2.ok:null;if(!beside){this.
close();this.button?.remove();return}this.link();if(!this.button){this.button=this.doc.createElement("button");this.button.type="button";this.button.className="fleet-tab nlc-tab";const icon=this.doc.createElement(
"span");icon.className="nlc-tab-icon";icon.setAttribute("aria-hidden","true");this.button.append(icon,tr("Templates"));this.button.setAttribute("aria-pressed","false");this.button.addEventListener("cl\
ick",()=>this.open())}if(beside.nextElementSibling!==this.button)beside.after(this.button);this.mark();const{tab:tab2}=this;if(!tab2){if(this.kept)this.open();return}if(!tab2.page.isConnected||!tab2.tabs.
contains(this.button)||tab2.page.dataset.fleetSection!==tab2.section)return this.close();if(tab2.view.root.previousElementSibling!==tab2.tabs)tab2.tabs.after(tab2.view.root);this.draw()}open(){const page=this.
button?.closest(FLEET_PLACES.page.selector);if(this.tab||!page)return;let tabs=this.button;while(tabs.parentElement!==page)tabs=tabs.parentElement;const was=tabs.querySelector(".fleet-tab.active:not(.\
nlc-tab)");was?.classList.remove("active");was?.setAttribute("aria-pressed","false");this.button.classList.add("active");this.button.setAttribute("aria-pressed","true");this.remember(true);this.tab={view:new TemplatesView(
this.doc,this.acts),page,tabs,section:page.dataset.fleetSection,was};try{this.draw();tabs.setAttribute(UNDER,"");tabs.after(this.tab.view.root)}catch(e){console.warn("[Nexus Legacy Companion] The Temp\
lates tab could not be drawn.",e);this.close()}}get kept(){return!!this.d.win.history.state?.nlcTemplates}remember(on){if(this.kept===on)return;const{nlcTemplates:_,...rest}=this.d.win.history.state??
{};this.d.win.history.replaceState(on?{...rest,nlcTemplates:true}:rest,"")}close(){const{tab:tab2}=this;if(!tab2)return;this.tab=null;if(tab2.page.isConnected)this.remember(false);tab2.view.remove();tab2.
tabs.removeAttribute(UNDER);tab2.was?.classList.add("active");tab2.was?.setAttribute("aria-pressed","true");this.button?.classList.remove("active");this.button?.setAttribute("aria-pressed","false")}mark(){
const id3="nlc-tpl-unsaved";const at3=this.doc.getElementById(id3);if(!this.on||!this.dirty)return void at3?.remove();if(at3)return;const m=this.doc.createElement("div");m.id=id3;m.className="nlc-unsa\
ved-modal";m.setAttribute("aria-hidden","true");this.doc.body.append(m)}draw(){this.mark();if(!this.tab||this.d.blocked())return;this.ui.shut=new Set(this.d.settings.left("templates").shut??[]);this.tab.
view.draw({ui:this.ui,list:this.store.kept.list,book:this.book(),name:this.name,level:this.d.game.researchLevel("carrier_operations")})}get dirty(){const{draft}=this.ui;if(!draft)return false;return draft.
id?JSON.stringify(draft)!==JSON.stringify(copyOf(this.store.get(draft.id))):!!draft.name.trim()||total2(draft.ships)>0}leave(then){if(!this.dirty)return then();this.asking=ask(this.doc,tr("Discard you\
r changes?"),"",tr("Keep editing"),tr("Discard"),then)}edit(t){this.ui.draft=copyOf(t);this.draw()}acts={redraw:()=>this.draw(),sort:()=>{const{sort}=this.ui;this.d.settings.leave("templates",{sort:sort?
sortText(sort):void 0});this.draw()},section:g=>{this.d.settings.leave("templates",{shut:flipSection(this.d.settings.left("templates").shut,[],g)});this.draw()},open:id3=>{const same2=this.ui.draft?.id===
id3;this.leave(()=>this.edit(same2?null:this.store.get(id3)))},create:()=>this.leave(()=>{this.edit({id:0,name:"",to:"gen:outpost:0",ships:{},hangar:{}});this.tab?.view.root.querySelector('[data-k="e:\
name"]')?.focus()}),cancel:()=>this.leave(()=>this.edit(null)),save:()=>{const t=this.ui.draft;if(t)this.write({...t,name:t.name.trim()},false)},copy:()=>{const t=this.ui.draft;if(t)this.write({...t,id:0,
name:tr`${t.name.trim().slice(0,NAME_MAX-tr`${""} copy`.length)} copy`},true)},remove:()=>{const t=this.ui.draft&&this.store.get(this.ui.draft.id);if(!t)return this.edit(null);this.asking=ask(this.doc,
tr`Delete ${t.name}?`,tr("It can’t be brought back."),tr("Keep"),tr("Delete"),()=>{const r=this.store.remove(t.id);if(r!=="saved")this.tab?.view.tell(tr(REFUSED[r]),true);else this.edit(null)})},bring:()=>{
this.asking=askBring(this.doc,this.offers(),chosen3=>{const r=this.store.add(chosen3.map(o=>({...o.t,id:0})));if("problem"in r)return tr(REFUSED[r.problem]);this.tab?.view.tell(chosen3.length===1?tr`Brought in ${chosen3[0].
t.name}`:tr`Brought in ${chosen3.length} templates`);this.draw();return""})}};write(t,open2){const r=this.store.put(t);if("problem"in r)return this.tab?.view.tell(tr(REFUSED[r.problem]),true);this.edit(
open2?this.store.get(r.id):null);this.tab?.view.tell(tr`Saved ${t.name}`)}async offers(){await this.d.game.ready();const game=await this.d.game.fleetTemplates();const book2=new Map([...this.book().values()].
map(s=>[s.id,s]));const{list:list5}=this.store.kept;const all=[...game&&book2.size?fromGame(game,book2):[],...fromOld(this.d.saved.readOldTemplates())];return{list:all.filter(o=>!have(o,list5)),missing:!game||
!book2.size}}};var copyOf=t=>t?structuredClone(t):null;var TABS2=["genesis","xeno","expeditions","patrol","wormholes","pirates"];var isInline=t=>t==="expeditions"||t==="patrol";var CHOICES={expeditions:[{key:"zone",options:["dead","rift"]},{key:"depth",options:[
"1","2","3","4"]}],patrol:[{key:"mode",options:["watch","sweep","hunt","salvage"]},{key:"coverage",options:["orbital","system","route"]},{key:"hours",options:["2","4","8","12"]}]};var DIG={key:"dig",options:[
"careful","fast"]};var RETREAT={key:"retreat",options:["null","0.3","0.5"]};var ALL2=[...CHOICES.expeditions,...CHOICES.patrol,DIG,RETREAT];var NEAR="near";var id2=v=>Number.isInteger(v)&&v>0?v:null;function readKept3(raw2){
const out2={from:{},set:{},route:id2(raw2?.route)};for(const t of TABS2){const v=raw2?.from?.[t];if(id2(v))out2.from[t]=v;else if(v===NEAR&&!isInline(t)&&t!=="xeno")out2.from[t]=NEAR}for(const c of ALL2)
if(c.options.includes(raw2?.set?.[c.key]))out2.set[c.key]=raw2.set[c.key];return out2}function distance(p,to){return!to||p.x===null||p.y===null||to.x===null||to.y===null?null:Math.hypot(to.x-p.x,to.y-
p.y)}var ly=d=>`${(d>=10?Math.round(d):Math.round(d*10)/10).toLocaleString("en-US")} ${tr("ly")}`;function label(p,to){const d=distance(p,to);return d===null?p.name:`${p.name}, ${ly(d)}`}function covers(home,want){
const all=Object.entries(want);if(!home||!all.length)return 2;return all.every(([k2,n])=>(home[k2]??0)>=n)?2:all.some(([k2])=>(home[k2]??0)>0)?1:0}var allowed=(planets,dead)=>dead?planets.filter(p=>p.
dead):planets;function nearest(planets,to,now2,fit){const far=p=>distance(p,to)??(p.id===now2?0:Number.MAX_VALUE);return[...planets].sort((a,b)=>fit(b)-fit(a)||far(a)-far(b))[0]??null}function kinds(names){
const n=new Map;for(const x of names)n.set(x,(n.get(x)??0)+1);return[...n].map(([k2,c])=>c>1?`${c} ${k2}`:k2).join(", ")}function away(a,now2,span2){const left=a.until!==null&&a.until>now2?span2(Math.
round((a.until-now2)/1e3)):"";if(a.mission)return left?tr`Back in ${left}`:tr("On a mission");if(a.status==="ready")return a.place?tr`At ${a.place}`:tr("On another planet");if(a.status==="travelling")
return left?tr`Arrives in ${left}`:tr("On the way");return left?tr`Ready in ${left}`:tr("Not ready")}var NEEDS={dead:[["stealth_ship",2],["hacker_ship",1]],rift:[["scout",1]]};function why(s,name){const free2=Math.
max(0,s.total-s.used);if(s.tab==="expeditions"&&s.total>0&&!free2)return`${s.total===2?tr("Both expeditions are out."):tr`All ${s.total} expeditions are out.`}${s.back&&` ${s.back}`}`;if(s.tab==="patr\
ol"&&s.cost>free2)return many(free2,"This patrol uses {0}, and {1} of {2} is free.","This patrol uses {0}, and {1} of {2} are free.",s.cost,free2,s.total);if(s.route)return s.route==="planet"?tr("Choo\
se the second planet below."):tr("Choose the system to patrol below.");if(!Object.values(s.picked).some(n=>n>0))return tr("No ships are picked.");const short5=s.tab==="expeditions"?(NEEDS[s.set.zone??
""]??[]).filter(([k2,n])=>(s.picked[k2]??0)<n):[];if(short5.length)return tr`This zone needs at least ${and(short5.map(([k2,n])=>`${n} ${name(k2)}`))}.`;if(s.says)return s.says;return s.set.mode==="hu\
nt"?tr("A Hunt needs recon ships, such as Scouts."):tr("The game can’t send this fleet. Look at its send button below.")}var KINDS4=[["dark",word("Dark Matter Rift")],["quantum",word("Quantum Cluster")],["plasma",word("Plasma Nebula")],["gas",word("Gas Cloud")],["ice",word("Ice Field")],["ore",word("Ore Belt")]];var isKind=k2=>KINDS4.
some(([x])=>x===k2);var MINED=[["darkMatter","dark"],["quantumDust","quantum"],["plasmaCore","plasma"],["cryoIce","ice"]];var MOST_BELTS=10;var USED_MS=6*36e5;function readBelts(systems){const out2=[];
for(const s of systems){if(s?.securityZone!=="dead"||s.questKey||!isKind(s.fieldType))continue;const spot2={x:at(s.systemX),y:at(s.systemY)};for(const f of Array.isArray(s.fields)?s.fields:[]){const id3=Number(
f?.id);const left=Number(f?.remaining);const name=String(f?.name??"");if(id3>0&&left>0&&left>=Number(f.capacity)&&!/eruption/i.test(name))out2.push({id:id3,name:named5(name,String(s.systemName??""))||
String(id3),kind:s.fieldType,spot:spot2,richness:Number(f.richness)||0,left})}}return out2}var named5=(belt,system)=>system&&!belt.includes(system)?[belt,system].filter(Boolean).join(", "):belt;var at=v=>v!==
null&&v!==void 0&&v!==""&&Number.isFinite(Number(v))?Number(v):null;var spotOf=(x,y)=>at(x)===null||at(y)===null?null:{x:at(x),y:at(y)};var RICH=[1.2,3];var green=richness=>Math.round(Math.min(1,Math.
max(0,(richness-RICH[0])/(RICH[1]-RICH[0])))*100);function listBelts(all,kind,from,taken){return all.filter(b=>b.kind===kind&&!taken.has(b.id)).map(b=>({...b,far:from&&from.x!==null&&from.y!==null?distance(
{x:from.x,y:from.y},b.spot):null})).sort((a,b)=>(a.far??Infinity)-(b.far??Infinity)||b.richness-a.richness||a.id-b.id).slice(0,MOST_BELTS)}function takenBelts(outposts,missions2,used,now2){const out2=new Set(
used.filter(([,t])=>now2-t<USED_MS).map(([id3])=>id3));for(const o of outposts){const id3=Number(o?.asteroidField?.id??o?.asteroidFieldId);if(id3>0)out2.add(id3)}for(const m of missions2){const over=[
"returning","completed","cancelled"].includes(m?.status);if(!over&&(m?.missionType==="mine"||m?.missionType==="relocate_outpost")&&Number(m.targetFieldId)>0)out2.add(Number(m.targetFieldId))}return out2}
function startKind(outpost3,last){const now2=outpost3?.asteroidField?.fieldType;if(isKind(now2))return now2;if(isKind(last))return last;let best2="ore";let most=0;for(const[r,kind]of MINED){const n=Number(
outpost3?.[r])||0;if(n>most){most=n;best2=kind}}return best2}function readCost(e){const hydrogen=at(e?.fuelCost);const seconds=at(e?.travelTime);const have2=at(e?.availableHydrogen);const enough=typeof e?.
hasEnoughHydrogen==="boolean"?e.hasEnoughHydrogen:have2===null||hydrogen===null?null:have2>=hydrogen;if(hydrogen===null||seconds===null||enough===null)return null;return{name:named5(String(e.targetFieldName??
""),String(e.targetSystemName??"")),far:at(e.distance),hydrogen,seconds,enough,have:have2}}var MOST_KNOWN=60;function readMemory(v){const last={};for(const[id3,k2]of Object.entries(v?.last&&typeof v.last===
"object"?v.last:{}).slice(-MOST_KNOWN)){const spot2=spotOf(k2?.x,k2?.y);if(Number(id3)>0)last[id3]={...isKind(k2?.kind)?{kind:k2.kind}:{},...spot2?{x:spot2.x,y:spot2.y}:{}}}return{last,used:(Array.isArray(
v?.used)?v.used:[]).filter(u=>Array.isArray(u)&&Number(u[0])>0&&typeof u[1]==="number").map(u=>[Number(u[0]),u[1]]).slice(-MOST_KNOWN)}}function learn(m,outposts){if(!outposts.length)return;const old=m.
last;m.last={};for(const o of outposts){const spot2=spotOf(o.x,o.y);const k2={...old[o.id],...isKind(o.belt)?{kind:o.belt}:{},...spot2?{x:spot2.x,y:spot2.y}:{}};if(Object.keys(k2).length)m.last[o.id]=
k2}}var MINED2=[{kind:"ore",get name(){return tr("Ore")},image:"ore",ships:["miner","excavator"]},{kind:"gas",get name(){return tr("Hydrogen")},image:"hydrogen",ships:["gas_collector","excavator"]},{kind:"\
ice",get name(){return tr("Cryo-Ice")},image:"cryo_ice",ships:["ice_drill","excavator"]},{kind:"plasma",get name(){return tr("Plasma Core")},image:"plasma_core",ships:["miner","excavator"]},{kind:"qua\
ntum",get name(){return tr("Quantum Dust")},image:"quantum_dust",ships:["gas_collector"]},{kind:"dark",get name(){return tr("Dark Matter")},image:"dark_matter",ships:["ice_drill"]}];var minedOf=kind=>MINED2.
find(m=>m.kind===kind)??MINED2[0];var EXCAVATOR="excavator";var MINING_SHIPS2=[...MINERS,EXCAVATOR];var SHIP_NAMES=said({miner:word("Mining Vessel"),gas_collector:word("Gas Collector"),ice_drill:word(
"Ice Drill"),excavator:word("Excavator")});var HAULERS=["freighter","salvaged_freighter"];var mines2=(kind,ship2)=>ship2===EXCAVATOR||minedOf(kind).ships.includes(ship2)||kind==="ore"&&HAULERS.includes(
ship2);var isGuard=ship2=>!MINING_SHIPS2.includes(ship2)&&!HAULERS.includes(ship2);var ZONES=[["dead",word("Dead Space")],["open",word("Open Space")],["sentinel",word("Sentinel Space")],["rift",word("\
Rift")]];var zoneName=zone=>tr(ZONES.find(([z])=>z===zone)?.[1]??zone);var num7=v=>v!==null&&v!==void 0&&v!==""&&Number.isFinite(Number(v))?Number(v):null;function readFields(systems){const out2=[];for(const s of systems){
if(s?.questKey||s?.allianceLocked||!isKind(s?.fieldType))continue;const spot2={x:num7(s.systemX),y:num7(s.systemY)};const at3=String(s.systemName??"");for(const f of Array.isArray(s.fields)?s.fields:[]){
const id3=Number(f?.id);const left=Number(f?.remaining);if(!(id3>0)||!(left>0))continue;const name=String(f.name??"");out2.push({id:id3,name:(at3&&!name.includes(at3)?[name,at3].filter(Boolean).join("\
, "):name)||tr`Belt ${id3}`,system:Number(s.systemId)||0,zone:String(s.securityZone??""),kind:s.fieldType,spot:spot2,richness:Number(f.richness)||0,left,percent:Math.min(100,left/(Number(f.capacity)||
left)*100),dead:s.requiresDeadPlanetOrigin===true})}}return out2}var MOST_FIELDS=10;function listFields(all,f,from,out2,n=MOST_FIELDS){const l=[];for(const b of all){if(b.kind!==f.kind||f.zone&&b.zone!==
f.zone||b.richness<f.rich||b.percent<f.left||b.dead&&!from.dead||out2(b.id))continue;const far=distance(from,b.spot);if(far!==null)l.push({...b,far})}return l.sort((a,b)=>a.far-b.far||b.left-a.left||a.
id-b.id).slice(0,n)}var efficiency=ships=>1/(1+.00325*Math.max(0,ships-20));var loss=ships=>{const n=100-Math.round(efficiency(ships)*100);return n?`−${n}%`:"0%"};var comes=(kind,k2,home)=>mines2(kind,
k2)||isGuard(k2)&&(!home[k2]?.civil||k2==="tanker");var has3=(home,k2)=>home[k2]?.n??0;var sum=(ships,of2)=>Object.entries(ships).reduce((a,[k2,n])=>a+n*of2(k2),0);var holdOf=(ships,home,kind)=>sum(ships,
k2=>mines2(kind,k2)?home[k2]?.hold??0:0);var miningOf=(ships,kind)=>sum(ships,k2=>mines2(kind,k2)?1:0);var escortOf=(ships,kind)=>sum(ships,k2=>mines2(kind,k2)?0:1);function others(o,n){const all=o.template?
wanted3(o.template,n):n>0?{[EXCAVATOR]:1}:{};const{[o.main]:_,...rest}=all;return Object.fromEntries(Object.entries(rest).filter(([k2])=>comes(o.kind,k2,o.home)&&(k2!==EXCAVATOR||o.main!==EXCAVATOR)))}
function follow(o,n){return Object.fromEntries(Object.entries(others(o,n)).map(([k2,q])=>[k2,Math.min(q,has3(o.home,k2))]).filter(([,q])=>q>0))}function plan(o,left,want){const{home,main,template:t,kind,
planet,name}=o;const why2=Object.keys(t?.ships??{}).filter(k2=>!comes(kind,k2,home)).map(k2=>tr`${name(k2,2)} can’t go to ${minedOf(kind).name} belts, so they stay here.`);if(t&&!t.escort){const ships={};
for(const[k2,n2]of Object.entries(t.ships)){if(!comes(kind,k2,home))continue;const m=Math.min(n2,has3(home,k2));if(m>0)ships[k2]=m;if(m<n2)why2.push(tr`${planet} has ${full(has3(home,k2))} of ${full(n2)} ${name(
k2,n2)}.`)}const no2=!Object.keys(t.ships).some(k2=>mines2(kind,k2))?tr`This template has no ship that mines ${minedOf(kind).name}`:!miningOf(ships,kind)?tr`None of this template’s mining ships are on ${planet}`:
"";return{ships,why:why2,no:no2}}if(!has3(home,main))return{ships:{},why:why2,no:tr`No ${name(main,0)} on ${planet}`};const hold2=home[main].hold;if(!(hold2>0))return{ships:{},why:why2,no:tr`The game doesn’t say how much a ${name(
main)} can carry`};const per=new Set(t?.per??[]);const once=follow(o,1);const fixed=sum(once,k2=>!per.has(k2)&&mines2(kind,k2)?home[k2].hold:0);const each=[...per].reduce((a,k2)=>a+(k2!==main&&(k2!==EXCAVATOR||
main!==EXCAVATOR)&&mines2(kind,k2)&&has3(home,k2)?t.ships[k2]*home[k2].hold:0),0);const need2=Math.ceil(Math.max(0,left-fixed)/(hold2+each));const asked2=want??Math.max(o.least,1,need2);let n=Math.min(
asked2,has3(home,main));const all=Math.max(o.least,need2);if(n<all)why2.push(n<need2?tr`This belt needs ${full(need2)} ${name(main,need2)}. ${planet} has ${full(has3(home,main))}.`:tr`${planet} has only ${full(
n)} ${name(main,n)}.`);let short5="";for(const k2 of Object.keys(others(o,1))){if(!per.has(k2)){const q=t?.ships[k2]??0;if(has3(home,k2)<q)why2.push(tr`${planet} has ${full(has3(home,k2))} of ${full(q)} ${name(
k2,q)}.`);continue}const most=Math.floor(+(has3(home,k2)/t.ships[k2]).toFixed(4));if(most<n){n=most;short5=k2}}if(short5&&n<all)why2.push(n<need2?tr`The ${name(short5,2)} on ${planet} are enough for ${full(
n)} ${name(main,n)}. This belt needs ${full(need2)}.`:tr`The ${name(short5,2)} on ${planet} are enough for only ${full(n)} ${name(main,n)}.`);if(n<1)return{ships:{},why:[],no:has3(home,short5)?tr`Too few ${name(
short5,0)} on ${planet} for this template`:tr`No ${name(short5,0)} on ${planet}, and this template needs them`};return{ships:{[main]:n,...follow(o,n)},why:why2,no:""}}var SMALL_FLEET=20;var perPirate=zone=>zone===
"rift"?5:10;var SENTINEL_SAFE=5;function tooFew(ships,kind,main,least,zone,name){const all=miningOf(ships,kind);const n=all-(main&&main!==EXCAVATOR?Math.min(1,ships[EXCAVATOR]??0):0);if(n>=least||zone===
"sentinel"&&all<=SENTINEL_SAFE)return"";const says=tr`Fewer than ${full(least)} ${main&&n===(ships[main]??0)?name(main,2):tr("mining ships")}, your minimum.`;return n<SMALL_FLEET?`${says} ${tr`Pirates bring as much against a few mining ships as against ${String(
perPirate(zone))}, so a small fleet needs more escorts per mining ship.`}`:says}function cause(o,left,ships){const p=plan(o,left);const same2=(a,b)=>Object.keys({...a,...b}).every(k2=>(a[k2]??0)===(b[k2]??
0));return!p.no&&same2(p.ships,ships)?p.why:[]}var inOrder=(ships,main,kind)=>Object.keys(ships).sort((a,b)=>Number(b===main)-Number(a===main)||Number(mines2(kind,b))-Number(mines2(kind,a)));function readEstimate(e){
const hydrogen=num7(e?.fuelCost);const seconds=num7(e?.travelTime);if(hydrogen===null||seconds===null)return null;const have2=num7(e.hydrogenAvailable);return{hydrogen,have:have2,seconds,hold:num7(e.miningCargoCapacity),
enough:typeof e.sufficient==="boolean"?e.sufficient:have2===null||have2>=hydrogen,inRange:e.inRange!==false,highway:!!e.highway}}var within2=(v,most)=>{const n=Number(v);return Number.isFinite(n)&&n>0?
Math.min(n,most):0};var MOST_RICH=99;var typed=(text,most)=>within2(text.trim().replace(",",".").replace(/%$/,""),most);function readChosen(v){return{from:Number.isInteger(v?.from)&&v.from>0?v.from:null,
kind:isKind(v?.kind)?v.kind:"ore",main:Object.fromEntries(MINED2.flatMap(m=>m.ships.includes(v?.main?.[m.kind])?[[m.kind,v.main[m.kind]]]:[])),zone:ZONES.some(([z])=>z===v?.zone)?v.zone:"",rich:within2(
v?.rich,MOST_RICH),left:within2(v?.left,100)}}var shipArt=key2=>itemArt("shipyard",key2,"");var resArt2=image=>`/images/resources/${image}.webp`;function pill(doc2,richness){const e=h(doc2,"span","rich",{},`×${richness.toFixed(2)}`);e.style.setProperty(
"--g",`${green(richness)}%`);return e}function options(doc2,at3,list5,now2){const key2=JSON.stringify(list5);if(key2!==at3.dataset.was&&!(at3.dataset.was&&doc2.activeElement===at3)){at3.dataset.was=key2;
at3.replaceChildren(...list5.map(([v,text])=>h(doc2,"option","",{value:v},text)))}if(at3.value!==now2)at3.value=now2}var MiningTable=class extends Sheet{act;from;template;zone;constructor(doc2,act,chosen3){
super(doc2,()=>0,[["bar","div","bar"],["kinds","div","kinds"],["ships","div","ships"],["table","div","t-panel t-scroll"]]);this.act=act;this.root.classList.add("nlc-mn");const select=(k2,change)=>{const s=h(
doc2,"select","",{"data-k":k2,change:()=>change(s.value)});return s};const box=(k2,value,unit,input)=>{const i=h(doc2,"input","",{"data-k":k2,inputmode:"decimal",autocomplete:"off",placeholder:tr("any"),
value:value||"",input:()=>input(i.value)});return h(doc2,"span","",{},i,unit)};this.from=select("from",v=>act.planet(Number(v)));this.template=select("template",v=>act.template(Number(v)||null));this.
zone=select("zone",v=>act.zone(v));const label2=(text,at3)=>h(doc2,"label","",{},text,at3);this.at("bar").append(label2(tr("Launch planet"),this.from),label2(tr("Template"),this.template),label2(tr("S\
pace"),this.zone),label2(tr("Min. richness"),box("rich",chosen3.rich,"",act.rich)),label2(tr("Min. left"),box("left",chosen3.left," %",act.left)));this.at("kinds").setAttribute("role","group");this.at(
"kinds").setAttribute("aria-label",tr("Resource"));this.root.prepend(h(doc2,"h4","tab-section-title",{},tr("Launch Mining")))}draw(s){const{doc:doc2}=this;options(doc2,this.from,s.planets,String(s.planet));
options(doc2,this.template,s.templates,s.template);this.template.dataset.tip=s.templateTip;options(doc2,this.zone,[["",tr("All")],...s.zones.map(([z,name])=>[z,tr(name)])],s.chosen.zone);this.part("ki\
nds",[s.kinds,s.chosen.kind],()=>s.kinds.map(k2=>this.choice(`kind:${k2.kind}`,"kind",k2.kind===s.chosen.kind,k2.off?tr("No belts right now"):"",()=>this.act.kind(k2.kind),this.img(resArt2(k2.image),""),
k2.name)));this.part("ships",[s.mining,s.guards],()=>[h(doc2,"div","",{},h(doc2,"p","",{},tr("Mining ships")),h(doc2,"div","g",{role:"group","aria-label":tr("Mining ships")},...s.mining.map(t=>this.tile(
t)))),s.guards.length>0&&h(doc2,"div","",{},h(doc2,"p","",{},tr("Escort")),h(doc2,"div","g",{},...s.guards.map(t=>this.tile(t))))]);this.placed(s.rows.map(r=>r.field.id).join());this.part("table",[s.rows,
s.resting,s.rows.length?"":s.note,s.again,s.head,s.wide],()=>{const again=s.again&&this.button("q2","again",tr("Ask again"),()=>this.act.again());const rows2=s.rows.length?s.rows.map((r,i)=>this.row(r,
i,s.resting)):[h(doc2,"tr","",{},h(doc2,"td","none",{colspan:9,role:"status"},s.note,again))];const head=(cls,text)=>h(doc2,"th",cls,{scope:text?"col":void 0},text);const t=h(doc2,"table","",{},h(doc2,
"thead","",{},h(doc2,"tr","",{},head("l belt",tr("Belt")),head("l zone",tr("Space")),head("far",tr("Distance")),head("ri",tr("Richness")),head("left",tr("Left")),head("n",s.head),head("eff",tr("Effici\
ency loss")),head("esc",tr("Escort")),head("do",""))),h(doc2,"tbody","",{},...rows2));t.style.setProperty("--wide",`${s.wide}ch`);return[t]})}choice(k2,cls,on,off2,click,...kids){return h(this.doc,"bu\
tton",cls,{"data-k":k2,"aria-pressed":String(on),"aria-disabled":off2?"true":void 0,"data-tip":off2||void 0,click:()=>{if(!off2)click()}},...kids)}tile(t){const{doc:doc2}=this;const cls=`tile${t.n===0?
" zero":""}${t.gray?" gray":""}`;const kids=[this.img(shipArt(t.ship),""),h(doc2,"span","",{},t.name,h(doc2,"b","",{},t.n===null?"…":full(t.n)))];return t.pick?this.choice(`ship:${t.ship}`,cls,t.on,
t.off,()=>this.act.main(t.ship),...kids):h(doc2,"div",cls,{},...kids)}row(r,i,resting){const{doc:doc2}=this;const{field:f}=r;const td=(cls,a,...k2)=>h(doc2,"td",cls,a,...k2);const b=this.button("",`la\
unch:${i}`,tr("Launch"),()=>this.act.go(f.id),r.off||resting);b.setAttribute("aria-label",tr`Launch to ${f.name}`);return h(doc2,"tr","row",{},td("l belt",{},this.planet(`belt:${i}`,f.name,()=>this.act.
open(f.system))),td("l zone",{},zoneName(f.zone)),td("far",{},ly(f.far)),td("ri",{},pill(doc2,f.richness)),td("left",{},full(f.left),h(doc2,"small","",{},`${Math.max(1,Math.floor(f.percent))}%`)),td(`\
n${r.why?" few":""}`,{"data-tip":r.why||void 0},r.n?full(r.n):"—"),td("eff",{"data-tip":r.lostTip||void 0},r.lost.replace("−","")||"—"),td("esc",{"data-tip":r.fleet||void 0},r.escort?full(r.escort):
"—"),td("do",{},b))}};var MiningWindow=class extends Sheet{act;boxes=new Map;counts=new Map;constructor(doc2,act){super(doc2,()=>0,[["about","div","about"],["ships","div",""],["lead","div","lead"],[
"sums","div",""],["warn","div",""],["table","div","foot"]]);this.act=act;this.root.classList.add("nlc-mw");this.at("warn").setAttribute("role","status")}draw(s){const{doc:doc2}=this;const{field:f}=s;this.
part("about",f.id,()=>[h(doc2,"span","",{},this.img(resArt2(s.kind.image),""),s.kind.name),h(doc2,"span","",{},zoneName(f.zone)),h(doc2,"span","",{},ly(f.far)),pill(doc2,f.richness),h(doc2,"span","",{},
tr`${full(f.left)} left (${Math.max(1,Math.floor(f.percent))}%)`)]);this.part("ships",[s.ships.map(({n:_,...x})=>x),s.sending],()=>{this.boxes.clear();return[h(doc2,"table","",{},h(doc2,"tbody","",{},
...s.ships.map(x=>{const i=h(doc2,"input","",{"data-k":`n:${x.ship}`,inputmode:"numeric",autocomplete:"off","aria-label":x.name,value:x.n,disabled:s.sending,input:()=>this.act.set(x.ship,Number(i.value.
replace(/\D/g,""))),change:()=>{i.value=String(this.counts.get(x.ship)??0)},keydown:e=>{if(e.key==="Escape")this.act.leave()}});this.boxes.set(x.ship,i);return h(doc2,"tr","",{},h(doc2,"td","l",{},this.
img(shipArt(x.ship),""),x.name),h(doc2,"td","here",{},tr`${full(x.here)} here`),h(doc2,"td","num",{},i),h(doc2,"td","mx",{},x.max&&this.button("q2","max",tr("Max"),()=>this.act.max(),s.sending)))})))]});
this.counts=new Map(s.ships.map(x=>[x.ship,x.n]));for(const x of s.ships){const i=this.boxes.get(x.ship);if(i.value!==String(x.n)&&!(doc2.activeElement===i&&!i.value&&!x.n))i.value=String(x.n)}this.part(
"lead",[s.leader,s.sending],()=>{if(!s.leader)return[];const{on,no:no2}=s.leader;return[h(doc2,"button","",{"data-k":"leader",role:"checkbox","aria-checked":String(on),"aria-disabled":no2||s.sending?"\
true":void 0,"aria-label":no2?tr`Leader: ${no2}`:tr("Leader"),click:()=>{if(!no2&&!s.sending)this.act.lead()}},h(doc2,"i","",{"aria-hidden":true}),h(doc2,"span","",{},tr("Send the leader along"))),no2&&
h(doc2,"span","no",{},no2)]});this.part("sums",[s.hold,s.few,s.work,s.workTip,s.travel,s.hydrogen,s.short,s.retreat,s.highway],()=>{const line=(name,text,cls="",tip)=>[h(doc2,"dt","",{},name),h(doc2,"\
dd",cls,{"data-tip":tip},text)];return[h(doc2,"dl","",{},...line(tr("Hold"),s.hold,s.few?"few":""),...line(tr("Mining efficiency"),s.work,"",s.workTip),...line(tr("Travel, one way"),s.travel),...line(
tr("Hydrogen"),s.hydrogen,s.short?"short":""),...s.retreat?line(tr("Escort retreats at"),s.retreat,"",tr("As you last chose in the game’s own mining window")):[],...s.highway?line(tr("Galactic Highw\
ay"),tr("Yes"),"",tr("As you last chose in the game’s own mining window")):[])]});this.part("warn",s.warn,()=>s.warn.map(x=>h(doc2,"p","",{},x)));this.part("table",[s.off,s.sending],()=>[this.button(
"","send",s.sending?tr("Sending…"):tr("Send fleet"),()=>this.act.send(),s.off)])}focus(){this.at("table").querySelector("button")?.focus({preventScroll:true})}};var PAGE3={page:".fleet-page[data-fleet-section]",body:".fleet-tab-content"};var INLINE2={panel:".patrol-v2",cap:".patrol-v2-capbar",used:".capbar-num",cost:".patrol-v2-chip strong",choices:".patrol-v\
2-split",send:".patrol-v2-dispatch",says:".patrol-v2-dispatch~.patrol-v2-warn",not:".patrol-v2-ship-grid,.patrol-v2-presets,.nlc-t",hunt:".patrol-hunt-target",hunted:".patrol-hunt-target-selected",leader:"\
.leadership-dispatch-option",attach:".leadership-dispatch-option-action.attach"};var XENO={there:".xeno-chain-layout,.xeno-empty",site:".xeno-site:not(.pending)",dig:".xeno-actions .xeno-btn.primary",
window:".xeno-dig-modal"};var GENESIS2={tab:".genesis-tab",base:".genesis-base-card",core:".genesis-core-signal",actions:".genesis-base-actions",window:".genesis-attack-modal"};var CAMPS={tab:".fleet-\
section",card:".pirate-camp-card:not(.leadership-quest-base)",button:".btn-danger"};var OUTPOST={page:".outpost-detail",button:".outpost-detail .outpost-hero-actions .entity-btn-action"};var SURVEYS={
tab:'.fleet-page[data-fleet-section="surveys"] .surveys-tab'};var HOLES={tab:".wormholes-tab",card:".wormhole-card",button:".wormhole-btn.dispatch"};var MINING_PAGE={tabs:".mining-page>.mining-tabs",first:"\
.mining-tab"};var SHOWN=10;function readSystems(raw2){return raw2.filter(s=>s?.visibility==="full"&&Number(s.id)>0&&Number.isFinite(s.x)&&Number.isFinite(s.y)).map(s=>({id:Number(s.id),name:String(s.name||tr`System ${s.
id}`),x:s.x,y:s.y,dead:s.requiresDeadPlanetOrigin===true}))}function byDistance(systems,from){return systems.filter(s=>!s.dead||from.dead).flatMap(s=>{const far=distance(from,s);return far===null?[]:[
{id:s.id,name:s.name,far}]}).sort((a,b)=>a.far-b.far||a.id-b.id)}function nearestOf(sorted3,out2,n=SHOWN){const l=[];for(const t of sorted3){if(out2(t.id))continue;l.push(t);if(l.length===n)break}return l}
function readCooldowns(raw2){const out2=new Map;for(const c of raw2){const t=Date.parse(c?.cooldownEndsAt??"");if(Number(c?.systemId)>0&&t)out2.set(Number(c.systemId),t)}return out2}var atPlanet=(missions2,planet)=>missions2.
filter(m=>Number(m?.sourcePlanetId)===planet||Number(m?.targetPlanetId)===planet).map(m=>m.id).sort().join();var surveyed=missions2=>new Set(missions2.filter(m=>m?.missionType==="survey"&&Number(m.targetSystemId)>
0).map(m=>Number(m.targetSystemId)));var Held=class{sent=new Map;seen=new Map;has(id3){return this.sent.has(id3)||this.seen.has(id3)}add(id3,now2){this.sent.set(id3,now2)}drop(id3){this.sent.delete(id3);
this.seen.delete(id3)}clear(){this.sent.clear();this.seen.clear()}fleets(now2,asked2,at3){for(const id3 of now2){this.sent.delete(id3);this.seen.set(id3,null)}for(const[id3,t]of this.sent)if(asked2>t){
this.sent.delete(id3);this.seen.set(id3,at3)}for(const[id3,gone]of this.seen)if(gone===null&&!now2.has(id3))this.seen.set(id3,at3);return[...this.seen.values()].some(gone=>gone!==null)}cooldowns(asked2){
for(const[id3,gone]of this.seen)if(gone!==null&&asked2>=gone)this.seen.delete(id3)}};function whyNot(s){if(s.untaught)return tr("Needs the Anomaly Scanning research");if(s.probes===null)return tr`The ships on ${s.
planet} aren’t known yet`;if(s.probes===0)return tr`No Probes on ${s.planet}`;return s.full?tr("No free fleet slot"):""}var LOOK_MS3=2e3;var SOON_MS2=1e3;var CHOSEN_MS=400;var RECENT_MS=3e4;var BELTS_MS=5*6e4;var RETRY_MS=3e4;var TYPED_MS=350;var STAY_MS=500;var GONE=/field not found/i;var Mining=class{d;doc;send;on=false;name="";chosen=readChosen(
null);shown=null;open=null;linked=false;run=0;look=null;held=new Map;unanswered=new Set;missing=new Set;shot=null;spent=new Map;lists=new Map;shipsAsked=new Map;fleetsAsked=0;need={fleets:0,ships:0,belts:0};soon=null;busy=false;fails=0;picking=null;traffic="";raw=null;fields=[];beltsAt=0;constructor(d){
this.d=d;this.doc=d.win.document;this.send=new Sender(d.win,d.game,path=>this.on&&!d.blocked()&&d.maySend(path),word("Open the belt in Galaxy and use the game’s own Mine button."));d.notes.onRested(
()=>this.draw())}load(who){this.hide();this.run++;for(const m of[this.held,this.unanswered,this.missing,this.spent,this.lists,this.shipsAsked])m.clear();this.fleetsAsked=this.beltsAt=0;this.need={fleets:0,
ships:0,belts:0};this.raw=null;this.fields=[];this.name=`mining:${who}`;this.chosen=readChosen(this.d.saved.read(this.name));this.check()}otherTab(name){if(this.name&&name===this.name&&!this.shown)this.
chosen=readChosen(this.d.saved.read(name))}change(by){this.chosen={...this.chosen,...by};this.d.saved.write(this.name,{v:1,...this.chosen});this.draw()}apply(on){if(on!==this.on)for(const e of["focus",
"visibilitychange"])(on?this.d.win.addEventListener:this.d.win.removeEventListener).call(this.d.win,e,this.back);this.on=on;this.check()}back=()=>{if(this.shown&&this.inView&&this.age(this.shown.planet)>
RECENT_MS){this.wants("ships");this.plan()}};get inView(){return this.doc.visibilityState==="visible"}age(planet){return Date.now()-(this.shipsAsked.get(planet)??0)}stop(){this.apply(false)}check(){this.
place();if(this.look!==null)this.d.win.clearTimeout(this.look);this.look=this.shown?this.d.win.setTimeout(()=>{this.look=null;this.check()},LOOK_MS3):null;if(!this.shown)return;this.sync();this.draw();
this.plan()}place(){const{d}=this;const tabs=this.on&&!d.blocked()&&this.name&&d.hub.player!==null?this.doc.querySelector(MINING_PAGE.tabs):null;if(!tabs?.querySelector(MINING_PAGE.first)?.classList.contains(
"active"))return this.hide();if(!this.linked){this.linked=true;void d.game.ready().then(()=>this.check())}const planets=d.game.planets();if(!d.game.canMine||!planets.length)return this.hide();if(!this.
shown){const has4=id3=>planets.some(p=>p.id===id3);const now2=d.game.planet();this.shown={view:this.table(),planet:has4(this.chosen.from)?this.chosen.from:this.richest()??(has4(now2)?now2:planets[0].id),
ready:false,failed:false,asking:false};void this.begin()}if(tabs.nextElementSibling!==this.shown.view.root)tabs.after(this.shown.view.root)}table(){const{d}=this;return new MiningTable(this.doc,{planet:id3=>this.
pickPlanet(id3),template:id3=>{d.templates.choose(MINE,id3);this.draw()},zone:zone=>this.change({zone}),rich:text=>this.change({rich:typed(text,MOST_RICH)}),left:text=>this.change({left:typed(text,100)}),
kind:kind=>this.change({kind}),main:ship2=>this.change({main:{...this.chosen.main,[this.chosen.kind]:ship2}}),go:id3=>this.start(id3),open:system=>void go(d.win,{path:`/galaxy?system=${system}`}),again:()=>void this.
begin()},this.chosen)}relabel(){if(!this.shown)return;this.shown.view.remove();this.shown.view=this.table();this.check()}richest(){let best2=null;let most=0;for(const p of this.d.hub.store.data("ships")??
[]){const n=p.kind==="planet"&&this.planet(p.id)?p.ships.reduce((a,s)=>a+(MINING_SHIPS2.includes(s.key)?s.qty:0),0):0;if(n>most){most=n;best2=p.id}}return best2}hide(){for(const t of[this.soon,this.picking])
if(t!==null)this.d.win.clearTimeout(t);this.soon=this.picking=null;this.traffic="";this.open?.dialog.close();this.shown?.view.remove();this.shown=null}pickPlanet(id3){const v=this.shown;if(!v||!this.planet(
id3))return;v.planet=id3;if(v.ready)v.failed=false;this.traffic="";this.change({from:id3});if(this.picking!==null)this.d.win.clearTimeout(this.picking);this.picking=this.d.win.setTimeout(()=>{this.picking=
null;if(this.age(id3)<RECENT_MS&&this.home(id3))return;void this.readShips(id3).then(ok=>{if(this.shown===v&&v.planet===id3&&!ok)v.failed=!v.ready||!this.home(id3);this.draw()})},CHOSEN_MS)}async begin(){
const v=this.shown;if(!v||v.asking)return;v.asking=true;v.failed=false;this.draw();const[belts,fleets]=await Promise.all([this.readBelts(),this.fleets(),this.readShips(v.planet)]);v.asking=false;if(this.
shown!==v)return;v.ready||=belts&&fleets;v.failed=!v.ready||!this.home(v.planet);this.check()}async fleets(){return this.fleetsAsked>0&&!!this.d.game.missions()||this.readFleets()}async readFleets(){const{
run}=this;const asked2=Date.now();if(!await this.d.game.readFleets()||run!==this.run)return false;this.fleetsAsked=asked2;for(const[id3,at3]of this.held)if(at3<asked2)this.held.delete(id3);if(this.need.
fleets<=asked2)this.need.fleets=0;return true}async readBelts(){const{run}=this;const asked2=Date.now();if(this.fields.length&&asked2-this.beltsAt<BELTS_MS&&!this.need.belts)return true;const raw2=await this.
d.game.belts();if(!raw2||run!==this.run)return false;if(raw2!==this.raw){this.raw=raw2;this.fields=readFields(raw2);this.missing.clear()}this.beltsAt=asked2;if(this.need.belts<=asked2)this.need.belts=
0;return true}async readShips(planet){const{run}=this;const asked2=Date.now();if(!await this.d.game.readShips(planet)||run!==this.run)return false;this.shipsAsked.set(planet,asked2);this.spent.set(planet,
(this.spent.get(planet)??[]).filter(p=>p.at>asked2));this.lists.set(planet,this.d.game.fleetOf(planet)?.list);if(this.need.ships<=asked2)this.need.ships=0;return true}wants(...what){for(const w of what)
this.need[w]=Date.now()}sync(){const v=this.shown;const list5=this.d.game.missions()?.list;if(!v?.ready)return;if(list5){const traffic=`${v.planet}:${atPlanet(list5,v.planet)}`;if(this.traffic&&traffic!==
this.traffic)this.wants("ships");this.traffic=traffic}if(this.picking===null&&!v.asking&&!v.failed&&!this.home(v.planet)&&!this.need.ships)this.wants("ships");if(this.inView&&Date.now()-this.beltsAt>BELTS_MS&&
!this.need.belts)this.wants("belts")}plan(anew=false){if(!this.shown?.ready||this.busy||!(this.need.fleets||this.need.ships||this.need.belts))return;if(this.soon!==null){if(!anew)return;this.d.win.clearTimeout(
this.soon)}if(anew)this.fails=0;this.soon=this.d.win.setTimeout(()=>{this.soon=null;void this.catchUp()},this.fails?RETRY_MS*2**Math.min(4,this.fails-1):SOON_MS2)}async catchUp(){const v=this.shown;if(!v||
this.busy)return;this.busy=true;let ok=true;if(this.need.fleets){ok=await this.readFleets();this.sync()}if(this.need.ships)ok=await this.readShips(v.planet)&&ok;if(this.need.belts)ok=await this.readBelts()&&
ok;this.busy=false;this.fails=ok?0:this.fails+1;this.check()}planet(id3){return this.d.game.planets().find(p=>p.id===id3)??null}home(planet){const f=this.d.game.fleetOf(planet);if(!f)return null;if(this.
lists.get(planet)!==f.list){this.lists.set(planet,f.list);this.spent.set(planet,(this.spent.get(planet)??[]).filter(p=>!p.answered))}const out2=k2=>(this.spent.get(planet)??[]).reduce((a,s)=>a+(s.ships[k2]??
0),0);return Object.fromEntries(Object.entries(f.ships).map(([k2,s])=>[k2,{n:Math.max(0,s.n-out2(k2)),hold:s.hold,civil:s.civil}]))}shipName=(key2,n=1)=>{const english2=SHIP_NAMES[key2]??this.d.game.shipDefs()?.
find(s=>s.key===key2)?.name??words(key2);const name=this.d.game.text(`entities:ships.${key2}`,english2);return n!==1&&spoken()==="en"&&name===english2?`${name}s`:name};get templates(){return this.d.templates.
isOn?this.d.templates.list(MINE):[]}get template(){return this.d.templates.isOn?this.d.templates.best(MINE):null}main(kind){return this.chosen.main[kind]??minedOf(kind).ships[0]}taken(){const own=takenBelts(
this.d.game.outposts(),this.d.game.missions()?.list??[],[],Date.now());return id3=>own.has(id3)||this.held.has(id3)||this.unanswered.has(id3)||this.missing.has(id3)}order(from,home,kind,main,template){
return{kind,main,template,home,planet:from.name,least:this.least,name:this.shipName}}get least(){const{least,ships}=this.d.settings.data.mining;return least?ships:0}get full(){const slots2=slotsNow(this.
d.hub.store.data("missions"),this.d.game.missions(),this.d.hub.serverNow());return!!slots2&&slots2.used>=slots2.total}draw(){this.drawWindow();const v=this.shown;const from=v&&this.planet(v.planet);if(!v?.
view.root.isConnected)return;if(!from){this.hide();return}const{chosen:chosen3}=this;const{kind}=chosen3;const home=this.home(from.id);const main=this.main(kind);const t=this.template;const whole4=!!t&&
!t.escort;const failed2=v.failed&&!v.asking&&(!v.ready||!home);const taken=this.taken();const loading=!v.ready||!home;const listed=loading||failed2?[]:listFields(this.fields,chosen3,from,taken);const rows2=listed.
map(f=>{const p=plan(this.order(from,home,kind,main,t),f.left);const n=miningOf(p.ships,kind);return{field:f,n:whole4?n:p.ships[main]??0,why:p.why.join(" "),lost:n?loss(n):"",lostTip:n?this.lossTip(n):
"",escort:escortOf(p.ships,kind),fleet:inOrder(p.ships,main,kind).map(k2=>`${full(p.ships[k2])} ${this.shipName(k2,p.ships[k2])}`).join(", "),off:p.no||(this.full?tr("No free fleet slot"):"")}});const there=new Set(
this.fields.filter(f=>!f.dead||from.dead).map(f=>f.kind));const zones=new Set(this.fields.map(f=>f.zone));const tile=(k2,more)=>({ship:k2,name:this.shipName(k2),n:home?home[k2]?.n??0:null,on:false,off:"",
pick:false,...more});const guards=[...new Set(this.templates.flatMap(x=>Object.keys(x.ships)))].filter(isGuard);const filtered3=!!(chosen3.zone||chosen3.rich||chosen3.left);v.view.draw({planets:this.d.
game.planets().map(p=>[p.id,p.name]),planet:from.id,templates:[...this.templates.map(x=>[String(x.id),x.escort?x.name:tr`${x.name} (whole fleet)`]),["",tr("No escort")]],template:t?String(t.id):"",templateTip:t?
this.d.templates.tip(t):tr("Only mining ships, with 1 Excavator for its 20% more yield"),zones:ZONES.filter(([z])=>zones.has(z)||z===chosen3.zone),chosen:chosen3,kinds:MINED2.map(m=>({...m,off:v.ready&&
!there.has(m.kind)})),mining:MINING_SHIPS2.map(k2=>{const can=minedOf(kind).ships.includes(k2);return tile(k2,{pick:true,on:!whole4&&k2===main,off:!can?tr`Can’t mine ${minedOf(kind).name}`:whole4?tr(
"This template chooses the mining ships"):"",gray:!can})}),guards:guards.map(k2=>tile(k2,{})),head:whole4?tr("Mining ships"):this.shipName(main,2),wide:Math.max(...MINING_SHIPS2.map(k2=>this.shipName(
k2,2).length)),rows:rows2,resting:this.d.notes.resting,note:failed2?tr("The game didn’t answer."):loading?tr("Loading the belts…"):from.x===null||from.y===null?tr`The game doesn’t say where ${from.
name} is.`:filtered3?tr`No ${minedOf(kind).name} belt fits these filters.`:tr`No ${minedOf(kind).name} belt right now.`,again:failed2})}lossTip(n){const p=Math.round(efficiency(n)*100);return`${tr`${full(
n)} mining ships work at ${p}%.`} ${p<100?tr("The more ships you have on one belt, the slower each one mines. They still fill up."):tr("A larger fleet mines slower per ship.")}`}start(id3){const v=this.
shown;const planet=v&&this.planet(v.planet);const home=planet&&this.home(planet.id);if(!v?.ready||!home||this.open||this.d.notes.resting||this.full)return;const field=listFields(this.fields,this.chosen,
planet,this.taken()).find(f=>f.id===id3);if(!field)return;const main=this.main(field.kind);const template=this.template;const p=plan(this.order(planet,home,field.kind,main,template),field.left);if(p.no)
return;const dialog=new Dialog(this.doc,tr`Mine ${field.name}`);const view=new MiningWindow(this.doc,{set:(ship2,n)=>this.set(w,ship2,n),max:()=>this.max(w),lead:()=>{w.leads=!w.leads;this.changed(w)},
send:()=>void this.launch(w),leave:()=>dialog.leave()});const w={field,planet,main,template,dialog,view,ships:p.ships,few:"",leads:false,leader:null,sending:false,estimate:null,asked:"",timer:null,at:Date.
now()};this.open=w;dialog.hold=()=>w.sending;dialog.closed=()=>{if(this.open===w)this.open=null;if(w.timer!==null)this.d.win.clearTimeout(w.timer);view.remove()};this.drawWindow();dialog.open(box=>box.
append(view.root));view.focus();void this.ask(w);void this.d.game.leader().then(l=>{if(this.open!==w)return;w.leader=l;this.drawWindow()});if(!this.d.game.shipDefs())this.d.game.again("yard",planet.id);
if(template&&Object.keys(template.hangar).length&&!this.carriers)this.d.game.again("research",planet.id)}set(w,ship2,n){const home=this.home(w.planet.id);if(!home||w.sending)return;const q=Math.min(Math.
max(0,Math.floor(n)||0),home[ship2]?.n??0);const per=w.template?.per??[];w.ships={...w.ships,[ship2]:q};if(ship2===w.main&&w.template?.escort){const f=follow(this.order(w.planet,home,w.field.kind,w.main,
w.template),q);for(const k2 of per)if(k2 in w.ships)w.ships[k2]=f[k2]??0}this.changed(w)}max(w){const home=this.home(w.planet.id);if(!home||w.sending)return;const p=plan(this.order(w.planet,home,w.field.
kind,w.main,w.template),w.field.left,home[w.main]?.n??0);if(p.no)return;w.ships={...w.ships,...p.ships};this.changed(w)}changed(w){if(w.timer!==null)this.d.win.clearTimeout(w.timer);w.timer=null;this.
drawWindow()}askSoon(w){w.timer??=this.d.win.setTimeout(()=>{w.timer=null;void this.ask(w)},TYPED_MS)}list(w){const ids2=this.d.game.fleetOf(w.planet.id)?.ships??{};return Object.entries(w.ships).filter(
([k2,n])=>n>0&&ids2[k2]).map(([k2,quantity])=>({shipDefId:ids2[k2].id,quantity}))}get highway(){return this.d.saved.gameMining(this.d.hub.player??0).highway}get carriers(){return this.d.game.researchLevel(
"carrier_operations")}hangar(w){return w.template&&!w.template.escort?trim(w.template.hangar,w.ships,this.carriers,modeOf2(MINE)):{}}few(w,home){const{field:f,template:t}=w;const says=tooFew(w.ships,f.
kind,t&&!t.escort?"":w.main,this.least,f.zone,this.shipName);return says&&[says,...cause(this.order(w.planet,home,f.kind,w.main,t),f.left,w.ships)].join(" ")}leading(w){return w.leads&&!this.leaderNo(
w)}key(w){return JSON.stringify([this.list(w),this.leading(w),this.highway])}async ask(w){const of2=this.key(w);const ships=this.list(w);if(this.open!==w||w.sending||!ships.length||of2===w.asked||of2===
w.estimate?.of)return;w.asked=of2;const a=await this.d.game.miningCost({sourcePlanetId:w.planet.id,targetFieldId:w.field.id,ships,missionType:"mine",useHighway:this.highway,...this.leading(w)?{attachLeader:true}:
{}});if(w.asked===of2)w.asked="";if(this.open!==w)return;if(of2!==this.key(w)){this.drawWindow();return}const is=a.ok?readEstimate(a.data):null;w.estimate={of:of2,is,says:is?"":a.ok?tr("The game didn’\
t say"):a.message};this.drawWindow()}leaderNo(w){const v=w.leader?.enabled?w.leader.vessel:null;if(!v)return null;if(v.status==="ready"&&!v.assignedMissionId&&Number(v.currentPlanetId)===w.planet.id)return"";
const time5=Date.parse(v.recoveryEndsAt??v.travelEndsAt??"")||null;const label2=w.leader.location?.label;return away({mission:!!v.assignedMissionId,status:String(v.status),place:this.d.game.planetName(
Number(v.currentPlanetId)||0)||(typeof label2==="string"?label2:""),until:time5},this.d.hub.serverNow(),span)}drawWindow(){const w=this.open;if(!w)return;const home=this.home(w.planet.id)??{};const{field:f}=w;
if(!w.sending){for(const[k2,n2]of Object.entries(w.ships))if(n2>(home[k2]?.n??0))w.ships[k2]=home[k2]?.n??0}const n=miningOf(w.ships,f.kind);const key2=this.key(w);const now2=w.estimate?.of===key2?w.estimate:
null;const e=now2?.is??null;const hold2=e?.hold??holdOf(w.ships,home,f.kind);const no2=this.leaderNo(w);const leads=this.leading(w);const list5=this.list(w);if(!now2&&w.asked!==key2&&list5.length)this.
askSoon(w);const risk=n?this.d.game.escortRisk(w.planet.id,list5,f.zone,leads):"";const warn=!n||leads&&f.zone==="open"?"":risk==="noEscort"||!risk&&!escortOf(w.ships,f.kind)&&!leads?tr("No escort. Pi\
rates can attack this fleet."):risk==="weak"?tr("The game rates this escort as too weak for pirates here."):"";if(!w.sending)w.few=n?this.few(w,home):"";const{retreat}=this.d.saved.gameMining(this.d.hub.
player??0);const p=Math.round(efficiency(n)*100);w.view.draw({kind:minedOf(f.kind),field:f,sending:w.sending,ships:inOrder(w.ships,w.main,f.kind).map(k2=>({ship:k2,name:this.shipName(k2),here:home[k2]?.
n??0,n:w.ships[k2],max:k2===w.main&&(!w.template||!!w.template.escort)})),leader:no2===null?null:{on:leads,no:no2},hold:hold2>=f.left?tr`${full(hold2)}, empties the belt`:tr`${full(hold2)}, leaves ${full(
f.left-hold2)}`,few:hold2<f.left,work:p<100?`${p}% (${loss(n)})`:"100%",workTip:this.lossTip(n),travel:e?span(e.seconds):now2?"—":"…",hydrogen:e?e.have===null?full(e.hydrogen):tr`${full(e.hydrogen)} of ${full(
e.have)}`:now2?now2.says:"…",short:!!e&&!e.enough,retreat:!escortOf(w.ships,f.kind)?"":retreat===null?tr("Never"):tr`${retreat}% damage`,highway:!!e?.highway,warn:[w.few,warn].filter(x=>x),off:w.sending||
(!n?tr("No mining ships are picked"):this.taken()(f.id)?tr("You already have a fleet or outpost there"):this.full?tr("No free fleet slot"):e&&!e.inRange?tr("This belt is out of range"):e&&!e.enough?tr`Not enough hydrogen on ${w.
planet.name}`:this.d.notes.resting)})}refused(path,body){if(!this.shot?.open||path!=="fleet/mine"||!asksFirst(body))return;this.shot.wait();this.send.wait()}async launch(w){const{field:f,planet}=w;const ships=this.
list(w);if(this.open!==w||Date.now()<w.at+STAY_MS||w.sending||this.full||!miningOf(w.ships,f.kind)||this.taken()(f.id))return;const shot=this.d.notes.start(LIST_PAUSE_MS);if(!shot)return;this.shot=shot;
const{run}=this;const player=this.d.hub.player??0;const{retreat}=this.d.saved.gameMining(player);const leads=this.leading(w);const body={useHighway:this.highway,sourcePlanetId:planet.id,targetFieldId:f.
id,ships,miningDuration:600,...retreat===null?{}:{escortRetreatThreshold:retreat/100},...leads?{attachLeader:true}:{},hangarAssignments:this.hangar(w),mineUntilFull:true};const gone={at:Date.now(),answered:false,
ships:{...w.ships}};w.sending=true;this.held.set(f.id,gone.at);this.spent.set(planet.id,[...this.spent.get(planet.id)??[],gone]);this.draw();this.d.win.setTimeout(()=>{w.sending=false;w.dialog.close()},
STAY_MS);const answered=(r,late)=>{const unsure=!r.ok&&r.code!==NOT_SENT&&(!r.status||r.status>=500);if(late&&run!==this.run)return;if(r.ok)shot.ok(tr`Mining fleet launched to ${f.name}`);else shot.no(
`${f.name}: ${unsure&&r.status?tr(FAULT):r.message}`);if(run!==this.run)return;if(!r.ok&&r.code===OPEN)this.unanswered.add(f.id);else{this.unanswered.delete(f.id);gone.answered=true;if(r.ok||unsure)this.
held.set(f.id,Date.now());else{this.held.delete(f.id);if(r.status===404||GONE.test(r.message))this.missing.add(f.id);this.spent.set(planet.id,(this.spent.get(planet.id)??[]).filter(p=>p!==gone))}if(r.
ok||r.code!==NOT_SENT)this.wants("fleets","ships")}this.draw();this.plan(true)};answered(await this.send.send("fleet/mine",body,r=>answered(r,true)),false)}};var Picks=class extends Sheet{open=false;tells;chosen=false;listed;constructor(doc2,parts,act){super(doc2,()=>0,parts);this.listed=act;this.tells=!!doc2.defaultView.CSS?.supports("selector(select:open\
)");const list5=e=>{if(e.target instanceof HTMLSelectElement)this.open=true};this.root.addEventListener("pointerdown",list5);this.root.addEventListener("keydown",e=>{if(e.key==="Escape")this.open=false;
if(!["Tab","Shift","Escape"].includes(e.key))list5(e)});this.root.addEventListener("focusout",()=>{this.open=false})}lists(name,from,labels,planet,template,more=()=>[]){if(!this.chosen&&(this.tells?this.
root.querySelector("select:open"):this.open&&this.inUse))return;const one2=(k2,p)=>{if(!p)return null;const s=h(this.doc,"select","",{"data-k":k2,"aria-label":p.name,"data-tip":p.tip,disabled:p.options.
length<1||p.options.length===1&&p.options[0][0]==="",change:()=>{this.open=false;this.chosen=true;try{this.listed[k2](s.value)}finally{this.chosen=false}}},...p.options.map(([v,text])=>h(this.doc,"opt\
ion","",{value:v},text)));s.value=p.value;return labels?h(this.doc,"label","",{},h(this.doc,"span","",{},p.name),s):s};this.part(name,[planet,template,from],()=>[one2("planet",planet),one2("template",
template),...more()])}};var LaunchBar=class extends Picks{host;go;flip;ticked=false;constructor(doc2,act){super(doc2,[["sum","div","sum"],["av","div","av"],["pick","div","pick"],["note","div","note"]],
act);this.go=()=>act.go();this.flip=on=>act.leader(on);this.root.classList.add("nlc-pv");this.root.setAttribute("role","region");this.root.setAttribute("aria-label",tr("Launch"));this.host=h(doc2,"div",
"host",{});this.root.append(this.host);this.at("note").setAttribute("role","status")}leader(l){const{doc:doc2}=this;this.ticked=l.on;return h(doc2,"div","lead",{},h(doc2,"span","",{"aria-hidden":"true"},
tr("Leader")),h(doc2,"button","",{"data-k":"leader",role:"checkbox","aria-checked":String(l.on),"aria-disabled":l.off?"true":void 0,click:e=>{if(!l.off&&e.detail<2)this.flip(!l.on)}},h(doc2,"i","",{}),
h(doc2,"span","",{})))}launch(b){const go2=this.button(b.asks?"need":"","launch",b.text,this.go,b.off);if(b.asks)go2.dataset.tip??=b.asks;return go2}draw(s){const{doc:doc2}=this;this.part("sum",[s.title,
s.sub,s.tip],()=>[h(doc2,"h2","",{},s.title),s.sub&&h(doc2,"p","",{"data-tip":s.tip||void 0},s.sub)]);this.part("av",s.counts,()=>s.counts.map(c=>h(doc2,"div",c.tight?"full":"",{},h(doc2,"span","",{},
`${c.name} `,h(doc2,"b","",{},`${c.used} / ${c.total}`)),c.total>0&&c.total<9&&h(doc2,"span","pips",{"aria-hidden":"true"},...Array.from({length:c.total},(_,i)=>h(doc2,"i",i<c.used?"on":i<c.used+c.next?
"next":"",{}))))));this.lists("pick",[s.button,s.leader&&[s.leader.on,s.leader.off]],true,s.planet,s.template,()=>[s.leader&&this.leader(s.leader),s.button&&this.launch(s.button)]);if(!s.leader)this.ticked=
false;const lead=s.leader&&this.at("pick").querySelector("[data-k=leader]");const says=s.leader?.no||tr("Include");if(lead&&lead.textContent!==says&&lead.ariaChecked===String(s.leader.on)&&lead.hasAttribute(
"aria-disabled")===s.leader.off){lead.lastElementChild.textContent=says;lead.setAttribute("aria-label",tr`Leader: ${says}`);if(s.leader.no)lead.dataset.tip=says;else delete lead.dataset.tip}this.part(
"note",s.note,()=>[s.note]);this.at("note").hidden=!s.note;this.host.hidden=!this.host.querySelector(".tp>*,.t-say:not([hidden])");this.placed(`${s.tab}|${s.title}|${s.button?.text}|${!!s.button?.off}`)}};
var RowLists=class extends Picks{constructor(doc2,act){super(doc2,[["pick","div","pick"]],act);this.root.classList.add("nlc-pv-row")}draw(target,planet,template){const of2=p=>p&&{...p,name:`${p.name},\
 ${target}`};this.lists("pick","",false,of2(planet),of2(template))}};var num8=v=>v!==null&&v!==void 0&&v!==""&&Number.isFinite(Number(v))?Number(v):null;var spot=(x,y)=>num8(x)===null||num8(y)===null?null:{x:num8(x),y:num8(y)};var off=b=>b.disabled===true;var named6=(el2,c)=>[
...el2.querySelectorAll("button")].filter(b=>!b.closest(INLINE2.not)).map(b=>[String(around(b)[0]?.key??""),b]).filter(([k2])=>c.options.includes(k2));var isOn2=b=>b.getAttribute("aria-pressed")==="tr\
ue"||b.getAttribute("aria-checked")==="true"||b.classList.contains("active");function read(el2,c){const on=named6(el2,c).filter(([,b])=>isOn2(b));return on.length===1?on[0][0]:""}function press(el2,c,want){
const all=named6(el2,c).filter(([k2])=>k2===want);if(all.length!==1||off(all[0][1]))return false;pressIt(all[0][1]);return true}function routeList(panel,planets,here){const at3=panel.querySelector(INLINE2.
choices);const f=at3&&first(at3,p2=>isFn(p2.onChange)&&"value"in p2&&Array.isArray(p2.options)&&p2.options.length>0&&p2.options.every(o=>planets.has(Number(o?.value))));if(!f)return null;const p=propsOf(
f);const now2=num8(p.value)||null;return{now:now2===here?null:now2,choose(id3){const o=p.options.find(x=>Number(x?.value)===id3);if(!o||o.disabled)return false;p.onChange(String(id3));return true}}}function capacity(panel){
const bar=panel.querySelector(INLINE2.cap);const n=bar?.querySelector(INLINE2.used)?.textContent?.match(/\d+/g)?.map(Number);return n?.length===2?{used:n[0],total:n[1],cost:Number(bar.querySelector(INLINE2.
cost)?.textContent)||1}:null}var sendButton=panel=>panel.querySelector(INLINE2.send);function refusal2(panel){const at3=sendButton(panel)?.previousElementSibling;return at3&&!at3.className.includes("p\
atrol-v2")&&!at3.childElementCount?(at3.textContent??"").trim():""}function leader(panel){const el2=panel.querySelector(INLINE2.leader);const p=el2&&propsOf(around(el2).find(f=>{const x=propsOf(f);return typeof f.
type!=="string"&&"attached"in x&&isFn(x.onToggle)&&!!x.state?.vessel}));if(!el2||!p?.state)return null;const b=el2.querySelector(INLINE2.attach);const v=p.state.vessel;const trip=p.state.location?.assignment;
const time5=x=>Date.parse(String(x??""))||null;return{on:!!b&&p.attached===true,no:b?null:{mission:!!v.assignedMissionId,status:String(v.status??""),place:String(p.state.location?.label??""),until:v.status===
"travelling"?time5(v.travelEndsAt):v.assignedMissionId?trip?.status==="returning"?time5(trip.returnArrivesAt):null:time5(v.recoveryEndsAt)},set(on){if(b&&!b.disabled&&on!==(p.attached===true))pressIt(
b)}}}var at2=(el2,has4)=>propsOf(around(el2).find(f=>typeof f.type!=="string"&&has4 in propsOf(f)))[has4];function rows(body,tab2,game){const out2=[];const add2=(el2,make)=>{try{const r=make();if(r)out2.
push(r)}catch{console.debug("[Nexus Legacy Companion] A row on this tab isn’t as expected.",el2)}};if(tab2==="pirates"){for(const el2 of body.querySelectorAll(CAMPS.card))add2(el2,()=>{const id3=Number(
around(el2)[0]?.key);const c=id3>0?game.camp(id3):null;const target=c&&known(`pc:${c.tier}`);const button=el2.querySelector(CAMPS.button);return target&&button?{key:`pirates:${id3}`,el:el2,target,spot:spot(
c.x,c.y),dead:c.dead,button,before:button.parentElement.querySelector(":scope>button")}:null})}else if(tab2==="wormholes"){for(const el2 of body.querySelectorAll(HOLES.card))add2(el2,()=>{const id3=Number(
around(el2)[0]?.key);const list5=at2(el2,"wormholes");const w=Array.isArray(list5)?list5.find(x=>Number(x?.id)===id3):null;const target=w&&!w.questKey?known(`wh:${String(w.wormholeClass).toLowerCase()}`):
null;const button=el2.querySelector(HOLES.button);return target&&button?{key:`wormholes:${id3}`,el:el2,target,spot:spot(w.systemX,w.systemY),dead:w.requiresDeadPlanetOrigin===true,button,before:button}:
null})}else{const row4=(el2,key2,target,s,button)=>target&&button?{key:key2,el:el2,target,spot:spot(s.x,s.y),dead:false,button,before:el2.querySelector(`${GENESIS2.actions}>button`)}:null;const press2=el2=>[
...el2.querySelectorAll(`${GENESIS2.actions}>button`)];for(const el2 of body.querySelectorAll(`${GENESIS2.base},${GENESIS2.core}`))add2(el2,()=>{const core=el2.matches(GENESIS2.core);const b=at2(el2,core?
"signal":"base");const go2=at2(el2,core?"onDispatch":"onAttack");return b?row4(el2,`${core?"core":"genesis"}:${b.id}`,known(core?"gen:core":`gen:${b.tier}:${numberOf(b)}`),b,press2(el2).find(x=>propsOf(
around(x)[0]).onClick===go2)):null})}return out2}var TRACES={key:"dig",options:["ruins","observatory","spire","necropolis"]};function site(body){const el2=body.querySelector(XENO.site);const chain=el2&&
at2(el2,"chain");if(!el2||!chain?.site)return null;const side=read(el2,TRACES);const target=known(`dig:${side||chain.trace}`);const s=chain.site;return target?{target,name:String(s.moonName??s.systemName??
""),main:!side,spot:spot(s.x,s.y),live:!!at2(el2,"liveDig"),button:el2.querySelector(XENO.dig)}:null}function clues(body){const el2=body.querySelector(".xeno-site");const c=el2&&at2(el2,"chain");return c&&
Array.isArray(c.clues)?{have:c.clues.length,need:Number(c.siteClues)||3}:null}var PveStore=class{kept=readKept3(null);saved;name="";constructor(saved2){this.saved=saved2}load(who){this.name=`pve:${who}`;this.kept=readKept3(this.saved.read(this.name))}reloadIf(name){if(this.name&&
name===this.name)this.kept=readKept3(this.saved.read(name))}change(fn){if(!this.name)return;const was=JSON.stringify(this.kept);fn(this.kept);if(JSON.stringify(this.kept)!==was)this.saved.write(this.name,
{v:1,...this.kept})}};var STYLE8="nlc-pve-style";var LOOK_MS4=1e3;var BUSY_MS2=120;var CHOOSE_MS=2e3;var OPEN_MS=3e3;var SAME_VISIT_MS=2e3;var SEND_MS=1e4;var QUESTION=".procedural-backdrop";var NOTHING2=word("Nothing was \
launched.");var SENDING_MS=600;var REST_MS=1500;var COUNT_MS=1e3;var AGAIN_MS=400;var TOO_MANY=/insufficient ships/i;var THERE={genesis:GENESIS2.tab,xeno:XENO.there,expeditions:INLINE2.panel,patrol:INLINE2.
panel,wormholes:HOLES.tab,pirates:CAMPS.tab};var WORD={genesis:[word("{0} base"),word("{0} bases"),word("No bases")],wormholes:[word("{0} wormhole"),word("{0} wormholes"),word("No wormholes")],pirates:[
word("{0} camp"),word("{0} camps"),word("No camps")]};var ZONE={dead:word("Dead Zone"),rift:word("Rift")};var expedition=set2=>[tr(ZONE[set2.zone??""]??""),set2.depth].filter(Boolean).join(" ");var Pve=class{d;doc;store;on=false;who=null;timer=null;linked=false;busy=false;shown=null;left=null;before=null;panel=null;window=null;routed=new Set;routeWas=void 0;lists=new Map;own=new Map;opening=null;sending=null;shots=[];said="";asks=null;counting=new Set;constructor(d){
this.d=d;this.doc=d.win.document;this.store=new PveStore(d.saved);d.notes.onRested(()=>this.draw())}load(who){this.who=who;this.store.load(who);this.hide();this.left=null;this.check()}otherTab(name){this.
store.reloadIf(name);this.check()}apply(on){if(on===this.on)return this.check();this.on=on;if(on){addStyle(this.doc,STYLE8,PVE_CSS);this.doc.addEventListener("click",this.onClick,true);return this.check()}
this.doc.removeEventListener("click",this.onClick,true);this.hide();this.doc.getElementById(STYLE8)?.remove()}stop(){this.apply(false)}check(){this.prepare();this.draw()}host(form){return this.shown&&
isInline(this.shown.tab)&&form.el.matches(INLINE2.panel)?this.shown.bar.host:null}leads(form){return!!this.host(form)||this.opening?.target===form.target}hold(form){const o=this.opening;return!!o&&o.set>
0&&o.target===form.target&&form.source!==String(o.planet)&&Date.now()-o.set<SENDING_MS}leftOver(form){const b=this.before;return b&&b.target===form.target&&form.source===String(b.planet)&&Date.now()-b.
at<OPEN_MS?b.ships:null}prepare(){this.busy=false;this.place();if(this.shown){this.open();this.choices();this.sent()}if(this.timer!==null)this.d.win.clearTimeout(this.timer);this.timer=this.shown?this.
d.win.setTimeout(()=>{this.timer=null;this.check()},this.busy?BUSY_MS2:LOOK_MS4):null}place(){const page=this.on&&!this.d.blocked()&&this.who!==null&&this.d.hub.player!==null?this.doc.querySelector(PAGE3.
page):null;const tab2=TABS2.find(t=>t===page?.dataset.fleetSection);if(this.left&&this.left.tab!==tab2)this.left.away=true;const body=tab2&&page.querySelector(PAGE3.body);if(!tab2||!body?.querySelector(
THERE[tab2]))return this.hide();if(!this.linked){this.linked=true;void this.d.game.ready().then(()=>this.check())}if(!this.d.game.planets().length)return this.hide();if(this.shown?.tab!==tab2||this.shown.
page!==page){this.hide();const bar=new LaunchBar(this.doc,{planet:v=>this.setFrom(v),template:v=>this.setTemplate(this.target(),v),go:()=>this.launch(),leader:on=>this.setLeader(on)});this.shown={tab:tab2,
bar,page,body,at:0};this.enter(tab2);if(!this.shown)return}this.shown.body=body;this.shown.at=Date.now();if(body.firstElementChild!==this.shown.bar.root)body.prepend(this.shown.bar.root)}enter(tab2){const back=this.
left?.tab===tab2&&(!this.left.away||Date.now()-this.left.at<SAME_VISIT_MS);const from=this.store.kept.from[tab2];if(!back&&isInline(tab2)&&typeof from==="number"&&from!==this.d.game.planet())this.goTo(
from)}goTo(planet){const f=this.forms().find(x=>x.el.matches(INLINE2.panel));this.before=f?{target:f.target,planet,at:Date.now(),ships:homeOf(f.home)}:null;this.d.game.setPlanet(planet)}hide(){if(!this.
shown)return;this.left={tab:this.shown.tab,at:this.shown.at,away:false};this.shown.bar.remove();this.shown=this.panel=this.window=this.opening=this.sending=null;this.said="";this.asks=null;this.own.clear();
this.routed.clear();this.routeWas=void 0;for(const l of this.lists.values())this.drop(l);this.lists.clear()}choices(){const{tab:tab2,body}=this.shown;if(isInline(tab2)){const el2=body.querySelector(INLINE2.
panel);this.panel=this.follow(this.panel,el2,CHOICES[tab2]);if(tab2==="patrol"&&!this.panel?.todo.length)this.route(el2)}const win2=tab2==="xeno"?this.doc.querySelector(XENO.window):tab2==="genesis"?this.
doc.querySelector(GENESIS2.window):null;this.window=win2&&this.follow(this.window,win2,[tab2==="xeno"?DIG:RETREAT])}follow(w,el2,choices){const{set:set2}=this.store.kept;if(w?.el!==el2)w={el:el2,since:Date.
now(),choices,last:{},todo:choices.filter(c=>set2[c.key]!==void 0).map(c=>({c,want:set2[c.key],pressed:false}))};while(w.todo.length){const[t]=w.todo;if(read(el2,t.c)!==t.want){if(!t.pressed)t.pressed=
press(el2,t.c,t.want);if(read(el2,t.c)!==t.want){if(Date.now()-w.since<CHOOSE_MS){this.busy=true;return w}}}w.todo.shift()}const now2={};for(const c of choices){const v=read(el2,c);if(v)now2[c.key]=v}
const was=JSON.stringify(w.last);if(JSON.stringify(now2)===was)return w;if(was!=="{}"){this.store.change(k2=>{Object.assign(k2.set,now2)});this.said=""}w.last=now2;return w}route(el2){const here=this.
d.game.planet()??0;const list5=routeList(el2,this.ids(),here);if(!list5){this.routeWas=void 0;return}const was=this.routeWas;this.routeWas=list5.now;if(list5.now){if(was!==void 0&&was!==list5.now)this.
store.change(k2=>{k2.route=list5.now});return}const want=this.store.kept.route;if(want&&want!==here&&!this.routed.has(here)){this.routed.add(here);list5.choose(want);this.busy=true}}ids(){return new Set(
this.d.game.planets().map(p=>p.id))}onClick=e=>{const at3=e.target;if(e.isTrusted&&this.panel?.el.contains(at3)&&at3.closest("button"))this.panel.todo=[];if(!this.shown)return;for(const{row:row4}of this.
lists.values())if(row4.button.contains(at3)){const p=this.fromOf(row4);if(p)this.opens(row4.target,p.id)}if(!this.shown.bar.root.contains(at3))this.soon()};soon(){if(this.timer!==null)this.d.win.clearTimeout(
this.timer);this.timer=this.d.win.setTimeout(()=>{this.timer=null;this.check()},30)}setFrom(v){const{tab:tab2}=this.shown;const from=v===NEAR?NEAR:Number(v);this.store.change(k2=>{k2.from[tab2]=from});
this.own.clear();this.said="";if(isInline(tab2)&&from!==NEAR&&from!==this.d.game.planet())this.goTo(from);this.check()}setTemplate(to,v){this.said="";if(to)this.d.templates.choose(to,Number(v)||null);
this.check()}setLeader(on){const el2=this.shown.body.querySelector(INLINE2.panel);if(!el2||this.sending||this.d.blocked())return this.check();leader(el2)?.set(on);this.said="";this.soon()}launch(){const{
tab:tab2,body}=this.shown;if(tab2==="xeno"){const s=site(body);const from=this.digFrom();if(!s?.button||s.button.disabled||!from)return;this.opens(s.target,from.id);pressIt(s.button);return this.check()}
const el2=body.querySelector(INLINE2.panel);const b=el2&&sendButton(el2);const here=this.d.game.planet();if(el2&&tab2==="expeditions"&&this.shown.bar.ticked!==(leader(el2)?.on??false))return this.check();
if(!b||b.disabled||this.sending||this.counting.has(here??0)||!isInline(tab2)||this.d.templates.form(el2)?.arriving)return;if(tab2==="patrol"&&this.panel?.last.coverage==="route"){const r=routeList(el2,
this.ids(),here??0);if(r&&!r.now)return}if(this.d.notes.resting||!this.sure(el2))return this.check();const path=tab2==="patrol"?"fleet/patrol":"fleet/expedition";if(!this.d.game.may(path,true))return;
const is=this.d.notes.start();if(!is)return;this.asks=null;const to=tab2==="expeditions"?expedition(this.panel?.last??{}):"";const name=here?this.d.game.planetName(here):"";const by={from:here??0,list:this.
d.game.fleetAt(here??0)?.loading?null:this.d.game.fleetOf(here??0)?.list,path,is,id:null,yes:false,says:"",text:tab2==="patrol"?name?tr`Patrol launched from ${name}`:tr("Patrol launched"):to?tr`Expedition launched to ${to}`:
tr("Expedition launched")};this.shots.push(by);if(here)this.store.change(k2=>{k2.from[tab2]=here});this.sending={at:Date.now(),used:capacity(el2)?.used??0,said:refusal2(el2),by};this.said="";pressIt(b);
this.check()}lacking(el2){const f=this.d.templates.form(el2);return f?.short.length?JSON.stringify([f.form.source,f.form.target,f.template?.id,f.form.picked,f.form.hangar,f.short,this.panel?.last,leader(
el2)?.on,routeList(el2,this.ids(),this.d.game.planet()??0)?.now,el2.querySelector(INLINE2.hunted)?.textContent]):""}confirming(el2){return!!this.asks&&this.asks.fleet===this.lacking(el2)}sure(el2){const fleet3=this.
lacking(el2);const now2=Date.now();if(!fleet3)return true;if(!this.confirming(el2)){this.asks={fleet:fleet3,last:now2};return false}const soon=now2-this.asks.last<AGAIN_MS;this.asks.last=now2;return!soon}went(path,id3){
this.shots=this.shots.filter(s2=>s2.id!==null||s2.is.open);const s=this.shots.find(x=>x.id===null&&x.path===path);if(s)s.id=id3}wrote(id3){this.answered(id3,s=>{s.yes=true;s.is.ok(s.text);this.recount(
s)})}lost(id3){this.answered(id3,s=>{s.says=tr(LOST);s.is.no(tr(LOST))})}refused(id3,status,body){const s=this.shots.find(x=>x.id===id3);if(s&&asksFirst(body)){s.id=null;s.is.wait();this.asked(s,0);return}
const r=refusal(status,body,"");if(!r.ok)this.answered(id3,x=>{const many2=status<500&&x.from>0&&TOO_MANY.test(r.message);x.says=status>=500?tr(FAULT):many2?tr`${this.d.game.planetName(x.from)||tr("Th\
is planet")} has fewer ships than the game’s list showed. Press Launch again.`:"";x.is.no(x.says||r.message.trim());if(many2)this.count(x.from)})}recount({from,list:list5}){const{game}=this.d;const look=n=>this.
d.win.setTimeout(()=>{if(!from||!this.on||this.d.blocked())return;if(game.fleetAt(from)?.loading&&n<5)return look(n+1);if(list5===null||game.fleetOf(from)?.list===list5)void game.readShips(from).then(
()=>this.check())},COUNT_MS);look(0)}count(planet){this.counting.add(planet);void this.d.game.readShips(planet).then(()=>{this.counting.delete(planet);this.check()})}asked(s,gone){this.d.win.setTimeout(
()=>{if(s.id!==null||!s.is.open)return;const there=!!this.doc.querySelector(QUESTION);if(there)s.is.wait();const next=there?1:gone&&gone+1;if(next<4)return this.asked(s,next);this.forget(s);s.is.no(tr(
NOTHING2))},500)}forget(s){this.shots=this.shots.filter(x=>x!==s)}answered(id3,fn){const s=this.shots.find(x=>x.id===id3);if(!s)return;this.forget(s);fn(s)}sent(){const s=this.sending;const el2=s&&this.
shown.body.querySelector(INLINE2.panel);if(!s)return;const{by}=s;const past=Date.now()-s.at;const now2=el2?refusal2(el2):"";if(!now2)s.said="";if(!s.sent&&(by.yes||el2&&(capacity(el2)?.used??s.used)>s.
used))s.sent=Date.now();if(!s.sent&&el2){const over=now2&&now2!==s.said||past>SENDING_MS&&(!sendButton(el2)?.disabled||!total2(this.form(el2)?.picked??{}));if(by.is.open?by.id!==null||!over:!over&&past<=
SEND_MS){this.busy=true;return}if(by.is.open){this.forget(by);by.is.no(now2||tr(NOTHING2))}}if(s.sent&&Date.now()-s.sent<REST_MS){this.busy=true;return}this.sending=null;this.said=s.sent||!now2?"":by.
says||now2}opens(target,planet){this.opening={target,planet,at:Date.now(),set:0}}open(){const o=this.opening;if(!o)return;if(Date.now()-(o.set||o.at)>OPEN_MS){this.opening=null;return}this.busy=true;if(o.
set)return;const f=this.forms().find(x=>x.target===o.target&&!x.el.matches(INLINE2.panel));if(!f)return;o.set=Date.now();if(f.source===String(o.planet)||!this.d.game.may(`planets/${o.planet}/fleet`))return;
this.before={target:f.target,planet:o.planet,at:Date.now(),ships:homeOf(f.home)};f.setSource?.(o.planet)}forms(){return findForms(this.doc,{camp:id3=>this.d.game.campTier(id3),planet:()=>this.d.game.planet()})}form(el2){
return this.d.templates.form(el2)?.form??this.forms().find(f=>f.el===el2)??null}planetPick(value,planets,to,near){return{name:tr("Launch from"),value,options:[...near===null?[]:[[NEAR,near]],...planets.
map(p=>[String(p.id),label(p,to)])]}}templatePick(to,now2){const{templates}=this.d;if(!templates.isOn||!to)return null;const list5=templates.list(to);const t=now2===void 0?templates.best(to):now2;return{
name:tr("Template"),value:list5.length?String(t?.id??0):"",tip:t?templates.tip(t):void 0,options:list5.length?[...list5.map(x=>[String(x.id),x.name]),["0",tr("No template")]]:[["",tr`None for ${targetOf(
to).name} yet`]]}}fit(target){const want=this.d.templates.isOn?this.d.templates.best(target)?.ships:void 0;const places2=want&&this.d.hub.store.data("ships");if(!want||!places2)return()=>2;return p=>{
const at3=places2.find(x=>x.kind==="planet"&&x.id===p.id);const home={};for(const s of at3?.ships??[])home[s.key]=(home[s.key]??0)+s.qty;return covers(at3?home:{},want)}}near(row4){return nearest(allowed(
this.d.game.planets(),row4.dead),row4.spot,this.d.game.planet(),this.fit(row4.target))}choiceOf(row4){const can=allowed(this.d.game.planets(),row4.dead);const v=this.own.get(row4.key)??this.store.kept.
from[this.shown.tab]??NEAR;return v===NEAR||can.some(p=>p.id===v)?v:NEAR}fromOf(row4){const v=this.choiceOf(row4);return v===NEAR?this.near(row4):this.d.game.planets().find(p=>p.id===v)??null}digFrom(){
const all=this.d.game.planets();return all.find(p=>p.id===this.store.kept.from.xeno)??all.find(p=>p.id===this.d.game.planet())??all[0]??null}target(){const{tab:tab2,body}=this.shown;if(tab2==="xeno")return site(
body)?.target??null;const el2=isInline(tab2)&&body.querySelector(INLINE2.panel);return el2?this.form(el2)?.target??null:null}draw(){if(!this.shown||!this.shown.bar.root.isConnected)return;const{tab:tab2,
bar,body}=this.shown;bar.draw(isInline(tab2)?this.inline(tab2,body):tab2==="xeno"?this.dig(body):this.listed(tab2,body))}slots(){const s=slotsNow(this.d.hub.store.data("missions"),this.d.game.missions(),
this.d.hub.serverNow());return s?[{name:tr("Fleet slots"),...s,next:0,tight:s.used>=s.total}]:[]}name=key2=>this.d.game.text(`entities:ships.${key2}`,words(key2));inline(tab2,body){const{game,templates}=this.
d;const el2=body.querySelector(INLINE2.panel);const known2=templates.form(el2);if(this.asks&&(!this.confirming(el2)||!this.shown.bar.root.getClientRects().length))this.asks=null;const form=known2?.form??
this.form(el2);const set2=this.panel?.last??{};const planets=game.planets();const here=game.planet();const picked=form?.picked??{};const cap=capacity(el2);const button=sendButton(el2);const list5=tab2===
"patrol"&&set2.coverage==="route"?routeList(el2,this.ids(),here??0):null;const lost2=!!list5&&!list5.now;const to=list5?.now?planets.find(p=>p.id===list5.now)?.name:"";const hunts=set2.mode==="hunt"&&
!!el2.querySelector(INLINE2.hunt)&&!el2.querySelector(INLINE2.hunted);const n=total2(picked);const lead=leader(el2);const no2=lead?.no?away(lead.no,this.d.hub.serverNow(),span):"";const ships=many(n,"\
{0} ship","{0} ships",n.toLocaleString("en-US"));const crew=lead?.on?tr`${ships} and the leader`:ships;const missing2=(known2?.short??[]).map(([k2,q])=>`${q.toLocaleString("en-US")} ${this.name(k2)}`).
join(", ");const asks=!this.sending&&this.confirming(el2)?tr`${game.planetName(here??0)||tr("This planet")} is short ${missing2}. Click again to launch without them.`:"";let note="";if(this.sending)note=
"";else if(this.said)note=this.said;else if(button&&(button.disabled||lost2)&&!known2?.busy){note=why({tab:tab2,set:set2,picked,used:cap?.used??0,total:cap?.total??0,cost:cap?.cost??1,route:list5&&!list5.
now?"planet":set2.coverage==="route"&&hunts?"system":null,says:(el2.querySelector(INLINE2.says)?.textContent??"").trim(),back:this.back()},this.name)}return{tab:tab2,note,tip:Object.entries(picked).filter(
([,q])=>q>0).map(([k2,q])=>`${q.toLocaleString("en-US")} ${this.name(k2)}`).join("\n"),title:tab2==="expeditions"?expedition(set2)||tr("Expedition"):[...[set2.mode,set2.coverage].filter(Boolean).map(x=>tr(
words(x))),set2.hours&&`${set2.hours}${tr("h")}`].filter(Boolean).join(", ")||tr("Patrol"),sub:n?to?tr`${crew} from ${game.planetName(here??0)} to ${to}`:tr`${crew} from ${game.planetName(here??0)}`:tr(
"No ships picked"),counts:cap?[{name:tab2==="expeditions"?tr("Expeditions out"):tr("Patrols out"),used:cap.used,total:cap.total,next:cap.used+cap.cost<=cap.total?cap.cost:0,tight:cap.used+cap.cost>cap.
total}]:[],planet:this.planetPick(String(here??""),planets,null,null),template:this.templatePick(form?.target??null,known2?.busy?void 0:known2?.template??null),leader:tab2==="expeditions"&&lead?{on:lead.
on,no:no2,off:!!no2||!!this.sending}:null,button:button&&{asks,text:this.sending?this.sending.sent?tr("Sent"):tr("Sending…"):asks?tr("Launch anyway"):tr("Launch"),off:this.sending||this.counting.has(
here??0)||this.d.notes.resting||known2?.arriving?true:button.disabled||lost2?note||true:false}}}back(){const home=(this.d.game.missions()?.list??[]).filter(m=>m.missionType==="expedition").map(m=>Date.
parse(m.returnArrivesAt)).filter(t=>t>this.d.hub.serverNow());return home.length?tr`Next back in ${span(Math.round((Math.min(...home)-this.d.hub.serverNow())/1e3))}.`:""}dig(body){const s=site(body);const from=this.
digFrom();const c=s?null:clues(body);const live=s?.live||!!body.querySelector(`${XENO.site} ${XENO.dig}:disabled`);return{tab:"xeno",tip:"",title:s?tr`${targetOf(s.target).name} dig`:tr("No dig site y\
et"),sub:s?[s.name,s.main?tr("main entrance"):tr("side entrance"),tr(this.store.kept.set.dig??"careful")].filter(Boolean).join(", "):c?tr`${c.need} clues reveal one. You have ${c.have}.`:"",counts:[...s?
[{name:tr("Digs out"),used:live?1:0,total:1,next:live?0:1,tight:live}]:[],...this.slots()],planet:this.planetPick(String(from?.id??""),this.d.game.planets(),s?.spot??null,null),template:this.templatePick(
s?.target??null),button:{text:tr("Send dig"),off:s?live?tr("One dig is under way."):!s.button:tr("No dig site yet.")},note:live?tr("One dig is under way."):""}}listed(tab2,body){const all=rows(body,tab2,
this.d.game);this.drawRows(all);const[one2,more,none2]=WORD[tab2];return{tab:tab2,tip:"",note:"",button:null,template:null,title:all.length?many(all.length,one2,more,all.length):tr(none2),sub:kinds(all.
map(r=>targetOf(r.target).name)),counts:this.slots(),planet:this.planetPick(String(this.store.kept.from[tab2]??NEAR),this.d.game.planets(),null,tr("Nearest planet"))}}drawRows(all){const planets=this.
d.game.planets();const seen=new Set;for(const row4 of all){seen.add(row4.key);let l=this.lists.get(row4.key);if(l&&l.el!==row4.el){this.drop(l);l=void 0}if(!l){const made3={el:row4.el,row:row4,lists:new RowLists(
this.doc,{planet:v=>{this.own.set(made3.row.key,v===NEAR?NEAR:Number(v));this.draw()},template:v=>this.setTemplate(made3.row.target,v)})};this.lists.set(row4.key,l=made3)}l.row=row4;const near=this.near(
row4);l.lists.draw(targetOf(row4.target).name,this.planetPick(String(this.choiceOf(row4)),allowed(planets,row4.dead),row4.spot,near?tr`Nearest: ${label(near,row4.spot)}`:tr("No planet in the Dead Zone")),
this.templatePick(row4.target));row4.el.dataset.nlcPve="";if(row4.before.previousElementSibling!==l.lists.root)row4.before.before(l.lists.root)}for(const[k2,l]of[...this.lists])if(!seen.has(k2)){this.
drop(l);this.lists.delete(k2)}}drop(l){l.lists.remove();delete l.el.dataset.nlcPve}};var TYPED_MS2=350;var STAY_MS2=500;var SHOW_MS=5e3;var LAST4=word("A move can’t be cancelled.");var Relocate=class{d;doc;send;shot=null;on=false;name="";memory=readMemory(null);visit=null;costsRead=false;changed=false;constructor(d){
this.d=d;this.doc=d.win.document;this.send=new Sender(d.win,d.game,d.maySend,word("To use the game’s own Relocate, turn the PVE module off in Companion settings."));d.notes.onRested(()=>{if(this.visit)
this.draw(this.visit)})}load(who){this.close();this.name=`belts:${who}`;this.memory=readMemory(this.d.saved.read(this.name))}otherTab(name){if(this.name&&name===this.name)this.memory=readMemory(this.d.
saved.read(name))}apply(on){if(on!==this.on){this.on=on;if(on)this.doc.addEventListener("click",this.onClick,true);else{this.doc.removeEventListener("click",this.onClick,true);this.close()}}this.check()}stop(){
this.apply(false)}check(){if(!this.on||this.d.blocked())return this.close();const known2=this.d.hub.store.data("outposts");if(known2)this.change(m=>learn(m,known2));const page=this.doc.querySelector(OUTPOST.
page);if(page)void this.d.game.ready();const v=this.visit;if(v&&v.sending===null&&(!page||(this.d.game.outpost(v.outpost)?.isRelocating??!this.d.game.outpost(v.outpost))))this.close()}change(fn){if(!this.
name)return;const was=JSON.stringify(this.memory);fn(this.memory);if(JSON.stringify(this.memory)!==was)this.d.saved.write(this.name,{v:1,...this.memory})}onClick=e=>{const b=e.target.closest?.(OUTPOST.
button);if(!b||this.changed||this.d.blocked()||this.d.hub.player===null||!this.d.game.canRelocate)return;if(!this.isRelocate(b))return;const id3=Number(around(b).map(propsOf).find(p=>p.outpost&&isFn(p.
onRelocate))?.outpost.id);const outpost3=id3>0?this.d.game.outpost(id3):null;if(!outpost3||outpost3.isRelocating||outpost3.isConstructing)return;e.preventDefault();e.stopImmediatePropagation();this.open(
outpost3)};isRelocate(b){return b.textContent.trim()===this.d.game.text("mining:outpost.relocate","Relocate").trim()}giveBack(){this.changed=true;this.close();const b=[...this.doc.querySelectorAll(OUTPOST.
button)].find(x=>this.isRelocate(x));if(b)pressIt(b)}open(o){this.close();const id3=Number(o.id);const dialog=new Dialog(this.doc,tr`Relocate ${o.name??""}`.trim());const view=new BeltList(this.doc,{kind:k2=>{
v.kind=k2;if(v.line?.again)v.line=null;this.draw(v);void this.ask(v)},other:text=>this.typed(v,text),go:belt=>void this.go(v,belt),close:()=>dialog.leave(),again:()=>{v.line=null;this.draw(v);void this.
ask(v)}});const v={outpost:id3,name:String(o.name??"").trim(),dialog,view,kind:startKind(o,this.memory.last[id3]?.kind),hydrogen:Math.floor(Number(o.hydrogen)||0),from:null,belts:null,none:false,costs:new Map,
other:null,typed:null,asking:false,sending:null,lost:false,line:null};this.visit=v;dialog.hold=()=>v.sending!==null;dialog.closed=()=>{this.visit=null;if(v.typed!==null)this.d.win.clearTimeout(v.typed);
view.remove()};this.draw(v);dialog.open(box=>box.append(view.root));void this.read(v,o)}close(){this.visit?.dialog.close()}async read(v,o){const systems=await this.d.game.belts();if(this.visit!==v)return;
v.none=!systems;v.belts=readBelts(systems??[]);const home=Number(o.systemId)||0;const listed=home?systems?.find(s=>Number(s?.systemId)===home):null;const was=this.memory.last[v.outpost];v.from=spotOf(
o.systemX,o.systemY)??spotOf(listed?.systemX,listed?.systemY)??(home?this.d.game.systemAt(home):null)??spotOf(was?.x,was?.y);this.draw(v);void this.ask(v)}listed(v){return listBelts(v.belts??[],v.kind,
v.from,takenBelts(this.d.game.outposts(),this.d.game.missions()?.list??[],this.memory.used,Date.now()))}typed(v,text){if(v.typed!==null)this.d.win.clearTimeout(v.typed);v.other=null;this.draw(v);const n=/^\d{1,12}$/.
test(text.trim())?Number(text):0;v.typed=n>0?this.d.win.setTimeout(()=>{v.typed=null;v.other=n;if(v.line?.again)v.line=null;this.draw(v);void this.ask(v)},TYPED_MS2):null}async ask(v){if(v.asking)return;
v.asking=true;while(this.visit===v&&v.sending===null&&!v.lost&&!v.line?.again){const next=[v.other,...this.listed(v).map(b=>b.id)].find(id3=>id3!==null&&!v.costs.has(id3));if(next===void 0||next===null)
break;const a=await this.d.game.moveCost(v.outpost,next);if(this.visit!==v)return;const cost=a.ok?readCost(a.data):null;if(cost)this.costsRead=true;else if(a.ok&&!this.costsRead)return this.giveBack();
if(!a.ok&&a.stop){if(!v.lost)v.line={text:a.message,again:true}}else v.costs.set(next,cost??(a.ok?tr("The game didn’t say what this costs."):a.message));if(cost?.have!=null)v.hydrogen=cost.have;this.
draw(v)}v.asking=false}async go(v,belt){const cost=v.costs.get(belt);if(this.visit!==v||v.sending!==null||v.lost||!cost||typeof cost==="string"||!cost.enough)return;const shot=this.d.notes.start();if(!shot)
return;v.sending=belt;v.line=null;const to=v.belts?.find(b=>b.id===belt)?.name||cost.name;this.draw(v);const stay=this.wait(STAY_MS2);const{game}=this.d;const gone=()=>{shot.ok(to?tr`${v.name||tr("The\
 outpost")} is on its way to ${to}`:tr`${v.name||tr("The outpost")} is on its way`);this.change(m=>{m.used=[...m.used.filter(([id3,t])=>id3!==belt&&takenBelts([],[],[[id3,t]],Date.now()).size),[belt,Date.
now()]]})};this.shot=shot;const r=await this.send.send(`outposts/${v.outpost}/relocate`,{targetFieldId:belt},after=>{if(after.ok)gone();else if(after.status&&after.status<500)shot.no(after.message);void game.
movedAgain()});if(r.ok){gone();await Promise.all([stay,Promise.race([game.movedAgain(),this.wait(SHOW_MS)])]);if(this.visit===v)this.close();return}v.lost=r.code!==NOT_SENT&&(!r.status||r.status>=500);
const says=v.lost&&r.status?tr(FAULT):r.message;shot.no(says);if(r.code===NOT_SENT||v.lost)v.line={text:says,again:false};else v.costs.set(belt,r.message);v.sending=null;if(v.lost)void game.movedAgain().
then(()=>this.check());if(this.visit!==v)return;this.draw(v);void this.ask(v)}refused(path,body){if(!this.shot?.open||!/^outposts\/\d+\/relocate$/.test(path)||!asksFirst(body))return;this.shot.wait();
this.send.wait()}wait(ms){return new Promise(done=>{this.d.win.setTimeout(done,ms)})}draw(v){const row4=(id3,b)=>{const c=id3===null?void 0:v.costs.get(id3);const cost=c&&typeof c!=="string"?c:null;return{
id:id3,name:b?.name??cost?.name??"",far:cost?.far??b?.far??null,richness:b?.richness??null,left:b?.left??null,cost,says:typeof c==="string"?c:"",wait:id3!==null&&c===void 0&&!v.lost&&!v.line?.again,sending:id3!==
null&&v.sending===id3,off:!cost?.enough||v.sending!==null||v.lost||this.d.notes.resting}};v.view.draw({kind:v.kind,hydrogen:v.hydrogen,rows:this.listed(v).map(b=>row4(b.id,b)),other:row4(v.other,null),
note:!v.belts?tr("Loading the belts…"):v.none?tr("The game gave no list of belts. Close this and try again in a minute, or type a field ID."):tr("No full belts of this kind in Dead Space right now."),
line:v.line})}};var BeltList=class extends Sheet{kind;have;body;rows=new Map;otherAt;otherName;otherWas="";lineAt;act;constructor(doc2,act){super(doc2,()=>0,[]);this.act=act;this.root.classList.add("n\
lc-rl");this.kind=h(doc2,"select","f",{"data-k":"kind",change:()=>act.kind(this.kind.value)},...KINDS4.map(([v,text])=>h(doc2,"option","",{value:v},tr(text))));this.have=h(doc2,"b","",{});this.body=h(
doc2,"tbody","",{});this.otherName=h(doc2,"span","sub",{});const id3=h(doc2,"input","f",{inputmode:"numeric",autocomplete:"off",placeholder:tr("Field ID"),"aria-label":tr("Field ID of another belt"),input:()=>act.
other(id3.value),keydown:e=>{if(e.key==="Escape")act.close()}});this.otherAt=h(doc2,"tr","row id",{},h(doc2,"td","l",{colspan:4},h(doc2,"label","",{},...mix(tr("Other belt {0}"),id3)),this.otherName));
this.root.append(h(doc2,"div","top",{},h(doc2,"label","",{},...mix(tr("Resource {0}"),this.kind)),h(doc2,"span","",{},...mix(tr("Hydrogen in this outpost {0}"),this.have))),h(doc2,"div","t-scroll",{},
h(doc2,"table","",{},h(doc2,"thead","",{},h(doc2,"tr","",{},...[tr("Belt"),tr("Distance"),tr("Richness"),tr("Resources"),tr("Hydrogen"),tr("Travel"),""].map((t,i)=>h(doc2,"th",i?i<4?"w":"":"l",{scope:t?
"col":void 0},t)))),this.body,h(doc2,"tbody","",{},this.otherAt))),this.lineAt=h(doc2,"div","line",{role:"status"}))}draw(s){if(this.kind.value!==s.kind)this.kind.value=s.kind;this.have.textContent=full(
s.hydrogen);const{doc:doc2}=this;for(const id3 of this.rows.keys())if(!s.rows.some(r=>r.id===id3))this.rows.delete(id3);const list5=s.rows.map(r=>{const known2=this.rows.get(r.id)??{at:h(doc2,"tr","ro\
w",{}),was:""};this.rows.set(r.id,known2);const now2=JSON.stringify(r);if(known2.was===now2)return known2.at;known2.was=now2;this.fill(known2.at,0,[h(doc2,"td","l name",{title:r.name},h(doc2,"span","",
{},r.name),h(doc2,"small","",{},r.far===null?"":ly(r.far),this.rich(r),short(r.left))),h(doc2,"td","w",{},r.far===null?"—":ly(r.far)),h(doc2,"td","w",{},this.rich(r)),h(doc2,"td","w",{},full(r.left)),
...this.end(r)]);return known2.at});const shown=list5.length?list5:[h(doc2,"tr","",{},h(doc2,"td","none",{colspan:7,role:"status"},s.note))];if(shown.length!==this.body.children.length||shown.some((r,i)=>this.
body.children[i]!==r)){this.placed(s.rows.map(r=>r.id).join());this.body.replaceChildren(...shown)}const line=JSON.stringify(s.line);if(line!==this.lineAt.dataset.was){this.lineAt.dataset.was=line;this.
lineAt.replaceChildren(...s.line?[s.line.text,...s.line.again?[this.button("q2","again",tr("Ask again"),()=>this.act.again())]:[]]:[])}const o=JSON.stringify(s.other);if(o===this.otherWas)return;this.
otherWas=o;this.otherName.textContent=[s.other.name,s.other.far===null?"":ly(s.other.far)].filter(Boolean).join(", ");this.fill(this.otherAt,1,this.end(s.other))}fill(row4,from,cells){const old=[...row4.
children].slice(from);const button=old.at(-1);const next=cells.at(-1);const same2=!!button&&button.isEqualNode(next);const focus=!same2&&!!button?.contains(this.doc.activeElement);for(const c of old)if(!same2||
c!==button)c.remove();if(same2)for(const c of cells.slice(0,-1))button.before(c);else row4.append(...cells);if(focus)next.querySelector("button").focus({preventScroll:true})}rich(r){const pill2=h(this.
doc,"span","rich",{},`×${r.richness.toFixed(2)}`);pill2.style.setProperty("--g",`${green(r.richness)}%`);return pill2}end(r){const{doc:doc2}=this;const cell=(cls,...k2)=>h(doc2,"td",cls,{},...k2);const b=this.
button("","go",r.sending?tr("Sending…"):tr("Relocate"),()=>this.act.go(r.id),r.off);if(!r.off)b.dataset.tip=tr(LAST4);const last=h(doc2,"td","do",{},b);if(r.says)return[h(doc2,"td","says short",{colspan:2,
role:"status"},h(doc2,"span","",{"data-tip":r.says},r.says)),last];if(!r.cost)return[cell("dim",r.wait?"…":""),cell("dim",r.wait?"…":""),last];return[cell(r.cost.enough?"":"short",full(r.cost.hydrogen)),
cell("",span(r.cost.seconds)),last]}};var SHIP2="probe";var LOOK_MS5=2e3;var SOON_MS3=1e3;var CHOSEN_MS2=400;var RECENT_MS2=3e4;var EMPTY_MS=12e4;var RETRY_MS2=3e4;var Surveys=class{d;doc;send;on=false;name="";kept=null;shown=null;linked=false;run=0;look=null;held=new Held;open=new Set;shot=null;spent=new Map;lists=new Map;shipsAsked=new Map;fleetsAsked=0;need={
fleets:0,cooldowns:0,ships:0};soon=null;busy=false;fails=0;chosen=null;traffic="";map=null;cool=null;constructor(d){this.d=d;this.doc=d.win.document;this.send=new Sender(d.win,d.game,path=>this.on&&!d.
blocked()&&d.maySend(path),word("Open the system in Galaxy and use the game’s own Survey."));d.notes.onRested(()=>this.draw())}load(who){this.hide();this.run++;this.held.clear();this.open.clear();this.
lists.clear();this.spent.clear();this.shipsAsked.clear();this.fleetsAsked=0;this.need={fleets:0,cooldowns:0,ships:0};this.map=this.cool=null;this.name=`surveys:${who}`;this.kept=this.saved();this.check()}saved(){
const v=this.d.saved.read(this.name)?.from;return Number.isInteger(v)&&v>0?v:null}otherTab(name){if(this.name&&name===this.name)this.kept=this.saved()}apply(on){if(on!==this.on)for(const e of["focus",
"visibilitychange"])(on?this.d.win.addEventListener:this.d.win.removeEventListener).call(this.d.win,e,this.back);this.on=on;this.check()}back=()=>{if(this.shown&&this.inView&&this.age(this.shown.planet)>
RECENT_MS2){this.wants("ships");this.plan()}};get inView(){return this.doc.visibilityState==="visible"}age(planet){return Date.now()-(this.shipsAsked.get(planet)??0)}stop(){this.apply(false)}check(){this.
place();if(this.look!==null)this.d.win.clearTimeout(this.look);this.look=this.shown?this.d.win.setTimeout(()=>{this.look=null;this.check()},LOOK_MS5):null;if(!this.shown)return;this.sync();this.draw();
this.plan()}place(){const{d}=this;const tab2=this.on&&!d.blocked()&&this.name&&d.hub.player!==null?this.doc.querySelector(SURVEYS.tab):null;if(!tab2)return this.hide();if(!this.linked){this.linked=true;
void d.game.ready().then(()=>this.check())}const planets=d.game.planets();if(!d.game.canSurvey||!planets.length)return this.hide();if(!this.shown){const has4=id3=>planets.some(p=>p.id===id3);const now2=d.
game.planet();this.shown={view:this.table(),planet:has4(this.kept)?this.kept:has4(now2)?now2:planets[0].id,ready:false,failed:false,asking:false};void this.begin()}if(tab2.nextElementSibling!==this.shown.
view.root)tab2.after(this.shown.view.root)}table(){const{d}=this;return new SurveyTable(this.doc,{planet:id3=>this.choose(id3),go:t=>void this.launch(t),open:id3=>void go(d.win,{path:`/galaxy?system=${id3}`}),
again:()=>void this.begin()})}relabel(){if(!this.shown)return;this.shown.view.remove();this.shown.view=this.table();this.check()}hide(){for(const t of[this.soon,this.chosen])if(t!==null)this.d.win.clearTimeout(
t);this.soon=this.chosen=null;this.traffic="";this.shown?.view.remove();this.shown=null}choose(id3){const v=this.shown;if(!v||!this.d.game.planets().some(p=>p.id===id3))return;v.planet=this.kept=id3;if(v.
ready)v.failed=false;this.d.saved.write(this.name,{v:1,from:id3});this.traffic="";this.draw();if(this.chosen!==null)this.d.win.clearTimeout(this.chosen);this.chosen=this.d.win.setTimeout(()=>{this.chosen=
null;if(this.age(id3)<RECENT_MS2&&this.probes(id3)!==null)return;void this.readShips(id3).then(ok=>{if(this.shown===v&&v.planet===id3&&!ok)v.failed=!v.ready||this.probes(id3)===null;this.draw()})},CHOSEN_MS2)}async begin(){
const v=this.shown;if(!v||v.asking)return;v.asking=true;v.failed=false;this.draw();const[map,cooldowns,fleets]=await Promise.all([this.d.game.readMap(),this.readCooldowns(),this.fleets(),this.readShips(
v.planet)]);v.asking=false;if(this.shown!==v)return;v.ready||=map&&cooldowns&&fleets;v.failed=!v.ready||this.probes(v.planet)===null;this.check()}async fleets(){return this.fleetsAsked>0&&!!this.d.game.
missions()||this.readFleets()}async readFleets(){const{run}=this;const asked2=Date.now();if(!await this.d.game.readFleets()||run!==this.run)return false;this.fleetsAsked=asked2;if(this.need.fleets<=asked2)
this.need.fleets=0;return true}async readCooldowns(){const{run}=this;const asked2=Date.now();if(!await this.d.game.readCooldowns()||run!==this.run)return false;this.held.cooldowns(asked2);if(this.need.
cooldowns<=asked2)this.need.cooldowns=0;return true}async readShips(planet){const{run}=this;const asked2=Date.now();if(!await this.d.game.readShips(planet)||run!==this.run)return false;this.shipsAsked.
set(planet,asked2);this.spent.set(planet,(this.spent.get(planet)??[]).filter(p=>p.at>asked2));this.lists.set(planet,this.d.game.shipAt(planet,SHIP2)?.list);if(this.need.ships<=asked2)this.need.ships=0;
return true}wants(...what){for(const w of what)this.need[w]=Date.now()}sync(){const list5=this.d.game.missions()?.list;const v=this.shown;if(list5&&v){const traffic=`${v.planet}:${atPlanet(list5,v.planet)}`;
if(this.traffic&&traffic!==this.traffic)this.wants("ships");this.traffic=traffic;const n=this.probes(v.planet);if(v.ready&&this.chosen===null&&!v.asking&&(n===null?!v.failed:n===0&&this.inView&&this.age(
v.planet)>EMPTY_MS)&&!this.need.ships)this.wants("ships")}if(list5&&this.held.fleets(surveyed(list5),this.fleetsAsked,Date.now())&&!this.need.cooldowns)this.wants("cooldowns","ships")}plan(anew=false){
if(!this.shown?.ready||this.busy||!(this.need.fleets||this.need.cooldowns||this.need.ships))return;if(this.soon!==null){if(!anew)return;this.d.win.clearTimeout(this.soon)}if(anew)this.fails=0;this.soon=
this.d.win.setTimeout(()=>{this.soon=null;void this.catchUp()},this.fails?RETRY_MS2*2**Math.min(4,this.fails-1):SOON_MS3)}async catchUp(){const v=this.shown;if(!v||this.busy)return;this.busy=true;let ok=true;
if(this.need.fleets){ok=await this.readFleets();this.sync()}if(this.need.cooldowns)ok=await this.readCooldowns()&&ok;if(this.need.ships)ok=await this.readShips(v.planet)&&ok;this.busy=false;this.fails=
ok?0:this.fails+1;this.check()}planet(id3){return this.d.game.planets().find(p=>p.id===id3)??null}probes(planet){const s=this.d.game.shipAt(planet,SHIP2);if(!s)return null;if(this.lists.get(planet)!==
s.list){this.lists.set(planet,s.list);this.spent.set(planet,(this.spent.get(planet)??[]).filter(p=>!p.answered))}return Math.max(0,s.n-(this.spent.get(planet)??[]).length)}sorted(from){const raw2=this.
d.game.map();if(!raw2)return[];if(this.map?.raw!==raw2)this.map={raw:raw2,systems:readSystems(raw2),key:"",sorted:[]};const key2=[from.id,from.x,from.y,from.dead].join();if(this.map.key!==key2)Object.
assign(this.map,{key:key2,sorted:byDistance(this.map.systems,from)});return this.map.sorted}targets(from){const raw2=this.d.game.cooldowns();if(this.cool?.raw!==raw2)this.cool={raw:raw2,until:readCooldowns(
raw2)};const{until:until3}=this.cool;const now2=this.d.hub.serverNow();const out2=surveyed(this.d.game.missions()?.list??[]);return nearestOf(this.sorted(from),id3=>out2.has(id3)||this.open.has(id3)||
this.held.has(id3)||(until3.get(id3)??0)>now2)}off(from){const{game,hub}=this.d;const slots2=slotsNow(hub.store.data("missions"),game.missions(),hub.serverNow());return whyNot({planet:from.name,probes:this.
probes(from.id),full:!!slots2&&slots2.used>=slots2.total,untaught:game.lacks("anomaly_scanning")})}draw(){const v=this.shown;const from=v&&this.planet(v.planet);if(!v?.view.root.isConnected)return;if(!from){
this.hide();return}const probes=this.probes(from.id);const failed2=v.failed&&!v.asking&&(!v.ready||probes===null);const rows2=v.ready&&!failed2?this.targets(from):[];v.view.draw({planets:this.d.game.planets().
map(p=>[p.id,p.name]),planet:from.id,probes,rows:rows2,note:failed2?tr("The game didn’t answer."):!v.ready?tr("Loading the systems…"):from.x===null||from.y===null?tr`The game doesn’t say where ${from.
name} is.`:tr("No system can be surveyed right now."),again:failed2,off:this.off(from)||this.d.notes.resting})}refused(path,body){if(!this.shot?.open||path!=="fleet/survey"||!asksFirst(body))return;this.
shot.wait();this.send.wait()}async launch(t){const v=this.shown;const from=v&&this.planet(v.planet);const ship2=from&&this.d.game.shipAt(from.id,SHIP2);if(!v?.ready||!from||!ship2?.id||!this.probes(from.
id)||this.off(from)||this.held.has(t.id)||this.open.has(t.id))return;const shot=this.d.notes.start(LIST_PAUSE_MS);if(!shot)return;this.shot=shot;const{run}=this;const probe={at:Date.now(),answered:false};
this.held.add(t.id,probe.at);this.spent.set(from.id,[...this.spent.get(from.id)??[],probe]);v.view.launched();this.draw();const answered=(r,late)=>{const unsure=!r.ok&&r.code!==NOT_SENT&&(!r.status||r.
status>=500);if(late&&run!==this.run)return;if(r.ok)shot.ok(tr`Survey launched to ${t.name}`);else shot.no(`${t.name}: ${unsure&&r.status?tr(FAULT):r.message}`);if(run!==this.run)return;if(!r.ok&&r.code===
OPEN)this.open.add(t.id);else{this.open.delete(t.id);probe.answered=true;if(r.ok||unsure)this.held.add(t.id,Date.now());else{this.held.drop(t.id);this.spent.set(from.id,(this.spent.get(from.id)??[]).filter(
p=>p!==probe))}if(r.ok&&!late)this.wants("fleets","ships");else if(r.ok||r.code!==NOT_SENT)this.wants("fleets","cooldowns","ships")}this.draw();this.plan(true)};answered(await this.send.send("fleet/su\
rvey",{sourcePlanetId:from.id,targetSystemId:t.id,ships:[{shipDefId:ship2.id,quantity:1}]},r=>answered(r,true)),false)}};var KEEP_MS=1e4;var ELSEWHERE=["wheel","pointerdown","keydown"];var SurveyTable=class extends Sheet{pick;listed="";top=null;far=0;shifts=0;ids="";keep=0;sizes;seen=new Set;act;constructor(doc2,act){
super(doc2,()=>0,[["top","div","top"],["probes","div","probes"],["table","div","t-panel"]]);this.act=act;this.root.classList.add("nlc-sv");this.pick=h(doc2,"select","",{"data-k":"planet",change:()=>act.
planet(Number(this.pick.value))});this.at("top").append(h(doc2,"label","",{},...mix(tr("Survey planet {0}"),this.pick)),this.at("probes"));this.sizes=new doc2.defaultView.ResizeObserver(()=>this.settle());
doc2.addEventListener("scroll",this.scrolled,true);for(const e of ELSEWHERE)doc2.addEventListener(e,this.left,{capture:true,passive:true});this.root.addEventListener("click",()=>this.look(),true);this.
root.prepend(h(doc2,"h4","tab-section-title",{},tr("Launch Surveys")))}remove(){this.sizes.disconnect();this.doc.removeEventListener("scroll",this.scrolled,true);for(const e of ELSEWHERE)this.doc.removeEventListener(
e,this.left,true);super.remove()}launched(){this.keep=Date.now()+KEEP_MS}left=e=>{if(!this.root.contains(e.target))this.keep=0};get scroll(){let n=0;for(let e=this.root.parentElement;e;e=e.parentElement)
n+=e.scrollTop;return n}drift(){const{top}=this.root.getBoundingClientRect();return this.top===null||Math.abs(top-this.top)<1?0:top-this.top+this.scroll-this.far}scrolled=()=>{const by=this.drift();this.
top=this.root.getBoundingClientRect().top-by;this.far=this.scroll};settle(){const by=this.drift();const{height}=this.root.getBoundingClientRect();const seen=this.top!==null&&this.top<this.doc.defaultView.
innerHeight&&this.top+height>0;if(Math.abs(by)>=1&&seen&&(Date.now()<this.keep||this.root.matches(":hover"))){let at3=this.root.parentElement;while(at3&&!(at3.scrollHeight>at3.clientHeight&&/auto|scroll/.
test(getComputedStyle(at3).overflowY)))at3=at3.parentElement;(at3??this.doc.scrollingElement)?.scrollBy({top:by,behavior:"instant"})}this.look()}look(){if(Math.abs(this.drift())>=4){this.shifts++;this.
placed(`${this.shifts}/${this.ids}`)}this.top=this.root.getBoundingClientRect().top;this.far=this.scroll}watch(){for(let e=this.root.previousElementSibling;e;e=e.parentElement){if(!this.seen.has(e)){this.
seen.add(e);this.sizes.observe(e)}}}draw(s){const{doc:doc2}=this;this.watch();const listed=JSON.stringify(s.planets);if(listed!==this.listed&&!(this.listed&&this.inUse)){this.listed=listed;this.pick.replaceChildren(
...s.planets.map(([id3,name])=>h(doc2,"option","",{value:id3},name)))}if(this.pick.value!==String(s.planet))this.pick.value=String(s.planet);this.at("probes").classList.toggle("zero",s.probes===0);this.
part("probes",s.probes,()=>s.probes===null?[]:[...mix(many(s.probes,"{0} Probe","{0} Probes"),h(doc2,"b","",{},s.probes.toLocaleString("en-US")))]);this.ids=s.rows.map(r=>r.id).join();this.placed(`${this.
shifts}/${this.ids}`);this.part("table",[s.rows,s.off,s.rows.length?"":s.note,s.again],()=>{const again=s.again&&this.button("q2","again",tr("Ask again"),()=>this.act.again());const rows2=s.rows.length?
s.rows.map((t,i)=>this.row(t,i,s.off)):[h(doc2,"tr","",{},h(doc2,"td","none",{colspan:3,role:"status"},s.note,again))];const heads=[h(doc2,"th","l",{scope:"col"},tr("System")),h(doc2,"th","",{scope:"c\
ol"},tr("Distance")),h(doc2,"th","",{})];return[h(doc2,"table","",{},h(doc2,"thead","",{},h(doc2,"tr","",{},...heads)),h(doc2,"tbody","",{},...rows2))]})}row(t,i,off2){const{doc:doc2}=this;const b=this.
button("",`survey:${i}`,tr("Survey"),()=>this.act.go(t),off2);b.setAttribute("aria-label",tr`Survey ${t.name}`);return h(doc2,"tr","row",{},h(doc2,"td","l",{},this.planet(`system:${i}`,t.name,()=>this.
act.open(t.id))),h(doc2,"td","",{},ly(t.far)),h(doc2,"td","",{},b))}};var total3=l=>Object.values(l).reduce((a,b)=>a+b,0);var leftBehind=(ships,load,choice=null)=>loaded(ships,load,choice).ground;var shipsFor=(ships,load)=>loaded(ships,load,null).sent;function loaded(ships,load,choice){
const sent2=new Map;const ground={};for(const[r,n]of Object.entries(load))if(n>0)ground[r]=Math.ceil(n);const fleet3=ships.filter(s=>s.capacity>0&&(choice===null||choice===s.id)).map(({id:id3,capacity:capacity2,
available,only})=>({id:id3,capacity:capacity2,free:Math.floor(available),kinds:only.length?only.filter(r=>r in ground):Object.keys(ground),narrow:only.length}));const cargoFor=t=>{let sum2=0;for(const r of t.
kinds)sum2+=ground[r];return sum2};const send=(t,count4)=>{t.free-=count4;if(count4>0)sent2.set(t.id,(sent2.get(t.id)??0)+count4);let space=count4*t.capacity;for(const r of Object.keys(ground)){if(!t.
kinds.includes(r))continue;const loaded2=Math.min(space,ground[r]);ground[r]=ground[r]-loaded2;space-=loaded2}};const fullShips=t=>Math.min(t.free,Math.floor(cargoFor(t)/t.capacity));const picky=fleet3.
filter(t=>t.narrow>0&&t.free>0);picky.sort((a,b)=>a.narrow-b.narrow||b.capacity-a.capacity||a.id-b.id);for(const t of picky)send(t,fullShips(t));while(true){let best2=null;let most=0;for(const t of fleet3){
if(t.free<1)continue;const one2=Math.min(t.capacity,cargoFor(t));if(one2>most||best2&&one2>0&&one2===most&&t.id<best2.id){best2=t;most=one2}}if(!best2)return{ground,sent:sent2};send(best2,fullShips(best2)||
1)}}function largest(most,ok){if(ok(most))return most;let low=0;let high=most;while(high-low>1){const mid=Math.floor((low+high)/2);if(ok(mid))low=mid;else high=mid}return low}function whatFits(ships,load,choice=null){
const ok=l=>total3(leftBehind(ships,l,choice))===0;if(ok(load))return{...load};const STEPS=1e6;const at3=n=>Object.fromEntries(Object.entries(load).map(([r,x])=>[r,Math.floor(x*(n/STEPS))]));const out2=at3(
largest(STEPS,n=>ok(at3(n))));for(const r of Object.keys(out2))out2[r]=Math.max(out2[r],largest(load[r],n=>ok({...out2,[r]:n})));return out2}function less(load,over){const sum2=total3(load);const keep=sum2>
0?Math.max(0,sum2-over)/sum2:0;return Object.fromEntries(Object.entries(load).map(([r,n])=>[r,Math.floor(n*keep)]))}var snake3=k2=>k2.replace(/[A-Z]/g,c=>`_${c.toLowerCase()}`);var BY_KEY2=new Map(RES.map(r=>[snake3(r),r]));var whole2=v=>Math.max(0,Math.floor(Number(v)||0));function missionOf(doc2){const el2=doc2.querySelector(
DELIVER2.mission);const own=el2&&propsOf(around(el2).slice(0,4).find(f=>typeof propsOf(f).value==="string"&&isFn(propsOf(f).onChange)));return own?.value??null}function readDeliver(doc2){const el2=doc2.
querySelector(DELIVER2.form);const grid=el2?.querySelector(DELIVER2.grid);if(!el2||!grid)return null;const fields2=new Map;for(const g of grid.querySelectorAll(DELIVER2.group)){const res=BY_KEY2.get(around(
g)[0]?.key??"");const input=g.querySelector(DELIVER2.input);if(res&&input)fields2.set(res,{input,now:whole2(input.value),most:whole2(input.max)})}if(!fields2.size)return null;const tools=el2.querySelector(
DELIVER2.tools);const own=tools&&propsOf(around(tools).find(f=>typeof f.type!=="string"&&"cargoChoice"in propsOf(f)));const[from=null,to=null]=places(el2);const room=el2.querySelector(DELIVER2.fuel)?el2.
querySelector(DELIVER2.room)?.textContent?.split("/")[1]?.replace(/\D/g,""):"";return{el:el2,from,to,fields:fields2,apply:el2.querySelector(DELIVER2.apply),choice:whole2(own?.cargoChoice?.value?.id)||
null,fit:own&&isFn(own.onCargo)&&!own.cargoDisabled?()=>own.onCargo():null,room:room?Number(room):null,send:el2.querySelector(DELIVER2.send),picked:[...el2.querySelectorAll(`${DELIVER2.ships} ${DELIVER2.
input}`)].map(i=>whole2(i.value)).filter(Boolean).join()}}function places(el2){const f=around(el2)[0];const out2=[];if(f)for(const x of within(f)){const p=propsOf(x);if(typeof x.type==="string"||!Array.
isArray(p.options)||!isFn(p.onChange)||!/^(planet|moon):\d+$/.test(String(p.value)))continue;if(x.return&&propsOf(x.return).options===p.options)continue;const[kind,id3]=String(p.value).split(":");out2.
push(kind==="planet"?Number(id3):null);if(out2.length===2)break}return out2}function type(f,n){typeIn(f.input,String(n))}var MISSIONS=["deliver","transfer"];var FUELS=["hydrogen","antimatter"];var SETTLE_MS2=500;var LOOK_MS6=300;var LoadAll=class{win;pressed;button;job=null;timer=null;constructor(win2,pressed){this.win=
win2;this.pressed=pressed;this.button=h(win2.document,"button","nlc-load-all",{type:"button"});this.button.addEventListener("click",()=>this.press())}check(){const{button}=this;const doc2=this.win.document;
const head=MISSIONS.includes(missionOf(doc2)??"")?doc2.querySelector(DELIVER2.head):null;const f=head&&readDeliver(doc2);if(!head||!f)return this.button.remove();const none2=![...f.fields.values()].some(
x=>x.most>0);const says=tr("Load all");if(button.getAttribute("aria-disabled")==="true"!==none2||button.textContent!==says){button.textContent=says;button.setAttribute("aria-disabled",String(none2));button.
title=none2?tr("Nothing to load here"):tr("Load 100% of every resource here")}if(button.parentElement!==head)head.append(button);if(none2&&!this.job&&this.timer===null)this.soon()}stop(){this.end();this.
button.remove()}end(){this.job=null;if(this.timer!==null)this.win.clearTimeout(this.timer);this.timer=null}soon(){if(this.timer!==null)this.win.clearTimeout(this.timer);this.timer=this.win.setTimeout(
()=>{this.timer=null;this.look();this.check()},LOOK_MS6)}press(){this.end();const f=readDeliver(this.win.document);if(!f||this.button.getAttribute("aria-disabled")==="true")return;this.pressed();const ours=new Map;
for(const[r,x]of f.fields){if(x.now!==x.most)type(x,x.most);if(x.most>0)ours.set(r,x.most)}this.job={el:f.el,ours,setAt:Date.now(),fuel:fuelOf(f),cut:new Set};this.soon()}look(){const{job}=this;if(!job)
return;const f=readDeliver(this.win.document);if(!job.el.isConnected||f&&f.el!==job.el)return this.end();if(!f)return this.soon();if(Date.now()-job.setAt<SETTLE_MS2)return this.soon();for(const[r,n]of[
...job.ours])if(f.fields.get(r)?.now!==n)job.ours.delete(r);if(!job.ours.size)return this.end();const fuel=fuelOf(f)||job.fuel;const falling=fuel===job.fuel;for(const[r,n]of[...job.ours]){const x=f.fields.
get(r);if(n===x.most||n<x.most&&(falling||!FUELS.includes(r)))continue;const spare=falling&&job.cut.has(r)?Math.min(60*(n-x.most),Math.ceil(x.most/100)):0;if(falling)job.cut.add(r);const next=Math.max(
0,x.most-spare);if(next>0)job.ours.set(r,next);else job.ours.delete(r);type(x,next);job.setAt=Date.now()}job.fuel=fuel;this.soon()}};var fuelOf=f=>f.el.querySelector(DELIVER2.fuel)?.textContent??"";var LoadNote=class{doc;el;said="";constructor(doc2){this.doc=doc2;this.el=h(doc2,"div","nlc-load",{role:"status"})}show(before,{short:short5,to,ships,none:none2}){const{doc:doc2,el:el2}=this;const says=JSON.
stringify([short5,to,ships,none2,spoken()]);if(says!==this.said||!el2.firstChild){this.said=says;el2.replaceChildren(h(doc2,"b","",{},none2?tr("Nothing to load"):tr("Partial load")),h(doc2,"span","",{},
tr`${to} will still need`),h(doc2,"div","",{},...short5.map(([r,n])=>h(doc2,"span","",{},h(doc2,"img","",{src:resArt(r),alt:RES_NAMES[r],title:RES_NAMES[r]}),full(n)))),ships!==null&&h(doc2,"span","",
{},none2?tr`${ships} has no transports for it.`:tr`${ships} has too few transports for more.`)||"")}if(el2.nextElementSibling!==before)before.before(el2)}remove(){this.el.remove()}};var OPEN_MS2=2e4;var FRESH_MS=300;var STOCK_MS=3e3;var BUSY_MS3=150;var LOOK_MS7=600;var SETTLE_MS3=500;var KEEP_MS2=8e3;var TRIES=5;var HAND=["input","click","keydown"];var whole3=v=>Math.max(0,Math.
floor(Number(v)||0));function read2(doc2){const el2=doc2.querySelector(PICKUP.form);if(!el2)return null;const rows2=(which,keyOf2)=>[...el2.querySelectorAll(which)].flatMap(row4=>{const input=row4.querySelector(
PICKUP.input);const key2=keyOf2(around(row4)[0]?.key??"");return input&&key2?[{key:key2,input,now:whole3(input.value)}]:[]});const top=around(el2)[0];let list5=null;if(top)for(const x of within(top)){
const p=propsOf(x);if(typeof x.type!=="string"&&Array.isArray(p.options)&&isFn(p.onChange)&&/^(planet|moon):\d+$/.test(String(p.value))){list5=p;break}}return{el:el2,to:list5&&String(list5.value),choose:list5&&
(v=>list5.onChange(v)),ships:rows2(PICKUP.ship,Number),res:rows2(PICKUP.res,k2=>BY_KEY2.get(k2)),foot:el2.querySelector(PICKUP.foot)}}var Pickup=class{win;doc;game;blocked;job=null;timer=null;note;constructor(win2,game,blocked){
this.win=win2;this.doc=win2.document;this.game=game;this.blocked=blocked;this.note=new LoadNote(win2.document)}start(b,fill3){this.end();this.job={...b,fill:fill3,since:Date.now(),pressed:null,el:null,
chose:false,plan:null,filledAt:0,setAt:0,tries:0,theirs:false};for(const e of HAND)this.doc.addEventListener(e,this.hand,true);this.soon(BUSY_MS3)}end(){this.job=null;for(const e of HAND)this.doc.removeEventListener(
e,this.hand,true);if(this.timer!==null)this.win.clearTimeout(this.timer);this.timer=null;this.note.remove()}soon(ms){if(this.timer!==null)this.win.clearTimeout(this.timer);this.timer=this.win.setTimeout(
()=>{this.timer=null;this.look()},ms)}hand=e=>{const{job}=this;if(!job||!e.isTrusted||!(e.target instanceof this.win.Element))return;if(!job.el)return e.type==="click"?this.end():void 0;if(!e.target.closest(
PICKUP.menu)&&(!job.el.contains(e.target)||!e.target.closest("input,button,select,[role=slider]")))return;if(e.type==="keydown"&&["Tab","Shift","Escape"].includes(e.key))return;job.theirs=true;if(!job.
plan)this.end()};look(){const{job}=this;if(!job)return;if(this.blocked())return this.end();const now2=Date.now();const f=read2(this.doc);if(!f){if(job.el||now2-job.since>OPEN_MS2)return this.end();if(!job.
pressed&&this.win.location.pathname===PICKUP.path)this.press(job);return this.soon(BUSY_MS3)}if(!job.pressed)return this.end();if(!job.el){job.el=f.el;job.since=now2}if(job.el!==f.el||!job.fill())return this.
end();const to=`planet:${job.to}`;if(f.to!==to){if(job.plan||job.chose||!f.choose)return now2-job.since>OPEN_MS2||job.plan||!f.choose?this.end():this.soon(BUSY_MS3);job.chose=true;job.since=now2;f.choose(
to);return this.soon(BUSY_MS3)}if(!job.plan){if(now2-job.since>OPEN_MS2)return this.end();if(!this.plan(job,f))return this.soon(BUSY_MS3);job.filledAt=now2}this.keep(job,f);if(this.job)this.soon(now2-
job.filledAt<KEEP_MS2?BUSY_MS3:LOOK_MS7)}press(job){const card2=[...this.doc.querySelectorAll(PICKUP.card)].find(c=>c.querySelector(PICKUP.name)?.textContent?.trim()===job.hubName.trim());const buttons=card2?.
querySelectorAll(PICKUP.buttons);if(buttons?.length!==2)return;job.pressed={balances:this.game.hubBalances};pressIt(buttons[0])}plan(job,f){const waited=Date.now()-job.since;const fleet3=this.game.fleetAt(
job.to);if(waited<FRESH_MS||!fleet3||fleet3.loading||this.game.hubBalances===job.pressed.balances&&waited<STOCK_MS)return false;const there=this.game.atHub(job.hub);const shown=new Set(f.ships.map(r=>r.
key));const ships=fleet3.transports.filter(t=>shown.has(t.id));if(!shown.size&&fleet3.transports.some(t=>t.available>0)&&waited<STOCK_MS)return false;const wanted4={};for(const r of RES){const n=Math.
min(job.need[r]??0,there[cargoKey(r)]??0);if(n>0)wanted4[cargoKey(r)]=Math.floor(n)}const fits=whatFits(ships,wanted4);job.plan={ships:shipsFor(ships,fits),cargo:new Map(RES.flatMap(r=>fits[cargoKey(r)]?
[[r,fits[cargoKey(r)]]]:[])),few:Object.entries(wanted4).some(([k2,n])=>(fits[k2]??0)<n)};return true}keep(job,f){const plan2=job.plan;const now2=Date.now();if(!job.theirs&&now2-job.filledAt<KEEP_MS2&&
now2-job.setAt>SETTLE_MS3){const ships=f.ships.filter(r=>r.now!==(plan2.ships.get(r.key)??0));const cargo=f.res.filter(r=>r.now!==(plan2.cargo.get(r.key)??0));const next=ships.length?ships.map(r=>[r.input,
plan2.ships.get(r.key)??0]):cargo.map(r=>[r.input,plan2.cargo.get(r.key)??0]);if(next.length&&job.tries<2*TRIES){job.tries++;job.setAt=ships.length?now2-SETTLE_MS3:now2;for(const[input,n]of next)typeIn(
input,String(n));return}}const short5=RES.flatMap(r=>{const n=(job.need[r]??0)-(f.res.find(x=>x.key===r)?.now??0);return n>0?[[r,n]]:[]});const settled=job.theirs||[...plan2.cargo].every(([r,n])=>f.res.
find(x=>x.key===r)?.now===n)||now2-job.filledAt>KEEP_MS2;if(!short5.length||!f.foot||!settled)return this.note.remove();this.note.show(f.foot,{short:short5,to:job.toName,ships:plan2.few&&f.ships.every(
r=>r.now===(plan2.ships.get(r.key)??0))?job.toName:null,none:f.res.every(r=>r.now===0)})}};var NAMES={mine:word("Mining"),xeno_dig:word("Xeno dig"),attack_moon:word("Moon Attack"),ai_scatter:word("Scattered"),attack_outpost:word("Outpost Attack"),attack_station:word("Station Attack"),attack_pirates:word(
"Raid on Pirates"),collect_moon:word("Moon Collection"),collect_station:word("Station Collection"),market_deliver:word("Hub Delivery"),market_pickup:word("Hub Pickup"),supply_station:word("Station Sup\
ply"),garrison_moon:word("Moon Garrison"),garrison_station:word("Station Garrison"),ally_help:word("Ally help")};function lost(list5,r,stock,now2){const cap=stock.cap[r];let s=stock;let over=0;for(const x of list5){
const n=x.cargo[r];if(!n)continue;const at3=x.at??now2;const holds=stockAt(s,r,at3);if(cap===void 0||holds===void 0)return 0;const fits=Math.min(n,Math.max(0,cap-holds));over+=n-fits;s={...s,asOf:Math.
max(s.asOf,at3),amount:{[r]:holds+fits}}}return over}function rowsOf2(list5,nameOf3,stock,now2,isOwn=()=>true){if(!list5?.length)return null;const all=totalOf(list5);const cols=RES.filter(r=>all[r]);const over={};
if(stock)for(const r of cols){const much=Math.floor(lost(list5,r,stock,now2));if(much>0)over[r]=much}const ref=x=>x.kind==="returning"||x.from?.kind!=="planet"?void 0:isOwn(x.from.id)?{id:x.from.id,own:true}:
{id:x.from.id,own:false,find:[nameOf3(x.from)]};return{lines:list5.map(x=>({id:x.id,what:tr(NAMES[x.type]??words(x.type)),from:x.kind==="returning"?tr("Returning"):x.from?nameOf3(x.from):x.hub??"",ships:x.
ships,back:x.kind!=="returning"?"":x.from?nameOf3(x.from):x.hub??"",at:x.at,cargo:x.cargo,...ref(x)?{planet:ref(x)}:{}})),cols,total:list5.length>1?all:null,over:Object.keys(over).length?over:null}}var STYLE9="nlc-load-style";var OPEN_MS3=2e4;var FRESH_MS2=300;var SETTLE_MS4=500;var BUSY_MS4=150;var LOOK_MS8=600;var REFITS=2;var Logistics=class{d;doc;on=false;job=null;timer=null;note;all;pickup;constructor(d){
this.d=d;this.doc=d.win.document;this.note=new LoadNote(this.doc);this.pickup=new Pickup(d.win,d.game,()=>d.blocked());this.all=new LoadAll(d.win,()=>this.end())}apply(on){if(on===this.on)return;this.
on=on;for(const e of["input","click"]){if(on)this.doc.addEventListener(e,this.hand,true);else this.doc.removeEventListener(e,this.hand,true)}if(on)addStyle(this.doc,STYLE9,LOAD_CSS);else{this.end();this.
all.stop();this.doc.getElementById(STYLE9)?.remove()}}stop(){this.apply(false)}get isOn(){return this.on}coming(planet){return inbound(this.d.hub.store.data("missions"),planet,this.d.hub.store.data(`s\
tock:planet:${planet}`)?.asOf)}panel(kind,id3){const{store}=this.d.hub;const stock=store.data(`stock:${kind}:${id3}`);return this.on?rowsOf2(inbound(store.data("missions"),id3,stock?.asOf,kind),p=>this.
nameOf(p),stock,this.d.hub.serverNow(),p=>this.isOwn(p)):null}isOwn(planet){return this.d.hub.store.data("activity")?.some(x=>x.id===planet)??true}nameOf(p){if(p.name)return p.name;const own=this.d.hub.
store.data("activity")??[];return(p.kind==="planet"?own:p.kind==="moon"?own.flatMap(x=>x.moons):[]).find(x=>x.id===p.id)?.name??""}bring(b){this.end();const cargo=Object.fromEntries(RES.flatMap(r=>b.need[r]?
[[cargoKey(r),b.need[r]]]:[]));if(!this.d.game.supply({sourcePlanetId:b.from,targetPlanetId:b.to,cargo}))return false;if(this.on){this.job={...b,cargo,since:Date.now(),el:null,ours:null,setAt:0,picked:null,
ships:false,refits:0,cut:new Set,loaded:false,fewShips:false};this.soon(BUSY_MS4)}return true}fromHub(b){this.end();this.pickup.start(b,()=>this.on)}check(){if(this.job)this.look();if(this.on&&!this.d.
blocked())this.all.check();else this.all.stop()}soon(ms){if(this.timer!==null)this.d.win.clearTimeout(this.timer);this.timer=this.d.win.setTimeout(()=>{this.timer=null;this.look()},ms)}end(){this.pickup.
end();this.job=null;if(this.timer!==null)this.d.win.clearTimeout(this.timer);this.timer=null;this.note.remove()}hand=e=>{const{job}=this;if(!job?.el||!e.isTrusted||!(e.target instanceof this.d.win.Element)||
!job.el.contains(e.target))return;const ships=!!e.target.closest(DELIVER2.ships);if(ships)job.ships=true;if(!job.ours&&(ships||e.target.closest(DELIVER2.grid)||e.target.closest(DELIVER2.apply)))this.end()};look(){
const{job}=this;if(!job)return;if(!this.on||this.d.blocked())return this.end();const f=readDeliver(this.doc);if(!f)return job.el||Date.now()-job.since>OPEN_MS3?this.end():this.soon(BUSY_MS4);if(!job.el){
job.el=f.el;job.since=Date.now()}if(job.el!==f.el||f.from!==job.from||f.to!==job.to)return this.end();if(!job.ours)this.start(job,f);else this.keep(job,f);if(this.job)this.soon(this.job.ours&&Date.now()-
this.job.setAt>4*SETTLE_MS4?LOOK_MS8:BUSY_MS4)}start(job,f){const waited=Date.now()-job.since;const fleet3=this.d.game.fleetAt(job.from);if([...f.fields.values()].some(x=>x.now>0)||waited>OPEN_MS3)return this.
end();if(waited<FRESH_MS2||fleet3?.loading)return;if(fleet3?.empty){job.fewShips=true;job.ours=new Map;job.setAt=Date.now();return this.tell(job,f)}if(!f.apply||f.apply.disabled)return;const there={};
for(const[r,x]of f.fields)if(job.need[r])there[cargoKey(r)]=Math.min(job.need[r],x.most);const fits=fleet3?whatFits(fleet3.transports,there,f.choice):there;job.fewShips=Object.entries(there).some(([k2,
n])=>fits[k2]<n);job.ours=new Map([...f.fields.keys()].flatMap(r=>fits[cargoKey(r)]?[[r,fits[cargoKey(r)]]]:[]));job.setAt=Date.now();if(!job.ours.size)return this.tell(job,f);for(const k2 of Object.keys(
job.cargo))delete job.cargo[k2];for(const[k2,n]of Object.entries(fits))if(n>0)job.cargo[k2]=n;pressIt(f.apply)}keep(job,f){const ours=job.ours;const settling=Date.now()-job.setAt<SETTLE_MS4;if(settling&&
[...ours].some(([r,n])=>f.fields.get(r)?.now!==n))return;if([...f.fields.values()].some(x=>x.now>0))job.loaded=true;else if(job.loaded||ours.size)return this.end();if(job.picked!==null){if(job.picked!==
f.picked)job.ships=true}else if(!settling)job.picked=f.picked;for(const[r,n]of[...ours])if(f.fields.get(r)?.now!==n)ours.delete(r);const next=new Map([...ours].map(([r,n])=>{const{most}=f.fields.get(r);
if(n<=most)return[r,n];const spare=job.cut.has(r)?Math.min(60*(n-most),Math.ceil(most/100)):0;job.cut.add(r);return[r,Math.max(0,most-spare)]}));if(f.room!==null&&!job.ships){const over=[...f.fields].
reduce((a,[r,x])=>a+(next.get(r)??x.now),0)-f.room;if(over>0){job.fewShips=true;const cut=less(Object.fromEntries(next),over);for(const r of next.keys())next.set(r,cut[r])}}const changed=[...next].filter(
([r,n])=>n<ours.get(r));for(const[r,n]of changed){ours.set(r,n);type(f.fields.get(r),n)}if(changed.length)job.setAt=Date.now();else if(!settling&&!job.ships&&f.fit&&f.room!==null&&job.cut.size&&job.refits<
REFITS){const least=Math.min(...(this.d.game.fleetAt(job.from)?.transports??[]).filter(t=>t.available>0&&t.capacity>0).map(t=>t.capacity));if(f.room-[...f.fields.values()].reduce((a,x)=>a+x.now,0)>=least){
job.refits++;job.picked=null;job.setAt=Date.now();f.fit();return}}this.tell(job,f,next)}tell(job,f,next){const{note}=this;const short5=RES.flatMap(r=>{const n=(job.need[r]??0)-(next?.get(r)??f.fields.
get(r)?.now??0);return n>0?[[r,n]]:[]});if(!short5.length||!f.send)return note.remove();note.show(f.send,{short:short5,to:job.toName,ships:job.fewShips&&!job.ships?job.fromName:null,none:[...f.fields].
every(([r,x])=>(next?.get(r)??x.now)===0)})}};var COVERED="data-nlc-covered";var Box=class extends Sheet{open;constructor(doc2,now2,open2){super(doc2,now2,[["in","section",BOX]]);this.open=open2}draw(c){this.at("in").setAttribute("aria-label",tr(
LABEL));this.part("in",c,()=>drawComing(this.doc,c,this.now(),(src,alt)=>this.img(src,alt),l=>this.planet(`from:${l.id}`,l.from,()=>this.open(l.planet))));this.placed(c.lines.map(l=>l.id).join());this.
tick()}};var Strip=class{d;doc;box=null;clock=null;constructor(d){this.d=d;this.doc=d.win.document}get wanted(){return this.d.logistics.isOn&&this.d.hub.player!==null&&(this.path()in HEROES||this.moon()!==
null)}path(){return this.d.win.location.pathname.replace(/\/$/,"")}moon(){return Number(this.path().match(/^\/moons\/(\d+)$/)?.[1])||null}check(){if(!this.wanted||this.d.blocked())return this.stop();const moon2=this.
moon();const{hub,game,logistics}=this.d;const own=moon2===null||!this.there(moon2)?null:this.one(MOON.list);const hero=moon2===null&&!this.d.taken()?this.one(HEROES[this.path()]):null;const planet=game.
planet()??hub.here;const c=own?logistics.panel("moon",moon2):hero&&planet!==null?logistics.panel("planet",planet):null;this.cover(own,!!own&&!!c&&this.covers(own,moon2,c));if(!c)return this.remove();this.
box??=new Box(this.doc,()=>hub.serverNow(),p=>void openPlanet(this.d.win,game,p,(text,bad)=>this.box?.tell(text,bad)));this.box.draw(c);const{root}=this.box;if(own&&own.previousElementSibling!==root)own.
before(root);if(hero&&hero.nextElementSibling!==root)hero.after(root);this.tick()}stop(){this.cover(null,false);this.remove()}one(selector){const all=this.doc.querySelectorAll(selector);return all.length===
1?all[0]:null}there(moon2){const pick2=this.doc.querySelector(MOON.pick);return!pick2||Number(pick2.value)===moon2}covers(own,moon2,c){const ours=new Set(c.lines.map(l=>l.id));const all=(this.d.hub.store.
data("missions")?.missions??[]).filter(m=>[m.from,m.to].some(p=>p?.kind==="moon"&&p.id===moon2));const loads=new Set(c.lines.map(l=>Object.values(l.cargo).sort((a,b)=>a-b).join()));const load=row4=>[...row4.
querySelectorAll(MOON.cargo)].map(e=>Number(e.textContent.replace(/\D/g,""))).sort((a,b)=>a-b).join();return all.every(m=>ours.has(m.id))&&[...own.querySelectorAll(MOON.row)].every(e=>loads.has(load(e)))}cover(own,on){
for(const e of this.doc.querySelectorAll(`[${COVERED}]`))if(e!==own||!on)e.removeAttribute(COVERED);if(own&&on&&!own.hasAttribute(COVERED))own.setAttribute(COVERED,"")}remove(){if(this.clock!==null)this.
d.win.clearTimeout(this.clock);this.clock=null;this.box?.remove();this.box=null}tick(){if(this.clock!==null)return;this.clock=this.d.win.setTimeout(()=>{this.clock=null;if(this.doc.visibilityState==="\
visible")this.check();else this.tick()},1e3)}};var tab=(key2,cls)=>`button.fleet-tab[data-fleet-tab="${key2}"] .unread-badge.${cls}`;var GAME_BADGES=[{id:"nav-fleet",where:word("Left menu"),label:word("Fleet"),selector:'a.sidebar-link[data-hint="n\
av:fleet"] .sidebar-badge:not(.nlc-b)'},{id:"nav-messages",where:word("Left menu"),label:word("Messages"),selector:'a.sidebar-link[data-hint="nav:messages"] .sidebar-badge:not(.nlc-b)'},{id:"fleet-tot\
al",where:word("Fleet page"),label:word("Total unread"),selector:".fleet-stat-chip.danger:has(+ .fleet-clear-unread-btn)"},{id:"tab-reports",where:word("Fleet tabs"),label:word("Reports"),selector:tab(
"reports","battle")},{id:"tab-spy",where:word("Fleet tabs"),label:word("Espionage"),selector:tab("espionage","spy")},{id:"tab-survey",where:word("Fleet tabs"),label:word("Surveys"),selector:tab("surve\
ys","survey")},{id:"tab-pirate",where:word("Fleet tabs"),label:word("Pirates"),selector:`${tab("pirates","pirate")}:not(.pirate-dot)`},{id:"tab-pirate-dot",where:word("Fleet tabs"),label:word("Pirates\
, dot"),selector:tab("pirates","pirate-dot")},{id:"tab-expedition",where:word("Fleet tabs"),label:word("Expeditions"),selector:tab("expeditions","expedition")},{id:"tab-wormhole",where:word("Fleet tab\
s"),label:word("Wormhole runs"),selector:tab("wormholes","wormhole")},{id:"tab-wormhole-new",where:word("Fleet tabs"),label:word("New wormholes"),selector:tab("wormholes","wormhole-detected")},{id:"ta\
b-genesis",where:word("Fleet tabs"),label:word("Genesis"),selector:tab("genesis","genesis")},{id:"tab-xeno",where:word("Fleet tabs"),label:word("Xeno"),selector:tab("xeno","xeno")},{id:"tab-debris",where:word(
"Fleet tabs"),label:word("Debris"),selector:tab("debris","debris")},{id:"msg-system",where:word("Messages"),label:word("System"),selector:".msg-tab-badge"},{id:"msg-mentor",where:word("Messages"),label:word(
"Mentor requests"),selector:".msg-tab-badge-mentor"},{id:"msg-talk",where:word("Messages"),label:word("Each conversation"),selector:".conv-badge"},{id:"ally-chat",where:word("Alliance tabs"),label:word(
"Chat"),selector:".alliance-tab-badge.chat"},{id:"ally-diplomacy",where:word("Alliance tabs"),label:word("Diplomacy"),selector:".alliance-tab-badge.diplomacy"},{id:"ally-assaults",where:word("Alliance\
 tabs"),label:word("Operations"),selector:".alliance-tab-badge.assaults"},{id:"chat",where:word("Chat"),label:word("Closed chat button"),selector:".chat-badge"},{id:"chat-launcher",where:word("Chat"),
label:word("Chat button, unread"),selector:".game-chat-launcher .game-chat-unread"},{id:"chat-channel",where:word("Chat"),label:word("Each channel"),selector:".chat-channel-badge"},{id:"invasion",where:word(
"Top bar"),label:word("Invasion event"),selector:".swarm-topbar-badge"}];var hideCss=shown=>GAME_BADGES.filter(b=>!shown.includes(b.id)).map(b=>`${b.selector}{display:none!important}`).join("\n");var AREAS='\
aside.sidebar,nav,header,[class*="tabs"],[class*="topbar"],[class*="chat"]';function unknownBadges(doc2){const out2=new Set;for(const e of doc2.querySelectorAll('[class*="badge"],[class*="unread"]')){
if(e.childElementCount||!/^\d{1,5}\+?$/.test(e.textContent?.trim()??""))continue;if(e.classList.contains("nlc-b")||!e.closest("a,button")||!e.closest(AREAS))continue;if(GAME_BADGES.some(b=>e.matches(b.
selector)))continue;out2.add(e.className.split(/\s+/).filter(Boolean).join(" "))}return[...out2]}var LINK=key2=>`aside.sidebar a.sidebar-link[data-hint="nav:${key2}"]`;var NAMES2={station:word("Station Operations")};var MenuBadges=class{doc;open;now;groups;board=null;extras=[];pop=null;closing=null;shownBy=new WeakMap;constructor(doc2,open2,now2,groups){
this.doc=doc2;this.open=open2;this.now=now2;this.groups=groups;doc2.addEventListener("keydown",this.onKey)}draw(board,extras){this.board=board;this.extras=extras;this.place()}place(){if(!this.board)return;
this.placeLinks();this.groups?.check();const at3=new Map;for(const[menu,shown]of this.board.menu){const host=this.host(menu);if(host)at3.set(host,[...at3.get(host)??[],...shown])}for(const[tab2,shown]of this.
board.tab){const host=this.doc.querySelector(`button.fleet-tab[data-fleet-tab="${tab2}"]`);if(host)at3.set(host,shown)}for(const b of this.doc.querySelectorAll(".nlc-b"))if(!b.parentElement||!at3.has(
b.parentElement)){if(this.pop?.owner===b)this.close();b.remove()}for(const[host,shown]of at3)this.badge(host,shown)}host(menu){const link2=this.link(menu);return link2&&(this.groups?.heading(link2)??link2)}link(menu){
if(menu==="station")return this.doc.querySelector(LINK("stationOperations"))??this.doc.querySelector(LINK("alliance"));return this.doc.querySelector(LINK(menu))??this.doc.querySelector(`a.nlc-link[dat\
a-nlc="${menu}"]`)}badge(host,shown){let b=host.querySelector(":scope > .nlc-b");if(!b){b=el(this.doc,"span","sidebar-badge amber nlc-b");b.setAttribute("role","button");b.tabIndex=0;const mine=b;b.addEventListener(
"mouseenter",()=>this.show(mine));b.addEventListener("mouseleave",()=>this.closeSoon());b.addEventListener("click",e=>{this.press(mine,e)});b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===
" ")this.press(mine,e);else if(e.key==="ArrowDown"){e.preventDefault();this.show(mine);this.pop?.box.querySelector("button")?.focus()}})}const n=String(shown.length);if(b.textContent!==n)b.textContent=
n;const grey=shown.every(s=>s.badge.grey);if(b.classList.contains("nlc-grey")!==grey)b.classList.toggle("nlc-grey",grey);const label2=host.querySelector(".sidebar-link-label")?.textContent??(host.matches(
".sidebar-section-label")?host.firstChild?.textContent:null)??(tr(NAMES2[shown[0].badge.menu]??"")||host.textContent?.replace(/\d+$/,"").trim())??"";const say=tr`${label2}: ${n} to look at`;if(b.getAttribute(
"aria-label")!==say)b.setAttribute("aria-label",say);const before=this.shownBy.get(b);this.shownBy.set(b,shown);if(b.parentElement!==host)host.append(b);if(this.pop?.owner===b&&!same(before,shown))this.
show(b)}press(b,e){const s=this.shownBy.get(b);if(!s){this.close();return}e.preventDefault();e.stopPropagation();this.close();if(s[0])this.open(linesOf(s)[0].go)}show(owner){const s=this.shownBy.get(owner);
if(!s||owner.closest(".fleet-tab"))return;if(this.closing){clearTimeout(this.closing);this.closing=null}this.pop?.box.remove();const box=el(this.doc,"div","nlc-pop");box.setAttribute("role","menu");for(const l of linesOf(
s))box.append(this.line(l));box.addEventListener("mouseenter",()=>{if(this.closing){clearTimeout(this.closing);this.closing=null}});box.addEventListener("mouseleave",()=>this.closeSoon());this.doc.body.
append(box);const next=box.children[ROWS2];if(next)box.style.maxHeight=`min(${next.getBoundingClientRect().top-box.getBoundingClientRect().top+1}px, calc(100vh - 16px))`;const at3=owner.getBoundingClientRect();
const size=box.getBoundingClientRect();const w=this.doc.documentElement.clientWidth;const h2=this.doc.documentElement.clientHeight;const beside=at3.right+8+size.width<=w-8;box.style.left=`${Math.max(8,
beside?at3.right+8:Math.min(at3.left,w-size.width-8))}px`;box.style.top=`${Math.max(8,Math.min(beside?at3.top:at3.bottom+6,h2-size.height-8))}px`;this.pop={box,owner}}line(l){const b=el(this.doc,"butt\
on");b.type="button";b.setAttribute("role","menuitem");b.append(el(this.doc,"span","",l.text));const left=l.until!=null?timeLeft(l.until-this.now()):"";const extra=[l.count>1?String(l.count):"",left].
filter(Boolean).join(" · ");if(extra)b.append(el(this.doc,"em","",extra));b.addEventListener("click",()=>{this.close();this.open(l.go)});return b}closeSoon(){if(this.closing)clearTimeout(this.closing);
this.closing=setTimeout(()=>this.close(),250)}close(){if(this.closing)clearTimeout(this.closing);this.closing=null;this.pop?.box.remove();this.pop=null}onKey=e=>{if(!this.pop)return;if(e.key==="Escape"){
this.pop.owner.focus();this.close();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;const all=[...this.pop.box.querySelectorAll("button")];const i=all.indexOf(this.doc.activeElement);if(i<0)return;
e.preventDefault();all[(i+(e.key==="ArrowDown"?1:all.length-1))%all.length].focus()};placeLinks(){const wanted4=new Set(this.extras.map(x=>x.menu));for(const a of this.doc.querySelectorAll("a.nlc-link"))
if(!wanted4.has(a.dataset.nlc))a.remove();if(!wanted4.has("help"))for(const a of this.doc.querySelectorAll("[data-nlc-was]"))this.dim(a,false);for(const x of this.extras){const next=x.above?this.doc.querySelector(
LINK(x.above)):null;const section2=(next??this.doc.querySelector(LINK("mining")))?.closest(".sidebar-section");if(!section2||x.above&&!next)continue;let a=section2.querySelector(`a.nlc-link[data-nlc="${x.
menu}"]`);if(!a){a=el(this.doc,"a","sidebar-link nlc-link");a.dataset.nlc=x.menu;const icon=el(this.doc,"span",`sidebar-link-icon ${x.shape?"nlc-shape":"sidebar-link-art"}`);icon.style.setProperty(x.shape?
"--nlc-shape":"background-image",`url(${x.icon})`);icon.setAttribute("aria-hidden","true");a.append(icon,el(this.doc,"span","sidebar-link-label",x.label));a.addEventListener("click",e=>{if(e.ctrlKey||
e.metaKey||e.shiftKey||e.button)return;e.preventDefault();const now2=this.extras.find(y=>y.menu===x.menu);if(now2)this.open(now2.go)})}const label2=a.querySelector(".sidebar-link-label");if(label2.textContent!==
x.label)label2.textContent=x.label;if(next?next.previousElementSibling!==a:a.parentElement!==section2){if(next)next.before(a);else section2.append(a)}if(a.getAttribute("href")!==x.go.path)a.setAttribute(
"href",x.go.path);const here=x.here();if(a.classList.contains("active")!==here)a.classList.toggle("active",here);if(next)this.dim(next,here)}}dim(a,on){if(on&&a.classList.contains("active")){a.classList.
remove("active");a.dataset.nlcWas="1"}else if(!on&&a.dataset.nlcWas){delete a.dataset.nlcWas;if(this.doc.location.pathname===a.getAttribute("href"))a.classList.add("active")}}remove(){this.close();for(const a of this.
doc.querySelectorAll("[data-nlc-was]"))this.dim(a,false);this.doc.removeEventListener("keydown",this.onKey);for(const e of this.doc.querySelectorAll(".nlc-b,.nlc-link"))e.remove();this.board=null}};var ROWS2=20;
var same=(a,b)=>!!a&&a.length===b.length&&a.every((x,i)=>x.badge.id===b[i].badge.id&&x.cause.id===b[i].cause.id&&x.cause.text===b[i].cause.text);function timeLeft(ms){if(ms<=0)return"";const m=Math.max(
1,Math.round(ms/6e4));if(m<60)return tr`${m}m left`;const h2=Math.floor(m/60);return h2<48?tr`${h2}h ${m%60}m left`:tr`${Math.floor(h2/24)}d ${h2%24}h left`}var MODULES=[{id:"badges",name:word("Badges")},{id:"tables",name:word("Planet tables")},{id:"allyHelp",name:word("Ally Help")},{id:"templates",name:word("Templates")},{id:"pve",name:word("PVE")},{id:"\
logistics",name:word("Logistics")},{id:"general",name:word("General")}];var GUIDE={badges:{what:"Badges are the numbers on the left menu and the Fleet tabs. Each one counts things waiting for you, such as an empty build queue or full storage.",toSettings:"Badge settings",
toGuide:"How badges work",parts:[{title:"How to use them",points:["Hover over a badge on the left menu to see what it counted. Click a line to go there. The page scrolls to the report, artifacts or st\
orage it means.","Click the badge to go straight to the first one, or for Messages to the newest unread one.","Choose which badges you see in Companion settings, or turn them all off.","To pick which \
messages get a badge, open Messages in the badge settings. For artifacts, flagship modules and crew you choose the lowest tier. At first those three show only Legendary, and routine kinds are off. A m\
essage without a badge makes no sound either. It still arrives and stays unread.","If you mute a planet or moon in the game’s own planet list, its build or shipyard badge is hidden here too.","In th\
at list, an icon shows when a build queue, shipyard or lab is idle. A flask is the lab. On a planet with two shipyards, P is the Planetary Shipyard and O the Orbital Shipyard.","Overview, Buildings, R\
esearch and Shipyard have the same icons on the right of the header, for the planet you’re on. They show only while their badge is on in settings. Mute one there and it’s muted everywhere.","Click\
 an icon to hide only that badge on that planet, for 24 hours, 3 days, 7 days or for good. The icon is then struck through. Click it again to change that.","To get a badge for idle mining ships, enter\
 a number in settings. It shows when more than that many are idle."]},{title:"What they change",points:["The game’s own count badges are hidden. You can turn any of them back on in settings.","Some \
Fleet tab badges count things you could do, such as pirate camps to attack. The Fleet number in the menu leaves those out.","Moons, Outposts and Leader get links in the left menu once you have them, a\
s long as one of their badges is on.","Badges never build, send or buy anything."]},{title:"Good to know",points:["With about 40 planets and moons or more, some badges can take an hour or longer to ap\
pear the first time.","Without Command Center, a few badges don’t work. Settings shows which."]}]},tables:{what:"Planet tables show Buildings, Research and Shipyard as a list, grouped by type.",toSettings:"\
Table settings",toGuide:"How planet tables work",parts:[{title:"How to use them",points:["Click a section heading to open or close it. It stays that way on every planet.","Click a column heading to so\
rt. A third click brings back the game’s order. Each page remembers its sorting.","A cost in red is more than the planet holds. Hover over it to see how much more you need.","Bring missing, or Bring\
 in the Shipyard, asks which planet or Market hub to bring it from and opens the page to send it. With Logistics on, the cargo and ships are filled in.","Hide moves a row to the Hidden section at the \
bottom. A building is hidden on that planet only.","Damaged buildings you can repair are at the top, even if you hid them.","Search looks in every type. It finds names, descriptions and effects, and i\
n Research also what something unlocks. In the Shipyard it finds ship names only.","The boxes above the list filter it, and each page remembers them. Hover over one to see what it does.","Click a row \
to see every effect and what is still needed, with links to the game’s page for it.","With Command Center, an opened research has a button to add it to your plan or take it off."]},{title:"Artifacts",
points:["The Artifacts tab of Research lists every artifact you have, with what it costs to activate. Copies of the same one on the same planet share a row. Cards brings back the game’s page.","Clic\
k an artifact to see what transcending it takes, or to transfer or discard it.","Deliver sends one to a Market hub with a Probe, and remembers the hub you chose. It’s green when you have already trans\
cended that effect, so the artifact is spare.","Transcend asks first, and names the artifacts it will use. The game uses the weakest matching ones.","Mark for recycling puts a number on each row. Thes\
e are the game’s own marks, so they also count on the Recycling tab.","Resource packs have a tab of their own."]},{title:"What the numbers mean",points:["ROI is how many days it takes the extra outp\
ut to pay for the upgrade, at the resource values in settings.","RSS per energy is what an energy building costs for each unit of energy it adds.","Green marks the lowest ROI you can choose, and the l\
owest RSS per energy.","All clock times are server time."]},{title:"Good to know",points:["While the Research Lab or a shipyard is upgrading, the game takes no new research or ships there, so those bu\
ttons are grey. Maintain still works.","If a ship order needs more crew than you have free, you choose which buildings give up workers.","Each click does what the game’s own button does, once.","Dem\
olish and Dismantle ask you first. Cancel asks only when you don’t get everything back.","Demolish all levels, Plan and Add to plan need Command Center."]}]},allyHelp:{what:"Ally Help is one page fo\
r asking your alliance for help with buildings and research, and for helping them with theirs. It’s in the left menu, above Alliance.",toSettings:"Ally Help settings",toGuide:"How Ally Help works",parts:[
{title:"How to use it",points:["Ask for help sends one request to your alliance. Ask for all does that for every job whose button isn’t grey, one a second, and stops if the game refuses one.","Send \
help sends a brigade by shuttle. Hover over the flight time to see the hydrogen it needs and the planet it leaves from.","Click a planet’s name to open it. Yours opens on Buildings or Research, an all\
y’s in the galaxy view.","If more than one planet has shuttles, Send from lets you choose which one to use.","When you start research, or a building on a planet that wasn’t building, a small window \
beside your click offers to ask for help. You can turn it off in settings."]},{title:"Good to know",points:["The job that saves the most time comes first in each section. Click a heading to sort by it\
. Your filter, sorting and closed sections are remembered.","“Up to” is a fifth of the full time, the most we have seen help take off.","Ask for help is grey when help would save less than 10 minu\
tes. You can change that in settings. The small window has no such limit.","Send help is grey when the job finishes before your shuttle gets there.","You can only send help after you research Experien\
ce Exchange. Asking doesn’t need it.","The game’s own list is still there: open Alliance, then Help requests."]}]},templates:{what:"Templates are fleets you save once and use again. Each is for on\
e exact target, such as Ambush 2, and shows up when you send a fleet there. The Templates tab on the Fleet page lists them all.",toSettings:"Template settings",toGuide:"How templates work",parts:[{title:"\
How to use them",points:["Open a send window and the template you last used for that target is filled in. Click another one to switch. You can turn this off in settings; the PVE launch bar still fills\
 in what you choose there.","Change the ships or carriers there, then click Save to update the template, or Save as new for a second one.","On the Templates tab, click a row to change it. New template\
 starts an empty one.","Bring in templates copies the ones you saved in the game or in version 0.5 of the Companion. The originals stay as they are."]},{title:"Mining",points:["A mining template is a \
whole fleet or an escort. For an escort, you choose the mining ships in the window and the rest follows.","In an escort, each ship is counted per mining ship, rounded up, or in total."]},{title:"Good \
to know",points:["If the planet doesn’t have every ship, you get what is there and see what is missing.","Templates never send a fleet. You press the button that does.","There are none for Deliver, \
Swarm hives, the Pirate King or temporary events. The game’s own stay in those windows.","They are saved in this browser, for each player and server."]}]},pve:{what:"PVE puts a launch bar at the top\
 of six Fleet tabs: Genesis, Xenoarchaeology, Expeditions, Patrol, Wormholes and Pirates. It shows what you’re about to send and how many are out. It also lists belts to mine or move an outpost to, an\
d systems to survey.",toSettings:"PVE settings",toGuide:"How PVE works",parts:[{title:"Expeditions and Patrol",points:["Choose the zone, depth, mode and hours with the game’s own buttons. They’re the \
same the next time you open the tab.","Choose the planet and template in the bar, then press Launch. The template is filled in again for the next one.","On Expeditions, tick Leader to send your leader\
 along, if they’re on that planet. You tick it again for each launch.","These fleets leave from the planet on screen. Opening the tab, or choosing a planet in the bar, switches the whole game to tha\
t planet.","When the planet is short of ships for your template, Launch changes to Launch anyway. Press it again to send what is there.","Launch is off when the game can’t send the fleet, and the bar \
says why."]},{title:"When a fleet leaves",points:["After a launch with one of our buttons, a green message at the bottom says the fleet is on its way. If the game refuses, it’s red and gives the reaso\
n. Relocate, surveys and mining from our tables, and Send help count as launches too.","You also hear the game’s launch sound, unless the game is muted or Fleet sounds is at 0.","Our launch buttons \
are off until the game answers, so a double click sends one fleet. Without an answer they come back after half a minute, and the message says so."]},{title:"Genesis, Wormholes and Pirates",points:["Ea\
ch row has its own planet and template. Nearest is the closest planet that has all the ships of the template, or if none does, some of them.","Nearest knows the ships on your other planets once their \
counts are loaded, which needs Command Center. Otherwise it goes by distance alone.","Launch from in the bar is for every row on the tab. Change a row’s planet to make an exception for this visit.",
"Attack or Enter opens the game’s window with both filled in. You send it from there.","A Genesis attack also gets the retreat setting you last chose. Check it before you send."]},{title:"Xenoarchae\
ology",points:["Send dig opens the game’s window with your planet, your template, and Careful or Fast as you last chose it."]},{title:"Relocate an outpost",points:["Relocate on the Outposts page ope\
ns a list of the 10 nearest full belts in Dead Space. It starts with what the outpost mines, and Resource switches to another kind.","Relocate in a row sends the outpost there at once, without asking \
first. A move can’t be cancelled.","The hydrogen comes from the outpost itself. If it holds too little, the cost is red and the button is off.","Belts with a quest, an eruption or a fleet or outpost\
 of yours aren’t listed, nor is one you sent an outpost to in the last 6 hours. For any other belt, type its field ID in the last row.","The game doesn’t say which belts other players’ outposts are \
on. If it refuses a belt, its answer is in the row."]},{title:"Launch surveys",points:["The table at the foot of the Surveys tab lists the 10 nearest systems you can survey. Distances are from the sur\
vey planet, which you choose above it.","Survey sends 1 Probe there at once, without your leader. The row leaves and the next system moves up.","Systems aren’t listed for 4 hours after a survey, while\
 a survey of yours is on its way, or before you have fully explored them.","Survey is off when the planet has no Probes or no fleet slot is free. Hover over it to see why."]},{title:"Launch mining",points:[
"The table on Mining, under Missions, lists the 10 nearest belts of one resource. Choose the resource, the launch planet and your mining template above it.","You can list belts in one kind of space on\
ly, or set the least richness and the least percent left.","Each row shows how many mining ships empty that belt. The number is amber when the planet has too few ships or escorts, and the hover says w\
hich. A row plans at least 20, unless the template is for a whole fleet. With fewer, the launch window says why that’s risky, and you can still send the fleet. You can change that minimum or turn it o\
ff in PVE settings.","Click Excavator to mine with Excavators instead. Ships that can’t mine the resource are gray.","Launch opens a window with the fleet filled in. Change any number, tick the lead\
er if they should come along, then press Send fleet.","Templates that follow the mining ships keep their ratio of escorts. A template for a whole fleet sends its own numbers. No escort sends the minin\
g ships and 1 Excavator.","A large fleet mines slower, and Efficiency loss shows by how much. The fleet still brings home the same amount.","The retreat setting and the Galactic Highway are as you las\
t chose them in the game’s own mining window.","Belts with a fleet or outpost of yours, or reserved for a quest or an alliance, aren’t listed."]}]},logistics:{what:"Logistics helps you move resour\
ces between your planets.",toSettings:"Logistics settings",toGuide:"How Logistics works",parts:[{title:"Bring missing",points:["In the planet tables, click Bring missing and pick a planet. The Dispatc\
h page opens with the cargo and transports filled in. Check them, then press Dispatch Fleet yourself.","Market hubs where you have some of it are listed below your planets. Pick one and the game’s Pic\
kup window opens with the amounts and this planet’s transports filled in. Check them, then press Pick Up yourself.","It never loads more than the planet or hub has or the transports can carry. From \
a planet, it leaves the hydrogen the flight needs. A hub pickup burns hydrogen of the planet it is for, and that isn’t added.","If that doesn’t cover everything, Partial load shows what will still b\
e missing.","Change any number you like. It won’t be filled in again."]},{title:"Load all",points:["On Fleet, under Dispatch, a delivery or transfer has a Load all button above its resources. It loa\
ds 100% of every resource there.","Once you pick ships, the hydrogen the flight needs stays behind.","It picks no ships and doesn’t check their room. Fit transports to cargo picks them, and the game w\
arns when they can’t carry it all."]},{title:"Resources on their way",points:["Buildings, Research, Shipyard and your moons’ pages list the fleets bringing resources there, the next to land first. T\
he list is hidden when nothing is coming.","It shows transfers, deliveries, hub pickups and loaded fleets coming home. A hub pickup is there from the moment it leaves, with the time it is back. Fleets\
 still mining or exploring aren’t in it, because their cargo can change.","Over storage, in red, is what won’t fit once everything has landed.","Hover over an amount for the exact number, over a c\
ountdown for the landing time, or over a mission for its number of ships."]},{title:"Already on its way",points:["Bring missing counts deliveries, transfers, hub pickups and loaded fleets coming home \
as if they had landed, and brings only the rest.","When everything is already coming, the button says On its way. Hover over it to see when the last of it lands."]}]},general:{what:"General holds smal\
l tools that work on every page: your fleet slots, your to-do list, a left menu that fits and a switch for a calmer look.",toSettings:"General settings",toGuide:"How General works",parts:[{title:"Flee\
t slots",points:["The top bar shows how many fleet slots you use and how many you have, such as 7/12. It turns yellow when all are in use, and counts down to the next free one in minutes and seconds.",
"Fleets on their way home still count. Patrols, logistics routes and moves of the Command Vessel don’t."]},{title:"Left menu",points:["Click a heading in the left menu, such as Social, to close that\
 group. Click it again to open it.","A closed group shows its badges on the heading.","The links at the bottom are icons. Hover over one to see its name.","The puzzle piece opens this guide and the se\
ttings.","On a phone or in a narrow window you get the game’s own menu."]},{title:"To-do list",points:["Click TO DO on the right edge of the page to open your list. Click anywhere else to close it.",
"Type a task and press Enter. New ones go on top.","Tick a task when it’s done. Undo brings back the last one you ticked, for up to 24 hours.","Click a task’s text to change it."]},{title:"Tone do\
wn the UI",points:["Turn this on in General settings if the game looks too busy for you. It’s off until you do.","The left menu gets plain line icons.","Fleets, reports and System messages lose the \
picture at the front of the row. A player’s own picture on a message stays.","These pictures go too: the large mission on Overview, the ship on the Flagship button, the Construction queue, and the c\
hoices in Patrol and Expeditions.","The pictures of your outposts on Mining get smaller.","Icons that only repeat the words next to them go. Icons without words stay.","Colors, text and backgrounds st\
ay as they are."]},{title:"Good to know",points:["Something wrong? Press Report a problem at the top of Companion settings.","The Companion follows the language you choose in the game. We have English\
 and French so far, and any other language shows English.","If the game ever warns about unsupported automation, the whole Companion stops at once and says so. It stays off until you turn it on again \
at the top of Companion settings.","Only you see your to-do list. It’s saved in this browser, for each player and server.","With General off, the slots and the list are hidden, and the left menu and\
 the look are the game’s own. Your tasks and choices are kept."]}]}};var BADGE_HELP={"station-attack":"A station attack alarm is running.",storage:"At least one resource on the planet has reached it\
s storage limit.","build-idle":"The planet’s build queue is empty.",repairs:"A building is damaged and you can repair it now. An upgrade blocks most repairs, but not of defenses or raid damage.",energy:"\
The planet uses more energy than it makes, and nothing in the build queue covers the gap.","research-idle":"The planet’s lab isn’t researching anything and could start something. Being short of resour\
ces doesn’t hide it.",artifacts:"You have room to activate another artifact, and one on a planet to use.",study:"You have an unidentified artifact that isn’t on its way somewhere, and a free study s\
lot.",trader:"You can summon the trader.","yard-idle":"A shipyard on the planet has an empty queue and isn’t being upgraded. The Planetary and the Orbital Shipyard count separately.","ship-repairs":"\
Damaged ships on a planet or moon can be repaired there now. Mining Vessels and Ice Drills count under maintenance instead.","ship-maintenance":"Mining Vessels or Ice Drills on a planet or moon are da\
maged.",reports:"Routine reports are left out, such as a mining, survey or pirate trip that went well. Expedition and wormhole reports aren’t counted.",wormhole:"A wormhole run needs your decision.",
contracts:"A finished contract is ready to claim.",genesis:"A Genesis base is open and no attack on it is under way.","genesis-reports":"A report has arrived since you last opened the Genesis tab.","g\
enesis-core":"A Core signal was found, or a Core run needs your decision.",xeno:"You have unread Xeno reports.",dig:"A dig site is open and you haven’t started digging.","expedition-slot":"You have \
fewer than two expeditions running, and the research to send one.","patrol-slot":"You can send another patrol.",routes:"A logistics route is switched off. A click shows your paused routes.",camps:"Non\
e of your fleets is on a mission to the camp.",wormholes:"The wormhole is open and you have no fleet or run there.",surveys:"A survey found something and none of your fleets is on a mission to it.",debris:"\
You can collect debris, and none of your fleets is on a mission to it. This badge is grey.","idle-mining":"More ships of one type are idle than the number you set. No number means no badge.","moon-bui\
ld":"The moon’s build queue is empty.","moon-yard":"The moon’s dockyard has an empty queue and isn’t being upgraded.","moon-storage":"At least one resource on the moon has reached its storage li\
mit.","moon-energy":"The moon uses more energy than it makes, and nothing in the build queue covers the gap.","help-ask":"A building or research is running, you haven’t asked for help with it, and its\
 Ask for help button isn’t grey.","help-allies":"Allies are asking for help, and your shuttle would get there in time. With no shuttle free, everyone who still needs help counts.",relocate:"The outp\
ost is drifting, or its asteroid field has run out. An outpost under construction can’t move yet.","outpost-storage":"At least one resource at the outpost has reached its storage limit, and the outp\
ost isn’t moving.",perks:"You have perk points to spend.",crew:"Your leader is ready, and you have spare crew that fits an empty slot.","leader-idle":"Your leader is ready, has no mission and is bel\
ow the level limit.",messages:"You have unread messages from players or the game, of the types you chose."};var MENUS=[["station",word("Station Operations")],["overview",word("Overview")],["buildings",word("Buildings")],["research",word("Research")],["shipyard",word("Shipyard")],["logistics",word("Logistics")],
["fleet",word("Fleet")],["moons",word("Moons")],["outposts",word("Outposts")],["leader",word("Leader")],["help",word("Ally Help")],["messages",word("Messages")]];var Panel=class{doc;d;dialog;constructor(doc2,d){
this.doc=doc2;this.d=d;this.dialog=new Dialog(doc2,()=>tr("Companion settings"),false,()=>tr`Version ${d.version}`);this.dialog.beside=()=>{try{return[this.outs()]}catch(e){console.warn("[Nexus Legacy\
 Companion]",e);return[]}}}outs(){const{d,doc:doc2}=this;const report=this.out(tr("Report a problem"),d.problem());for(const press2 of["click","auxclick"])report.addEventListener(press2,()=>{report.href=
d.problem()});const out2=el(doc2,"div","nlc-outs");const notes=this.out(tr("What’s new"),d.notes);notes.addEventListener("click",()=>d.read());out2.append(notes,report);return out2}out(text,to){const a=el(
this.doc,"a","nlc-btn",text);a.href=to;a.target="_blank";a.rel="noreferrer";return a}shown=new Set;open(at3){if(!this.dialog.isOpen)this.shown.clear();if(at3)this.shown.add(at3);this.dialog.open(box=>{
this.fill(box);if(at3)box.querySelector(`[data-module="${at3}"]`)?.scrollIntoView()})}check(){this.told?.()}told;refresh(){this.dialog.refresh(box=>this.fill(box))}fill(box){box.append(this.whole());if(beta())
box.append(el(this.doc,"p","nlc-warn nlc-beta",beta(true)));if(this.d.power.running){try{this.modules(box)}catch(e){console.warn("[Nexus Legacy Companion]",e);box.append(el(this.doc,"p","nlc-warn",tr(
"The module settings can’t be shown.")))}}if(this.d.power.running)box.append(el(this.doc,"p","",tr("Settings are saved for each player and server.")))}whole(){const{power}=this.d;const bar=el(this.doc,
"div","nlc-all");const says=el(this.doc,"div");const state=el(this.doc,"small");state.setAttribute("role","status");power.says().forEach((line,i)=>state.append(...i?[el(this.doc,"br")]:[],line));says.
append(el(this.doc,"h3","",tr("Companion")),state);if(power.warning){const copy=el(this.doc,"button","nlc-btn nlc-copy",tr("Copy details"));copy.type="button";copy.title=tr("Copies what the Companion \
sent in the hour before, for finding the cause");const done=said3=>{copy.textContent=said3};const text=this.d.report();copy.addEventListener("click",()=>{if(!text)return done(tr("No details were saved"));
void Promise.resolve().then(()=>this.doc.defaultView.navigator.clipboard.writeText(text)).then(()=>done(tr("Copied")),()=>done(tr("Couldn’t copy")))});says.append(copy)}bar.append(this.toggle(tr("Co\
mpanion"),power.on,on=>power.set(on)),says);return bar}modules(box){const{settings}=this.d;const warn=el(this.doc,"p","nlc-warn");warn.setAttribute("role","status");const tell=()=>{const late=this.d.heldUntil();
const says=settings.problem||this.d.tableProblem()==="full"?tr("Your browser’s storage for this site is full, so changes last only until you close or reload this page."):this.d.tableProblem()?tr("Yo\
u have more planets and moons than the Companion can save, so it reads some of them again after a reload."):late!==null?tr`The Companion has reached its limit of reads for this hour. Badges can be late until ${new Date(
late).toISOString().slice(11,16)} UTC.`:"";if(says!==warn.textContent)warn.textContent=says;warn.hidden=!says};tell();this.told=()=>{if(warn.isConnected)tell()};box.append(warn);for(const m of MODULES)
box.append(this.module(m.id,tr(m.name),this.sections[m.id](tell),tell))}sections={badges:tell=>this.badges(tell),tables:tell=>this.tables(tell),allyHelp:tell=>this.allyHelp(tell),templates:tell=>this.
templates(tell),pve:tell=>this.pve(tell),logistics:()=>this.logistics(),general:tell=>this.general(tell)};module(id3,name,body,tell){const{settings}=this.d;const s=el(this.doc,"section","nlc-card");s.
dataset.module=id3;const how=el(this.doc,"button","nlc-btn",tr(GUIDE[id3].toGuide));how.type="button";how.addEventListener("click",()=>{this.dialog.close();this.d.openGuide(id3)});const bar=el(this.doc,
"div","nlc-bar");const says=el(this.doc,"div");const state=el(this.doc,"small");const title=el(this.doc,"h3");const fold=el(this.doc,"button","nlc-fold",name);fold.type="button";title.append(fold);says.
append(title,state);const show=on=>{body.hidden=!on;state.textContent=on?tr("Module is on"):tr("Module is off. Your choices are kept for when you turn it on again.")};bar.append(this.toggle(tr`${name} module`,
settings.isModuleOn(id3),on=>{settings.change(d=>{d.modulesOff=on?d.modulesOff.filter(x=>x!==id3):[...new Set([...d.modulesOff,id3])]});show(on);tell()}),says);show(settings.isModuleOn(id3));const inside2=el(
this.doc,"div","nlc-in");inside2.append(how,body);const lay=open2=>{inside2.hidden=!open2;fold.setAttribute("aria-expanded",String(open2))};lay(this.shown.has(id3));fold.addEventListener("click",()=>{
const open2=!!inside2.hidden;if(open2)this.shown.add(id3);else this.shown.delete(id3);lay(open2)});s.append(bar,inside2);return s}part(name,inside2,level="h4"){const s=el(this.doc,"section","nlc-part");
const head=el(this.doc,level);const fold=el(this.doc,"button","nlc-fold",name);fold.type="button";head.append(fold);const body=el(this.doc,"div");body.append(...inside2);const key2=`${level}:${name}`;
const lay=open2=>{body.hidden=!open2;fold.setAttribute("aria-expanded",String(open2))};lay(this.shown.has(key2));fold.addEventListener("click",()=>{const open2=!!body.hidden;if(open2)this.shown.add(key2);else
this.shown.delete(key2);lay(open2)});s.append(head,body);return s}groups(list5){const box=el(this.doc,"div","nlc-list");for(const[name,rows2]of list5){const s=el(this.doc,"section");s.append(el(this.doc,
"h5","",name),...rows2);box.append(s)}return box}badges(tell){const{settings}=this.d;const box=el(this.doc,"div");const noBadge=el(this.doc,"p","nlc-warn",tr("Unread messages is off under Our Badges, \
so none of these show."));const isOff=()=>{noBadge.hidden=settings.isOn("messages")};isOff();const ours=this.groups(MENUS.map(([menu,name])=>[tr(name),BADGES.filter(b=>b.menu===menu).map(b=>this.row(tr(
b.label),b.tabOnly?tr("On its Fleet tab only"):this.d.trouble(b.id),this.toggle(tr(b.label),settings.isOn(b.id),on=>{settings.change(s=>{s.off=on?s.off.filter(x=>x!==b.id):[...new Set([...s.off,b.id])]});
isOff();tell()})))]));const mining=el(this.doc,"div","nlc-list");for(const[key2,english2]of MINING_SHIPS){const name=tr(english2);const i=el(this.doc,"input","nlc-num");i.type="number";i.min="0";i.step=
"1";i.inputMode="numeric";i.setAttribute("aria-label",tr`${name}: badge when more than this many are idle`);i.value=settings.data.idle[key2]===void 0?"":String(settings.data.idle[key2]);i.addEventListener(
"input",()=>{const n=i.value.trim()===""?void 0:Math.floor(Number(i.value));if(n!==void 0&&(!Number.isFinite(n)||n<0))return;settings.change(s=>{if(n===void 0)delete s.idle[key2];else s.idle[key2]=n});
tell()});mining.append(this.row(name,"",i))}const places2=[...new Set(GAME_BADGES.map(b=>b.where))];const game=this.groups(places2.map(where=>[tr(where),GAME_BADGES.filter(b=>b.where===where).map(b=>this.
row(tr(b.label),"",this.toggle(`${tr(where)}, ${tr(b.label)}`,settings.data.game.includes(b.id),on=>{settings.change(s=>{s.game=on?[...new Set([...s.game,b.id])]:s.game.filter(x=>x!==b.id)});tell()})))]));
const fresh=this.d.unknown();box.append(this.part(tr("Our Badges"),[ours]),this.part(tr("Idle Mining Ships"),[el(this.doc,"p","",`${tr("Shows a badge on Mining when more than this many are idle. Leave\
 a box empty for no badge.")}${this.d.trouble("idle-mining")?` ${this.d.trouble("idle-mining")}`:""}`),mining]),this.part(tr("The Game’s Own Badges"),[el(this.doc,"p","",tr("Hidden until you turn on\
e on. New ones the game adds always show.")),game,...fresh.length?[el(this.doc,"p","",tr`New game badges found on this page, not on our list yet: ${fresh.join(", ")}`)]:[]]),this.part(tr("Messages"),[
noBadge,...this.messages(tell)]));return box}messages(tell){const{settings}=this.d;const change=fn=>{settings.change(s=>fn(s.messages));tell()};const tiers=TIERED.map(({id:id3,label:english2})=>{const label2=tr(
english2);const pick2=el(this.doc,"select","nlc-pick");pick2.setAttribute("aria-label",tr`${label2}: lowest tier with a badge`);TIER_NAMES.forEach((name,i)=>pick2.append(new Option(i===0?tr("All"):i===
TIER_NAMES.length-1?tr`${tr(name)} only`:tr`${tr(name)} or higher`,String(i))));pick2.value=String(settings.data.messages.from[id3]??0);pick2.addEventListener("change",()=>change(c=>{if(Number(pick2.value))
c.from[id3]=Number(pick2.value);else delete c.from[id3]}));return this.row(label2,"",pick2)});const list5=rows2=>{const l=el(this.doc,"div","nlc-list");l.append(...rows2);return l};return[this.part(tr(
"Lowest tier that gets a badge"),[list5(tiers)],"h5"),...KINDS.map(([name,kinds2])=>this.part(tr(name),[list5(kinds2.map(({id:id3,label:label2})=>this.row(tr(label2),"",this.toggle(tr(label2),!settings.
data.messages.off.includes(id3),on=>change(c=>{c.off=on?c.off.filter(x=>x!==id3):[...new Set([...c.off,id3])]})))))],"h5"))]}tables(tell){const{settings}=this.d;const box=el(this.doc,"div");const grid=el(
this.doc,"div","nlc-vals");const inputs=RES.map(r=>{const i=el(this.doc,"input","nlc-num");i.type="number";i.min="0";i.step="any";i.inputMode="decimal";i.setAttribute("aria-label",tr`Value of ${RES_NAMES[r]}`);
i.value=String(settings.data.tables.values[r]??DEFAULT_VALUES[r]);i.addEventListener("input",()=>{const n=Number(i.value);if(i.value.trim()===""||!Number.isFinite(n)||n<0)return;settings.change(({tables:{
values}})=>{if(n===DEFAULT_VALUES[r])delete values[r];else values[r]=n});tell()});i.addEventListener("change",()=>{i.value=String(settings.data.tables.values[r]??DEFAULT_VALUES[r])});const line=this.row(
RES_NAMES[r],"",i);const pic=el(this.doc,"img");pic.src=resArt(r);pic.alt="";line.firstElementChild.prepend(pic);grid.append(line);return i});const back=el(this.doc,"button","nlc-btn bad",tr("Restore \
defaults"));back.type="button";back.addEventListener("click",()=>{settings.change(s=>{s.tables.values={}});inputs.forEach((i,n)=>{i.value=String(DEFAULT_VALUES[RES[n]])});tell()});box.append(el(this.doc,
"h4","",tr("Resource values")),el(this.doc,"p","",tr("ROI and RSS per energy use these.")),grid,back);return box}allyHelp(tell){const{settings}=this.d;const box=el(this.doc,"div");const number=(name,key2,step)=>{
const i=el(this.doc,"input","nlc-num");i.type="number";i.min="0";i.step=step;i.inputMode="decimal";i.setAttribute("aria-label",name);i.value=String(settings.data.help[key2]);i.addEventListener("input",
()=>{const n=Number(i.value);if(i.value.trim()===""||!Number.isFinite(n)||n<0)return;settings.change(s=>{s.help[key2]=n});tell()});i.addEventListener("change",()=>{i.value=String(settings.data.help[key2])});
return this.row(name,"",i)};const offer2=tr("Offer to ask for help when a building or research starts");box.append(number(tr("Least time help must save before the Ask buttons work, in minutes"),"minut\
es","1"),this.row(offer2,"",this.toggle(offer2,settings.data.help.offer,on=>{settings.change(s=>{s.help.offer=on});tell()})),el(this.doc,"p","",tr("The two badges are in the Badges settings, under All\
y Help.")));return box}templates(tell){const{settings}=this.d;const box=el(this.doc,"div");const fill3=tr("Fill in the matching template when a send window opens");box.append(this.row(fill3,"",this.toggle(
fill3,settings.data.templates.fill,on=>{settings.change(s=>{s.templates.fill=on});tell()})));return box}pve(tell){const{settings}=this.d;const box=el(this.doc,"div");box.append(this.row(tr("Launch bar"),
tr("At the top of the Genesis, Xenoarchaeology, Expeditions, Patrol, Wormholes and Pirates tabs"),el(this.doc,"span")));box.append(this.row(tr("Relocate an outpost"),tr("A list of belts instead of the\
 game’s form"),el(this.doc,"span")));box.append(this.row(tr("Launch surveys"),tr("The nearest systems, at the foot of the Surveys tab"),el(this.doc,"span")));box.append(this.row(tr("Launch mining"),
tr("The nearest belts on the Mining page, with your mining template"),el(this.doc,"span")));const least=tr("Minimum fleet size for Launch mining");const ships=tr("Fewest mining ships in a fleet");const i=el(
this.doc,"input","nlc-num");i.type="number";i.min="1";i.step="1";i.inputMode="numeric";i.setAttribute("aria-label",ships);let was=settings.data.mining.ships;i.addEventListener("focus",()=>{was=settings.
data.mining.ships});const is=()=>{i.value=String(settings.data.mining.ships);i.disabled=!settings.data.mining.least};is();i.addEventListener("input",()=>{const n=Number(i.value);settings.change(s=>{s.
mining.ships=Number.isInteger(n)&&n>0?n:was});tell()});i.addEventListener("change",()=>{was=settings.data.mining.ships;is()});box.append(this.row(least,tr`Recommended: on, with ${String(MINING_DEFAULTS.
ships)} ships. Launch mining plans at least that many, unless your template is for a whole fleet, and warns you when a fleet has fewer. You can still send it. The reason: pirates bring as much against a few mining ships as against 10 (5 in the Rift), so a small fleet needs many more escorts per mining ship. From about 20 that evens out. The game has no such minimum: 20 is our pick.`,
this.toggle(least,settings.data.mining.least,on=>{settings.change(s=>{s.mining.least=on});is();tell()})),this.row(ships,tr("An Excavator that only comes along for its bonus doesn’t count. Up to 5 mini\
ng ships in Sentinel Space, that Excavator included, get no warning, because pirates leave them alone."),i));return box}logistics(){const box=el(this.doc,"div");box.append(this.row(tr("Bring missing"),
tr("Fills in the Dispatch page and counts what is already on its way"),el(this.doc,"span")));box.append(this.row(tr("Resources on their way"),tr("On Buildings, Research, Shipyard and moons"),el(this.doc,
"span")));return box}general(tell){const{settings}=this.d;const box=el(this.doc,"div");const calm=tr("Tone down the UI");box.append(this.row(calm,tr("Turn this on if the game looks too loud to you. Th\
e left menu gets plain line icons, and lists of fleets and reports lose the picture at the front of each row, and icons that only repeat the words next to them are gone."),this.toggle(calm,!!settings.
data.calm,on=>{settings.change(s=>{if(on)s.calm=true;else delete s.calm});tell()})));box.append(this.row(tr("Fleet slots"),tr("In use and in total, in the game’s top bar"),el(this.doc,"span")));box.
append(this.row(tr("To-do list"),tr("Your own list, on the right edge of every page"),el(this.doc,"span")));return box}row(name,note,control){const r=el(this.doc,"div","nlc-row");const t=el(this.doc,"\
span","",name);if(note)t.append(el(this.doc,"small","",note));r.append(t,control);return r}toggle(name,on,change){const b=el(this.doc,"button","nlc-sw");b.type="button";b.setAttribute("role","switch");
b.setAttribute("aria-label",name);b.setAttribute("aria-checked",String(on));b.addEventListener("click",()=>{const next=b.getAttribute("aria-checked")!=="true";b.setAttribute("aria-checked",String(next));
change(next)});return b}};var Guide=class{doc;d;dialog;listOpen=false;constructor(doc2,d){this.doc=doc2;this.d=d;this.dialog=new Dialog(doc2,()=>tr("Companion guide"))}open(at3){this.dialog.open(box=>{this.listOpen=false;this.
fill(box);if(at3)box.querySelector(`[data-module="${at3}"]`)?.scrollIntoView()})}refresh(){this.dialog.refresh(box=>this.fill(box))}fill(box){if(beta())box.append(el(this.doc,"p","nlc-warn nlc-beta",beta(
true)));if(this.d.off())box.append(el(this.doc,"p","nlc-off",tr("The Companion is off. Turn it on in Companion settings.")));for(const m of MODULES)box.append(this.section(m.id,tr(m.name)))}section(id3,name){
const entry2=GUIDE[id3];const s=el(this.doc,"section","nlc-guide");s.dataset.module=id3;const bar=el(this.doc,"div","nlc-mod");const to=el(this.doc,"button","nlc-btn",tr(entry2.toSettings));to.type="b\
utton";to.addEventListener("click",()=>{this.dialog.close();this.d.openSettings(id3)});bar.append(el(this.doc,"h3","",name));if(!this.d.off())bar.append(to);s.append(bar);if(!this.d.off()&&!this.d.isOn(
id3))s.append(el(this.doc,"p","nlc-off",tr("Off. Turn it on in Companion settings.")));s.append(el(this.doc,"p","",tr(entry2.what)));const parts=el(this.doc,"div","nlc-two");for(const{title,points}of entry2.
parts){const part=el(this.doc,"div");const list5=el(this.doc,"ul");list5.append(...points.map(p=>el(this.doc,"li","",tr(p))));part.append(el(this.doc,"h4","",tr(title)),list5);parts.append(part)}s.append(
parts);if(id3==="badges")s.append(this.meanings());return s}meanings(){const all=el(this.doc,"details");all.open=this.listOpen;all.addEventListener("toggle",()=>{if(all.isConnected)this.listOpen=all.open});
const list5=el(this.doc,"div","nlc-list");for(const[name,badges]of badgeGroups()){const g=el(this.doc,"section");const dl=el(this.doc,"dl");for(const b of badges)dl.append(el(this.doc,"dt","",tr(b.label)),
el(this.doc,"dd","",tr(BADGE_HELP[b.id]??"")));g.append(el(this.doc,"h5","",tr(name)),dl);list5.append(g)}all.append(el(this.doc,"summary","",tr("What each badge means")),list5);return all}};function badgeGroups(){
const out2=[];for(const[menu,name]of MENUS){out2.push([name,BADGES.filter(b=>b.menu===menu&&!b.tabOnly)]);if(menu==="fleet")out2.push([word("Fleet tabs only"),BADGES.filter(b=>b.tabOnly)],[word("Minin\
g"),BADGES.filter(b=>b.menu==="mining")])}return out2}var MAX_SCRIPT=1e6;var SHAPE=/^\d{1,5}\.\d{1,5}\.\d{1,5}$/;function newer(a,b){const x=a.split(".").map(Number);const y=b.split(".").map(Number);for(let i=0;i<3;i++)if(x[i]!==y[i])return(x[i]??0)>(y[i]??
0);return false}function versionOf(code){const head=code.slice(0,2e3);if(!head.startsWith("// ==UserScript==")||!/^\/\/ @name +Nexus Legacy Companion$/m.test(head))return null;const v=head.match(/^\/\/ @version +(\S+)$/m)?.[1];
return v&&SHAPE.test(v)?v:null}function readRelease(raw2){const r=raw2;if(!r||typeof r!=="object")return null;if(typeof r.version!=="string"||!SHAPE.test(r.version))return null;if(typeof r.sha256!=="s\
tring"||!/^[0-9a-f]{64}$/.test(r.sha256))return null;if(typeof r.size!=="number"||!(r.size>0))return null;return{version:r.version,sha256:r.sha256,size:r.size}}async function sha256(bytes){return[...new Uint8Array(
await crypto.subtle.digest("SHA-256",bytes))].map(b=>b.toString(16).padStart(2,"0")).join("")}var WITH_MENU=/^\/(overview|buildings|research|shipyard|fleet|mining|galaxy|logistics|messages|alliance|rift-project|alliances|diplomacy|market|rankings|planets|moons|command-center|leadership|stations|profile|players)(\/|$)/;
var MISSING_MS=1e4;var Shell=class{d;doc;timer=null;missing=null;corner=null;watch;gone=false;pop=null;constructor(d){this.d=d;this.doc=d.win.document;this.watch=new d.win.MutationObserver(()=>{if(this.
timer!==null)return;this.timer=d.win.setTimeout(()=>{this.timer=null;if(!this.gone&&d.page())this.place()},120)})}start(){if(this.gone)return;this.watch.observe(this.doc.body,{childList:true,subtree:true});
this.place()}place(){if(this.gone)return;const foot=this.doc.querySelector("aside.sidebar .sidebar-footer");let entry2=foot?.querySelector(".nlc-comp");if(foot&&!entry2)foot.prepend(entry2=this.entry());
if(this.pop&&entry2?.getAttribute("aria-expanded")!=="true")this.close();const tag=entry2?.querySelector(".nlc-tag");if(this.d.isOn())tag?.remove();else if(entry2&&!tag)entry2.append(el(this.doc,"span",
"sidebar-badge nlc-tag",tr("Off")));this.placeCorner(!foot&&WITH_MENU.test(this.d.win.location.pathname))}relabel(){if(this.gone)return;this.close();for(const e of this.doc.querySelectorAll(".nlc-comp"))
e.remove();this.corner?.remove();if(this.corner)this.corner.textContent=tr("Companion settings");this.place()}remove(){this.gone=true;this.watch.disconnect();this.close();this.placeCorner(false);for(const e of this.
doc.querySelectorAll(".nlc-comp,.nlc-shade"))e.remove()}placeCorner(needed){if(!needed){if(this.missing!==null)this.d.win.clearTimeout(this.missing);this.missing=null;this.corner?.remove();this.corner=
null;return}if(this.corner&&!this.corner.isConnected)this.doc.body.append(this.corner);if(this.corner||this.missing!==null)return;this.missing=this.d.win.setTimeout(()=>{const b=el(this.doc,"button","\
nlc-corner",tr("Companion settings"));b.type="button";b.addEventListener("click",()=>this.d.openSettings());this.corner=b;this.doc.body.append(b)},MISSING_MS)}entry(){const b=el(this.doc,"button","sid\
ebar-link nlc-comp");b.type="button";b.setAttribute("aria-haspopup","menu");b.setAttribute("aria-expanded","false");const icon=el(this.doc,"span","sidebar-link-icon nlc-shape");icon.style.setProperty(
"--nlc-shape",PUZZLE);icon.setAttribute("aria-hidden","true");b.append(icon,el(this.doc,"span","sidebar-link-label",tr("Companion")));b.addEventListener("click",()=>{if(this.pop)this.close();else this.
show(b)});return b}show(entry2){const{d,doc:doc2}=this;const box=el(doc2,"div","nlc-pop nlc-comp-pop");box.setAttribute("role","menu");box.setAttribute("aria-label",tr("Companion"));for(const[cls,text,
open2]of[["nlc-guide-open",tr("Guide"),d.openGuide],["nlc-open",tr("Settings"),d.openSettings]]){const b=el(doc2,"button",cls,text);b.type="button";b.setAttribute("role","menuitem");b.addEventListener(
"click",()=>{this.close();entry2.focus();open2()});box.append(b)}doc2.body.append(box);const at3=entry2.getBoundingClientRect();const size=box.getBoundingClientRect();box.style.left=`${Math.max(8,Math.
min(at3.left,doc2.documentElement.clientWidth-size.width-8))}px`;box.style.top=`${Math.max(8,at3.top-size.height-6)}px`;entry2.setAttribute("aria-expanded","true");this.pop=box;doc2.addEventListener("\
pointerdown",this.outside,true);doc2.addEventListener("keydown",this.onKey,true);d.win.addEventListener("resize",this.close);box.querySelector("button").focus()}close=()=>{if(!this.pop)return;this.pop.
remove();this.pop=null;this.doc.removeEventListener("pointerdown",this.outside,true);this.doc.removeEventListener("keydown",this.onKey,true);this.d.win.removeEventListener("resize",this.close);this.doc.
querySelector(".nlc-comp")?.setAttribute("aria-expanded","false")};outside=e=>{const on=e.composedPath();if(!on.includes(this.pop)&&!on.some(x=>x.classList?.contains("nlc-comp")))this.close()};onKey=e=>{
if(e.key==="Tab"){this.doc.querySelector(".nlc-comp")?.focus();this.close();return}if(e.key==="Escape"){e.stopPropagation();this.close();this.doc.querySelector(".nlc-comp")?.focus();return}if(e.key!==
"ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();const all=[...this.pop.querySelectorAll("button")];all[(all.indexOf(this.doc.activeElement)+1)%all.length].focus()}};var NAME="news";var NEW_MS=24*60*6e4;var News=class{d;doc;line=null;watch;closed=false;before;noted=false;constructor(d){this.d=d;this.doc=d.win.document;this.watch=new d.win.ResizeObserver(()=>this.room());
this.before=Number(d.saved.read("update")?.at)>0;d.saved.onOtherTab(name=>{if(name===NAME)this.place()})}note(){if(this.noted)return;this.noted=true;const{version,saved:saved2}=this.d;const seen=this.
seen();if(seen&&!newer(version,seen.version))return;const since=seen?seen.since:this.before?void 0:Date.now();saved2.write(NAME,{version,done:since!==void 0&&Date.now()-since<NEW_MS,since})}place(){if(this.
d.isOn())this.note();const seen=this.seen();const{doc:doc2,d}=this;const inGame=!!doc2.querySelector("aside.sidebar")||!!this.line&&WITH_MENU.test(d.win.location.pathname);const due=!this.closed&&inGame&&
d.isOn()&&seen?.version===d.version&&!seen.done;if(!due)return this.remove();if(this.line?.isConnected)return;this.line??=this.draw();doc2.body.prepend(this.line);this.watch.observe(this.line);this.room()}done(){
this.closed=true;const seen=this.seen();if(seen?.version===this.d.version)this.d.saved.write(NAME,{...seen,done:true});this.remove()}remove(){if(!this.line)return;this.watch.disconnect();this.line.remove();
this.line=null;this.doc.getElementById("nlc-room")?.remove()}seen(){const s=this.d.saved.read(NAME);return typeof s?.version==="string"&&/^\d+\.\d+\.\d+$/.test(s.version)?{version:s.version,done:s.done===
true,since:typeof s.since==="number"?s.since:void 0}:null}room(){const high=this.line?.isConnected?this.line.offsetHeight:0;if(high)addStyle(this.doc,"nlc-room",`:root:root{--safe-area-top:${high}px}`);else
this.doc.getElementById("nlc-room")?.remove()}draw(){const line=el(this.doc,"div","nlc-new");line.setAttribute("role","status");const to=el(this.doc,"a","",tr("See what’s new"));to.href=this.d.notes;
to.target="_blank";to.rel="noreferrer";const done=()=>this.done();to.addEventListener("click",done);to.addEventListener("auxclick",e=>{if(e.button===1)done()});const x=el(this.doc,"button","","×");x.
type="button";x.title=tr("Close");x.setAttribute("aria-label",tr("Close"));x.addEventListener("click",done);line.append(el(this.doc,"span","",[tr`Nexus Legacy Companion was updated to ${this.d.version}.`,
...beta()?[beta()]:[]].join(" ")),to,x);return line}};function browserName(nav){const ua=nav.userAgent;const brand=nav.userAgentData?.brands?.map(b=>b.brand).find(b=>b!=="Chromium"&&!/not.*brand/i.test(b));const name=brand?.replace(/^(Google|Microsoft) /,
"")??[["Edg","Edge"],["OPR","Opera"],["Firefox","Firefox"],["Chrome","Chrome"],["Safari","Safari"]].find(([k2])=>ua.includes(`${k2}/`))?.[1]??"Unknown browser";const system=nav.userAgentData?.platform||
[["Android","Android"],["iPhone","iOS"],["iPad","iOS"],["Windows","Windows"],["Mac OS","macOS"],["CrOS","ChromeOS"],["Linux","Linux"]].find(([k2])=>ua.includes(k2))?.[1];return system?`${name} on ${system}`:
name}function reportAddress(repo,version,browser,on,isOn3){const off2=MODULES.filter(m=>!isOn3(m.id)).map(m=>m.name);const modules=!on?"The whole Companion is off":off2.length?`Off: ${off2.join(", ")}`:
"All on";return`https://github.com/${repo}/issues/new?${new URLSearchParams({template:"1-bug.yml",version,browser,modules})}`}var DAY=864e5;var IDLE=said({"Planetary Shipyard":word("Planetary Shipyard idle"),"Orbital Shipyard":word("Orbital Shipyard idle"),Dockyard:word("Dockyard idle"),Construction:word("Construction idle"),
Research:word("Research idle")});var idle=i=>IDLE[i.name]??i.name;var keyOf=i=>i.yard??i.queue;var IdleIcons=class{doc;d;look;box=null;constructor(doc2,d,look=""){this.doc=doc2;this.look=look;this.d=d}draw(home,where,list5){
const at3=where();if(!at3)return;const have2=[...home.querySelectorAll(":scope>.nlc-idle-b")];for(const b of have2)if(!list5.some(i=>keyOf(i)===b.dataset.k))b.remove();let last=null;for(const i of list5){
let b=have2.find(x=>x.dataset.k===keyOf(i));if(!b){b=this.icon(i,where);const next=last?last.nextElementSibling:home.querySelector(":scope>.nlc-idle-b");home.insertBefore(b,next)}last=b;const muted=this.
d.muted(at3,i);if(b.classList.contains("is-muted")!==muted)b.classList.toggle("is-muted",muted);const say=muted?tr`Hidden reminder: ${idle(i)}`:idle(i);if(b.title!==say){b.title=say;b.setAttribute("ar\
ia-label",say)}}}icon(i,where){const b=el(this.doc,"button",`${this.look?`${this.look} is-${i.queue} `:""}nlc-idle-b`);b.type="button";b.dataset.idle=i.queue;b.dataset.k=keyOf(i);if(i.yard)b.dataset.yard=
i.yard==="orbital"?"O":"P";b.setAttribute("aria-haspopup","dialog");b.append(el(this.doc,"span",`${this.look?"ui-icon ":""}nlc-idle-i`));b.addEventListener("click",()=>{const at3=where();if(at3)this.ask(
at3,i,b)});return b}ask(at3,i,from){this.close();const title=i.queue==="shipyard"?tr("Shipyard idle"):idle(i);const box=el(this.doc,"dialog","qol-idle-dialog nlc-idle-ask");box.dataset.colonyIdleDialog=
"true";box.setAttribute("aria-label",title);const panel=el(this.doc,"div","qol-idle-panel");const head=el(this.doc,"header");const button=(text,press2)=>{const b=el(this.doc,"button","",text);b.type="\
button";b.addEventListener("click",()=>{press2();this.close()});return b};const options2=el(this.doc,"div","qol-idle-options");head.append(el(this.doc,"h2","",title),button(tr("Close"),()=>void 0));const mute=(text,until3)=>options2.
append(button(text,()=>this.d.mute(at3,i,until3())));mute(tr("Hide for 24 hours"),()=>this.d.now()+DAY);mute(tr("Hide for 3 days"),()=>this.d.now()+3*DAY);mute(tr("Hide for 7 days"),()=>this.d.now()+7*
DAY);mute(tr("Hide indefinitely"),()=>"forever");if(this.d.muted(at3,i))mute(tr("Show reminder again"),()=>null);panel.append(head,el(this.doc,"p","",i.yard?`${at3.name}, ${tr(i.name)}`:at3.name),options2);
box.append(panel);box.addEventListener("click",e=>{if(e.target===box)this.close()});box.addEventListener("keydown",e=>{if(e.key==="Escape")e.stopPropagation()});box.addEventListener("close",()=>{if(this.
box===box)this.box=null;box.remove();if(from.isConnected)from.focus({preventScroll:true})});this.doc.body.append(box);this.box=box;box.showModal()}close(){this.box?.close()}};var HeaderReminders=class{d;doc;icons;box;constructor(doc2,d){this.doc=doc2;this.d=d;this.icons=new IdleIcons(doc2,d);this.box=el(doc2,"div","nlc-idles");this.box.dataset.nlcKeep="";this.box.setAttribute(
"role","group")}check(){const path=this.doc.location.pathname.replace(/\/$/,"");const header=this.header(path);const now2=header&&this.d.here();if(!header||!now2||!now2.idle.length)return this.remove();
this.box.setAttribute("aria-label",tr("Idle reminders"));this.icons.draw(this.box,()=>this.d.here()?.at??null,now2.idle);if(this.box.parentElement!==header)header.append(this.box)}header(path){const place=PLACES2.
find(p=>p.page===path);return(place&&this.doc.querySelector(`${place.selector}>.nlc-t>.t-head`))??(path in HEADERS?this.doc.querySelector(HEADERS[path]):null)}remove(){if(this.box.contains(this.doc.activeElement))
this.doc.activeElement.blur();this.icons.close();this.box.remove()}};var LIST=".planet-switcher-dropdown";function placeOf2(row4){for(const f of around(row4).slice(0,1))for(const part of[propsOf(f).children].flat(3)){const{location:at3,name}=part?.props??{};if((at3?.type===
"planet"||at3?.type==="moon")&&Number.isSafeInteger(at3.id))return{kind:at3.type,id:at3.id,name:String(name??"")}}return null}var Picker=class{doc;d;icons;constructor(doc2,d){this.doc=doc2;this.d=d;this.
icons=new IdleIcons(doc2,d,"qol-idle-trigger")}pressed=e=>{const icon=e.target?.closest?.(`${LIST} .ps-item .qol-idle-trigger:not(.nlc-idle-b)`);if(!icon||icon.disabled||!this.d.ready())return;const at3=placeOf2(
icon.closest(".ps-item"));if(!at3)return;e.preventDefault();e.stopPropagation();this.icons.ask(at3,icon.classList.contains("is-building")?{queue:"building",name:"Construction"}:{queue:"shipyard",name:"\
Shipyard"},icon)};check(){const list5=this.doc.querySelector(LIST);if(!list5)return this.icons.close();this.doc.addEventListener("click",this.pressed,true);let two=false;let lab=false;for(const row4 of list5.
querySelectorAll(".ps-item")){const at3=placeOf2(row4);const yards=at3?this.d.yards(at3):void 0;const research2=at3?this.d.research(at3):[];if(yards||research2.length)this.draw(row4,[...yards??[],...research2],
!!yards);else this.leave(row4);two||=!!yards?.some(y=>y.yard);lab||=research2.length>0}for(const[key2,on]of[["nlcTwo",two],["nlcLab",lab]])if(on!==key2 in list5.dataset){if(on)list5.dataset[key2]="";else
delete list5.dataset[key2]}}draw(row4,idle2,instead){for(const b of row4.querySelectorAll(".qol-idle-trigger.is-shipyard:not(.nlc-idle-b)")){if(!instead)delete b.dataset.nlcOff;else if(!b.dataset.nlcOff)
b.dataset.nlcOff="1"}const theirs=row4.querySelector(":scope > .qol-idle:not(.nlc-idle)");let extra=row4.querySelector(":scope > .nlc-idle");if(theirs||!idle2.length){extra?.remove();extra=null}else if(!extra){
extra=el(this.doc,"span","qol-idle nlc-idle");row4.append(extra)}const home=theirs??extra;if(home)this.icons.draw(home,()=>placeOf2(row4),idle2)}leave(row4){for(const x of row4.querySelectorAll(".nlc-\
idle-b,.nlc-idle"))x.remove();for(const b of row4.querySelectorAll("[data-nlc-off]"))delete b.dataset.nlcOff}remove(){this.doc.removeEventListener("click",this.pressed,true);this.icons.close();for(const row4 of this.
doc.querySelectorAll(`${LIST} .ps-item`))this.leave(row4);for(const list5 of this.doc.querySelectorAll(LIST)){delete list5.dataset.nlcTwo;delete list5.dataset.nlcLab}}};var TRIES2=2;var NAME2="update";var count3=c=>c&&typeof c.version==="string"&&typeof c.n==="number"?{version:c.version,n:c.n}:null;function readRecord(saved2){const r=saved2.read(NAME2)??{};const t=r.
trouble;const again=r.retry;return{at:typeof r.at==="number"&&Number.isFinite(r.at)?r.at:0,retry:again&&typeof again.n==="number"&&typeof again.next==="number"?{n:again.n,next:again.next}:null,trouble:t&&
typeof t.at==="number"&&typeof t.file==="string"&&typeof t.why==="string"?{at:t.at,file:t.file,why:t.why}:null,fails:count3(r.fails),misses:count3(r.misses),starts:Array.isArray(r.starts)?r.starts.filter(
s=>s&&typeof s.id==="string"&&typeof s.version==="string"&&typeof s.at==="number").slice(-20):[],closed:typeof r.closed==="string"?r.closed:""}}function changeRecord(saved2,fn){const r=readRecord(saved2);
fn(r);return saved2.write(NAME2,r)==="saved"}var countOf=(c,version)=>c?.version===version?c.n:0;var isBad=(r,version)=>countOf(r.fails,version)>=TRIES2;var SETTLED_MS=5e3;var SETTLED_AT_MOST_MS=2e4;var STUCK_MS=45e3;function launch2(win2,saved2,installed,run,update){if(win2.top!==win2||win2.__nlc1)return;if(win2.__nlcSaved)return run();const running2=update();
const found2=usable(saved2,installed);if(!found2)return run();const{version,code}=found2;const id3=Math.random().toString(36).slice(2);const doc2=win2.document;if(!changeRecord(saved2,r=>{r.starts.push(
{id:id3,version,at:Date.now()})}))return run();const settled=()=>{win2.removeEventListener("pagehide",settled);doc2.removeEventListener("visibilitychange",hidden);changeRecord(saved2,r=>{r.starts=r.starts.
filter(s=>s.id!==id3)})};const hidden=()=>{if(doc2.visibilityState==="hidden")settled()};try{running2(version);win2.__nlcSaved=version;new win2.Function(code)()}catch(e){settled();running2(installed);
console.warn("[Nexus Legacy Companion]",e);if(e instanceof win2.EvalError){saved2.dropScript();return run()}const noted=failed(saved2,version,1);if(!win2.__nlc1)return run();if(noted)win2.location.reload();
return}win2.addEventListener("pagehide",settled);doc2.addEventListener("visibilitychange",hidden);let done=false;const started=()=>{if(done)return;done=true;settled();if(countOf(readRecord(saved2).fails,
version))changeRecord(saved2,r=>{r.fails=null})};win2.setTimeout(started,SETTLED_AT_MOST_MS);const wait=()=>win2.setTimeout(started,SETTLED_MS);if(doc2.readyState==="complete")wait();else win2.addEventListener(
"load",wait,{once:true})}function usable(saved2,installed){const code=saved2.script();if(code===null)return null;const version=versionOf(code);if(version===null||!newer(version,installed)){saved2.dropScript();
return null}const now2=Date.now();const stuck=readRecord(saved2).starts.filter(s=>now2-s.at>STUCK_MS||s.at>now2);if(stuck.length){const ids2=new Set(stuck.map(s=>s.id));changeRecord(saved2,r=>{r.starts=
r.starts.filter(s=>!ids2.has(s.id))});const here=stuck.filter(s=>s.version===version&&s.at<=now2).length;if(here)failed(saved2,version,here)}if(!isBad(readRecord(saved2),version))return{version,code};
saved2.dropScript();return null}function failed(saved2,version,times2){const noted=changeRecord(saved2,r=>{r.fails={version,n:countOf(r.fails,version)+times2}});if(isBad(readRecord(saved2),version))saved2.
dropScript();return noted}var BOXES='[role="dialog"],[role="alertdialog"],dialog[open],[class*="modal"],[class*="dialog"],[class*="overlay"],[class*="backdrop"],[class*="shade"]';var BOX_NAME=/(^|-)(modal|dialog|overlay|backdrop|shade)$/;
var NOT_BOXES=new Set(["planet-theme-overlay","sidebar-backdrop"]);function dialogOpen(doc2){for(const e of doc2.querySelectorAll(BOXES)){const names=[...e.classList];if(names.some(n=>NOT_BOXES.has(n)))
continue;if(!e.matches('[role="dialog"],[role="alertdialog"],dialog')&&!names.some(n=>BOX_NAME.test(n)))continue;const s=doc2.defaultView.getComputedStyle(e);if(e.getClientRects().length&&s.visibility!==
"hidden"&&s.opacity!=="0")return true}return false}var FIELDS2='textarea,[contenteditable=""],[contenteditable="true"],input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]\
):not([type=hidden])';var textOf=e=>"value"in e?String(e.value):e.textContent??"";var ACTS=["pointerdown","keydown","wheel","touchstart"];var Activity=class{last;doc;before=new WeakMap;now;constructor(doc2,now2){
this.doc=doc2;this.now=now2;this.last=now2();for(const t of ACTS)doc2.addEventListener(t,this.onAct,{capture:true,passive:true})}onAct=e=>{this.last=this.now();if(e.type!=="pointerdown"&&e.type!=="key\
down")return;for(const f of this.doc.querySelectorAll(FIELDS2))if(!this.before.has(f))this.before.set(f,textOf(f))};unsaved(){for(const f of this.doc.querySelectorAll(FIELDS2)){const was=this.before.get(
f);const text=textOf(f);if(was!==void 0&&text!==was&&text.trim()!==""&&f.getClientRects().length)return true}return false}busy(){return this.unsaved()||dialogOpen(this.doc)}};var NAME3="off";var RELOAD_MS=8e3;var LOOK_MS9=5e3;var IDLE_MS=6e4;function readOff(saved2){const r=saved2.read(NAME3);return r&&typeof r.at==="number"&&typeof r.version==="string"?{at:r.at,version:r.
version,...r.why==="automation"?{why:r.why}:{},...r.seen?{seen:true}:{}}:null}var Power=class{on;running;d;act;startedOff;note="";waiting=false;unsaved=null;closed=false;constructor(d){this.d=d;this.on=
this.running=readOff(d.saved)===null;this.startedOff=!this.on;this.act=new Activity(d.win.document,()=>Date.now());d.saved.onOtherTab(name=>{if(name===NAME3)this.follow()});d.win.addEventListener("pag\
eshow",e=>{if(e.persisted)this.follow()})}set(on){if(this.note==="reloading")return this.d.changed();const{warning}=this;this.on=on;if(!on){this.halt();if(this.save())return this.reload();this.say("he\
re");return this.trySavingLater()}if(warning&&!this.d.accept()){this.on=false;return this.say("stuck")}this.unsaved=null;if(readOff(this.d.saved))this.d.saved.write(NAME3,null);if(!readOff(this.d.saved))
return this.reload();this.on=false;this.say("stuck")}warn(){if(this.closed||!this.running)return;this.on=false;this.unsaved={at:Date.now(),version:this.d.version,why:"automation"};this.halt();this.keepWarning();
this.say("")}keepWarning(){if(this.closed||!this.unsaved)return;if(!readOff(this.d.saved))this.d.saved.writeFirst(NAME3,this.unsaved);if(readOff(this.d.saved))this.unsaved=null;else this.d.win.setTimeout(
()=>this.keepWarning(),LOOK_MS9)}get warning(){const off2=this.unsaved??readOff(this.d.saved);return!this.on&&off2?.why?off2:null}read(){const off2=this.warning;if(!off2)return;if(this.unsaved)this.unsaved=
{...off2,seen:true};else this.d.saved.write(NAME3,{...off2,seen:true});this.d.changed()}save(){const{win:win2,saved:saved2,version}=this.d;const newerCopy=win2.__nlcSaved===version;if(newerCopy&&saved2.
script()===null)return false;saved2.write(NAME3,{at:Date.now(),version});if(readOff(saved2)&&!(newerCopy&&saved2.script()===null))return true;if(readOff(saved2))saved2.write(NAME3,null);return false}trySavingLater(){
this.d.win.setTimeout(()=>{if(this.closed||this.note!=="here")return;if(!this.save())return this.trySavingLater();this.say("refresh");this.reloadWhenQuiet()},LOOK_MS9)}close(){this.closed=true}says(){
if(this.note==="reloading")return[tr("Reloading the game…")];if(this.note==="refresh")return[tr("Refresh the page to finish.")];if(this.note==="stuck")return[tr("Your browser’s storage for this site\
 is full, so this couldn’t be saved. The Companion is still off.")];if(this.note==="here")return[tr("Off in this tab until you reload it. Your browser’s storage for this site is full, so this couldn\
’t be saved.")];if(this.on)return[tr("Something broken? Turn this off to go back to the base game. The page reloads.")];const{warning}=this;const off2=warning??readOff(this.d.saved);const out2=warning?
[tr`Stopped on ${new Date(warning.at).toISOString().slice(0,10)} at ${new Date(warning.at).toISOString().slice(11,16)} server time, because the game warned about unsupported automation. It sends the game nothing until you turn it on again.`,
tr("The game says access comes back by itself after a few minutes. Wait until the game works normally.")]:[tr("Off. You’re playing the base game, and your settings are kept.")];if(off2&&newer(this.d.
version,off2.version))out2.push(warning?tr`Version ${this.d.version} arrived after that.`:tr`Version ${this.d.version} arrived after you turned this off.`);return out2}follow(){if(this.closed)return;if(this.
note==="here"&&!readOff(this.d.saved))return;if(this.unsaved&&!readOff(this.d.saved))return;this.on=readOff(this.d.saved)===null;if(!this.on)this.halt();this.say(this.due()&&!this.warning?"refresh":"");
this.reloadWhenQuiet()}due(){return this.on?!this.running:!this.startedOff}reloadWhenQuiet(){if(this.waiting||this.closed||!this.due()||this.warning)return;if(Date.now()-this.act.last>=IDLE_MS&&!this.
act.busy())return this.reload();this.waiting=true;this.d.win.setTimeout(()=>{this.waiting=false;this.reloadWhenQuiet()},LOOK_MS9)}halt(){if(!this.running)return;this.running=false;this.d.stop()}reload(){
const{win:win2}=this.d;this.say("reloading");win2.setTimeout(()=>{if(!this.closed)this.say("refresh")},RELOAD_MS);win2.location.reload()}say(note){this.note=note;this.d.changed()}};var UpdateBar=class{doc;d;bar=null;constructor(doc2,d){this.doc=doc2;this.d=d}show(version,have2,kind){const name=`${kind} ${version} ${spoken()}`;if(this.bar?.isConnected&&this.bar.dataset.for===name)
return;this.remove();if(!this.doc.body)return;addStyle(this.doc,"nlc-update-style",BAR_CSS);const bar=el(this.doc,"div","nlc-update");bar.dataset.for=name;bar.setAttribute("role","status");bar.append(
el(this.doc,"span","",kind==="install"?tr`Companion ${version} is out. You have ${have2}.`:tr`Companion ${version} is ready.`));if(kind==="install")bar.append(this.link(tr("Update now"),this.d.install(
version)));else bar.append(this.button(tr("Reload now"),()=>this.d.reload()));bar.append(this.link(tr("Release notes"),this.d.notes));bar.append(this.button(tr("Later"),()=>{this.d.close(version);this.
remove()}));this.doc.body.append(bar);this.bar=bar}remove(){this.bar?.remove();this.bar=null}link(text,to){const a=el(this.doc,"a","",text);a.href=to;a.target="_blank";a.rel="noopener";return a}button(text,fn){
const b=el(this.doc,"button","",text);b.type="button";b.addEventListener("click",fn);return b}};var MIN=6e4;var TIMES={first:3e3,every:10*MIN,least:MIN,look:15e3,untouched:5*MIN,hidden:MIN,offer:60*MIN,timeout:3e4,asleep:2*MIN,noRoom:6*60*MIN};var RETRY=[5e3,15e3,45e3];var MISSES={offer:2,stop:5};
var Refused=class extends Error{status;constructor(status,text){super(`${status} ${text.slice(0,80)}`.trim());this.status=status}};var Updater=class{d;ask;act;bar;ready=null;hiddenSince;checking=false;version;looked=Date.
now();unsaved=null;closed="";noRoom=null;stagger=Math.random()*45e3;constructor(d){this.d=d;this.version=d.version;const{win:win2}=d;this.ask=win2.fetch.bind(win2);this.act=new Activity(win2.document,
()=>Date.now());this.hiddenSince=this.isHidden()?Date.now():null;this.bar=new UpdateBar(win2.document,{install:v=>`${d.base}versions/nl-companion-${v}.user.js`,notes:d.notes,reload:()=>win2.location.reload(),
close:v=>{this.closed=v;changeRecord(d.saved,r=>{r.closed=v})}});win2.document.addEventListener("visibilitychange",()=>{this.hiddenSince=this.isHidden()?Date.now():null;if(!this.isHidden())this.back()});
win2.addEventListener("pageshow",()=>{if(!this.isHidden())this.act.last=Date.now()});d.saved.onOtherTab(name=>{if(name==="update-script")this.noticeSaved()});win2.setTimeout(()=>void this.check(TIMES.
least),TIMES.first);win2.setInterval(()=>this.look(),TIMES.look)}running(version){this.version=version}back(){this.act.last=Date.now();void this.check(TIMES.least)}isHidden(){return this.d.win.document.
visibilityState==="hidden"}look(){const now2=Date.now();if(now2-this.looked>TIMES.asleep||now2<this.looked)this.act.last=now2;this.looked=now2;if(this.d.blocked()){this.d.saved.dropScript();this.ready=
null;return this.bar.remove()}void this.check(TIMES.every);this.maybeSwitch()}noticeSaved(){const code=this.d.saved.script();const v=code===null?null:versionOf(code);if(v===null||!newer(v,this.version)||
isBad(readRecord(this.d.saved),v))return false;if(this.ready?.version!==v){this.ready={version:v,since:Date.now()};this.bar.remove()}return true}async check(gap){const{locks}=this.d.win.navigator;if(!locks)
return this.checkNow(gap);await locks.request("nlc1:update",{ifAvailable:true},async l=>{if(l)await this.checkNow(gap)})}async checkNow(gap){const{saved:saved2}=this.d;const{at:noted,retry}=readRecord(
saved2);const at3=this.unsaved?.at??noted;const now2=Date.now();const due=now2<at3||(retry?now2>=retry.next:now2-at3>=gap);if(this.checking||this.d.blocked()||!due)return;this.checking=true;let file=saved2.
read("early")===true?"early.json":"version.json";let came=false;try{this.unsaved=changeRecord(saved2,r=>{r.at=now2})?null:{at:now2};const rel=readRelease(await this.get(file,res=>res.json()));if(rel&&
this.wanted(rel)){file=`versions/nl-companion-${rel.version}.user.js`;const bytes=await this.get(file,res=>res.arrayBuffer());came=true;if(!this.d.blocked())await this.take(rel,bytes)}changeRecord(saved2,
r=>{r.retry=null})}catch(e){if(!this.d.blocked())this.badAnswer(file,e,came)}finally{this.checking=false}}badAnswer(file,e,came){const{saved:saved2,win:win2}=this.d;const why2=e instanceof Refused?e.message:
e instanceof Error?e.name:"unknown";const n=readRecord(saved2).retry?.n??0;const wait=e instanceof Refused&&e.status>=400&&e.status<500?void 0:RETRY[n];const now2=Date.now();changeRecord(saved2,r=>{r.
trouble={at:now2,file,why:why2};r.retry=wait===void 0?null:{n:n+1,next:now2+wait}});if(wait!==void 0)win2.setTimeout(()=>void this.check(TIMES.every),wait);else{const version=file.match(/^versions\/nl-companion-(.+)\.user\.js$/)?.[1];
const down=!came&&(!(e instanceof Refused)||e.status>=500||e.status===408||e.status===429);if(version)this.missed(version,down)}}wanted(rel){const r=readRecord(this.d.saved);if(!newer(rel.version,this.
version)||isBad(r,rel.version))return false;if(this.noticeSaved()&&!newer(rel.version,this.ready.version))return false;if(rel.size>MAX_SCRIPT||!this.mayRunSaved()){this.offer(rel.version);return false}
const full3=this.noRoom;if(full3?.version===rel.version&&Date.now()<full3.until){this.offer(rel.version);return false}const n=countOf(r.misses,rel.version);if(n>=MISSES.offer)this.offer(rel.version);return n<
MISSES.stop}async take(rel,bytes){const whole4=bytes.byteLength===rel.size&&await sha256(bytes)===rel.sha256;const code=whole4?new TextDecoder().decode(bytes):"";if(versionOf(code)!==rel.version)return this.
missed(rel.version);if(this.d.saved.keepScript(code)!=="saved"){this.noRoom={version:rel.version,until:Date.now()+TIMES.noRoom};return this.offer(rel.version)}this.noticeSaved()}missed(version,down=false){
const was=countOf(readRecord(this.d.saved).misses,version);const n=down?Math.max(was,Math.min(was+1,MISSES.offer)):was+1;changeRecord(this.d.saved,r=>{r.misses={version,n}});if(n>=MISSES.offer)this.offer(
version)}mayRunSaved(){try{new this.d.win.Function("");return true}catch{return false}}async get(file,read3){const{win:win2,base}=this.d;const stop=new win2.AbortController;const timer=win2.setTimeout(
()=>stop.abort(),TIMES.timeout);try{const res=await this.ask(`${base}${file}${file.endsWith(".json")?`?t=${Date.now()}`:""}`,{cache:"no-store",credentials:"omit",signal:stop.signal});if(!res.ok)throw new Refused(
res.status,await res.text().catch(()=>""));return await read3(res)}finally{win2.clearTimeout(timer)}}wasClosed(version){return this.closed===version||readRecord(this.d.saved).closed===version}offer(version){
if(!this.wasClosed(version))this.bar.show(version,this.version,"install")}maybeSwitch(){const r=this.ready;if(!r)return;const now2=Date.now();const{saved:saved2,win:win2}=this.d;const away2=this.hiddenSince!==
null&&now2-this.hiddenSince>=TIMES.hidden+this.stagger;const quiet=now2-this.act.last>=TIMES.untouched+this.stagger;if((away2||quiet)&&win2.navigator.onLine&&saved2.switched()!==r.version&&!this.act.busy()){
if(!this.noticeSaved()){this.ready=null;return}if(saved2.setSwitched(r.version))return win2.location.reload()}if(now2-r.since>=TIMES.offer&&!this.wasClosed(r.version))this.bar.show(r.version,this.version,
"reload")}};var NOTES=`https://github.com/${"Foolio1000/nl-companion-dist"}/blob/main/CHANGELOG.md`;var win=window;var doc=document;function boot(saved2){win.__nlc1=NLC_VERSION;if(win.__nl2)return void whenBody(sayOff);
let modules=null;let aside=false;const settings=new Settings(saved2);const guard=new Guard({win,saved:saved2,version:NLC_VERSION,off:()=>readOff(saved2)!==null,warned:()=>power.warn()});const power=new Power(
{win,saved:saved2,version:NLC_VERSION,accept:()=>guard.accept(),stop:()=>{guard.stop();attempt(()=>modules?.stop())},changed:()=>{panel.refresh();guide.refresh();shell.place();attempt(()=>news?.place());
whenBody(tellWarning)}});const panel=new Panel(doc,{settings,power,version:NLC_VERSION,notes:NOTES,read:()=>attempt(()=>news?.done()),problem:()=>reportAddress("Foolio1000/nl-companion-dist",NLC_VERSION,
browserName(win.navigator),power.on,id3=>settings.isModuleOn(id3)),trouble:id3=>modules?.trouble(id3)??"",tableProblem:()=>modules?.tableProblem()??null,heldUntil:()=>modules?.heldUntil()??null,unknown:()=>unknownBadges(
doc),openGuide:id3=>guide.open(id3),report:()=>guard.report()});const guide=new Guide(doc,{off:()=>!power.on,isOn:id3=>settings.isModuleOn(id3),openSettings:id3=>panel.open(id3)});const news=safe(()=>new News(
{win,saved:saved2,version:NLC_VERSION,notes:NOTES,isOn:()=>!aside&&!win.__nl2&&power.running}),null);const shell=new Shell({win,isOn:()=>power.on,openGuide:()=>guide.open(),openSettings:()=>panel.open(),
page:()=>{if(win.__nl2)stepAside();else{if(!doc.querySelector(".nlc-shade")&&speak(modules?.language()??gameLanguage(win)))relabel();attempt(()=>news?.place());if(power.running)attempt(()=>modules?.page())}
return!win.__nl2}});function relabel(){attempt(()=>modules?.relabel());shell.relabel();attempt(()=>news?.remove());doc.querySelector(".nlc-warned")?.remove();tellWarning();panel.refresh();guide.refresh()}
function stepAside(){if(aside)return;aside=true;power.close();guard.stop();tellWarning();attempt(()=>modules?.stop());shell.remove();attempt(()=>news?.place());sayOff()}function tellWarning(){const have2=doc.
querySelector(".nlc-warned");const off2=aside?null:power.warning;if(!off2||off2.seen)return have2?.remove();if(have2)return;const note=el(doc,"div","nlc-note nlc-warned");note.setAttribute("role","ale\
rt");note.append(el(doc,"span","",tr("The game warned about unsupported automation, so the Companion stopped. It sends the game nothing and stays off until you turn it on again.")));for(const[text,does]of[
[tr("Settings"),()=>panel.open()],[tr("OK"),()=>power.read()]]){const b=el(doc,"button","",text);b.type="button";b.addEventListener("click",does);note.append(b)}doc.body.append(note)}addStyle(doc,"nlc\
-style",CSS2);whenBody(()=>{shell.start();attempt(()=>news?.place());tellWarning()});if(power.running&&!guard.look())guard.start();if(power.running)modules=startModules(saved2,settings,guard,{stepAside,
redraw:()=>{panel.refresh();guide.refresh()},openSettings:id3=>panel.open(id3),check:()=>panel.check()});if(aside||!power.running)modules?.stop()}function attempt(fn){try{fn()}catch(e){console.warn("[\
Nexus Legacy Companion]",e)}}function safe(fn,otherwise){let out2=otherwise;attempt(()=>{out2=fn()});return out2}function startModules(saved2,settings,guard,page){const alliesOn=()=>settings.isModuleOn(
"badges")&&BADGES.some(b=>b.id==="help-allies"&&isOn(b,settings.data));const needsNow=()=>new Set([...settings.isModuleOn("badges")?needsOf(settings.data):[],...safe(()=>help.needs(alliesOn()),[]),...settings.
isModuleOn("general")||strip.wanted?["missions"]:[]]);const hideNow=()=>settings.isModuleOn("badges")?hideCss(settings.data.game):"";let needs2=new Set;let board=null;let drawTimer=null;let off2=false;
let linked=false;saved2.dropSignals();const quiet=new Quiet(win,()=>off2||win.__nl2||!settings.isModuleOn("badges")?null:{messages:settings.data.messages,ours:settings.isOn("messages"),game:settings.data.
game.includes("nav-messages")});const hub=new Hub({win,saved:saved2,guard,needs:()=>needs2,helpOn:()=>safe(()=>alliesOn()&&help.inAlliance,false),changed:()=>soon(),blocked:()=>{if(win.__nl2)page.stepAside();
return off2},onPlayer:who=>{attempt(()=>settings.load(who));attempt(()=>templates.load(who));attempt(()=>pve.load(who));attempt(()=>relocate.load(who));attempt(()=>surveys.load(who));attempt(()=>mining.
load(who));attempt(()=>todo.load(who));page.redraw()},onLive:(name,payload)=>quiet.live(name,payload),onWrite:(path,at3)=>attempt(()=>help.wrote(path,at3)),onDone:w=>attempt(()=>pve.wrote(w.id)),onGo:(path,id3)=>{
attempt(()=>pve.went(path,id3));attempt(()=>help.went(path))},onLost:(_path,id3)=>attempt(()=>pve.lost(id3)),onRefused:(path,status,body,id3)=>{attempt(()=>pve.refused(id3,status,body));attempt(()=>tables.
refused(path,body));attempt(()=>relocate.refused(path,body));attempt(()=>surveys.refused(path,body));attempt(()=>mining.refused(path,body));attempt(()=>help.refused(path,body))}});const game=new GameLink(
win,void 0,(what,action)=>!off2&&guard.may(action?"action":"game",what));askNames((key2,otherwise)=>game.text(key2,otherwise),()=>game.hasTexts);const maySend=path=>guard.may("action",path);const logistics=new Logistics(
{win,hub,game,blocked:()=>off2||!!win.__nl2});const notes=new LaunchNote(win);const tables=new Tables({win,hub,settings,logistics,notes,blocked:()=>off2||!!win.__nl2,maySend,openValues:()=>page.openSettings(
"tables")},game);const strip=new Strip({win,hub,game,logistics,taken:()=>tables.shows,blocked:()=>off2||!!win.__nl2});const stripNow=()=>attempt(()=>strip.check());const help=new AllyHelp({win,hub,settings,
game,notes,blocked:()=>off2||!!win.__nl2,maySend,moved:()=>{menu.place();soon()},slotsShown:()=>slots2.shown});const templates=new Templates({win,hub,settings,game,saved:saved2,blocked:()=>off2||!!win.
__nl2,host:form=>pve.host(form),leads:form=>pve.leads(form),hold:form=>pve.hold(form),left:form=>pve.leftOver(form),before:()=>attempt(()=>pve.prepare()),after:()=>attempt(()=>pve.draw())});const pve=new Pve(
{win,hub,game,saved:saved2,templates,notes,blocked:()=>off2||!!win.__nl2});const relocate=new Relocate({win,hub,game,saved:saved2,notes,blocked:()=>off2||!!win.__nl2,maySend});const surveys=new Surveys(
{win,hub,game,saved:saved2,notes,blocked:()=>off2||!!win.__nl2,maySend});const mining=new Mining({win,hub,game,saved:saved2,settings,templates,notes,blocked:()=>off2||!!win.__nl2,maySend});const slots2=new Slots(
win,()=>hub.player===null?void 0:hub.store.data("missions"),()=>hub.serverNow());const todo=new Todo({win,saved:saved2,signedIn:()=>hub.player!==null});const calm=new Calm(doc,saved2,settings);const groups=new Groups(
win,saved2,settings,()=>menu.place());const tablesNow=()=>attempt(()=>tables.apply(!off2&&!win.__nl2&&settings.isModuleOn("tables")));const helpNow=()=>attempt(()=>help.apply(!off2&&!win.__nl2&&settings.
isModuleOn("allyHelp")));const templatesNow=()=>{for(const part of[pve,relocate,surveys,mining])attempt(()=>part.apply(!off2&&!win.__nl2&&settings.isModuleOn("pve")));attempt(()=>templates.apply(!off2&&
!win.__nl2&&settings.isModuleOn("templates")))};const logisticsNow=()=>attempt(()=>logistics.apply(!off2&&!win.__nl2&&settings.isModuleOn("logistics")));const generalNow=()=>{for(const part of[calm,slots2,
todo,groups])attempt(()=>part.apply(!off2&&!win.__nl2&&settings.isModuleOn("general")))};const needAgain=()=>{const next=needsNow();if(next.size===needs2.size&&[...next].every(n=>needs2.has(n)))return;
needs2=next;hub.needsChanged()};const menu=new MenuBadges(doc,to=>{void go(win,to);attempt(()=>{if(to.state?.nlcHelp)help.pressed();help.check()});menu.place()},()=>hub.serverNow(),groups);let shown=null;
const yardBadge={planet:"yard-idle",moon:"moon-yard"};const reminds=id3=>BADGES.some(b=>b.id===id3&&isOn(b,settings.data))&&!board?.broken.has(id3);const mutes={muted:({kind,id:id3},what)=>!!shown?.muted(
kind,id3,what.queue,what.yard),mute:({kind,id:id3},what,until3)=>{if(hub.player!==null)saved2.mute(hub.player,kind,id3,what.queue,until3,what.yard)},now:()=>Date.now()};const picker=new Picker(doc,{...mutes,
yards:({kind,id:id3})=>shown&&reminds(yardBadge[kind])?pickerYards(shown,kind,id3):void 0,research:({kind,id:id3})=>shown&&kind==="planet"&&reminds("research-idle")?idleResearch(shown,id3):[],ready:()=>shown!==
null});const headers=new HeaderReminders(doc,{...mutes,here:()=>{const id3=game.planet()??hub.here;const p=hub.store.data("activity")?.find(x=>x.id===id3);if(!shown||!p)return null;return{at:{kind:"pl\
anet",id:p.id,name:p.name},idle:[...reminds("build-idle")?idleBuild(shown,p.id):[],...reminds(yardBadge.planet)?pickerYards(shown,"planet",p.id)??[]:[],...reminds("research-idle")?idleResearch(shown,p.
id):[]]}}});function soon(){if(drawTimer===null&&!off2)drawTimer=win.setTimeout(draw,60)}function draw(){drawTimer=null;if(off2)return;if(win.__nl2)return page.stepAside();attempt(()=>slots2.check());
attempt(()=>tables.changed());stripNow();attempt(()=>help.changed());attempt(()=>pve.check());attempt(()=>relocate.check());attempt(()=>surveys.check());attempt(()=>mining.check());attempt(()=>templates.
changed());attempt(()=>todo.check());attempt(()=>groups.check());attempt(needAgain);attempt(()=>page.check());if(off2)return;if(hub.player!==null)noteGenesis();if(hub.player===null||!settings.isModuleOn(
"badges")){const link2=hub.player===null?[]:helpLink();if(board||link2.length||linked)menu.draw({menu:new Map,tab:new Map,broken:new Set},link2);linked=link2.length>0;board=shown=null;attempt(()=>picker.
check());attempt(()=>headers.check());return}const player=hub.player;const ctx={muted:(kind,id3,queue3,yard)=>saved2.muted(player,kind,id3,queue3,yard),heavy:hub.table.heavy,artifactSlots:hub.artifactSlots,
store:hub.store,rows:{planet:hub.table.list("planet"),moon:hub.table.list("moon")},now:hub.serverNow(),idle:settings.data.idle,messages:settings.data.messages,genesisSeen:settings.data.genesisSeen,helpMinutes:settings.
data.help.minutes};shown=ctx;board=workOut(ctx,settings.data);attempt(()=>picker.check());attempt(()=>headers.check());menu.draw(board,[...extras(),...helpLink()]);linked=true}function noteGenesis(){const newest=hub.
store.data("bases")?.reports[0];const seen=settings.data.genesisSeen;if(newest===void 0){if(seen===void 0&&hub.store.get("bases"))settings.change(s=>{s.genesisSeen=0});return}const onTab=!!doc.querySelector(
'button.fleet-tab[data-fleet-tab="genesis"][aria-pressed="true"]')&&doc.visibilityState==="visible";if(seen===void 0||onTab&&newest>seen)settings.change(s=>{s.genesisSeen=newest})}function helpLink(){
return safe(()=>help.inAlliance,false)?[{menu:"help",label:tr("Ally Help"),icon:"/images/ui-icons/m-ally-help.webp",shape:true,above:"alliance",go:HELP_GO,here:()=>help.isOpen}]:[]}function extras(){const at3=path=>()=>path.
test(win.location.pathname);const moon2=(hub.store.data("activity")??[]).flatMap(p=>p.moons)[0];const out2=[];if(moon2)out2.push({menu:"moons",label:tr("Moons"),icon:"/images/moons/barren.webp",go:{path:`\
/moons/${moon2.id}`},here:at3(/^\/moons\//)});if(hub.store.data("outposts")?.length)out2.push({menu:"outposts",label:tr("Outposts"),icon:"/images/sections/outposts.webp",go:{path:"/mining",press:[OUTPOSTS_TAB]},
here:()=>false});if(hub.store.data("leader"))out2.push({menu:"leader",label:tr("Leader"),icon:"/images/ui-icons/flagship.webp",go:{path:"/leadership"},here:at3(/^\/leadership/)});return out2}settings.
onChange(()=>{if(off2)return;addStyle(doc,"nlc-hide",hideNow());logisticsNow();tablesNow();stripNow();generalNow();helpNow();templatesNow();needs2=needsNow();hub.needsChanged();soon()});saved2.onOtherTab(
name=>{if(settings.reloadIf(name))page.redraw();hub.table.otherTab(name);attempt(()=>templates.otherTab(name));attempt(()=>pve.otherTab(name));attempt(()=>relocate.otherTab(name));attempt(()=>surveys.
otherTab(name));attempt(()=>mining.otherTab(name));attempt(()=>todo.otherTab(name));if(name.startsWith("yards:")||name.startsWith(MUTES))soon()});win.addEventListener(MUTE_EVENT,soon);addStyle(doc,"nl\
c-sheet-style",TABLE_CSS);addStyle(doc,"nlc-hide",hideNow());attempt(()=>calm.apply(settings.isModuleOn("general")));whenBody(()=>{logisticsNow();tablesNow();stripNow();generalNow();helpNow();templatesNow();
needs2=needsNow()});const begin=()=>win.setTimeout(()=>{if(win.__nl2)return page.stepAside();if(!off2)hub.start()},LIMITS.startDelay);if(doc.readyState==="complete")begin();else win.addEventListener("\
load",begin,{once:true});return{stop(){if(off2)return;off2=true;stopGoing();win.removeEventListener(MUTE_EVENT,soon);for(const part of[()=>tables.stop(),()=>logistics.stop(),()=>strip.stop(),()=>help.
stop(),()=>pve.stop(),()=>relocate.stop(),()=>surveys.stop(),()=>mining.stop(),()=>notes.stop(),()=>quiet.stop(),()=>templates.stop(),()=>calm.stop(),()=>slots2.stop(),()=>todo.stop(),()=>groups.stop(),
()=>hub.stop(),()=>menu.remove(),()=>picker.remove(),()=>headers.remove(),()=>doc.getElementById("nlc-hide")?.remove(),()=>doc.getElementById("nlc-sheet-style")?.remove()])attempt(part)},page:()=>{if(!off2)
for(const part of[()=>groups.check(),()=>menu.place(),()=>picker.check(),()=>slots2.check(),()=>tables.check(),()=>headers.check(),stripNow,()=>help.check(),()=>pve.check(),()=>relocate.check(),()=>surveys.
check(),()=>mining.check(),()=>templates.check(),()=>logistics.check(),()=>todo.check(),needAgain])attempt(part)},language:()=>game.language(),relabel(){if(off2)return;for(const part of[()=>tables.apply(
false),()=>strip.stop(),()=>help.apply(false),()=>templates.apply(false),()=>pve.apply(false),()=>relocate.apply(false),()=>slots2.apply(false),()=>surveys.relabel(),()=>mining.relabel(),()=>todo.relabel(),
()=>picker.remove(),()=>headers.remove()])attempt(part);for(const part of[tablesNow,stripNow,generalNow,helpNow,templatesNow])part();soon()},trouble(id3){const b=BADGES.find(x=>x.id===id3);if(b?.module&&
!settings.isModuleOn(b.module))return tr`The ${tr(MODULES.find(m=>m.id===b.module).name)} module is off`;if(b?.needs.some(n=>hub.unavailable(n)))return hub.commandCenter?tr("The game refused the data \
for this one"):tr("Needs Command Center");return board?.broken.has(id3)?tr("Stopped working. The others are not affected"):""},tableProblem:()=>hub.table.problem,heldUntil:()=>hub.heldUntil()}}function whenBody(fn){
if(doc.body)fn();else doc.addEventListener("DOMContentLoaded",fn,{once:true})}function sayOff(){addStyle(doc,"nlc-style",CSS2);if(doc.querySelector(".nlc-note"))return;const note=el(doc,"div","nlc-not\
e");note.setAttribute("role","status");note.append(el(doc,"span","",tr("Nexus Legacy Companion is off because version 0.5 is running. To use the new one, turn 0.5 off in Tampermonkey and reload.")));const ok=el(
doc,"button","",tr("OK"));ok.type="button";ok.addEventListener("click",()=>note.remove());note.append(ok);doc.body.append(note)}function startUpdater(saved2){try{const u=new Updater({win,saved:saved2,
version:NLC_VERSION,blocked:()=>!!win.__nl2,base:`https://raw.githubusercontent.com/${"Foolio1000/nl-companion-dist"}/main/`,notes:NOTES});return version=>u.running(version)}catch(e){console.warn("[Ne\
xus Legacy Companion]",e);return()=>void 0}}var storage2=browserStorage(win);speak(gameLanguage(win));launch2(win,storage2,NLC_VERSION,()=>boot(storage2),()=>startUpdater(storage2));})();
