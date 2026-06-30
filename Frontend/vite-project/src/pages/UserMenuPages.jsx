import React from 'react';
import { 
  PlusCircle, Heart, ShoppingBag, CreditCard, 
  Home, FileText, HelpCircle, Settings, User, ArrowLeft 
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Helper Component: Go Back Layout Wrapper
const PageWrapper = ({ title, icon: Icon, children }) => (
  <div className="max-w-4xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-200">
    <div className="mb-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
          <Icon className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-black text-slate-800 tracking-tight">{title}</h1>
      </div>
      <Link to="/" className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 bg-white border border-slate-200 px-3 py-2 rounded-xl shadow-sm transition-all">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>
    </div>
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm shadow-slate-100">
      {children}
    </div>
  </div>
);

// 1. My Ads Page
export const MyAds = () => (
  <PageWrapper title="My Ads" icon={PlusCircle}>
    <div className="text-center py-12">
      <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
        <PlusCircle className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-bold text-slate-700 mb-1">No active ads found</h3>
      <p className="text-sm text-slate-400 max-w-xs mx-auto mb-6">Aap ne abhi tak koi product sale ke liye list nahi kiya.</p>
      <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-100">
        Post an Ad Now
      </button>
    </div>
  </PageWrapper>
);

// 2. Favourites Page
export const Favourites = () => (
  <PageWrapper title="Favourites" icon={Heart}>
    <div className="text-center py-12">
      <div className="w-16 h-16 bg-pink-50 text-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
        <Heart className="w-8 h-8 fill-pink-50" />
      </div>
      <h3 className="text-lg font-bold text-slate-700 mb-1">Your wishlist is empty</h3>
      <p className="text-sm text-slate-400 max-w-xs mx-auto mb-6">Apne pasandeda items ko save karne ke liye heart icon par click karein.</p>
      <Link to="/" className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-all">
        Explore Products
      </Link>
    </div>
  </PageWrapper>
);

// 3. My Orders Page
export const MyOrders = () => (
  <PageWrapper title="My Orders" icon={ShoppingBag}>
    <div className="border border-slate-100 rounded-xl overflow-hidden">
      <div className="bg-slate-50/70 p-4 border-b border-slate-100 flex justify-between items-center text-xs font-bold text-slate-500">
        <span>Order #ESHOP-9834</span>
        <span className="bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full text-[10px] uppercase font-black tracking-wide">Processing</span>
      </div>
      <div className="p-4 flex gap-4 items-center">
        <div className="w-16 h-16 bg-slate-100 rounded-lg shrink-0 flex items-center justify-center text-xs text-slate-400 font-bold">Product</div>
        <div>
          <h4 className="font-bold text-slate-800 text-sm">Wireless Gaming Headset Pro</h4>
          <p className="text-xs text-slate-400 mt-0.5">Qty: 1 • Paid via Card</p>
          <p className="text-sm font-black text-indigo-600 mt-1">$89.00</p>
        </div>
      </div>
    </div>
  </PageWrapper>
);

// 4. Payment Options Page
export const PaymentOptions = () => (
  <PageWrapper title="Payment Options" icon={CreditCard}>
    <h3 className="font-bold text-slate-700 mb-4 text-base">Saved Cards & Wallets</h3>
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="border-2 border-dashed border-slate-200 hover:border-indigo-400 rounded-xl p-5 flex flex-col items-center justify-center text-center cursor-pointer group transition-all bg-slate-50/50">
        <CreditCard className="w-6 h-6 text-slate-400 group-hover:text-indigo-500 mb-2 transition-colors" />
        <span className="text-sm font-bold text-slate-600 group-hover:text-indigo-600">Add New Debit/Credit Card</span>
      </div>
    </div>
  </PageWrapper>
);

// 5. Addresses Page
export const Addresses = () => (
  <PageWrapper title="Addresses" icon={Home}>
    <div className="border border-slate-200/80 rounded-xl p-4 relative hover:border-slate-300 transition-all">
      <span className="absolute top-4 right-4 bg-indigo-50 text-indigo-600 font-black text-[10px] uppercase tracking-wider px-2 py-0.5 rounded">Default</span>
      <h4 className="font-black text-slate-800 text-sm mb-1">Shipping Address</h4>
      <p className="text-xs font-semibold text-slate-600 leading-relaxed max-w-sm">
        House #123, Sector 11-A, North Nazimabad,<br />Karachi, Pakistan.
      </p>
      <div className="mt-4 flex gap-3 text-xs font-bold text-indigo-600">
        <button className="hover:underline">Edit</button>
        <button className="text-slate-400 hover:text-red-500 transition-colors">Delete</button>
      </div>
    </div>
  </PageWrapper>
);

// 6. Blogs Page
export const Blogs = () => (
  <PageWrapper title="Blogs & Articles" icon={FileText}>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="group border border-slate-100 rounded-xl overflow-hidden cursor-pointer">
        <div className="h-40 bg-slate-100 flex items-center justify-center text-slate-400 text-xs font-bold group-hover:opacity-90 transition-opacity">Blog Thumbnail</div>
        <div className="p-4">
          <span className="text-[10px] font-black tracking-wider uppercase text-indigo-600">Shopping Guide</span>
          <h4 className="font-bold text-slate-800 text-sm mt-1 group-hover:text-indigo-600 transition-colors">Top 5 Gadgets you need in 2026</h4>
          <p className="text-xs text-slate-400 mt-1 line-clamp-2">Is saal ke behtareen aur budget-friendly electronics tools ki list...</p>
        </div>
      </div>
    </div>
  </PageWrapper>
);

// 7. Help Page
export const Help = () => (
  <PageWrapper title="Help & Support" icon={HelpCircle}>
    <p className="text-sm text-slate-500 mb-6 font-medium">Humari support team 24/7 aap ke masail hal karne ke liye ready hai.</p>
    <div className="space-y-4">
      <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/50">
        <h4 className="font-bold text-slate-700 text-sm mb-1">Mera order kab deliver hoga?</h4>
        <p className="text-xs text-slate-500 leading-relaxed">Normal shipping standard rules ke mutabiq 3-5 working days ke andar delivery mukammal ho jati hai.</p>
      </div>
      <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/50">
        <h4 className="font-bold text-slate-700 text-sm mb-1">Return policy kya hai?</h4>
        <p className="text-xs text-slate-500 leading-relaxed">Agar product damage ho ya different ho, toh aap 7 din ke andar asani se return claim generate kar sakte hain.</p>
      </div>
    </div>
  </PageWrapper>
);

// 8. Settings Page
export const SettingsPage = () => (
  <PageWrapper title="Settings" icon={Settings}>
    <div className="space-y-6">
      <div>
        <h3 className="font-bold text-slate-800 text-sm mb-3">Notification Settings</h3>
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-500" />
          <span className="text-xs font-semibold text-slate-600">Email notifications bhejein jab mera order ship ho.</span>
        </label>
      </div>
      <hr className="border-slate-100" />
      <div>
        <h3 className="font-bold text-slate-800 text-sm mb-3">Account Security</h3>
        <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2 rounded-xl transition-all">
          Change Password
        </button>
      </div>
    </div>
  </PageWrapper>
);