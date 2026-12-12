import { useState } from "react";
import { ForgotPasswordModal } from "./components/modals/ForgotPasswordModal";
import { AdminDashboard } from "./pages/AdminDashboard";
import { SellerRegisterModal } from "./components/modals/SellerRegisterModal";
import { CheckoutModal } from "./components/modals/CheckoutModal";
import { SignUpModal } from "./components/modals/SignUpModal";
import { AppProvider } from "./context/AppContext";
import { ToastProvider } from "./hooks/useToast";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/home/Hero";
import { Cuisines } from "./components/home/Cuisines";
import { YouTubeRecipes } from "./components/home/YouTubeRecipes";
import { PopularFood } from "./components/home/PopularFood";
import { ChefMate } from "./components/home/ChefMate";
import { Restaurants } from "./components/home/Restaurants";
import { Testimonials } from "./components/home/Testimonials";
import { ChefMateChat } from "./components/floating/ChefMateChat";
import { CartDrawer } from "./components/cart/CartDrawer";
import { VideoModal } from "./components/modals/VideoModal";
import { LoginModal } from "./components/modals/LoginModal";
import { ProfileModal } from "./components/modals/ProfileModal";
import { MyOrdersModal } from "./components/modals/MyOrdersModal"; 
import { SellerDashboard } from "./pages/SellerDashboard"; // <-- Naya Import

type VideoInfo = { title: string; channel: string; views: string; img: string; videoId?: string };
type Tab = "profile" | "address" | "password" | "settings";

export default function App() {
  // ... purane states
  const [cartOpen, setCartOpen] = useState(false);
  const [sellerRegOpen, setSellerRegOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileTab, setProfileTab] = useState<Tab>("profile");
  const [video, setVideo] = useState<VideoInfo | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false); 
  
  // Naya State: Seller Dashboard dikhane ke liye
  const [isSellerMode, setIsSellerMode] = useState(false); 
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Agar Seller Mode on hai, toh sirf Seller Dashboard dikhao
  if (isSellerMode) {
    return (
      <ToastProvider>
        <AppProvider>
          <SellerDashboard />
          {/* Wapas customer view pe jane ke liye button */}
          <button 
            onClick={() => setIsSellerMode(false)} 
            className="fixed top-4 left-4 z-50 bg-forestGreen text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg hover:bg-brandOrange transition-colors"
          >
            ← Back to Customer View
          </button>
        </AppProvider>
      </ToastProvider>
    );
  }
  if (isAdminMode) {
    return (
      <ToastProvider>
        <AppProvider>
          <AdminDashboard />
          <button onClick={() => setIsAdminMode(false)} className="fixed top-4 left-4 z-50 bg-forestGreen text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg hover:bg-brandOrange transition-colors">
            ← Back to Customer View
          </button>
        </AppProvider>
      </ToastProvider>
    );
  }

  return (
    <ToastProvider>
      <AppProvider>
        <Header 
          onOpenCart={() => setCartOpen(true)} 
          onOpenLogin={() => setLoginOpen(true)} 
          onOpenSignUp={() => setSignUpOpen(true)} 
          onOpenProfile={() => { setProfileTab("profile"); setProfileOpen(true); }} 
          onOpenSettings={(tab) => { setProfileTab(tab); setProfileOpen(true); }}
          onOpenOrders={() => setOrdersOpen(true)} 
        />
        
        <Hero onOpenVideo={setVideo} />
        <Cuisines />
        <YouTubeRecipes onOpenVideo={setVideo} />
        <PopularFood />
        <ChefMate onOpenVideo={setVideo} />
        <Restaurants />
        <Testimonials />
        <Footer />

        <ChefMateChat />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={() => setCheckoutOpen(true)} />
        <VideoModal video={video} onClose={() => setVideo(null)} onOrder={() => setCartOpen(true)} />
        <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} onOpenForgot={() => setForgotOpen(true)} />
        <SignUpModal open={signUpOpen} onClose={() => setSignUpOpen(false)} />
        <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
        <ForgotPasswordModal open={forgotOpen} onClose={() => setForgotOpen(false)} />
        <ProfileModal 
          open={profileOpen} 
           onClose={() => setProfileOpen(false)} 
            initialTab={profileTab} 
            onOpenSellerRegister={() => setSellerRegOpen(true)} 
            onOpenAdmin={() => {
              const password = prompt("Enter Admin Password:"); 
              if (password === "singhsagarkumar0@gmail.com") setIsAdminMode(true);
              else alert("Access Denied!");
            }} 
          />
        <MyOrdersModal open={ordersOpen} onClose={() => setOrdersOpen(false)} /> 
        <SellerRegisterModal open={sellerRegOpen} onClose={() => setSellerRegOpen(false)} />
        {/* Seller Dashboard Test Button */}
        
      </AppProvider>
    </ToastProvider>
  );
}
