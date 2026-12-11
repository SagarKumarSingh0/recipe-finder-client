import { X, Bookmark } from "lucide-react";
import { useToast } from "../../hooks/useToast";

interface VideoInfo { 
  title: string; 
  channel: string; 
  views: string; 
  img: string;
  videoId?: string; 
}

export function VideoModal({ video, onClose, onOrder }: { video: VideoInfo | null; onClose: () => void; onOrder: () => void }) {
  const { show } = useToast();
  
  if (!video) return null;

  // Agar ID nahi hai, toh ye error screen dikhega, gaana nahi chalega
  if (!video.videoId) {
    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center">
          <h3 className="text-lg font-bold text-forestGreen mb-2">Video Not Available</h3>
          <p className="text-sm text-mutedText">Sorry, the recipe video for this dish is not available right now.</p>
          <button onClick={onClose} className="mt-4 w-full py-2.5 rounded-xl bg-brandOrange text-white font-bold">Close</button>
        </div>
      </div>
    );
  }

  const vidId = video.videoId; 

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-forestGreen/15">
        
        {/* REAL YOUTUBE EMBED PLAYER */}
        <div className="relative aspect-video bg-black">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${vidId}?autoplay=1&rel=0&origin=http://localhost:5173`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
          <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-rose-500 text-white flex items-center justify-center transition-colors z-10">
            <X size={20} />
          </button>
        </div>

        {/* Video Details & Actions */}
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-cream">
          <div>
            <h3 className="text-lg font-extrabold text-forestGreen">{video.title}</h3>
            <p className="text-sm font-bold text-forestGreen mt-1">{video.channel}</p>
            <p className="text-xs text-mutedText">{video.views} • Full Ingredient List Included</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button onClick={() => show("Recipe saved to your Wishlist!")}
              className="px-4 py-2.5 rounded-xl bg-white border border-forestGreen/15 text-forestGreen text-xs font-semibold hover:border-brandOrange flex items-center gap-1.5 transition-colors">
              <Bookmark size={14} /> Save Recipe
            </button>
            <button onClick={() => { onClose(); onOrder(); }}
              className="px-4 py-2.5 rounded-xl bg-forestGreen text-white text-xs font-semibold hover:bg-brandOrange transition-colors">
              Order Ingredients
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}