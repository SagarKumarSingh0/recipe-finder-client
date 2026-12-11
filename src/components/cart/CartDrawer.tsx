import { X, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useToast } from "../../hooks/useToast";

export function CartDrawer({ open, onClose, onCheckout }: { open: boolean; onClose: () => void; onCheckout: () => void }) {
  const { cart, updateQty } = useApp();
  const { show } = useToast();
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const handlePlaceOrder = () => {
    if (cart.length === 0) { 
      show("Add items first!"); 
      return; 
    }
    onClose(); // Cart band karo
    onCheckout(); // Checkout modal kholo
  };

  return (
    <>
      <div onClick={onClose}
        className={`fixed inset-0 bg-black/45 z-50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`} />
      <aside className={`fixed top-0 right-0 h-full w-full max-w-md bg-cream z-50 shadow-2xl drawer-panel flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="px-6 py-5 bg-white border-b border-forestGreen/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brandOrange/15 text-brandOrange flex items-center justify-center"><ShoppingBag size={16} /></div>
            <div>
              <h3 className="text-base font-extrabold text-forestGreen">Your Food Bag</h3>
              <p className="text-[11px] text-mutedText">Express delivery in ~25 mins</p>
            </div>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-xl bg-cream hover:bg-forestGreen hover:text-white text-forestGreen flex items-center justify-center transition-colors">
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag size={40} className="mx-auto text-forestGreen/25 mb-3" />
              <p className="text-sm font-bold text-forestGreen">Your food bag is empty</p>
              <p className="text-xs text-mutedText mt-1">Add delicious dishes from Popular Food Near You!</p>
            </div>
          ) : cart.map((item) => (
            <div key={item.id} className="flex items-center gap-3.5 bg-white p-3.5 rounded-2xl border border-forestGreen/10 shadow-sm">
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-forestGreen truncate">{item.name}</h4>
                <p className="text-xs font-extrabold text-brandOrange mt-1">₹{item.price * item.qty}</p>
              </div>
              <div className="flex items-center gap-2 bg-cream px-2 py-1 rounded-xl border border-forestGreen/10">
                <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded-lg hover:bg-white text-forestGreen font-bold text-xs">−</button>
                <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded-lg hover:bg-white text-forestGreen font-bold text-xs">+</button>
              </div>
              <button onClick={() => updateQty(item.id, -item.qty)} className="text-mutedText hover:text-rose-500">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <div className="p-6 bg-white border-t border-forestGreen/10 space-y-4">
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-mutedText"><span>Item Subtotal</span><span className="font-semibold text-charcoal">₹{subtotal}</span></div>
            <div className="flex justify-between text-mutedText"><span>Express Partner Delivery</span><span className="font-semibold text-emerald-600">FREE</span></div>
            <div className="flex justify-between text-base font-extrabold text-forestGreen pt-2 border-t border-forestGreen/10">
              <span>Total Payable</span><span>₹{subtotal}</span>
            </div>
          </div>
          <button onClick={handlePlaceOrder}
            className="w-full py-3.5 rounded-2xl bg-brandOrange hover:bg-brandOrangeHover text-white font-bold text-sm shadow-orangeGlow transition-all flex items-center justify-center gap-2">
            <span>Proceed to Checkout</span><ArrowRight size={14} />
          </button>
        </div>
      </aside>
    </>
  );
}