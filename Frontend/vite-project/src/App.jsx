import React, { useState, useEffect,useRef } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  MyAds, Favourites, MyOrders, PaymentOptions, 
  Addresses, Blogs, Help, SettingsPage 
} from './pages/UserMenuPages';
// Banned icons ko remove kar diya taake SyntaxError na aaye
import { 
  ShoppingBag, LogOut, User, ShieldCheck, ChevronLeft, ChevronRight, 
  Search, Heart, MapPin, Phone, Mail, ChevronDown, 
  ShoppingBag as OrderIcon, Heart as FavIcon, CreditCard, Home, FileText, HelpCircle, Settings, PlusCircle
} from 'lucide-react';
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
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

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

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(slideTimer);
  }, [carouselSlides.length]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Data fetch karne mein error aya:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category?.toLowerCase() === selectedCategory.toLowerCase());
    }

    if (searchQuery.trim() !== '') {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [searchQuery, selectedCategory, products]);

  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      
      <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-indigo-100/50 mb-10 h-64 md:h-80 group">
        <div className="absolute inset-0 bg-black/5 mix-blend-overlay z-10"></div>
        <div className="flex h-full transition-transform duration-700 ease-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {carouselSlides.map((slide, index) => (
            <div key={index} className={`w-full h-full flex-shrink-0 bg-gradient-to-r ${slide.gradient} p-8 md:p-12 flex flex-col justify-center relative`}>
              <div className="max-w-lg relative z-20">
                <span className="bg-white/20 backdrop-blur-md text-xs font-black tracking-widest uppercase px-3 py-1 rounded-full text-white inline-block">
                  {slide.badge}
                </span>
                <h1 className="text-3xl md:text-5xl font-black mt-4 leading-tight tracking-tight text-white">{slide.title}</h1>
                <p className="text-indigo-50 text-sm md:text-base mt-2 font-medium">{slide.subtitle}</p>
                <button className="mt-5 bg-white text-slate-900 text-xs font-black px-5 py-2.5 rounded-xl hover:bg-opacity-90 transition-all shadow-md active:scale-95">
                  {slide.linkText}
                </button>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => setCurrentSlide(prev => prev === 0 ? carouselSlides.length - 1 : prev - 1)} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white/40 transition-all"><ChevronLeft className="w-5 h-5" /></button>
        <button onClick={() => setCurrentSlide(prev => prev === carouselSlides.length - 1 ? 0 : prev + 1)} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white/40 transition-all"><ChevronRight className="w-5 h-5" /></button>
      </div>

      {/* Filter & Search Bar Row */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search matching items..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 text-sm text-slate-800 pl-11 pr-4 py-2.5 rounded-xl border border-slate-200/60 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-medium"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto w-full md:w-auto no-scrollbar py-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs font-bold px-4 py-2 rounded-xl border whitespace-nowrap transition-all ${
                selectedCategory === cat 
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100' 
                : 'bg-slate-50 text-slate-600 border-slate-200/60 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {selectedCategory === 'All' ? 'Trending Products' : `${selectedCategory} Collection`}
          </h2>
          <p className="text-slate-400 text-xs font-semibold mt-0.5">Top high-quality products sourced directly</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-slate-200 border-b-indigo-600"></div>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200">
          <p className="text-slate-400 font-bold text-lg">No matching products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  // User ke naam ka pehla letter nikalne ke liye (Dummy Avatar text)
  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  // Agar user dropdown ke bahar click kare toh menu band ho jaye
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50/40 flex flex-col justify-between">
      <div>
        {/* Premium Header */}
        <header className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-white/95">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center gap-4">
            
            <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 bg-clip-text text-transparent tracking-tight shrink-0">
              E-SHOP<span className="text-indigo-600 font-normal">.</span>
            </Link>

            <div className="flex items-center gap-4 sm:gap-6 ml-auto">
              {userInfo && userInfo.isAdmin && (
                <Link to="/admin" className="hidden sm:flex items-center gap-1.5 text-xs font-black bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-xl shadow-md transition-all">
                  <ShieldCheck className="w-4 h-4" /> Admin Panel
                </Link>
              )}

              {/* Dynamic User Profile / Professional Avatar Dropdown Menu */}
              {userInfo ? (
                <div className="relative" ref={dropdownRef}>
                  {/* Avatar Trigger Button */}
                  <button 
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100/80 px-2.5 py-1.5 rounded-2xl border border-slate-200/60 transition-all active:scale-95 shadow-sm"
                  >
                    {/* Dummy Avatar Round Circle */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center font-black text-sm shadow-sm">
                      {getInitial(userInfo.name)}
                    </div>
                    <span className="max-w-[90px] truncate text-sm font-bold text-slate-700 hidden sm:inline">
                      {userInfo.name}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Real-World Dropdown Modal Menu */}
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2.5 w-60 bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/80 py-2 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                      
                      {/* Top Welcome Card */}
                      <div className="px-4 py-2.5 border-b border-slate-50 mb-1">
                        <p className="text-[10px] uppercase font-black tracking-wider text-slate-400">Signed in as</p>
                        <p className="text-sm font-black text-slate-800 truncate">{userInfo.name}</p>
                      </div>

                      {/* Dropdown Options List */}
                      <div className="flex flex-col text-sm font-semibold text-slate-600">
                        <Link to="/profile" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                          <User className="w-4 h-4 text-slate-400" /> My Profile
                        </Link>
                        
                        <Link to="/my-ads" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                          <PlusCircle className="w-4 h-4 text-slate-400" /> My Ads
                        </Link>

                        <Link to="/favourites" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                          <FavIcon className="w-4 h-4 text-slate-400" /> Favourites
                        </Link>

                        <Link to="/orders" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                          <OrderIcon className="w-4 h-4 text-slate-400" /> My Orders
                        </Link>

                        <Link to="/payment-options" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                          <CreditCard className="w-4 h-4 text-slate-400" /> Payment Options
                        </Link>

                        <Link to="/addresses" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                          <Home className="w-4 h-4 text-slate-400" /> Addresses
                        </Link>

                        <Link to="/blogs" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                          <FileText className="w-4 h-4 text-slate-400" /> Blogs
                        </Link>

                        <Link to="/help" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                          <HelpCircle className="w-4 h-4 text-slate-400" /> Help
                        </Link>

                        <Link to="/settings" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 hover:text-indigo-600 transition-colors border-b border-slate-50 pb-2">
                          <Settings className="w-4 h-4 text-slate-400" /> Settings
                        </Link>

                        {/* Logout Action Button */}
                        <button 
                          onClick={() => { logout(); setDropdownOpen(false); }}
                          className="flex items-center gap-3 px-4 py-2.5 text-left text-red-500 hover:bg-red-50/60 font-bold transition-colors mt-1 w-full"
                        >
                          <LogOut className="w-4 h-4" /> Logout
                        </button>
                      </div>

                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="text-sm font-black text-slate-600 hover:text-indigo-600 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 transition-all">
                  Sign In
                </Link>
              )}

              <button className="p-2.5 text-slate-400 hover:text-pink-500 rounded-xl hover:bg-slate-50 transition-all">
                <Heart className="w-5 h-5" />
              </button>

              <Link to="/cart" className="relative p-2.5 bg-slate-900 hover:bg-indigo-600 rounded-xl text-white transition-all shadow-sm flex items-center">
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[10px] font-black text-white bg-gradient-to-r from-red-500 to-pink-500 rounded-full border-2 border-white shadow-md">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> 
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/my-ads" element={<MyAds />} />
  <Route path="/favourites" element={<Favourites />} />
  <Route path="/orders" element={<MyOrders />} />
  <Route path="/payment-options" element={<PaymentOptions />} />
  <Route path="/addresses" element={<Addresses />} />
  <Route path="/blogs" element={<Blogs />} />
  <Route path="/help" element={<Help />} />
  <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </div>

      {/* Premium Footer with Standard Inline SVG/Text Badges */}
      <footer className="bg-slate-900 text-slate-400 mt-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
          
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-xl font-black tracking-tight">E-SHOP<span className="text-indigo-500">.</span></h3>
            <p className="text-sm text-slate-400 leading-relaxed">Your ultimate destination for premium mechanical accessories, gadget modifications, and elite electronic builds. Quality meets speed.</p>
            
            {/* Custom Safe Badges (Bina Lucide React dependency ke direct crash proof design) */}
            <div className="flex gap-2 mt-2 text-xs font-bold text-slate-300">
              <span className="px-2.5 py-1 bg-slate-800 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer">FB</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer">TW</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer">IG</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer">YT</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-5">Quick Shop</h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li><Link to="/" className="hover:text-white transition-colors">Trending Hardware</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Cart</Link></li>
              <li><Link to="/profile" className="hover:text-white transition-colors">User Account</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-5">Customer Support</h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li><a href="#" className="hover:text-white transition-colors">Track Orders</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Easy Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Secure Checkout</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ Helpline</a></li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-1">Corporate Office</h4>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <span>Main Shahrah-e-Faisal, Karachi, Pakistan.</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-indigo-500" />
              <span>+92 310 3250549</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-indigo-500" />
              <span>tayyabzaman807@gmail.com</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/60 bg-slate-950 py-5 text-center text-xs font-medium text-slate-500">
          &copy; {new Date().getFullYear()} E-SHOP Inc. All rights reserved. Built with precision.
        </div>
      </footer>
    </div>
  );
}

export default App;