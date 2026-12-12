# Plan de 24 mois : Studio de création logicielle

Ce document répond à une question : **pourquoi apprendre chaque chose, et où elle sert dans le projet final.**

## Hypothèses à connaître

- **Temps :** 20 h par semaine pendant 24 mois, soit environ 2 000 h. Si tu tiens 12 h par semaine, le calendrier devient environ 40 mois : on rallonge, on ne comprime pas.
- **Précision des estimations :** la branche B1 est détaillée semaine par semaine dans le `README.md`. Les branches suivantes sont des estimations. Chaque fin de branche contient une rétrospective où tu compares durée prévue et durée réelle, puis on réécrit la suivante avec ces chiffres.
- **Ordre :** l'USR d'abord, puis l'éditeur, les composants, les données et la logique, la génération et le backend, et enfin l'IA. L'IA vient en dernier parce qu'elle modifie l'USR : tant que son format change, elle serait à refaire.
- **Périmètre :** celui du dossier de conception, sans réduction. Le calendrier le tient en visant le MVP du dossier (applications web métier). Ce qui est hors du MVP du dossier est listé à la fin.
- **Risque principal :** B5 (génération et backend) et B6 (IA, synchronisation) sont les branches les plus dures à estimer. Si B2 à B4 dépassent leurs dates, tu coupes dans la branche concernée, tu ne repousses pas les suivantes.

## Vue d'ensemble

| Branche | Mois | Contenu | Livrable testable |
|---|---|---|---|
| B1 Socle | 1 à 3 | JavaScript, TypeScript, USR v0, validation, tests, opérations sur l'arbre, undo/redo, React, Electron | Le Studio ouvre, modifie et sauvegarde un fichier `.usr` (app loyers) |
| B2 Canvas | 4 à 7 | Bibliothèque de composants, glisser-déposer, inspecteur, arborescence, aperçu responsive | Construire une page visuellement. **Tes amis testent ici** |
| B3 Composants | 8 à 10 | Moteur de composants, composition, multi-pages, thèmes, migrations, bloc de code isolé | App multi-pages avec un composant composé réutilisable |
| B4 Données et logique | 11 à 14 | Modèles, relations, SQLite, CRUD, expressions, événements, workflows | App CRUD locale qui fonctionne |
| B5 Génération et backend | 15 à 19 | Générateur de code, runtime web, Monaco, NestJS, PostgreSQL, authentification, déploiement | App exportée qui tourne sans le Studio |
| B6 IA et stabilisation | 20 à 24 | IA sur l'USR, modifications réversibles, synchronisation, extensions, sécurité, paquetage | MVP testé par des utilisateurs |

## Règles de pilotage

1. Chaque branche finit par une démo réelle. Pas de passage à la suivante sans livrable.
2. Le dépassement maximal par branche est de 3 semaines. Au-delà, tu coupes dans la branche.
3. Une rétrospective d'une page en fin de branche : ce qui a marché, ce qui a coûté trop cher, ce qui change.
4. Dès B3, tu construis une vraie application avec ton outil. Chaque friction devient une tâche.
5. Les règles d'apprentissage du `README.md` restent valables : commentaire de 4 lignes avant chaque fonction, prédiction avant de lancer, code écrit par toi, `LEARNING.md`.
6. Une technologie du dossier (NestJS, Prisma, Redis, MinIO, WebSocket, Docker) n'entre dans le projet qu'au moment où une démo en a besoin.

---

# B1 : Socle (mois 1 à 3)

**Mois 1 :** JavaScript, TypeScript, validation et tests. **Mois 2 :** arbre, historique, React. **Mois 3 :** Electron et l'app loyers dans le Studio.

