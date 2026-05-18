const express = require("express");

const router = express.Router();

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

const {

  applyToJob,

  getApplicants,

  getMyApplications,

  updateApplicationStatus,

  getAllApplications

} = require(
  "../controllers/applicationController"
);

/*
|--------------------------------------------------------------------------
| Job Applications
|--------------------------------------------------------------------------
*/

router.post(
  "/jobs/:jobId/apply",
  protect,
  authorize("jobSeeker"),
  applyToJob
);

router.get(
  "/jobs/:jobId/applicants",
  protect,
  authorize("recruiter"),
  getApplicants
);

router.get(
  "/my",
  protect,
  authorize("jobSeeker"),
  getMyApplications
);

router.patch(
  "/:id/status",
  protect,
  authorize("recruiter"),
  updateApplicationStatus
);

router.get(
  "/",
  protect,
  authorize("admin"),
  getAllApplications
);

module.exports = router;