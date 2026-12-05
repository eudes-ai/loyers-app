# Loyers App

Application mobile de gestion de loyers (biens, locataires, paiements, quittances PDF).
Projet d'apprentissage en 10 semaines, 20 h par semaine, en autodidacte.

**Stack :** JavaScript → TypeScript → React → Expo / React Native → Supabase + TanStack Query.

## Règles

1. Un commit et un push à chaque fin de séance.
2. Le livrable de la semaine tourne avant de passer à la suivante.
3. 1 h de lecture maximum par jour, le reste en code.
4. Prédiction de tête avant chaque lancement, vérification dans le terminal avant de montrer le code.
5. Une nouvelle idée de projet va dans `idees.md`, pas dans le plan.
6. Un retard rallonge le calendrier, on ne saute pas de module.
7. Aucune vraie donnée personnelle dans les exemples.

## Phase 1 : Fondations

### Semaine 1 : JavaScript, partie 1

- [x] J1 : setup, variables, types, conversions
- [x] J2 : conditions, boucles, fonctions
- [x] J3 : tableaux, `map` / `filter` / `find`, `totalLoyers` (objets faits)
- [x] J4 : `reduce`, destructuring, spread, `sort`, début de `loyers.js`
- [x] J5 : fin du livrable `loyers.js`, relecture, README

**Livrable :** script Node `loyers.js` (biens, locataires, paiements en dur) qui affiche, pour un mois donné, le statut de chaque locataire, la liste des impayés, le total encaissé et le total manquant.

### Semaine 2 : JavaScript, partie 2

- [x] J1 : modules (`import` / `export`), découper le code en fichiers
- [ ] J2 : callbacks, Promises
- [ ] J3 : `async` / `await`, `try` / `catch`
- [ ] J4 : `fetch` et JSON, appel d'une API publique
- [ ] J5 : dates en JavaScript, livrable

**Livrable :** script qui récupère des données d'une API publique, les transforme et les affiche, avec gestion d'erreurs.

### Semaine 3 : TypeScript

- [ ] J1 : installation, types de base, premières erreurs du compilateur
- [ ] J2 : `interface` et `type`, unions, propriétés optionnelles
- [ ] J3 : typer fonctions, tableaux, objets
- [ ] J4 : génériques de base, narrowing, `tsconfig`
- [ ] J5 : livrable

**Livrable :** `loyers.js` réécrit en TypeScript strict avec les types `Bien`, `Locataire`, `Paiement`.

## Phase 2 : React

### Semaine 4 : React, les bases

- [ ] J1 : setup Vite + TypeScript, JSX, composants, props
- [ ] J2 : `useState`, événements
- [ ] J3 : listes et `key`, rendu conditionnel
- [ ] J4 : formulaires contrôlés, découper une interface en composants
- [ ] J5 : livrable

**Livrable :** app web avec liste des biens, formulaire d'ajout, filtre. Données en mémoire.

### Semaine 5 : React, aller plus loin

- [ ] J1 : `useEffect`
- [ ] J2 : "You Might Not Need an Effect", cas où l'éviter
- [ ] J3 : hooks personnalisés
- [ ] J4 : remonter l'état, `useReducer` (survol)
- [ ] J5 : livrable

**Livrable :** locataires et paiements, hook de logique métier, appel à une API publique.

## Phase 3 : React Native

### Semaine 6 : React Native et Expo

- [ ] J1 : setup Expo, Expo Go sur le téléphone, composants de base
- [ ] J2 : `StyleSheet`, Flexbox
- [ ] J3 : `FlatList`, `TextInput`, `Pressable`
- [ ] J4 : `SafeAreaView`, clavier, différences iOS / Android
- [ ] J5 : livrable

**Livrable :** l'app de la semaine 5 refaite en React Native, sur le téléphone.

### Semaine 7 : navigation, formulaires, structure

- [ ] J1 : Expo Router : routes par fichiers, onglets, piles
- [ ] J2 : paramètres dynamiques, écrans détail
- [ ] J3 : React Hook Form + Zod
- [ ] J4 : structure par fonctionnalité (`features/biens`, `features/paiements`)
- [ ] J5 : livrable

**Livrable :** app multi-écrans complète (onglets, détail, création, modification, suppression), données en mémoire.

## Phase 4 : Backend et métier

### Semaine 8 : Supabase

- [ ] J1 : projet Supabase, client JS, variables d'environnement
- [ ] J2 : auth email / mot de passe, session persistante
- [ ] J3 : modélisation SQL (`biens`, `locataires`, `paiements`), routes protégées
- [ ] J4 : Row Level Security
- [ ] J5 : TanStack Query, CRUD persisté, test avec deux comptes

**Livrable :** connexion, CRUD persisté, RLS testée avec deux comptes différents.

### Semaine 9 : cœur métier

- [ ] J1 : statut de paiement calculé, modèle de paiement
- [ ] J2 : vue mensuelle des impayés
- [ ] J3 : quittance PDF (`expo-print`, `expo-sharing`)
- [ ] J4 : rappels (`expo-notifications`), `date-fns`, `Intl.NumberFormat`
- [ ] J5 : livrable

**Livrable :** enregistrer un paiement, voir les impayés du mois, générer et partager une quittance PDF.

## Phase 5 : Finition

### Semaine 10 : qualité et déploiement

- [ ] J1 : états vides, chargement, erreurs réseau
- [ ] J2 : tests Jest sur la logique des statuts
- [ ] J3 : EAS Build, build Android
- [ ] J4 : installation sur le téléphone, test avec les vraies données
- [ ] J5 : README, captures d'écran, nettoyage du dépôt, liste de ce qui ne va pas

**Livrable :** app installée sur le téléphone, utilisée pendant quelques jours avec de vraies données.
