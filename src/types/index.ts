export interface Cuisine {
  name: string;
  tag: string;
  dishesCount: string;
  signature: string;
  image: string;
}

export interface YouTubeRecipe {
  id: string;
  title: string;
  channel: string;
  views: string;
  duration: string;
  cuisine: string;
  thumbnail: string;
  videoId?: string;
}

export interface FoodItem {
  id: number;
  name: string;
  restaurant: string;
  cuisine: string;
  price: number;
  rating: number;
  time: string;
  diet: "veg" | "nonveg";
  image: string;
}

export type DietFilter = "all" | "veg" | "nonveg";

export interface AIMoodRec {
  badge: string;
  title: string;
  subtitle: string;
  type: string;
  time: string;
  foodId?: number;
  isRecipe?: boolean;
  image: string;
}

export interface Restaurant {
  name: string;
  monogram: string;
  color: string;
  rating: string;
  reviews: string;
  time: string;
  cuisines: string;
  offer: string;
  banner: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
  image: string;
}

// Ye naya block add karo Window ke liye:
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}