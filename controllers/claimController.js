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

const createClaim = async (req, res, next) => {
  try {
    const { title, claimText, sourceUrl, categoryId } = req.body;

    if (!title || !claimText || !categoryId) {
      return res.status(400).json({
        success: false,
        message: 'Judul, isi klaim, dan kategori wajib diisi',
      });
    }

    const category = await NewsCategory.findByPk(Number(categoryId));
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan',
      });
    }

    const screenshotUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const claim = await FactCheckRequest.create({
      userId: req.user.id,
      categoryId: category.id,
      title: String(title).trim(),
      claimText: String(claimText).trim(),
      sourceUrl: sourceUrl ? String(sourceUrl).trim() : null,
      screenshotUrl,
      status: 'BELUM_TERVERIFIKASI',
    });

    return res.status(201).json({
      success: true,
      message: 'Klaim berhasil diajukan untuk diverifikasi',
      data: claim,
    });
  } catch (error) {
    next(error);
  }
};

const updateClaimStatus = async (req, res, next) => {
  try {
    const { status, verdict, confidenceScore, explanation, references } = req.body;

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status verifikasi tidak valid',
      });
    }

    const claim = await FactCheckRequest.findByPk(req.params.id);
    if (!claim) {
      return res.status(404).json({
        success: false,
        message: 'Klaim tidak ditemukan',
      });
    }

    claim.status = status;
    await claim.save();

    if (explanation) {
      const existingResult = await AiVerificationResult.findOne({
        where: { requestId: claim.id },
      });

      const payload = {
        verdict: verdict || (status === 'BELUM_TERVERIFIKASI' ? 'PERLU_KONTEKS' : status),
        confidenceScore: confidenceScore !== undefined ? Number(confidenceScore) : null,
        explanation: String(explanation).trim(),
        referencesJson: Array.isArray(references) ? references : null,
        verifiedByAdmin: true,
      };

      if (existingResult) {
        await existingResult.update(payload);
      } else {
        await AiVerificationResult.create({
          requestId: claim.id,
          ...payload,
        });
      }
    }

    const updated = await FactCheckRequest.findByPk(claim.id, {
      include: [
        { model: NewsCategory, as: 'category', attributes: ['id', 'name'] },
        { model: AiVerificationResult, as: 'verificationResult' },
      ],
    });

    return res.status(200).json({
      success: true,
      message: 'Status klaim berhasil diperbarui',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

const listMyClaims = async (req, res, next) => {
  try {
    const claims = await FactCheckRequest.findAll({
      where: { userId: req.user.id },
      include: [
        { model: NewsCategory, as: 'category', attributes: ['id', 'name'] },
        { model: AiVerificationResult, as: 'verificationResult' },
      ],
      order: [['createdAt', 'DESC']],
    });

    return res.status(200).json({ success: true, data: claims });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listClaims,
  listMyClaims,
  getClaimById,
  createClaim,
  updateClaimStatus,
};