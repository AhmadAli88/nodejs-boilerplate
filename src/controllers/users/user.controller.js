const { handleTryCatch } = require('@helpers/tryCatchHandler');
const { success } = require('@helpers/response');
const { userService } = require('@services/users/user.service');
const { MainErrorHandler } = require('@helpers/MainErrorHandler');

/**
 * Get all users
 * GET /api/v1/users
 */
const getAll = handleTryCatch(async (req, res) => {
  const result = await userService.getAll(req.query);
  return success(res, 200, 'Users fetched successfully', result);
});

/**
 * Get user by ID
 * GET /api/v1/users/:id
 */
const getById = handleTryCatch(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    throw new MainErrorHandler('User ID is required', 400);
  }

  const user = await userService.getById(id);
  return success(res, 200, 'User fetched successfully', user);
});

/**
 * Create new user
 * POST /api/v1/users
 */
const create = handleTryCatch(async (req, res) => {
  const { email, phone, password } = req.body;

  if (!email || !phone || !password) {
    throw new MainErrorHandler('Email, phone, and password are required', 400);
  }

  const user = await userService.create(req.body);
  return success(res, 201, 'User created successfully', user);
});

/**
 * Update user by ID
 * PUT /api/v1/users/:id
 */
const update = handleTryCatch(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    throw new MainErrorHandler('User ID is required', 400);
  }

  const user = await userService.update(id, req.body);
  return success(res, 200, 'User updated successfully', user);
});

/**
 * Update user password
 * PATCH /api/v1/users/:id/password
 */
const updatePassword = handleTryCatch(async (req, res) => {
  const { id } = req.params;
  const { currentPassword, newPassword } = req.body;

  if (!id) {
    throw new MainErrorHandler('User ID is required', 400);
  }

  if (!currentPassword || !newPassword) {
    throw new MainErrorHandler('Current password and new password are required', 400);
  }

  const result = await userService.updatePassword(id, currentPassword, newPassword);
  return success(res, 200, 'Password updated successfully', result);
});

/**
 * Delete user by ID (soft delete)
 * DELETE /api/v1/users/:id
 */
const remove = handleTryCatch(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    throw new MainErrorHandler('User ID is required', 400);
  }

  const user = await userService.delete(id);
  return success(res, 200, 'User deleted successfully', user);
});

/**
 * Hard delete user by ID (permanent)
 * DELETE /api/v1/users/:id/permanent
 */
const hardDelete = handleTryCatch(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    throw new MainErrorHandler('User ID is required', 400);
  }

  const result = await userService.hardDelete(id);
  return success(res, 200, 'User permanently deleted', result);
});

module.exports = {
  getAll,
  getById,
  create,
  update,
  updatePassword,
  remove,
  hardDelete,
};
