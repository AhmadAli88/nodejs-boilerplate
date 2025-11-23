const User = require('@models/User.model');
const { MainErrorHandler } = require('@helpers/MainErrorHandler');

class UserService {
  /**
   * Get all users
   * @param {Object} query - Query parameters for filtering
   * @returns {Array} - List of users
   */
  async getAll(query = {}) {
    const { page = 1, limit = 10, status, userType } = query;

    const filter = {};
    if (status) filter.status = status;
    if (userType) filter.userType = userType;

    const skip = (page - 1) * limit;

    const users = await User.find(filter)
      .select('-password')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(filter);

    return {
      users,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalUsers: total,
        limit: parseInt(limit),
      },
    };
  }

  /**
   * Get user by ID
   * @param {string} userId - User ID
   * @returns {Object} - User data
   */
  async getById(userId) {
    const user = await User.findById(userId).select('-password');

    if (!user) {
      throw new MainErrorHandler('User not found', 404);
    }

    return user;
  }

  /**
   * Create new user
   * @param {Object} userData - User data
   * @returns {Object} - Created user
   */
  async create(userData) {
    const { email, phone, password, userType } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new MainErrorHandler('User with this email already exists', 409);
    }

    const user = await User.create({
      email,
      phone,
      password,
      userType: userType || 'App',
    });

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    return userResponse;
  }

  /**
   * Update user by ID
   * @param {string} userId - User ID
   * @param {Object} updateData - Data to update
   * @returns {Object} - Updated user
   */
  async update(userId, updateData) {
    // Prevent updating sensitive fields directly
    const { password, ...safeUpdateData } = updateData;

    const user = await User.findByIdAndUpdate(
      userId,
      { $set: safeUpdateData },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      throw new MainErrorHandler('User not found', 404);
    }

    return user;
  }

  /**
   * Update user password
   * @param {string} userId - User ID
   * @param {string} currentPassword - Current password
   * @param {string} newPassword - New password
   * @returns {Object} - Success message
   */
  async updatePassword(userId, currentPassword, newPassword) {
    const user = await User.findById(userId).select('+password');

    if (!user) {
      throw new MainErrorHandler('User not found', 404);
    }

    // Verify current password
    const isPasswordValid = await user.comparePassword(currentPassword);
    if (!isPasswordValid) {
      throw new MainErrorHandler('Current password is incorrect', 401);
    }

    // Update password
    user.password = newPassword;
    await user.save();

    return { message: 'Password updated successfully' };
  }

  /**
   * Delete user by ID (soft delete - set status to Deleted)
   * @param {string} userId - User ID
   * @returns {Object} - Deleted user
   */
  async delete(userId) {
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: { status: 'Deleted' } },
      { new: true }
    ).select('-password');

    if (!user) {
      throw new MainErrorHandler('User not found', 404);
    }

    return user;
  }

  /**
   * Hard delete user by ID (permanent deletion)
   * @param {string} userId - User ID
   * @returns {Object} - Success message
   */
  async hardDelete(userId) {
    const user = await User.findByIdAndDelete(userId);

    if (!user) {
      throw new MainErrorHandler('User not found', 404);
    }

    return { message: 'User permanently deleted' };
  }
}

module.exports = {
  UserService,
  userService: new UserService(),
};
