const express = require("express");

const router = express.Router();

const { register, login } = require("../controllers/authController");

      message: "Access granted",

      user: req.user

    });

  }
);

module.exports = router;