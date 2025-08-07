// src/pages/AdminPanel.jsx
import { useEffect, useState } from "react";
import axios from "axios";

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      if (!userData || userData.role !== "admin") {
        setError("Unauthorized");
        return;
      }

      const token = userData.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const [userRes, jobRes, appRes] = await Promise.all([
        axios.get("/api/admin/users", config),
        axios.get("/api/admin/jobs", config),
        axios.get("/api/admin/applications", config),
      ]);

      setUsers(userRes.data);
      setJobs(jobRes.data);
      setApplications(appRes.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch admin data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Admin Panel</h1>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">👥 Users</h2>
        <ul className="list-disc ml-5">
          {users.map((user) => (
            <li key={user._id}>
              {user.name} — {user.email} ({user.role})
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">📄 Jobs</h2>
        <ul className="list-disc ml-5">
          {jobs.map((job) => (
            <li key={job._id}>
              {job.title} at {job.company}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">📨 Applications</h2>
        <ul className="list-disc ml-5">
          {applications.map((app) => (
            <li key={app._id}>
              {app.applicantId?.name} applied for {app.jobId?.title}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AdminPanel;
