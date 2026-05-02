import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Loader from '../../components/common/Loader';
import ConfirmModal from '../../components/common/ConfirmModal';
import reviewService from '../../services/reviewService';
import productService from '../../services/productService';
import orderService from '../../services/orderService';
import { Star, MessageSquare, Trash2, ShieldCheck, Filter } from 'lucide-react';

export default function Reviews() {
  const { user } = useAuth();
  const location = useLocation();
  const toast = useToast();
  const [reviews, setReviews] = useState([]);
  const [products, setProducts] = useState([]);
  const [newReview, setNewReview] = useState({ 
    product: location.state?.product || '', 
    productId: location.state?.productId || '',
    rating: 5, 
    comment: '' 
  });
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  
  // Modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch delivered orders to know which products can be reviewed
        const ordersData = await orderService.getOrders();
        const deliveredProducts = (ordersData || [])
          .filter(order => order.status?.toUpperCase() === 'DELIVERED')
          .map(order => ({
            id: order.productId,
            name: order.productName
          }));
        
        // Remove duplicates
        const uniqueProducts = Array.from(new Map(deliveredProducts.map(p => [p.id, p])).values());
        setProducts(uniqueProducts);
        
        if (user?.id) {
          const reviewsData = await reviewService.getReviewsByUser(user.id);
          setReviews(reviewsData || []);
        }
      } catch (err) {
        console.error('Failed to fetch reviews or orders:', err);
        setReviews([]);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user?.id]);

  useEffect(() => {
    if (location.state?.product) {
      setNewReview(prev => ({
        ...prev,
        product: location.state.product,
        productId: location.state.productId
      }));
    }
  }, [location.state]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (!newReview.productId || !newReview.comment.trim()) {
      toast.warning('Please select a product and write a comment');
      return;
    }

    try {
      const reviewData = {
        productId: Number(newReview.productId),
        rating: newReview.rating,
        comment: newReview.comment
      };
      
      const savedReview = await reviewService.createReview(reviewData);
      
      setReviews([savedReview, ...reviews]);
      setNewReview({ product: '', productId: '', rating: 5, comment: '' });
      toast.success('Review submitted successfully!');
    } catch (err) {
      console.error('Failed to submit review:', err);
      toast.error('Failed to submit review. Please try again.');
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < rating ? 'fill-orange-500 text-orange-500 dark:fill-yellow-400 dark:text-yellow-400' : 'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700'}`} 
          />
        ))}
      </div>
    );
  };

  const handleDeleteClick = (id) => {
    setReviewToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (reviewToDelete !== null) {
      try {
        await reviewService.deleteReview(reviewToDelete);
        setReviews(reviews.filter(r => r.id !== reviewToDelete));
        toast.success('Review deleted successfully');
      } catch (err) {
        console.error('Failed to delete review:', err);
        toast.error('Failed to delete review');
      }
    }
    setDeleteModalOpen(false);
    setReviewToDelete(null);
  };

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'highest') return b.rating - a.rating;
    if (sortBy === 'lowest') return a.rating - b.rating;
    return 0;
  });

  if (loading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-950 min-h-[80vh] py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
          <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded w-1/4 mb-10"></div>
          <div className="h-40 bg-gray-200 dark:bg-gray-800 rounded-3xl"></div>
          <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded-3xl"></div>
        </div>
      </div>
    );
  }

  const avgRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 pb-6 border-b border-gray-200 dark:border-gray-800">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
            <MessageSquare className="w-8 h-8 text-orange-500 dark:text-yellow-400" />
            My Reviews
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Share your experience with our handcrafted products</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column: Form & Stats */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold mb-1">Total</p>
                <p className="text-3xl font-extrabold text-gray-900 dark:text-white">{reviews.length}</p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold mb-1">Average</p>
                <div className="flex items-center justify-center gap-1 text-3xl font-extrabold text-orange-500 dark:text-yellow-400">
                  {avgRating} <Star className="w-5 h-5 fill-current" />
                </div>
              </div>
            </div>

            {/* Review Form */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-500" /> Write a Review
              </h2>
              
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Product *</label>
                  <select
                    value={newReview.productId}
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      const selectedProduct = products.find(p => String(p.id) === selectedId) || 
                                            (location.state?.productId === Number(selectedId) ? { name: location.state.product } : null);
                      setNewReview({
                        ...newReview,
                        productId: selectedId,
                        product: selectedProduct ? selectedProduct.name : ''
                      });
                    }}
                    required
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all dark:text-white"
                  >
                    <option value="" className="dark:bg-gray-900">Select a product</option>
                    {location.state?.productId && !products.some(p => p.id === location.state.productId) && (
                      <option value={location.state.productId} className="dark:bg-gray-900">
                        {location.state.product}
                      </option>
                    )}
                    {products.map(p => (
                      <option key={p.id} value={p.id} className="dark:bg-gray-900">
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Rating *</label>
                  <select
                    value={newReview.rating}
                    onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all dark:text-white"
                  >
                    <option value={5} className="dark:bg-gray-900">★★★★★ Excellent</option>
                    <option value={4} className="dark:bg-gray-900">★★★★☆ Good</option>
                    <option value={3} className="dark:bg-gray-900">★★★☆☆ Average</option>
                    <option value={2} className="dark:bg-gray-900">★★☆☆☆ Poor</option>
                    <option value={1} className="dark:bg-gray-900">★☆☆☆☆ Very Poor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Your Review *</label>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                    placeholder="Share your experience..."
                    rows="4"
                    required
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all dark:text-white resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold py-3 rounded-xl shadow-sm transition-all"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Reviews List */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">All Reviews ({reviews.length})</h2>
              
              <div className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-1.5 shadow-sm">
                <Filter className="w-4 h-4 text-gray-400" />
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-sm font-semibold text-gray-700 dark:text-gray-300 focus:outline-none cursor-pointer dark:bg-gray-900"
                >
                  <option value="newest" className="dark:bg-gray-900">Newest First</option>
                  <option value="highest" className="dark:bg-gray-900">Highest Rating</option>
                  <option value="lowest" className="dark:bg-gray-900">Lowest Rating</option>
                </select>
              </div>
            </div>

            {sortedReviews.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <MessageSquare className="w-16 h-16 text-gray-200 dark:text-gray-800 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">No reviews yet</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Be the first to review a product!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedReviews.map(review => (
                  <div key={review.id} className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">{review.productName}</h3>
                        {renderStars(review.rating)}
                      </div>
                      <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800 px-3 py-1 rounded-full">
                        {new Date(review.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                      {review.comment}
                    </p>
                    
                    <div className="flex justify-end">
                      <button 
                        onClick={() => handleDeleteClick(review.id)}
                        className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 px-4 py-2 rounded-xl transition-colors"
                      >
                        <Trash2 className="w-4 h-4" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      <ConfirmModal 
        isOpen={deleteModalOpen}
        title="Delete Review"
        message="Are you sure you want to delete this review? This action cannot be undone."
        confirmText="Delete Review"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setReviewToDelete(null);
        }}
        variant="danger"
      />
    </div>
  );
}
