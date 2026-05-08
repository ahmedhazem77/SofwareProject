require("dotenv").config();
console.log("HF token exists:", !!process.env.HF_TOKEN);
console.log("HF token starts with hf_:", process.env.HF_TOKEN?.startsWith("hf_"));
console.log("HF token length:", process.env.HF_TOKEN?.length);
console.log("HF token first 6 chars:", process.env.HF_TOKEN?.slice(0, 6));
require("./dbConnection"); 


const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/jobs", require("./routes/jobRoutes"));
app.use("/api/v1/profile", require("./routes/profileRoutes"));
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});