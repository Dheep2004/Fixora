const { Router } = require('express');
const { body, validationResult } = require('express-validator');
const { registerUser, loginUser, getProfile } = require('./auth.service');
const { verifyJwt } = require('../../middleware/auth');
const { asyncHandler } = require('../../middleware/errorHandler');

const router = Router();

// POST /api/auth/register
// Validates name, email, password, and role, creates a new user account, returns JWT token + user info.
router.post(
  '/register',
  body('name').notEmpty().withMessage('name is required'),
  body('email').isEmail().withMessage('email is required'),
  body('password').isLength({ min: 6 }).withMessage('password must be at least 6 characters'),
  body('role').isIn(['student', 'staff']).withMessage('role must be student or staff'),
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }
    const { name, email, password, role } = req.body;
    const result = await registerUser(name, email, password, role);
    res.status(201).json(result);
  })
);

// POST /api/auth/login
// Validates email + password, verifies credentials, returns JWT token + user info.
router.post(
  '/login',
  body('email').isEmail().withMessage('email is required'),
  body('password').notEmpty().withMessage('password is required'),
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    res.json(result);
  })
);

// GET /api/auth/me
// Protected route: returns the logged-in user's profile using the JWT.
router.get(
  '/me',
  verifyJwt,
  asyncHandler(async (req, res) => {
    const profile = await getProfile(req.user.id);
    res.json(profile);
  })
);

module.exports = router;