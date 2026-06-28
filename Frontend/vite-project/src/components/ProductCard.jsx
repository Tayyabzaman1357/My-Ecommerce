import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-3xl shadow-md shadow-slate-100/50 border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-indigo-100/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full relative">
      
      {/* Category Tag Over Image */}
      <div className="absolute top-3 left-3 z-10">
        <span className="text-[10px] font-black uppercase tracking-widest bg-white/90 backdrop-blur-sm text-indigo-600 px-2.5 py-1 rounded-full shadow-sm border border-slate-100">
          {product.category}
        </span>
      </div>

      {/* Image Container with Hover Effect */}
      <Link to={`/product/${product._id}`} className="block overflow-hidden bg-slate-50 aspect-square relative">
        <img 
          src={product.images && product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      
      {/* Content Area */}
      <div className="p-5 flex flex-col flex-grow">
        
        {/* Dummy Rating for Realistic Look */}
        <div className="flex items-center gap-0.5 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          ))}
          <span className="text-[11px] font-bold text-slate-400 ml-1.5">(4.9)</span>
        </div>

        <Link to={`/product/${product._id}`} className="hover:text-indigo-600 transition-colors">
          <h3 className="font-extrabold text-slate-800 text-base group-hover:text-indigo-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed flex-grow">
          {product.description}
        </p>
        
        {/* Pricing & CTA Button */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Price</span>
            <span className="text-2xl font-black text-slate-900">${product.price}</span>
          </div>
          
          <button 
            onClick={() => addToCart(product)} 
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-xs font-black px-4 py-3 rounded-2xl transition-all duration-300 shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300 active:scale-95"
          >
            <ShoppingCart className="w-4 h-4" />
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;