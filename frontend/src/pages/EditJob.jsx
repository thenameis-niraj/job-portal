import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      const res = await fetch(`http://localhost:5000/api/jobs/${id}`);
      const data = await res.json();
      setJob(data);
    };
    fetchJob();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/api/jobs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    });
    if (res.ok) {
      alert("Job updated!");
      navigate("/dashboard");
    }
  };

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  if (!job) return <div className="mt-10 text-center">Loading job...</div>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Edit Job</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          value={job.title}
          onChange={handleChange}
          placeholder="Job Title"
          className="w-full border px-3 py-2 rounded"
        />
        <input
          name="company"
          value={job.company}
          onChange={handleChange}
          placeholder="Company"
          className="w-full border px-3 py-2 rounded"
        />
        <input
          name="location"
          value={job.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full border px-3 py-2 rounded"
        />
        <input
          name="salary"
          value={job.salary}
          onChange={handleChange}
          placeholder="Salary"
          className="w-full border px-3 py-2 rounded"
        />
        <select
          name="jobType"
          value={job.jobType}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="">Select job type</option>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Internship</option>
          <option>Remote</option>
        </select>
        <textarea
          name="description"
          value={job.description}
          onChange={handleChange}
          placeholder="Job description"
          className="w-full border px-3 py-2 rounded"
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          type="submit"
        >
          Update Job
        </button>
      </form>
    </div>
  );
};

export default EditJob;
