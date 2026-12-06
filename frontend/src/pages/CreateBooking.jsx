
import { useState } from "react";
import API from "../api";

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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setTracking("");

    try {
      const response = await API.post("/bookings", {
        ...form,
        amount: Number(form.amount)
      });

      setMessage(response.data.message);
      setTracking(response.data.booking.trackingNumber);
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
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex justify-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-xl bg-slate-900 p-8 rounded-2xl text-white shadow-xl">
        <h1 className="text-3xl font-bold mb-6">Book a Service</h1>

        {message && <p className="text-green-400 mb-3">{message}</p>}
        {tracking && <p className="text-indigo-300 mb-4">Tracking Number: {tracking}</p>}

        <select name="category" value={form.category} onChange={handleChange} required className="w-full p-3 mb-4 rounded-lg bg-slate-800">
          <option value="">Select Category</option>
          <option>Home Cleaning</option>
          <option>Plumbing</option>
          <option>Electrician</option>
          <option>Healthcare</option>
          <option>Beauty</option>
          <option>AC Repair</option>
        </select>

        <input name="service" value={form.service} onChange={handleChange} placeholder="Service Name" required className="w-full p-3 mb-4 rounded-lg bg-slate-800" />

        <input name="area" value={form.area} onChange={handleChange} placeholder="Area / City" required className="w-full p-3 mb-4 rounded-lg bg-slate-800" />

        <input name="address" value={form.address} onChange={handleChange} placeholder="Complete Address" required className="w-full p-3 mb-4 rounded-lg bg-slate-800" />

        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe your problem" className="w-full p-3 mb-4 rounded-lg bg-slate-800" />

        <input type="number" min="1" name="amount" value={form.amount} onChange={handleChange} placeholder="Amount (PKR)" required className="w-full p-3 mb-4 rounded-lg bg-slate-800" />

        <button className="w-full bg-indigo-600 hover:bg-indigo-700 p-3 rounded-lg font-semibold">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default CreateBooking;
