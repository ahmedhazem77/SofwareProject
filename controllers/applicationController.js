const Application =
  require("../models/application");

const JobPost =
  require("../models/jobPost");

/*
|--------------------------------------------------------------------------
| Apply To Job
|--------------------------------------------------------------------------
*/

exports.applyToJob = async (
  req,
  res
) => {

  try {

    const job =
      await JobPost.findById(
        req.params.jobId
      );

    if (!job) {

      return res.status(404).json({
        success: false,
        message: "Job not found"
      });

    }

    const application =
      await Application.create({

        user: req.user._id,

        job: req.params.jobId,

        coverLetter:
          req.body.coverLetter || ""

      });

    return res.status(201).json({
      success: true,
      application
    });

  } catch (err) {

    if (err.code === 11000) {

      return res.status(400).json({
        success: false,
        message:
          "You have already applied to this job"
      });

    }

    return res.status(500).json({
      success: false,
      message: err.message
    });

  }

};

/*
|--------------------------------------------------------------------------
| Get Applicants
|--------------------------------------------------------------------------
*/

exports.getApplicants = async (
  req,
  res
) => {

  try {

    const job =
      await JobPost.findById(
        req.params.jobId
      );

    if (!job) {

      return res.status(404).json({
        success: false,
        message: "Job not found"
      });

    }

    if (
      job.createdBy.toString() !==
      req.user._id.toString()
    ) {

      return res.status(403).json({
        success: false,
        message:
          "Not authorised to view applicants for this job"
      });

    }

    const applications =
      await Application.find({
        job: req.params.jobId
      })

      .populate(
        "user",
        "name email skills"
      );

    return res.status(200).json({
      success: true,
      applications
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
| Get My Applications
|--------------------------------------------------------------------------
*/

exports.getMyApplications =
  async (req, res) => {

  try {

    const applications =
      await Application.find({
        user: req.user._id
      })

      .populate(
        "job",
        "title company type status"
      );

    return res.status(200).json({
      success: true,
      applications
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
| Update Application Status
|--------------------------------------------------------------------------
*/

exports.updateApplicationStatus =
  async (req, res) => {

  try {

    const application =
      await Application.findById(
        req.params.id
      )

      .populate("job");

    if (!application) {

      return res.status(404).json({
        success: false,
        message:
          "Application not found"
      });

    }

    if (
      application.job.createdBy.toString() !==
      req.user._id.toString()
    ) {

      return res.status(403).json({
        success: false,
        message:
          "Not authorised to update this application"
      });

    }

    application.status =
      req.body.status;

    await application.save();

    return res.status(200).json({
      success: true,
      application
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
| Get All Applications
|--------------------------------------------------------------------------
*/

exports.getAllApplications =
  async (req, res) => {

  try {

    const page =
      parseInt(req.query.page) || 1;

    const limit =
      parseInt(req.query.limit) || 20;

    const skip =
      (page - 1) * limit;

    const total =
      await Application.countDocuments();

    const applications =
      await Application.find()

      .populate(
        "user",
        "name email"
      )

      .populate(
        "job",
        "title company"
      )

      .skip(skip)

      .limit(limit);

    return res.status(200).json({
      success: true,
      total,
      page,
      applications
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      message: err.message
    });

  }

};