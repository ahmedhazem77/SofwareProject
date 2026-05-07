const JobPost = require("../models/jobPost");
const { classifyJob } = require("../services/hfService");

exports.createJob = async (req, res) => {
  try {
    if (req.user.role !== "recruiter") {
      return res.status(403).json({
        success: false,
        message: "Only recruiters can post jobs."
      });
    }

    if (req.user.status === "pending") {
      return res.status(403).json({
        success: false,
        message: "Your account is pending approval. Wait for admin approval before posting jobs."
      });
    }

    const { title, company, description, requirements, location, type, salary, totalSlots } = req.body;

    if (!title || !company || !description || !requirements || !location || !type) {
      return res.status(400).json({
        success: false,
        message: "title, company, description, requirements, location, and type are required."
      });
    }

    const category = await classifyJob(description);

    const job = await JobPost.create({
      title,
      company,
      description,
      requirements,
      location,
      type,
      salary,
      totalSlots,
      category,
      createdBy: req.user._id
    });

    res.status(201).json({ success: true, job });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await JobPost.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    if (req.user.role !== "recruiter") {
      return res.status(403).json({ success: false, message: "Not authorised to edit this job" });
    }

    if (job.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Not authorised to edit this job" });
    }

    const updates = req.body;

    if (updates.description) {
      updates.category = await classifyJob(updates.description);
    }

    Object.assign(job, updates);
    await job.save();

    res.status(200).json({ success: true, job });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const job = await JobPost.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    const isOwner = job.createdBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: "Not authorised to delete this job" });
    }

    await job.deleteOne();

    res.status(200).json({ success: true, message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
