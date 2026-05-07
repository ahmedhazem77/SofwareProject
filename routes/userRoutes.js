const express = require("express");
const {
  getUsers,
  getUserById,
  updateUserStatus,
  deleteUser,
  getAdminStats,
} = require("../controllers/userController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/users", protect, authorize("admin"), getUsers);
router.get("/users/:id", protect, authorize("admin"), getUserById);
router.patch("/users/:id/status", protect, authorize("admin"), updateUserStatus);
router.delete("/users/:id", protect, authorize("admin"), deleteUser);
router.get("/admin/stats", protect, authorize("admin"), getAdminStats);

module.exports = router;
