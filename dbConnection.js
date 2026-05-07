const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected");
  })
  .catch((err) => {
    console.error("DB Error:", err.message);
  });