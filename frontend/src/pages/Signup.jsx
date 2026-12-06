
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, ShieldCheck, Zap, ArrowRight, Eye, EyeOff } from "lucide-react";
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
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await API.post("/auth/signup", form);
      alert("Account created successfully. Please login.");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#080b18] text-white">

      <div className="hidden lg:flex flex-col justify-between p-14 bg-gradient-to-br from-purple-950 via-[#17143c] to-indigo-950 relative overflow-hidden">
        <div className="absolute w-96 h-96 rounded-full bg-purple-500/20 blur-3xl -top-20 -right-20" />
        <div className="absolute w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl bottom-0 -left-20" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-400 to-purple-600 flex items-center justify-center">
            <Zap size={26} />
          </div>
          <span className="text-3xl font-black">Sahulat</span>
        </div>

        <div className="relative z-10 max-w-lg">
          <span className="text-purple-200 text-sm font-bold uppercase tracking-widest">
            Join Our Community
          </span>

          <h1 className="text-5xl xl:text-6xl font-black leading-tight mt-5">
            Everything you need, <span className="gradient-text">one place.</span>
          </h1>

          <p className="text-slate-300 text-lg mt-6 leading-8">
            Create your account and discover a smarter way to find and manage everyday services.
          </p>

          <div className="space-y-5 mt-10">
            <div className="flex gap-4 items-center">
              <div className="bg-white/10 p-3 rounded-xl"><ShieldCheck className="text-indigo-300" /></div>
              <div>
                <p className="font-bold">Safe & Secure</p>
                <p className="text-slate-400 text-sm">Your account is protected.</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <div className="bg-white/10 p-3 rounded-xl"><UserPlus className="text-purple-300" /></div>
              <div>
                <p className="font-bold">Simple Registration</p>
                <p className="text-slate-400 text-sm">Get started in just a few steps.</p>
              </div>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-sm text-slate-400">
          © 2026 Sahulat Marketplace. All rights reserved.
        </p>
      </div>

      <div className="flex items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-md">

          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Zap size={24} />
            </div>
            <span className="text-3xl font-black">Sahulat</span>
          </div>

          <div className="glass-card p-7 sm:p-9 shadow-2xl">
            <span className="text-indigo-400 text-sm font-bold uppercase tracking-widest">
              Get Started
            </span>

            <h2 className="text-3xl font-extrabold mt-3">Create Account</h2>
            <p className="text-slate-400 mt-2 mb-7">
              Join Sahulat and make your life easier.
            </p>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl p-3 mb-5 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="text-sm text-slate-300 block mb-2">Full Name</label>
                <input
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="text-sm text-slate-300 block mb-2">Email Address</label>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="text-sm text-slate-300 block mb-2">Password</label>
                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 6 characters"
                    value={form.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                    className="pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm text-slate-300 block mb-2">Account Type</label>
                <select name="role" value={form.role} onChange={handleChange}>
                  <option value="Customer">Customer</option>
                  <option value="Provider">Provider</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              {form.role === "Provider" && (
                <p className="text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs">
                  Provider accounts require admin approval. Please register as a Customer and submit a provider application.
                </p>
              )}

              {form.role === "Admin" && (
                <div>
                  <label className="text-sm text-slate-300 block mb-2">Admin Invite Code</label>
                  <input
                    name="inviteCode"
                    placeholder="Enter admin invite code"
                    value={form.inviteCode}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              <button
                disabled={loading}
                className="gradient-button w-full py-4 flex justify-center items-center gap-2"
              >
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <p className="text-center text-slate-400 text-sm mt-7">
              Already registered?{" "}
              <Link to="/" className="text-indigo-400 font-bold hover:text-purple-300">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
