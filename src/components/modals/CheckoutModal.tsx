import axios from "axios";
import { useState } from "react";
import { X, CreditCard, Banknote, CheckCircle2, Bike, ChefHat, Clock } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useToast } from "../../hooks/useToast";

export function CheckoutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cart, clearCart, userPhone, userAddress, userName, userEmail } = useApp();
  const { show } = useToast();
  
  const [step, setStep] = useState<"payment" | "success">("payment");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "upi">("cod");
  const [orderId, setOrderId] = useState("");

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (!open) return null;

    const handlePlaceOrder = async () => {
    if (!userAddress || !userPhone) {
      show("Please add your delivery address in profile first!");
      return;
    }
    
    try {
      // Backend ko order bhejo
      const response = await axios.post("https://recipe-finder-api-mxr9.onrender.com/api/orders", {
        userEmail: userEmail,
        items: cart,
        totalAmount: subtotal,
        paymentMethod: paymentMethod,
        deliveryAddress: userAddress,
        phone: userPhone
      });

      if (response.status === 201) {
        setOrderId(response.data.orderId); // Backend se aayi real ID
        setStep("success");
        clearCart();
        show("Order placed successfully!");
      }
    } catch (error) {
      show("Failed to place order. Try again.");
      console.error(error);
    }
  };

  const closeModal = () => {
    setStep("payment"); // Reset state for next time
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={step === "success" ? closeModal : undefined}>
      <div onClick={(e) => e.stopPropagation()} className="bg-cream rounded-3xl max-w-md w-full p-7 sm:p-8 shadow-2xl border border-forestGreen/15 relative overflow-hidden">
        
        {/* PAYMENT SCREEN */}
        {step === "payment" && (
          <>
            <button onClick={closeModal} className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white hover:bg-forestGreen hover:text-white text-forestGreen flex items-center justify-center transition-colors">
              <X size={16} />
            </button>
            <h3 className="text-2xl font-extrabold text-forestGreen mb-1">Checkout</h3>
            <p className="text-xs text-mutedText mb-6">Select your payment method to place the order.</p>

            {/* Address Summary */}
            <div className="bg-white border border-forestGreen/10 rounded-2xl p-4 mb-6">
              <p className="text-xs font-bold text-forestGreen mb-1">Deliver to: {userName || "User"}</p>
              <p className="text-xs text-mutedText truncate">{userAddress || "No address saved (Please update Profile)"}</p>
              <p className="text-xs text-mutedText mt-1">{userPhone || "No phone saved"}</p>
            </div>

            {/* Payment Options */}
            <div className="space-y-3 mb-6">
              <button onClick={() => setPaymentMethod("cod")} className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${paymentMethod === "cod" ? "border-brandOrange bg-brandOrange/5" : "border-forestGreen/10 bg-white"}`}>
                <div className="flex items-center gap-3">
                  <Banknote className={paymentMethod === "cod" ? "text-brandOrange" : "text-mutedText"} />
                  <span className="text-sm font-bold text-forestGreen">Cash on Delivery</span>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === "cod" ? "border-brandOrange" : "border-gray-300"}`}>
                  {paymentMethod === "cod" && <div className="w-2 h-2 rounded-full bg-brandOrange" />}
                </div>
              </button>

              <button onClick={() => setPaymentMethod("upi")} className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${paymentMethod === "upi" ? "border-brandOrange bg-brandOrange/5" : "border-forestGreen/10 bg-white"}`}>
                <div className="flex items-center gap-3">
                  <CreditCard className={paymentMethod === "upi" ? "text-brandOrange" : "text-mutedText"} />
                  <span className="text-sm font-bold text-forestGreen">UPI / Card (Razorpay)</span>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === "upi" ? "border-brandOrange" : "border-gray-300"}`}>
                  {paymentMethod === "upi" && <div className="w-2 h-2 rounded-full bg-brandOrange" />}
                </div>
              </button>
            </div>

            <div className="border-t border-forestGreen/10 pt-4 mb-5">
              <div className="flex justify-between text-sm font-bold text-forestGreen">
                <span>Total Payable</span>
                <span>₹{subtotal}</span>
              </div>
            </div>

            <button onClick={handlePlaceOrder} className="w-full py-3.5 rounded-2xl bg-brandOrange hover:bg-brandOrangeHover text-white font-bold text-sm shadow-orangeGlow transition-all">
              Place Order (₹{subtotal})
            </button>
          </>
        )}

        {/* SUCCESS SCREEN */}
        {step === "success" && (
          <div className="text-center py-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 size={40} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-extrabold text-forestGreen mb-1">Order Successful!</h3>
            <p className="text-sm text-mutedText mb-6">Your delicious food is being prepared.</p>

            <div className="bg-white border border-forestGreen/10 rounded-3xl p-5 mb-6 text-left">
              <div className="flex justify-between text-xs mb-3 pb-3 border-b border-forestGreen/10">
                <span className="text-mutedText">Order ID</span>
                <span className="font-bold text-forestGreen">{orderId}</span>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <ChefHat size={18} className="text-brandOrange" />
                  <div>
                    <p className="text-xs font-bold text-forestGreen">Restaurant is preparing your food</p>
                    <p className="text-[10px] text-mutedText">Estimated time: 20-25 mins</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 opacity-50">
                  <Bike size={18} className="text-brandOrange" />
                  <div>
                    <p className="text-xs font-bold text-forestGreen">Out for delivery</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 opacity-30">
                  <Clock size={18} className="text-brandOrange" />
                  <div>
                    <p className="text-xs font-bold text-forestGreen">Arriving soon</p>
                  </div>
                </div>
              </div>
            </div>

            <button onClick={closeModal} className="w-full py-3.5 rounded-2xl bg-forestGreen hover:bg-brandOrange text-white font-bold text-sm transition-all">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}