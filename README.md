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

Hébergement mutualisé OVH (PHP 8.5, MySQL 8.4), sous-domaine popcorn.nathanaelk.fr en HTTPS. Pas d'accès SSH : tout ce
qui demande une commande se fait sur mon poste, puis j'envoie le résultat avec FileZilla (SFTP).

1. Compiler le front et le déposer dans `back/public/`, à côté de `index.php` :

```bash
cd front
npm run lint && npm run build
# copier le contenu de front/dist/ dans back/public/
```

2. Installer les dépendances de production du back (sans PHPUnit, profiler ni MakerBundle) :

```bash
cd ../back
APP_ENV=prod composer install --no-dev --optimize-autoloader
```

3. Exporter la base locale (`popcorn`) avec phpMyAdmin (http://127.0.0.1:8080) vers un fichier `popcorn.sql`, qui reste
   hors du dépôt.
4. Importer ce fichier dans la base MySQL 8.4 d'OVH, depuis l'espace client. Les migrations ne sont pas lancées sur le
   serveur : la base exportée est déjà à jour.
5. En production, remplacer le mot de passe du gérant : calculer l'empreinte sur mon poste, puis la coller dans la table
   `user` avec phpMyAdmin. La commande a besoin des outils de développement : la lancer avant l'étape 2, ou après
   l'étape 10.

```bash
php bin/console security:hash-password
```

6. Préparer sur mon poste, à part, le `.env.local` de production (celui de `back/` sert au développement et ne part
   jamais), avec trois variables (valeurs propres au serveur, jamais dans git) :
    - `APP_ENV=prod`
    - `APP_SECRET` : une clé aléatoire (`php -r 'echo bin2hex(random_bytes(16));'`)
    - `DATABASE_URL` : utilisateur, mot de passe, hôte et nom de la base d'OVH, avec `serverVersion=8.4`
7. Envoyer par SFTP (FileZilla) le dossier `back/` seulement, avec `bin/`, `config/`, `migrations/`, `public/`, `src/`,
   `vendor/`, `.env`, `composer.json`, `composer.lock` et le `.env.local` de production de l'étape 6. Ne pas envoyer :
   le `.env.local` de développement, `var/`, `tests/`, `compose.yaml`, les fichiers de mots de passe de démonstration.
   Le dossier `front/` et `.git` restent sur mon poste.
8. Le `.htaccess` de `back/public/` aiguille les requêtes : fichier existant servi tel quel, `/api` vers Symfony, le
   reste vers `index.html` (React Router). Une directive par ligne, `RewriteEngine On` en tête.
9. Vérifier : `/api/movies` répond 200 (il lit la base), `/api/current-user` répond 401 sans être connecté, et un
   rechargement de `/films` affiche la page.
10. Remettre les outils de développement sur mon poste :

```bash
composer install
```

Si `/api/movies` répond 500, vérifier `DATABASE_URL` et le nom exact du fichier : `.env.local`, sans point final.

À chaque mise à jour du back, après l'envoi, supprimer le dossier `var/cache/prod/` du serveur avec FileZilla. En
production, Symfony ne relit pas les routes ni la configuration : il garde celles de son cache, et une nouvelle route
répondrait 404. Le cache se recrée tout seul à la première requête.

## Maquettes (penpot)

Wireframe :
<https://design.penpot.app/?screen=viewer&file-id=6609c272-5279-8153-8009-198124413393&page-id=c521b79e-1ea6-8134-8009-0e7c2732ceb0&section=interactions&index=0&share-id=66f24c1b-daf1-4727-9929-29c8d92e3971>

Maquette :
<https://design.penpot.app/?screen=viewer&file-id=d8b5dc91-8a10-80c6-8009-19812e15edfb&page-id=c521b79e-1ea6-8134-8009-0e8c0481da16&section=interactions&index=0&share-id=d1400515-c289-4774-a41b-f5b3b483c7bf>

Prototype :
<https://design.penpot.app/?screen=viewer&file-id=2f1e59c9-5fbe-811a-8009-19811fde600a&page-id=c521b79e-1ea6-8134-8009-0e8c0481da16&section=interactions&index=0&share-id=e01c1018-1b82-49be-8e0f-ac0f7e819a5c>

## Crédits

Photos : Unsplash (Anne Nicole, wong zihoo, Declan Sun). Vidéos 3D créées pour le projet.
