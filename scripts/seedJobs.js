/**
 * Safe seed script for GIU Nexus job browsing tests.
 * - Does NOT delete existing data
 * - Upserts seed recruiters by email
 * - Inserts jobs only when title+company pair is missing
 *
 * Run: node scripts/seedJobs.js
 */

require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("../models/user");
const JobPost = require("../models/jobPost");

const SEED_TAG = "[GIU-Seed]";
const DEFAULT_PASSWORD = "SeedPass123!";

const RECRUITERS = [
  {
    email: "seed.recruiter.valeo@giu-nexus.test",
    name: "Valeo Talent Team",
  },
  {
    email: "seed.recruiter.vodafone@giu-nexus.test",
    name: "Vodafone HR",
  },
  {
    email: "seed.recruiter.tech@giu-nexus.test",
    name: "Tech Partners Recruiting",
  },
  {
    email: "seed.recruiter.enterprise@giu-nexus.test",
    name: "Enterprise Hiring",
  },
];

const TEST_JOB_SEEKER = {
  email: "seed.jobseeker@giu-nexus.test",
  name: "Seed Test Student",
  role: "jobSeeker",
  status: "approved",
  skills: [
    "Python",
    "Machine Learning",
    "TensorFlow",
    "PyTorch",
    "NLP",
    "deep learning",
    "scikit-learn",
  ],
  bio: "GIU computer science student interested in AI/ML internships.",
};

