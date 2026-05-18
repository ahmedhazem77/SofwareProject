const bcrypt = require("bcryptjs");
const User = require("../models/user");
const { extractSkills } = require("../services/hfServices");

/*
|--------------------------------------------------------------------------
| Get Profile
|--------------------------------------------------------------------------
*/

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      user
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
| Update Profile
|--------------------------------------------------------------------------
*/

exports.updateProfile = async (req, res) => {
  try {

    const allowedFields = [
      "name",
      "bio",
      "profilePicture"
    ];

    const updates = {};

    allowedFields.forEach((field) => {

      if (
        Object.prototype.hasOwnProperty.call(req.body, field)
      ) {
        updates[field] = req.body[field];
      }

    });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    return res.status(200).json({
      success: true,
      user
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
| Change Password
|--------------------------------------------------------------------------
*/

exports.changePassword = async (req, res) => {
  try {

    const {
      currentPassword,
      newPassword
    } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message:
          "currentPassword and newPassword are required"
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message:
          "New password must be at least 6 characters"
      });
    }

    const user = await User.findById(req.user._id)
      .select("+password");

    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect"
      });
    }

    user.password = await bcrypt.hash(
      newPassword,
      10
    );

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully"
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
| Extract Skills From Profile
|--------------------------------------------------------------------------
*/

exports.extractSkillsFromProfile = async (req, res) => {
  try {

    const { text } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({
        success: false,
        message:
          "text is required and must be a string."
      });
    }

    const skills = await extractSkills(text);

    // Save skills to user
    req.user.skills = skills;

    await req.user.save();

    return res.status(200).json({
      success: true,
      skills
    });

  } catch (err) {

    console.error(
      "Extract skills controller error:",
      err
    );

    return res.status(500).json({
      success: false,
      message:
        err.message ||
        "Failed to extract skills"
    });

  }
};