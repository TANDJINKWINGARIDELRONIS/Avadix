/**
 * GAMEZONE — server/middleware/errorHandler.js
 * Gestion centralisée des erreurs Express
 */

function errorHandler(err, req, res, next) {
  const isDev = process.env.NODE_ENV !== 'production';

  // Erreur Sequelize de validation
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      error: 'Erreur de validation',
      details: err.errors.map(e => e.message)
    });
  }

  // Erreur Sequelize de contrainte unique
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ error: 'Cette entrée existe déjà.' });
  }

  // Erreur JSON malformé
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON invalide dans la requête.' });
  }

  // Erreur générique
  const status  = err.status || 500;
  const message = isDev ? err.message : 'Erreur interne du serveur.';

  if (isDev) console.error('💥 Erreur :', err);

  res.status(status).json({
    error: message,
    ...(isDev && { stack: err.stack })
  });
}

module.exports = errorHandler;
