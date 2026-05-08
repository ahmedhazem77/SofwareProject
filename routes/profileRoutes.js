const express = require("express");
const router = express.Router();

const { extractSkillsFromProfile } = require("../controllers/profileController");

router.post("/extract-skills", extractSkillsFromProfile);

module.exports = router;