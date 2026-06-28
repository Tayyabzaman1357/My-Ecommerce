import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { User, ShoppingBag, CheckCircle, XCircle } from 'lucide-react';

const Profile = () => {
  const { userInfo } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get('http://localhost:5000/api/orders/myorders', config);
        setOrders(data);
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
        setLoading(false);
      }
    };

    if (userInfo) {
      fetchMyOrders();
    }
  }, [userInfo]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* User Info Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit lg:col-span-1">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-4">
            <User className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-gray-900">{userInfo?.name}</h2>
          <p className="text-sm text-gray-500 mt-1">{userInfo?.email}</p>
          {userInfo?.isAdmin && (
            <span className="mt-3 text-xs font-bold bg-purple-50 text-purple-600 px-3 py-1 rounded-full">
              Admin Account
            </span>
          )}
        </div>
      </div>

      {/* Order History Table */}
      <div className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 text-indigo-600 mb-6">
          <ShoppingBag className="w-5 h-5" />
          <h2 className="text-xl font-black text-gray-900">Order History</h2>
        </div>

        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm">{error}</div>
        ) : orders.length === 0 ? (
          <p className="text-gray-500 py-4">You haven't placed any orders yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-sm font-bold text-gray-500">
                  <th className="pb-3">ORDER ID</th>
                  <th className="pb-3">DATE</th>
                  <th className="pb-3">TOTAL</th>
                  <th className="pb-3 text-center">PAID</th>
                  <th className="pb-3 text-center">DELIVERED</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm text-gray-700">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 font-mono text-xs text-gray-500">{order._id}</td>
                    <td className="py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="py-4 font-bold text-gray-900">${order.totalPrice.toFixed(2)}</td>
                    <td className="py-4">
                      <div className="flex justify-center">
                        {order.isPaid ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-400" />
                        )}
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex justify-center">
                        {order.isDelivered ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-400" />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;