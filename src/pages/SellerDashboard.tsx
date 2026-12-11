import { useState } from "react";
import axios from "axios";
import { Store, Plus, Package, LogOut, Image as ImageIcon } from "lucide-react";
import { useToast } from "../hooks/useToast";

export function SellerDashboard() {
  const [activeTab, setActiveTab] = useState<"orders" | "menu">("menu");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { show } = useToast();

  // Demo menu data (backend se connect karne ke baad isko replace karenge)
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: "Chicken Biryani", price: 349, available: true },
    { id: 2, name: "Paneer Butter Masala", price: 299, available: true }
  ]);

    const handleAddFood = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const price = Number((form.elements.namedItem("price") as HTMLInputElement).value);

    try {
      // Backend ko data bhejo
      await axios.post("https://recipe-finder-api-mxr9.onrender.com/api/foods/add", {
        name,
        price,
        description: "Delicious dish from our kitchen",
        category: "General",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c", // Abhi ke liye default image
        restaurantId: "65a1b2c3d4e5f6a7b8c9d0e1", // Demo Restaurant ID (MongoDB ObjectId format)
        isVeg: true
      });

      // Agar backend success ho gaya, toh UI update karo
      const newItem = {
        id: Date.now(),
        name,
        price,
        available: true
      };
      setMenuItems([...menuItems, newItem]);
      setIsAddModalOpen(false);
      show("Food item added successfully to database!");
    } catch (error) {
      console.error(error);
      show("Failed to add food. Check backend server.");
    }
  };
  return (
    <div className="min-h-screen bg-cream p-6 sm:p-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-3xl shadow-sm border border-forestGreen/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-forestGreen text-white rounded-2xl flex items-center justify-center">
              <Store size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-forestGreen">Restaurant Dashboard</h1>
              <p className="text-xs text-mutedText">Manage your menu and orders</p>
            </div>
          </div>
          <button onClick={() => show("Logged out")} className="flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 rounded-xl font-semibold text-sm hover:bg-rose-100 transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button onClick={() => setActiveTab("orders")} className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === "orders" ? "bg-forestGreen text-white shadow-md" : "bg-white text-forestGreen border border-forestGreen/10"}`}>Live Orders</button>
          <button onClick={() => setActiveTab("menu")} className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === "menu" ? "bg-forestGreen text-white shadow-md" : "bg-white text-forestGreen border border-forestGreen/10"}`}>Manage Menu</button>
        </div>

        {/* Menu Content */}
        {activeTab === "menu" && (
          <div>
            <div className="flex justify-end mb-4">
              <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2 bg-brandOrange text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md hover:bg-brandOrangeHover transition-colors">
                <Plus size={16} /> Add New Dish
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-2xl border border-forestGreen/10 flex gap-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center text-mutedText">
                    <ImageIcon size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-forestGreen">{item.name}</h4>
                    <p className="text-sm text-brandOrange font-bold mt-1">₹{item.price}</p>
                    <div className="flex gap-2 mt-2">
                      <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-md font-bold">Available</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "orders" && (
          <div className="text-center py-20 bg-white rounded-3xl border border-forestGreen/10">
            <Package size={40} className="mx-auto text-mutedText mb-3" />
            <h3 className="text-lg font-bold text-forestGreen">No live orders yet</h3>
            <p className="text-xs text-mutedText mt-1">When customers order, it will appear here.</p>
          </div>
        )}

        {/* Add Food Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setIsAddModalOpen(false)}>
            <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
              <h3 className="text-xl font-bold text-forestGreen mb-4">Add New Dish</h3>
              <form onSubmit={handleAddFood} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-forestGreen mb-1">Dish Name</label>
                  <input type="text" name="name" required className="w-full px-4 py-2.5 rounded-xl bg-cream border border-forestGreen/10 text-sm focus:outline-none focus:border-brandOrange" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-forestGreen mb-1">Price (₹)</label>
                  <input type="number" name="price" required className="w-full px-4 py-2.5 rounded-xl bg-cream border border-forestGreen/10 text-sm focus:outline-none focus:border-brandOrange" />
                </div>
                <button type="submit" className="w-full py-3 rounded-xl bg-brandOrange text-white font-bold text-sm hover:bg-brandOrangeHover transition-colors">
                  Save Dish
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}