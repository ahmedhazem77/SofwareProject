const mongoose = require("mongoose");

const JobPost = require("../models/jobPost");
const User = require("../models/user");

const {
  classifyJob
} = require("../services/hfServices");

/*
|--------------------------------------------------------------------------
| Constants
|--------------------------------------------------------------------------
*/

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;

/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

function isValidObjectId(id) {

  return mongoose.Types.ObjectId.isValid(id);

}

function buildJobsQuery(queryParams) {

  const {
    keyword,
    location,
    type,
    status
  } = queryParams;

  const query = {};

  if (location) {
    query.location = location;
  }

  if (type) {
    query.type = type;
  }

  if (status) {
    query.status = status;
  }

  if (keyword && keyword.trim() !== "") {

    const safeKeyword = keyword.trim();

    query.$or = [
      {
        title: {
          $regex: safeKeyword,
          $options: "i"
        }
      },
      {
        description: {
          $regex: safeKeyword,
          $options: "i"
        }
      },
      {
        company: {
          $regex: safeKeyword,
          $options: "i"
        }
      }
    ];

  }

  return query;

}

/*
|--------------------------------------------------------------------------
| Create Job
|--------------------------------------------------------------------------
*/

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
        message:
          "Your account is pending approval. Wait for admin approval before posting jobs."
      });

    }

    const {
      title,
      company,
      description,
      requirements,
      location,
      type,
      salary,
      totalSlots
    } = req.body;

    if (
      !title ||
      !company ||
      !description ||
      !requirements ||
      !location ||
      !type
    ) {

      return res.status(400).json({
        success: false,
        message:
          "title, company, description, requirements, location, and type are required."
      });

    }

    const category =
      await classifyJob(description);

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

    return res.status(201).json({
      success: true,
      job
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      message: err.message
    });

  }

};

/*
|--------------------------------------------------------------------------
| Update Job
|--------------------------------------------------------------------------
*/

exports.updateJob = async (req, res) => {

  try {

    const job =
      await JobPost.findById(req.params.id);

    if (!job) {

      return res.status(404).json({
        success: false,
        message: "Job not found"
      });

    }

    if (req.user.role !== "recruiter") {

      return res.status(403).json({
        success: false,
        message:
          "Not authorised to edit this job"
      });

    }

    if (
      job.createdBy.toString() !==
      req.user._id.toString()
    ) {

      return res.status(403).json({
        success: false,
        message:
          "Not authorised to edit this job"
      });

    }

    const updates = req.body;

    if (updates.description) {

      updates.category =
        await classifyJob(
          updates.description
        );

    }

    Object.assign(job, updates);

    await job.save();

    return res.status(200).json({
      success: true,
      job
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      message: err.message
    });

  }

};

/*
|--------------------------------------------------------------------------
| Delete Job
|--------------------------------------------------------------------------
*/

exports.deleteJob = async (req, res) => {

  try {

    const job =
      await JobPost.findById(req.params.id);

    if (!job) {

      return res.status(404).json({
        success: false,
        message: "Job not found"
      });

    }

    const isOwner =
      job.createdBy.toString() ===
      req.user._id.toString();

    const isAdmin =
      req.user.role === "admin";

    if (!isOwner && !isAdmin) {

      return res.status(403).json({
        success: false,
        message:
          "Not authorised to delete this job"
      });

    }

    await job.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Job deleted"
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      message: err.message
    });

  }

};

/*
|--------------------------------------------------------------------------
| Get All Jobs
|--------------------------------------------------------------------------
*/

exports.getJobs = async (req, res, next) => {

  try {

    const {
      page = DEFAULT_PAGE,
      limit = DEFAULT_LIMIT
    } = req.query;

    const pageNumber = Number(page);

    const limitNumber = Number(limit);

    const safePage =
      Number.isFinite(pageNumber) &&
      pageNumber > 0
        ? pageNumber
        : DEFAULT_PAGE;

    const safeLimit =
      Number.isFinite(limitNumber) &&
      limitNumber > 0
        ? limitNumber
        : DEFAULT_LIMIT;

    const skip =
      (safePage - 1) * safeLimit;

    const query =
      buildJobsQuery(req.query);

    const [total, jobs] =
      await Promise.all([

        JobPost.countDocuments(query),

        JobPost.find(query)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(safeLimit)

      ]);

    return res.status(200).json({
      success: true,
      total,
      page: safePage,
      jobs
    });

  } catch (err) {

    return next(err);

  }

};

/*
|--------------------------------------------------------------------------
| Get Job By ID
|--------------------------------------------------------------------------
*/

exports.getJobById = async (req, res, next) => {

  try {

    const { id } = req.params;

    if (!isValidObjectId(id)) {

      return res.status(404).json({
        success: false,
        message: "Job not found"
      });

    }

    const job =
      await JobPost.findById(id)
        .populate(
          "createdBy",
          "name email"
        );

    if (!job) {

      return res.status(404).json({
        success: false,
        message: "Job not found"
      });

    }

    return res.status(200).json({
      success: true,
      job
    });

  } catch (err) {

    return next(err);

  }

};

/*
|--------------------------------------------------------------------------
| Save / Unsave Job
|--------------------------------------------------------------------------
*/

exports.toggleSaveJob = async (
  req,
  res,
  next
) => {

  try {

    const { id } = req.params;

    if (!isValidObjectId(id)) {

      return res.status(404).json({
        success: false,
        message: "Job not found"
      });

    }

    const job =
      await JobPost.findById(id)
        .select("_id status");

    if (!job) {

      return res.status(404).json({
        success: false,
        message: "Job not found"
      });

    }

    if (job.status !== "open") {

      return res.status(400).json({
        success: false,
        message:
          "Cannot save a closed job"
      });

    }

    const userDoc =
      await User.findById(req.user._id)
        .select("savedJobs")
        .lean();

    if (!userDoc) {

      return res.status(404).json({
        success: false,
        message: "User not found"
      });

    }

    const savedJobs =
  userDoc.savedJobs || [];

const hasSaved =
  savedJobs.some(

    (savedJobId) =>

      String(savedJobId) ===
      String(job._id)

  );

    if (hasSaved) {

      await User.findByIdAndUpdate(
        req.user._id,
        {
          $pull: {
            savedJobs: job._id
          }
        },
        { new: true }
      );

      return res.status(200).json({
        success: true,
        message:
          "Job removed from saved",
        saved: false
      });

    }

    await User.findByIdAndUpdate(
      req.user._id,
      {
        $addToSet: {
          savedJobs: job._id
        }
      },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Job saved",
      saved: true
    });

  } catch (err) {

    return next(err);

  }

};

/*
|--------------------------------------------------------------------------
| Get Saved Jobs
|--------------------------------------------------------------------------
*/

exports.getSavedJobs = async (
  req,
  res,
  next
) => {

  try {

    const user =
      await User.findById(req.user._id)
        .populate({

          path: "savedJobs",

          options: {
            sort: {
              createdAt: -1
            }
          }

        });

    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User not found"
      });

    }

    return res.status(200).json({
      success: true,
      jobs: user.savedJobs
    });

  } catch (err) {

    return next(err);

  }

};

/*
|--------------------------------------------------------------------------
| Get My Posted Jobs
|--------------------------------------------------------------------------
*/

exports.getMyJobs = async (
  req,
  res,
  next
) => {

  try {

    const jobs =
      await JobPost.find({
        createdBy: req.user._id
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      jobs
    });

  } catch (err) {

    return next(err);

  }

};