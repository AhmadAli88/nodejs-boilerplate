const User = require('@models/User.model');
const { MainErrorHandler } = require('@helpers/MainErrorHandler');
const generateToken = require('@helpers/jwt');

class AuthService {
  /**
   * Login user with email and password
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Object} - User data and JWT token
   */
  async login(email, password) {
    // Find user by email and include password field
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      throw new MainErrorHandler('Invalid email or password', 401);
    }

    // Check if user is active
    if (user.status !== 'Active') {
      throw new MainErrorHandler('Your account has been deactivated', 403);
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      throw new MainErrorHandler('Invalid email or password', 401);
    }

    // Generate JWT token
    const tokenPayload = {
      userId: user._id,
      email: user.email,
      userType: user.userType,
    };

    const token = generateToken(
      tokenPayload,
      process.env.JWT_SECRET,
      process.env.JWT_EXPIRES_IN || '7d'
    );

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    return {
      user: userResponse,
      token,
    };
  }

  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Object} - Created user data and JWT token
   */
  async register(userData) {
    const { email, phone, password, userType } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new MainErrorHandler('User with this email already exists', 409);
    }

    // Create new user
    const user = await User.create({
      email,
      phone,
      password,
      userType: userType || 'App',
    });

    // Generate JWT token
    const tokenPayload = {
      userId: user._id,
      email: user.email,
      userType: user.userType,
    };

    const token = generateToken(
      tokenPayload,
      process.env.JWT_SECRET,
      process.env.JWT_EXPIRES_IN || '7d'
    );

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    return {
      user: userResponse,
      token,
    };
  }
}

module.exports = {
  AuthService,
  authService: new AuthService(),
};
