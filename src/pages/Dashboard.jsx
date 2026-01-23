import { useNavigate, useOutletContext } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const { theme } = useOutletContext(); // theme context from Root

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/login");
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center gap-6
        ${theme === "light" ? "bg-gray-100 text-gray-800" : "bg-gray-900 text-white"}
      `}
    >
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <button
        onClick={handleLogout}
        className={`px-6 py-2 rounded-lg font-semibold
          ${theme === "light" ? "bg-red-500 hover:bg-red-600 text-white" : "bg-red-600 hover:bg-red-700 text-white"}
        `}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
