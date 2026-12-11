import { Star } from "lucide-react";

const testimonials = [
  { text: "Recipe Finder is genius! Last Friday I watched a 10-minute Korean Gochujang noodle video, and when I realized I was out of sesame oil, I ordered the exact restaurant version in two clicks.", name: "Ananya Nair", role: "Product Designer • Bengaluru", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80", tag: "Verified Order", tagColor: "bg-forestGreen/10 text-forestGreen" },
  { text: "ChefMate AI nailed my monsoon craving in Mumbai—suggested smoky Tandoori Momos and Masala Chai from a hidden gem 1.5 km away. Arrived piping hot in 22 minutes flat!", name: "Rohan Deshmukh", role: "Startup Founder • Mumbai", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80", tag: "ChefMate AI Fan", tagColor: "bg-brandOrange/15 text-brandOrange" },
  { text: "Finally a food platform that doesn't feel cluttered. The global cuisine explorer helped me host an authentic Mexican taco night in Delhi using curated YouTube chef tutorials.", name: "Meera Kapoor", role: "Food Stylist • New Delhi", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80", tag: "Home Chef", tagColor: "bg-forestGreen/10 text-forestGreen" },
];

export function Testimonials() {
  return (
    <section className="py-16 lg:py-20 bg-white/75 border-t border-forestGreen/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-brandOrange">Loved Across India</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-forestGreen mt-1.5">What Food Lovers Say</h2>
          <p className="text-sm text-mutedText mt-2">From home cooks mastering Japanese ramen to busy professionals ordering hot biryani in 20 minutes.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-cream p-7 rounded-3xl border border-forestGreen/10 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-brandOrange">
                    {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${t.tagColor}`}>{t.tag}</span>
                </div>
                <p className="text-sm text-charcoal leading-relaxed italic">"{t.text}"</p>
              </div>
              <div className="flex items-center gap-3.5 mt-6 pt-5 border-t border-forestGreen/10">
                <img src={t.img} alt={t.name} className="w-11 h-11 rounded-2xl object-cover" />
                <div>
                  <h4 className="text-sm font-bold text-forestGreen">{t.name}</h4>
                  <p className="text-xs text-mutedText">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}