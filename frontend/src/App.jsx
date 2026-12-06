
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProviderApplication from "./pages/ProviderApplication";
import AdminDashboard from "./pages/AdminDashboard";
import CreateBooking from "./pages/CreateBooking";
import MyBookings from "./pages/MyBookings";
import Wallet from "./pages/Wallet";

import API from "./api";
import { connectSocket } from "./socket";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    let socket;

    const loadNotifications = async () => {
      try {
        const response = await API.get("/notifications");
        setNotifications(response.data.notifications || []);

        const unread = (response.data.notifications || []).filter(
          (item) => !item.isRead
        ).length;

        setUnreadCount(unread);
      } catch (error) {
        console.error("Notifications loading error:", error);
      }
    };

    loadNotifications();

    socket = connectSocket();

    if (socket) {
      socket.on("newNotification", (notification) => {
        setNotifications((previous) => [
          notification,
          ...previous.filter((item) => item._id !== notification._id)
        ]);

        setUnreadCount((previous) => previous + 1);
      });
    }

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, []);

  const markAsRead = async (id) => {
    try {
      await API.patch(`/notifications/${id}/read`);

      setNotifications((previous) =>
        previous.map((item) =>
          item._id === id ? { ...item, isRead: true } : item
        )
      );

      setUnreadCount((previous) => Math.max(0, previous - 1));
    } catch (error) {
      console.error("Mark as read error:", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await API.patch("/notifications/read-all");

      setNotifications((previous) =>
        previous.map((item) => ({ ...item, isRead: true }))
      );

      setUnreadCount(0);
    } catch (error) {
      console.error("Mark all as read error:", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const buttonStyle =
    "block w-full text-center px-5 py-5 rounded-2xl font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl";

  return (
    <div className="min-h-screen bg-slate-950 text-white p-5 md:p-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">
              Welcome to <span className="text-indigo-400">Sahulat</span>
            </h1>
            <p className="text-slate-400 mt-2">
              Your personal service platform
            </p>
          </div>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative bg-slate-800 hover:bg-slate-700 p-4 rounded-2xl"
              title="Notifications"
            >
              <span className="text-2xl">🔔</span>

              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold min-w-6 h-6 rounded-full flex items-center justify-center px-1">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-16 z-50 w-80 md:w-96 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex justify-between items-center p-4 border-b border-slate-700">
                  <h3 className="font-bold">Notifications</h3>

                  <button
                    onClick={markAllAsRead}
                    className="text-xs text-indigo-400 hover:text-indigo-300"
                  >
                    Mark all as read
                  </button>
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="text-slate-400 text-center p-6">
                      No notifications yet.
                    </p>
                  ) : (
                    notifications.map((notification) => (
                      <button
                        key={notification._id}
                        onClick={() => {
                          if (!notification.isRead) {
                            markAsRead(notification._id);
                          }
                        }}
                        className={`block w-full text-left p-4 border-b border-slate-800 hover:bg-slate-800 ${
                          !notification.isRead ? "bg-indigo-950/40" : ""
                        }`}
                      >
                        <div className="flex justify-between gap-2">
                          <p className="font-semibold text-sm">
                            {notification.title}
                          </p>

                          {!notification.isRead && (
                            <span className="w-2 h-2 mt-1 rounded-full bg-indigo-400 shrink-0" />
                          )}
                        </div>

                        <p className="text-slate-400 text-xs mt-2">
                          {notification.message}
                        </p>

                        <p className="text-slate-500 text-xs mt-2">
                          {notification.createdAt
                            ? new Date(notification.createdAt).toLocaleString()
                            : ""}
                        </p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Account Information */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950/40 border border-slate-800 p-6 md:p-8 rounded-3xl shadow-xl">
          <h2 className="text-xl font-bold mb-5">
            Account Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <p className="text-slate-400 text-sm">Name</p>
              <p className="font-semibold mt-1">{user?.name || "User"}</p>
            </div>

            <div>
              <p className="text-slate-400 text-sm">Email</p>
              <p className="font-semibold mt-1 break-all">
                {user?.email || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-slate-400 text-sm">Account Role</p>
              <p className="font-bold text-indigo-400 mt-1">
                {user?.role || "Unknown"}
              </p>
            </div>
          </div>
        </div>

        {/* Dashboard Actions */}
        <h2 className="text-2xl font-bold mt-10 mb-6">
          Your Dashboard
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

          {user?.role === "Customer" && (
            <>
              <Link
                to="/create-booking"
                className={`${buttonStyle} bg-indigo-600 hover:bg-indigo-500`}
              >
                <span className="text-2xl block mb-2">🛠️</span>
                Book a Service
              </Link>

              <Link
                to="/my-bookings"
                className={`${buttonStyle} bg-slate-800 hover:bg-slate-700 border border-slate-700`}
              >
                <span className="text-2xl block mb-2">📋</span>
                My Bookings
              </Link>

              <Link
                to="/wallet"
                className={`${buttonStyle} bg-emerald-700 hover:bg-emerald-600`}
              >
                <span className="text-2xl block mb-2">💳</span>
                My Wallet
              </Link>

              <Link
                to="/provider-application"
                className={`${buttonStyle} bg-purple-700 hover:bg-purple-600`}
              >
                <span className="text-2xl block mb-2">👨‍🔧</span>
                Become a Provider
              </Link>
            </>
          )}

          {user?.role === "Provider" && (
            <>
              <Link
                to="/my-bookings"
                className={`${buttonStyle} bg-indigo-600 hover:bg-indigo-500`}
              >
                <span className="text-2xl block mb-2">📋</span>
                My Jobs
              </Link>

              <Link
                to="/provider-application"
                className={`${buttonStyle} bg-purple-700 hover:bg-purple-600`}
              >
                <span className="text-2xl block mb-2">👨‍🔧</span>
                Provider Profile
              </Link>
            </>
          )}

          {user?.role === "Admin" && (
            <Link
              to="/admin"
              className={`${buttonStyle} bg-orange-600 hover:bg-orange-500`}
            >
              <span className="text-2xl block mb-2">📊</span>
              Admin Dashboard
            </Link>
          )}

        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="mt-10 bg-red-600 hover:bg-red-700 px-8 py-3 rounded-xl font-semibold"
        >
          Logout
        </button>

        <p className="text-center text-slate-600 text-sm mt-10">
          © 2026 Sahulat. All rights reserved.
        </p>

      </div>
    </div>
  );
}

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Navigate to="/" />}
        />

        <Route
          path="/create-booking"
          element={token ? <CreateBooking /> : <Navigate to="/" />}
        />

        <Route
          path="/my-bookings"
          element={token ? <MyBookings /> : <Navigate to="/" />}
        />

        <Route
          path="/wallet"
          element={token ? <Wallet /> : <Navigate to="/" />}
        />

        <Route
          path="/provider-application"
          element={token ? <ProviderApplication /> : <Navigate to="/" />}
        />

        <Route
          path="/admin"
          element={token ? <AdminDashboard /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
