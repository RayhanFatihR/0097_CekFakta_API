const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const NewsCategory = sequelize.define(
  'NewsCategory',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'news_categories',
    underscored: true,
  }
);

module.exports = NewsCategory;