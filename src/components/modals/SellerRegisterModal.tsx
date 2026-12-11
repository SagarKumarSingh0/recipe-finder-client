import { useState } from "react";
import { X, Store } from "lucide-react";
import axios from "axios";
import { useToast } from "../../hooks/useToast";

export function SellerRegisterModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { show } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "", ownerName: "", email: "", phone: "", address: "", city: "", description: ""
  });

  if (!open) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("https://recipe-finder-api-mxr9.onrender.com/api/restaurants/register", formData);
      show(res.data.message);
      onClose();
    } catch (error: any) {
      show(error.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-cream rounded-3xl max-w-2xl w-full p-7 sm:p-8 shadow-2xl border border-forestGreen/15 relative max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white hover:bg-forestGreen hover:text-white text-forestGreen flex items-center justify-center transition-colors">
          <X size={16} />
        </button>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-forestGreen text-white rounded-2xl flex items-center justify-center">
            <Store size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-forestGreen">Partner With Us</h3>
            <p className="text-xs text-mutedText">Register your restaurant to start selling.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-forestGreen mb-1.5">Restaurant Name</label>
              <input type="text" name="name" required onChange={handleChange} className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forestGreen mb-1.5">Owner Name</label>
              <input type="text" name="ownerName" required onChange={handleChange} className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forestGreen mb-1.5">Email</label>
              <input type="email" name="email" required onChange={handleChange} className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forestGreen mb-1.5">Phone Number</label>
              <input type="tel" name="phone" required onChange={handleChange} className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-forestGreen mb-1.5">Full Address</label>
              <input type="text" name="address" required onChange={handleChange} className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forestGreen mb-1.5">City</label>
              <input type="text" name="city" required onChange={handleChange} className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forestGreen mb-1.5">Description (Optional)</label>
              <input type="text" name="description" onChange={handleChange} placeholder="E.g. Authentic North Indian Food" className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full py-3.5 mt-4 rounded-2xl bg-brandOrange hover:bg-brandOrangeHover text-white font-bold text-sm shadow-orangeGlow transition-all disabled:opacity-50">
            {loading ? "Submitting Application..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}