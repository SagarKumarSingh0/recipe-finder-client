import { useState } from "react";
import { X, UtensilsCrossed, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { useToast } from "../../hooks/useToast";
import { useApp } from "../../context/AppContext";

export function SignUpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { show } = useToast();
  const { setIsLoggedIn, setUserName } = useApp();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  // Backend ko OTP bhejne ki request
  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;
    const emailValue = emailInput.value;

    setLoading(true);
    try {
      const res = await fetch("https://recipe-finder-api-mxr9.onrender.com/api/email/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailValue }),
      });

      if (res.ok) {
        setEmail(emailValue);
        setStep("otp");
        show("OTP sent to your email! Check your inbox.");
      } else {
        show("Failed to send OTP. Please try again.");
      }
    } catch (err) {
      show("Server error. Is backend running?");
    } finally {
      setLoading(false);
    }
  };

  // Backend se OTP verify karna
  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const otpInput = form.elements.namedItem("otp") as HTMLInputElement;
    const otpValue = otpInput.value;

    setLoading(true);
    try {
      const res = await fetch("https://recipe-finder-api-mxr9.onrender.com/api/email/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: otpValue }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setUserName(email.split("@")[0] || "Foodie"); // Email ke aage wala naam
        setIsLoggedIn(true);
        setStep("email");
        onClose();
        show("Account verified and logged in!");
      } else {
        show(data.message || "Invalid OTP! Please try again.");
      }
    } catch (err) {
      show("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-cream rounded-3xl max-w-md w-full p-7 sm:p-8 shadow-2xl border border-forestGreen/15 relative">
        <button onClick={onClose} className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white hover:bg-forestGreen hover:text-white text-forestGreen flex items-center justify-center transition-colors">
          <X size={16} />
        </button>

        {/* STEP 1: EMAIL */}
        {step === "email" && (
          <>
            <div className="w-12 h-12 rounded-2xl bg-brandOrange text-white flex items-center justify-center mb-4">
              <UtensilsCrossed size={18} />
            </div>
            <h3 className="text-2xl font-extrabold text-forestGreen">Create an Account</h3>
            <p className="text-xs text-mutedText mt-1 mb-6">Join us to explore global cuisines and order delicious food.</p>
            
            <form onSubmit={handleSendOTP} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-forestGreen mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-mutedText" size={16} />
                  <input 
                    type="email" 
                    name="email"
                    required 
                    placeholder="you@example.com" 
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" 
                  />
                </div>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-2xl bg-forestGreen hover:bg-brandOrange text-white font-bold text-sm shadow-greenGlow transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                {loading ? "Sending..." : "Continue with Email"} <ArrowRight size={16} />
              </button>
            </form>
          </>
        )}

        {/* STEP 2: OTP */}
        {step === "otp" && (
          <>
            <div className="w-12 h-12 rounded-2xl bg-forestGreen text-white flex items-center justify-center mb-4">
              <ShieldCheck size={20} className="text-brandOrange" />
            </div>
            <h3 className="text-2xl font-extrabold text-forestGreen">Verify Email</h3>
            <p className="text-xs text-mutedText mt-1 mb-6">
              We sent a code to <strong className="text-forestGreen">{email}</strong>.
            </p>
            
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-forestGreen mb-1.5">Enter OTP</label>
                <input 
                  type="text" 
                  name="otp"
                  required 
                  maxLength={4}
                  placeholder="••••" 
                  className="w-full text-center tracking-[0.5em] text-xl font-bold px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 focus:outline-none focus:border-brandOrange" 
                />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-2xl bg-brandOrange hover:bg-brandOrangeHover text-white font-bold text-sm shadow-orangeGlow transition-all disabled:opacity-50">
                {loading ? "Verifying..." : "Verify & Login"}
              </button>
              <button type="button" onClick={() => setStep("email")} className="w-full py-2 text-xs font-semibold text-mutedText hover:text-forestGreen">
                Change Email
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}