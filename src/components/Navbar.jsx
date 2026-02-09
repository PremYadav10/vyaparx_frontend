import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
      {/* LEFT */}
      <img src="../../public/vyaparxlogo1.png" alt="vyaparX Logo" className="h-12 w-auto" />

      {/* RIGHT */}
      <div className="flex gap-4 items-center">
        <Link
          to="/dashboard"
          className="text-gray-700 font-medium hover:text-blue-600"
        >
          Dashboard
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
