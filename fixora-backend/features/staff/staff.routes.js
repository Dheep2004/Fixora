const { Router } = require('express');
const { verifyJwt, requireRole } = require('../../middleware/auth');
const { asyncHandler } = require('../../middleware/errorHandler');
const { getStaff } = require('./staff.service');

const router = Router();

// GET /api/staff (admin only)
// Return the list of all maintenance staff (name, trade, phone, key).
router.get(
  '/',
  verifyJwt, requireRole('admin'),
  asyncHandler(async (req, res) => {
    res.json(await getStaff());
  })
);

module.exports = router;
