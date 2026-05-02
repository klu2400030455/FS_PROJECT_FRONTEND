import { useState, useEffect } from 'react';
import Loader from '../../components/common/Loader';
import productService from '../../services/productService';
import { formatCurrency } from '../../utils/formatCurrency';
import { Shield, ArrowLeft, CheckCircle, XCircle, Info, Image as ImageIcon } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function ConsultantVerifyContent() {
  const [pendingProducts, setPendingProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [culturalAspects, setCulturalAspects] = useState({
    authentic: false,
    culturallyAccurate: false,
    heritageFriendly: false
  });
  const toast = useToast();

  useEffect(() => {
    const fetchPendingProducts = async () => {
      try {
        setLoading(true);
        const data = await productService.getUnapprovedProducts();
        setPendingProducts(data || []);
        setError('');
      } catch (err) {
        console.error('Failed to fetch pending products:', err);
        setError('Failed to load pending products. Please refresh the page.');
        setPendingProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPendingProducts();
  }, []);

  const reviewProduct = (product) => {
    setSelectedProduct(product);
    setCulturalAspects({
      authentic: false,
      culturallyAccurate: false,
      heritageFriendly: false
    });
    setFeedback('');
  };

  const approveProduct = async () => {
    if (!culturalAspects.authentic || !culturalAspects.culturallyAccurate) {
      toast.error('Please verify at least "Authentic" and "Culturally Accurate" before approving');
      return;
    }

    setIsProcessing(true);
    try {
      await productService.approveProduct(selectedProduct.id);
      toast.success('Product approved and listed!');
      setPendingProducts(pendingProducts.filter(p => p.id !== selectedProduct.id));
      setSelectedProduct(null);
      setFeedback('');
    } catch (err) {
      console.error('Failed to approve product:', err);
      toast.error('Failed to approve product: ' + (err?.message || 'Please try again.'));
    } finally {
      setIsProcessing(false);
    }
  };

  const rejectProduct = async () => {
    if (!feedback.trim()) {
      toast.error('Please provide feedback for rejection.');
      return;
    }

    setIsProcessing(true);
    try {
      await productService.rejectProduct(selectedProduct.id);
      toast.success('Product rejected. Feedback sent to artisan.');
      setPendingProducts(pendingProducts.filter(p => p.id !== selectedProduct.id));
      setSelectedProduct(null);
      setFeedback('');
    } catch (err) {
      console.error('Failed to reject product:', err);
      toast.error('Failed to reject product: ' + (err?.message || 'Please try again.'));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAspectChange = (aspect) => {
    setCulturalAspects(prev => ({
      ...prev,
      [aspect]: !prev[aspect]
    }));
  };

  if (loading) return <Loader />;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-gray-200 dark:border-gray-800">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-blue-500 dark:text-blue-400" />
              Verify Content
            </h1>
            <p className="text-gray-500 dark:text-gray-400">Ensure products accurately represent traditional crafts and heritage</p>
          </div>
        </div>

        {error && <div className="p-4 bg-red-100 text-red-600 rounded-xl font-medium">{error}</div>}

        {!selectedProduct ? (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Pending Products for Review ({pendingProducts.length})</h2>
            
            {pendingProducts.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-16 text-center shadow-sm">
                <div className="w-24 h-24 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-500 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">All products reviewed!</h3>
                <p className="text-gray-500 dark:text-gray-400">No pending products at this time. Check back later.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pendingProducts.map(product => (
                  <div 
                    key={product.id} 
                    className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
                  >
                    <div className="relative h-48 bg-gray-100 dark:bg-gray-800">
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                          <ImageIcon className="w-10 h-10 mb-2 opacity-50" />
                          <span className="text-xs font-semibold">No Image Provided</span>
                        </div>
                      )}
                      <span className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold capitalize shadow-sm">
                        {product.category}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 truncate" title={product.name}>{product.name}</h3>
                      <div className="space-y-1 mb-4 text-sm text-gray-600 dark:text-gray-400">
                        <p><span className="font-semibold text-gray-900 dark:text-gray-300">Artisan:</span> {product.artisanName || 'Unknown'}</p>
                        <p><span className="font-semibold text-gray-900 dark:text-gray-300">Price:</span> <span className="font-bold text-orange-500 dark:text-orange-400">{formatCurrency(product.price)}</span></p>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 flex-1">
                        {product.description}
                      </p>
                      <button
                        onClick={() => reviewProduct(product)}
                        className="w-full bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-100 text-white dark:text-black font-bold px-4 py-3 rounded-xl transition-colors mt-auto"
                      >
                        Review Product
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="flex items-center gap-2 text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to List
            </button>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Product Display */}
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 lg:p-8 shadow-sm">
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6">{selectedProduct.name}</h2>
                <div className="relative h-64 sm:h-80 bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden mb-6">
                  {selectedProduct.image ? (
                    <img 
                      src={selectedProduct.image} 
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                      <ImageIcon className="w-16 h-16 mb-2 opacity-50" />
                      <span className="font-semibold">No Image Provided</span>
                    </div>
                  )}
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 space-y-3 text-sm">
                  <p><span className="font-bold text-gray-900 dark:text-white block mb-0.5">Artisan</span> <span className="text-gray-600 dark:text-gray-300">{selectedProduct.artisanName || 'Unknown'}</span></p>
                  <p><span className="font-bold text-gray-900 dark:text-white block mb-0.5">Category</span> <span className="text-gray-600 dark:text-gray-300 capitalize">{selectedProduct.category}</span></p>
                  <p><span className="font-bold text-gray-900 dark:text-white block mb-0.5">Price</span> <span className="text-orange-500 font-bold text-base">{formatCurrency(selectedProduct.price)}</span></p>
                  <p><span className="font-bold text-gray-900 dark:text-white block mb-0.5">Materials</span> <span className="text-gray-600 dark:text-gray-300">{selectedProduct.materials || 'Not specified'}</span></p>
                  
                  <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Description</h4>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{selectedProduct.description}</p>
                  </div>
                </div>
              </div>

              {/* Review Form */}
              <div className="bg-blue-50/50 dark:bg-blue-900/10 border-2 border-blue-100 dark:border-blue-900/30 rounded-3xl p-6 lg:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-6 h-6 text-blue-500" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Cultural Verification</h3>
                </div>
                
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm mb-6 border border-gray-100 dark:border-gray-800">
                  <p className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-500" /> Please verify the following aspects:
                  </p>
                  
                  <div className="space-y-3">
                    <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${culturalAspects.authentic ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800'}`}>
                      <input 
                        type="checkbox" 
                        checked={culturalAspects.authentic}
                        onChange={() => handleAspectChange('authentic')}
                        className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span className="font-semibold text-gray-700 dark:text-gray-200">Product is authentic and genuinely handcrafted</span>
                    </label>

                    <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${culturalAspects.culturallyAccurate ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800'}`}>
                      <input 
                        type="checkbox" 
                        checked={culturalAspects.culturallyAccurate}
                        onChange={() => handleAspectChange('culturallyAccurate')}
                        className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span className="font-semibold text-gray-700 dark:text-gray-200">Product accurately represents the culture/heritage</span>
                    </label>

                    <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${culturalAspects.heritageFriendly ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800'}`}>
                      <input 
                        type="checkbox" 
                        checked={culturalAspects.heritageFriendly}
                        onChange={() => handleAspectChange('heritageFriendly')}
                        className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span className="font-semibold text-gray-700 dark:text-gray-200">Product respects cultural heritage and traditions</span>
                    </label>
                  </div>
                </div>

                {/* Feedback Section */}
                <div className="mb-6">
                  <label htmlFor="feedback" className="block font-bold text-gray-900 dark:text-white mb-2">
                    Feedback (Required for rejection)
                  </label>
                  <textarea
                    id="feedback"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Provide constructive feedback for the artisan..."
                    rows="4"
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-y shadow-sm"
                  />
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <button 
                    onClick={approveProduct}
                    disabled={!culturalAspects.authentic || !culturalAspects.culturallyAccurate || isProcessing}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                  >
                    <CheckCircle className="w-5 h-5" />
                    {isProcessing ? 'Processing...' : 'Approve'}
                  </button>
                  
                  <button 
                    onClick={rejectProduct}
                    disabled={isProcessing}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                  >
                    <XCircle className="w-5 h-5" />
                    {isProcessing ? 'Processing...' : 'Reject'}
                  </button>
                </div>

                <button 
                  onClick={() => setSelectedProduct(null)}
                  disabled={isProcessing}
                  className="w-full px-6 py-3.5 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold border border-gray-200 dark:border-gray-700 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
