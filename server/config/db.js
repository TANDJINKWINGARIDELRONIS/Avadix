/**
 * GAMEZONE — server/config/db.js
 * Configuration de la connexion Sequelize (SQLite dev / PostgreSQL prod)
 */

const { Sequelize } = require('sequelize');
const path = require('path');

let sequelize;

if (process.env.NODE_ENV === 'production' && process.env.DATABASE_URL) {
  // PostgreSQL en production
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    logging: false,
    pool: { max: 5, min: 0, acquire: 30000, idle: 10000 }
  });
} else {
  // SQLite en développement
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../database/gamezone.sqlite'),
    logging: process.env.DB_LOGGING === 'true' ? console.log : false,
  });
}

module.exports = { sequelize };
