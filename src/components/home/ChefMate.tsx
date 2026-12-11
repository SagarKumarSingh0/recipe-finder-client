import { Coffee, Flame, Timer, Leaf, Clock, Sparkles } from "lucide-react";
import { aiMoodData, foodItems } from "../../data/mock";
import { useApp } from "../../context/AppContext";
import { useToast } from "../../hooks/useToast";

type Mood = "comfort" | "spicy" | "quick" | "healthy";

const moods: { key: Mood; label: string; icon: typeof Coffee }[] = [
  { key: "comfort", label: "Comfort Food", icon: Coffee },
  { key: "spicy", label: "Spicy & Bold", icon: Flame },
  { key: "quick", label: "Quick 15-Min", icon: Timer },
  { key: "healthy", label: "Healthy Bowl", icon: Leaf },
];

interface Props { 
  onOpenVideo: (v: { title: string; channel: string; views: string; img: string; videoId?: string }) => void 
}

export function ChefMate({ onOpenVideo }: Props) {
  // Context se mood utha rahe hain
  const { recommendationMood, setRecommendationMood, addToCart } = useApp();
  const { show } = useToast();
  
  // AI chat se jo mood aayega, wahi use hoga
  const mood = recommendationMood as Mood;
  const recs = aiMoodData[mood] || aiMoodData.comfort;

  const handleOrder = (foodId?: number) => {
    const item = foodItems.find((f) => f.id === foodId);
    if (!item) return;
    addToCart({ id: item.id, name: item.name, price: item.price, image: item.image });
    show(`Added "${item.name}" to cart`);
  };

  return (
    <section id="chefmate-section" className="py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-[28px] bg-forestGreen text-white p-7 sm:p-10 lg:p-12 shadow-greenGlow relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-brandOrange/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/12">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-brandOrange text-xs font-bold tracking-wide mb-3">
                <Sparkles size={12} /> <span>POWERED BY CHEFMATE AI ENGINE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Recommended by <span className="text-brandOrange">ChefMate AI</span></h2>
              <p className="text-sm text-white/75 mt-2 leading-relaxed">Curated dynamically for your mood. Select a craving mode below or ask ChefMate AI to change it!</p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {moods.map(({ key, label, icon: Icon }) => {
                const active = mood === key;
                return (
                  <button key={key} onClick={() => setRecommendationMood(key)}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-semibold transition-all flex items-center gap-2 ${active ? "bg-brandOrange text-white shadow-orangeGlow" : "bg-white/10 hover:bg-white/20 text-white border border-white/15"}`}>
                    <Icon size={13} /> {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {recs.map((rec, i) => (
              <div key={i} className="rounded-3xl bg-white/10 hover:bg-white/15 border border-white/12 p-5 backdrop-blur-sm transition-all flex flex-col justify-between group">
                <div>
                  <div className="relative h-40 rounded-2xl overflow-hidden mb-4">
                    <img src={rec.image} alt={rec.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-forestGreen/90 text-brandOrange text-[10px] font-bold uppercase tracking-wider border border-white/10">{rec.badge}</span>
                  </div>
                  <h3 className="text-base font-bold text-white leading-snug">{rec.title}</h3>
                  <p className="text-xs text-white/75 mt-1.5 leading-relaxed">{rec.subtitle}</p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-white/70"><Clock size={11} className="inline mr-1 text-brandOrange" />{rec.time}</span>
                  <button
                    onClick={() => rec.isRecipe
                      ? onOpenVideo({ title: rec.title, channel: "ChefMate AI Guided Kitchen", views: "AI Interactive Recipe", img: rec.image, videoId: "8Lt1e0mB7X0" })
                      : handleOrder(rec.foodId)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${rec.isRecipe ? "bg-white text-forestGreen hover:bg-brandOrange hover:text-white" : "bg-brandOrange hover:bg-brandOrangeHover text-white"}`}>
                    {rec.type}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}