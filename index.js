require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8"]);

console.log("Starting server...");
console.log("MONGO_URI:", process.env.MONGO_URI);
console.log("Connecting Mongo...");

const requiredEnv = ["MONGO_URI", "JWT_SECRET"];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    console.error(`Missing required environment variable: ${key}`);
    console.error(
      "Create a .env file in the project root (see .env.example)."
    );
    process.exit(1);
  }
}

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes =
  require("./routes/authRoutes");

const jobRoutes =
  require("./routes/jobRoutes");

const applicationRoutes =
  require("./routes/applicationRoutes");

const profileRoutes =
  require("./routes/profileRoutes");

const userRoutes =
  require("./routes/userRoutes");

const errorHandler =
  require("./middleware/errorHandler");

const app = express();

/*
|--------------------------------------------------------------------------
| Middleware
|--------------------------------------------------------------------------
*/

app.use(cors());

app.use(express.json());

/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
*/

app.use(
  "/api/v1/auth",
  authRoutes
);

app.use(
  "/api/v1/jobs",
  jobRoutes
);

app.use(
  "/api/v1/applications",
  applicationRoutes
);

app.use(
  "/api/v1/profile",
  profileRoutes
);

app.use(
  "/api/v1",
  userRoutes
);

/*
|--------------------------------------------------------------------------
| Root Route
|--------------------------------------------------------------------------
*/

app.get("/", (req, res) => {

  res.send("API Running...");

});

/*
|--------------------------------------------------------------------------
| Error Handler
|--------------------------------------------------------------------------
*/

app.use(errorHandler);

/*
|--------------------------------------------------------------------------
| MongoDB Connection
|--------------------------------------------------------------------------
*/

mongoose.connect(
  process.env.MONGO_URI
)

.then(() => {

  console.log(
    "MongoDB Connected"
  );

  const PORT =
    process.env.PORT || 5000;

  app.listen(PORT, () => {

    console.log(
      `Server running on port ${PORT}`
    );

  });

})

.catch((err) => {

  console.log(err);

});