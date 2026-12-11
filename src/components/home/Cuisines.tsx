import { ArrowRight } from "lucide-react";
import { globalCuisines } from "../../data/mock";
import { useApp } from "../../context/AppContext";
import { useToast } from "../../hooks/useToast";

export function Cuisines() {
  const { selectedCuisine, setSelectedCuisine } = useApp();
  const { show } = useToast();

  const select = (name: string) => {
    setSelectedCuisine(name);
    if (name !== "All") {
      show(`Showing ${name} dishes & flavors`);
      document.getElementById("popular-food-section")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="cuisines-section" className="py-16 lg:py-20 bg-white/65 border-y border-forestGreen/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brandOrange">Culinary Passport</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-forestGreen mt-1.5">Explore Global Cuisines</h2>
            <p className="text-sm text-mutedText mt-1.5">Click any country card to filter popular dishes and authentic chef recipes below.</p>
          </div>
          <button onClick={() => select("All")}
            className="px-4 py-2 rounded-xl bg-forestGreen text-white text-xs font-semibold shadow-sm hover:bg-brandOrange transition-colors self-start md:self-auto">
            All Cuisines ({globalCuisines.length})
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {globalCuisines.map((c) => {
            const active = selectedCuisine === c.name;
            return (
              <div key={c.name} onClick={() => select(c.name)}
                className={`food-card cursor-pointer rounded-3xl overflow-hidden bg-white border-2 transition-all duration-300 shadow-soft hover:shadow-card group ${active ? "border-brandOrange ring-4 ring-brandOrange/15 -translate-y-1" : "border-transparent hover:border-forestGreen/20"}`}>
                <div className="relative h-44 overflow-hidden">
                  <img src={c.image} alt={c.name} className="food-img w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forestGreen/85 via-forestGreen/20 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-bold text-forestGreen">{c.tag}</span>
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                    <h3 className="text-lg font-extrabold leading-tight">{c.name}</h3>
                    <p className="text-[11px] text-white/80 mt-0.5">{c.dishesCount}</p>
                  </div>
                </div>
                <div className="px-4 py-3 bg-white flex items-center justify-between text-xs">
                  <span className="text-mutedText font-medium truncate pr-2">{c.signature}</span>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${active ? "bg-brandOrange text-white" : "bg-cream text-forestGreen group-hover:bg-brandOrange group-hover:text-white"}`}>
                    <ArrowRight size={10} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}