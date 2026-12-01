const { Router } = require('express');
const { verifyJwt, requireRole } = require('../../middleware/auth');
const { asyncHandler } = require('../../middleware/errorHandler');
const { getRecurring } = require('./reports.service');

const router = Router();

// GET /api/reports/recurring (admin only)
// Return locations with more than one open complaint, useful for spotting recurring issues.
router.get(
  '/recurring',
  verifyJwt, requireRole('admin'),
  asyncHandler(async (req, res) => {
    res.json(await getRecurring());
  })
);

module.exports = router;
