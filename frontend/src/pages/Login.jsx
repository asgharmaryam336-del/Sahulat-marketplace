
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4">
      <form onSubmit={handleLogin} className="w-full max-w-md bg-slate-900 p-8 rounded-2xl text-white">
        <h1 className="text-3xl font-bold mb-2">Sahulat</h1>
        <p className="text-slate-400 mb-6">Login to your account</p>

        {error && <p className="text-red-400 mb-4">{error}</p>}

        <input
          className="w-full p-3 mb-4 rounded-lg bg-slate-800"
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="w-full p-3 mb-4 rounded-lg bg-slate-800"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-indigo-600 p-3 rounded-lg font-semibold">
          Login
        </button>

        <p className="mt-5 text-slate-400">
          Don't have an account? <Link className="text-indigo-400" to="/signup">Sign Up</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
