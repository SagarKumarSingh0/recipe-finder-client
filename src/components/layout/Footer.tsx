import { Globe, Video, MessageCircle, Users, Apple, Play } from "lucide-react";
import { useToast } from "../../hooks/useToast";

export function Footer() {
  const { show } = useToast();
  return (
    <footer id="footer-support" className="bg-forestGreen text-white pt-16 pb-10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-brandOrange flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" fill="white" stroke="white" strokeWidth="1.2" />
                </svg>
              </div>
              <span className="text-2xl font-extrabold tracking-tight">Recipe<span className="text-brandOrange">Finder</span></span>
            </div>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-sm">
              Bridging global culinary inspiration and instant restaurant delivery. Discover authentic recipes, watch free chef masterclasses, and order hot meals in minutes.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[Globe, Video, MessageCircle, Users].map((Icon, i) => (
  <a key={i} href="#home" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-brandOrange flex items-center justify-center transition-colors">
    <Icon size={14} />
  </a>
))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brandOrange">Explore</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              <li><a href="#cuisines-section" className="hover:text-white">Global Cuisines</a></li>
              <li><a href="#recipes-section" className="hover:text-white">YouTube Masterclasses</a></li>
              <li><a href="#popular-food-section" className="hover:text-white">Order Near You</a></li>
              <li><a href="#chefmate-section" className="hover:text-white">ChefMate AI Concierge</a></li>
              <li><a href="#restaurants-section" className="hover:text-white">Top Rated Kitchens</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brandOrange">Partner With Us</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              <li><a href="#home" onClick={() => show("Restaurant Partner Portal opened!")} className="hover:text-white">List Your Restaurant</a></li>
              <li><a href="#home" onClick={() => show("Creator Program applications are open!")} className="hover:text-white">Recipe Creator Network</a></li>
              <li><a href="#home" className="hover:text-white">Cloud Kitchen Solutions</a></li>
              <li><a href="#home" className="hover:text-white">Delivery Fleet Careers</a></li>
              <li><a href="#home" className="hover:text-white">Corporate Meal Plans</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brandOrange">Get the Mobile App</h4>
            <p className="text-xs text-white/70">Sync your saved recipes and live delivery tracking across devices.</p>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <button onClick={() => show("Redirecting to App Store...")} className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 transition-all text-left">
                <Apple size={20} />
                <div><p className="text-[10px] uppercase text-white/70 leading-none">Download on the</p><p className="text-xs font-bold mt-0.5">App Store</p></div>
              </button>
              <button onClick={() => show("Redirecting to Play Store...")} className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 transition-all text-left">
                <Play size={16} className="text-brandOrange" />
                <div><p className="text-[10px] uppercase text-white/70 leading-none">Get it on</p><p className="text-xs font-bold mt-0.5">Google Play</p></div>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© 2026 Recipe Finder Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {["Privacy Policy", "Terms of Service", "FSSAI Hygiene Standards", "24/7 Help Center"].map((l) => (
              <a key={l} href="#home" className="hover:text-white">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}