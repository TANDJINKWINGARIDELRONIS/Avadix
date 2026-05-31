/**
 * GAMEZONE — server/models/Score.js
 */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Score = sequelize.define('Score', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  pseudo: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  game: {
    type: DataTypes.ENUM('morpion', 'capoucap', 'quiz', 'logique'),
    allowNull: false
  },
  score: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  details: {
    type: DataTypes.STRING(100),
    allowNull: true
  }
}, {
  tableName: 'scores',
  timestamps: true
});

module.exports = Score;


/**
 * GAMEZONE — server/models/Question.js
 */
// (Dans un vrai projet, ce serait un fichier séparé)
const Question = sequelize.define('Question', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  category: {
    type: DataTypes.ENUM('culture', 'sciences', 'histoire', 'sport', 'technologie'),
    allowNull: false
  },
  question: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  options: {
    type: DataTypes.TEXT, // JSON stringifié
    allowNull: false,
    get() {
      const raw = this.getDataValue('options');
      return raw ? JSON.parse(raw) : [];
    },
    set(val) {
      this.setDataValue('options', JSON.stringify(val));
    }
  },
  answerIndex: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  explanation: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'questions',
  timestamps: true
});


/**
 * GAMEZONE — server/models/Defi.js
 */
const Defi = sequelize.define('Defi', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  category: {
    type: DataTypes.ENUM('physique', 'creativite', 'humour', 'courage'),
    allowNull: false
  },
  texte: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  hint: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  points: {
    type: DataTypes.INTEGER,
    defaultValue: 10
  },
  approved: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'defis',
  timestamps: true
});

module.exports = { Score, Question, Defi };
