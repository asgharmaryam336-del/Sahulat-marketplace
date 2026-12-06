
import { useState } from "react";
import API from "../api";

function ProviderApplication() {
  const [form, setForm] = useState({
    phone: "",
    cnic: "",
    address: "",
    category: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await API.post("/providers/apply", form);
      setMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Application failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-5">
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-slate-900 text-white p-8 rounded-2xl">
        <h1 className="text-3xl font-bold mb-6">Provider Application</h1>

        {message && <p className="text-green-400 mb-4">{message}</p>}
        {error && <p className="text-red-400 mb-4">{error}</p>}

        <input className="w-full p-3 mb-4 rounded-lg bg-slate-800" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />

        <input className="w-full p-3 mb-4 rounded-lg bg-slate-800" name="cnic" placeholder="CNIC Number" value={form.cnic} onChange={handleChange} required />

        <input className="w-full p-3 mb-4 rounded-lg bg-slate-800" name="address" placeholder="Complete Address" value={form.address} onChange={handleChange} required />

        <select className="w-full p-3 mb-4 rounded-lg bg-slate-800" name="category" value={form.category} onChange={handleChange} required>
          <option value="">Select Service Category</option>
          <option value="Home Cleaning">Home Cleaning</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Electrician">Electrician</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Beauty">Beauty</option>
          <option value="AC Repair">AC Repair</option>
        </select>

        <button className="w-full bg-indigo-600 p-3 rounded-lg font-semibold">
          Submit Application
        </button>
      </form>
    </div>
  );
}

export default ProviderApplication;
