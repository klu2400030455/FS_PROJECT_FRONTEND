import { useState, useEffect } from 'react';
import Loader from '../../components/common/Loader';
import { formatCurrency } from '../../utils/formatCurrency';
import productService from '../../services/productService';
import userService from '../../services/userService';
import orderService from '../../services/orderService';
import { FileText, Users, Package, IndianRupee, Filter } from 'lucide-react';

const CATEGORIES = ['basketry', 'pottery', 'textiles', 'woodwork', 'jewelry'];

export default function AdminReports() {
  const [reportType, setReportType] = useState('sales');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [salesData, setSalesData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [userCount, setUserCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const [products, users, orders] = await Promise.all([
          productService.getAllProducts(),
          userService.getAllUsers(),
          orderService.getAllOrders(),
        ]);

        // Sales report: orders grouped by product
        const productMap = {};
        orders.forEach(o => {
          if (o.status?.toUpperCase() === 'CANCELLED') return;
          const key = o.productName || 'Unknown';
          if (!productMap[key]) productMap[key] = { product: key, quantity: 0, revenue: 0 };
          productMap[key].quantity += o.quantity || 0;
          productMap[key].revenue += parseFloat(o.price || 0) * (o.quantity || 1);
        });
        setSalesData(Object.values(productMap).sort((a, b) => b.revenue - a.revenue));

        // Category report: products grouped by category
        const catMap = {};
        products.forEach(p => {
          const cat = p.category || 'Other';
          if (!catMap[cat]) catMap[cat] = { category: cat, products: 0 };
          catMap[cat].products++;
        });
        // Add revenue per category from orders
        orders.forEach(o => {
          if (o.status?.toUpperCase() === 'CANCELLED') return;
          // Find product category
          const prod = products.find(p => p.name === o.productName);
          const cat = prod?.category || 'Other';
          if (!catMap[cat]) catMap[cat] = { category: cat, products: 0 };
          catMap[cat].revenue = (catMap[cat].revenue || 0) + parseFloat(o.price || 0) * (o.quantity || 1);
        });
        setCategoryData(Object.values(catMap));

        setUserCount(users.length);
        setOrderCount(orders.length);
        setTotalRevenue(orders.reduce((s, o) => {
          if (o.status?.toUpperCase() === 'CANCELLED') return s;
          return s + parseFloat(o.price || 0) * (o.quantity || 1);
        }, 0));
      } catch (err) {
        console.error('Failed to load reports:', err);
        setError('Failed to load report data.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-gray-200 dark:border-gray-800">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
              <FileText className="w-8 h-8 text-green-500 dark:text-green-400" />
              Platform Reports
            </h1>
            <p className="text-gray-500 dark:text-gray-400">Real-time analytics derived from live database data</p>
          </div>
        </div>

        {error && <div className="p-4 bg-red-100 text-red-600 rounded-xl">{error}</div>}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex items-center gap-6">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-2xl text-blue-500 dark:text-blue-400">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Total Users</p>
              <p className="text-3xl font-extrabold text-gray-900 dark:text-white">{userCount}</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex items-center gap-6">
            <div className="bg-orange-100 dark:bg-orange-900/30 p-4 rounded-2xl text-orange-500 dark:text-orange-400">
              <Package className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Total Orders</p>
              <p className="text-3xl font-extrabold text-gray-900 dark:text-white">{orderCount}</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex items-center gap-6">
            <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-2xl text-green-500 dark:text-green-400">
              <IndianRupee className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Total Revenue</p>
              <p className="text-3xl font-extrabold text-gray-900 dark:text-white">{formatCurrency(totalRevenue)}</p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 rounded-2xl shadow-sm w-fit">
          <Filter className="w-5 h-5 text-gray-400" />
          <span className="font-semibold text-gray-700 dark:text-gray-300">Report Type:</span>
          <select 
            value={reportType} 
            onChange={e => setReportType(e.target.value)} 
            className="bg-transparent text-sm font-bold text-gray-900 dark:text-white focus:outline-none cursor-pointer"
          >
            <option value="sales" className="dark:bg-gray-900">Sales by Product</option>
            <option value="categories" className="dark:bg-gray-900">Sales by Category</option>
          </select>
        </div>

        {/* Table Content */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
          {reportType === 'sales' && (
            <div>
              <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sales Report (by Product)</h2>
              </div>
              {salesData.length === 0 ? (
                <div className="p-10 text-center text-gray-500 dark:text-gray-400">No orders yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left whitespace-nowrap">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                      <tr>
                        <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Product</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Qty Sold</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Revenue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {salesData.map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-800/20 transition-colors">
                          <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{item.product}</td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{item.quantity}</td>
                          <td className="px-6 py-4 font-bold text-green-600 dark:text-green-400">{formatCurrency(item.revenue)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {reportType === 'categories' && (
            <div>
              <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sales Report (by Category)</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Category</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Products Listed</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Revenue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {categoryData.map((item, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-800/20 transition-colors">
                        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white capitalize">{item.category}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{item.products}</td>
                        <td className="px-6 py-4 font-bold text-green-600 dark:text-green-400">{formatCurrency(item.revenue || 0)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
