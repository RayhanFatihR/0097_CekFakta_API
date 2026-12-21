require('dotenv').config();
const { sequelize, NewsCategory } = require('../models');

const DEFAULT_CATEGORIES = [
  { name: 'Kesehatan', description: 'Klaim obat, penyakit, vaksin, dan gaya hidup' },
  { name: 'Politik & Pemerintahan', description: 'Kebijakan publik, pemilu, dan bantuan sosial' },
  { name: 'Teknologi & Sosial Media', description: 'Keamanan akun, pesan berantai, dan AI' },
  { name: 'Ekonomi & Keuangan', description: 'Investasi, harga kebutuhan, dan regulasi' },
];

const seedCategories = async () => {
  try {
    await sequelize.authenticate();
    for (const item of DEFAULT_CATEGORIES) {
      await NewsCategory.findOrCreate({
        where: { name: item.name },
        defaults: item,
      });
    }
    console.log('Seed kategori selesai.');
    process.exit(0);
  } catch (error) {
    console.error('Gagal seed kategori:', error.message);
    process.exit(1);
  }
};

seedCategories();