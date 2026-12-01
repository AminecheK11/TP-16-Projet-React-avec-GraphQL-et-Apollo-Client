# TP16 — React avec GraphQL et Apollo Client

Client web réalisé pour le [TP16 du cours Architecture Microservices](https://mliaedu.toubkalit.com/student/courses/7/labs/176). Il consomme l'API GraphQL du [TP15](https://github.com/AminElaarouchi/TP15_Service_GraphQL_Spring_Boot) et utilise React, Apollo Client et Tailwind CSS.

## Fonctionnalités

- Créer un compte courant ou épargne et consulter son solde, sa date d'ouverture et ses détails.
- Effectuer un dépôt ou un retrait sur un compte, avec validation du montant et du solde disponible.
- Consulter toutes les transactions ou filtrer celles d'un compte.
- Voir les statistiques de solde, de dépôts et de retraits.
- Actualiser les listes et afficher les erreurs de connexion ou de validation.

## Démarrage

1. Démarrer le backend TP15 :

   ```powershell
   cd ../TP15_Service_GraphQL_Spring_Boot
   mvn spring-boot:run
   ```

2. Dans ce dossier TP16, installer et démarrer le client :

   ```powershell
   npm ci
   npm start
   ```

3. Ouvrir <http://localhost:3000/>. Le serveur Vite transmet `/graphql` au backend `http://127.0.0.1:8082/graphql`, ce qui permet d'utiliser une URL relative depuis le navigateur. Pour un déploiement séparé, définir `VITE_GRAPHQL_URL` au moment du build et autoriser l'origine du client côté API.

Le projet utilise Vite pour les commandes `npm start` et `npm run build` au lieu de Create React App. Tailwind CSS 3 est configuré avec PostCSS. Node.js 18 ou plus récent est nécessaire.

## Organisation

- `src/apollo/client.js` : endpoint GraphQL, cache et politique de récupération réseau.
- `src/graphql/queries.js` et `mutations.js` : opérations GraphQL correspondant au schéma réel du TP15.
- `src/graphql/types.js` et `interfaces.js` : énumérations et définitions de données JSDoc.
- `src/components/` : liste et création des comptes, formulaire et historique des transactions, statistiques.
- `src/App.jsx` et `src/index.css` : composition et interface adaptative.

L'exemple du TP16 cite `deleteCompte` et `findCompteByType` ; le schéma actuel du TP15 ne les expose pas. Le client utilise les opérations réellement disponibles : `allComptes`, `compteById`, `totalSolde`, `compteTransactions`, `allTransactions`, `transactionStats`, `saveCompte` et `addTransaction`.

## Vérification

`npm run build` a réussi : 320 modules transformés. Le client a été testé dans le navigateur avec le TP15 sur le port 8082 : création d'un compte à 1 500 MAD, dépôt de 200 MAD, retrait de 75 MAD, puis lecture de l'historique et du solde final de 1 625 MAD. La base H2 du TP15 est en mémoire ; ces données de démonstration disparaissent à l'arrêt du backend.

### Tableau de bord et détail du compte

![Tableau de bord du TP16 avec les soldes et le détail du compte](docs/tableau-de-bord.jpg)

### Historique et formulaire de transaction

![Dépôt et retrait visibles dans l'historique du TP16](docs/operations.jpg)
