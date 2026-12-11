import { useState, useEffect } from "react";
import { Star, Bike, ChevronRight, ArrowRight, Store } from "lucide-react";
import axios from "axios";
import { useToast } from "../../hooks/useToast";

export function Restaurants() {
  const { show } = useToast();
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApproved = async () => {
      try {
        const res = await axios.get("https://recipe-finder-api-mxr9.onrender.com/api/restaurants/approved");
        setRestaurants(res.data);
      } catch (error) {
        console.error("Error fetching restaurants", error);
      } finally {
        setLoading(false);
      }
    };
    fetchApproved();
  }, []);

  // Agar backend se koi restaurant nahi aaya, toh fallback mock data dikhao
  if (loading) return null; 
  if (restaurants.length === 0) {
    return (
      <section id="restaurants-section" className="py-12 lg:py-16 bg-cream/30">
        <div className="max-w-[1400px] mx-auto px-4 text-center">
          <Store size={40} className="mx-auto text-forestGreen/20 mb-4" />
          <h2 className="text-2xl font-bold text-forestGreen">No restaurants available yet</h2>
          <p className="text-mutedText text-sm mt-2">New partners are being verified. Check back soon!</p>
        </div>
      </section>
    );
  }

  return (
    <section id="restaurants-section" className="py-12 lg:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brandOrange">Verified Culinary Partners</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-forestGreen mt-1.5">Top Restaurants Near You</h2>
            <p className="text-sm text-mutedText mt-1.5">Handpicked kitchens renowned for hygiene, authentic ingredients, and lightning-fast delivery.</p>
          </div>
          <a href="#popular-food-section" className="text-xs font-bold text-forestGreen hover:text-brandOrange flex items-center gap-2 transition-colors">
            <span>Explore All Restaurants</span><ArrowRight size={13} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {restaurants.map((r) => (
            <div key={r._id} className="food-card rounded-3xl bg-white border border-forestGreen/10 overflow-hidden shadow-soft hover:shadow-card transition-all flex flex-col">
              <div className="relative h-40 overflow-hidden bg-forestGreen">
                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=85" alt={r.name} className="food-img w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-brandOrange text-white text-[10px] font-bold tracking-wide">New Partner</span>
              </div>
              <div className="p-5 pt-0 relative flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-end justify-between -mt-6 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-forestGreen text-white font-extrabold text-sm flex items-center justify-center border-4 border-white shadow-md">
                      {r.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-cream border border-forestGreen/10 text-xs font-bold text-forestGreen">
                      <Star size={11} className="text-brandOrange" fill="currentColor" /><span>4.5</span>
                    </div>
                  </div>
                  <h3 className="text-base font-extrabold text-forestGreen">{r.name}</h3>
                  <p className="text-xs text-mutedText mt-1">{r.city} • {r.description || "Good Food"}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-forestGreen/10 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-forestGreen"><Bike size={11} className="inline mr-1 text-brandOrange" />25-30 mins</span>
                  <button onClick={() => show(`Viewing menu for ${r.name}`)} className="text-xs font-bold text-brandOrange hover:text-forestGreen transition-colors flex items-center gap-1">
                    <span>View Menu</span><ChevronRight size={10} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
