import {
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import WillSafe from "./pages/WillSafe";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div>
      <nav>
        <Link to="/">
          Login
        </Link>

        {" | "}

        <Link to="/register">
          Register
        </Link>

        {" | "}

        <Link to="/dashboard">
          Dashboard
        </Link>

        {" | "}

        <Link to="/willsafe?page=1&limit=5">
          Will Safe
        </Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/willsafe"
          element={
            <ProtectedRoute>
              <WillSafe />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;