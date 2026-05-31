/**
 * GAMEZONE — server.js
 * Point d'entrée du serveur Express
 */

require('dotenv').config();

const express    = require('express');
const helmet     = require('helmet');
const cors       = require('cors');
const compression = require('compression');
const rateLimit  = require('express-rate-limit');
const path       = require('path');

const { sequelize } = require('./server/config/db');
const gamesRouter   = require('./server/routes/games');
const scoresRouter  = require('./server/routes/scores');
const questionsRouter = require('./server/routes/questions');
const defisRouter   = require('./server/routes/defis');
const errorHandler  = require('./server/middleware/errorHandler');

const app  = express();
const PORT = process.env.PORT || 3000;

// ===================== MIDDLEWARES DE SÉCURITÉ =====================
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc:  ["'self'", "'unsafe-inline'", "fonts.googleapis.com"],
      styleSrc:   ["'self'", "'unsafe-inline'", "fonts.googleapis.com", "fonts.gstatic.com"],
      fontSrc:    ["'self'", "fonts.gstatic.com"],
      imgSrc:     ["'self'", "data:"],
    }
  }
}));

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// ===================== COMPRESSION & PARSING =====================
app.use(compression());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false }));

// ===================== RATE LIMITING =====================
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Trop de requêtes. Réessayez dans 15 minutes.' }
});

const scoreLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30,
  message: { error: 'Limite d\'enregistrement de scores atteinte.' }
});

app.use('/api', apiLimiter);
app.use('/api/scores', scoreLimiter);

// ===================== FICHIERS STATIQUES =====================
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: process.env.NODE_ENV === 'production' ? '1d' : 0,
  etag: true
}));

// ===================== ROUTES API =====================
app.use('/api/games',     gamesRouter);
app.use('/api/scores',    scoresRouter);
app.use('/api/questions', questionsRouter);
app.use('/api/defis',     defisRouter);

// Route de santé
app.get('/api/health', (req, res) => {
  res.json({
    status:    'ok',
    timestamp: new Date().toISOString(),
    version:   process.env.npm_package_version || '1.0.0',
    env:       process.env.NODE_ENV || 'development'
  });
});

// SPA fallback — renvoie index.html pour toutes les autres routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ===================== GESTION CENTRALISÉE DES ERREURS =====================
app.use(errorHandler);

// ===================== DÉMARRAGE =====================
async function startServer() {
  try {
    // Connexion & sync base de données
    await sequelize.authenticate();
    console.log('✅ Connexion DB établie.');
    await sequelize.sync({ alter: process.env.NODE_ENV !== 'production' });
    console.log('✅ Modèles synchronisés.');

    // Seeder si besoin
    if (process.env.SEED_ON_START === 'true') {
      const { seedDatabase } = require('./database/seed');
      await seedDatabase();
    }

    app.listen(PORT, () => {
      console.log(`\n🎮 GAMEZONE démarré sur http://localhost:${PORT}`);
      console.log(`📡 API disponible sur http://localhost:${PORT}/api`);
      console.log(`🔧 Environnement : ${process.env.NODE_ENV || 'development'}\n`);
    });
  } catch (err) {
    console.error('❌ Erreur au démarrage :', err);
    process.exit(1);
  }
}

startServer();
