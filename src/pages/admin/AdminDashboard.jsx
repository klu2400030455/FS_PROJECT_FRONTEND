import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../context/AuthContext';
import userService from '../../services/userService';
import productService from '../../services/productService';
import orderService from '../../services/orderService';
import { formatCurrency } from '../../utils/formatCurrency';
import { Users, Package, IndianRupee, ShoppingBag, Clock, Activity, FileText, Sparkles, MessageSquare, Mail } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [users, approvedProducts, pendingProducts, orders] = await Promise.all([
          userService.getAllUsers(),
          productService.getAllProducts(),
          productService.getUnapprovedProducts(),
          orderService.getAllOrders(),
        ]);

        const totalRevenue = orders.reduce((sum, o) => {
          if (o.status?.toUpperCase() === 'CANCELLED') return sum;
          const price = typeof o.price === 'number' ? o.price : parseFloat(o.price || 0);
          return sum + price * (o.quantity || 1);
        }, 0);

        setStats({
          totalUsers: users.length,
          totalProducts: approvedProducts.length,
          pendingProducts: pendingProducts.length,
          totalOrders: orders.length,
          totalRevenue,
        });
      } catch (err) {
        console.error('Failed to load stats:', err);
        setError('Failed to load dashboard stats.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  const QUICK_LINKS = [
    { label: 'Manage Users', icon: Users, path: '/admin/users', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { label: 'Monitor Transactions', icon: Activity, path: '/admin/transactions', color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
    { label: 'Moderate Reviews', icon: MessageSquare, path: '/admin/reviews', color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
    { label: 'Contact Requests', icon: Mail, path: '/admin/contacts', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { label: 'View Reports', icon: FileText, path: '/admin/reports', color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Welcome Section */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 md:p-10 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
              Welcome back, {user?.name || 'Admin'}! <Sparkles className="inline-block w-7 h-7 text-yellow-500 ml-1 pb-1" />
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Manage platform content, monitor transactions, and resolve issues
            </p>
          </div>
        </div>

        {error && <div className="p-4 bg-red-100 text-red-600 rounded-xl">{error}</div>}

        {stats && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white pt-4">Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {[
                { label: 'Total Users', value: stats.totalUsers, sub: 'Registered', icon: Users, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
                { label: 'Total Orders', value: stats.totalOrders, sub: 'Placed', icon: Package, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
                { label: 'Revenue', value: formatCurrency(stats.totalRevenue), sub: 'Platform', icon: IndianRupee, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
                { label: 'Pending', value: stats.pendingProducts, sub: 'Products', icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900/30' },
                { label: 'Live Products', value: stats.totalProducts, sub: 'Approved', icon: ShoppingBag, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
              ].map((stat, i) => (
                <div key={i} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform">
                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg}`}>
                     <stat.icon className={`w-6 h-6 ${stat.color}`} />
                   </div>
                   <div>
                     <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                     <p className="font-semibold text-gray-700 dark:text-gray-300">{stat.label}</p>
                     <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{stat.sub}</p>
                   </div>
                </div>
              ))}
            </div>
          </>
        )}

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white pt-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {QUICK_LINKS.map(link => (
            <Link key={link.path} to={link.path}>
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${link.bg} group-hover:scale-110 transition-transform duration-300`}>
                  <link.icon className={`w-7 h-7 ${link.color}`} />
                </div>
                <span className="font-bold text-gray-900 dark:text-white text-lg">{link.label}</span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
