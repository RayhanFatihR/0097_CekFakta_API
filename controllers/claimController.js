const {
  FactCheckRequest,
  NewsCategory,
  User,
  AiVerificationResult,
} = require('../models');

const ALLOWED_STATUSES = ['BELUM_TERVERIFIKASI', 'FAKTA', 'HOAKS', 'DISINFORMASI'];

const listClaims = async (req, res, next) => {
  try {
    const { status, categoryId } = req.query;
    const where = {};

    if (status && ALLOWED_STATUSES.includes(String(status))) {
      where.status = String(status);
    }
    if (categoryId) {
      where.categoryId = Number(categoryId);
    }

    const claims = await FactCheckRequest.findAll({
      where,
      include: [
        { model: NewsCategory, as: 'category', attributes: ['id', 'name'] },
        { model: User, as: 'user', attributes: ['id', 'name', 'role'] },
        { model: AiVerificationResult, as: 'verificationResult' },
      ],
      order: [['createdAt', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      data: claims,
    });
  } catch (error) {
    next(error);
  }
};

const getClaimById = async (req, res, next) => {
  try {
    const claim = await FactCheckRequest.findByPk(req.params.id, {
      include: [
        { model: NewsCategory, as: 'category', attributes: ['id', 'name', 'description'] },
        { model: User, as: 'user', attributes: ['id', 'name', 'role'] },
        { model: AiVerificationResult, as: 'verificationResult' },
      ],
    });

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: 'Klaim tidak ditemukan',
      });
    }

    return res.status(200).json({ success: true, data: claim });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listClaims,
  getClaimById,
};
