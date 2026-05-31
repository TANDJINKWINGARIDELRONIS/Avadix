# 🎮 GAMEZONE

Plateforme de jeux en ligne multi-jeux — **4 jeux**, design cyberpunk **noir/bleu électrique**.

---

## 🚀 Démarrage rapide

### Prérequis
- Node.js **18 LTS** minimum
- npm 9+

### Installation

```bash
# 1. Cloner / dézipper le projet
cd gamezone

# 2. Installer les dépendances
npm install

# 3. Copier les variables d'environnement
cp .env.example .env

# 4. Démarrer le serveur
npm run dev        # mode développement (avec nodemon)
# ou
npm start          # mode production
```

Ouvrez **http://localhost:3000** dans votre navigateur.

---

## 🎮 Jeux disponibles

| Jeu | Description | Mode |
|-----|-------------|------|
| ⬡ **Morpion 10×10** | Gomoku — alignez 5 symboles | vs IA + vs Joueur |
| 🎯 **Cap ou Pas Cap** | 50+ défis en 4 catégories | Solo |
| 🧠 **Quiz Culture** | QCM 5 catégories, timer 20s | Solo + Battle |
| 🔢 **Défi Logique** | Suites, calcul mental, déductions | Solo |

---

## 📁 Structure du projet

```
gamezone/
├── public/                 ← Frontend (HTML/CSS/JS vanilla)
│   ├── index.html          ← SPA principale
│   ├── css/
│   │   ├── main.css        ← Thème global + variables
│   │   ├── animations.css  ← Hero, cartes, quiz, logique
│   │   └── games.css       ← Morpion, Cap ou Pas Cap
│   └── js/
│       ├── app.js          ← SPA router, particules, scores
│       ├── morpion.js      ← Morpion 10×10 + IA minimax
│       ├── capoucap.js     ← Cap ou Pas Cap (50 défis)
│       ├── quiz.js         ← Quiz (80 questions)
│       └── logique.js      ← Défis logiques (3 types)
├── server/
│   ├── config/db.js        ← Sequelize (SQLite/PostgreSQL)
│   ├── models/             ← Player, Score, Question, Defi
│   ├── routes/             ← API REST
│   └── middleware/         ← errorHandler, rateLimiter
├── database/               ← Fichier SQLite (créé automatiquement)
├── server.js               ← Point d'entrée Express
├── package.json
├── .env.example
└── README.md
```

---

## 🔌 API REST

| Méthode | Route | Description |
|---------|-------|-------------|
| `GET`   | `/api/games` | Liste des jeux |
| `POST`  | `/api/scores` | Enregistrer un score |
| `GET`   | `/api/scores/leaderboard/:game` | Top 10 d'un jeu |
| `GET`   | `/api/scores/player/:pseudo` | Historique d'un joueur |
| `GET`   | `/api/questions?category=&limit=` | Questions du quiz |
| `GET`   | `/api/defis/random` | Défi aléatoire |
| `POST`  | `/api/defis` | Soumettre un nouveau défi |
| `GET`   | `/api/health` | Santé du serveur |

---

## 🎨 Design System

- **Fond** : `#050810` (noir profond) → `#0A0F1E` (noir bleuté)
- **Accent** : `#0066FF` (bleu électrique) + `#00AAFF` (bleu néon)
- **Fonts** : Orbitron (titres) + Rajdhani (sous-titres) + Exo 2 (corps)
- **Effets** : Glassmorphism · Glow box-shadow · Particules canvas · Animations staggered

---

## ⚙️ Variables d'environnement

| Variable | Défaut | Description |
|----------|--------|-------------|
| `PORT` | `3000` | Port du serveur |
| `NODE_ENV` | `development` | Environnement |
| `DATABASE_URL` | — | PostgreSQL (prod) |
| `CORS_ORIGIN` | `*` | Origines CORS autorisées |
| `SEED_ON_START` | `false` | Insérer données de test |

---

## 🛠️ Développement

```bash
# Dev avec rechargement automatique
npm run dev

# Ajouter le seed de départ
SEED_ON_START=true npm run dev
```

### Ajouter un jeu (Phase 2)
1. Créer `public/js/nonjeu.js`
2. Ajouter la section `<section id="page-nonjeu">` dans `index.html`
3. Ajouter la route dans `app.js` router
4. Créer les routes API si nécessaire

---

## 🚢 Production (exemple Render / Railway)

```bash
# Variables d'environnement à configurer sur la plateforme :
NODE_ENV=production
DATABASE_URL=postgresql://...
PORT=3000
CORS_ORIGIN=https://votre-domaine.com
```

---

## 📝 Licence

MIT — Projet GAMEZONE Phase 1
