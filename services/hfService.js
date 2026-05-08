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

module.exports = {
  hf,
  classifyJob
};
