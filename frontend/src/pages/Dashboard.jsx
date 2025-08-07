import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/jobs?postedBy=${user._id}`
        );
        const data = await res.json();
        setJobs(data);
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [user._id]);

  const fetchApplications = async (jobId) => {
    if (applications[jobId]) return; // already fetched
    try {
      const res = await fetch(
        `http://localhost:5000/api/applications/${jobId}`
      );
      const data = await res.json();
      setApplications((prev) => ({ ...prev, [jobId]: data }));
    } catch (err) {
      console.error("Failed to fetch applications:", err);
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/jobs/${jobId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setJobs(jobs.filter((job) => job._id !== jobId));
        alert("Job deleted");
      } else {
        alert("Failed to delete job");
      }
    } catch (err) {
      console.error("Error deleting job:", err);
      alert("Error deleting job");
    }
  };

  if (loading)
    return <div className="text-center mt-10">Loading dashboard...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Employer Dashboard</h1>

      {jobs.length === 0 ? (
        <p>You haven’t posted any jobs yet.</p>
      ) : (
        <>
          <h2 className="text-lg font-semibold mb-4">Your Posted Jobs</h2>
          {jobs.map((job) => (
            <div key={job._id} className="bg-white shadow rounded p-4 mb-6">
              <div className="flex justify-between items-start">
                {/* Job Info */}
                <div>
                  <h2 className="text-xl font-semibold">{job.title}</h2>
                  <p className="text-gray-600">
                    {job.company} • {job.location || "Remote"}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {job.jobType} | {job.salary}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 flex-col text-right">
                  <button
                    onClick={() => fetchApplications(job._id)}
                    className="text-blue-600 underline text-sm"
                  >
                    View Applications
                  </button>

                  <Link
                    to={`/edit-job/${job._id}`}
                    className="text-green-600 underline text-sm"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(job._id)}
                    className="text-red-500 underline text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {/* Applications Section */}
              {applications[job._id] && (
                <div className="mt-4 border-t pt-4">
                  <h3 className="text-lg font-semibold mb-2">Applications</h3>
                  {applications[job._id].length === 0 ? (
                    <p className="text-gray-500">No applications yet.</p>
                  ) : (
                    <ul className="space-y-3">
                      {applications[job._id].map((app) => (
                        <li
                          key={app._id}
                          className="border rounded p-3 bg-gray-50"
                        >
                          <p className="font-medium">
                            {app.applicantId.name} ({app.applicantId.email})
                          </p>
                          <p className="text-sm text-gray-700">{app.message}</p>
                          <p className="text-xs text-gray-400">
                            Applied on{" "}
                            {new Date(app.createdAt).toLocaleDateString()}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default Dashboard;
