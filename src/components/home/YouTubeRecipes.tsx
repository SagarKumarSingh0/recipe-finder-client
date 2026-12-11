import { Play, BadgeCheck, ArrowRight } from "lucide-react";
import { youtubeRecipes } from "../../data/mock";
import { useToast } from "../../hooks/useToast";

// Props mein videoId add karo
interface Props { 
  onOpenVideo: (v: { title: string; channel: string; views: string; img: string; videoId?: string }) => void 
}

export function YouTubeRecipes({ onOpenVideo }: Props) {
  const { show } = useToast();
  return (
    <section id="recipes-section" className="py-16 lg:py-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brandOrange">
              <span>▶</span><span>Free Video Masterclasses</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-forestGreen mt-1.5">Popular YouTube Recipes</h2>
            <p className="text-sm text-mutedText mt-1.5">Step-by-step culinary tutorials from world-renowned creators—click any video to watch.</p>
          </div>
          <button onClick={() => show("Showing top trending cooking masterclasses!")}
            className="self-start md:self-auto px-5 py-2.5 rounded-2xl bg-white border border-forestGreen/15 hover:border-brandOrange text-forestGreen hover:text-brandOrange text-xs font-semibold transition-all shadow-sm flex items-center gap-2">
            <span>Browse All 12,500+ Videos</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {youtubeRecipes.map((v) => (
            <div key={v.id}
              // Yahan videoId pass karo
              onClick={() => onOpenVideo({ 
                title: v.title, 
                channel: v.channel, 
                views: v.views, 
                img: v.thumbnail,
                videoId: v.videoId 
              })}
              className="food-card cursor-pointer rounded-3xl bg-white border border-forestGreen/10 overflow-hidden shadow-soft hover:shadow-card transition-all group flex flex-col">
              <div className="relative aspect-video overflow-hidden bg-forestGreen">
                <img src={v.thumbnail} alt={v.title} className="food-img w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-brandOrange text-white flex items-center justify-center shadow-orangeGlow transform group-hover:scale-110 transition-transform">
                    <Play size={16} className="ml-0.5" />
                  </div>
                </div>
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-forestGreen/90 text-white text-[10px] font-bold uppercase tracking-wider">{v.cuisine}</span>
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/80 text-white text-[11px] font-semibold">{v.duration}</span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <h3 className="text-sm sm:text-[15px] font-bold text-forestGreen group-hover:text-brandOrange transition-colors line-clamp-2 leading-snug">{v.title}</h3>
                <div className="mt-4 pt-3 border-t border-forestGreen/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-charcoal">
                    <span>{v.channel}</span>
                    <BadgeCheck size={11} className="text-brandOrange" />
                  </div>
                  <span className="text-[11px] text-mutedText">{v.views.split("•")[0]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}