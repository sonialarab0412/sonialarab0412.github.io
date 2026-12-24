// Les 51 passages de cours de l'assistant : [fichier, titre, texte].
window.PASSAGES = [
[
"algorithmique.md",
"Complexité",
"La complexité mesure comment le temps ou la mémoire augmentent avec la taille n des données. On garde l'ordre de grandeur et on oublie les constantes. Un algorithme en O(n) double son temps quand on double les données, un algorithme en O(n²) le quadruple. O(log n) grandit si lentement qu'un milliard d'éléments ne demande qu'une trentaine d'étapes."
],
[
"algorithmique.md",
"Recherche dichotomique",
"Pour chercher dans un tableau trié, on compare avec l'élément du milieu et on élimine la moitié qui ne peut pas contenir la valeur. On recommence sur la moitié restante. Chaque étape divise le problème par deux, donc la recherche est en O(log n). Si le tableau n'est pas trié, la méthode donne des résultats faux."
],
[
"algorithmique.md",
"Tri fusion",
"Le tri fusion coupe le tableau en deux, trie chaque moitié, puis fusionne les deux parties triées. Il fait toujours de l'ordre de n log n comparaisons, même dans le pire cas. Il est stable : deux éléments égaux gardent leur ordre de départ. Son défaut est de demander un tableau supplémentaire de même taille."
],
[
"algorithmique.md",
"Tri rapide",
"Le tri rapide choisit un pivot, place les plus petits à gauche et les plus grands à droite, puis recommence de chaque côté. En moyenne il est en O(n log n) et il trie sur place. Si le pivot est toujours mal choisi, il tombe à O(n²). Tirer le pivot au hasard rend ce mauvais cas très improbable."
],
[
"algorithmique.md",
"Parcours de graphes",
"Le parcours en largeur explore d'abord tous les voisins, avec une file. Il donne le plus court chemin en nombre d'arêtes. Le parcours en profondeur suit une branche jusqu'au bout avant de revenir en arrière, avec une pile ou la récursivité. Il sert à détecter les cycles et à ordonner des tâches. Les deux sont en O(sommets + arêtes)."
],
[
"algorithmique.md",
"Algorithme de Dijkstra",
"Dijkstra calcule les plus courts chemins depuis un sommet quand les poids sont positifs. On garde une file de priorité, on choisit à chaque étape le sommet non traité le plus proche et on met à jour ses voisins. Avec un poids négatif, le résultat peut être faux : on utilise alors l'algorithme de Bellman-Ford."
],
[
"algorithmique.md",
"Programmation dynamique",
"La programmation dynamique résout un problème à partir de sous-problèmes qui se répètent, en gardant leurs résultats pour ne pas les recalculer. Le calcul naïf de Fibonacci est exponentiel, alors qu'il devient linéaire si on mémorise les valeurs. On retrouve la méthode dans le problème du sac à dos et dans la distance d'édition entre deux mots."
],
[
"apprentissage_automatique.md",
"Supervisé ou non supervisé",
"En apprentissage supervisé, chaque exemple est accompagné de la bonne réponse. On parle de classification quand on prédit une catégorie et de régression quand on prédit un nombre. En apprentissage non supervisé, il n'y a pas de réponse : l'algorithme cherche des groupes, comme les k-moyennes, ou résume les données, comme l'analyse en composantes principales."
],
[
"apprentissage_automatique.md",
"Surapprentissage",
"Un modèle surapprend quand il retient les détails et le bruit des données d'entraînement au lieu de la règle générale. Il est alors excellent sur ce qu'il a déjà vu et mauvais sur le reste. On le repère quand l'erreur de validation remonte alors que l'erreur d'entraînement continue de baisser. Remèdes : plus de données, un modèle plus simple, de la régularisation, ou un arrêt anticipé."
],
[
"apprentissage_automatique.md",
"Jeux d'entraînement, de validation et de test",
"On sépare les données en trois. L'entraînement sert à ajuster les paramètres, la validation à choisir les réglages, et le test à mesurer la qualité une seule fois, à la fin. Si on regarde le test pour faire des choix, la note finale est trop optimiste. Avec peu de données, la validation croisée fait tourner la partie mise de côté."
],
[
"apprentissage_automatique.md",
"Descente de gradient",
"La descente de gradient modifie les paramètres dans la direction qui fait baisser l'erreur le plus vite. Le taux d'apprentissage fixe la taille du pas : trop grand, l'erreur diverge ; trop petit, l'entraînement traîne. La version stochastique calcule le gradient sur un petit lot d'exemples, ce qui est plus rapide et aide à sortir des mauvais creux."
],
[
"apprentissage_automatique.md",
"Réseaux de neurones et rétropropagation",
"Un réseau de neurones enchaîne des combinaisons linéaires et des fonctions non linéaires comme ReLU. Sans ces fonctions, empiler les couches ne servirait à rien. La rétropropagation applique la règle de la chaîne, de la dernière couche vers la première, pour calculer le gradient de chaque poids en un seul passage arrière."
],
[
"apprentissage_automatique.md",
"Précision, rappel et F1",
"La précision est la part des alertes qui étaient justifiées. Le rappel est la part des vrais cas qu'on a réussi à trouver. Pour dépister une maladie, on préfère un rappel élevé, quitte à avoir de fausses alertes. Le score F1 est la moyenne harmonique des deux. Sur des classes déséquilibrées, l'exactitude seule est trompeuse."
],
[
"apprentissage_automatique.md",
"Génération augmentée par la recherche",
"Un modèle de langue peut inventer une réponse avec assurance. Avec le RAG, on cherche d'abord les passages utiles dans une base de documents, puis on les donne au modèle avec la question. Il répond à partir de ces textes et peut citer ses sources. La qualité dépend surtout de la recherche : si le bon passage n'est pas trouvé, la réponse sera mauvaise."
],
[
"bases_de_donnees.md",
"Modèle relationnel et clés",
"Les données sont rangées dans des tables faites de lignes et de colonnes. Une clé primaire identifie chaque ligne de façon unique. Une clé étrangère reprend la clé primaire d'une autre table et crée un lien entre les deux. Le système refuse alors d'enregistrer une commande dont le client n'existe pas : c'est l'intégrité référentielle."
],
[
"bases_de_donnees.md",
"Jointures",
"Une jointure combine les lignes de deux tables selon une condition. Avec INNER JOIN, on ne garde que les lignes qui ont une correspondance des deux côtés. Avec LEFT JOIN, on garde toutes les lignes de la table de gauche et on complète par NULL quand il manque une correspondance. C'est utile pour lister aussi les clients qui n'ont rien commandé."
],
[
"bases_de_donnees.md",
"Normalisation",
"Normaliser, c'est découper les tables pour ne pas répéter la même information. En première forme normale, chaque case contient une seule valeur. En deuxième, chaque colonne dépend de toute la clé. En troisième, une colonne ne dépend pas d'une autre colonne qui n'est pas une clé. On évite ainsi les anomalies de mise à jour, au prix de jointures plus nombreuses."
],
[
"bases_de_donnees.md",
"Index",
"Un index évite de parcourir toute la table. Le plus courant est l'arbre B+, qui retrouve une valeur en quelques accès au disque et permet aussi les recherches par intervalle. Un index prend de la place et ralentit les écritures, car il faut le tenir à jour. On en crée donc surtout sur les colonnes souvent utilisées dans WHERE ou dans une jointure."
],
[
"bases_de_donnees.md",
"Transactions ACID",
"Une transaction regroupe plusieurs opérations qui réussissent toutes ou échouent toutes. ACID résume quatre garanties : atomicité, cohérence, isolation, durabilité. Pendant un virement, on ne peut pas débiter un compte sans créditer l'autre. COMMIT valide la transaction et ROLLBACK l'annule. L'isolation évite que deux transactions simultanées se marchent dessus."
],
[
"bases_de_donnees.md",
"Agrégation",
"GROUP BY rassemble les lignes qui ont la même valeur, puis une fonction comme COUNT, SUM ou AVG calcule un résultat par groupe. WHERE filtre les lignes avant le regroupement, HAVING filtre les groupes après. Pour garder les villes de plus de cent clients, il faut donc HAVING COUNT(*) > 100."
],
[
"genie_logiciel.md",
"Gestion de versions avec Git",
"Git garde l'historique d'un projet sous forme de commits. Une branche permet de travailler sur une nouveauté sans toucher à la version principale. On la fusionne ensuite avec `merge`. Un conflit apparaît quand deux branches ont modifié les mêmes lignes : il faut alors choisir à la main ce que l'on garde. `git revert` annule un commit sans effacer l'historique."
],
[
"genie_logiciel.md",
"Tests",
"Un test unitaire vérifie une petite partie du code, isolée du reste. Un test d'intégration vérifie que plusieurs parties fonctionnent ensemble. Un test de non-régression empêche un bug corrigé de revenir. La couverture mesure la part du code exécutée par les tests, mais une couverture de 100 % ne prouve pas que le programme est juste."
],
[
"genie_logiciel.md",
"Intégration continue",
"À chaque envoi de code, un serveur construit le projet et lance tous les tests automatiquement. On découvre ainsi une erreur quelques minutes après l'avoir introduite, quand elle est encore facile à trouver. Le déploiement continu va plus loin et met en ligne chaque version qui passe les tests."
],
[
"genie_logiciel.md",
"Patrons de conception",
"Un patron de conception est une solution connue à un problème fréquent. Le patron Observateur prévient automatiquement des objets quand un autre change. Le patron Stratégie permet de changer d'algorithme sans modifier le code qui l'appelle. Le Singleton garantit une seule instance, mais il complique les tests car il crée un état global."
],
[
"genie_logiciel.md",
"Méthodes agiles",
"Une équipe agile livre souvent de petites versions et s'adapte aux retours. En Scrum, le travail est découpé en sprints de une à quatre semaines, avec une courte réunion chaque jour et une rétrospective à la fin. Le cycle en V fait l'inverse : tout est spécifié au début, ce qui convient quand les besoins ne bougent pas."
],
[
"genie_logiciel.md",
"Diagrammes UML",
"UML décrit un logiciel avec des schémas. Le diagramme de cas d'utilisation montre ce que chaque acteur peut faire. Le diagramme de classes montre les classes, leurs attributs et leurs liens. Le diagramme de séquence montre, dans le temps, les messages échangés entre les objets pendant un scénario."
],
[
"probabilites.md",
"Espérance et variance",
"L'espérance est la moyenne des valeurs possibles, pondérées par leurs probabilités. Pour un dé équilibré, elle vaut 3,5. La variance mesure la dispersion autour de cette moyenne et l'écart type est sa racine carrée. L'espérance d'une somme est toujours la somme des espérances. Pour la variance, c'est vrai seulement si les variables sont non corrélées."
],
[
"probabilites.md",
"Formule de Bayes",
"La formule de Bayes permet de retourner une probabilité conditionnelle : P(A|B) = P(B|A) P(A) / P(B). Exemple : une maladie touche une personne sur mille et le test se trompe dans 1 % des cas. Après un test positif, la probabilité d'être vraiment malade n'est que d'environ 9 %, car les faux positifs sont bien plus nombreux que les malades."
],
[
"probabilites.md",
"Loi des grands nombres",
"Quand on répète une expérience un grand nombre de fois, la moyenne observée se rapproche de l'espérance. C'est ce qui justifie d'estimer une probabilité par une fréquence. La méthode de Monte-Carlo s'appuie dessus : on tire des points au hasard pour estimer une intégrale ou le nombre pi."
],
[
"probabilites.md",
"Théorème central limite",
"La somme de nombreuses variables indépendantes de même loi suit à peu près une loi normale, quelle que soit la loi de départ, si la variance est finie. L'erreur sur une moyenne diminue comme 1 sur racine de n : pour être deux fois plus précis, il faut quatre fois plus de données. C'est la base des intervalles de confiance."
],
[
"probabilites.md",
"Lois usuelles",
"La loi de Bernoulli décrit une expérience à deux issues. La loi binomiale compte les succès sur n essais indépendants. La loi de Poisson modélise le nombre d'événements rares sur une durée, comme les appels reçus en une heure. La loi exponentielle modélise le temps d'attente entre deux de ces événements, et elle est sans mémoire."
],
[
"probabilites.md",
"Test statistique",
"Un test compare une hypothèse de départ, dite nulle, aux données observées. La p-valeur est la probabilité d'obtenir un résultat au moins aussi extrême si l'hypothèse nulle est vraie. Si elle passe sous un seuil fixé à l'avance, souvent 5 %, on rejette l'hypothèse. Une petite p-valeur ne dit pas que l'effet est grand, seulement qu'il est difficile à expliquer par le hasard."
],
[
"programmation_objet.md",
"Classe et objet",
"Une classe est un modèle qui décrit des attributs et des méthodes. Un objet est une instance de cette classe, créée avec `new` en Java. Le constructeur initialise les attributs. Un attribut déclaré `static` appartient à la classe et non à chaque objet : il n'en existe qu'un seul exemplaire, partagé par toutes les instances."
],
[
"programmation_objet.md",
"Encapsulation",
"Encapsuler, c'est cacher les détails internes d'un objet et n'exposer que ce qui est utile. On déclare les attributs `private` et on passe par des méthodes publiques. L'objet peut alors vérifier les valeurs reçues, et on peut changer son fonctionnement interne sans casser le code qui l'utilise."
],
[
"programmation_objet.md",
"Héritage et polymorphisme",
"Une classe fille hérite des attributs et des méthodes de sa classe mère, et peut en redéfinir certaines. Grâce au polymorphisme, une variable de type `Animal` peut contenir un `Chien`, et l'appel `parler()` exécute la version du chien. Le choix se fait à l'exécution, selon le type réel de l'objet : c'est la liaison dynamique."
],
[
"programmation_objet.md",
"Interface et classe abstraite",
"Une interface déclare ce que l'on doit savoir faire, sans dire comment. Une classe peut implémenter plusieurs interfaces, alors qu'elle n'hérite que d'une seule classe en Java. Une classe abstraite ne peut pas être instanciée non plus, mais elle peut contenir des attributs et du code commun à ses classes filles."
],
[
"programmation_objet.md",
"Exceptions",
"Une exception signale un problème et interrompt le déroulement normal. On la lance avec `throw` et on la traite dans un bloc `try` suivi de `catch`. Le bloc `finally` s'exécute dans tous les cas, par exemple pour fermer un fichier. En Java, les exceptions contrôlées doivent être attrapées ou déclarées avec `throws`."
],
[
"programmation_objet.md",
"Généricité et collections",
"La généricité permet d'écrire `List<String>` au lieu d'une liste de n'importe quoi. Le compilateur vérifie les types et évite les conversions. Une `ArrayList` accède vite à un élément par son indice. Une `HashMap` associe une clé à une valeur et la retrouve en temps constant en moyenne, à condition de bien définir `equals` et `hashCode` ensemble."
],
[
"reseaux.md",
"Modèle en couches",
"Une communication est découpée en couches, chacune utilisant les services de celle du dessous. Le modèle TCP/IP en compte quatre : accès au réseau, internet, transport et application. À l'envoi, chaque couche ajoute son en-tête : c'est l'encapsulation. À la réception, chaque couche retire le sien. On peut ainsi changer le Wi-Fi pour un câble sans toucher au navigateur."
],
[
"reseaux.md",
"TCP",
"TCP ouvre une connexion en trois échanges : SYN, SYN-ACK, ACK. Il numérote les octets, attend des accusés de réception et renvoie ce qui s'est perdu. Les données arrivent donc complètes et dans l'ordre. TCP adapte aussi son débit : la fenêtre de réception protège le destinataire et le contrôle de congestion protège le réseau."
],
[
"reseaux.md",
"UDP",
"UDP envoie des datagrammes sans établir de connexion. Rien ne garantit leur arrivée ni leur ordre, mais l'en-tête est minuscule et il n'y a aucune attente. On le choisit quand une donnée en retard ne sert plus à rien : appel vocal, jeu en ligne, diffusion vidéo en direct. Les requêtes DNS l'utilisent aussi car elles tiennent en un seul paquet."
],
[
"reseaux.md",
"Adresses IP et sous-réseaux",
"Une adresse IPv4 tient sur 32 bits. Le masque sépare la partie réseau de la partie machine : dans 192.168.1.0/24, les 24 premiers bits désignent le réseau et il reste 254 adresses utilisables pour les machines. Deux machines du même sous-réseau se parlent directement. Sinon, elles passent par une passerelle, c'est-à-dire un routeur."
],
[
"reseaux.md",
"Routage",
"Un routeur lit l'adresse de destination de chaque paquet et cherche dans sa table la route la plus précise, celle qui a le plus long préfixe commun. OSPF calcule les plus courts chemins à l'intérieur d'un réseau, avec l'algorithme de Dijkstra. BGP échange les routes entre opérateurs et tient compte de leurs accords, pas seulement de la distance."
],
[
"reseaux.md",
"DNS",
"Le DNS traduit un nom de domaine en adresse IP. Le résolveur interroge d'abord un serveur racine, puis celui de l'extension, puis le serveur qui fait autorité sur le domaine. La réponse est gardée en cache pendant une durée fixée par le TTL. Un enregistrement A donne une adresse IPv4, un enregistrement MX indique le serveur de courrier."
],
[
"reseaux.md",
"HTTP et HTTPS",
"HTTP est un protocole de requêtes et de réponses. GET demande une ressource, POST envoie des données. Le code 200 annonce un succès, 404 une page introuvable et 500 une erreur du serveur. HTTP ne garde aucun souvenir d'une requête à l'autre, d'où l'usage des cookies. HTTPS ajoute TLS, qui chiffre l'échange et vérifie l'identité du site avec un certificat."
],
[
"systemes.md",
"Processus et threads",
"Un processus est un programme en cours d'exécution. Il possède son propre espace mémoire, ses fichiers ouverts et au moins un fil d'exécution. Les threads d'un même processus partagent la mémoire et les fichiers, mais chacun a sa pile et ses registres. Créer un thread coûte donc moins cher que créer un processus. En contrepartie, une erreur dans un thread peut faire tomber tout le processus."
],
[
"systemes.md",
"Ordonnancement",
"L'ordonnanceur choisit quel processus utilise le processeur. Avec le tourniquet, chaque processus reçoit un petit quantum de temps, puis passe son tour. Avec une politique par priorité, le plus prioritaire passe d'abord, au risque d'une famine pour les autres. Passer d'un processus à l'autre demande un changement de contexte : on sauvegarde les registres de l'un et on restaure ceux de l'autre."
],
[
"systemes.md",
"Mémoire virtuelle et pagination",
"Chaque processus voit une grande mémoire continue qui n'existe pas vraiment : c'est la mémoire virtuelle. Elle est découpée en pages, et la table des pages indique où chaque page se trouve en mémoire physique. Si la page demandée n'est pas chargée, un défaut de page se produit et le système va la lire sur le disque. Le TLB est un petit cache qui accélère la traduction des adresses."
],
[
"systemes.md",
"Section critique et exclusion mutuelle",
"Une section critique est une partie du code qui modifie une donnée partagée. Si deux threads l'exécutent en même temps, le résultat dépend de l'ordre d'exécution : c'est une condition de concurrence. Un verrou, ou mutex, garantit qu'un seul thread entre à la fois. Un sémaphore généralise l'idée avec un compteur, pour laisser entrer un nombre limité de threads."
],
[
"systemes.md",
"Interblocage",
"Il y a interblocage quand plusieurs processus s'attendent mutuellement et que plus personne n'avance. Quatre conditions doivent être réunies : exclusion mutuelle, détention et attente, pas de réquisition, attente circulaire. Pour l'éviter, il suffit d'en casser une. La méthode la plus courante consiste à toujours prendre les verrous dans le même ordre."
],
[
"systemes.md",
"Appels système",
"Un programme ordinaire tourne en mode utilisateur et n'a pas le droit de toucher directement au matériel. Pour lire un fichier ou envoyer un paquet, il fait un appel système. Le processeur passe alors en mode noyau, le système vérifie les droits, exécute la demande, puis rend la main. Sous Unix, `fork` crée une copie du processus et `exec` remplace son programme."
]
];
