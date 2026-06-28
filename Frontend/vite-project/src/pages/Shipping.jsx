import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { MapPin, CreditCard } from 'lucide-react';

const Shipping = () => {
  const { cartItems, clearCart } = useCart(); 
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const calculatedTotalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

  if (!userInfo) {
    navigate('/login');
  }

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const orderItems = cartItems.map(item => ({
      name: item.name,
      qty: item.qty,
      image: item.images[0],
      price: item.price,
      product: item._id
    }));

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data } = await axios.post(
        'http://localhost:5000/api/orders',
        {
          orderItems,
          shippingAddress: { address, city, postalCode, country },
          totalPrice: Number(calculatedTotalPrice), 
        },
        config
      );

      clearCart();
      alert(`Order Placed Successfully! Order ID: ${data._id}`);
      navigate('/');
    } catch (err) {
      setError(err.response && err.response.data.message ? err.response.data.message : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Address Form */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 text-indigo-600 mb-6">
          <MapPin className="w-6 h-6" />
          <h2 className="text-xl font-black text-gray-900">Shipping Address</h2>
        </div>

        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">{error}</div>}

        <form onSubmit={submitHandler} className="space-y-4">
          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Address</label>
            <input type="text" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600" placeholder="Street address, P.O. box" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">City</label>
            <input type="text" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600" placeholder="Karachi" value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Postal Code</label>
            <input type="text" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600" placeholder="75500" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Country</label>
            <input type="text" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600" placeholder="Pakistan" value={country} onChange={(e) => setCountry(e.target.value)} />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors mt-4">
            {loading ? 'Placing Order...' : 'Place Order (COD)'}
          </button>
        </form>
      </div>

      {/* Order Summary */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
        <div className="flex items-center gap-2 text-indigo-600 mb-6">
          <CreditCard className="w-6 h-6" />
          <h2 className="text-xl font-bold text-gray-900">Review Items</h2>
        </div>
        <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto mb-4">
          {cartItems.map((item) => (
            <div key={item._id} className="flex justify-between items-center py-3 text-sm">
              <span className="text-gray-600 font-medium">{item.name} <b className="text-indigo-600">x{item.qty}</b></span>
              <span className="font-bold text-gray-800">${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
          <span className="font-bold text-gray-700">Total Bill:</span>
          <span className="text-2xl font-black text-gray-900">${calculatedTotalPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
