
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, Zap, Eye, EyeOff, ArrowRight, Sparkles } from "lucide-react";
import API from "../api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#080b18] text-white">

      <div className="hidden lg:flex flex-col justify-between p-14 relative overflow-hidden bg-gradient-to-br from-indigo-950 via-[#151536] to-purple-950">
        <div className="absolute w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl -top-24 -left-24" />
        <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl bottom-0 right-0" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-400 to-purple-600 flex items-center justify-center shadow-lg">
            <Zap size={26} />
          </div>
          <span className="text-3xl font-black tracking-tight">Sahulat</span>
        </div>

        <div className="relative z-10 max-w-lg">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm text-indigo-200 mb-7">
            <Sparkles size={16} /> Your trusted service partner
          </span>

          <h1 className="text-5xl xl:text-6xl font-black leading-tight">
            Life gets easier with <span className="gradient-text">Sahulat.</span>
          </h1>

          <p className="text-slate-300 text-lg mt-6 leading-8">
            Find trusted professionals, book services and manage everything from one simple platform.
          </p>

          <div className="flex gap-4 mt-10">
            <div className="bg-white/10 border border-white/10 rounded-2xl p-5 flex-1">
              <ShieldCheck className="text-indigo-300 mb-3" size={28} />
              <p className="font-bold">Trusted Providers</p>
              <p className="text-xs text-slate-400 mt-1">Verified service professionals</p>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl p-5 flex-1">
              <Zap className="text-purple-300 mb-3" size={28} />
              <p className="font-bold">Easy Booking</p>
              <p className="text-xs text-slate-400 mt-1">Simple and convenient services</p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-sm text-slate-400">
          © 2026 Sahulat Marketplace. All rights reserved.
        </p>
      </div>

      <div className="flex items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-md">

          <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Zap size={24} />
            </div>
            <span className="text-3xl font-black">Sahulat</span>
          </div>

          <div className="glass-card p-7 sm:p-10 shadow-2xl">
            <span className="text-indigo-400 text-sm font-bold uppercase tracking-widest">
              Welcome Back
            </span>

            <h2 className="text-3xl font-extrabold mt-3">
              Login to your account
            </h2>

            <p className="text-slate-400 mt-3 mb-8">
              Enter your details to continue to Sahulat.
            </p>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl p-3 mb-5 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="text-sm text-slate-300 block mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="text-sm text-slate-300 block mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="gradient-button w-full py-4 flex items-center justify-center gap-2"
              >
                {loading ? "Signing in..." : "Sign In"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="flex items-center gap-3 my-7">
              <div className="h-px bg-slate-700 flex-1" />
              <span className="text-slate-500 text-xs">NEW TO SAHULAT?</span>
              <div className="h-px bg-slate-700 flex-1" />
            </div>

            <p className="text-center text-slate-400 text-sm">
              Don't have an account?{" "}
              <Link className="text-indigo-400 font-bold hover:text-purple-300" to="/signup">
                Create Account
              </Link>
            </p>
          </div>

          <p className="text-center text-slate-600 text-xs mt-7">
            Secure access · Trusted services · Easy booking
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
