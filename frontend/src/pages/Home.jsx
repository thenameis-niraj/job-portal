import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    jobType: "",
    location: "",
  });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/jobs");
        const data = await res.json();
        setJobs(data);
        setFilteredJobs(data);
      } catch (err) {
        console.error("Error fetching jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  useEffect(() => {
    let filtered = jobs;
    if (filters.jobType) {
      filtered = filtered.filter((job) => job.jobType === filters.jobType);
    }
    if (filters.location) {
      filtered = filtered.filter((job) =>
        job.location?.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    setFilteredJobs(filtered);
  }, [filters, jobs]);

  if (loading) return <div className="text-center mt-10">Loading jobs...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Latest Job Listings
      </h1>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <select
          onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
          className="border px-3 py-2"
        >
          <option value="">All Job Types</option>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Internship</option>
          <option>Remote</option>
        </select>
        <input
          type="text"
          placeholder="Search by location"
          className="border px-3 py-2"
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        />
      </div>

      {filteredJobs.length === 0 ? (
        <p className="text-center text-gray-500">No matching jobs found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <Link to={`/jobs/${job._id}`} key={job._id}>
              <div className="bg-white shadow-md rounded p-4 border hover:shadow-lg transition">
                <h2 className="text-xl font-semibold text-blue-700">
                  {job.title}
                </h2>
                <p className="text-gray-700">{job.company}</p>
                <p className="text-sm text-gray-500 mb-2">
                  {job.location || "Remote"}
                </p>
                <p className="text-sm text-gray-600 line-clamp-3">
                  {job.description}
                </p>
                <div className="mt-3 text-sm flex justify-between items-center">
                  <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                    {job.jobType}
                  </span>
                  <span className="text-green-600 font-semibold">
                    {job.salary || "Not Disclosed"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
