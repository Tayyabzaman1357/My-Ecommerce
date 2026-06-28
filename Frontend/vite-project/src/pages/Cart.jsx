import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { cartItems, addToCart, decreaseQty, removeFromCart } = useCart();

  // Total price calculate karna
  const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20 px-4">
        <div className="flex justify-center mb-6">
          <ShoppingBag className="w-20 h-20 text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Your Cart is Empty</h2>
        <p className="text-gray-500 mt-2">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-black text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item._id} className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100 gap-4">
              {/* Product Image & Title */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img src={item.images[0]} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-100 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-800 line-clamp-1">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.category}</p>
                  <p className="font-extrabold text-indigo-600 mt-1">${item.price}</p>
                </div>
              </div>

              {/* Quantity Controls & Delete */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0">
                <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                  <button onClick={() => decreaseQty(item._id)} className="p-2 text-gray-600 hover:text-indigo-600">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-bold text-gray-800">{item.qty}</span>
                  <button onClick={() => addToCart(item)} className="p-2 text-gray-600 hover:text-indigo-600">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-700 p-2">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
          <div className="space-y-3 pb-4 border-b border-gray-100 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-semibold text-gray-800">${totalPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600 font-semibold">Free</span>
            </div>
          </div>
          <div className="flex justify-between items-center pt-4 mb-6">
            <span className="text-base font-bold text-gray-800">Total Amount</span>
            <span className="text-2xl font-black text-gray-900">${totalPrice}</span>
          </div>

          {/* Proceed to Checkout Link */}
          <Link 
            to="/shipping" 
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-100 block text-center"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;