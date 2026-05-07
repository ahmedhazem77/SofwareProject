const { HfInference } = require("@huggingface/inference");

const hf = new HfInference(process.env.HF_TOKEN);

const CANDIDATE_LABELS = ["Frontend", "Backend", "AI/ML", "DevOps", "Data Engineering", "Other"];

const classifyJob = async (description) => {
  try {
    const result = await hf.zeroShotClassification({
      model: "facebook/bart-large-mnli",
      inputs: [description],
      parameters: { candidate_labels: CANDIDATE_LABELS }
    });
    return result[0].labels[0];
  } catch (err) {
    console.error("HF classification error:", err.message);
    return "Other";
  }
};

module.exports = { hf, classifyJob };
