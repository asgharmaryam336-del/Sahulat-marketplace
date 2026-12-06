
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Customer",
    inviteCode: ""
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/signup", form);
      alert("Account created successfully. Please login.");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4">
      <form onSubmit={handleSignup} className="w-full max-w-md bg-slate-900 p-8 rounded-2xl text-white">
        <h1 className="text-3xl font-bold mb-6">Create Account</h1>

        {error && <p className="text-red-400 mb-4">{error}</p>}

        <input className="w-full p-3 mb-3 rounded-lg bg-slate-800" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input className="w-full p-3 mb-3 rounded-lg bg-slate-800" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input className="w-full p-3 mb-3 rounded-lg bg-slate-800" name="password" type="password" placeholder="Password (min 6 characters)" value={form.password} onChange={handleChange} required />

        <select className="w-full p-3 mb-3 rounded-lg bg-slate-800" name="role" value={form.role} onChange={handleChange}>
          <option value="Customer">Customer</option>
          <option value="Provider">Provider</option>
          <option value="Admin">Admin</option>
        </select>

        {form.role === "Admin" && (
          <input className="w-full p-3 mb-3 rounded-lg bg-slate-800" name="inviteCode" placeholder="Admin Invite Code" value={form.inviteCode} onChange={handleChange} required />
        )}

        <button className="w-full bg-indigo-600 p-3 rounded-lg font-semibold">Sign Up</button>

        <p className="mt-5 text-slate-400">
          Already registered? <Link to="/" className="text-indigo-400">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
