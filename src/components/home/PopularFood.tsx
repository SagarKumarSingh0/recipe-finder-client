import { motion } from "framer-motion";
import { Clock, Heart, Star, Plus, Loader2, Search } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useApp } from "../../context/AppContext";
import { useToast } from "../../hooks/useToast";
import type { FoodItem, DietFilter } from "../../types";

export function PopularFood() {
  const { selectedCuisine, selectedDiet, searchQuery, setSelectedDiet, wishlist, toggleWishlist, addToCart, setSearchQuery } = useApp();
  const { show } = useToast();
  
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await axios.get("https://recipe-finder-api-mxr9.onrender.com/api/foods");
        setFoods(response.data);
      } catch (error) {
        console.error("Error fetching foods:", error);
        show("Failed to load foods from server.");
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, [show]);

  const q = searchQuery.toLowerCase().trim();
  const filtered = foods.filter((item) => {
    const matchCuisine = selectedCuisine === "All" || item.cuisine === selectedCuisine;
    const matchDiet = selectedDiet === "all" || item.diet === selectedDiet;
    const matchSearch = !q || item.name.toLowerCase().includes(q) || item.cuisine.toLowerCase().includes(q) || item.restaurant.toLowerCase().includes(q);
    return matchCuisine && matchDiet && matchSearch;
  });

  // Search bar mein Enter dabane par YouTube khulega
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const query = e.currentTarget.value;
      if (query.trim()) {
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query + " recipe")}`, "_blank");
      }
    }
  };

  return (
    <section id="popular-food-section" className="py-16 lg:py-20 bg-creamDark/60 border-y border-forestGreen/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brandOrange">Fresh & Hot Delivery</span>
            <div className="flex flex-wrap items-center gap-3 mt-1.5">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-forestGreen">Popular Food Near You</h2>
              {selectedCuisine !== "All" && (
                <span className="px-3 py-1 rounded-full bg-brandOrange text-white text-xs font-semibold">{selectedCuisine}</span>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {([["all", "All Dishes"], ["veg", "Pure Veg"], ["nonveg", "Non-Veg"]] as const).map(([val, label]) => (
              <button key={val} onClick={() => setSelectedDiet(val as DietFilter)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${selectedDiet === val ? "bg-forestGreen text-white" : "bg-white text-forestGreen border border-forestGreen/15 hover:border-forestGreen"}`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Search Bar for Video */}
        <div className="mb-8 bg-white p-3 rounded-2xl border border-forestGreen/10 flex items-center shadow-sm max-w-lg">
          <Search size={18} className="text-mutedText ml-2" />
          <input 
            type="text" 
            placeholder="Search any food video... (Press Enter)"
            onKeyDown={handleSearchKeyDown}
            className="flex-1 px-3 py-1.5 text-sm focus:outline-none bg-transparent"
          />
          <button 
            onClick={() => {
              const input = document.querySelector('input[placeholder*="Search any food video"]') as HTMLInputElement;
              if (input && input.value.trim()) {
                window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(input.value + " recipe")}`, "_blank");
              }
            }}
            className="bg-brandOrange text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-brandOrangeHover transition-colors">
            Search Video
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 text-brandOrange animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-14 text-center bg-white rounded-3xl border border-forestGreen/10">
            <h3 className="text-lg font-bold text-forestGreen">No dishes match this filter</h3>
            <button onClick={() => setSelectedDiet("all")} className="mt-4 px-5 py-2.5 rounded-xl bg-brandOrange text-white text-xs font-semibold">Reset</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((item, index) => {
              const isWished = wishlist.has(item.id);
              return (
                <motion.div 
                  key={item.id} 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="food-card rounded-3xl bg-white border border-forestGreen/10 overflow-hidden shadow-soft hover:shadow-card transition-all flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={item.image} alt={item.name} className="food-img w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-xl bg-white/95 text-[11px] font-bold text-forestGreen shadow-sm flex items-center gap-1.5">
                        <Clock size={11} className="text-brandOrange" /> {item.time}
                      </span>
                      <button onClick={() => { toggleWishlist(item.id); show(`${isWished ? "Removed" : "Saved"} ${item.name}`); }}
                        className={`w-9 h-9 rounded-xl bg-white/95 hover:bg-white flex items-center justify-center shadow-sm transition-transform active:scale-90 ${isWished ? "text-rose-500" : "text-forestGreen"}`}>
                        <Heart size={14} fill={isWished ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-xl bg-forestGreen text-white text-xs font-bold flex items-center gap-1 shadow-md">
                      <span>{item.rating}</span><Star size={10} className="text-brandOrange" fill="currentColor" />
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-semibold text-brandOrange uppercase tracking-wider truncate">{item.cuisine} • {item.restaurant}</span>
                      </div>
                      <h3 className="text-base font-bold text-forestGreen leading-snug line-clamp-1">{item.name}</h3>
                    </div>
                    <div className="mt-4 pt-3.5 border-t border-forestGreen/10 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] text-mutedText block leading-none">Price</span>
                        <span className="text-lg font-extrabold text-forestGreen">₹{item.price}</span>
                      </div>
                      <button onClick={() => { addToCart({ id: item.id, name: item.name, price: item.price, image: item.image }); show(`Added "${item.name}" to cart`); }}
                        className="px-4 py-2.5 rounded-2xl bg-brandOrange hover:bg-brandOrangeHover text-white text-xs font-bold shadow-sm hover:shadow-orangeGlow transition-all flex items-center gap-1.5 active:scale-95">
                        <Plus size={12} /> Add
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}