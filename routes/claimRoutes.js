const express = require('express');
const {
  listClaims,
  getClaimById,
  createClaim,
  updateClaimStatus,
  listMyClaims,
} = require('../controllers/claimController');
const { authenticateToken, authorizeRoles } = require('../middlewares/authMiddleware');
const { uploadScreenshot } = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/', authenticateToken, listClaims);
router.get('/mine', authenticateToken, listMyClaims);
router.get('/:id', authenticateToken, getClaimById);
router.post('/', authenticateToken, uploadScreenshot.single('screenshot'), createClaim);
router.patch('/:id/status', authenticateToken, authorizeRoles('ADMIN'), updateClaimStatus);

module.exports = router;