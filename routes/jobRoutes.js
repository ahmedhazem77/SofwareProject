const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { getRecommendedJobs } = require("../controllers/recommendationController");

router.get("/recommended", protect, getRecommendedJobs);

module.exports = router;
const { createJob, updateJob, deleteJob } = require("../controllers/jobController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createJob);
router.patch("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

module.exports = router;
