# Job Application Tracker

Application web full-stack pour suivre ses candidatures de stages et d'emplois.

**Statut :** en cours de développement. L'environnement est en place, les fonctionnalités de suivi arrivent.

## Architecture

```mermaid
flowchart LR
  N[Navigateur] -->|":3000"| F["Frontend<br/>Next.js, TypeScript, Tailwind"]
  F -->|"HTTP / JSON :4000"| B["API<br/>Node.js, Express, TypeScript"]
  B -->|"SQL :5432"| D[("PostgreSQL 18<br/>Docker")]
```

| Dossier              | Rôle                                               |
| -------------------- | -------------------------------------------------- |
| `frontend/`          | Interface utilisateur                              |
| `backend/`           | API : seule partie qui parle à la base de données  |
| `docker-compose.yml` | Base de données de développement                   |

Prévu ensuite : stockage de fichiers (CV, lettres) sur S3.

## Installation

Prérequis : [Node.js](https://nodejs.org) 22.18 ou plus, et [Docker Desktop](https://www.docker.com/products/docker-desktop/) démarré.

1. Installer les dépendances des trois `package.json` :

   ```sh
   npm run setup
   ```

2. Copier chaque fichier d'exemple :

   | Modèle                  | Copie à créer         |
   | ----------------------- | --------------------- |
   | `.env.example`          | `.env`                |
   | `backend/.env.example`  | `backend/.env`        |
   | `frontend/.env.example` | `frontend/.env.local` |

   Remplacer `change_me` par un même mot de passe dans `.env` et `backend/.env`.

3. Lancer le projet :

   ```sh
   npm run dev
   ```

Ouvrir <http://localhost:3000> : la page doit afficher l'API et PostgreSQL connectées.

## Commandes

| Commande          | Effet                                                    |
| ----------------- | -------------------------------------------------------- |
| `npm run dev`     | Démarre la base, l'API et le frontend                    |
| `npm test`        | Lance les tests de l'API                                 |
| `npm run lint`    | Analyse le code du backend et du frontend                |
| `npm run typecheck` | Vérifie les types TypeScript du backend et du frontend |
| `npm run db:up`   | Démarre seulement la base                                |
| `npm run db:down` | Arrête la base (les données sont conservées)             |

## Routes de l'API

| Route            | Réponse                                                     |
| ---------------- | ----------------------------------------------------------- |
| `GET /`          | Nom de l'application                                        |
| `GET /health`    | `200` si l'API répond                                       |
| `GET /health/db` | `200` si PostgreSQL est joignable, `503` sinon              |
