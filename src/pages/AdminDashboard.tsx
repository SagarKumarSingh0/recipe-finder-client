import { useState, useEffect } from "react";
import { Shield, CheckCircle, XCircle, Store, Mail, Phone, MapPin } from "lucide-react";
import axios from "axios";
import { useToast } from "../hooks/useToast";

export function AdminDashboard() {
  const { show } = useToast();
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Backend se pending restaurants fetch karo
  const fetchPending = async () => {
    try {
      const res = await axios.get("https://recipe-finder-api-mxr9.onrender.com/api/restaurants/pending");
      setRestaurants(res.data);
    } catch (error) {
      show("Failed to load pending restaurants.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  // Status update karo (Approve/Reject)
  const handleStatusUpdate = async (id: string, status: "approved" | "rejected") => {
    try {
      await axios.put(`https://recipe-finder-api-mxr9.onrender.com/api/restaurants/status/${id}`, { status });
      show(`Restaurant ${status} successfully!`);
      fetchPending(); // List ko refresh karo
    } catch (error) {
      show("Failed to update status.");
    }
  };

  return (
    <div className="min-h-screen bg-cream p-6 sm:p-10">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 bg-white p-6 rounded-3xl shadow-sm border border-forestGreen/10">
          <div className="w-12 h-12 bg-forestGreen text-white rounded-2xl flex items-center justify-center">
            <Shield size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-forestGreen">Admin Dashboard</h1>
            <p className="text-xs text-mutedText">Verify and approve new restaurant partners.</p>
          </div>
        </div>

        {/* Pending List */}
        <h2 className="text-lg font-bold text-forestGreen mb-4">Pending Applications ({restaurants.length})</h2>

        {loading ? (
          <p className="text-sm text-mutedText text-center py-10">Loading applications...</p>
        ) : restaurants.length === 0 ? (
          <div className="bg-white p-10 rounded-3xl text-center border border-forestGreen/10">
            <Store size={40} className="mx-auto text-forestGreen/25 mb-3" />
            <p className="text-sm font-bold text-forestGreen">No pending applications</p>
          </div>
        ) : (
          <div className="space-y-4">
            {restaurants.map((r) => (
              <div key={r._id} className="bg-white p-6 rounded-3xl border border-forestGreen/10 shadow-sm flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-forestGreen">{r.name}</h3>
                    <span className="px-2 py-0.5 bg-orange-100 text-brandOrange rounded-md text-[10px] font-bold uppercase">Pending</span>
                  </div>
                  <p className="text-xs text-mutedText flex items-center gap-2"><Mail size={12}/> {r.email}</p>
                  <p className="text-xs text-mutedText flex items-center gap-2"><Phone size={12}/> {r.phone}</p>
                  <p className="text-xs text-mutedText flex items-center gap-2"><MapPin size={12}/> {r.address}, {r.city}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => handleStatusUpdate(r._id, "rejected")} className="flex items-center gap-2 px-4 py-2 border border-rose-200 text-rose-500 rounded-xl text-sm font-bold hover:bg-rose-50 transition-colors">
                    <XCircle size={16} /> Reject
                  </button>
                  <button onClick={() => handleStatusUpdate(r._id, "approved")} className="flex items-center gap-2 px-4 py-2 bg-forestGreen text-white rounded-xl text-sm font-bold hover:bg-brandOrange transition-colors">
                    <CheckCircle size={16} /> Approve
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}