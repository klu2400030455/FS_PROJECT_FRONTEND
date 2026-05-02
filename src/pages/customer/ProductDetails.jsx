import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatCurrency';
import { getImageUrl } from '../../utils/helpers';
import productService from '../../services/productService';
import { ArrowLeft, ShoppingBag, CheckCircle, Package, User } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState('');
  const { addToCart } = useCart();
  const toast = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productService.getProductById(id);
        setProduct(data);
        setMainImage(data.image || '');
      } catch (err) {
        console.error('Failed to fetch product:', err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAdd = () => {
    addToCart(product);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 animate-pulse">
          <div className="flex-1 bg-gray-200 dark:bg-gray-800 rounded-3xl h-[500px]"></div>
          <div className="flex-1 space-y-6 pt-8">
            <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded w-3/4"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-1/4"></div>
            <div className="h-32 bg-gray-200 dark:bg-gray-800 rounded w-full"></div>
            <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded-xl w-full mt-8"></div>
          </div>
        </div>
      </div>
    );
  }
  
  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 px-6">
        <Package className="w-16 h-16 text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Product not found</h2>
        <Link to="/products" className="mt-4 text-orange-500 hover:text-orange-600 font-semibold flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        
        <Link to="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-500 dark:text-gray-400 dark:hover:text-yellow-400 font-medium mb-8 transition">
          <ArrowLeft className="w-4 h-4" /> Back to Collection
        </Link>

        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm flex flex-col md:flex-row">
          
          {/* Image */}
          <div className="md:w-1/2 bg-gray-100 dark:bg-gray-800 relative">
            <img 
              src={getImageUrl(mainImage)} 
              alt={product.name} 
              className="w-full h-full object-cover min-h-[400px] md:min-h-[600px]"
              onError={(e) => { e.target.onerror = null; e.target.src = '/images/products/basket2.avif'; }}
            />
            <div className="absolute top-6 left-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-orange-600 dark:text-yellow-400 shadow-sm uppercase tracking-widest">
              {product.category || 'Authentic'}
            </div>
          </div>

          {/* Details */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
              {product.name}
            </h1>
            
            <p className="text-3xl font-bold text-orange-500 dark:text-yellow-400 mb-6">
              {formatCurrency(product.price)}
            </p>
            
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8 flex-1">
              {product.description}
            </p>

            <div className="space-y-4 mb-10 bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl">
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <User className="w-5 h-5 text-gray-400" />
                <span className="font-semibold">Artisan:</span>
                <span>{product.artisanName || 'Traditional Craftsman'}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <Package className="w-5 h-5 text-gray-400" />
                <span className="font-semibold">Availability:</span>
                <span className={product.stock > 0 ? "text-green-600 dark:text-green-400" : "text-red-500"}>
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <CheckCircle className="w-5 h-5 text-gray-400" />
                <span className="font-semibold">Authenticity:</span>
                <span>Verified Handmade</span>
              </div>
            </div>

            <button 
              onClick={handleAdd}
              disabled={product.stock <= 0}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold text-lg shadow-sm hover:shadow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingBag className="w-5 h-5" />
              {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
}
