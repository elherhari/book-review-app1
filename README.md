# Book Review Application

Application de revue de livres avec authentification JWT et gestion des sessions.

## Description

Cette application permet aux utilisateurs de :
- Consulter une liste de livres
- Rechercher des livres par ISBN, auteur ou titre
- S'enregistrer et se connecter
- Ajouter, modifier et supprimer des critiques de livres

## Technologies utilisées

- Node.js
- Express.js
- JWT (JSON Web Tokens)
- Express Session
- Axios

## Installation
```bash
npm install
```

## Démarrage
```bash
npm start
```

Le serveur démarre sur `http://localhost:5000`

## Routes API

### Routes publiques

- `POST /register` - Enregistrer un nouvel utilisateur
- `GET /` - Obtenir tous les livres
- `GET /isbn/:isbn` - Obtenir un livre par ISBN
- `GET /author/:author` - Obtenir les livres par auteur
- `GET /title/:title` - Obtenir les livres par titre
- `GET /review/:isbn` - Obtenir les critiques d'un livre

### Routes authentifiées

- `POST /customer/login` - Se connecter
- `PUT /customer/auth/review/:isbn` - Ajouter/Modifier une critique
- `DELETE /customer/auth/review/:isbn` - Supprimer une critique

## Auteur

elherhari

## Licence

ISC