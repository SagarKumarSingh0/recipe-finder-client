import { useState, useRef, useEffect } from "react";
import { X, Send, Bot, Sparkles, Loader2 } from "lucide-react"; // <-- Loader2 add kiya
import axios from "axios"; // <-- Axios import kiya
import { useApp } from "../../context/AppContext";

interface Msg { from: "user" | "bot"; text: string }

export function ChefMateChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false); // <-- Loading state add ki
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Namaste! 👋 I am ChefMate AI. Ask me anything about food, recipes, or cooking!" },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  
  const { setRecommendationMood } = useApp();

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    
    setMsgs((m) => [...m, { from: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      // Backend API call (Real AI)
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/ai/chat`, { message: text });
      const reply = res.data.reply;
      
      setMsgs((m) => [...m, { from: "bot", text: reply }]);

      // Smart Recommendation logic (Frontend)
      const lower = text.toLowerCase();
      if (lower.includes("veg") || lower.includes("paneer")) {
        setRecommendationMood("healthy");
        document.getElementById("chefmate-section")?.scrollIntoView({ behavior: "smooth" });
      } else if (lower.includes("spicy") || lower.includes("hot")) {
        setRecommendationMood("spicy");
        document.getElementById("chefmate-section")?.scrollIntoView({ behavior: "smooth" });
      } else if (lower.includes("quick") || lower.includes("fast")) {
        setRecommendationMood("quick");
        document.getElementById("chefmate-section")?.scrollIntoView({ behavior: "smooth" });
      }

    } catch (error) {
      setMsgs((m) => [...m, { from: "bot", text: "Oops! My kitchen is a bit busy. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-[340px] sm:w-[370px] rounded-3xl bg-white border border-forestGreen/15 shadow-2xl overflow-hidden flex flex-col">
          <div className="bg-forestGreen text-white px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-brandOrange flex items-center justify-center"><Bot size={16} /></div>
              <div>
                <h4 className="text-sm font-bold leading-none">ChefMate AI</h4>
                <span className="text-[11px] text-emerald-300 flex items-center gap-1 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Online • AI Powered
                </span>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"><X size={12} /></button>
          </div>

          <div className="p-4 h-72 overflow-y-auto space-y-3 bg-cream/70 text-xs">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "user"
                ? "bg-brandOrange text-white p-3 rounded-2xl rounded-tr-sm ml-8 shadow-sm"
                : "bg-white p-3.5 rounded-2xl rounded-tl-sm border border-forestGreen/10 text-charcoal shadow-sm leading-relaxed"}>
                {m.from === "bot" && <span className="font-bold text-forestGreen block mb-1">ChefMate AI:</span>}
                {m.text}
              </div>
            ))}
            {loading && (
              <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm border border-forestGreen/10 text-charcoal shadow-sm flex items-center gap-2 w-fit">
                <Loader2 size={14} className="animate-spin text-brandOrange" /> Thinking...
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="px-4 py-2 bg-white border-t border-forestGreen/5 flex gap-1.5 overflow-x-auto">
            {["Suggest dinner under ₹300", "How to cook perfect rice?", "Substitute for eggs"].map((q) => (
              <button key={q} onClick={() => send(q)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-cream hover:bg-brandOrange hover:text-white text-[11px] font-medium text-forestGreen transition-colors">{q}</button>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="p-3 bg-white border-t border-forestGreen/10 flex items-center gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything about food..."
              className="flex-1 bg-cream px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-brandOrange" />
            <button type="submit" disabled={loading} className="w-9 h-9 rounded-xl bg-brandOrange hover:bg-brandOrangeHover text-white flex items-center justify-center shrink-0 disabled:opacity-50">
              <Send size={12} />
            </button>
          </form>
        </div>
      )}

      <button onClick={() => setOpen(!open)}
        className="group flex items-center gap-3 pl-4 pr-5 py-3.5 rounded-full bg-forestGreen hover:bg-brandOrange text-white shadow-2xl border-2 border-white/20 transition-all duration-300 hover:scale-105">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brandOrange group-hover:bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-brandOrange group-hover:bg-white" />
        </span>
        <span className="text-xs sm:text-sm font-bold tracking-wide">ChefMate AI</span>
        <Sparkles size={14} className="text-brandOrange group-hover:text-white" />
      </button>
    </div>
  );
}