import { Search, Mic, UtensilsCrossed, ShoppingBag, Zap, Sparkles, Play } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useToast } from "../../hooks/useToast";
import { useState } from "react";

// Props mein videoId add karo
interface Props { 
  onOpenVideo: (v: { title: string; channel: string; views: string; img: string; videoId?: string }) => void 
}

export function Hero({ onOpenVideo }: Props) {
  const { setSearchQuery } = useApp();
  const { show } = useToast();
  const [isListening, setIsListening] = useState(false);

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
      show(`Voice matched: "${speechResult}"`);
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

  const quick = (term: string) => {
    setSearchQuery(term);
    document.getElementById("popular-food-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative hero-pattern pt-8 pb-16 lg:pt-12 lg:pb-24 overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brandOrange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-0 w-[440px] h-[440px] bg-forestGreen/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 z-10">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-forestGreen/10 shadow-soft">
              <span className="w-2 h-2 rounded-full bg-brandOrange animate-ping" />
              <span className="text-xs font-semibold text-forestGreen tracking-wide">#1 Global Culinary Discovery & Delivery Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-forestGreen leading-[1.13] tracking-tight">
              Discover Food. <br />
              Explore the World. <br />
              <span className="text-brandOrange relative inline-block">
                Taste Something Amazing.
                <svg className="w-full h-3 -mt-1 text-brandOrange/30" viewBox="0 0 300 12" fill="none">
                  <path d="M2 9C75 3 225 3 298 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-base sm:text-[17px] text-mutedText leading-relaxed max-w-xl">
              Explore global cuisines, watch free cooking recipes and order delicious food from restaurants.
            </p>

            <div className="bg-white p-2.5 rounded-3xl shadow-card border border-forestGreen/10 max-w-2xl">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-cream text-forestGreen text-xs font-semibold shrink-0 border border-forestGreen/5">
                  <span className="text-brandOrange">📍</span>
                  <span>Bengaluru, IN</span>
                </div>
                <div className="flex items-center flex-1 px-3 py-1.5">
                  <Search className="text-mutedText mr-3" size={14} />
                  <input
                    type="text"
                    placeholder="Search Butter Chicken, Ramen, Tacos, or Chef Recipes..."
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-sm text-charcoal placeholder-mutedText/70 focus:outline-none bg-transparent"
                  />
                  
                  <button
                    type="button"
                    onClick={startVoiceSearch}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ml-2 shrink-0 ${isListening ? 'bg-rose-500 text-white animate-pulse' : 'bg-brandOrange/10 hover:bg-brandOrange text-brandOrange hover:text-white'}`}>
                    <Mic size={14} />
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-2.5 mt-2 border-t border-forestGreen/5 px-2 text-[11px] font-medium text-mutedText">
                <span className="text-forestGreen font-semibold">Trending:</span>
                {["Hyderabadi Biryani", "Tonkotsu Ramen", "Truffle Pasta", "Bibimbap"].map((t) => (
                  <button key={t} onClick={() => quick(t.split(" ")[1] ?? t)}
                    className="px-2.5 py-1 rounded-full bg-cream hover:bg-brandOrange hover:text-white transition-colors">{t}</button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a href="#recipes-section" className="px-7 py-4 rounded-2xl bg-brandOrange hover:bg-brandOrangeHover text-white font-semibold text-sm sm:text-[15px] shadow-orangeGlow flex items-center gap-2.5 transition-all hover:-translate-y-0.5">
                <UtensilsCrossed size={16} /> Explore Recipes
              </a>
              <a href="#popular-food-section" className="px-7 py-4 rounded-2xl bg-forestGreen hover:bg-forestLight text-white font-semibold text-sm sm:text-[15px] shadow-greenGlow flex items-center gap-2.5 transition-all hover:-translate-y-0.5">
                <ShoppingBag size={16} /> Order Food
              </a>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-8 border-t border-forestGreen/10 max-w-lg">
              <div><p className="text-2xl font-extrabold text-forestGreen">12,500+</p><p className="text-xs text-mutedText font-medium">Global Chef Recipes</p></div>
              <div className="h-8 w-px bg-forestGreen/10" />
              <div><p className="text-2xl font-extrabold text-forestGreen">3,400+</p><p className="text-xs text-mutedText font-medium">Partner Kitchens</p></div>
              <div className="h-8 w-px bg-forestGreen/10" />
              <div>
                <div className="flex items-center gap-1 text-2xl font-extrabold text-forestGreen">4.9 <span className="text-brandOrange text-base">★</span></div>
                <p className="text-xs text-mutedText font-medium">Foodie Rating</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-8 relative rounded-3xl overflow-hidden shadow-card border-4 border-white group">
                <img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=950&q=85"
                  alt="Signature" className="w-full h-[430px] sm:h-[470px] object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-forestGreen/85 via-forestGreen/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white flex items-end justify-between gap-3">
                  <div>
                    <span className="px-2.5 py-1 rounded-lg bg-brandOrange text-[11px] font-bold uppercase tracking-wider">Chef's Table</span>
                    <h3 className="text-lg sm:text-xl font-bold mt-1.5">Smoked Herb Glazed Platter</h3>
                    <p className="text-xs text-white/80">Watch 4K Recipe or Order in 25 mins • ₹549</p>
                  </div>
                  {/* Yahan videoId pass kiya hai */}
                  <button
                    onClick={() => onOpenVideo({ 
                      title: "Smoked Herb Glazed Platter — Masterclass", 
                      channel: "Chef Ranveer & Co.", 
                      views: "1.8M views", 
                      img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85",
                      videoId: "8VY0RnxaZJc" 
                    })}
                    className="w-11 h-11 rounded-2xl bg-white text-brandOrange hover:bg-brandOrange hover:text-white flex items-center justify-center shadow-lg transition-colors shrink-0">
                    <Play size={16} className="ml-0.5" />
                  </button>
                </div>
              </div>

              <div className="col-span-4 space-y-4">
                {[
                  { img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=85", city: "Tokyo", name: "Spicy Miso Ramen" },
                  { img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=85", city: "Naples", name: "Burrata Margherita" },
                ].map((s, i) => (
                  <div key={i} className="relative rounded-3xl overflow-hidden shadow-card border-4 border-white h-[215px] group">
                    <img src={s.img} alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-[11px] font-semibold text-brandOrange">{s.city}</p>
                      <p className="text-xs font-bold truncate">{s.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-card border border-forestGreen/10 absolute -top-4 right-6 animate-float">
              <div className="w-10 h-10 rounded-xl bg-brandOrange/15 text-brandOrange flex items-center justify-center"><Zap size={16} /></div>
              <div>
                <p className="text-xs font-bold text-forestGreen">22 Mins Express</p>
                <p className="text-[11px] text-mutedText">Hot from local kitchens</p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 bg-forestGreen text-white px-4 py-3 rounded-2xl shadow-greenGlow absolute -bottom-5 left-6 animate-float-delayed">
              <div className="w-9 h-9 rounded-xl bg-brandOrange flex items-center justify-center"><Sparkles size={14} /></div>
              <div>
                <p className="text-xs font-bold">ChefMate AI Ready</p>
                <p className="text-[11px] text-white/75">98% Taste Match for Tonight</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}