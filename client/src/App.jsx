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
