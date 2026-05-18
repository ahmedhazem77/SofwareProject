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

const {
  getRecommendedJobs
} = require("../controllers/recommendationController");

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

/*
|--------------------------------------------------------------------------
| Public Job Browsing
|--------------------------------------------------------------------------
*/

router.get(
  "/",
  getJobs
);

router.get(
  "/recommended",
  protect,
  getRecommendedJobs
);

router.get(
  "/my-jobs",
  protect,
  authorize("recruiter"),
  getMyJobs
);

router.get(
  "/saved",
  protect,
  authorize("jobSeeker"),
  getSavedJobs
);

router.get(
  "/:id",
  getJobById
);

router.post(
  "/:id/save",
  protect,
  authorize("jobSeeker"),
  toggleSaveJob
);

/*
|--------------------------------------------------------------------------
| Recruiter Job Management
|--------------------------------------------------------------------------
*/

router.post(
  "/",
  protect,
  authorize("recruiter"),
  createJob
);

router.patch(
  "/:id",
  protect,
  authorize("recruiter"),
  updateJob
);

router.delete(
  "/:id",
  protect,
  deleteJob
);

module.exports = router;