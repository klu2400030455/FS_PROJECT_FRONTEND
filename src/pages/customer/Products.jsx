import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatCurrency';
import { getImageUrl } from '../../utils/helpers';
import productService from '../../services/productService';
import { Filter, ShoppingBag, Eye, AlertCircle, ArchiveX, ShoppingBasket, Container, Scissors, Hammer, Gem, Palette } from 'lucide-react';

const CATEGORIES = [
  { label: 'Basketry', slug: 'basketry', Icon: ShoppingBasket },
  { label: 'Pottery', slug: 'pottery', Icon: Container },
  { label: 'Textiles', slug: 'textiles', Icon: Scissors },
  { label: 'Woodwork', slug: 'woodwork', Icon: Hammer },
  { label: 'Jewelry', slug: 'jewelry', Icon: Gem },
];

export default function Products() {
  const { addToCart } = useCart();
  const toast = useToast();
  const [products, setProducts] = useState(null);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [displayedProducts, setDisplayedProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.getAllProducts();
        setProducts(data || []);
        setError('');
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError('Failed to load products. Please try again later.');
        setProducts([]);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!products) return;
    if (selectedCategory) {
      setDisplayedProducts(products.filter(p => p.category === selectedCategory));
    } else {
      setDisplayedProducts(products);
    }
  }, [products, selectedCategory]);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  // Pre-render skeleton loaders
  if (!products && !error) {
    return (
      <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-10 animate-pulse">
          <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded w-1/4"></div>
          <div className="flex gap-4 overflow-hidden">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-12 bg-gray-200 dark:bg-gray-800 rounded-xl w-32 shrink-0"></div>)}
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="bg-gray-200 dark:bg-gray-800 rounded-3xl h-[400px]"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-6">
        <div className="text-center space-y-4">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Error Loading Products</h2>
          <p className="text-gray-500 dark:text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen pb-20">
      
      {/* ═══════════════════════════════════════
          HEADER & FILTERS
      ═══════════════════════════════════════ */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
            Explore Collection
          </h1>

          <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold transition-all whitespace-nowrap ${
                selectedCategory === null
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <Filter className="w-4 h-4" /> All Products
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat.slug
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <cat.Icon className="w-4 h-4" /> {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          PRODUCT GRID
      ═══════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        <div className="mb-8 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>Showing {displayedProducts.length} results</span>
        </div>

        {displayedProducts.length === 0 ? (
          <div className="text-center py-32 space-y-4">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <ArchiveX className="w-10 h-10 text-gray-400 dark:text-gray-500" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {selectedCategory ? `No products found in ${selectedCategory}` : 'No products available yet'}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              {products.length === 0 
                ? 'Check back soon for new handcrafted items! Products must be created and approved by consultants to display here.'
                : 'Try selecting a different category to see more products.'}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {displayedProducts.map(product => (
              <div key={product.id} className="group bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
                
                {/* Image Wrapper */}
                <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img 
                    src={getImageUrl(product.image)} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={e => { e.target.onerror = null; e.target.src = '/images/products/basket2.avif'; }}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-600 dark:text-yellow-400 shadow-sm uppercase tracking-wider">
                    {product.category || 'Authentic'}
                  </div>
                </div>

                {/* Content Wrapper */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 truncate" title={product.name}>
                    {product.name}
                  </h3>
                  
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 flex-1">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xl font-extrabold text-orange-500 dark:text-yellow-400">
                      {formatCurrency(product.price)}
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                      Stock: {product.stock ?? 1}
                    </span>
                  </div>

                  <div className="flex gap-2 mt-auto">
                    <Link to={`/product/${product.id}`} className="flex-1">
                      <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-orange-200 dark:hover:border-gray-600 transition-all">
                        <Eye className="w-4 h-4" /> View
                      </button>
                    </Link>
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className="flex-[2] flex items-center justify-center gap-2 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black text-sm font-bold shadow-sm hover:shadow transition-all"
                    >
                      <ShoppingBag className="w-4 h-4" /> Add
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
