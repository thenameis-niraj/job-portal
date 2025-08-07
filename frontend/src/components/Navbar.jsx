import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) setUser(JSON.parse(userData));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-gray-800 text-white px-4 py-3 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl text-white">
        JobPortal
      </Link>

      <div className="flex gap-4 items-center">
        {!user && (
          <>
            <Link to="/login" className="hover:underline">
              Login
            </Link>
            <Link to="/register" className="hover:underline">
              Register
            </Link>
          </>
        )}

        {user?.role === "jobseeker" && (
          <>
            <Link to="/" className="hover:underline">
              Browse Jobs
            </Link>
            <Link to="/my-applications" className="hover:underline">
              My Applications
            </Link>
          </>
        )}

        {user?.role === "employer" && (
          <>
            <Link to="/post-job" className="hover:underline">
              Post Job
            </Link>
            <Link to="/dashboard" className="hover:underline">
              Dashboard
            </Link>
          </>
        )}

        {user?.role === "admin" && (
          <Link to="/admin" className="hover:underline">
            Admin
          </Link>
        )}

        {user && (
          <>
            <span className="text-sm text-gray-300 hidden sm:inline">
              Hi, {user.name}
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-sm"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
