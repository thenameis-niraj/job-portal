import { useEffect, useState } from "react";

const MyApplications = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      const res = await fetch(
        `http://localhost:5000/api/applications/user/${user._id}`
      );
      const data = await res.json();
      setApplications(data);
    };

    if (user?.role === "jobseeker") {
      fetchApplications();
    }
  }, [user]);

  if (!user || user.role !== "jobseeker") {
    return <div className="text-center mt-10">Access denied</div>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-6">My Applications</h2>

      {applications.length === 0 ? (
        <p>You haven't applied to any jobs yet.</p>
      ) : (
        <ul className="space-y-4">
          {applications.map((app) => (
            <li key={app._id} className="border p-4 rounded bg-gray-50">
              <h3 className="text-lg font-semibold">{app.jobId?.title}</h3>
              <p className="text-sm text-gray-600">
                {app.jobId?.company} • {app.jobId?.location || "Remote"}
              </p>
              <p className="mt-2 text-gray-700">{app.message}</p>
              <p className="text-xs text-gray-400 mt-1">
                Applied on {new Date(app.createdAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyApplications;
