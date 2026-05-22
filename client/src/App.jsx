import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import RoleRoute from "./components/RoleRoute";
import HomePage from "./pages/HomePage";
import JobListPage from "./pages/JobListPage";
import JobDetailPage from "./pages/JobDetailPage";
import SavedJobsPage from "./pages/SavedJobsPage";
import AuthStubPage from "./pages/AuthStubPage";
import "./styles/auth-layout.css";
import "./styles/jobs.css";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<AuthStubPage title="Login" />} />
          <Route
            path="/register"
            element={<AuthStubPage title="Register" />}
          />
          <Route path="/jobs" element={<JobListPage />} />
          <Route element={<PrivateRoute />}>
            <Route element={<RoleRoute allowedRoles={["jobSeeker"]} />}>
              <Route path="/jobs/saved" element={<SavedJobsPage />} />
            </Route>
          </Route>
          <Route path="/jobs/:id" element={<JobDetailPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
import { Routes, Route, Navigate } from 'react-router-dom'
import RoleRoute from './components/RoleRoute.jsx'
import CreateJobPage from './pages/CreateJobPage.jsx'
import EditJobPage from './pages/EditJobPage.jsx'

function App() {
  return (
    <Routes>
      {/* Member 3: Recruiter job management routes */}
      <Route element={<RoleRoute role="recruiter" />}>
        <Route path="/recruiter/jobs/create" element={<CreateJobPage />} />
        <Route path="/recruiter/jobs/:id/edit" element={<EditJobPage />} />
      </Route>

      {/* Temporary placeholder — other members will replace these */}
      <Route path="/login" element={<div style={{ padding: 32, fontFamily: 'sans-serif' }}>Login page — to be implemented by another member.<br /><br /><small>To test Member 3 pages, set localStorage token and user, then navigate to <b>/recruiter/jobs/create</b></small></div>} />
      <Route path="/" element={<Navigate to="/recruiter/jobs/create" replace />} />
    </Routes>
  )
}

export default App
