const { NewsCategory } = require('../models');

const getCategories = async (req, res, next) => {
  try {
    const categories = await NewsCategory.findAll({
      order: [['name', 'ASC']],
    });
    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name || !String(name).trim()) {
      return res.status(400).json({
        success: false,
        message: 'Nama kategori wajib diisi',
      });
    }

    const category = await NewsCategory.create({
      name: String(name).trim(),
      description: description ? String(description).trim() : null,
    });

    return res.status(201).json({
      success: true,
      message: 'Kategori berhasil dibuat',
      data: category,
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({
        success: false,
        message: 'Kategori sudah ada',
      });
    }
    next(error);
  }
};

module.exports = { getCategories, createCategory };