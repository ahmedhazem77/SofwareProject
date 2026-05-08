const { extractSkills } = require("../services/hfService");

exports.extractSkillsFromProfile = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({
        success: false,
        message: "text is required and must be a string."
      });
    }

    const skills = await extractSkills(text);

    return res.status(200).json({
      success: true,
      skills
    });
  } catch (err) {
    console.error("Extract skills controller error:", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Failed to extract skills"
    });
  }
};