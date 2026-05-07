const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  try {
    let token;

    // 1. Get token from header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // 2. If no token
    if (!token) {
      return res.status(401).json({
        message: "Not authorized, no token"
      });
    }

    // 3. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Get user from DB
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "User not found"
      });
    }

    // 5. Attach user to request
    req.user = user;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Not authorized, token failed"
    });
  }
};

exports.authorize = (...roles) => (req, res, next) => {
  const allowedRoles = roles.map((role) => String(role).trim().toLowerCase());
  const currentRole = String(req.user?.role || "").trim().toLowerCase();

  if (!req.user || !allowedRoles.includes(currentRole)) {
    return res.status(403).json({
      message: "Not authorized to access this route",
      role: req.user?.role || null,
      allowedRoles: roles
    });
  }

  next();
};