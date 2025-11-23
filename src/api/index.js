const router = require("express").Router();
const userAuthRouter = require("./auth/userAuth.routes");
// const userRouter = require("./routes/user.routes");
const usersRouter = require("./users/user.routes");

router.use("/user-auth", userAuthRouter);
// router.use("/user", userRouter);
router.use("/users", usersRouter);

module.exports = router;
