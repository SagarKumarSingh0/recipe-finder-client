import type { Cuisine, YouTubeRecipe, FoodItem, Restaurant } from "../types";

export const globalCuisines: Cuisine[] = [
  { name: "India", tag: "Royal Spices", dishesCount: "3,240+ Dishes", signature: "Butter Chicken & Biryani", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=85" },
  { name: "Italy", tag: "Artisanal Pasta", dishesCount: "2,180+ Dishes", signature: "Truffle Tagliatelle", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=85" },
  { name: "Japan", tag: "Umami Craft", dishesCount: "1,890+ Dishes", signature: "Tonkotsu Ramen & Sushi", image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=85" },
  { name: "Korea", tag: "Seoul Street", dishesCount: "1,420+ Dishes", signature: "Gochujang Bibimbap", image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&q=85" },
  { name: "Mexico", tag: "Fiesta & Smoke", dishesCount: "1,650+ Dishes", signature: "Birria Street Tacos", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=85" },
  { name: "USA", tag: "Classic Grill", dishesCount: "2,120+ Dishes", signature: "Smashed Truffle Burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=85" },
];

export const youtubeRecipes: YouTubeRecipe[] = [
  { 
    id: "y1", 
    title: "Restaurant-Style Murgh Makhani (Butter Chicken) in 25 Mins", 
    channel: "Chef Ranveer Brar", 
    views: "4.2M views • 2 weeks ago", 
    duration: "14:28", 
    cuisine: "India", 
    thumbnail: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=85",
    videoId: "-LueyspwzwM" // Chef Ranveer Brar - Butter Chicken Old Delhi Style [citation:1]
  },
  { 
    id: "y2", 
    title: "Authentic Tokyo Spicy Miso Ramen Broth From Scratch", 
    channel: "Ivan Ramen", 
    views: "2.9M views • 1 month ago", 
    duration: "18:45", 
    cuisine: "Japan", 
    thumbnail: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=85",
    videoId: "PLACEHOLDER_RAMEN" // Iska exact video ID verify nahi ho paya, neeche note padho
  },
  { 
    id: "y3", 
    title: "Handmade Neapolitan Burrata & Basil Margherita Pizza", 
    channel: "Fratelli Ranieri", 
    views: "3.6M views • 3 weeks ago", 
    duration: "12:10", 
    cuisine: "Italy", 
    thumbnail: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=85",
    videoId: "DRr27aP19JA" // Fratelli Ranieri - Neapolitan Pizza (Live) [citation:5]
  },
  { 
    id: "y4", 
    title: "Crispy Korean Gochujang Fried Chicken & Sesame Glaze", 
    channel: "Seoul Table", 
    views: "5.1M views • 5 days ago", 
    duration: "11:04", 
    cuisine: "Korea", 
    thumbnail: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=85",
    videoId: "NdeGbR83xaQ" // Korean Fried Chicken with Gochujang Glaze [citation:4]
  },
];

export const foodItems: FoodItem[] = [
  { id: 101, name: "Hyderabadi Zafrani Dum Biryani", restaurant: "Nizam's Royal Kitchen", cuisine: "India", price: 349, rating: 4.9, time: "25 mins", diet: "nonveg", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=85" },
  { id: 102, name: "Truffle Wild Mushroom Risotto", restaurant: "Osteria Bella Milano", cuisine: "Italy", price: 429, rating: 4.8, time: "30 mins", diet: "veg", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=700&q=85" },
  { id: 103, name: "Charred Paneer Tikka Masala Bowl", restaurant: "Saffron & Tandoor", cuisine: "India", price: 299, rating: 4.7, time: "20 mins", diet: "veg", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=85" },
  { id: 104, name: "Dragon Salmon & Avocado Sushi Roll", restaurant: "Koi Modern Izakaya", cuisine: "Japan", price: 549, rating: 4.9, time: "28 mins", diet: "nonveg", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=700&q=85" },
  { id: 105, name: "Seoul Fire Gochujang Bibimbap", restaurant: "Gangnam Street Grill", cuisine: "Korea", price: 379, rating: 4.8, time: "22 mins", diet: "veg", image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=700&q=85" },
  { id: 106, name: "Chipotle Roasted Bean & Guac Tacos", restaurant: "Casa Verde Taqueria", cuisine: "Mexico", price: 289, rating: 4.7, time: "18 mins", diet: "veg", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=700&q=85" },
  { id: 107, name: "Double Cheddar Caramelized Smash Burger", restaurant: "Brooklyn Craft Burgers", cuisine: "USA", price: 369, rating: 4.8, time: "24 mins", diet: "nonveg", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=85" },
  { id: 108, name: "Burrata & Sun-Dried Tomato Pesto Pizza", restaurant: "Osteria Bella Milano", cuisine: "Italy", price: 459, rating: 4.9, time: "27 mins", diet: "veg", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85" },
];

export const topRestaurants: Restaurant[] = [
  { name: "Saffron & Tandoor", monogram: "ST", color: "bg-brandOrange", rating: "4.9", reviews: "2.4k+", time: "20-25 mins", cuisines: "North Indian • Mughlai • Kebabs", offer: "20% OFF up to ₹120", banner: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=85" },
  { name: "Osteria Bella Milano", monogram: "OB", color: "bg-forestGreen", rating: "4.8", reviews: "1.8k+", time: "25-30 mins", cuisines: "Wood-Fired Pizza • Handmade Pasta", offer: "Free Tiramisu on ₹699+", banner: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=85" },
  { name: "Koi Modern Izakaya", monogram: "KM", color: "bg-emerald-700", rating: "4.9", reviews: "1.5k+", time: "25-32 mins", cuisines: "Japanese • Ramen • Artisan Sushi", offer: "Flat ₹100 OFF", banner: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=85" },
  { name: "Casa Verde Taqueria", monogram: "CV", color: "bg-amber-600", rating: "4.7", reviews: "1.1k+", time: "18-22 mins", cuisines: "Mexican • Street Tacos • Burritos", offer: "Free Guacamole Dip", banner: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=85" },
];

export const aiMoodData: Record<string, import("../types").AIMoodRec[]> = {
  comfort: [
    { badge: "99% Comfort Match", title: "Creamy Dal Makhani & Garlic Naan", subtitle: "Warm, slow-simmered 18-hour black lentils ideal for cozy Sunday evenings.", type: "Order Hot • ₹319", time: "22 mins", foodId: 103, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=85" },
    { badge: "Cook in 20 Mins", title: "One-Pot Creamy Tuscan Garlic Pasta", subtitle: "Watch Chef Sofia's guided recipe with sun-dried tomatoes & parmesan.", type: "Free Recipe Video", time: "20 mins prep", isRecipe: true, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=85" },
    { badge: "Trending Nearby", title: "Warm Belgian Chocolate Lava Soufflé", subtitle: "Paired with Madagascar vanilla bean gelato from La Patisserie.", type: "Order Hot • ₹249", time: "18 mins", foodId: 108, image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=85" },
  ],
  spicy: [
    { badge: "Fiery Pick", title: "Andhra Gongura Chicken & Ghee Rice", subtitle: "Tangy sorrel leaves and fiery Guntur chilies for serious spice lovers.", type: "Order Hot • ₹369", time: "25 mins", foodId: 101, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=85" },
    { badge: "15-Min Wok Recipe", title: "Sichuan Chili Oil Hand-Pulled Noodles", subtitle: "Sizzling aromatic garlic-chili oil poured over bouncy noodles.", type: "Free Recipe Video", time: "15 mins prep", isRecipe: true, image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=85" },
    { badge: "Seoul Street Heat", title: "Tteokbokki Spicy Rice Cakes & Cheese", subtitle: "Chewy cylindrical rice cakes simmered in sweet-hot gochujang.", type: "Order Hot • ₹329", time: "20 mins", foodId: 105, image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?auto=format&fit=crop&w=600&q=85" },
  ],
  quick: [
    { badge: "Lightning 15-Min", title: "Avocado & Halloumi Sourdough Toast", subtitle: "Smashed Hass avocado, chili flakes, and grilled halloumi.", type: "Free Recipe Video", time: "10 mins prep", isRecipe: true, image: "https://images.unsplash.com/photo-1525351484163-752941434268?auto=format&fit=crop&w=600&q=85" },
    { badge: "18-Min Express", title: "Chipotle Roasted Bean & Guac Tacos", subtitle: "Already prepped at Casa Verde Taqueria 1.2 km from your location.", type: "Order Hot • ₹289", time: "18 mins", foodId: 106, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=85" },
    { badge: "12-Min Stir Fry", title: "Teriyaki Glazed Tofu & Broccoli Bowl", subtitle: "High-speed wok toss with toasted sesame seeds and jasmine rice.", type: "Free Recipe Video", time: "12 mins prep", isRecipe: true, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=85" },
  ],
  healthy: [
    { badge: "460 kcal • High Protein", title: "Mediterranean Quinoa & Falafel Power Bowl", subtitle: "Hummus, pickled sumac onions, cucumber, and herbed tahini.", type: "Order Fresh • ₹339", time: "22 mins", foodId: 102, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=85" },
    { badge: "Omega-3 Rich", title: "Poke Salmon & Edamame Brown Rice Bowl", subtitle: "Sushi-grade Atlantic salmon, mango cubes, and ponzu dressing.", type: "Order Fresh • ₹489", time: "25 mins", foodId: 104, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=85" },
    { badge: "Zero Refined Sugar", title: "Matcha Chia & Alphonso Mango Smoothie Bowl", subtitle: "Wholesome breakfast or post-workout antioxidant boost.", type: "Free Recipe Video", time: "8 mins prep", isRecipe: true, image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&q=85" },
  ],
};