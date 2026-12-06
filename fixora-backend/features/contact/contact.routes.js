const { Router } = require('express');
const { body, validationResult } = require('express-validator');
const { asyncHandler } = require('../../middleware/errorHandler');
const { sendContactEmail } = require('./contact.service');

const router = Router();

// POST /api/contact
// Send a contact form email. Public endpoint (no auth required).
router.post(
  '/',
  body('name').notEmpty().withMessage('name is required'),
  body('email').isEmail().withMessage('valid email is required'),
  body('message').notEmpty().withMessage('message is required'),
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }
    const { name, email, subject, message } = req.body;
    try {
      await sendContactEmail({ name, email, subject, message });
      res.json({ success: true, message: 'Your message has been sent successfully.' });
    } catch (err) {
      console.error('Email send failed:', err);
      res.status(500).json({ error: 'Failed to send email. Please try again later.' });
    }
  })
);

module.exports = router;
