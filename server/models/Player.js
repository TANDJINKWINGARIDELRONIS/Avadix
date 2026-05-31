/**
 * GAMEZONE — server/models/Player.js
 */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Player = sequelize.define('Player', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  pseudo: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
    validate: { len: [1, 20], notEmpty: true }
  },
  totalScore: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  gamesPlayed: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'players',
  timestamps: true
});

module.exports = Player;
