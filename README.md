# SmartExpense — Frontend (`smart-expense-frontend`)

Interface web de **SmartExpense**, écrite en Next.js. Elle est servie sous le chemin `/depenses` et ne
parle au Kernel-Core de Yowyob qu'à travers son BFF : une route côté serveur qui ajoute la clé de
l'application, que le navigateur ne voit jamais.

Le projet a été généré par yow_devstarter (Yowyob Initializr) : structure, BFF minimal et clients Kernel
génériques. Les écrans, la session et la connexion par YowAuth sont à écrire par l'équipe.

Dépôt jumeau : [smart-expense-api](https://github.com/ESF-2026-2027/smart-expense-api), le backend Spring Boot.

## En bref

1. Accepter l'invitation à l'organisation GitHub `ESF-2026-2027`, puis installer Node.js 22 ([§ 3](#3-prérequis)).
2. Cloner le dépôt et installer les dépendances avec `npm ci` ([§ 4.1 et 4.2](#4-installation-pas-à-pas)).
3. Copier `.env.example` en `.env.local` et y mettre la clé Kernel transmise par P1 ([§ 4.3](#43-créer-le-fichier-envlocal)).
4. Lancer `npm run dev`, puis ouvrir http://localhost:3000/depenses ([§ 4.4](#44-lancer-lapplication)).
5. Avant chaque push : `npm run typecheck`, `npm run lint` et `npm run build` ([§ 7](#7-commandes-et-intégration-continue)).
6. Travailler sur sa propre branche, jamais sur `main`, et ouvrir une pull request vers `main` ([§ 9](#9-travailler-en-équipe)).

## Sommaire

1. [État du projet](#1-état-du-projet)
2. [Pile technique](#2-pile-technique)
3. [Prérequis](#3-prérequis)
4. [Installation pas à pas](#4-installation-pas-à-pas)
5. [Variables d'environnement](#5-variables-denvironnement)
6. [Organisation du code](#6-organisation-du-code)
7. [Commandes et intégration continue](#7-commandes-et-intégration-continue)
8. [Kernel, BFF et connexion](#8-kernel-bff-et-connexion)
9. [Travailler en équipe](#9-travailler-en-équipe)
10. [Docker](#10-docker)
11. [Production Yowyob](#11-production-yowyob)
12. [Dépannage](#12-dépannage)
13. [Documents de référence](#13-documents-de-référence)

## 1. État du projet

Situation au 23 décembre 2026.

**Ce qui fonctionne**

- La page d'accueil générée, sur http://localhost:3000/depenses.
- Le BFF `/depenses/api/kernel/…`, qui relaie vers le Kernel en ajoutant les identifiants de l'application.
- Les clients Kernel génériques : auth, roles, organization, notification, file.
- La CI GitHub Actions : lint, vérification des types et build à chaque push, avec un rapport en cas d'échec ([§ 7](#7-commandes-et-intégration-continue)).
- L'accès au Kernel de développement : nos identifiants y sont acceptés.
- Le thème et les composants communs ([§ 6](#6-organisation-du-code)).
- En développement, la situation des budgets (`/depenses/budgets`) et les prévisions
  (`/depenses/budgets/previsions`), avec le backend lancé en `SPRING_PROFILES_ACTIVE=local,bouchon,jeton-fictif`.

**Ce qui reste à faire** (détail dans le document de répartition, § 13)

- La connexion par YowAuth, la session, son rafraîchissement, la déconnexion et `proxy.ts` (lot E, P8).
- Le relais vers notre API `smart-expense-api` (lot E). En attendant, `BACKEND_DIRECT_URL` relie `npm run dev`
  au backend local ; à supprimer ensuite de `next.config.ts` et de `.env.example`.
- Les autres écrans métier (P8, puis chaque lot pour ses écrans).
- Les tests du front : aucun outil de test n'est encore installé.
- Les règles de protection de la branche `main`, pas encore actives.

Depuis le 23 décembre, le Kernel de développement accepte nos identifiants ; celui de production les
refuse encore (voir [§ 8](#8-kernel-bff-et-connexion)).

## 2. Pile technique

| Élément | Version | Rôle |
| --- | --- | --- |
| Next.js | 16.5.3 | App Router, Turbopack en développement, sortie `standalone` pour Docker |
| React | 19.3.1 | Interface |
| TypeScript | 6.0.3 | Typage, en mode strict |
| TanStack Query | 5.108.9 | Cache et état des appels (à brancher) |
| Tailwind CSS | 4.3.5 | Styles, avec le thème de `src/theme/globals.css` |
| Zustand | 5.1.1 | État d'interface seulement (`src/stores/`) |
| zod | 4.6.7 | Validation des données (à brancher) |
| ESLint | 9.39.5, avec `eslint-config-next` 16.5.3 | Règles Next.js et TypeScript |
| Node.js | 22 | Version de la CI et de l'image Docker |

Les versions sont figées : `.npmrc` enregistre toute nouvelle dépendance en version exacte
(`save-exact=true`), et `package-lock.json` est commité.

## 3. Prérequis

| Outil | Version | Vérifier avec |
| --- | --- | --- |
| Git | récent ; sous Windows, Git for Windows, qui inclut Git Credential Manager | `git --version` |
| Node.js | 22 LTS, avec npm 10 | `node -v` et `npm -v` |
| Docker Desktop (facultatif) | récent, seulement pour construire l'image | `docker version` |
| Éditeur | VS Code avec l'extension ESLint, ou WebStorm | — |
| GitHub CLI (facultatif) | récent, pour les pull requests et la CI depuis le terminal | `gh --version` |

Le backend n'est pas nécessaire pour l'instant : le frontend ne l'appelle pas encore.

Les dépôts sont privés. Acceptez d'abord l'invitation à l'organisation `ESF-2026-2027`, reçue par
e-mail ou visible sur https://github.com/ESF-2026-2027. Au premier `git clone`, Git Credential Manager
ouvre le navigateur pour vous connecter à GitHub. Hors de Windows, utilisez un jeton d'accès personnel
ou une clé SSH.

## 4. Installation pas à pas

### 4.1 Cloner le dépôt

```bash
git clone https://github.com/ESF-2026-2027/smart-expense-frontend.git
cd smart-expense-frontend
```

### 4.2 Installer les dépendances

```bash
npm ci
```

`npm ci` installe exactement les versions de `package-lock.json`, comme la CI. Réservez `npm install`
à l'ajout d'une dépendance ([§ 9](#9-travailler-en-équipe)) : lancé sans argument, il peut réécrire le
fichier de verrouillage.

### 4.3 Créer le fichier .env.local

```bash
cp .env.example .env.local              # Bash
Copy-Item .env.example .env.local       # PowerShell
```

Next.js lit `.env.local` tout seul, en développement comme au build. Git l'ignore : ne le commitez
jamais. Renseignez `KERNEL_API_KEY` avec la clé que P1 vous transmet en message privé, et vérifiez que
`KERNEL_BASE_URL` vaut `https://kernel-core-dev.yowyob.com`, le seul Kernel où notre ClientApplication
est validée. Les autres valeurs du modèle conviennent en local.

Nommez-le bien `.env.local`, et non `.env`. `docker-compose.yml` lit `.env.local`, et `next build`
recopie un fichier `.env` dans sa sortie `standalone`, donc dans l'image Docker.

### 4.4 Lancer l'application

```bash
npm run dev
```

Ouvrez http://localhost:3000/depenses. L'adresse http://localhost:3000 seule répond 404 : l'application
est servie sous `/depenses` (`basePath` de `next.config.ts`).

### 4.5 Vérifier

La page affiche la carte « Kernel client prêt ». Pour tester le BFF :

```bash
curl -i http://localhost:3000/depenses/api/kernel/api/roles
curl -i http://localhost:3000/depenses/api/kernel/oauth2/introspect
```

La première requête traverse le BFF et revient du Kernel avec un `403` (« droits insuffisants pour
cette action ») : c'est normal sans session utilisateur. La seconde est refusée par le BFF
lui-même (`403`, `PATH_NOT_ALLOWED`), car ce chemin est hors de `KERNEL_ALLOWED_PATH_PREFIXES`. Sous
Windows PowerShell, écrivez `curl.exe`, car `curl` seul y désigne `Invoke-WebRequest`.

## 5. Variables d'environnement

| Variable | Lue par | Rôle | Valeur du modèle | Secret |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_APP_NAME` | navigateur | Nom de l'application | `smart-expense-f` | non |
| `APP_HOST` | production | Domaine servi par Traefik (`docker-compose.prod.yml`) | `demo.yowyob.com` | non |
| `CONTAINER_NAME` | production | Nom du conteneur | `smart-expense-f` | non |
| `NEXT_PUBLIC_API_URL` | navigateur | Base des appels de `kernelFetch` : le BFF | `/depenses/api/kernel` | non |
| `BACKEND_DIRECT_URL` | serveur, `npm run dev` seulement | Backend appelé sans jeton, en attendant le relais (P8) | `http://localhost:8080` | non |
| `NEXT_PUBLIC_KERNEL_TENANT_ID` | navigateur | Tenant envoyé dans `X-Tenant-Id` | `11111111-1111-1111-1111-111111111111` (fictif) | non |
| `NEXT_PUBLIC_KERNEL_CLIENT_ID` | navigateur | Identifiant public de l'application | `smart-expense-1a79fcc5` | non |
| `KERNEL_BASE_URL` | BFF | Adresse du Kernel | `https://kernel-core-dev.yowyob.com` | non |
| `KERNEL_CLIENT_ID` | BFF | Identifiant envoyé dans `X-Client-Id` | `smart-expense-1a79fcc5` | non |
| `KERNEL_API_KEY` | BFF | Clé envoyée dans `X-Api-Key` | vide, fournie par P1 | **oui** |
| `KERNEL_TENANT_ID` | BFF | Tenant par défaut, si le navigateur n'en envoie pas | `11111111-1111-1111-1111-111111111111` (fictif) | non |
| `KERNEL_ALLOWED_PATH_PREFIXES` | BFF | Chemins du Kernel que le BFF accepte de relayer, séparés par des virgules | `api/` | non |

- Une variable `NEXT_PUBLIC_…` est recopiée dans le JavaScript envoyé au navigateur, au moment du build.
  Elle est donc publique et ne doit jamais contenir de secret. Après l'avoir changée, relancez
  `npm run dev`, ou reconstruisez.
- Les autres variables restent sur le serveur ; le BFF les lit à l'exécution.
- L'image construite par la CI ne connaît aucune variable `NEXT_PUBLIC_…`, puisque le dépôt n'a pas de
  `.env.local`. Le code doit donc prévoir une valeur par défaut, comme `kernelFetch`, qui retombe sur
  `/depenses/api/kernel`.
- `KERNEL_ALLOWED_PATH_PREFIXES` vaut `api/`, soit tout le Kernel. Restreignez-le aux services réellement
  appelés dès que les écrans arrivent, par exemple `api/auth/,api/organizations/,api/files/`.
- La connexion par YowAuth ajoutera des variables (adresse du portail, adresse de retour). P8 les
  ajoutera à `.env.example` avec son module.

## 6. Organisation du code

```text
app/                                  routes (App Router), toutes servies sous /depenses
├── layout.tsx                        mise en page commune (lang="fr")
├── page.tsx                          page d'accueil : /depenses
└── api/kernel/[...path]/route.ts     BFF : /depenses/api/kernel/* vers le Kernel
src/
├── features/                         un dossier par fonctionnalité (home/ pour l'accueil)
├── components/                       composants communs, à importer depuis @/components
├── lib/                              utilitaires, dont montant.ts (montants en FCFA)
├── stores/                           magasins Zustand : état d'interface seulement
├── kernel/
│   ├── kernelClient.ts               kernelFetch : appel typé, délai de 10 s, erreur KernelApiError
│   ├── generated/                    un client par service du Kernel
│   └── server/kernelProxy.ts         logique du BFF, côté serveur uniquement
└── theme/globals.css                 styles globaux
public/                               fichiers statiques
```

- Une page `app/budgets/page.tsx` répond sur `/depenses/budgets`. `<Link href="/budgets">` ajoute le
  préfixe tout seul ; `fetch`, `<img>` et `next/image` ne l'ajoutent pas : écrivez `/depenses/…`.
- L'alias `@/` désigne `src/` : `import { organizationClient } from "@/kernel/generated";`.
- L'arborescence définitive (celle-ci ou un dossier `shared/`) sera fixée par P8 au sprint 0.

### Composants communs et thème

Catalogue, avec `npm run dev` : http://localhost:3000/depenses/composants (404 en production).

- **Composants** : `Bouton`, `Champ`, `ChampMontant`, `ChampListe`, `ChampTexte`, `Carte`, `Etiquette`,
  `Jauge`, `Message`, `Montant`, `EtatVide`, `Chargement`. Exemple :
  `import { Bouton, Montant } from "@/components";`.
- **Couleurs** : utiliser celles du thème (`bg-marque`, `text-discret`, `bg-succes-clair`), jamais
  celles de Tailwind (`bg-violet-600`). Elles se changent dans `src/theme/globals.css`.
- **Montants** : `<Montant valeur={12500} />` pour afficher, `lireMontant` (`@/lib/montant`) pour lire une
  saisie. Aucun calcul de budget dans le front : il vient du backend.
- **Confirmation d'une action** : `useAvis` (`@/stores/avis`), par exemple
  `ajouter("succes", "Dépense enregistrée")`.
- P7 tient ces fichiers : lui demander un composant manquant plutôt que d'en créer un second.

Appel au Kernel depuis le code du navigateur :

```ts
import { organizationClient } from "@/kernel/generated";

// Appelle /depenses/api/kernel/api/organizations, donc le Kernel à travers le BFF.
async function chargerOrganisations() {
  return organizationClient.get<unknown[]>();
}
```

`kernelFetch` part d'une adresse relative : il ne fonctionne que dans le navigateur, depuis un composant
client (`"use client"`). Un appel côté serveur demandera une adresse absolue ; P8 fixera ce point avec
la session. N'importez jamais `src/kernel/server/` depuis un composant client.

## 7. Commandes et intégration continue

| Commande | Rôle | Lancée par la CI |
| --- | --- | --- |
| `npm run dev` | Serveur de développement, avec rechargement à chaud | — |
| `npm run typecheck` | Vérification TypeScript (`tsc --noEmit`) | oui |
| `npm run build` | Build de production (sortie `standalone`) | oui |
| `npm run lint` | ESLint (`eslint .`) | oui |

| Workflow | Déclenchement | Ce qu'il fait |
| --- | --- | --- |
| `ci.yml` (job `web`) | chaque push, sur toute branche ; chaque pull request vers `main` | Vérifie le contrat de `docker-compose.prod.yml`, puis lance `npm ci`, `npm run lint`, `npm run typecheck` et `npm run build` avec Node 22 ; en cas d'échec, rapport et issue (ci-dessous) |
| `docker-publish.yml` | push sur `main`, étiquette `v*.*.*`, ou lancement manuel | Construit l'image et la publie sur `ghcr.io/esf-2026-2027/smart-expense-frontend` (étiquettes `main` et `sha-…`) |
| `deploy.yml` | lancement manuel seulement | Déploiement, en attente : le serveur et ses secrets ne sont pas prêts |

Pour rejouer la CI sur votre poste (sous Windows, depuis Git Bash) :

```bash
bash scripts/check-production-compose.sh . docker-compose.prod.yml web smart-expense-f
npm ci && npm run lint && npm run typecheck && npm run build
```

### Quand la CI échoue

La dernière étape de `ci.yml` lance `scripts/rapport-ci.mjs`. Il lit la sortie de chaque étape, gardée
dans `ci-logs/`, puis :

- écrit un rapport en tête de la page de l'exécution : l'étape en échec, les fichiers et les lignes en
  cause, et ce qu'il faut faire ;
- annote ces lignes, visibles dans l'onglet « Files changed » de la pull request ;
- ouvre l'issue « CI en échec : &lt;branche&gt; », assignée à l'auteur du push et qui mentionne la personne
  chargée du suivi de la CI (variable de dépôt `CI_MENTION`, `brice-10` par défaut) ; GitHub les prévient
  tous les deux par e-mail ;
- commente cette issue à chaque nouvel échec sur la même branche, et la ferme quand la branche repasse
  au vert.

La vérification des types tourne même quand le lint échoue : un seul push suffit pour voir les deux
sortes d'erreurs. Les journaux restent téléchargeables 14 jours (artefact `journaux-ci`). Un nouveau
push sur une branche annule l'exécution encore en cours sur cette branche, et une exécution s'arrête au
bout de 20 minutes.

Pour essayer le rapport sur votre poste, sans rien envoyer à GitHub :

```bash
mkdir -p ci-logs && npm run lint 2>&1 | tee ci-logs/lint.log
ETAPES='{"lint":{"outcome":"failure"}}' STATUT_JOB=failure node scripts/rapport-ci.mjs --simulation
```

## 8. Kernel, BFF et connexion

```text
Navigateur ──> /depenses/api/kernel/<chemin> ──> BFF (route.ts, kernelProxy.ts) ──> KERNEL_BASE_URL/<chemin>
                                                 ajoute X-Client-Id et X-Api-Key (serveur)
                                                 et X-Tenant-Id
```

Le BFF applique trois règles, à ne pas assouplir sans la revue de P1 (référent sécurité) et de P8 :

1. Il ne relaie que les en-têtes d'une liste fermée : `accept`, `accept-language`, `content-type`,
   `authorization`, `x-organization-id`, `x-agency-id`. Tout autre en-tête du navigateur est écarté.
2. `X-Api-Key` et `X-Client-Id` viennent exclusivement de l'environnement du serveur.
3. Seuls les chemins sous `KERNEL_ALLOWED_PATH_PREFIXES` passent ; un chemin contenant `..` est refusé.

Le tenant envoyé par le navigateur (`X-Tenant-Id`) est relayé, et le Kernel le revalide contre la
session. Sans cet en-tête, le BFF envoie `KERNEL_TENANT_ID`.

| | Développement | Production |
| --- | --- | --- |
| Kernel | https://kernel-core-dev.yowyob.com | https://kernel-core.yowyob.com |
| Portail de connexion (YowAuth) | https://auth-dev.yowyob.com | https://auth.yowyob.com |
| Swagger du Kernel | https://kernel-core-dev.yowyob.com/swagger-ui/index.html | https://kernel-core.yowyob.com/swagger-ui/index.html |

L'adresse `kernel-dev.yowyob.com` n'existe pas : n'utilisez que celles du tableau.

**État de l'accès au 23 décembre 2026.** L'administrateur du Kernel a validé notre ClientApplication
`smart-expense-1a79fcc5` sur le Kernel de développement : c'est lui que vise `KERNEL_BASE_URL`. Le
Kernel de production répond encore `401 invalid_client` ; il viendra avec le déploiement.

Sans session utilisateur, le Kernel répond `403` (« droits insuffisants pour cette action ») : les
écrans qui l'appellent attendent la connexion par SSO. Les endpoints liés à une organisation, comme
ceux des notifications, exigent aussi l'en-tête `X-Organization-Id`, que le BFF relaie.

**Connexion** : elle passe par le portail YowAuth. L'application n'a ni écran de connexion ni écran
d'inscription. P8 ajoute au BFF les trois routes du contrat SSO et la session.

**Règles de sécurité**

- Le navigateur n'appelle jamais le Kernel directement : il ne parle qu'au BFF.
- `KERNEL_API_KEY` ne porte jamais le préfixe `NEXT_PUBLIC_`, n'apparaît dans aucun journal et n'est
  jamais commitée. P1 la transmet en message privé ; si elle fuit, prévenez P1 tout de suite.

## 9. Travailler en équipe

Les règles complètes sont dans le document de répartition des tâches ([§ 13](#13-documents-de-référence)).
L'essentiel :

```bash
git switch main
git pull
git switch -c feat/s3-formulaire-depense
# … modifications et commits …
npm run typecheck && npm run lint && npm run build
git push -u origin feat/s3-formulaire-depense
```

Ouvrez ensuite une pull request vers `main` sur GitHub, ou avec `gh pr create --base main`.

- **Jamais de push direct sur `main`.** Les règles de protection ne sont pas encore actives : c'est une
  discipline d'équipe en attendant.
- **Branches** : `<type>/<module>-<sujet>`, par exemple `feat/s3-formulaire-depense`,
  `fix/s2-rafraichissement-session` ou `docs/readme-installation`. Types : `feat`, `fix`, `test`,
  `refactor`, `docs`, `chore`. Le module reprend les codes du plan (K1 à K4, S1 à S14, D1).
- **Commits** : `type: description` en français, comme dans l'historique, par exemple
  `feat: afficher la liste de mes dépenses`.
- **Revue** : une pull request est relue par un membre d'un autre lot. Elle n'est fusionnée que si la
  CI (`web`) est verte et si le critère « terminé quand » du sprint est rempli.
- **Mise à jour de la branche** : `git fetch origin`, puis `git merge origin/main`.
- **Dépendances** : `npm install <paquet>` enregistre la version exacte. Commitez `package.json` et
  `package-lock.json` ensemble, et annoncez l'ajout. Ne modifiez jamais `package-lock.json` à la main.
- **`next-env.d.ts`** : `npm run dev` le réécrit. Ne commitez pas ce changement : `git restore next-env.d.ts`.
- **`next.config.ts`** : gardez `basePath: "/depenses"` (identique à la règle Traefik et au contrôle de
  santé de `docker-compose.prod.yml`), `output: "standalone"` (utilisé par le Dockerfile), ainsi que
  `agentRules: false` et `experimental.agentUpgrade: false`, qui empêchent Next.js de créer un fichier
  `AGENTS.md`.
- **Fins de ligne** : sous Windows, Git convertit entre LF et CRLF (`core.autocrlf=true`). Les
  avertissements « LF will be replaced by CRLF » sont normaux : le dépôt garde des fins de ligne LF.

## 10. Docker

```bash
docker compose up --build
```

L'application est servie sur http://localhost:3000/depenses. L'image est construite avec le
`.env.local` du dossier, dont les valeurs `NEXT_PUBLIC_…` sont figées au build, et le conteneur le relit
au démarrage (`env_file`). L'image finale ne contient que la sortie `standalone`, où `next build` ne
recopie pas `.env.local`. Arrêtez `npm run dev` avant : les deux utilisent le port 3000.

## 11. Production Yowyob

`docker-compose.prod.yml` déploie uniquement le frontend sur le réseau Traefik externe `yowyob`.
Le `.env` réel est installé sur le serveur par Ansible avec le mode `0600` et n'est jamais commité.
La clé Kernel reste côté serveur dans le BFF ; elle ne doit jamais porter le préfixe `NEXT_PUBLIC_`.

## 12. Dépannage

| Symptôme | Cause probable | Solution |
| --- | --- | --- |
| `Repository not found` au `git clone` | Invitation à l'organisation non acceptée | Accepter l'invitation sur https://github.com/ESF-2026-2027, ou la demander |
| 404 sur http://localhost:3000 | L'application est servie sous `/depenses` | Ouvrir http://localhost:3000/depenses |
| Port 3000 déjà pris | Une autre application l'utilise | `npm run dev -- -p 3001`, puis http://localhost:3001/depenses |
| `npm ci` refuse : `package.json` et `package-lock.json` ne correspondent pas | Une dépendance a été modifiée sans le fichier de verrouillage | `npm install`, puis commiter les deux fichiers ensemble |
| Kernel : `401` | `KERNEL_BASE_URL` vise le Kernel de production, ou clé erronée | Mettre `https://kernel-core-dev.yowyob.com` ; vérifier `KERNEL_API_KEY` |
| Kernel : `403`, « droits insuffisants pour cette action » | Pas de session utilisateur | Normal tant que la connexion par SSO n'est pas écrite |
| Kernel : `400`, « X-Organization-Id is required… » | Endpoint lié à une organisation | Envoyer l'en-tête `X-Organization-Id` |
| BFF : `403`, `PATH_NOT_ALLOWED` | Chemin hors de `KERNEL_ALLOWED_PATH_PREFIXES` | Ajouter le préfixe du service à cette variable, si l'écran en a besoin |
| BFF : `500`, et `ENOTFOUND` dans le terminal | `KERNEL_BASE_URL` erronée (`kernel-dev.yowyob.com` n'existe pas) | Utiliser une adresse du tableau du [§ 8](#8-kernel-bff-et-connexion) |
| Une valeur `NEXT_PUBLIC_…` modifiée n'est pas prise en compte | Elle est figée au démarrage et au build | Relancer `npm run dev`, ou reconstruire |
| `next-env.d.ts` apparaît modifié | `npm run dev` le réécrit | `git restore next-env.d.ts` |
| Un fichier `AGENTS.md` apparaît | `agentRules: false` a disparu de `next.config.ts` | Remettre l'option et supprimer le fichier |
| `docker compose up` : `env file … .env.local not found` | Le fichier `.env.local` n'existe pas | Le créer comme au [§ 4.3](#43-créer-le-fichier-envlocal) |

## 13. Documents de référence

- **SmartExpense : répartition des tâches** : lots, qui fait quoi, calendrier, dépendances et règles de
  travail.
- **SmartExpense — Mise à jour : ce que yow_devstarter fournit vraiment** : écarts entre le projet généré
  et le besoin, sécurité, configuration.

Ces deux documents sont partagés avec l'équipe ; demandez le lien si vous ne l'avez pas.

Dans le dépôt :

- [API_USAGE.md](API_USAGE.md) : services et endpoints du Kernel consommés ;
- [FEATURES.md](FEATURES.md) : options choisies à la génération ;
- `.yowyob/` : contrat de génération et d'infrastructure (`infrastructure.yaml`, `project.yaml`).
