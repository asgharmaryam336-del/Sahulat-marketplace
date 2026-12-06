
import { useEffect, useState } from "react";
import API from "../api";
import { Wallet as WalletIcon, CreditCard, RefreshCw } from "lucide-react";

function Wallet() {
  const [wallet, setWallet] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState(null);

  const loadData = async () => {
    try {
      const [walletRes, bookingRes] = await Promise.all([
        API.get("/payments/wallet"),
        API.get("/bookings/my")
      ]);

      setWallet(walletRes.data.wallet);
      setBookings(bookingRes.data.bookings || []);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to load wallet");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const payNow = async (booking) => {
    try {
      setMessage("");

      const idempotencyKey = crypto.randomUUID();

      const response = await API.post(
        `/payments/pay/${booking._id}`,
        {},
        {
          headers: {
            "Idempotency-Key": idempotencyKey
          }
        }
      );

      setMessage(response.data.message);
      await loadData();
      await getReceipt(booking._id);
    } catch (error) {
      setMessage(error.response?.data?.message || "Payment failed");
    }
  };

  const getReceipt = async (bookingId) => {
    try {
      const response = await API.get(`/payments/receipt/${bookingId}`);
      setReceipt(response.data.payment);
    } catch (error) {
      setMessage(error.response?.data?.message || "Receipt not found");
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">Loading Wallet...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">My Wallet</h1>
            <p className="text-slate-400 mt-2">Manage your Sahulat payments</p>
          </div>

          <button
            onClick={loadData}
            className="bg-slate-800 p-3 rounded-xl hover:bg-slate-700"
          >
            <RefreshCw size={20} />
          </button>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl p-8 shadow-xl mb-8">
          <div className="flex items-center gap-3">
            <WalletIcon size={28} />
            <span className="text-lg">Available Balance</span>
          </div>

          <h2 className="text-4xl font-bold mt-5">
            Rs. {wallet?.balance?.toLocaleString("en-PK") || 0}
          </h2>

          <p className="text-indigo-100 mt-3">Sahulat Demo Wallet</p>
        </div>

        {message && (
          <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl mb-6">
            {message}
          </div>
        )}

        <h2 className="text-2xl font-bold mb-5">My Bookings</h2>

        <div className="space-y-4">
          {bookings.length === 0 ? (
            <p className="text-slate-400">No bookings found.</p>
          ) : (
            bookings.map((booking) => (
              <div key={booking._id} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold">{booking.service}</h3>
                    <p className="text-slate-400 mt-1">{booking.trackingNumber}</p>
                    <p className="text-slate-400 mt-1">Status: {booking.status}</p>
                    <p className="text-slate-400 mt-1">
                      Payment: {booking.paymentStatus || "Unpaid"}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xl font-bold">Rs. {booking.amount}</p>

                    {booking.paymentStatus === "Paid" ? (
                      <button
                        onClick={() => getReceipt(booking._id)}
                        className="mt-3 bg-emerald-600 px-4 py-2 rounded-lg"
                      >
                        View Receipt
                      </button>
                    ) : (
                      <button
                        onClick={() => payNow(booking)}
                        disabled={booking.status === "Cancelled"}
                        className="mt-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 px-4 py-2 rounded-lg flex items-center gap-2"
                      >
                        <CreditCard size={17} />
                        Pay Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {receipt && (
          <div className="mt-8 bg-slate-900 border border-emerald-600 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-emerald-400">Payment Receipt</h2>

            <div className="mt-5 space-y-3 text-slate-300">
              <p>Receipt ID: {receipt._id}</p>
              <p>Booking ID: {receipt.booking?.trackingNumber || receipt.booking}</p>
              <p>Amount Paid: Rs. {receipt.amount}</p>
              <p>Payment Status: {receipt.status}</p>
              <p>Date: {new Date(receipt.createdAt).toLocaleString()}</p>
            </div>

            <button
              onClick={() => window.print()}
              className="mt-5 bg-emerald-600 px-5 py-2 rounded-lg"
            >
              Print Receipt
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Wallet;
