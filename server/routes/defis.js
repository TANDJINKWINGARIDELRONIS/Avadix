/**
 * GAMEZONE — server/routes/defis.js
 */
const express = require('express');
const { body, validationResult } = require('express-validator');
const router  = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

let Defi;
try { Defi = require('../models/index').Defi; } catch (e) { Defi = null; }

router.get('/random', async (req, res, next) => {
  try {
    if (!Defi) return res.status(503).json({ error: 'DB non disponible.' });
    const { category } = req.query;
    const where = { approved: true };
    if (category && category !== 'all') where.category = category;
    const defi = await Defi.findOne({ where, order: Defi.sequelize.literal('RANDOM()') });
    if (!defi) return res.status(404).json({ error: 'Aucun défi disponible.' });
    res.json(defi);
  } catch (err) { next(err); }
});

router.get('/', async (req, res, next) => {
  try {
    if (!Defi) return res.status(503).json({ error: 'DB non disponible.' });
    const { category } = req.query;
    const where = { approved: true };
    if (category && category !== 'all') where.category = category;
    const defis = await Defi.findAll({ where, order: [['id', 'ASC']] });
    res.json({ defis });
  } catch (err) { next(err); }
});

router.post('/',
  [
    body('category').isIn(['physique', 'creativite', 'humour', 'courage']),
    body('texte').trim().isLength({ min: 10, max: 300 }),
    body('hint').optional().isString().isLength({ max: 200 }),
    body('points').optional().isInt({ min: 5, max: 50 })
  ],
  validate,
  async (req, res, next) => {
    try {
      if (!Defi) return res.status(503).json({ error: 'DB non disponible.' });
      const { category, texte, hint, points } = req.body;
      const defi = await Defi.create({ category, texte, hint, points, approved: false });
      res.status(201).json({ success: true, id: defi.id, message: 'Défi soumis, en attente de modération.' });
    } catch (err) { next(err); }
  }
);

module.exports = router;
