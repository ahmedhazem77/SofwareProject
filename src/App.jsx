import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyApplicationsPage from "./pages/MyApplicationsPage";
import ApplicantsPage from "./pages/ApplicantsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Member 5 - Applications Routes */}
        <Route path="/applications/my" element={<MyApplicationsPage />} />
        <Route path="/recruiter/applicants/:jobId" element={<ApplicantsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;