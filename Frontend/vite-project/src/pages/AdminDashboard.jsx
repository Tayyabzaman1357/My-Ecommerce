import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. useNavigate import karo
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { PlusCircle } from 'lucide-react';

const AdminDashboard = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate(); // 2. Initialize navigate

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      await axios.post(
        'http://localhost:5000/api/products',
        {
          name,
          description,
          price: Number(price),
          category,
          stock: Number(stock),
          images: [imageUrl],
        },
        config
      );

      alert('Product added successfully! 🎉'); // Alert dikhayenge
      navigate('/'); // 3. Redirect to Homepage jahan saare products hain
    } catch (error) {
      setMessage(error.response && error.response.data.message ? error.response.data.message : error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!userInfo || !userInfo.isAdmin) {
    return <div className="text-center py-20 text-red-500 font-bold text-xl">Access Denied. Admins Only!</div>;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 text-indigo-600 mb-6">
          <PlusCircle className="w-6 h-6" />
          <h1 className="text-2xl font-black text-gray-900">Add New Product</h1>
        </div>

        {message && <div className="bg-indigo-50 text-indigo-700 p-4 rounded-xl text-sm mb-4 font-semibold">{message}</div>}

        <form onSubmit={submitHandler} className="space-y-4">
          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Product Name</label>
            <input type="text" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mechanical Keyboard" />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Description</label>
            <textarea required rows="3" className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Product specifications..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-bold text-gray-700 block mb-1">Price ($)</label>
              <input type="number" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="49.99" />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700 block mb-1">Stock Count</label>
              <input type="number" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="20" />
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Category</label>
            <input type="text" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Electronics / Fashion" />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Image URL</label>
            <input type="text" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://unsplash.com/..." />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors">
            {loading ? 'Adding Product...' : 'Publish Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;