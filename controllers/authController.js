const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      role
    } = req.body;

    // Check if email already exists
    let user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // Recruiters require approval
    const status =
      role === "recruiter"
        ? "pending"
        : "approved";

    // Create user
    user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      status
    });

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    // Remove password from response
    user.password = undefined;

    return res.status(201).json({
      success: true,
      token,
      user
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.login = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    // Remove password from response
    user.password = undefined;

    return res.status(200).json({
      success: true,
      token,
      user
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.logout = async (req, res) => {

  return res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });

};
