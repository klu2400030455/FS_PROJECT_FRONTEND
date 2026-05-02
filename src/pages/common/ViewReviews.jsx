import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import reviewService from '../../services/reviewService';
import Loader from '../../components/common/Loader';
import { Star, MessageSquare, User, Package, Calendar, Trash2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/common/ConfirmModal';

export default function ViewReviews() {
  const { user } = useAuth();
  const toast = useToast();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState(null);

  const isAdmin = user?.role === 'admin';
  const isArtisan = user?.role === 'artisan';

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        let data = [];
        if (isAdmin) {
          data = await reviewService.getAllReviews();
        } else if (isArtisan) {
          data = await reviewService.getArtisanReviews();
        }
        setReviews(data || []);
      } catch (err) {
        console.error('Failed to fetch reviews:', err);
        setError('Failed to load reviews.');
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [isAdmin, isArtisan]);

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

  const renderStars = (rating) => {
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < rating ? 'fill-orange-500 text-orange-500 dark:fill-yellow-400 dark:text-yellow-400' : 'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700'}`} 
          />
        ))}
      </div>
    );
  };

  if (loading) return <Loader />;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
            <MessageSquare className="w-8 h-8 text-orange-500 dark:text-yellow-400" />
            {isAdmin ? 'All Product Reviews' : 'My Product Reviews'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            {isAdmin ? 'Monitor and manage all customer feedback across the platform.' : 'See what customers are saying about your handcrafted products.'}
          </p>
        </div>

        {error && <div className="p-4 bg-red-100 text-red-600 rounded-xl mb-6">{error}</div>}

        {reviews.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 p-20 text-center shadow-sm">
             <MessageSquare className="w-16 h-16 text-gray-200 dark:text-gray-800 mx-auto mb-4" />
             <h3 className="text-xl font-bold text-gray-900 dark:text-white">No reviews found</h3>
             <p className="text-gray-500 dark:text-gray-400 mt-2">When customers post reviews, they will appear here.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map(review => (
              <div key={review.id} className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm hover:shadow-md transition-all group relative">
                
                {isAdmin && (
                  <button 
                    onClick={() => handleDeleteClick(review.id)}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 bg-gray-50 dark:bg-gray-800 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                    title="Delete Review"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}

                <div className="flex items-center gap-2 mb-4">
                  {renderStars(review.rating)}
                  <span className="text-sm font-bold text-gray-900 dark:text-white ml-1">{review.rating}.0</span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 italic">
                  "{review.comment}"
                </p>

                <div className="space-y-3 pt-4 border-t border-gray-50 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-yellow-900/30 flex items-center justify-center">
                      <User className="w-4 h-4 text-orange-600 dark:text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Customer</p>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{review.customerName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <Package className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Product</p>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{review.productName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Posted On</p>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        {review.createdAt ? new Date(review.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Recently'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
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
