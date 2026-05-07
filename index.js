require("dotenv").config();
const connectDB = require("./config/db");

const express = require("express");
const app = express();
const errorHandler = require("./middleware/errorHandler");

app.use(express.json());

app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/profile", require("./routes/profileRoutes"));
app.use("/api/v1", require("./routes/userRoutes"));

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});