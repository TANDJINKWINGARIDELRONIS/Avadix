/**
 * GAMEZONE — server/routes/scores.js
 */
const express = require('express');
const { body, param, validationResult } = require('express-validator');
const { Score }  = require('../models/index');
const { Op }     = require('sequelize');

const router = express.Router();

// Validation helper
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

// POST /api/scores — Enregistrer un score
router.post('/',
  [
    body('pseudo').trim().isLength({ min: 1, max: 20 }).escape(),
    body('game').isIn(['morpion', 'capoucap', 'quiz', 'logique']),
    body('score').isInt({ min: 0, max: 999999 }),
    body('details').optional().isString().isLength({ max: 100 }).escape()
  ],
  validate,
  async (req, res, next) => {
    try {
      const { pseudo, game, score, details } = req.body;
      const entry = await Score.create({ pseudo, game, score, details });
      res.status(201).json({ success: true, id: entry.id });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/scores/leaderboard/:game — Top 10 d'un jeu
router.get('/leaderboard/:game',
  param('game').isIn(['morpion', 'capoucap', 'quiz', 'logique']),
  validate,
  async (req, res, next) => {
    try {
      const { game } = req.params;
      // Meilleur score par pseudo
      const rows = await Score.findAll({
        where: { game },
        attributes: ['pseudo', [Score.sequelize.fn('MAX', Score.sequelize.col('score')), 'bestScore']],
        group: ['pseudo'],
        order: [[Score.sequelize.literal('bestScore'), 'DESC']],
        limit: 10,
        raw: true
      });
      res.json({ game, leaderboard: rows });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/scores/player/:pseudo — Historique d'un joueur
router.get('/player/:pseudo',
  param('pseudo').trim().isLength({ min: 1, max: 20 }).escape(),
  validate,
  async (req, res, next) => {
    try {
      const scores = await Score.findAll({
        where: { pseudo: req.params.pseudo },
        order: [['createdAt', 'DESC']],
        limit: 20
      });
      res.json({ pseudo: req.params.pseudo, scores });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;


/**
 * ============================================================
 * GAMEZONE — server/routes/games.js (inline pour simplicité)
 * ============================================================
 */
// Ce fichier est intentionnellement minimal — les jeux tournent côté client.
// L'API jeux sert juste de catalogue.

const gamesRouter = express.Router();

const GAMES_LIST = [
  { id: 'morpion',   name: 'Morpion 10×10',     desc: 'Aligne 5 pour gagner',        tags: ['stratégie','2j','ia'] },
  { id: 'capoucap',  name: 'Cap ou Pas Cap',     desc: 'Relève des défis fous',        tags: ['défi','solo'] },
  { id: 'quiz',      name: 'Quiz Culture',       desc: '5 catégories, timer 20s',      tags: ['culture','solo','battle'] },
  { id: 'logique',   name: 'Défi Logique',       desc: 'Suites, calcul, déduction',    tags: ['maths','logique','solo'] },
];

gamesRouter.get('/', (req, res) => {
  res.json({ games: GAMES_LIST });
});

gamesRouter.get('/:id', (req, res) => {
  const game = GAMES_LIST.find(g => g.id === req.params.id);
  if (!game) return res.status(404).json({ error: 'Jeu non trouvé.' });
  res.json(game);
});


/**
 * ============================================================
 * GAMEZONE — server/routes/questions.js
 * ============================================================
 */
const questionsRouter = express.Router();
const { Question } = require('../models/index');

// GET /api/questions?category=&limit=10
questionsRouter.get('/', async (req, res, next) => {
  try {
    const { category, limit = 10 } = req.query;
    const where = {};
    if (category && category !== 'all') where.category = category;
    const questions = await Question.findAll({
      where,
      limit: Math.min(parseInt(limit) || 10, 50),
      order: Question.sequelize.literal('RANDOM()')
    });
    res.json({ questions });
  } catch (err) {
    next(err);
  }
});

// POST /api/questions (admin — ajouter une question)
questionsRouter.post('/',
  [
    body('category').isIn(['culture', 'sciences', 'histoire', 'sport', 'technologie']),
    body('question').trim().isLength({ min: 5, max: 500 }),
    body('options').isArray({ min: 4, max: 4 }),
    body('answerIndex').isInt({ min: 0, max: 3 }),
  ],
  validate,
  async (req, res, next) => {
    try {
      const { category, question, options, answerIndex, explanation } = req.body;
      const q = await Question.create({ category, question, options, answerIndex, explanation });
      res.status(201).json({ success: true, id: q.id });
    } catch (err) {
      next(err);
    }
  }
);


/**
 * ============================================================
 * GAMEZONE — server/routes/defis.js
 * ============================================================
 */
const defisRouter = express.Router();
const { Defi } = require('../models/index');

// GET /api/defis/random — Défi aléatoire
defisRouter.get('/random', async (req, res, next) => {
  try {
    const { category } = req.query;
    const where = { approved: true };
    if (category && category !== 'all') where.category = category;

    const defi = await Defi.findOne({
      where,
      order: Defi.sequelize.literal('RANDOM()')
    });
    if (!defi) return res.status(404).json({ error: 'Aucun défi disponible.' });
    res.json(defi);
  } catch (err) {
    next(err);
  }
});

// GET /api/defis — Tous les défis approuvés
defisRouter.get('/', async (req, res, next) => {
  try {
    const { category } = req.query;
    const where = { approved: true };
    if (category && category !== 'all') where.category = category;
    const defis = await Defi.findAll({ where, order: [['id', 'ASC']] });
    res.json({ defis });
  } catch (err) {
    next(err);
  }
});

// POST /api/defis — Soumettre un nouveau défi (en attente de modération)
defisRouter.post('/',
  [
    body('category').isIn(['physique', 'creativite', 'humour', 'courage']),
    body('texte').trim().isLength({ min: 10, max: 300 }),
    body('hint').optional().isString().isLength({ max: 200 }),
    body('points').optional().isInt({ min: 5, max: 50 })
  ],
  validate,
  async (req, res, next) => {
    try {
      const { category, texte, hint, points } = req.body;
      const defi = await Defi.create({ category, texte, hint, points, approved: false });
      res.status(201).json({ success: true, id: defi.id, message: 'Défi soumis, en attente de modération.' });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/players (créer/mettre à jour un joueur)
const playersRouter = express.Router();
const Player = require('../models/Player');

playersRouter.post('/', async (req, res, next) => {
  try {
    const { pseudo } = req.body;
    if (!pseudo || pseudo.trim().length < 1) return res.status(400).json({ error: 'Pseudo requis.' });
    const [player, created] = await Player.findOrCreate({
      where: { pseudo: pseudo.trim() },
      defaults: { pseudo: pseudo.trim() }
    });
    res.status(created ? 201 : 200).json({ success: true, player });
  } catch (err) {
    next(err);
  }
});

playersRouter.get('/:pseudo', async (req, res, next) => {
  try {
    const player = await Player.findOne({ where: { pseudo: req.params.pseudo } });
    if (!player) return res.status(404).json({ error: 'Joueur non trouvé.' });
    res.json(player);
  } catch (err) {
    next(err);
  }
});

// Exporter tout
module.exports = { router, gamesRouter, questionsRouter, defisRouter, playersRouter };
