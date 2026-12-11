import { createContext, useContext, useState, type ReactNode } from "react";
import type { CartItem, DietFilter } from "../types";

interface AppCtx {
  cart: CartItem[];
  wishlist: Set<number>;
  selectedCuisine: string;
  selectedDiet: DietFilter;
  searchQuery: string;
  
  // User Details
  isLoggedIn: boolean;
  userName: string;
  userEmail: string;
  userPhone: string;
  userAddress: string;
  userPassword: string;
  
  // AI Recommendation
  recommendationMood: string;
  setRecommendationMood: (m: string) => void;
  
  setIsLoggedIn: (val: boolean) => void;
  setUserName: (name: string) => void;
  setUserEmail: (email: string) => void;
  setUserPhone: (phone: string) => void;
  setUserAddress: (address: string) => void;
  setUserPassword: (pass: string) => void;

  setSelectedCuisine: (c: string) => void;
  setSelectedDiet: (d: DietFilter) => void;
  setSearchQuery: (q: string) => void;
  addToCart: (item: Omit<CartItem, "qty">) => void;
  updateQty: (id: number, delta: number) => void;
  toggleWishlist: (id: number) => void;
  clearCart: () => void;
}

const Ctx = createContext<AppCtx>({} as AppCtx);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userAddress, setUserAddress] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const [recommendationMood, setRecommendationMood] = useState("comfort"); // <-- Naya State

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [selectedDiet, setSelectedDiet] = useState<DietFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const addToCart = (item: Omit<CartItem, "qty">) => {
    setCart((prev) => {
      const found = prev.find((c) => c.id === item.id);
      if (found) return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const clearCart = () => setCart([]);

  return (
    <Ctx.Provider value={{
      cart, wishlist, selectedCuisine, selectedDiet, searchQuery,
      setSelectedCuisine, setSelectedDiet, setSearchQuery,
      addToCart, updateQty, toggleWishlist, clearCart,
      isLoggedIn, setIsLoggedIn,
      userName, setUserName,
      userEmail, setUserEmail,
      userPhone, setUserPhone,
      userAddress, setUserAddress,
      userPassword, setUserPassword,
      recommendationMood, setRecommendationMood // <-- Ye pass karo
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const useApp = () => useContext(Ctx);