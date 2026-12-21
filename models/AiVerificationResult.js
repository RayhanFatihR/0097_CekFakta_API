const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const AiVerificationResult = sequelize.define(
  'AiVerificationResult',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    requestId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      field: 'request_id',
    },
    verdict: {
      type: DataTypes.ENUM('FAKTA', 'HOAKS', 'DISINFORMASI', 'PERLU_KONTEKS'),
      allowNull: false,
      defaultValue: 'PERLU_KONTEKS',
    },
    confidenceScore: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: 'confidence_score',
    },
    explanation: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    referencesJson: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'references_json',
    },
    verifiedByAdmin: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: 'verified_by_admin',
    },
  },
  {
    tableName: 'ai_verification_results',
    underscored: true,
  }
);

module.exports = AiVerificationResult;