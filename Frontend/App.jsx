import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Profile from "./pages/Profile";
import ProfileEdit from "./pages/ProfileEdit";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "16px", display: "flex", gap: "16px" }}>
        <Link to="/profile">Profile</Link>
        <Link to="/profile/edit">Edit Profile</Link>
      </nav>

      <Routes>
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/edit" element={<ProfileEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;