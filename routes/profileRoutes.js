const express = require("express");
const {
  getProfile,
  updateProfile,
  changePassword,
} = require("../controllers/profileController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getProfile);
router.patch("/", protect, updateProfile);
router.patch("/change-password", protect, changePassword);

module.exports = router;
const router = express.Router();

const { extractSkillsFromProfile } = require("../controllers/profileController");

router.post("/extract-skills", extractSkillsFromProfile);

module.exports = router;
