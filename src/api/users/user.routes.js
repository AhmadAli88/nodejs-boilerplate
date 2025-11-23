const router = require('express').Router();
const {
  getAll,
  getById,
  create,
  update,
  updatePassword,
  remove,
  hardDelete,
} = require('@controllers/users/user.controller');

// GET /api/v1/users - Get all users
router.get('/', getAll);

// GET /api/v1/users/:id - Get user by ID
router.get('/:id', getById);

// POST /api/v1/users - Create new user
router.post('/', create);

// PUT /api/v1/users/:id - Update user by ID
router.put('/:id', update);

// PATCH /api/v1/users/:id/password - Update user password
router.patch('/:id/password', updatePassword);

// DELETE /api/v1/users/:id - Soft delete user
router.delete('/:id', remove);

// DELETE /api/v1/users/:id/permanent - Hard delete user
router.delete('/:id/permanent', hardDelete);

module.exports = router;
