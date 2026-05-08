const { hf } = require("../services/hfRecommendationService");
const JobPost = require("../models/jobPost");
const User = require("../models/user");

exports.getRecommendedJobs = async (req, res) => {
  try {

    const user =
      await User.findById(
        req.user._id
      );

    if (
      !user.skills ||
      user.skills.length === 0
    ) {

      return res.status(400).json({
        message:
          "No skills found. Please extract skills first."
      });

    }

    const userText = user.skills.join(", ");

    const jobs = await JobPost.find({ status: "open" });

    if (jobs.length === 0) {
      return res.status(200).json({
        jobs: []
      });
    }

    const jobTexts = jobs.map(job =>
      job.title + " " + job.requirements.join(" ")
    );

   const scoredJobs = jobs.map((job) => {

  const jobText =
    (
      job.title + " " +
      job.requirements.join(" ")
    ).toLowerCase();

  let score = 0;

  user.skills.forEach((skill) => {

    if (
      jobText.includes(
        skill.toLowerCase()
      )
    ) {

      score++;

    }

  });

  return {
    ...job.toObject(),
    score
  };

});

scoredJobs.sort(
  (a, b) => b.score - a.score
);

    res.status(200).json({
      success: true,
      jobs: scoredJobs
    });

  } catch (error) {
    console.error(error);

    const jobs = await JobPost.find({ status: "open" });

    res.status(200).json({
      success: true,
      jobs,
    
    });
  }
};