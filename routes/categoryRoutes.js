const express = require('express');
const { getCategories, createCategory } = require('../controllers/categoryController');
const { authenticateToken, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', getCategories);
router.post('/', authenticateToken, authorizeRoles('ADMIN'), createCategory);

module.exports = router;