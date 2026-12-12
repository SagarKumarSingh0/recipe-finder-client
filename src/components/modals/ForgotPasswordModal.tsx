import { useState } from "react";
import { X, Mail, ShieldCheck, KeyRound } from "lucide-react";
import { useToast } from "../../hooks/useToast";

export function ForgotPasswordModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { show } = useToast();
  const [step, setStep] = useState<"email" | "otp" | "password">("email");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const emailVal = (form.elements.namedItem("email") as HTMLInputElement).value;
    
    setLoading(true);
    try {
      const res = await fetch("https://recipe-finder-api-mxr9.onrender.com/api/email/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailVal }),
      });
      if (res.ok) {
        setEmail(emailVal);
        setStep("otp");
        show("OTP sent to your email!");
      } else {
        show("Server error.");
      }
    } catch { show("Server error. Try again."); }
    setLoading(false);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const otpVal = (form.elements.namedItem("otp") as HTMLInputElement).value;
    
    sessionStorage.setItem("reset_otp", otpVal);
    setStep("password");
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const newPassword = (form.elements.namedItem("password") as HTMLInputElement).value;
    const otpVal = sessionStorage.getItem("reset_otp");

    setLoading(true);
    try {
      const res = await fetch("https://recipe-finder-api-mxr9.onrender.com/api/email/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: otpVal, newPassword }),
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        show("Password reset successfully! Please login.");
        setStep("email");
        onClose();
      } else {
        show(data.message || "Invalid OTP.");
      }
    } catch { show("Server error."); }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-cream rounded-3xl max-w-md w-full p-7 sm:p-8 shadow-2xl border border-forestGreen/15 relative">
        <button onClick={onClose} className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white hover:bg-forestGreen hover:text-white text-forestGreen flex items-center justify-center">
          <X size={16} />
        </button>

        {/* Step 1: Email */}
        {step === "email" && (
          <>
            <h3 className="text-2xl font-extrabold text-forestGreen mb-4">Forgot Password?</h3>
            <p className="text-xs text-mutedText mb-6">Enter your email to receive a reset OTP.</p>
            <form onSubmit={handleSendOTP} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-mutedText" size={16} />
                <input type="email" name="email" required placeholder="you@example.com" className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-2xl bg-brandOrange text-white font-bold text-sm shadow-orangeGlow transition-all">
                {loading ? "Sending..." : "Send OTP"}
              </button>
            </form>
          </>
        )}

        {/* Step 2: OTP */}
        {step === "otp" && (
          <>
            <h3 className="text-2xl font-extrabold text-forestGreen mb-4">Enter OTP</h3>
            <p className="text-xs text-mutedText mb-6">We sent a code to {email}</p>
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div className="relative">
                <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-mutedText" size={16} />
                <input type="text" name="otp" required placeholder="••••" className="w-full text-center tracking-[0.5em] text-xl font-bold px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 focus:outline-none focus:border-brandOrange" />
              </div>
              <button type="submit" className="w-full py-3.5 rounded-2xl bg-forestGreen text-white font-bold text-sm shadow-greenGlow transition-all">
                Verify OTP
              </button>
            </form>
          </>
        )}

        {/* Step 3: New Password */}
        {step === "password" && (
          <>
            <h3 className="text-2xl font-extrabold text-forestGreen mb-4">New Password</h3>
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-mutedText" size={16} />
                <input type="password" name="password" required placeholder="Enter new password" className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-2xl bg-brandOrange text-white font-bold text-sm shadow-orangeGlow transition-all">
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
