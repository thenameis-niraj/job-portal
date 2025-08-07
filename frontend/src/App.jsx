import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import PostJob from "./pages/PostJob";
import JobDetails from "./pages/JobDetails";
import Dashboard from "./pages/Dashboard";
import MyApplications from "./pages/MyApplications";
import AdminPanel from "./pages/AdminPanel"; // ✅ Import

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/edit-job/:jobId" element={<PostJob />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/my-applications" element={<MyApplications />} />
        <Route path="/admin" element={<AdminPanel />} /> {/* ✅ Admin Panel */}
      </Routes>
    </>
  );
}

export default App;
