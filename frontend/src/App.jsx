import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PrivateRoute from './components/PrivateRoute'
import RoleRoute from './components/RoleRoute'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminJobsPage from './pages/admin/AdminJobsPage'
import AdminRecruitersPage from './pages/admin/AdminRecruitersPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import Profile from './pages/Profile'
import ProfileEdit from './pages/ProfileEdit'
import ChangePasswordPage from './pages/profile/ChangePasswordPage'
import RecommendedJobsPage from './pages/RecommendedJobsPage'
import RegisterPage from './pages/RegisterPage'
import RecruiterDashboardPage from './pages/recruiter/RecruiterDashboardPage'
import CreateJobPage from './pages/recruiter/CreateJobPage'
import EditJobPage from './pages/recruiter/EditJobPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import JobListPage from './pages/JobListPage'
import JobDetailPage from './pages/JobDetailPage'
import SavedJobsPage from './pages/SavedJobsPage'
import MyApplicationsPage from './pages/MyApplicationsPage'
import ApplicantsPage from './pages/recruiter/ApplicantsPage'
import './App.css'
import './styles/jobs.css'
import './styles/recruiter-jobs.css'
import './styles/applications.css'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

          <Route path="/jobs" element={<JobListPage />} />

          <Route element={<PrivateRoute />}>
            <Route
              path="/profile/change-password"
              element={<ChangePasswordPage />}
            />

            <Route element={<RoleRoute allowedRoles={['jobSeeker']} />}>
              <Route
                path="/jobs/recommended"
                element={<RecommendedJobsPage />}
              />
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile/edit" element={<ProfileEdit />} />
              <Route path="/jobs/saved" element={<SavedJobsPage />} />
              <Route
                path="/applications/my"
                element={<MyApplicationsPage />}
              />
            </Route>

            <Route element={<RoleRoute allowedRoles={['recruiter']} />}>
              <Route
                path="/recruiter/dashboard"
                element={<RecruiterDashboardPage />}
              />
              <Route path="/recruiter/jobs/create" element={<CreateJobPage />} />
              <Route path="/recruiter/jobs/:id/edit" element={<EditJobPage />} />
              <Route
                path="/recruiter/applicants/:jobId"
                element={<ApplicantsPage />}
              />
            </Route>

            <Route element={<RoleRoute allowedRoles={['admin']} />}>
              <Route
                path="/admin/dashboard"
                element={<AdminDashboardPage />}
              />
              <Route
                path="/admin/recruiters"
                element={<AdminRecruitersPage />}
              />
              <Route path="/admin/jobs" element={<AdminJobsPage />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
            </Route>

            <Route element={<RoleRoute allowedRoles={['recruiter']} />}>
              <Route
                path="/recruiter/dashboard"
                element={<RecruiterDashboardPage />}
              />
            </Route>

            <Route element={<RoleRoute allowedRoles={['admin']} />}>
              <Route
                path="/admin/dashboard"
                element={<AdminDashboardPage />}
              />
              <Route
                path="/admin/recruiters"
                element={<AdminRecruitersPage />}
              />
              <Route path="/admin/jobs" element={<AdminJobsPage />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
            </Route>
          </Route>

          <Route path="/jobs/:id" element={<JobDetailPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
