const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { getRecommendedJobs } = require("../controllers/recommendationController");

router.get("/recommended", protect, getRecommendedJobs);

module.exports = router;