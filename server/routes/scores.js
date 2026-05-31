/**
 * GAMEZONE — server/routes/scores.js
 */
const express = require('express');
const { body, param, validationResult } = require('express-validator');
const router  = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

// Tentative de chargement du modèle Score (optionnel si DB non initialisée)
let Score;
try { Score = require('../models/index').Score; } catch (e) { Score = null; }

// POST /api/scores
router.post('/',
  [
    body('pseudo').trim().isLength({ min: 1, max: 20 }).escape(),
    body('game').isIn(['morpion', 'capoucap', 'quiz', 'logique']),
    body('score').isInt({ min: 0 }),
    body('details').optional().isString().isLength({ max: 100 }).escape()
  ],
  validate,
  async (req, res, next) => {
    try {
      if (!Score) return res.status(503).json({ error: 'Base de données non disponible.' });
      const { pseudo, game, score, details } = req.body;
      const entry = await Score.create({ pseudo, game, score, details });
      res.status(201).json({ success: true, id: entry.id });
    } catch (err) { next(err); }
  }
);

// GET /api/scores/leaderboard/:game
router.get('/leaderboard/:game',
  param('game').isIn(['morpion', 'capoucap', 'quiz', 'logique']),
  validate,
  async (req, res, next) => {
    try {
      if (!Score) return res.status(503).json({ error: 'Base de données non disponible.' });
      const { game } = req.params;
      const rows = await Score.findAll({
        where: { game },
        attributes: ['pseudo', [Score.sequelize.fn('MAX', Score.sequelize.col('score')), 'bestScore']],
        group: ['pseudo'],
        order: [[Score.sequelize.literal('bestScore'), 'DESC']],
        limit: 10,
        raw: true
      });
      res.json({ game, leaderboard: rows });
    } catch (err) { next(err); }
  }
);

// GET /api/scores/player/:pseudo
router.get('/player/:pseudo', async (req, res, next) => {
  try {
    if (!Score) return res.status(503).json({ error: 'DB non disponible.' });
    const scores = await Score.findAll({
      where: { pseudo: req.params.pseudo },
      order: [['createdAt', 'DESC']],
      limit: 20
    });
    res.json({ pseudo: req.params.pseudo, scores });
  } catch (err) { next(err); }
});

module.exports = router;
