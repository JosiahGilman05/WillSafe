import { useNavigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

const Dashboard = () => {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    try {
      logout();

      navigate("/")
    } catch (error) {
      console.error(error);

      alert("Logout failed");
    }
  }

  return (
    <div>
      <h1>Dashboard</h1>

      <p>
        Welcome, {user?.name}
      </p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Dashboard;