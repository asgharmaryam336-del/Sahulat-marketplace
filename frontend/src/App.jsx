
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useLocation
} from "react-router-dom";

import {
  LayoutDashboard,
  ClipboardList,
  Wallet,
  Wrench,
  UserRound,
  Bell,
  LogOut,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Menu,
  X,
  Check,
  Clock3,
  BriefcaseBusiness,
  Settings,
  ChevronRight
} from "lucide-react";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProviderApplication from "./pages/ProviderApplication";
import AdminDashboard from "./pages/AdminDashboard";
import CreateBooking from "./pages/CreateBooking";
import MyBookings from "./pages/MyBookings";
import WalletPage from "./pages/Wallet";

import API from "./api";
import { connectSocket } from "./socket";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const role = user?.role || "Customer";

  useEffect(() => {
    let socket;

    const loadNotifications = async () => {
      try {
        const response = await API.get("/notifications");
        const items = response.data.notifications || [];

        setNotifications(items);
        setUnreadCount(items.filter(item => !item.isRead).length);
      } catch (error) {
        console.error("Notifications loading error:", error);
      }
    };

    loadNotifications();

    socket = connectSocket();

    if (socket) {
      socket.on("newNotification", notification => {
        setNotifications(previous => [
          notification,
          ...previous.filter(item => item._id !== notification._id)
        ]);

        if (!notification.isRead) {
          setUnreadCount(previous => previous + 1);
        }
      });
    }

    return () => {
      if (socket) socket.disconnect();
    };
  }, []);

  const markAsRead = async id => {
    try {
      await API.patch(`/notifications/${id}/read`);

      setNotifications(previous =>
        previous.map(item =>
          item._id === id ? { ...item, isRead: true } : item
        )
      );

      setUnreadCount(previous => Math.max(0, previous - 1));
    } catch (error) {
      console.error("Mark as read error:", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await API.patch("/notifications/read-all");

      setNotifications(previous =>
        previous.map(item => ({ ...item, isRead: true }))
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

  const menuItems = [
    {
      label: "Overview",
      path: "/dashboard",
      icon: LayoutDashboard,
      show: true
    },
    {
      label: role === "Provider" ? "My Jobs" : "My Bookings",
      path: "/my-bookings",
      icon: ClipboardList,
      show: role === "Customer" || role === "Provider"
    },
    {
      label: "Book a Service",
      path: "/create-booking",
      icon: Wrench,
      show: role === "Customer"
    },
    {
      label: "My Wallet",
      path: "/wallet",
      icon: Wallet,
      show: role === "Customer"
    },
    {
      label: "Provider Application",
      path: "/provider-application",
      icon: BriefcaseBusiness,
      show: role === "Customer" || role === "Provider"
    },
    {
      label: "Admin Panel",
      path: "/admin",
      icon: ShieldCheck,
      show: role === "Admin"
    }
  ].filter(item => item.show);

  const services = [
    {
      title: "Book a Service",
      description: "Find trusted professionals for your daily needs.",
      icon: Wrench,
      color: "from-indigo-500 to-blue-600",
      path: "/create-booking",
      show: role === "Customer",
      label: "Explore Services"
    },
    {
      title: "My Bookings",
      description: "Manage and track all your service requests.",
      icon: ClipboardList,
      color: "from-purple-500 to-fuchsia-600",
      path: "/my-bookings",
      show: role === "Customer" || role === "Provider",
      label: "View Bookings"
    },
    {
      title: "My Wallet",
      description: "View your balance and payment activity.",
      icon: Wallet,
      color: "from-emerald-500 to-teal-600",
      path: "/wallet",
      show: role === "Customer",
      label: "Open Wallet"
    },
    {
      title: "Provider Profile",
      description: "Manage your service provider application.",
      icon: BriefcaseBusiness,
      color: "from-orange-500 to-amber-600",
      path: "/provider-application",
      show: role === "Customer" || role === "Provider",
      label: "View Profile"
    },
    {
      title: "Admin Dashboard",
      description: "Manage users, providers and bookings.",
      icon: ShieldCheck,
      color: "from-rose-500 to-pink-600",
      path: "/admin",
      show: role === "Admin",
      label: "Manage Platform"
    }
  ].filter(item => item.show);

  return (
    <div className="min-h-screen bg-[#080b18] text-white">

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-[#0e1426] px-5 py-7 transition-transform duration-300 lg:translate-x-0 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}>

        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20">
              <Wrench size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-wide">Sahulat</h1>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-indigo-300">
                Service Marketplace
              </p>
            </div>
          </div>

          <button
            className="text-slate-400 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={23} />
          </button>
        </div>

        <div className="mt-12">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[2px] text-slate-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map(item => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                    item.path === "/dashboard"
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-900/30"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                  {item.path === "/dashboard" && (
                    <ChevronRight size={16} className="ml-auto" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto">
          <div className="mb-5 rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/15 to-purple-500/10 p-4">
            <Sparkles className="mb-3 text-indigo-300" size={22} />
            <p className="font-bold">Need a helping hand?</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Sahulat connects you with services that make life easier.
            </p>
          </div>

          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
          >
            <LogOut size={19} />
            Logout
          </button>

          <p className="mt-6 text-center text-xs text-slate-600">
            © 2026 Sahulat Marketplace
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen lg:ml-72">
        <div className="mx-auto max-w-7xl px-5 py-6 md:px-9 md:py-9">

          {/* Topbar */}
          <header className="mb-9 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-300 lg:hidden"
              >
                <Menu size={21} />
              </button>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[2px] text-indigo-300">
                  Sahulat / Dashboard
                </p>
                <h2 className="mt-1 text-xl font-bold md:text-2xl">
                  Dashboard Overview
                </h2>
              </div>
            </div>

            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative rounded-xl border border-white/10 bg-[#151c30] p-3.5 text-slate-200 transition hover:border-indigo-400/50 hover:bg-indigo-500/10"
                title="Notifications"
              >
                <Bell size={21} />
                {unreadCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-14 z-50 w-[min(350px,calc(100vw-40px))] overflow-hidden rounded-2xl border border-white/10 bg-[#131b30] shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/10 p-4">
                    <div>
                      <h3 className="font-bold">Notifications</h3>
                      <p className="text-xs text-slate-400">
                        {unreadCount} unread messages
                      </p>
                    </div>

                    <button
                      onClick={markAllAsRead}
                      className="text-xs font-semibold text-indigo-300 hover:text-white"
                    >
                      Mark all read
                    </button>
                  </div>

                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-sm text-slate-400">
                        <Bell className="mx-auto mb-3 opacity-40" size={28} />
                        No notifications yet.
                      </div>
                    ) : (
                      notifications.map(notification => (
                        <button
                          key={notification._id}
                          onClick={() => {
                            if (!notification.isRead) {
                              markAsRead(notification._id);
                            }
                          }}
                          className={`w-full border-b border-white/5 p-4 text-left transition hover:bg-white/5 ${
                            !notification.isRead ? "bg-indigo-500/10" : ""
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold">
                              {notification.title}
                            </p>
                            {!notification.isRead && (
                              <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-400" />
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-5 text-slate-400">
                            {notification.message}
                          </p>
                          <p className="mt-2 text-[10px] text-slate-500">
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
          </header>

          {/* Welcome Banner */}
          <section className="relative mb-8 overflow-hidden rounded-[28px] border border-indigo-400/20 bg-gradient-to-br from-[#28246a] via-[#30215e] to-[#171c3d] p-7 shadow-2xl shadow-indigo-950/30 md:p-10">
            <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-purple-400/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-1/4 h-40 w-40 rounded-full bg-indigo-400/10 blur-3xl" />

            <div className="relative z-10 max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-100">
                <Sparkles size={14} />
                YOUR EVERYDAY SERVICE PARTNER
              </div>

              <h1 className="text-3xl font-black leading-tight md:text-5xl">
                Welcome back,{" "}
                <span className="text-indigo-200">
                  {user?.name?.split(" ")[0] || "User"}!
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100/70 md:text-base">
                Everything you need, all in one place. Manage your services,
                bookings and account with Sahulat.
              </p>

              {role === "Customer" && (
                <Link
                  to="/create-booking"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-indigo-800 shadow-lg transition hover:-translate-y-1 hover:bg-indigo-50"
                >
                  Book a Service
                  <ArrowUpRight size={18} />
                </Link>
              )}

              {role === "Provider" && (
                <Link
                  to="/my-bookings"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-indigo-800 shadow-lg transition hover:-translate-y-1"
                >
                  View Available Jobs
                  <ArrowUpRight size={18} />
                </Link>
              )}

              {role === "Admin" && (
                <Link
                  to="/admin"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-indigo-800 shadow-lg transition hover:-translate-y-1"
                >
                  Open Admin Panel
                  <ArrowUpRight size={18} />
                </Link>
              )}
            </div>

            <div className="pointer-events-none absolute bottom-5 right-8 hidden opacity-20 md:block">
              <Wrench size={150} strokeWidth={1} />
            </div>
          </section>

          {/* Account Information */}
          <section className="mb-9">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Your Account</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Your profile information
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                <ShieldCheck size={14} />
                Account Active
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#11182b] p-5 transition hover:border-indigo-400/30">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                  <UserRound size={20} />
                </div>
                <p className="text-xs text-slate-500">Full Name</p>
                <p className="mt-2 break-words font-bold">
                  {user?.name || "User"}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#11182b] p-5 transition hover:border-purple-400/30">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                  <Bell size={20} />
                </div>
                <p className="text-xs text-slate-500">Email Address</p>
                <p className="mt-2 break-all text-sm font-bold">
                  {user?.email || "Not available"}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#11182b] p-5 transition hover:border-emerald-400/30">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                  <ShieldCheck size={20} />
                </div>
                <p className="text-xs text-slate-500">Account Role</p>
                <p className="mt-2 font-bold text-emerald-300">{role}</p>
              </div>
            </div>
          </section>

          {/* Services */}
          <section>
            <div className="mb-5">
              <h2 className="text-xl font-bold">Quick Access</h2>
              <p className="mt-1 text-xs text-slate-500">
                Choose what you want to do today
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {services.map(service => {
                const Icon = service.icon;

                return (
                  <Link
                    key={service.title}
                    to={service.path}
                    className="group rounded-2xl border border-white/10 bg-[#11182b] p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/30 hover:shadow-xl hover:shadow-indigo-950/20"
                  >
                    <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} shadow-lg transition group-hover:scale-110`}>
                      <Icon size={26} />
                    </div>

                    <h3 className="text-lg font-bold">{service.title}</h3>
                    <p className="mt-2 min-h-10 text-sm leading-6 text-slate-400">
                      {service.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-sm font-semibold text-indigo-300">
                      {service.label}
                      <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-12 border-t border-white/10 py-6 text-center text-xs text-slate-600">
            © 2026 Sahulat Marketplace. Made to make life easier.
          </footer>

        </div>
      </main>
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
          element={token ? <WalletPage /> : <Navigate to="/" />}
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
