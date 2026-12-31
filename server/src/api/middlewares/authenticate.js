const AppError = require('../../shared/utils/AppError');
const authService = require('../../bl/auth.service');

const authenticate = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw new AppError('Authentication required', 401);
  }

  const token = header.split(' ')[1];
  req.user = await authService.getUserByToken(token);
  next();
};

module.exports = { authenticate };