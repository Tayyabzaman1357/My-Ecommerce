import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import { ShoppingBag, LogOut, User, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from './context/CartContext';
import { useAuth } from './context/AuthContext'; 
import ProductCard from './components/ProductCard';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Login from './pages/Login'; 
import Register from './pages/Register';
import Shipping from './pages/Shipping';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';

const HomeScreen = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  // OLX Style Premium Slider Data
  const carouselSlides = [
    {
      title: "Upgrade Your Tech Lifestyle.",
      subtitle: "Get up to 40% off on premium mechanical keyboards and accessories.",
      badge: "Limited Time Offer 🔥",
      gradient: "from-indigo-600 via-purple-600 to-pink-600",
      linkText: "Shop Keyboards"
    },
    {
      title: "Next-Gen Audio Experience.",
      subtitle: "Immerse yourself with premium noise-canceling headphones & buds.",
      badge: "New Arrivals ⚡",
      gradient: "from-cyan-600 via-blue-600 to-indigo-700",
      linkText: "Explore Audio"
    },
    {
      title: "Ultimate Gaming Setup.",
      subtitle: "Level up your performance with high-precision wireless mice.",
      badge: "Gamers Choice 🎮",
      gradient: "from-emerald-600 via-teal-600 to-indigo-700",
      linkText: "View Gear"
    }
  ];

  // Auto-Scroll Feature (Har 4 seconds baad slide automatic change hogi)
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(slideTimer);
  }, [carouselSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? carouselSlides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Data fetch karne mein error aya:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* OLX Style Dynamic Auto-Scrolling Banner */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-indigo-100/50 mb-12 h-64 md:h-80 group">
        <div className="absolute inset-0 bg-black/5 mix-blend-overlay z-10"></div>
        
        {/* Slides Slider Engine */}
        <div 
          className="flex h-full transition-transform duration-700 ease-out" 
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {carouselSlides.map((slide, index) => (
            <div 
              key={index} 
              className={`w-full h-full flex-shrink-0 bg-gradient-to-r ${slide.gradient} p-8 md:p-12 flex flex-col justify-center relative`}
            >
              <div className="max-w-lg relative z-20">
                <span className="bg-white/20 backdrop-blur-md text-xs font-black tracking-widest uppercase px-3 py-1 rounded-full text-white inline-block">
                  {slide.badge}
                </span>
                <h1 className="text-3xl md:text-5xl font-black mt-4 leading-tight tracking-tight text-white">
                  {slide.title}
                </h1>
                <p className="text-indigo-50 text-sm md:text-base mt-2 font-medium">
                  {slide.subtitle}
                </p>
                <button className="mt-5 bg-white text-slate-900 text-xs font-black px-5 py-2.5 rounded-xl hover:bg-opacity-90 transition-all shadow-md active:scale-95">
                  {slide.linkText}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Left Control Arrow */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white/40 transition-all duration-300 shadow-sm"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right Control Arrow */}
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white/40 transition-all duration-300 shadow-sm"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dynamic Dots Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {carouselSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${currentSlide === index ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
            ></button>
          ))}
        </div>
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Trending Products</h2>
          <p className="text-slate-400 text-xs md:text-sm font-semibold mt-0.5">Top picks hand-chosen for premium quality</p>
        </div>
        <span className="h-1 flex-grow mx-6 bg-gradient-to-r from-slate-100 to-transparent hidden md:block"></span>
      </div>

      {/* Loader & Grid View */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-slate-200 border-b-indigo-600"></div>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200">
          <p className="text-slate-400 font-bold text-lg">No products found on shelves.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

function App() {
  const { cartItems } = useCart();
  const { userInfo, logout } = useAuth(); 

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Premium Glassmorphism Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-100 sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          
          {/* Logo with Text Gradient */}
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 bg-clip-text text-transparent tracking-tight hover:opacity-90 transition-opacity">
            E-SHOP<span className="text-indigo-600 font-normal">.</span>
          </Link>
          
          <div className="flex items-center gap-5">
            
            {/* Admin Panel Badge */}
            {userInfo && userInfo.isAdmin && (
              <Link 
                to="/admin" 
                className="flex items-center gap-1.5 text-xs font-black bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3.5 py-2 rounded-xl shadow-md shadow-orange-100 hover:shadow-lg hover:shadow-orange-200 transition-all duration-200"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Panel
              </Link>
            )}

            {/* Dynamic User Profile / Login Link */}
            {userInfo ? (
              <div className="flex items-center gap-4 text-sm text-slate-700 bg-slate-50/80 px-3.5 py-1.5 rounded-2xl border border-slate-100 shadow-inner">
                <Link to="/profile" className="flex items-center gap-1.5 font-bold text-slate-700 hover:text-indigo-600 transition-colors">
                  <User className="w-4 h-4 text-indigo-600" /> {userInfo.name}
                </Link>
                <span className="w-px h-4 bg-slate-200"></span>
                <button onClick={logout} className="p-1 text-slate-400 hover:text-red-500 transition-colors" title="Logout">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-sm font-black text-slate-600 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50/50 px-4 py-2 rounded-xl border border-slate-100 transition-all">
                Sign In
              </Link>
            )}

            {/* Modern Cart Icon with Dynamic Badge */}
            <Link to="/cart" className="relative p-2.5 bg-slate-50 hover:bg-indigo-50/50 border border-slate-100 rounded-xl text-slate-600 hover:text-indigo-600 transition-all shadow-sm">
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[10px] font-black text-white bg-gradient-to-r from-red-500 to-pink-500 rounded-full border-2 border-white shadow-md">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Routing */}
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> 
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default App;