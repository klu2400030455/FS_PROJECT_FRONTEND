import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../context/AuthContext';
import productService from '../../services/productService';
import { Clock, ShieldCheck, List, Shield, Sparkles } from 'lucide-react';

export default function ConsultantDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [approved, pending] = await Promise.all([
          productService.getAllProducts(),
          productService.getUnapprovedProducts(),
        ]);

        setStats({
          pendingReviews: pending.length,
          approvedProducts: approved.length,
          totalReviews: approved.length + pending.length,
        });
      } catch (err) {
        console.error('Failed to load consultant stats:', err);
        setError('Failed to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  const QUICK_LINKS = [
    { label: 'Review Products', icon: Shield, path: '/consultant/verify', color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Welcome Section */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 md:p-10 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
              Welcome back, {user?.name || 'Consultant'}! <Sparkles className="inline-block w-7 h-7 text-yellow-500 ml-1 pb-1" />
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Ensure authentic representation of traditional crafts and heritage.
            </p>
          </div>
          <Link to="/consultant/verify">
            <button className="bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold px-8 py-3.5 rounded-full shadow-sm hover:shadow transition-all whitespace-nowrap">
              Review Products ({stats?.pendingReviews ?? 0})
            </button>
          </Link>
        </div>

        {error && <div className="p-4 bg-red-100 text-red-600 rounded-xl">{error}</div>}

        {stats && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white pt-4">Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Pending Reviews', value: stats.pendingReviews, sub: 'Awaiting verification', icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900/30' },
                { label: 'Approved Products', value: stats.approvedProducts, sub: 'Verified & listed', icon: ShieldCheck, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
                { label: 'Total Reviewed', value: stats.totalReviews, sub: 'All time', icon: List, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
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
