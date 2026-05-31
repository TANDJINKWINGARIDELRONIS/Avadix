/**
 * GAMEZONE — server/routes/games.js
 */
const express = require('express');
const router  = express.Router();

const GAMES_LIST = [
  { id: 'morpion',   name: 'Morpion 10×10',  desc: 'Aligne 5 pour gagner',      tags: ['stratégie','2j','ia'] },
  { id: 'capoucap',  name: 'Cap ou Pas Cap',  desc: 'Relève des défis fous',      tags: ['défi','solo'] },
  { id: 'quiz',      name: 'Quiz Culture',    desc: '5 catégories, timer 20s',    tags: ['culture','solo','battle'] },
  { id: 'logique',   name: 'Défi Logique',    desc: 'Suites, calcul, déduction',  tags: ['maths','logique','solo'] },
];

router.get('/', (req, res) => res.json({ games: GAMES_LIST }));
router.get('/:id', (req, res) => {
  const game = GAMES_LIST.find(g => g.id === req.params.id);
  if (!game) return res.status(404).json({ error: 'Jeu non trouvé.' });
  res.json(game);
});

module.exports = router;
