import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star, Clock, Package, Sparkles } from 'lucide-react';

export default function CustomerDashboard() {
  const { user } = useAuth();

  const QUICK_LINKS = [
    { label: 'My Cart', icon: ShoppingBag, path: '/customer/cart', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { label: 'My Orders', icon: Package, path: '/customer/orders', color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
    { label: 'Wishlist', icon: Heart, path: '/customer/wishlist', color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900/30' },
    { label: 'My Reviews', icon: Star, path: '/customer/reviews', color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900/30' },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Welcome Section */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 md:p-10 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
              Welcome back, {user?.name || 'Customer'}! <Sparkles className="inline-block w-7 h-7 text-yellow-500 ml-1 pb-1" />
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Manage your orders, update your profile, and discover new tribal crafts.
            </p>
          </div>
          <Link to="/products">
            <button className="bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold px-8 py-3.5 rounded-full shadow-sm hover:shadow transition-all whitespace-nowrap">
              Shop New Arrivals
            </button>
          </Link>
        </div>

        {/* Quick Links Grid */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white pt-4">Quick Links</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {QUICK_LINKS.map(link => (
            <Link key={link.path} to={link.path}>
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group flex flex-col items-center text-center gap-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${link.bg} group-hover:scale-110 transition-transform duration-300`}>
                  <link.icon className={`w-8 h-8 ${link.color}`} />
                </div>
                <span className="font-bold text-gray-900 dark:text-white">{link.label}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Recent Activity / Recommendations Placeholder */}
        <div className="grid md:grid-cols-2 gap-8 pt-8">
          
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Recent Orders</h3>
              <Link to="/customer/orders" className="text-sm font-semibold text-orange-500 dark:text-yellow-400 hover:underline">View All</Link>
            </div>
            
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Clock className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">You have no recent orders.</p>
              <Link to="/products" className="mt-4 text-orange-500 hover:text-orange-600 dark:text-yellow-400 dark:hover:text-yellow-500 font-semibold">
                Start Shopping →
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Account Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
                <span className="text-gray-500 dark:text-gray-400">Name</span>
                <span className="font-semibold text-gray-900 dark:text-white">{user?.name}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
                <span className="text-gray-500 dark:text-gray-400">Email</span>
                <span className="font-semibold text-gray-900 dark:text-white">{user?.email}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
                <span className="text-gray-500 dark:text-gray-400">Account Type</span>
                <span className="font-semibold text-gray-900 dark:text-white capitalize">{user?.role?.toLowerCase()}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
