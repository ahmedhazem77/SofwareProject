const express = require("express");
const router = express.Router();

<<<<<<< yassin
const { createJob, updateJob, deleteJob } = require("../controllers/jobController");
const { protect } = require("../middleware/authMiddleware");

=======
const {
  createJob,
  updateJob,
  deleteJob,
  getJobs,
  getJobById,
  toggleSaveJob,
  getSavedJobs,
  getMyJobs
} = require("../controllers/jobController");
const { protect, authorize } = require("../middleware/authMiddleware");
const { protect } = require("../middleware/authMiddleware");
const { getRecommendedJobs } = require("../controllers/recommendationController");

router.get("/recommended", protect, getRecommendedJobs);

module.exports = router;
const { createJob, updateJob, deleteJob } = require("../controllers/jobController");
const { protect } = require("../middleware/authMiddleware");

// Member 4 - Jobs Browsing
router.get("/", getJobs);
// router.get("/recommended", ...); // Owned by teammate
router.get("/my-jobs", protect, authorize("recruiter"), getMyJobs);
router.get("/saved", protect, authorize("jobSeeker"), getSavedJobs);
router.get("/:id", getJobById);
router.post("/:id/save", protect, authorize("jobSeeker"), toggleSaveJob);

// Existing job management endpoints
>>>>>>> main
router.post("/", protect, createJob);
router.patch("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

module.exports = router;
