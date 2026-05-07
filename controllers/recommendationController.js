const hf = require("../services/hfRecommendationService");
const JobPost = require("../models/jobPost");

exports.getRecommendedJobs = async (req, res) => {
  try {
    const user = req.user;

    if (!user.skills || user.skills.length === 0) {
      return res.status(400).json({
        message: "No skills found. Please extract skills first."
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

    const embeddings = await hf.featureExtraction({
      model: "sentence-transformers/all-MiniLM-L6-v2",
      inputs: [userText, ...jobTexts]
    });

    const cosineSimilarity = (a, b) => {
      const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);
      const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
      const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
      return dot / (magA * magB);
    };

    const userEmbedding = embeddings[0];

    const scoredJobs = jobs.map((job, index) => {
      const score = cosineSimilarity(userEmbedding, embeddings[index + 1]);
      return { ...job.toObject(), score };
    });

    scoredJobs.sort((a, b) => b.score - a.score);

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
      message: "Fallback: returning jobs without ranking"
    });
  }
};