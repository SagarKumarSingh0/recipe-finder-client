import { Search, Mic, Heart, ShoppingBag, User, MapPin, Settings, LogOut, Package } from "lucide-react";
import { useState } from "react";
import { Logo } from "../ui/Logo";
import { useApp } from "../../context/AppContext";
import { useToast } from "../../hooks/useToast";

interface Props {
  onOpenCart: () => void;
  onOpenLogin: () => void;
  onOpenSignUp: () => void;
  onOpenProfile: () => void;
  onOpenOrders: () => void;
  onOpenSettings: (tab: "profile" | "address" | "password" | "settings") => void;
}

export function Header({ onOpenCart, onOpenLogin, onOpenSignUp, onOpenProfile, onOpenSettings, onOpenOrders }: Props) {
  const { cart, wishlist, setSearchQuery, isLoggedIn, setIsLoggedIn, userName, userEmail } = useApp();
  const { show } = useToast();
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const [isListening, setIsListening] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // VOICE SEARCH LOGIC
  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      show("Your browser doesn't support voice search. Please use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN'; 
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      show("🎤 Listening... Speak now!");
    };

    recognition.onresult = (event: any) => {
      const speechResult = event.results[0][0].transcript;
      setSearchQuery(speechResult);
      show(`Searching for "${speechResult}"`);
      document.getElementById("popular-food-section")?.scrollIntoView({ behavior: "smooth" });
    };

    recognition.onerror = () => {
      setIsListening(false);
      show("Microphone error or permission denied.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <header className="sticky top-0 z-40 glass-nav border-b border-forestGreen/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
        <a href="#home"><Logo /></a>

        <nav className="hidden xl:flex items-center gap-7 text-[14px] font-medium text-forestGreen/85">
          <a href="#home" className="text-brandOrange font-semibold relative after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-full after:h-0.5 after:bg-brandOrange after:rounded-full">Home</a>
          <a href="#recipes-section" className="hover:text-brandOrange transition-colors">Explore Recipes</a>
          <a href="#restaurants-section" className="hover:text-brandOrange transition-colors">Restaurants</a>
          <a href="#chefmate-section" className="hover:text-brandOrange transition-colors flex items-center gap-1.5">
            Services
            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-brandOrange/15 text-brandOrange rounded-md">AI</span>
          </a>
          <a href="#footer-support" className="hover:text-brandOrange transition-colors">Support</a>
        </nav>

        <div className="hidden md:flex items-center bg-white border border-forestGreen/12 rounded-2xl px-3.5 py-2 w-64 lg:w-72 shadow-sm focus-within:border-brandOrange focus-within:ring-2 focus-within:ring-brandOrange/20 transition-all">
          <Search className="w-3.5 h-3.5 text-mutedText mr-2.5" />
          <input
            type="text"
            placeholder="Search dishes, chefs..."
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-charcoal placeholder-mutedText/75 focus:outline-none w-full"
          />
          
          <button
            type="button"
            onClick={startVoiceSearch}
            className={`w-7 h-7 rounded-xl flex items-center justify-center transition-colors shrink-0 ml-1 ${
              isListening 
                ? 'bg-rose-500 text-white animate-pulse shadow-md shadow-rose-500/50' 
                : 'bg-cream hover:bg-brandOrange/15 text-forestGreen hover:text-brandOrange'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          
          {isLoggedIn ? (
            <>
              {wishlist.size > 0 && (
                <button onClick={() => show(`Wishlist: ${wishlist.size} items`)}
                  className="relative w-10 h-10 rounded-2xl bg-white border border-forestGreen/10 hover:border-brandOrange/40 hover:bg-brandOrange/5 flex items-center justify-center text-forestGreen transition-all shadow-sm">
                  <Heart size={15} />
                  <span className="absolute -top-1.5 -right-1.5 min-w-[19px] h-[19px] px-1 rounded-full bg-forestGreen text-white text-[10px] font-bold flex items-center justify-center">{wishlist.size}</span>
                </button>
              )}

              {cartCount > 0 && (
                <button onClick={onOpenCart}
                  className="relative w-10 h-10 rounded-2xl bg-white border border-forestGreen/10 hover:border-brandOrange/40 hover:bg-brandOrange/5 flex items-center justify-center text-forestGreen transition-all shadow-sm">
                  <ShoppingBag size={15} />
                  <span className="absolute -top-1.5 -right-1.5 min-w-[19px] h-[19px] px-1 rounded-full bg-brandOrange text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                    {cartCount}
                  </span>
                </button>
              )}

              <div className="hidden sm:block h-6 w-px bg-forestGreen/15 mx-0.5" />

              {/* PROFILE DROPDOWN MENU */}
              <div className="relative">
                <button onClick={() => setProfileOpen(!profileOpen)}
                  className="hidden sm:flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-2xl bg-white border border-forestGreen/10 hover:border-forestGreen/30 transition-all shadow-sm">
                  <div className="w-7 h-7 rounded-xl bg-forestGreen text-white flex items-center justify-center text-xs font-bold">
                    {userName ? userName.charAt(0).toUpperCase() : "U"}
                  </div>
                  <span className="text-xs font-semibold text-forestGreen hidden lg:inline">
                    {userName || "User"}
                  </span>
                </button>

                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)}></div>
                    
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-3xl shadow-card border border-forestGreen/10 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-5 py-3 border-b border-forestGreen/10">
                        <p className="text-sm font-bold text-forestGreen">{userName || "User"}</p>
                        <p className="text-xs text-mutedText truncate">{userEmail || "No email added"}</p>
                      </div>
                      
                      <div className="py-1">
                        <button onClick={() => { setProfileOpen(false); onOpenProfile(); }} className="w-full flex items-center gap-3 px-5 py-2.5 text-sm text-charcoal hover:bg-cream hover:text-brandOrange transition-colors text-left">
                          <User size={16} className="text-mutedText" /> My Profile
                        </button>
                        
                        <button onClick={() => { setProfileOpen(false); onOpenOrders(); }} className="w-full flex items-center gap-3 px-5 py-2.5 text-sm text-charcoal hover:bg-cream hover:text-brandOrange transition-colors text-left">
                          <Package size={16} className="text-mutedText" /> My Orders
                        </button>

                        <button onClick={() => { setProfileOpen(false); onOpenSettings("address"); }} className="w-full flex items-center gap-3 px-5 py-2.5 text-sm text-charcoal hover:bg-cream hover:text-brandOrange transition-colors text-left">
                          <MapPin size={16} className="text-mutedText" /> Saved Addresses
                        </button>
                        
                        <button onClick={() => { setProfileOpen(false); onOpenSettings("settings"); }} className="w-full flex items-center gap-3 px-5 py-2.5 text-sm text-charcoal hover:bg-cream hover:text-brandOrange transition-colors text-left">
                          <Settings size={16} className="text-mutedText" /> Account Settings
                        </button>
                      </div>

                      <div className="border-t border-forestGreen/10 pt-1">
                        <button onClick={() => { setIsLoggedIn(false); setProfileOpen(false); show("Logged out successfully"); }} className="w-full flex items-center gap-3 px-5 py-2.5 text-sm text-rose-500 font-semibold hover:bg-rose-50 transition-colors text-left">
                          <LogOut size={16} /> Logout
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* LOGOUT BUTTON BAHAR */}
              <button onClick={() => { setIsLoggedIn(false); show("Logged out successfully"); }}
                className="px-4 py-2.5 rounded-2xl bg-white border border-forestGreen/20 text-forestGreen hover:bg-forestGreen hover:text-white text-xs font-semibold transition-all duration-300">
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={onOpenSignUp}
                className="px-4 py-2.5 rounded-2xl bg-white border border-forestGreen/15 text-forestGreen hover:border-forestGreen/30 text-xs sm:text-sm font-semibold transition-all">
                Sign Up
              </button>
              <button onClick={onOpenLogin}
                className="px-4 sm:px-5 py-2.5 rounded-2xl bg-forestGreen hover:bg-brandOrange text-white text-xs sm:text-sm font-semibold transition-all duration-300 shadow-sm hover:shadow-orangeGlow">
                Login
              </button>
            </>
          )}

        </div>
      </div>
    </header>
  );
}