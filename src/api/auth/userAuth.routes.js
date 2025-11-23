const router = require("express").Router();
const { login, register } = require("@controllers/auth/userAuth.controller");

// POST /api/v1/user-auth/login - Login user
router.post("/login", login);

// POST /api/v1/user-auth/register - Register new user
router.post("/register", register);

module.exports = router;
