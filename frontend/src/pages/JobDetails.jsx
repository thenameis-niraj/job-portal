import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [message, setMessage] = useState("");
  const [applied, setApplied] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchJob = async () => {
      const res = await fetch(`http://localhost:5000/api/jobs/${id}`);
      const data = await res.json();
      setJob(data);
    };
    fetchJob();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();

    if (!user || user.role !== "jobseeker") {
      alert("Only jobseekers can apply.");
      return;
    }

    const res = await fetch("http://localhost:5000/api/applications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        jobId: job._id,
        applicantId: user._id,
        message,
      }),
    });

    const data = await res.json();
    if (res.ok) {
      setApplied(true);
      setMessage("");
      alert("Application submitted!");
    } else {
      alert(data.message || "Failed to apply.");
    }
  };

  if (!job)
    return <div className="text-center mt-10">Loading job details...</div>;

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold text-blue-700">{job.title}</h1>
      <p className="text-gray-700 text-lg">{job.company}</p>
      <p className="text-gray-500 text-sm mb-2">{job.location || "Remote"}</p>
      <p className="my-4">{job.description}</p>
      <div className="flex justify-between items-center mb-4">
        <span className="bg-gray-200 px-2 py-1 rounded text-sm">
          {job.jobType}
        </span>
        <span className="text-green-600 font-semibold">
          {job.salary || "Not Disclosed"}
        </span>
      </div>

      {user?.role === "jobseeker" && !applied && (
        <form onSubmit={handleApply} className="mt-6 space-y-4">
          <h3 className="text-lg font-semibold">Apply for this job</h3>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your message to the employer..."
            className="w-full border px-3 py-2 rounded"
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Submit Application
          </button>
        </form>
      )}

      {applied && (
        <p className="mt-4 text-green-600 font-semibold">
          ✅ You have applied to this job.
        </p>
      )}

      <button
        onClick={() => navigate(-1)}
        className="mt-6 text-sm text-blue-600 underline"
      >
        ← Go Back
      </button>
    </div>
  );
};

export default JobDetails;
