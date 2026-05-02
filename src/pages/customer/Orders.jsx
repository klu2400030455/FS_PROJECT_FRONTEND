import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatCurrency';
import orderService from '../../services/orderService';
import ConfirmModal from '../../components/common/ConfirmModal';
import { Package, RotateCcw, XCircle, Clock, Filter, AlertCircle, ShoppingBag, MessageSquare } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Orders() {
  const { addToCart } = useCart();
  const toast = useToast();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [orderToCancel, setOrderToCancel] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getOrders();
        setOrders(data || []);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
        setError('Failed to load orders. Please try again later.');
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter(o => (o.status || '').toLowerCase() === statusFilter.toLowerCase());

  const handleReorder = (item) => {
    addToCart({
      id: item.productId,
      name: item.productName,
      price: item.price,
      quantity: item.quantity
    });
  };

  const handleCancelClick = (orderId) => {
    setOrderToCancel(orderId);
    setCancelModalOpen(true);
  };

  const handleConfirmCancel = async () => {
    if (!orderToCancel) return;
    try {
      await orderService.cancelOrder(orderToCancel);
      setOrders(orders.map(o => o.id === orderToCancel ? { ...o, status: 'cancelled' } : o));
      toast.success('Order cancelled successfully');
    } catch (err) {
      console.error('Failed to cancel order:', err);
      toast.error('Failed to cancel order. Please try again.');
    } finally {
      setCancelModalOpen(false);
      setOrderToCancel(null);
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-950 min-h-[80vh] py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
          <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded w-1/4 mb-10"></div>
          {[1, 2, 3].map(i => (
            <div key={i} className="h-40 bg-gray-200 dark:bg-gray-800 rounded-2xl w-full"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 dark:bg-gray-950 min-h-[60vh] flex flex-col items-center justify-center px-6">
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Error Loading Orders</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">{error}</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    const s = (status || '').toLowerCase();
    if (s === 'delivered') return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    if (s === 'cancelled') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    if (s === 'shipped') return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
    return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-yellow-400';
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-5xl mx-auto">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 border-b border-gray-200 dark:border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
              <Package className="w-8 h-8 text-orange-500 dark:text-yellow-400" />
              My Orders
            </h1>
            <p className="text-gray-500 dark:text-gray-400">View and manage your purchase history</p>
          </div>

          <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2 shadow-sm">
            <Filter className="w-4 h-4 text-gray-400" />
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-sm font-semibold text-gray-700 dark:text-gray-300 focus:outline-none cursor-pointer dark:bg-gray-900"
            >
              <option value="all" className="bg-white dark:bg-gray-900">All Orders</option>
              <option value="placed" className="bg-white dark:bg-gray-900">Placed</option>
              <option value="shipped" className="bg-white dark:bg-gray-900">Shipped</option>
              <option value="delivered" className="bg-white dark:bg-gray-900">Delivered</option>
              <option value="cancelled" className="bg-white dark:bg-gray-900">Cancelled</option>
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              No {statusFilter !== 'all' ? statusFilter : ''} orders yet.
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-8">Start exploring our tribal crafts collection!</p>
            <Link to="/products">
              <button className="bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold px-8 py-3.5 rounded-full shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 mx-auto">
                <ShoppingBag className="w-4 h-4" /> Start Shopping
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map(order => (
              <div key={order.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                
                <div className="bg-gray-50 dark:bg-gray-800/50 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">Order #{order.id}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${getStatusColor(order.status)}`}>
                    {order.status || 'Unknown'}
                  </span>
                </div>

                <div className="p-6 flex flex-col md:flex-row gap-6 items-center justify-between">
                  <div className="flex-1 space-y-2 w-full">
                    <p className="text-sm">
                      <span className="text-gray-500 dark:text-gray-400 font-medium">Product:</span>{' '}
                      <span className="font-bold text-gray-900 dark:text-white">{order.productName}</span>
                    </p>
                    <p className="text-sm">
                      <span className="text-gray-500 dark:text-gray-400 font-medium">Quantity:</span>{' '}
                      <span className="font-semibold text-gray-900 dark:text-white">{order.quantity}</span>
                    </p>
                    <p className="text-sm">
                      <span className="text-gray-500 dark:text-gray-400 font-medium">Price:</span>{' '}
                      <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(order.price)}</span>
                    </p>
                  </div>

                  <div className="w-full md:w-auto text-left md:text-right">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium uppercase tracking-wider">Subtotal</p>
                    <p className="text-2xl font-extrabold text-orange-500 dark:text-yellow-400 mb-4">
                      {formatCurrency(order.price * order.quantity)}
                    </p>

                    <div className="flex gap-3 justify-start md:justify-end">
                      {(order.status || '').toLowerCase() === 'delivered' && (
                        <button
                          onClick={() => handleReorder(order)}
                          className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-xl text-sm font-semibold transition"
                        >
                          <RotateCcw className="w-4 h-4" /> Reorder
                        </button>
                      )}
                      {(order.status || '').toLowerCase() === 'delivered' && (
                        <button
                          onClick={() => navigate('/customer/reviews', { state: { product: order.productName, productId: order.productId } })}
                          className="flex items-center gap-2 bg-orange-100 hover:bg-orange-200 dark:bg-yellow-900/20 dark:hover:bg-yellow-900/40 text-orange-600 dark:text-yellow-400 px-4 py-2 rounded-xl text-sm font-semibold transition"
                        >
                          <MessageSquare className="w-4 h-4" /> Write Review
                        </button>
                      )}
                      {(order.status || '').toLowerCase() === 'placed' && (
                        <button
                          onClick={() => handleCancelClick(order.id)}
                          className="flex items-center gap-2 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 px-4 py-2 rounded-xl text-sm font-semibold transition"
                        >
                          <XCircle className="w-4 h-4" /> Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
      
      <ConfirmModal 
        isOpen={cancelModalOpen}
        title="Cancel Order"
        message="Are you sure you want to cancel this order? This action cannot be undone."
        confirmText="Cancel Order"
        cancelText="Keep Order"
        onConfirm={handleConfirmCancel}
        onCancel={() => {
          setCancelModalOpen(false);
          setOrderToCancel(null);
        }}
        variant="danger"
      />
    </div>
  );
}
