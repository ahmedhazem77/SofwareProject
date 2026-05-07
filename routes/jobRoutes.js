const express = require("express");
const router = express.Router();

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

// Member 4 - Jobs Browsing
router.get("/", getJobs);
// router.get("/recommended", ...); // Owned by teammate
router.get("/my-jobs", protect, authorize("recruiter"), getMyJobs);
router.get("/saved", protect, authorize("jobSeeker"), getSavedJobs);
router.get("/:id", getJobById);
router.post("/:id/save", protect, authorize("jobSeeker"), toggleSaveJob);

// Existing job management endpoints
router.post("/", protect, createJob);
router.patch("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

module.exports = router;
