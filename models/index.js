const { sequelize } = require('../config/database');
const User = require('./User');
const NewsCategory = require('./NewsCategory');
const FactCheckRequest = require('./FactCheckRequest');
const AiVerificationResult = require('./AiVerificationResult');

// User <-> FactCheckRequest (1:N)
User.hasMany(FactCheckRequest, {
  foreignKey: 'userId',
  as: 'factCheckRequests',
  onDelete: 'CASCADE',
});
FactCheckRequest.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

// NewsCategory <-> FactCheckRequest (1:N)
NewsCategory.hasMany(FactCheckRequest, {
  foreignKey: 'categoryId',
  as: 'factCheckRequests',
  onDelete: 'RESTRICT',
});
FactCheckRequest.belongsTo(NewsCategory, {
  foreignKey: 'categoryId',
  as: 'category',
});

// FactCheckRequest <-> AiVerificationResult (1:1)
FactCheckRequest.hasOne(AiVerificationResult, {
  foreignKey: 'requestId',
  as: 'verificationResult',
  onDelete: 'CASCADE',
});
AiVerificationResult.belongsTo(FactCheckRequest, {
  foreignKey: 'requestId',
  as: 'request',
});

module.exports = {
  sequelize,
  User,
  NewsCategory,
  FactCheckRequest,
  AiVerificationResult,
};