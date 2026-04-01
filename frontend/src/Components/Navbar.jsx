import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import Attendance from  "../pages/Attendance";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let role = "";

  if (token) {
    const decoded = jwtDecode(token);
    role = decoded.role?.toLowerCase();
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center shadow-md">
      {/* Logo */}
      <h1 className="text-xl font-bold">Attendance  System</h1>

      {/* Links */}
      <div className="flex gap-4 items-center">
        <Link to="/dashboard" className="hover:text-gray-300">
          Home
        </Link>

        <Link to="/my-leaves" className="hover:text-gray-300">
          My Leaves
        </Link>

        {/* Admin  */}
        {role === "admin" && (
          <Link to="/admin" className="hover:text-yellow-400">
            Admin           </Link>
        )}
        <Link to="/attendance" className="hover:text-gray-300">
          Attendance
        </Link>

        {/* Logout */}
        <button
  onClick={() => navigate("/profile")}
  className="bg-blue-500 px-3 py-1 rounded"
>
  Profile
</button>
        <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;