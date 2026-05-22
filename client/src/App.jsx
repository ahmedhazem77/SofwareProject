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
