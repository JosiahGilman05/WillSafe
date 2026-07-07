import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "./auth.client";
import useAuth from "../shared/hooks/useAuth";
import useForm from "../shared/hooks/useForm";

const Login = () => {
  const navigate = useNavigate();

  const { token, login } = useAuth();

  const form = useForm({});

  const [error, setError] = useState(null);

  useEffect(() => {
    if (token) {
      //navigate("/app/dashboard");
    }
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (error) {
        setError(null);
      }
      
      const {user, token} = await loginUser(
        form.data
      );

      login (
        user,
        token
      );
      
    } catch (err) {
      setError(err.code);
    }
  };

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          onChange={
            (e) => form.updateField(["email"], e)
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={
            (e) => form.updateField(["password"], e)
          }
        />

        {error === "INVALID_CREDENTIALS" && 
          <p>Invalid email or password</p>
        }

        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;