const JOBS = [
  {
    title: "Software Engineering Intern",
    company: "Valeo",
    location: "Cairo",
    type: "internship",
    status: "open",
    category: "Backend",
    salary: 8000,
    totalSlots: 5,
    recruiterEmail: "seed.recruiter.valeo@giu-nexus.test",
    requirements: [
      "Java or C++",
      "Data structures",
      "Git",
      "Software Engineering fundamentals",
    ],
    description: `${SEED_TAG} Join Valeo's embedded software team in Cairo. Build automotive features with mentorship from senior engineers.`,
  },
  {
    title: "Data Science Graduate Program",
    company: "Vodafone",
    location: "Giza",
    type: "full-time",
    status: "open",
    category: "Data Engineering",
    salary: 22000,
    totalSlots: 3,
    recruiterEmail: "seed.recruiter.vodafone@giu-nexus.test",
    requirements: [
      "Python",
      "SQL",
      "Statistics",
      "Data Science",
      "Pandas",
    ],
    description: `${SEED_TAG} Vodafone Egypt graduate track for analytics and customer insights pipelines.`,
  },
  {
    title: "Cybersecurity Operations Analyst",
    company: "Orange",
    location: "Cairo",
    type: "full-time",
    status: "open",
    category: "Cybersecurity",
    salary: 18000,
    totalSlots: 2,
    recruiterEmail: "seed.recruiter.tech@giu-nexus.test",
    requirements: [
      "Network security",
      "SIEM tools",
      "Incident response",
      "Cybersecurity",
    ],
    description: `${SEED_TAG} Monitor telecom infrastructure, triage alerts, and support SOC playbooks.`,
  },
  {
    title: "Frontend Developer Intern",
    company: "Microsoft",
    location: "Remote",
    type: "internship",
    status: "open",
    category: "Frontend",
    salary: 12000,
    totalSlots: 4,
    recruiterEmail: "seed.recruiter.tech@giu-nexus.test",
    requirements: ["React", "TypeScript", "HTML", "CSS", "REST APIs"],
    description: `${SEED_TAG} Remote-friendly internship contributing to internal dashboards and partner tools.`,
  },
  {
    title: "Mobile Engineer (Android)",
    company: "Instabug",
    location: "Cairo",
    type: "full-time",
    status: "open",
    category: "Mobile Development",
    salary: 25000,
    totalSlots: 2,
    recruiterEmail: "seed.recruiter.tech@giu-nexus.test",
    requirements: [
      "Kotlin",
      "Android SDK",
      "Mobile Development",
      "REST APIs",
    ],
    description: `${SEED_TAG} Ship SDK improvements used by thousands of mobile teams worldwide.`,
  },
  {
    title: "Cloud DevOps Engineer",
    company: "Dell",
    location: "Alexandria",
    type: "full-time",
    status: "open",
    category: "DevOps",
    salary: 24000,
    totalSlots: 2,
    recruiterEmail: "seed.recruiter.enterprise@giu-nexus.test",
    requirements: [
      "AWS",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "DevOps",
    ],
    description: `${SEED_TAG} Automate cloud deployments and improve observability for enterprise clients.`,
  },
  {
    title: "Machine Learning Intern",
    company: "Amazon",
    location: "Cairo",
    type: "internship",
    status: "open",
    category: "AI/ML",
    salary: 15000,
    totalSlots: 6,
    recruiterEmail: "seed.recruiter.enterprise@giu-nexus.test",
    requirements: [
      "Python",
      "Machine Learning",
      "TensorFlow",
      "PyTorch",
      "NLP",
      "deep learning",
    ],
    description: `${SEED_TAG} Work on recommendation and demand forecasting models with the Cairo ML team. Ideal for AI/ML students.`,
  },
  {
    title: "UI/UX Design Intern",
    company: "Siemens",
    location: "Cairo",
    type: "internship",
    status: "open",
    category: "UI/UX Design",
    salary: 7000,
    totalSlots: 3,
    recruiterEmail: "seed.recruiter.valeo@giu-nexus.test",
    requirements: [
      "Figma",
      "User research",
      "UI/UX Design",
      "Prototyping",
    ],
    description: `${SEED_TAG} Design industrial IoT interfaces with usability testing and design systems.`,
  },
  {
    title: "Backend Platform Engineer",
    company: "Etisalat",
    location: "Cairo",
    type: "full-time",
    status: "closed",
    category: "Backend",
    salary: 20000,
    totalSlots: 0,
    recruiterEmail: "seed.recruiter.vodafone@giu-nexus.test",
    requirements: ["Node.js", "MongoDB", "Microservices", "API design"],
    description: `${SEED_TAG} Role filled — billing platform squad (listed for closed-job UI tests).`,
  },
  {
    title: "Full Stack Software Intern",
    company: "Ejada",
    location: "Giza",
    type: "internship",
    status: "open",
    category: "Software Engineering",
    salary: 9000,
    totalSlots: 8,
    recruiterEmail: "seed.recruiter.valeo@giu-nexus.test",
    requirements: [
      "JavaScript",
      "React",
      "Node.js",
      "Software Engineering",
    ],
    description: `${SEED_TAG} Ejada digital transformation projects for public-sector clients.`,
  },
  {
    title: "Part-Time Technical Content Specialist",
    company: "Microsoft",
    location: "Remote",
    type: "part-time",
    status: "open",
    category: "Software Engineering",
    salary: 6000,
    totalSlots: 2,
    recruiterEmail: "seed.recruiter.tech@giu-nexus.test",
    requirements: ["Technical writing", "Developer tools", "Markdown"],
    description: `${SEED_TAG} Part-time remote role documenting APIs and sample projects.`,
  },
  {
    title: "QA Automation Intern (Closed)",
    company: "Valeo",
    location: "Cairo",
    type: "internship",
    status: "closed",
    category: "Software Engineering",
    salary: 7500,
    totalSlots: 0,
    recruiterEmail: "seed.recruiter.valeo@giu-nexus.test",
    requirements: ["Selenium", "JUnit", "Test automation"],
    description: `${SEED_TAG} Closed listing for save-button disabled state testing.`,
  },
  {
    title: "DevOps Intern",
    company: "Amazon",
    location: "Cairo",
    type: "internship",
    status: "open",
    category: "DevOps",
    salary: 11000,
    totalSlots: 4,
    recruiterEmail: "seed.recruiter.enterprise@giu-nexus.test",
    requirements: ["Linux", "AWS", "Terraform", "Python", "DevOps"],
    description: `${SEED_TAG} Cloud/DevOps internship supporting deployment pipelines.`,
  },
  {
    title: "React Frontend Developer (Part-Time)",
    company: "Instabug",
    location: "Cairo",
    type: "part-time",
    status: "open",
    category: "Frontend",
    salary: 10000,
    totalSlots: 2,
    recruiterEmail: "seed.recruiter.tech@giu-nexus.test",
    requirements: ["React", "Redux", "TypeScript", "Frontend"],
    description: `${SEED_TAG} Part-time frontend work on crash reporting dashboards.`,
  },
  {
    title: "Cybersecurity Intern",
    company: "Vodafone",
    location: "Giza",
    type: "internship",
    status: "open",
    category: "Cybersecurity",
    salary: 8500,
    totalSlots: 5,
    recruiterEmail: "seed.recruiter.vodafone@giu-nexus.test",
    requirements: [
      "Security fundamentals",
      "Penetration testing basics",
      "Cybersecurity",
    ],
    description: `${SEED_TAG} Assist red-team exercises and vulnerability scans.`,
  },
  {
    title: "Data Engineering Intern",
    company: "Orange",
    location: "Alexandria",
    type: "internship",
    status: "open",
    category: "Data Engineering",
    salary: 9500,
    totalSlots: 4,
    recruiterEmail: "seed.recruiter.tech@giu-nexus.test",
    requirements: ["Python", "Spark", "ETL", "SQL", "Data Science"],
    description: `${SEED_TAG} Build data pipelines for network analytics.`,
  },
  {
    title: "AI Research Intern",
    company: "Dell",
    location: "Remote",
    type: "internship",
    status: "open",
    category: "AI/ML",
    salary: 14000,
    totalSlots: 3,
    recruiterEmail: "seed.recruiter.enterprise@giu-nexus.test",
    requirements: [
      "Python",
      "Machine Learning",
      "Computer Vision",
      "PyTorch",
      "deep learning",
    ],
    description: `${SEED_TAG} Research-oriented AI/ML internship — strong match for ML-focused students.`,
  },
  {
    title: "Software Engineering Co-op",
    company: "Siemens",
    location: "Cairo",
    type: "internship",
    status: "open",
    category: "Software Engineering",
    salary: 10000,
    totalSlots: 6,
    recruiterEmail: "seed.recruiter.valeo@giu-nexus.test",
    requirements: [
      "C#",
      ".NET",
      "Software Engineering",
      "Agile",
    ],
    description: `${SEED_TAG} Six-month co-op on industrial automation software.`,
  },
  {
    title: "iOS Mobile Intern",
    company: "Etisalat",
    location: "Cairo",
    type: "internship",
    status: "open",
    category: "Mobile Development",
    salary: 9000,
    totalSlots: 3,
    recruiterEmail: "seed.recruiter.vodafone@giu-nexus.test",
    requirements: ["Swift", "iOS", "Mobile Development", "UIKit"],
    description: `${SEED_TAG} Consumer app squad — mobile features and releases.`,
  },
  {
    title: "Cloud Platform Engineer",
    company: "Ejada",
    location: "Giza",
    type: "full-time",
    status: "open",
    category: "DevOps",
    salary: 26000,
    totalSlots: 2,
    recruiterEmail: "seed.recruiter.enterprise@giu-nexus.test",
    requirements: [
      "Azure",
      "Kubernetes",
      "Cloud/DevOps",
      "Infrastructure as code",
    ],
    description: `${SEED_TAG} Cloud/DevOps role for hybrid enterprise migrations.`,
  },
];

