import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Star, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext'; // 1. Cart Context Import kiya

const ProductDetails = () => {
  const { id } = useParams(); // URL se ID nikalne ke liye
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const { addToCart } = useCart(); // 2. Context se addToCart function nikala

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product details:", error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800">Product Not Found</h2>
        <Link to="/" className="text-indigo-600 hover:underline mt-4 inline-block">Go Back Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-indigo-600 mb-8 gap-2">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        {/* Product Image */}
        <div className="overflow-hidden rounded-xl bg-gray-100 h-96">
          <img
            src={product.images[0] || 'https://via.placeholder.com/300'}
            alt={product.name}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
              {product.category}
            </span>
            <h1 className="text-3xl font-extrabold text-gray-900 mt-4">{product.name}</h1>
            
            <div className="flex items-center mt-2 text-sm text-gray-600 gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="font-bold">{product.ratings || 0}</span>
              <span className="text-gray-400">(Reviews)</span>
            </div>

            <p className="text-2xl font-black text-gray-900 mt-6">${product.price}</p>
            <p className="mt-6 text-gray-600 leading-relaxed">{product.description}</p>
            
            <div className="mt-6">
              <span className={`font-medium text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* 3. Button par onClick function lagaya */}
          <button 
            disabled={product.stock === 0}
            onClick={() => addToCart(product)}
            className="mt-8 w-full md:w-auto bg-indigo-600 text-white py-3 px-8 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors disabled:bg-gray-400"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;