const express = require('express');
const { validate } = require('../middlewares/validate');
const { registerSchema, loginSchema } = require('../validators/auth.validator');
const authController = require('../controllers/auth.controller');
const { authenticate } = require('../middlewares/authenticate');
const { rateLimit } = require('express-rate-limit');
const AppError = require('../../shared/utils/AppError')

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  handler: (req, res, next) => next(new AppError('Too many attempts, try again later', 429)),
});

const router = express.Router();

router.post('/register', authLimiter, validate(registerSchema), authController.register);

router.post('/login', authLimiter, validate(loginSchema), authController.login);

router.get('/me', authenticate, authController.me);

module.exports = router;