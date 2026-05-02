import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatCurrency';
import { getImageUrl } from '../../utils/helpers';
import orderService from '../../services/orderService';
import { ShoppingCart, Trash2, ArrowRight, Minus, Plus, CreditCard, ShoppingBag } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [showCheckout, setShowCheckout] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutData, setCheckoutData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card'
  });

  const handleCheckoutChange = (e) => {
    const { name, value } = e.target;
    setCheckoutData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!checkoutData.fullName || !checkoutData.email || !checkoutData.address) {
      toast.warning('Please fill in all required fields before placing your order.');
      return;
    }
    if (cart.length === 0) {
      toast.warning('Your cart is empty. Add some items first!');
      return;
    }
    setIsProcessing(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          productId: item.productId || item.id,
          quantity: item.quantity,
          price: item.productPrice || item.price
        })),
        shippingAddress: checkoutData.address,
        shippingCity: checkoutData.city,
        shippingZipCode: checkoutData.zipCode,
        paymentMethod: checkoutData.paymentMethod,
        totalAmount: subtotal + tax + shipping
      };
      await orderService.createOrder(orderData);
      toast.success('Order placed successfully!');
      clearCart();
      setShowCheckout(false);
      navigate('/customer/orders');
    } catch (err) {
      console.error('Failed to create order:', err);
      toast.error(err?.error || 'Failed to place order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const subtotal = getTotal();
  const tax = subtotal * 0.1; // 10% tax
  const shipping = 5;
  const total = subtotal + tax + shipping;

  if (cart.length === 0 && !showCheckout) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 px-6 text-center">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
          <ShoppingCart className="w-10 h-10 text-gray-400 dark:text-gray-500" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm">
          Add some beautiful handcrafted tribal items to your cart!
        </p>
        <Link to="/products">
          <button className="bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold px-8 py-3.5 rounded-full shadow-sm hover:shadow transition-all flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" /> Continue Shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
          <ShoppingCart className="w-8 h-8 text-orange-500 dark:text-yellow-400" />
          Shopping Cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Cart Items List */}
          <div className="lg:w-2/3 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-6 shadow-sm relative pr-12">
                
                <img
                  src={getImageUrl(item.productImage || item.image)}
                  alt={item.productName || item.name}
                  className="w-24 h-24 object-cover rounded-xl bg-gray-50 dark:bg-gray-800 shrink-0"
                  onError={e => { e.target.onerror = null; e.target.src = '/images/products/basket2.avif'; }}
                />
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate" title={item.productName || item.name}>
                    {item.productName || item.name}
                  </h3>
                  <p className="text-orange-500 dark:text-yellow-400 font-semibold mt-1">
                    {formatCurrency(item.productPrice || item.price)}
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 rounded-full p-1 border border-gray-200 dark:border-gray-700">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-6 text-center font-bold text-gray-900 dark:text-white text-sm">
                    {item.quantity}
                  </span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="w-24 text-right font-extrabold text-gray-900 dark:text-white hidden md:block">
                  {formatCurrency((item.productPrice || item.price) * item.quantity)}
                </div>

                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="absolute top-4 right-4 sm:top-auto sm:right-6 text-gray-400 hover:text-red-500 transition-colors p-2"
                  title="Remove item"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}

            {!showCheckout && (
              <div className="flex justify-between items-center pt-4">
                <button onClick={clearCart} className="text-red-500 hover:text-red-600 text-sm font-semibold flex items-center gap-2 transition">
                  <Trash2 className="w-4 h-4" /> Empty Cart
                </button>
                <Link to="/products" className="text-orange-500 hover:text-orange-600 dark:text-yellow-400 dark:hover:text-yellow-500 text-sm font-semibold transition">
                  Continue Shopping
                </Link>
              </div>
            )}
          </div>

          {/* Order Summary / Checkout */}
          <div className="lg:w-1/3">
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 md:p-8 shadow-sm sticky top-24">
              
              {!showCheckout ? (
                <>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                    Order Summary
                  </h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>Subtotal</span>
                      <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>Tax (10%)</span>
                      <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(tax)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>Shipping</span>
                      <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(shipping)}</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 dark:border-gray-800 pt-4 mb-8">
                    <div className="flex justify-between items-end">
                      <span className="text-gray-900 dark:text-white font-bold">Total</span>
                      <span className="text-2xl font-extrabold text-orange-500 dark:text-yellow-400">{formatCurrency(total)}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setShowCheckout(true)}
                    className="w-full bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold py-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout <ArrowRight className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <form onSubmit={handleCheckout} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4 mb-2">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Checkout</h2>
                    <button type="button" onClick={() => setShowCheckout(false)} className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                      Back to Summary
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={checkoutData.fullName}
                      onChange={handleCheckoutChange}
                      required
                      className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={checkoutData.email}
                      onChange={handleCheckoutChange}
                      required
                      className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Shipping Address</label>
                    <input
                      type="text"
                      name="address"
                      value={checkoutData.address}
                      onChange={handleCheckoutChange}
                      required
                      className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">City</label>
                      <input
                        type="text"
                        name="city"
                        value={checkoutData.city}
                        onChange={handleCheckoutChange}
                        required
                        className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Zip Code</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={checkoutData.zipCode}
                        onChange={handleCheckoutChange}
                        required
                        className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Payment Method</label>
                    <select
                      name="paymentMethod"
                      value={checkoutData.paymentMethod}
                      onChange={handleCheckoutChange}
                      className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="card">Credit/Debit Card</option>
                      <option value="upi">UPI</option>
                      <option value="netbanking">Net Banking</option>
                      <option value="wallet">Digital Wallet</option>
                    </select>
                  </div>

                  <button 
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold py-3.5 rounded-xl shadow-sm transition-all mt-6 disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-5 h-5" />
                    {isProcessing ? 'Processing...' : `Pay ${formatCurrency(total)}`}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
