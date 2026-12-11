import { useState } from "react";
import { X, UtensilsCrossed } from "lucide-react";
import { useToast } from "../../hooks/useToast";
import { useApp } from "../../context/AppContext";

export function LoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { show } = useToast();
  const { setIsLoggedIn, setUserName } = useApp();
  const [loginAs, setLoginAs] = useState<"customer" | "seller">("customer"); // <-- Naya Feature
  
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-cream rounded-3xl max-w-md w-full p-7 sm:p-8 shadow-2xl border border-forestGreen/15 relative">
        <button onClick={onClose} className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white hover:bg-forestGreen hover:text-white text-forestGreen flex items-center justify-center transition-colors">
          <X size={16} />
        </button>
        <div className="w-12 h-12 rounded-2xl bg-forestGreen text-white flex items-center justify-center mb-4">
          <UtensilsCrossed size={18} className="text-brandOrange" />
        </div>
        <h3 className="text-2xl font-extrabold text-forestGreen">Welcome Back</h3>
        <p className="text-xs text-mutedText mt-1">Sign in to sync your saved global recipes and express orders.</p>
        
        {/* Naya Toggle Switch */}
        <div className="flex bg-white rounded-xl p-1 mt-4 mb-2 border border-forestGreen/10">
          <button onClick={() => setLoginAs("customer")} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${loginAs === "customer" ? "bg-brandOrange text-white" : "text-mutedText"}`}>Customer</button>
          <button onClick={() => setLoginAs("seller")} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${loginAs === "seller" ? "bg-brandOrange text-white" : "text-mutedText"}`}>Restaurant</button>
        </div>

        <form onSubmit={(e) => { 
          e.preventDefault(); 
          
          // Form se data nikaalo
          const form = e.currentTarget;
          const nameInput = form.elements.namedItem("name") as HTMLInputElement;
          const emailInput = form.elements.namedItem("email") as HTMLInputElement;
          
          const enteredName = nameInput.value.trim();
          const enteredEmail = emailInput.value.trim();
          
          setUserName(enteredName || "Foodie"); // Jo naam type kiya wo save karo
          setIsLoggedIn(true);
          onClose(); 
          show(`Welcome back, ${enteredName || "Foodie"}!`); 
        }} className="space-y-4 mt-4">
          
          {/* Name Input */}
          <div>
            <label className="block text-xs font-semibold text-forestGreen mb-1.5">Your Name</label>
            <input 
              type="text" 
              name="name"
              required 
              placeholder="Enter your name (e.g. Sagar)" 
              className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" 
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-xs font-semibold text-forestGreen mb-1.5">Email or Phone</label>
            <input 
              type="text" 
              name="email"
              required 
              placeholder="Enter your email or phone" // <-- Placeholder add kar do
              className="..."
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs font-semibold text-forestGreen mb-1.5">Password</label>
            <input 
              type="password" 
              required 
              placeholder="Enter your password" // <-- Placeholder add kar do
              className="..."
            />
          </div>
          
          <button type="submit" className="w-full py-3.5 rounded-2xl bg-brandOrange hover:bg-brandOrangeHover text-white font-bold text-sm shadow-orangeGlow transition-all">
            Continue as {loginAs === "customer" ? "Customer" : "Restaurant"}
          </button>
        </form>
      </div>
    </div>
  );
}