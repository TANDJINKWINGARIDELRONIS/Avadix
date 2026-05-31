/**
 * GAMEZONE — server/routes/questions.js
 */
const express = require('express');
const { body, validationResult } = require('express-validator');
const router  = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

let Question;
try { Question = require('../models/index').Question; } catch (e) { Question = null; }

router.get('/', async (req, res, next) => {
  try {
    if (!Question) return res.status(503).json({ error: 'DB non disponible.' });
    const { category, limit = 10 } = req.query;
    const where = {};
    if (category && category !== 'all') where.category = category;
    const questions = await Question.findAll({
      where,
      limit: Math.min(parseInt(limit) || 10, 50),
      order: Question.sequelize.literal('RANDOM()')
    });
    res.json({ questions });
  } catch (err) { next(err); }
});

router.post('/',
  [
    body('category').isIn(['culture', 'sciences', 'histoire', 'sport', 'technologie']),
    body('question').trim().isLength({ min: 5, max: 500 }),
    body('options').isArray({ min: 4, max: 4 }),
    body('answerIndex').isInt({ min: 0, max: 3 }),
  ],
  validate,
  async (req, res, next) => {
    try {
      if (!Question) return res.status(503).json({ error: 'DB non disponible.' });
      const { category, question, options, answerIndex, explanation } = req.body;
      const q = await Question.create({ category, question, options, answerIndex, explanation });
      res.status(201).json({ success: true, id: q.id });
    } catch (err) { next(err); }
  }
);

module.exports = router;
