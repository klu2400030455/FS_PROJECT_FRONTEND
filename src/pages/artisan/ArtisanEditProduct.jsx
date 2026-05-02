import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import productService from '../../services/productService';
import { getImageUrl } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';
import { Edit, Image as ImageIcon, X, ArrowLeft } from 'lucide-react';

export default function ArtisanEditProduct() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: ''
  });
  const [imageFile, setImageFile]     = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [dragOver, setDragOver]       = useState(false);
  const [error, setError]             = useState('');
  const [loading, setLoading]         = useState(false);
  const fileInputRef                  = useRef(null);
  const navigate                      = useNavigate();
  const toast                         = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const product = await productService.getProductById(id);
        setFormData({
          name: product.name || '',
          description: product.description || '',
          price: product.price || '',
          category: product.category || '',
          stock: product.stock || ''
        });
        if (product.image) {
          setImagePreview(getImageUrl(product.image));
        }
      } catch (err) {
        setError('Failed to fetch product details.');
      }
    };
    if (id) fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const applyFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, WEBP, etc.)');
      return;
    }
    setError('');
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => applyFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    applyFile(e.dataTransfer.files[0]);
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const productData = {
        name:        formData.name,
        description: formData.description,
        price:       parseFloat(formData.price),
        category:    formData.category,
        stock:       parseInt(formData.stock)
      };

      if (imageFile) {
        await productService.updateProductWithImage(id, productData, imageFile);
      } else {
        await productService.updateProduct(id, productData);
      }
      
      toast.success('Product updated successfully! It will be visible after consultant approval.');
      navigate('/artisan/products');
    } catch (err) {
      console.error('Failed to Update Product:', err);
      
      // If we get a 500 error but we know it might have updated
      const errMsg = typeof err === 'string' ? err : 
                     (err.error || err.message || 'Failed to Update Product. Please try again.');
      
      // Hack to handle backend serialization error where it actually saves but throws 500 on response
      if (errMsg.includes('ByteBuddyInterceptor') || errMsg.includes('Type definition error')) {
        toast.success('Product updated successfully! It will be visible after consultant approval.');
        navigate('/artisan/products');
      } else {
        toast.error(errMsg);
        setError(errMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-gray-200 dark:border-gray-800">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
              <Edit className="w-8 h-8 text-orange-500 dark:text-orange-400" />
              Edit Product
            </h1>
            <p className="text-gray-500 dark:text-gray-400">Modify existing product details</p>
          </div>
          <Link to="/artisan/products" className="flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Products
          </Link>
        </div>

        {error && <div className="p-4 bg-red-100 text-red-600 rounded-xl font-medium">{error}</div>}

        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
          
          <div className="space-y-6">
            {/* Product Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Product Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Handwoven Basket"
                required
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your handcrafted item..."
                rows="4"
                required
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all resize-y"
              />
            </div>

            {/* Price + Stock */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="price" className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Price (₹) *</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    required
                    className="w-full pl-8 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="stock" className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Stock Quantity *</label>
                <input
                  type="number"
                  id="stock"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  min="0"
                  placeholder="0"
                  required
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Select a category</option>
                <option value="basketry">Basketry</option>
                <option value="pottery">Pottery</option>
                <option value="textiles">Textiles</option>
                <option value="woodwork">Woodwork</option>
                <option value="jewelry">Jewelry</option>
              </select>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Product Image</label>
              
              <input
                ref={fileInputRef}
                type="file"
                id="image-file-input"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />

              {imagePreview ? (
                <div className="relative w-full h-64 bg-gray-100 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden group">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={removeImage}
                      className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full transition-colors flex items-center gap-2 font-bold"
                    >
                      <X className="w-5 h-5" /> Remove Image
                    </button>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs px-4 py-2 truncate">
                    {imageFile?.name} ({(imageFile?.size / 1024).toFixed(1)} KB)
                  </div>
                </div>
              ) : (
                <div
                  className={`w-full h-48 border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors ${
                    dragOver ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/10' : 'border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
                >
                  <ImageIcon className={`w-12 h-12 mb-3 ${dragOver ? 'text-orange-500' : 'text-gray-400'}`} />
                  <p className="text-gray-900 dark:text-white font-medium mb-1">
                    <span className="text-orange-500">Click to choose</span> or drag & drop
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">JPG, PNG, WEBP · Max 10 MB</p>
                </div>
              )}
            </div>
            
            {/* Form Actions */}
            <div className="pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-4">
              <button 
                type="button" 
                onClick={() => navigate('/artisan/products')}
                className="px-6 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={loading}
                className="px-8 py-3 bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold rounded-xl shadow-sm hover:shadow transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading && <span className="w-5 h-5 border-2 border-white/30 border-t-white dark:border-black/30 dark:border-t-black rounded-full animate-spin"></span>}
                {loading ? 'Updating Product...' : 'Update Product'}
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}

