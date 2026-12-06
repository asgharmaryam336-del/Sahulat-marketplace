
import { useEffect, useState } from "react";
import API from "../api";

function AdminDashboard() {
  const [providers, setProviders] = useState([]);
  const [message, setMessage] = useState("");

  const fetchProviders = async () => {
    try {
      const response = await API.get("/admin/providers");
      setProviders(response.data.providers);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load applications");
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await API.patch(`/admin/providers/${id}/status`, {
        status
      });

      setMessage(response.data.message);
      fetchProviders();
    } catch (error) {
      setMessage(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {message && <p className="mb-4 text-yellow-400">{message}</p>}

      <div className="grid gap-5">
        {providers.map((provider) => (
          <div key={provider._id} className="bg-slate-900 p-6 rounded-xl">
            <h2 className="text-xl font-bold">{provider.user?.name}</h2>
            <p>Email: {provider.user?.email}</p>
            <p>Phone: {provider.phone}</p>
            <p>CNIC: {provider.cnic}</p>
            <p>Address: {provider.address}</p>
            <p>Category: {provider.category}</p>
            <p>Status: {provider.status}</p>

            {provider.status === "Pending" && (
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => updateStatus(provider._id, "Verified")}
                  className="bg-green-600 px-4 py-2 rounded-lg"
                >
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(provider._id, "Rejected")}
                  className="bg-red-600 px-4 py-2 rounded-lg"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}

        {providers.length === 0 && (
          <p>No provider applications found.</p>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
