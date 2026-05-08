const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");
const {
  getMyApplications,
  updateApplicationStatus,
  getAllApplications
} = require("../controllers/applicationController.js");  

router.get("/my",            protect, authorize("jobSeeker"),  getMyApplications);
router.patch("/:id/status",  protect, authorize("recruiter"),  updateApplicationStatus);
router.get("/",              protect, authorize("admin"),       getAllApplications);

module.exports = router;