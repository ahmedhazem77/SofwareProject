const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // check if user exists
    let user = await User.findOne({ email }).select("+password");
    if (user) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // status logic
    const status = role === "recruiter" ? "pending" : "approved";

    // create user
    user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      status
    });

    // generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || "7d" }
    );

 user.password = undefined;

res.status(201).json({
  success: true,
  token,
  user
});

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check if user exists
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // 2. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // 3. Generate token
    const payload = {
  id: user._id
};
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || "1d"
    });

    // 4. Remove password from response
    user.password = undefined;

    // 5. Send response
   res.status(200).json({
  success: true,
  token,
  user
});

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};