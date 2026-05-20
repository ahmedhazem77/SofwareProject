const express = require("express");

const router = express.Router();

const {

  register,

  login,

  logout,

  forgotPassword,

  resetPassword

} = require("../controllers/authController");

const {

  protect

} = require("../middleware/authMiddleware");


router.post(
  "/register",
  register
);

router.post(
  "/login",
  login
);

router.post(
  "/logout",
  logout
);


router.post(
  "/forgot-password",
  forgotPassword
);

router.patch(
  "/reset-password/:token",
  resetPassword
);


router.get(
  "/profile",
  protect,
  (req, res) => {

    res.json({

      success: true,

      message: "Access granted",

      user: req.user

    });

  }
);

module.exports = router;