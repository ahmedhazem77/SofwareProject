const User = require("../models/User");
const JobPost = require("../models/JobPost");
const Application = require("../models/Application");

exports.getUsers = async (req, res) => {
  const { role, status } = req.query;
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.max(Number(req.query.limit) || 20, 1);
  const skip = (page - 1) * limit;

  const filter = {};
  if (role) filter.role = role;
  if (status) filter.status = status;

  const [total, users] = await Promise.all([
    User.countDocuments(filter),
    User.find(filter)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
  ]);

  return res.status(200).json({
    success: true,
    total,
    page,
    users,
  });
};

exports.getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");

  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  return res.status(200).json({
    success: true,
    user,
  });
};

exports.updateUserStatus = async (req, res) => {
  const { status } = req.body;
  const allowed = ["approved", "rejected", "pending"];

  if (!allowed.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be approved, rejected, or pending",
    });
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  ).select("-password");

  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  return res.status(200).json({
    success: true,
    user,
  });
};

exports.deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  return res.status(200).json({
    success: true,
    message: "User deleted",
  });
};

const aggregateCounts = (rows) =>
  rows.reduce((acc, row) => {
    acc[row._id] = row.count;
    return acc;
  }, {});

exports.getAdminStats = async (req, res) => {
  const [usersByRoleRows, jobsByStatusRows, appsByStatusRows, topJobs] =
    await Promise.all([
      User.aggregate([{ $group: { _id: "$role", count: { $sum: 1 } } }]),
      JobPost.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Application.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      JobPost.aggregate([
        {
          $lookup: {
            from: "applications",
            localField: "_id",
            foreignField: "job",
            as: "applications",
          },
        },
        {
          $addFields: {
            applicationCount: { $size: "$applications" },
          },
        },
        { $sort: { applicationCount: -1 } },
        { $limit: 5 },
        {
          $project: {
            _id: 1,
            title: 1,
            company: 1,
            applicationCount: 1,
          },
        },
      ]),
    ]);

  return res.status(200).json({
    success: true,
    stats: {
      usersByRole: aggregateCounts(usersByRoleRows),
      jobsByStatus: aggregateCounts(jobsByStatusRows),
      appsByStatus: aggregateCounts(appsByStatusRows),
      topJobs,
    },
  });
};
