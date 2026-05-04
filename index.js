require("dotenv").config();
require("./dbConnection"); // ✅ ADD THIS


const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/jobs", require("./routes/jobRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});