Team members:
Ziad waleed 10000595
Yassin fady 16005869
Yassin amr 13001278
Sherif ahmed 13007249
Youssef mahmoud 1300532
Ahmed mahmoud hazem 13007555
GIU Nexus — AI-Powered Career & Talent Platform
 Project Overview

GIU Nexus is a full-stack web application designed to help university students find internships and job opportunities, while enabling recruiters to discover suitable candidates efficiently.

 Milestone 1 Scope

This milestone focuses on:

Setting up GitHub repository and collaboration workflow
Designing MongoDB schemas using Mongoose
 Database Schemas
1. User Schema

Represents all platform users (job seekers, recruiters, admins).
Includes:

name, email, password
profilePicture, bio
skills (array)
role (jobSeeker, recruiter, admin)
status (pending, approved, rejected)
createdAt
2. JobPost Schema

Represents job listings created by recruiters.
Includes:

title, company, description
requirements (array), location
type (full-time, part-time, internship)
salary, category
totalSlots, status
createdBy (reference to User)
createdAt
3. Application Schema

Represents job applications submitted by users.
Includes:

user (reference to User)
job (reference to JobPost)
coverLetter
status (pending, shortlisted, rejected)
appliedAt

A unique index is used to prevent duplicate applications:
(user + job)

 Technologies Used
Node.js
MongoDB Atlas
Mongoose
 

 Setup Instructions
Install dependencies:
npm install
Run the project:
node index.js
