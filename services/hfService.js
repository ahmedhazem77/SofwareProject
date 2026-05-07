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
      inputs: [description],
      parameters: { candidate_labels: CANDIDATE_LABELS }
    });

    return result[0].labels[0];
  } catch (err) {
    console.error("HF classification error:", err.message);
    return "Other";
  }
};

const extractSkills = async (text) => {
  try {
    const model =
      process.env.HF_SKILL_NER_MODEL ||
      "jjzha/jobbert-base-cased-job-domain-knowledge";

    const entities = await hf.tokenClassification({
      model,
      inputs: text
    });

    const skills = [];

    entities.forEach((entity) => {
      const label = entity.entity_group || entity.entity || "";
      const word = entity.word || "";

      const isSkill =
        label.toLowerCase().includes("skill") ||
        label.toLowerCase().includes("knowledge");

      if (isSkill && word) {
        skills.push(word.replace(/^##/, ""));
      }
    });

    return [...new Set(skills)];
  } catch (err) {
    console.error("HF skill extraction error:", err.message);
    throw new Error("Failed to extract skills");
  }
};

module.exports = {
  hf,
  classifyJob,
  extractSkills
};