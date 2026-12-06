
import { useEffect, useState } from "react";
import API from "../api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  const loadBookings = async () => {
    try {
      const response = await API.get("/bookings/my");
      setBookings(response.data.bookings);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to load bookings");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>
      {message && <p className="text-red-400">{message}</p>}

      <div className="grid gap-5">
        {bookings.map((booking) => (
          <div key={booking._id} className="bg-slate-900 p-6 rounded-xl">
            <h2 className="text-xl font-bold">{booking.service}</h2>
            <p>Tracking: {booking.trackingNumber}</p>
            <p>Category: {booking.category}</p>
            <p>Area: {booking.area}</p>
            <p>Amount: Rs. {booking.amount}</p>
            <p>Status: {booking.status}</p>
            <p className="mt-2 text-slate-400">Address: {booking.address}</p>

            <h3 className="font-semibold mt-4">Status History</h3>
            {booking.statusHistory.map((item, index) => (
              <p key={index} className="text-sm text-slate-400">
                {item.status} — {new Date(item.changedAt).toLocaleString()}
              </p>
            ))}
          </div>
        ))}

        {bookings.length === 0 && !message && (
          <p>You have no bookings yet.</p>
        )}
      </div>
    </div>
  );
}

export default MyBookings;
