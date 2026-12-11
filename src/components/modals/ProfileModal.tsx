import { useState, useEffect } from "react";
import { X, User, Phone, MapPin, KeyRound, Mail, Bell, Shield, LogOut, Store } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useToast } from "../../hooks/useToast";

type Tab = "profile" | "address" | "password" | "settings";

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  initialTab?: Tab;
  onOpenSellerRegister: () => void;
  onOpenAdmin: () => void; // <-- Naya Prop
}

export function ProfileModal({ open, onClose, initialTab = "profile", onOpenSellerRegister, onOpenAdmin }: ProfileModalProps) {
  const { show } = useToast();
  const { 
    userName, setUserName, 
    userEmail, userPhone, setUserPhone, 
    userAddress, setUserAddress,
    userPassword, setUserPassword,
    setIsLoggedIn 
  } = useApp();

  const [activeTab, setActiveTab] = useState<Tab>(initialTab);
  
  const [name, setName] = useState(userName);
  const [phone, setPhone] = useState(userPhone);
  const [address, setAddress] = useState(userAddress);
  const [password, setPassword] = useState(userPassword);

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
      setName(userName);
      setPhone(userPhone);
      setAddress(userAddress);
      setPassword(userPassword);
    }
  }, [open, initialTab, userName, userPhone, userAddress, userPassword]);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "profile") setUserName(name);
    if (activeTab === "address") {
      setUserPhone(phone);
      setUserAddress(address);
    }
    if (activeTab === "password") setUserPassword(password);
    
    show("Changes saved successfully!");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-cream rounded-3xl max-w-lg w-full shadow-2xl border border-forestGreen/15 relative overflow-hidden flex flex-col md:flex-row h-[90vh] md:h-auto md:max-h-[85vh]">
        
        {/* Sidebar Tabs */}
        <div className="w-full md:w-48 bg-white border-r border-forestGreen/10 p-4 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-y-auto">
          <h3 className="hidden md:block text-lg font-extrabold text-forestGreen mb-4 px-2">Settings</h3>
          <button onClick={() => setActiveTab("profile")} className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${activeTab === "profile" ? "bg-brandOrange text-white" : "text-charcoal hover:bg-cream"}`}><User size={16}/> Profile</button>
          <button onClick={() => setActiveTab("address")} className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${activeTab === "address" ? "bg-brandOrange text-white" : "text-charcoal hover:bg-cream"}`}><MapPin size={16}/> Address</button>
          <button onClick={() => setActiveTab("password")} className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${activeTab === "password" ? "bg-brandOrange text-white" : "text-charcoal hover:bg-cream"}`}><KeyRound size={16}/> Password</button>
          <button onClick={() => setActiveTab("settings")} className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${activeTab === "settings" ? "bg-brandOrange text-white" : "text-charcoal hover:bg-cream"}`}><Shield size={16}/> Preferences</button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-7 sm:p-8 relative overflow-y-auto">
          <button onClick={onClose} className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white hover:bg-forestGreen hover:text-white text-forestGreen flex items-center justify-center transition-colors z-10">
            <X size={16} />
          </button>

          <form onSubmit={handleSave} className="space-y-5 mt-4">
            
            {activeTab === "profile" && (
              <>
                <h2 className="text-xl font-extrabold text-forestGreen mb-1">Personal Details</h2>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-forestGreen mb-1.5"><Mail size={14}/> Email</label>
                  <input type="email" value={userEmail} disabled className="w-full px-4 py-3 rounded-2xl bg-gray-100 border border-forestGreen/10 text-sm text-mutedText cursor-not-allowed" />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-forestGreen mb-1.5"><User size={14}/> Full Name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
                </div>
                <button type="submit" className="w-full py-3.5 rounded-2xl bg-brandOrange hover:bg-brandOrangeHover text-white font-bold text-sm shadow-orangeGlow transition-all mt-2">Save Profile</button>
              </>
            )}

            {activeTab === "address" && (
              <>
                <h2 className="text-xl font-extrabold text-forestGreen mb-1">Delivery Details</h2>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-forestGreen mb-1.5"><Phone size={14}/> Phone Number</label>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-forestGreen mb-1.5"><MapPin size={14}/> Delivery Address</label>
                  <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House No, Street, Area, City" rows={3} className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange resize-none" />
                </div>
                <button type="submit" className="w-full py-3.5 rounded-2xl bg-brandOrange hover:bg-brandOrangeHover text-white font-bold text-sm shadow-orangeGlow transition-all mt-2">Save Address</button>
              </>
            )}

            {activeTab === "password" && (
              <>
                <h2 className="text-xl font-extrabold text-forestGreen mb-1">Set Login Password</h2>
                <p className="text-xs text-mutedText mb-4">You currently login via OTP. Set a password for direct login.</p>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-forestGreen mb-1.5"><KeyRound size={14}/> New Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter a strong password" className="w-full px-4 py-3 rounded-2xl bg-white border border-forestGreen/15 text-sm focus:outline-none focus:border-brandOrange" />
                </div>
                <button type="submit" className="w-full py-3.5 rounded-2xl bg-brandOrange hover:bg-brandOrangeHover text-white font-bold text-sm shadow-orangeGlow transition-all mt-2">Save Password</button>
              </>
            )}

            {activeTab === "settings" && (
              <>
                <h2 className="text-xl font-extrabold text-forestGreen mb-1">Preferences & Security</h2>
                <div className="space-y-3 mt-4">
                  <div className="flex items-center justify-between p-3 bg-white rounded-2xl border border-forestGreen/10">
                    <div className="flex items-center gap-3">
                      <Bell size={18} className="text-brandOrange" />
                      <p className="text-sm font-bold text-forestGreen">Push Notifications</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 accent-brandOrange cursor-pointer" />
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-forestGreen/10 space-y-3">
                  <button type="button" onClick={() => { onClose(); onOpenSellerRegister(); }} className="w-full py-3.5 rounded-2xl bg-forestGreen text-white font-bold text-sm hover:bg-brandOrange transition-all flex items-center justify-center gap-2">
                    <Store size={16} /> Become a Restaurant Partner
                  </button>
                  
                  <button type="button" onClick={() => { onClose(); alert("Seller Dashboard opening soon..."); }} className="w-full py-3.5 rounded-2xl bg-black text-white font-bold text-sm hover:bg-gray-800 transition-all flex items-center justify-center gap-2">
                    <Store size={16} /> Switch to Seller Dashboard
                  </button>
                  
                  <button type="button" onClick={() => { onClose(); onOpenAdmin(); }} className="w-full py-3.5 rounded-2xl bg-rose-600 text-white font-bold text-sm hover:bg-rose-700 transition-all flex items-center justify-center gap-2">
                    <Shield size={16} /> Admin Access
                  </button>
                  
                  <button type="button" onClick={() => { setIsLoggedIn(false); onClose(); show("Logged out successfully"); }} className="w-full py-3.5 rounded-2xl bg-rose-50 text-rose-500 border border-rose-200 font-bold text-sm hover:bg-rose-100 transition-all flex items-center justify-center gap-2">
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}