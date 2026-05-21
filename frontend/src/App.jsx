import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PrivateRoute from './components/PrivateRoute'
import RoleRoute from './components/RoleRoute'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import LoginPage from './pages/LoginPage'
import RecommendedJobsPage from './pages/RecommendedJobsPage'
import RegisterPage from './pages/RegisterPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import HomePage from './pages/HomePage'
import ChangePasswordPage from './pages/profile/ChangePasswordPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminRecruitersPage from './pages/admin/AdminRecruitersPage'
import AdminJobsPage from './pages/admin/AdminJobsPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'
import RecruiterDashboardPage from './pages/recruiter/RecruiterDashboardPage'
import './App.css'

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

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
