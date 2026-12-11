import { createContext, useContext, useState, type ReactNode, useCallback } from "react";
import { Check } from "lucide-react";

interface ToastCtx { show: (msg: string) => void }
const Ctx = createContext<ToastCtx>({ show: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const show = useCallback((m: string) => {
    setMsg(m);
    setTimeout(() => setMsg(null), 3000);
  }, []);

  return (
    <Ctx.Provider value={{ show }}>
      {children}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] transition-all duration-300 ${msg ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
        <div className="bg-forestGreen text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/15 flex items-center gap-3 text-sm font-medium">
          <span className="w-6 h-6 rounded-full bg-brandOrange flex items-center justify-center"><Check size={14} /></span>
          {msg}
        </div>
      </div>
    </Ctx.Provider>
  );
}
export const useToast = () => useContext(Ctx);
