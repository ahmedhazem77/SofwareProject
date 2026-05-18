const { HfInference } =
  require("@huggingface/inference");

const hf = new HfInference(
  process.env.HF_TOKEN
);

/*
|--------------------------------------------------------------------------
| Job Classification Labels
|--------------------------------------------------------------------------
*/

const CANDIDATE_LABELS = [

  "Frontend Development",

  "Backend Development",

  "Artificial Intelligence",

  "DevOps",

  "Data Engineering",

  "Mobile Development",

  "Cybersecurity",

  "UI/UX Design"

];

/*
|--------------------------------------------------------------------------
| Classify Job
|--------------------------------------------------------------------------
*/

const classifyJob = async (
  description
) => {

  try {

    const result =
      await hf.zeroShotClassification({

        model:
          "facebook/bart-large-mnli",

        inputs: description,

        parameters: {

          candidate_labels:
            CANDIDATE_LABELS

        }

      });

    console.log(
      "HF Classification Result:",
      result
    );

    return (
      result[0]?.label ||
      "Other"
    );

  } catch (err) {

    console.error(
      "HF classification error:",
      err.message
    );

    return "Other";

  }

};

/*
|--------------------------------------------------------------------------
| Extract Skills
|--------------------------------------------------------------------------
*/

const extractSkills = async (
  text
) => {

  try {

    if (!process.env.HF_TOKEN) {

      throw new Error(
        "HF_TOKEN is missing in .env"
      );

    }

    const model =

      process.env.HF_SKILL_NER_MODEL ||

      "jjzha/jobbert-base-cased-job-domain-knowledge";

    const entities =
      await hf.tokenClassification({

        model,

        inputs: text

      });

    const skills = [];

    entities.forEach((entity) => {

      const word =
        entity.word || "";

      if (!word) return;

      skills.push(
        word.replace(/^##/, "")
      );

    });

    return [
      ...new Set(skills)
    ];

  } catch (err) {

    console.error(
      "HF skill extraction error:",
      err.message
    );

    throw new Error(
      err.message ||
      "Failed to extract skills"
    );

  }

};

module.exports = {

  hf,

  classifyJob,

  extractSkills

};