async function connectDb() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI missing — create .env from .env.example");
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB Connected (seed script)");
}

async function ensureRecruiter({ email, name }) {
  let user = await User.findOne({ email });
  if (user) {
    return user;
  }

  const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 10);

  user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "recruiter",
    status: "approved",
  });

  console.log(`  + Recruiter created: ${email}`);
  return user;
}

async function ensureJobSeeker() {
  let user = await User.findOne({ email: TEST_JOB_SEEKER.email });
  if (user) {
    user.skills = TEST_JOB_SEEKER.skills;
    user.bio = TEST_JOB_SEEKER.bio;
    user.status = "approved";
    await user.save();
    console.log(`  = Job seeker updated (skills for recommendations): ${user.email}`);
    return user;
  }

  const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 10);

  user = await User.create({
    name: TEST_JOB_SEEKER.name,
    email: TEST_JOB_SEEKER.email,
    password: hashedPassword,
    role: TEST_JOB_SEEKER.role,
    status: TEST_JOB_SEEKER.status,
    skills: TEST_JOB_SEEKER.skills,
    bio: TEST_JOB_SEEKER.bio,
  });

  console.log(`  + Job seeker created: ${user.email}`);
  return user;
}

async function insertJobIfMissing(jobDef, recruiterId) {
  const exists = await JobPost.findOne({
    title: jobDef.title,
    company: jobDef.company,
  });

  if (exists) {
    return { created: false, job: exists };
  }

  const job = await JobPost.create({
    title: jobDef.title,
    company: jobDef.company,
    description: jobDef.description,
    requirements: jobDef.requirements,
    location: jobDef.location,
    type: jobDef.type,
    salary: jobDef.salary,
    category: jobDef.category,
    totalSlots: jobDef.totalSlots,
    status: jobDef.status,
    createdBy: recruiterId,
  });

  return { created: true, job };
}

async function run() {
  console.log("GIU Nexus — seed jobs (safe mode, no deletes)\n");

  await connectDb();

  const recruiterMap = new Map();

  console.log("Recruiters:");
  for (const r of RECRUITERS) {
    const user = await ensureRecruiter(r);
    recruiterMap.set(r.email, user._id);
  }

  console.log("\nTest job seeker (recommendations):");
  await ensureJobSeeker();

  console.log("\nJobs:");
  let created = 0;
  let skipped = 0;
  const categories = new Set();

  for (const jobDef of JOBS) {
    const recruiterId = recruiterMap.get(jobDef.recruiterEmail);
    const { created: wasCreated, job } = await insertJobIfMissing(
      jobDef,
      recruiterId
    );

    categories.add(job.category);

    if (wasCreated) {
      created++;
      console.log(`  + ${job.company} — ${job.title} (${job.status}, ${job.type})`);
    } else {
      skipped++;
      console.log(`  = skip (exists): ${jobDef.company} — ${jobDef.title}`);
    }
  }

  const total = await JobPost.countDocuments();
  const openCount = await JobPost.countDocuments({ status: "open" });
  const aiMlCount = await JobPost.countDocuments({
    category: "AI/ML",
    status: "open",
  });

  console.log("\n--- Summary ---");
  console.log(`Jobs created this run: ${created}`);
  console.log(`Jobs skipped (already existed): ${skipped}`);
  console.log(`Total jobs in DB: ${total}`);
  console.log(`Open jobs: ${openCount}`);
  console.log(`Open AI/ML jobs: ${aiMlCount}`);
  console.log(`Categories in seed set: ${[...categories].sort().join(", ")}`);
  console.log(`\nTest login (recommendations): ${TEST_JOB_SEEKER.email} / ${DEFAULT_PASSWORD}`);

  await mongoose.disconnect();
  console.log("\nDone.");
}

run().catch((err) => {
  console.error(err);
  mongoose.disconnect();
  process.exit(1);
});
