const express = require("express");

const router = express.Router();

const {
  getProfile,
  updateProfile,
  changePassword,
  extractSkillsFromProfile
} = require("../controllers/profileController");

const {
  protect
} = require("../middleware/authMiddleware");

/*
|--------------------------------------------------------------------------
| Profile
|--------------------------------------------------------------------------
*/

router.get(
  "/",
  protect,
  getProfile
);

router.patch(
  "/",
  protect,
  updateProfile
);

router.patch(
  "/change-password",
  protect,
  changePassword
);

/*
|--------------------------------------------------------------------------
| AI Skill Extraction
|--------------------------------------------------------------------------
*/

router.post(
  "/extract-skills",
  protect,
  extractSkillsFromProfile
);

module.exports = router;