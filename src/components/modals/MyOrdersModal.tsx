import { useState, useEffect } from "react";
import { X, Package, Clock, CheckCircle2 } from "lucide-react";
import axios from "axios";
import { useApp } from "../../context/AppContext";

export function MyOrdersModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { userEmail } = useApp();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (open && userEmail) {
      const fetchOrders = async () => {
        try {
          const res = await axios.get(`https://recipe-finder-api-mxr9.onrender.com/api/orders/${userEmail}`);
           setOrders(res.data);
        } catch (err) {
          console.error("Failed to load orders", err);
        } finally {
          setLoading(false);
        }
      };
      fetchOrders();
    }
  }, [open, userEmail]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-cream rounded-3xl max-w-lg w-full p-7 sm:p-8 shadow-2xl border border-forestGreen/15 relative max-h-[85vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white hover:bg-forestGreen hover:text-white text-forestGreen flex items-center justify-center transition-colors">
          <X size={16} />
        </button>
        <h3 className="text-2xl font-extrabold text-forestGreen mb-6">My Orders</h3>

        {loading ? (
          <p className="text-center text-sm text-mutedText py-10">Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="text-center py-10">
            <Package size={40} className="mx-auto text-forestGreen/25 mb-3" />
            <p className="text-sm font-bold text-forestGreen">No orders yet</p>
            <p className="text-xs text-mutedText mt-1">Order your first delicious meal!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="bg-white border border-forestGreen/10 rounded-2xl p-4 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-xs font-bold text-forestGreen">Order ID: {order._id.slice(-6)}</p>
                    <p className="text-[10px] text-mutedText">{new Date(order.createdAt).toLocaleString()}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${order.status === "Preparing" ? "bg-orange-100 text-brandOrange" : "bg-green-100 text-green-700"}`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {order.items.map((it: any) => (
                    <span key={it.id} className="px-2 py-0.5 bg-cream rounded-md text-[10px] font-medium text-forestGreen border border-forestGreen/5">
                      {it.name} x{it.qty}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between pt-3 border-t border-forestGreen/10 text-xs font-bold text-forestGreen">
                  <span>Total: ₹{order.totalAmount}</span>
                  <span className="text-mutedText font-normal uppercase">{order.paymentMethod}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}