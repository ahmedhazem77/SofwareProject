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

    // FIXED
    return (
      result.labels?.[0] ||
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

    console.log(
      "HF Skill Entities:",
      entities
    );

    const skills = [];

    let currentSkill = "";

    entities.forEach((entity) => {

      const word =
        entity.word || "";

      if (!word) return;

      // CONTINUATION TOKEN
      if (word.startsWith("##")) {

        currentSkill +=
          word.replace("##", "");

      }

      // NEW TOKEN
      else {

        // SAVE PREVIOUS
        if (currentSkill) {

          skills.push(
            currentSkill
          );

        }

        currentSkill = word;

      }

    });

    // SAVE LAST TOKEN
    if (currentSkill) {

      skills.push(currentSkill);

    }

    // CLEANUP
    const cleanedSkills =
      skills
        .map((skill) =>
          skill.trim()
        )
        .filter(
          (skill) =>
            skill.length > 2
        );

    return [
      ...new Set(cleanedSkills)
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