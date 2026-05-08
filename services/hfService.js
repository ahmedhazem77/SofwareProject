const { HfInference } = require("@huggingface/inference");

const hf = new HfInference(process.env.HF_TOKEN);

const CANDIDATE_LABELS = [
  "Frontend",
  "Backend",
  "AI/ML",
  "DevOps",
  "Data Engineering",
  "Other"
];

const classifyJob = async (description) => {
  try {
    const result = await hf.zeroShotClassification({
      model: "facebook/bart-large-mnli",
      inputs: description,
      parameters: { candidate_labels: CANDIDATE_LABELS }
    });

    return result.labels?.[0] || "Other";
  } catch (err) {
    console.error("HF classification error:", err.message);
    return "Other";
  }
};

const extractSkills = async (text) => {
  try {
    if (!process.env.HF_TOKEN) {
      throw new Error("HF_TOKEN is missing in .env");
    }

    const model =
      process.env.HF_SKILL_NER_MODEL ||
      "jjzha/jobbert-base-cased-job-domain-knowledge";

    const entities = await hf.tokenClassification({
      model,
      inputs: text
    });

    console.log("HF entities:", entities);

    const skills = [];

    entities.forEach((entity) => {
      const label = entity.entity_group || entity.entity || "";
      const word = entity.word || "";

      if (!word) return;

      const isSkill =
        label.toLowerCase().includes("skill") ||
        label.toLowerCase().includes("knowledge") ||
        label.toLowerCase().includes("tech");

      if (isSkill) {
        skills.push(word.replace(/^##/, ""));
      }
    });

    return [...new Set(skills)];
  } catch (err) {
    console.error("HF skill extraction error:", err.message);
    throw new Error(err.message || "Failed to extract skills");
  }
};

module.exports = {
  hf,
  classifyJob,
  extractSkills
};