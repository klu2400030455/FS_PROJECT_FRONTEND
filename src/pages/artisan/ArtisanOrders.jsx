import { useState, useEffect } from 'react';
import Loader from '../../components/common/Loader';
import { formatCurrency } from '../../utils/formatCurrency';
import orderService from '../../services/orderService';
import { Package, Search, Filter, Clock, CheckCircle, XCircle, Truck } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function ArtisanOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [error, setError] = useState('');
  const toast = useToast();
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getArtisanOrders();
        setOrders(data || []);
      } catch (err) {
        console.error('Failed to fetch artisan orders:', err);
        setError('Failed to load orders.');
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      await orderService.updateOrderStatus(orderId, newStatus);
      toast.success(`Order #${orderId} marked as ${newStatus.toLowerCase()}.`);
      
      // Update local state
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: newStatus.toUpperCase() } : order
      ));
    } catch (err) {
      console.error('Failed to update order status:', err);
      toast.error('Failed to update order status.');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <Loader />;

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter(o => o.status?.toLowerCase() === statusFilter.toLowerCase());

  const stats = {
    placed:    orders.filter(o => o.status?.toUpperCase() === 'PLACED').length,
    delivered: orders.filter(o => o.status?.toUpperCase() === 'DELIVERED').length,
    cancelled: orders.filter(o => o.status?.toUpperCase() === 'CANCELLED').length,
    total: orders.length,
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'DELIVERED': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'PLACED': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'CANCELLED': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-gray-200 dark:border-gray-800">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
              <Package className="w-8 h-8 text-orange-500 dark:text-orange-400" />
              My Orders
            </h1>
            <p className="text-gray-500 dark:text-gray-400">Orders placed for your products</p>
          </div>
        </div>

        {error && <div className="p-4 bg-red-100 text-red-600 rounded-xl">{error}</div>}

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center text-center gap-2">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl text-blue-500 dark:text-blue-400 mb-2">
              <Clock className="w-6 h-6" />
            </div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{stats.placed}</p>
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Placed</p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center text-center gap-2">
            <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-xl text-green-500 dark:text-green-400 mb-2">
              <CheckCircle className="w-6 h-6" />
            </div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{stats.delivered}</p>
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Delivered</p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center text-center gap-2">
            <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-xl text-red-500 dark:text-red-400 mb-2">
              <XCircle className="w-6 h-6" />
            </div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{stats.cancelled}</p>
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Cancelled</p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center text-center gap-2">
            <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-xl text-orange-500 dark:text-orange-400 mb-2">
              <Package className="w-6 h-6" />
            </div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{stats.total}</p>
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Total Orders</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2 shadow-sm w-fit">
          <Filter className="w-5 h-5 text-gray-400 shrink-0" />
          <span className="font-semibold text-gray-700 dark:text-gray-300">Filter:</span>
          <select 
            value={statusFilter} 
            onChange={e => setStatusFilter(e.target.value)} 
            className="bg-transparent text-sm font-bold text-gray-900 dark:text-white focus:outline-none cursor-pointer pl-2"
          >
            <option value="all" className="dark:bg-gray-900">All Orders</option>
            <option value="PLACED" className="dark:bg-gray-900">Placed</option>
            <option value="DELIVERED" className="dark:bg-gray-900">Delivered</option>
            <option value="CANCELLED" className="dark:bg-gray-900">Cancelled</option>
          </select>
        </div>

        {/* Table Content */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-16 text-center shadow-sm">
            <div className="w-24 h-24 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-10 h-10 text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No orders found</h3>
            <p className="text-gray-500 dark:text-gray-400">You don't have any orders matching the selected filter.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Order ID</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Customer</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Product</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Qty</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Unit Price</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Total</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Date</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {filteredOrders.map(order => {
                    const price = parseFloat(order.price || 0);
                    const total = price * (order.quantity || 1);
                    return (
                      <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/20 transition-colors">
                        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">#{order.id}</td>
                        <td className="px-6 py-4 text-gray-800 dark:text-gray-200">{order.customerName || '—'}</td>
                        <td className="px-6 py-4 text-gray-800 dark:text-gray-200">{order.productName || '—'}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{order.quantity}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{formatCurrency(price)}</td>
                        <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">{formatCurrency(total)}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                          {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '—'}
                        </td>
                        <td className="px-6 py-4">
                          {order.status?.toUpperCase() === 'PLACED' ? (
                            <button
                              onClick={() => handleStatusUpdate(order.id, 'DELIVERED')}
                              disabled={updatingId === order.id}
                              className="flex items-center gap-2 px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-lg transition-all disabled:opacity-50"
                            >
                              <Truck className="w-3.5 h-3.5" />
                              {updatingId === order.id ? 'Updating...' : 'Mark Delivered'}
                            </button>
                          ) : (
                            <span className="text-xs font-medium text-gray-400 italic">No actions available</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
