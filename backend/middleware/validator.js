const { body, validationResult } = require('express-validator');

// Validation rules for Registration [cite: 11, 27]
exports.validateRegistration = [
  body('email')
    .isEmail().withMessage('Please include a valid email')
    .normalizeEmail(), // Sanitization [cite: 27]
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('role')
    .optional()
    .isIn(['user', 'admin']).withMessage('Role must be either user or admin'),
  
  // Middleware to catch and return errors [cite: 14, 24]
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() }); // REST status codes 
    }
    next();
  }
];

// Validation rules for Tasks [cite: 13, 27]
exports.validateTask = [
    body('status')
  .optional()
  .isIn(['pending', 'in-progress', 'completed']) // Add 'in-progress' here
  .withMessage('Invalid status value'),
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 200 }).withMessage('Title is too long'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];