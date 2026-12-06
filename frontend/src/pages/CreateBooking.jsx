
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, Home, Wrench, Zap, HeartPulse,
  Sparkles, Snowflake, CheckCircle2, CalendarCheck
} from "lucide-react";
import API from "../api";

const categories = [
  { name: "Home Cleaning", icon: Home },
  { name: "Plumbing", icon: Wrench },
  { name: "Electrician", icon: Zap },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Beauty", icon: Sparkles },
  { name: "AC Repair", icon: Snowflake }
];

function CreateBooking() {
  const [form, setForm] = useState({
    category: "",
    service: "",
    area: "",
    address: "",
    description: "",
    amount: ""
  });

  const [message, setMessage] = useState("");
  const [tracking, setTracking] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setTracking("");
    setSuccess(false);
    setLoading(true);

    try {
      const response = await API.post("/bookings", {
        ...form,
        amount: Number(form.amount)
      });

      setMessage(response.data.message || "Booking created successfully!");
      setTracking(response.data.booking.trackingNumber);
      setSuccess(true);

      setForm({
        category: "",
        service: "",
        area: "",
        address: "",
        description: "",
        amount: ""
      });
    } catch (error) {
      setMessage(error.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080b18] text-white py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="grid lg:grid-cols-5 gap-7">

          <div className="lg:col-span-2 rounded-3xl p-8 bg-gradient-to-br from-indigo-700 via-indigo-900 to-purple-950 relative overflow-hidden min-h-72">
            <div className="absolute w-64 h-64 rounded-full bg-purple-400/20 blur-3xl -right-20 -top-16" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 text-indigo-100 bg-white/10 rounded-full px-4 py-2 text-xs font-bold">
                <Sparkles size={15} /> EASY SERVICE BOOKING
              </span>

              <h1 className="text-4xl font-black leading-tight mt-8">
                Get help.<br />
                Get it done.
              </h1>

              <p className="text-indigo-100/80 mt-5 leading-7">
                Book trusted professionals for your everyday needs with Sahulat.
              </p>

              <div className="mt-10 space-y-4 text-sm text-indigo-100">
                <p className="flex items-center gap-3">
                  <CheckCircle2 size={19} /> Simple online booking
                </p>
                <p className="flex items-center gap-3">
                  <CheckCircle2 size={19} /> Track your service request
                </p>
                <p className="flex items-center gap-3">
                  <CheckCircle2 size={19} /> Get booking notifications
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 glass-card p-6 sm:p-9">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-12 h-12 bg-indigo-500/15 rounded-2xl flex items-center justify-center text-indigo-300">
                <CalendarCheck size={25} />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold">Book a Service</h2>
                <p className="text-slate-400 text-sm mt-1">
                  Fill in your service details
                </p>
              </div>
            </div>

            {message && (
              <div className={`rounded-xl p-4 mb-6 text-sm border ${
                success
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  : "bg-red-500/10 border-red-500/30 text-red-300"
              }`}>
                {message}
                {tracking && (
                  <p className="font-bold mt-2">
                    Tracking Number: {tracking}
                  </p>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-sm text-slate-300 mb-3">
                  Select Service Category
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {categories.map(({ name, icon: Icon }) => (
                    <button
                      type="button"
                      key={name}
                      onClick={() => setForm({ ...form, category: name })}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold ${
                        form.category === name
                          ? "bg-indigo-600/20 border-indigo-400 text-indigo-300"
                          : "bg-slate-900/70 border-slate-700 text-slate-300 hover:border-indigo-400"
                      }`}
                    >
                      <Icon size={23} />
                      {name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Service Name
                </label>
                <input
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  placeholder="e.g. Kitchen deep cleaning"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-300 mb-2">
                    Area / City
                  </label>
                  <input
                    name="area"
                    value={form.area}
                    onChange={handleChange}
                    placeholder="e.g. Karachi"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-300 mb-2">
                    Amount (PKR)
                  </label>
                  <input
                    type="number"
                    min="1"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Complete Address
                </label>
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter your complete address"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Describe Your Problem
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Tell us what service you need..."
                  rows={4}
                />
              </div>

              <button
                type="submit"
                disabled={loading || !form.category}
                className="gradient-button w-full py-4 flex justify-center items-center gap-2"
              >
                {loading ? "Submitting..." : "Confirm Booking"}
                {!loading && <CalendarCheck size={19} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateBooking;
