const rows=[
['Fantômes',
"La présence peut être invisible ou reprendre une silhouette du défunt, assez ordinaire pour être confondue un instant avec un vivant. Il s'agit d'une projection, pas d'un corps humain dormant sous un monstre.",
"Le visage reste reconnaissable tandis que des détails cessent de suivre : les yeux regardent encore après que la tête s'est tournée, les vêtements répètent un mouvement sans vent ou une blessure apparaît puis s'efface. Les formes les plus altérées privilégient des lacunes de mémoire et de continuité plutôt qu'une anatomie biologique arbitraire.",
"L'intensification dépend de l'ancre, de la volonté disponible et des circonstances. Une apparition ne signifie pas matérialisation complète ; il faut distinguer ce que l'on voit, ce qui touche la matière et ce qui affecte seulement la perception.",
"La persistance dépend d'un lien plutôt que d'une alimentation humaine ordinaire. Une âme consciente peut dialoguer ; une empreinte répétitive peut ne disposer d'aucune capacité de réponse. La mort violente ne produit pas automatiquement un Fantôme et la résolution d'un lien n'est pas une opération interchangeable entre les cas.",
"Établir une chronologie des manifestations, séparer les témoignages et rechercher un déclencheur commun. Courants d'air, défauts d'un bâtiment et objets déplacés par des vivants restent des explications à vérifier. Une ancre détruite sans compréhension peut compromettre l'identification au lieu de résoudre la présence.",
"Une personne remonte chaque soir le même escalier et s'arrête devant une porte disparue. Le joueur doit découvrir si elle attend une réponse ou si le bâtiment ne fait que rejouer un souvenir."],
['Revenants',
"Un corps restauré peut sembler humain ; un cadavre dégradé peut seulement rester immobile sous des vêtements. La discrétion varie selon l'origine du retour, et il n'existe pas de phase humaine saine garantie.",
"Le mouvement ne correspond plus à l'état des tissus. Un torse s'affaisse sans interrompre la marche, des articulations raides sont tirées par une force persistante et une voix reconnaissable passe à travers une gorge qui ne devrait plus fonctionner. La décomposition, la reconstruction ou les marques de mort doivent rester cohérentes avec le corps documenté.",
"Le passage inquiétant est souvent une remise en mouvement plutôt qu'une métamorphose. Un Revenant peut se relever sans reprendre une respiration normale. Une résistance surnaturelle ne répare pas nécessairement tendons, os et points d'appui : un corps peut continuer à vouloir agir sans pouvoir se déplacer correctement.",
"Le lien qui maintient le retour et l'entretien du corps sont deux questions différentes. Certains individus doivent protéger leurs tissus ou renouveler une stabilisation magique. La personnalité peut survivre assez bien pour permettre une vie relationnelle ; l'absence de fonctions biologiques humaines ne prouve pas l'absence de volonté.",
"Relier identité, décès, état du corps et mécanisme de retour. Vérifier si une neutralisation matérielle suffit ou si une ancre permet une reprise ultérieure. La bonne stratégie peut consister à interrompre une commande extérieure ou à accomplir une obligation plutôt qu'à détruire la personne revenue.",
"Un défunt reconnaît sa famille, mais son corps recommence chaque nuit un trajet qu'il affirme ne pas vouloir suivre. L'enquête porte sur la source du mouvement et la possibilité de lui rendre son autonomie."],
['Feux-follets',
"La forme passive est une petite manifestation lumineuse ou énergétique. Elle peut évoquer un reflet, une flamme lointaine ou une lampe, sans correspondre à une personne cachée.",
"La lumière persiste à une distance impossible à estimer et n'éclaire pas toujours son environnement comme une flamme matérielle. Elle se rapproche lorsque l'observateur s'arrête, puis recule d'un mouvement trop régulier. L'obscurité autour d'elle donne l'impression que le chemin se réduit à ce seul point.",
"Les changements d'intensité, de direction et de regroupement sont des manifestations, pas une transformation humanoïde. Les Mange-lumière absorbent des sources lumineuses ; cette propriété ne doit pas être attribuée à toutes les lueurs.",
"L'impulsion dominante peut rester simple : suivre, guider, attirer, protéger ou absorber. L'énergie post-mortem qui les forme ne conserve pas nécessairement une identité complète. Une apparente réponse à un nom peut être une réaction à la voix plutôt qu'une reconnaissance.",
"Comparer la position à des repères fixes et vérifier si plusieurs observateurs voient le même déplacement. Déterminer la destination proposée avant de suivre. Un rite spirituel doit cibler la manifestation réelle ; une lumière physique ordinaire peut produire un leurre visuel similaire.",
"Une lueur accompagne un groupe à distance constante. Lorsqu'un chemin bifurque, elle attend au-dessus d'une zone noyée : elle peut indiquer un mort sans comprendre qu'un vivant ne peut pas emprunter son trajet."],
];
const profiles=Object.fromEntries(rows.map(([name,repos,horreur,passage,quotidien,indices,rencontre])=>[name,{repos,horreur,passage,quotidien,indices,rencontre}]));
const variants={
'Âmes liées':[
"L'apparition conserve un détail intime associé à la relation : un geste, une place laissée libre ou une manière de se tenir près de quelqu'un. Lors d'une crise, la silhouette se resserre autour de cette personne jusqu'à rendre la proximité étouffante.",
"Le lien peut protéger autant que contraindre. Une séparation géographique ne suffit pas si l'ancre est relationnelle ; la personne suivie n'a pas nécessairement souhaité cette présence.",
"Comparer les manifestations avant et après les événements affectant la relation. Distinguer désir du défunt, culpabilité du vivant et obligation magique ; apaiser l'un ne règle pas automatiquement les deux autres."],
'Dames blanches':[
"La blancheur se détache d'abord comme un vêtement banal, puis le visage reste invisible même lorsqu'il devrait recevoir la lumière. L'horreur peut se concentrer sur des plis immobiles et un mouvement silencieux au bord d'un passage.",
"Avertissement, punition et répétition sont des fonctions possibles, jamais déduites de la seule apparence féminine. Le récit individuel détermine la réaction à l'approche.",
"Reconstituer les pertes et les trajets du lieu. Une apparition précédant un accident peut tenter de le prévenir plutôt que le provoquer ; comparer les cas où les témoins se sont arrêtés."],
'Écorchés du souvenir':[
"Le visage rassemble des expressions qui ne semblent pas appartenir à la même personne. Des détails empruntés apparaissent puis se défont, comme si la silhouette cherchait une identité qui ne tient plus.",
"La collecte de fragments de mémoire peut aggraver la confusion au lieu de la résoudre. La créature n'obtient pas automatiquement une biographie cohérente à partir de quelques souvenirs volés.",
"Conserver des repères extérieurs et comparer les souvenirs séparément. Rechercher l'identité originale dans des traces indépendantes ; une histoire racontée par l'esprit peut contenir plusieurs vies mêlées."],
'Égarés de brouillard':[
"Une portion du brouillard esquisse un visage, puis une autre paraît poursuivre le même mouvement plus loin. La silhouette n'est qu'une concentration temporaire d'une présence étendue.",
"La brume sert à percevoir et désorienter. Elle n'accorde pas une portée mondiale : la scène doit distinguer zone active, bordure et lieu-source.",
"Utiliser des repères matériels conservés entre les observations pour reconnaître un retour sur ses pas. Dissiper une partie de la brume peut ouvrir une sortie sans résoudre l'ancre."],
'Enfants spectres':[
"Une petite silhouette attend trop longtemps dans la même posture. Sa voix garde un besoin simple tandis que le décor rejoue les traces du drame ; aucun aspect monstrueux n'exige de détailler des blessures.",
"La détresse peut attirer l'aide sans intention de piéger. L'apparence enfantine ne garantit pas l'innocuité d'une manifestation, mais n'autorise pas à lui attribuer une cruauté adulte.",
"Identifier famille, habitudes et circonstances du décès. Une demande répétée peut être un souvenir inaccessible au dialogue ; chercher une réponse concrète liée au vécu du défunt."],
'Esprits vengeurs':[
"Le visage et la posture convergent vers un geste interrompu : désigner, retenir ou frapper. La colère rend les contours plus agressifs et les effets matériels plus fréquents.",
"La vengeance peut viser une personne, un symbole ou une erreur d'identification entretenue par une mémoire déformée. L'intensité de la conviction n'est pas une preuve de culpabilité de la cible.",
"Établir les faits du décès et confronter des éléments vérifiables. Empêcher une nouvelle violence protège les vivants et évite qu'un événement supplémentaire renforce la boucle."],
'Fantômes simples':[
"La silhouette ressemble au défunt dans une tenue cohérente avec son souvenir. Un retard dans le mouvement, une disparition derrière un obstacle trop mince ou une voix sans déplacement d'air rompent cette normalité.",
"Le degré de conscience varie : une réponse nouvelle permet de distinguer dialogue et répétition. Une manifestation peu intense peut pourtant provoquer une chute ou une décision dangereuse.",
"Noter exactement les questions et réponses, ainsi que leur contexte. Un rite ou une promesse doivent correspondre à l'attachement identifié ; leur exécution mécanique n'est pas garantie."],
'Mort lié':[
"L'ancre organise la présence : la silhouette se tourne vers elle, s'interrompt à une limite ou revient autour d'un objet déplacé. Une manifestation intense peut donner l'impression que le mort et le support partagent un même geste.",
"La classification reste une seule entrée, avec des ancres diverses. L'unicité documentaire ne signifie pas qu'un seul individu existe dans tout l'univers ; l'Alpha Premier Mort Lié reste une fiche historique distincte.",
"Identifier le support et la relation qui l'active avant toute intervention. Déplacer un objet, accomplir un serment et lever une malédiction ne sont pas des opérations équivalentes."],
'Morts répétitifs':[
"Une silhouette recommence un geste jusque dans les détails inutiles : même arrêt, même regard, même son. La répétition exacte devient inquiétante lorsqu'un vivant traverse la scène sans être reconnu.",
"L'empreinte n'est pas présumée consciente. Modifier le décor peut révéler les limites de la boucle sans lui faire comprendre le présent.",
"Comparer les séquences à intervalles réguliers et repérer ce qui change réellement. La résolution doit viser l'événement ou sa persistance ; une négociation peut n'avoir aucun interlocuteur."],
'Murmureurs':[
"La présence est d'abord un souffle trop proche, alors que l'espace reste vide. Une voix peut sembler provenir de l'intérieur d'une cloison ou se confondre avec une pensée.",
"L'effet dirige l'attention et peut séparer un groupe par de fausses urgences. Les paroles ne prouvent ni omniscience ni capacité à agir matériellement ailleurs.",
"Comparer ce que chacun a entendu et à quel endroit. Distinguer bruit physique, perception individuelle et influence mentale avant de choisir une protection adaptée."],
'Ombres errantes':[
"La forme sombre n'a plus assez de détails pour être identifiée. Elle peut rester à la lisière d'une lumière, où son contour persiste quand les ombres ordinaires changent.",
"L'observation domine le comportement établi. L'absence de visage ne fait pas de ces Fantômes des fragments du Vide ou des enfants de Noctis.",
"Relier apparitions et identité perdue ; une lumière rituelle peut aider à distinguer le contour sans restituer automatiquement la mémoire. Éviter de confondre surveillance et attaque."],
'Poltergeist':[
"Aucun corps humain ni monstre visible n'est nécessaire. L'apparence du danger se lit dans un objet qui tremble contre la gravité, une poignée qui travaille seule ou une série d'impacts qui se rapproche.",
"La violence utilise l'environnement immédiat. Masse des objets, obstacles et espaces occupés rendent la menace concrète ; une panne isolée n'établit pas une présence.",
"Éloigner les personnes des trajectoires et rechercher le centre des événements. Épuiser une manifestation peut procurer un répit, mais l'ancre reste à traiter. Une seule fiche de classification couvre les variations observées."],
'Porte-voix':[
"Une même silhouette parle avec plusieurs cadences, parfois sans déplacer les lèvres au bon moment. Les changements de voix peuvent paraître plus terrifiants qu'une déformation corporelle.",
"Le relais n'est pas nécessairement l'auteur du message. Des esprits différents peuvent fournir des fragments incompatibles sans que le Porte-voix mente volontairement.",
"Attribuer chaque message à un émetteur possible et dater son contenu. Vérifier les informations par d'autres traces avant de suivre une instruction donnée au nom des morts."],
'Spectres de guerre':[
"Des silhouettes apparaissent à des distances différentes mais accomplissent un mouvement collectif. Uniformes, sons et gestes correspondent à l'événement remémoré ; la violence peut reprendre sans adversaire visible.",
"Les vivants risquent d'être traités comme des participants d'une ancienne bataille. Le groupe peut conserver une consigne alors que chacun a perdu une part de son identité.",
"Reconstituer lignes de front, lieux de décès et restes dispersés. Un rite collectif doit répondre à cette pluralité ; l'apaisement d'un seul mort ne clôt pas nécessairement le phénomène."],
'Spectres domestiques':[
"Une silhouette occupe une chaise, puis les bruits continuent dans une autre pièce sans passage observable. La maison devient inquiétante par la répétition de gestes familiers hors de tout occupant vivant.",
"La connaissance du bâtiment permet une présence possessive. Une modification des pièces ou des habitudes peut déclencher une réaction sans constituer une profanation volontaire.",
"Comparer plans anciens, occupants et travaux récents. Distinguer l'attachement au lieu de celui à une personne ; négocier une cohabitation exige un esprit capable de comprendre."],
'Spectres errants':[
"L'apparition revient sur plusieurs routes comme si elle avait voyagé avec le témoin. Sa tenue ou sa posture conserve un détail constant malgré les changements de décor.",
"La mobilité n'implique pas l'absence d'ancre : personne, objet ou trajectoire peuvent maintenir le lien. Quitter une ville ne suffit donc pas forcément à l'éloigner.",
"Comparer les biens transportés et les compagnons présents lors de chaque événement. Repérer ce qui reste commun plutôt que consacrer successivement tous les lieux traversés."],
'Veilleurs de tombe':[
"La silhouette demeure près d'une limite funéraire, visage tourné vers l'accès. L'intensité augmente lorsqu'une main ou un outil approche l'objet protégé.",
"La garde est une mission, pas une hostilité universelle. Le gardien peut réagir à un acte précis, à une autorisation absente ou à une interprétation ancienne du devoir.",
"Identifier la sépulture, les rites et la lignée concernée. Restituer un objet ou obtenir une permission peut résoudre la confrontation sans lever définitivement la garde."],
'Veuves de sel':[
"Des tissus paraissent lourds d'eau, et des marques salines accompagnent une silhouette liée au rivage. Le son d'une respiration noyée peut apparaître loin de la mer sans exiger un corps matériel.",
"Le deuil maritime relie personne, disparition et lieu de naufrage. L'apparition peut attendre un retour plutôt que chercher une nouvelle victime.",
"Comparer listes de disparus, objets rapportés et récits de traversée. La présence de sel ne fournit pas une faiblesse automatique au sel ; la vérité du naufrage reste centrale."],
'Noyé':[
"Le corps garde les effets de l'immersion : vêtements lourds, peau altérée et eau retenue dans les replis. Il peut rester sous la surface sans respirer, puis se relever avec un bruit de tissu et de liquide.",
"L'avantage vient du déplacement immergé et de l'attraction vers l'eau. La manifestation d'eau dans les voies respiratoires d'une cible reste réservée aux cas les plus puissants déjà décrits.",
"Relier le décès au bassin et chercher ce qui provoque le retour. Mer, fleuve et profondeur sont des variations d'un seul type de Noyé ; rester hors de l'eau réduit le danger immédiat sans résoudre le lien."],
'Revenants conscients':[
"La voix et les expressions peuvent conserver une personne entière dans un corps dont les gestes montrent une rupture biologique. Une manche masque une articulation qui ne fonctionne plus comme avant.",
"L'individu peut vouloir travailler, protéger ou retrouver ses proches. Ses besoins d'entretien et sa crainte d'être identifié influencent ses choix sans les déterminer entièrement.",
"Écouter sa version du retour et chercher les traces du décès. Une négociation permet d'évaluer autonomie, mémoire et éventuelle dépendance à une force extérieure."],
'Revenants cousus':[
"Les coutures retiennent des zones de texture ou de proportions différentes. Lorsqu'un membre bouge, une autre partie du corps semble être tirée avec un léger retard.",
"Le support composite peut imposer des gestes limités ou des besoins de réparation. Les matériaux rituels ne sont pas tous interchangeables ; une couture visible n'est pas forcément le lien principal.",
"Étudier provenance du corps et rôle de chaque assemblage. Distinguer entrave mécanique, entretien et lien surnaturel avant d'intervenir sur une structure porteuse."],
'Revenants d’exécution':[
"La marque de mise à mort demeure visible dans la posture ou les tissus. La voix, le port du cou ou la démarche rappellent l'événement sans nécessiter une nouvelle transformation.",
"Le mode d'exécution peut orienter capacités et obsessions. Il ne prouve pas la culpabilité du défunt ni l'identité de la personne actuellement visée.",
"Croiser sentence, témoignages et circonstances effectives. La répétition du châtiment peut entretenir le retour ; comprendre l'injustice ou le rituel évite une fausse résolution."],
'Revenants de fosse':[
"Plusieurs corps se dégagent de la même terre, portant des fragments de vêtements et de souvenirs mêlés. Un geste commencé par l'un peut être repris par un autre.",
"La fosse collective favorise une coordination mémorielle imparfaite. Le groupe n'est pas automatiquement une conscience unique ; les identités peuvent rester partiellement distinctes.",
"Identifier le contexte collectif et préserver l'attribution des restes. Traiter un seul corps sans comprendre le lien commun peut laisser le phénomène entier actif."],
'Revenants de promesse':[
"Le corps protège un objet ou recommence un trajet avec une détermination plus durable que ses tissus. Le geste de la promesse reste lisible même lorsque la parole manque.",
"L'engagement peut être compris littéralement ou conserver une intention plus profonde. Une destination détruite rend parfois la mission impossible sans médiation.",
"Retrouver les termes, les bénéficiaires et la réalité actuelle de la promesse. Un accomplissement apparent peut échouer si le défunt attend une personne plutôt qu'un simple dépôt."],
'Revenants familiaux':[
"Un visage ancien réapparaît dans une maison où il semble connaître les portes. Des vêtements d'une autre époque coexistent avec des gestes encore familiers aux descendants.",
"Protection et persécution peuvent naître du même attachement. Les générations suivantes ne connaissent pas nécessairement l'accord ou le conflit qui maintient le retour.",
"Comparer les branches de la lignée et les événements qui provoquent une apparition. Le nom de famille seul ne suffit pas à établir qui est lié ni de quelle manière."],
'Revenants gardiens':[
"Un corps immobile paraît abandonné au seuil, jusqu'à ce que sa tête suive un geste précis. Son état ne s'améliore pas lorsqu'il se remet debout.",
"La dormance économise l'action du lien. La réaction peut dépendre d'un franchissement, d'une saisie ou d'une autorisation ; elle n'est pas nécessairement déclenchée par toute présence humaine.",
"Identifier ce qui est gardé et les termes de la mission. Une sortie volontaire du périmètre peut interrompre le combat sans délivrer le Revenant de sa charge."],
'Revenants légionnaires':[
"Les corps avancent avec une discipline que leurs blessures rendent impossible à confondre avec une troupe vivante. Les équipements sont usés différemment, mais les changements de direction restent coordonnés.",
"L'absence de peur soutient l'exécution d'ordres sans supprimer les obstacles physiques. Une unité peut conserver une mission dépassée ou être reliée à un commandement actif.",
"Reconstituer chaîne d'ordre, signaux et objectif. Rompre la coordination n'est pas nécessairement rompre la nécromancie qui maintient chaque corps."],
'Revenants nécromantiques':[
"Des gestes peuvent se suspendre au milieu d'une action lorsqu'une commande change. Les traces du procédé de retour appartiennent au corps ou au support rituel réellement utilisé.",
"Le lien avec le mage peut stabiliser, contraindre ou laisser une autonomie partielle. Toute nécromancie ne signifie donc pas asservissement total.",
"Identifier le praticien, la source et le mécanisme de contrôle. Une rupture brutale peut libérer le Revenant, le désorganiser ou supprimer la force qui le maintient : le cas doit être établi."],
'Revenants sacrifiés':[
"Le corps garde des marques dont la disposition semble volontaire. Certaines orientent les gestes ou les manifestations vers un support absent de la scène immédiate.",
"Le sacrifice fixe des obligations propres au rite. La victime revenue n'est pas présumée consentante ni loyale à l'entité qui reçoit le sacrifice.",
"Rechercher participants, support et finalité. La destruction du lieu cérémoniel ne suffit pas si le lien a été transféré dans un objet ou un autre ancrage."],
'Revenants sans visage':[
"La zone du visage a perdu les repères qui permettraient de reconnaître une personne, tandis que le reste du corps poursuit des habitudes humaines. Un nom prononcé peut interrompre un geste.",
"Le vol d'apparence ou de nom reste une possibilité individuelle, pas un pouvoir universel de Métamorphe. L'effacement peut avoir été subi plutôt que choisi.",
"Chercher des traces d'identité hors du visage : gestes, objets, récit du décès. Restituer un nom exige un lien réel ; baptiser arbitrairement le corps ne restaure pas forcément sa personne."],
'Revenants traqueurs':[
"Le corps réoriente la tête et les appuis vers la même destination malgré les détours imposés. L'usure s'accumule sans que la poursuite paraisse perdre son intention.",
"La mission peut viser une cible, un objet ou une dette. Le traqueur n'a pas besoin de haïr personnellement la personne suivie pour rester dangereux.",
"Identifier le critère de poursuite et ce qui permet de reconnaître la cible. Un changement de vêtements peut être inutile si le lien repose sur une obligation surnaturelle."],
'Feux-follets ordinaires':[
"La petite lumière flotte sans flamme matérielle évidente. Son mouvement paraît curieux plutôt que menaçant, mais sa proximité donne aux ombres une profondeur difficile à évaluer.",
"Suivre et observer ne signifie pas guider vers un lieu sûr. La faible complexité de la manifestation limite la portée des intentions qu'on peut lui attribuer.",
"Tester sa réaction à un arrêt ou un détour sans quitter un trajet repéré. La contenir demande un procédé spirituel ; une lanterne ordinaire n'est pas un réceptacle garanti."],
'Guides funéraires':[
"Une lueur attend au bord d'un passage, puis avance à un rythme qui évoque un accompagnement. Elle peut s'arrêter auprès de restes invisibles dans le décor.",
"La destination convient aux morts qu'elle accompagne, pas nécessairement aux vivants. La suivre peut donc exposer au danger sans que le guide soit malveillant.",
"Relier son trajet aux rites et aux décès récents. Un arrêt indique un point à examiner plutôt qu'une invitation automatique à franchir le seuil."],
'Lanternes des marais':[
"La lumière semble avoir une hauteur de lanterne portée, mais aucun pas ne trouble l'eau sous elle. Elle disparaît derrière des roseaux puis revient toujours un peu plus loin.",
"L'imitation rassurante modifie le trajet du voyageur. Le marais fournit lui-même une grande part du danger : eau, sol meuble et perte de repères.",
"Comparer hauteur de la lueur, reflets et profondeur réelle du trajet. Identifier le lieu-source avant une tentative de dispersion ; suivre à vue peut aggraver l'égarement."],
'Lueurs trompeuses':[
"Une fenêtre éclairée ou un feu semble promettre un refuge. Le détail se déplace lorsqu'on change d'angle, révélant une source compacte au lieu du bâtiment attendu.",
"La désorientation exploite un besoin du vivant : rejoindre, se réchauffer ou demander de l'aide. Elle ne prouve pas une lecture exhaustive de son esprit.",
"Vérifier la position du refuge par un second repère. Le défaut de cohérence spatiale distingue le leurre d'une lumière ordinaire mal estimée."],
'Mange-lumière':[
"Une bordure sombre gagne la flamme ou le halo d'une lampe. La présence se perçoit davantage par ce qu'elle éteint que par sa propre silhouette.",
"L'absorption accumule de l'énergie et crée une obscurité locale. Elle ne constitue ni le Vide ni une autorité primordiale sur la Ténèbre.",
"Comparer l'extinction des sources et la progression de la zone. Déplacer une lampe peut déplacer le point d'attraction sans supprimer la manifestation ; une protection spirituelle doit cibler le Feu-follet."],
};
module.exports={profiles,variants};
