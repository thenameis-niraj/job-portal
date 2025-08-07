import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const PostJob = () => {
  const navigate = useNavigate();
  const { jobId } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    jobType: "Full-time",
    salary: "",
  });

  const isEditing = !!jobId;

  useEffect(() => {
    if (isEditing) {
      const fetchJob = async () => {
        const res = await fetch(`http://localhost:5000/api/jobs/${jobId}`);
        const data = await res.json();
        setFormData({
          title: data.title,
          company: data.company,
          location: data.location,
          description: data.description,
          jobType: data.jobType,
          salary: data.salary,
        });
      };

      fetchJob();
    }
  }, [jobId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = isEditing ? "PUT" : "POST";
    const url = isEditing
      ? `http://localhost:5000/api/jobs/${jobId}`
      : `http://localhost:5000/api/jobs`;

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        postedBy: user._id,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert(
        isEditing ? "Job updated successfully!" : "Job posted successfully!"
      );
      navigate("/dashboard");
    } else {
      alert(data.message || "Something went wrong");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">
        {isEditing ? "Edit Job" : "Post a New Job"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          placeholder="Job Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <input
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />

        <textarea
          name="description"
          placeholder="Job Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          rows={5}
          required
        />

        <select
          name="jobType"
          value={formData.jobType}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        >
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Internship</option>
          <option>Remote</option>
        </select>

        <input
          name="salary"
          placeholder="Salary (e.g. $100k)"
          value={formData.salary}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {isEditing ? "Update Job" : "Post Job"}
        </button>
      </form>
    </div>
  );
};

export default PostJob;
