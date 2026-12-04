# Popcorn

Site d'un cinéma indépendant fictif à Lyon : projet de certification du titre professionnel Développeur web et web
mobile (DWWM).

En ligne : https://popcorn.nathanaelk.fr (non indexé par les moteurs de recherche)

## Fonctionnalités

- **Visiteur** : programmation, fiches des films, infos pratiques, page À propos, formulaire de contact.
- **Membre** : inscription, connexion, déconnexion.
- **Gérant** : gestion des films (avec affiche) et des séances, sans chevauchement dans une même salle.

## Stack

- Front : React 19, TypeScript, Vite, Tailwind CSS 4, daisyUI 5, React Router
- Back : Symfony 8.1 en API JSON, Doctrine, Symfony Mailer (Resend)
- Base : MySQL 9.7 (Docker en local)
- Tests : PHPUnit, Oxlint

## Installation en local

Prérequis : PHP 8.4+, Composer, Node.js 22+, Symfony CLI, Docker.

```bash
# Base de données (MySQL + phpMyAdmin sur http://127.0.0.1:8080)
cd back
docker compose up -d --wait

# Back : créer back/.env.local avec DATABASE_URL (mot de passe : MYSQL_PASSWORD de compose.yaml)
composer install
php bin/console doctrine:migrations:migrate
php bin/console doctrine:fixtures:load
symfony serve -d

# Front (http://localhost:5173, /api est relayé vers Symfony)
cd ../front
npm install
npm run dev
```

## Comptes de démonstration

- En local : identifiants du gérant et du membre dans `back/src/DataFixtures/AppFixtures.php`.
- Sur le site en ligne : identifiants fournis au jury (mot de passe du gérant changé en production).

## Tests

```bash
cd back && vendor/bin/phpunit     # règle du chevauchement des séances
cd front && npm run lint && npm run build
```

## Déploiement

Hébergement mutualisé OVH (PHP 8.5, MySQL), sous-domaine popcorn.nathanaelk.fr en HTTPS.

- Le front est compilé (`npm run build`) et déposé dans `back/public/`, à côté de `index.php`.
- Un `.htaccess` aiguille les requêtes : fichier existant servi tel quel, `/api` vers Symfony, le reste vers
  `index.html` (React Router).
- La configuration de production est dans `back/.env.local` sur le serveur, jamais dans git.

## Crédits

Photos : Unsplash (Anne Nicole, wong zihoo, Declan Sun). Vidéos 3D créées pour le projet.
