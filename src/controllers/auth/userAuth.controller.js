const { handleTryCatch } = require('@helpers/tryCatchHandler');
const { success } = require('@helpers/response');
const { authService } = require('@services/auth.service');
const { MainErrorHandler } = require('@helpers/MainErrorHandler');

/**
 * Login user
 * POST /api/v1/user-auth/login
 */
const login = handleTryCatch(async (req, res) => {
  const { email, password } = req.body;

  // Validate required fields
  if (!email || !password) {
    throw new MainErrorHandler('Email and password are required', 400);
  }

  const result = await authService.login(email, password);

  return success(res, 200, 'Login successful', result);
});

/**
 * Register new user
 * POST /api/v1/user-auth/register
 */
const register = handleTryCatch(async (req, res) => {
  const { email, phone, password, userType } = req.body;

  // Validate required fields
  if (!email || !phone || !password) {
    throw new MainErrorHandler('Email, phone, and password are required', 400);
  }

  const result = await authService.register({ email, phone, password, userType });

  return success(res, 201, 'User registered successfully', result);
});

module.exports = {
  login,
  register,
};