| Notion | Utilité dans le projet final |
|---|---|
| `map`, `filter`, `find`, `reduce` | Tout parcours de l'USR : lister les composants d'une page, trouver un nœud par son id, calculer des totaux, valider des références |
| Destructuring et spread | Copier et modifier l'USR sans l'abîmer. C'est la base de chaque opération de l'éditeur et de l'undo |
| Copie superficielle et profonde (`structuredClone`) | Comprendre quand un nœud copié est partagé avec l'original. Sans ça, une modification de l'inspecteur peut corrompre un autre composant |
| Modules (`import` / `export`) | Découper le Studio, le validateur, le renderer et plus tard le générateur en paquets indépendants. Les extensions s'appuieront sur le même mécanisme |
| Promises, `async` / `await`, `Promise.all` | Presque toutes les opérations du Studio sont asynchrones : lire et écrire un fichier, l'IPC Electron, les appels de base de données, les appels à l'IA, le backend |
| `try` / `catch` / `finally` et rejets de Promises | Un fichier corrompu, un réseau coupé ou une IA qui renvoie n'importe quoi ne doivent jamais planter le Studio |
| `fs/promises` et JSON | Ouvrir et sauvegarder un projet `.usr`. C'est la première fonction visible du Studio |
| Dates | Versions et horodatage de l'historique, champs de dates dans les modèles de données (l'app loyers en a besoin pour les mois) |
| Méthodes de chaînes (`slice`, `split`, `padStart`, `includes`) | Les mois sur deux chiffres, les identifiants, et plus tard le découpage d'une expression comme `{{ client.email }}` (B4) |
| Closures | Les hooks React, les gestionnaires d'événements et les fonctions d'historique capturent des variables. Sans les closures, tu auras des valeurs "périmées" sans comprendre pourquoi |
| `Object.keys`, `values`, `entries` et chaînage optionnel `?.` | Parcourir les propriétés d'un composant dans l'inspecteur, lire un champ profond de l'USR sans planter quand il manque |
| `Map` et `Set` | `Set` garantit l'unicité des ids de l'USR, `Map` sert d'index (id vers nœud) et de registre (type vers composant) |
| Classes (survol) et erreurs personnalisées (`extends Error`) | Lire du code orienté objet, et distinguer les erreurs de validation des autres. L'étude sérieuse des classes vient avant NestJS (B5) |
| TypeScript : types, unions, unions discriminées | Un nœud de l'USR est une union : `Text`, `Button`, `Container`... Le compilateur t'empêche d'oublier un cas. C'est ce qui rend le projet maintenable seul |
| Génériques, `Partial`, `Pick`, `readonly` | Typer les opérations (`modifierProps`), les registres de composants et les schémas |
| Zod | Valider l'USR à l'ouverture d'un fichier, la sortie de l'IA et plus tard les données reçues par le backend |
| Vitest et tests unitaires | Ton filet de sécurité. Sans tests, le refactoring de l'USR en B3 ou B4 casse tout sans que tu le saches |
| Récursion sur un arbre | Un USR est un arbre. Ajouter, supprimer, déplacer, rendre, générer du code : tout est récursif |
| Immutabilité | Condition de l'undo/redo, du rendu React et de la synchronisation |
| Modèle d'historique (passé, présent, futur) | Undo/redo et réversibilité des modifications de l'IA (B6) |
| `usrVersion` et migrations | Le format changera souvent. Sans migration, chaque changement invalide les projets existants |
| React : composants, props, `useState`, `useEffect`, `useReducer`, hooks | Le Studio, le canvas et le renderer sont des composants React. Le `useReducer` accueille l'historique |
| Registre type vers composant | Le coeur du renderer : l'USR dit `Button`, le registre fournit le composant qui l'affiche |
| Electron : main, renderer, preload, IPC, `contextBridge` | Le Studio est une application desktop : accès aux fichiers, aux dialogues et plus tard au terminal et à SQLite |
| Sécurité Electron (isolation, validation de l'IPC) | Le Studio ouvre des fichiers et plus tard des extensions que tu n'as pas écrits. Une IPC mal sécurisée est une faille complète |
| Sauvegarde sûre (fichier temporaire puis renommage) | Un plantage pendant l'écriture ne doit jamais détruire un projet |

**Livrable :** le Studio ouvre l'app loyers, l'affiche, modifie ses propriétés avec annuler et refaire, valide, migre et sauvegarde. Tout est couvert par des tests.

---

# B2 : Canvas (mois 4 à 7)

**Mois 4 :** mise en page CSS et bibliothèque de composants. **Mois 5 :** glisser-déposer. **Mois 6 :** inspecteur et arborescence. **Mois 7 :** responsive, performance, première série de tests par tes amis.

| Notion | Utilité dans le projet final |
|---|---|
| CSS : flexbox, grid, variables CSS | Les composants du canvas sont des conteneurs de mise en page. Les propriétés de l'inspecteur (direction, espacement, alignement) sont des propriétés CSS |
| Tokens de design (couleurs, espacements, typographie) | Les thèmes des applications générées. Une couleur principale est modifiable en un endroit |
| DOM, événements et pointer events (début du mois 4, avant dnd kit) | Le canvas repose sur le navigateur : coordonnées, sélection, propagation des événements. dnd kit en cache une partie, mais tu devras déboguer en dessous |
| Bibliothèque de 10 à 15 composants (`Container`, `Text`, `Button`, `Input`, `Image`, `Card`, `Table`, `Form`...) | C'est ce que l'utilisateur manipule. Chaque composant a un schéma de propriétés, des valeurs par défaut et un rendu |
| dnd kit | Glisser un composant de la bibliothèque vers le canvas, réordonner dans l'arborescence, déposer dans un conteneur |
| Zones de dépôt et règles de composition (qui peut contenir quoi) | Empêcher un utilisateur de produire un USR invalide, par exemple un `Button` dans un `Text` |
| Sélection, copier-coller, raccourcis clavier, redimensionnement | La différence entre un outil utilisable et un prototype |
| Inspecteur piloté par le schéma | Un éditeur de propriétés généré à partir du schéma Zod du composant : un nouveau composant n'exige pas de nouvelle interface |
| Arborescence synchronisée avec le canvas | La sélection est un état partagé, et l'arborescence est la même vue de l'USR |
| Aperçu responsive (points de rupture) | Les applications générées doivent fonctionner sur plusieurs tailles d'écran |
| Gestion d'état d'un éditeur (Zustand ou équivalent, à décider quand `useReducer` devient pénible) | Le Studio manipule un grand état partagé par beaucoup de panneaux |
| Performance React (`memo`, rendu ciblé, virtualisation d'arbre) | Une page de 500 composants ne doit pas ralentir le canvas |
| Tests de composants et tests de bout en bout (Testing Library, Playwright pour Electron) | Détecter les régressions du canvas, difficile à tester à la main |
| Bases d'accessibilité (rôles, étiquettes, clavier) | Les composants produisent du HTML accessible par défaut. Corriger plus tard est coûteux |

**Livrable :** construire visuellement la page "liste des biens" et la page "fiche locataire". Tes amis développeurs testent à la fin du mois 7.

---

# B3 : Composants (mois 8 à 10)

**Mois 8 :** moteur de composants. **Mois 9 :** composition et multi-pages. **Mois 10 :** responsive par composant, thèmes, migrations, bloc de code isolé.

| Notion | Utilité dans le projet final |
|---|---|
| Définition d'un composant (schéma de propriétés, défauts, contraintes, événements) | C'est le "moteur de composants" du dossier. Chaque composant devient une donnée, pas du code figé |
| Événements déclarés par les composants (`onClick`, `onSubmit`, `onChange`) | Les workflows du B4 se branchent dessus |
| Composition : composants composés et instances | La "Carte client" réutilisable du dossier. Une instance garde un lien avec sa définition, avec des valeurs remplacées |
| Multi-pages et routage | Une application métier a des dizaines d'écrans. Les routes sont des données de l'USR |
| Navigation et paramètres de route | La fiche d'un locataire reçoit son identifiant dans l'URL |
| Styles par point de rupture, thèmes | Un composant a des propriétés différentes sur mobile et sur desktop |
| Migrations d'USR en série | Chaque nouvelle fonction change le format. Les migrations versionnées gardent les anciens projets ouverts |
| Isolation du code personnalisé : Web Workers et iframes sandboxées (à apprendre au mois 10 : messages entre contextes, pas d'accès au DOM) | Le bloc `CustomCode` exécute du code que le Studio n'a pas écrit. `eval` et le module `vm` de Node ne sont pas des frontières de sécurité |
| Système de permissions des blocs de code | Prépare les extensions de B6 : un bloc ne reçoit que ce qu'il a déclaré |
| Premières extensions de composants (manifeste, version) | Un développeur tiers (un de tes amis) ajoute un composant sans modifier le Studio |

**Livrable :** une application multi-pages avec un composant composé réutilisable, et ton calcul `statutPaiement` exécuté dans un bloc isolé.

---

# B4 : Données et logique (mois 11 à 14)

**Mois 11 :** modèles de données et SQLite. **Mois 12 :** relations et CRUD. **Mois 13 :** variables, expressions et actions. **Mois 14 :** workflows.

| Notion | Utilité dans le projet final |
|---|---|
| SQL de base (`SELECT`, `INSERT`, `UPDATE`, jointures, index) | Le moteur de données génère des requêtes. Sans comprendre SQL, tu ne sais pas déboguer ce qu'il produit |
| Modélisation relationnelle (clés étrangères, un-à-plusieurs, plusieurs-à-plusieurs) | Les relations du dossier : un client a plusieurs commandes, un utilisateur appartient à plusieurs groupes |
| SQLite dans Electron (bibliothèque à choisir dans la doc actuelle) | Stockage local des projets et des données du Studio |
| Migrations de schéma de données | Une application dont l'utilisateur ajoute un champ doit conserver ses données |
| Types de champs et validations | Le dossier en liste 14. Chacun a un composant de saisie et une règle de validation |
| CRUD générique piloté par un modèle | Un tableau et un formulaire se déduisent d'un modèle de données. C'est le "back-office" de ton application |
| Liaison composant et donnée (tableaux, formulaires) | Un `Table` affiche les `Bien` du modèle, un `Form` crée un `Paiement` |
| Pagination, filtre, tri, agrégation | La vue mensuelle de l'app loyers filtre par mois et additionne |
| Variables et état d'application | Valeurs partagées entre composants (filtre sélectionné, utilisateur courant) |
| Expressions régulières (mois 13, ou découpage à la main) | Repérer les `{{ ... }}` dans un texte et découper une expression en éléments avant de l'évaluer |
| Langage d'expressions (analyse lexicale et syntaxique de base, évaluateur sûr) | `{{ client.email }}`, `total > 100`. Un petit langage évalué par toi, sans `eval`, pour qu'il soit sûr et analysable |
| Actions déclaratives (navigation, créer, modifier, supprimer, appel API, notification) | La liste finie des briques d'un workflow |
| Workflows : graphe d'actions avec conditions | Remplace la majorité des cas de code personnalisé |
| React Flow | L'éditeur visuel de workflows. C'est un outil de graphes, séparé du canvas de pages |
| Moteur d'exécution de workflows (validation du graphe, exécution pas à pas, erreurs) | Indépendant de l'interface, comme l'exige le dossier |

**Livrable :** l'app loyers en entier fonctionne localement (CRUD des biens, locataires, paiements, vue mensuelle des impayés), sans code en dehors des blocs `CustomCode`.

---

# B5 : Génération et backend (mois 15 à 19)

**Mois 15 :** générateur de code. **Mois 16 :** runtime web, aperçu et export. **Mois 17 :** éditeur de code intégré. **Mois 18 :** backend. **Mois 19 :** déploiement et isolation des données.

| Notion | Utilité dans le projet final |
|---|---|
| Génération par gabarits (USR vers projet React) | Le "compilateur et générateur" du dossier. Commence par des gabarits, pas par la manipulation d'arbres syntaxiques |
| Prettier, ESLint | Le code généré doit être lisible et propre, sinon l'accès au code n'a aucun intérêt |
| Vérification des types du code généré (compilateur TypeScript) | Détecter qu'un USR valide produit un projet qui ne compile pas |
| Export de projet (dossier, dépendances, `package.json`) | La portabilité : l'utilisateur récupère son application |
| Aperçu local (serveur de développement, rechargement) | Le "preview" du Studio |
| WebSocket | Rechargement en direct de l'aperçu. Plus tard, collaboration |
| Monaco Editor | Le mode Code : coloration, autocomplétion, erreurs. Les blocs `CustomCode` s'éditent dedans |
| Explorateur de fichiers et fichiers générés en lecture seule | Évite l'écrasement silencieux des modifications faites à la main (voir la règle "USR source, code résultat") |
| Node et API REST | Base du backend des applications générées |
| Classes en profondeur : héritage, `this`, décorateurs (mois 17, avant NestJS) | NestJS est construit sur des classes et des décorateurs. Sans cette base, son code ressemble à de la magie |
| NestJS (modules, contrôleurs, services, injection de dépendances) | Le backend structuré du dossier |
| PostgreSQL | Base des applications hébergées et des services de la plateforme |
| Prisma (ou autre couche d'accès) | Génération du schéma depuis les modèles de données, avec les migrations |
| Authentification (hachage de mots de passe, sessions, bibliothèque éprouvée) | Chaque application générée a des utilisateurs. Ne jamais réécrire la sécurité des mots de passe toi-même |
| Autorisations et isolation des données (RLS, tests d'accès croisés) | Les données d'une application ne doivent jamais être lisibles par une autre |
| Gestion des secrets | Les identifiants de base de données restent côté serveur, jamais dans le navigateur |
| Docker | Reproduire l'environnement et déployer |
| CI/CD (GitHub Actions) | Tests automatiques à chaque modification, déploiement reproductible |
| Stockage objet compatible S3 (licence à vérifier au moment du choix) | Fichiers et images des applications générées |
| Redis, files de tâches | Seulement si une démo en a besoin (tâches asynchrones, envoi d'e-mails) |

**Livrable :** l'app loyers exportée depuis le Studio, déployée, et qui tourne sans le Studio, avec authentification et ses propres données.

---

# B6 : IA et stabilisation (mois 20 à 24)

**Mois 20 :** appels au modèle et contexte. **Mois 21 :** modifications validées et réversibles. **Mois 22 :** synchronisation hors ligne. **Mois 23 :** extensions, sécurité, paquetage. **Mois 24 :** documentation, tests utilisateurs, MVP.

| Notion | Utilité dans le projet final |
|---|---|
| Appel d'une API de modèle de langage (clés, coûts, limites de débit, erreurs) | La couche IA du dossier. Les clés restent côté serveur |
| Appel d'outils (*tool use*) et sorties structurées | Le modèle ne produit pas du code libre : il appelle des opérations de l'éditeur (`ajouterNoeud`, `modifierProps`) |
| Construction du contexte à partir de l'USR | L'IA doit "comprendre le projet existant". Envoyer tout l'USR est impossible au-delà d'une certaine taille : il faut sélectionner |
| Validation de la sortie (Zod, invariants de l'arbre) | Une proposition invalide est rejetée avant d'abîmer le projet. La validation de B1 sert ici |
| Modifications sous forme d'opérations ou de patchs (JSON Patch) | Un diff lisible avant application, et une annulation exacte grâce à l'historique de B1 |
| Évaluation du comportement de l'IA (jeu de demandes types, vérification automatique) | Savoir si un changement de modèle ou de prompt améliore ou dégrade le résultat |
| Abstraction du fournisseur de modèles | Changer de fournisseur ou passer à un modèle local sans réécrire le Studio |
| Synchronisation hors ligne : journal d'opérations, identifiants stables, détection de conflits | Le dossier le décrit comme un projet à part entière. Commence par une version limitée (un seul utilisateur, plusieurs appareils) |
| Extensions : manifeste, permissions, versions | Un système ouvert aux développeurs tiers, sans accès complet au système |
| Audit de sécurité (Electron, IPC, extensions, isolation des données) | Avant les premiers utilisateurs extérieurs. Un audit externe ponctuel est utile ici |
| Paquetage et mise à jour du Studio (electron-builder ou Forge, signature de code, mise à jour automatique) | Distribuer le Studio à d'autres personnes qu'à toi-même |
| Journalisation et surveillance | Comprendre les pannes chez des utilisateurs que tu ne vois pas |
| Documentation (format USR, guide d'extension, guide utilisateur) | Le dossier exige un format documenté et exportable. Sans documentation, la portabilité n'est qu'une intention |

**Livrable :** le MVP du dossier, testé par des utilisateurs réels autres que toi.

---

# Hors des 24 mois

Ce sont les éléments que le dossier place lui-même après le MVP :

- Génération mobile complète (React Native et Expo, avec réutilisation de l'USR et des workflows).
- Applications desktop générées.
- Marketplace, écosystème d'extensions complet.
- Collaboration en temps réel.
- Studio web.
- Modèles IA locaux avancés.
- Déploiements multi-régions, gouvernance d'entreprise.

# Où le plan est le plus fragile

1. **B5 et B6.** Le générateur, le backend, la synchronisation et l'IA sont chacun un gros chantier. Tu les estimeras avec les durées réelles de B2 à B4, pas avec celles d'aujourd'hui.
2. **Le temps hebdomadaire.** Tout le calendrier repose sur 20 h par semaine, soutenues.
3. **L'isolation du code personnalisé.** Si elle est bâclée, une extension ou un bloc de code peut accéder à ce qu'il ne doit pas. Prévois du temps pour la comprendre.
4. **La synchronisation des modifications du code vers le visuel.** Elle n'est pas dans ce plan : la v1 va dans un seul sens (USR vers code), le code libre vit dans des blocs. Si tu veux le sens inverse, c'est un projet distinct, à étudier après B3.
