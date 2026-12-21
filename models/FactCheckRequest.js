const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const FactCheckRequest = sequelize.define(
  'FactCheckRequest',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'user_id',
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'category_id',
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    claimText: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'claim_text',
    },
    sourceUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
      field: 'source_url',
    },
    screenshotUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
      field: 'screenshot_url',
    },
    status: {
      type: DataTypes.ENUM('BELUM_TERVERIFIKASI', 'FAKTA', 'HOAKS', 'DISINFORMASI'),
      allowNull: false,
      defaultValue: 'BELUM_TERVERIFIKASI',
    },
  },
  {
    tableName: 'fact_check_requests',
    underscored: true,
  }
);

module.exports = FactCheckRequest;