import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Loader from '../../components/common/Loader';
import ConfirmModal from '../../components/common/ConfirmModal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatCurrency';
import { getImageUrl } from '../../utils/helpers';
import productService from '../../services/productService';
import { PackageSearch, Plus, Edit2, Trash2, Box, BadgeIndianRupee, Tag, ShieldAlert, ShieldCheck } from 'lucide-react';

export default function ArtisanMyProducts() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.getProductsByArtisan(user.id);
        setProducts(data);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    if (user?.id) fetchProducts();
  }, [user?.id]);

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;
    try {
      await productService.deleteProduct(productToDelete.id);
      setProducts(products.filter(p => p.id !== productToDelete.id));
      toast.success(`"${productToDelete.name}" deleted successfully.`);
    } catch (err) {
      toast.error('Failed to delete product.');
    } finally {
      setDeleteModalOpen(false);
      setProductToDelete(null);
    }
  };

  const handleEdit = (productId) => {
    navigate(`/artisan/edit-product/${productId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6 sm:p-10">
        <div className="max-w-7xl mx-auto space-y-6 animate-pulse">
          <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded-xl w-1/4 mb-10"></div>
          <div className="flex gap-4">
            <div className="h-32 bg-gray-200 dark:bg-gray-800 rounded-3xl w-1/2"></div>
            <div className="h-32 bg-gray-200 dark:bg-gray-800 rounded-3xl w-1/2"></div>
          </div>
          <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-3xl w-full"></div>
        </div>
      </div>
    );
  }

  const totalValue = products.reduce((sum, p) => sum + (parseFloat(p.price || 0) * (p.stock || 0)), 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6 sm:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 border-b border-gray-200 dark:border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
              <PackageSearch className="w-8 h-8 text-orange-500 dark:text-yellow-400" />
              My Products
            </h1>
            <p className="text-gray-500 dark:text-gray-400">Manage your handcrafted inventory and listings</p>
          </div>
          <Link to="/artisan/add-product">
            <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold px-6 py-3 rounded-full shadow-sm hover:shadow transition-all">
              <Plus className="w-5 h-5" /> Add New Product
            </button>
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex items-center gap-6">
            <div className="bg-orange-100 dark:bg-orange-900/30 p-4 rounded-2xl text-orange-500 dark:text-orange-400">
              <Box className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Total Products</p>
              <p className="text-3xl font-extrabold text-gray-900 dark:text-white">{products.length}</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex items-center gap-6">
            <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-2xl text-green-500 dark:text-green-400">
              <BadgeIndianRupee className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Inventory Value</p>
              <p className="text-3xl font-extrabold text-gray-900 dark:text-white">{formatCurrency(totalValue)}</p>
            </div>
          </div>
        </div>

        {/* Products Table */}
        {products.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-16 text-center shadow-sm">
            <div className="w-24 h-24 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Box className="w-10 h-10 text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No products yet</h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-8">
              You haven't listed any items for sale. Start showcasing your tribal craftsmanship to the world!
            </p>
            <Link to="/artisan/add-product">
              <button className="bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-100 text-white dark:text-black font-bold px-8 py-3.5 rounded-full shadow-sm hover:shadow transition-all inline-flex items-center gap-2">
                <Plus className="w-5 h-5" /> Create First Product
              </button>
            </Link>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price / Stock</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/20 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={getImageUrl(product.image)}
                            alt={product.name}
                            className="w-14 h-14 rounded-xl object-cover bg-gray-100 dark:bg-gray-800"
                            onError={(e) => { e.target.onerror = null; e.target.src = '/images/products/basket2.avif'; }}
                          />
                          <div>
                            <p className="font-bold text-gray-900 dark:text-white truncate max-w-[200px]" title={product.name}>
                              {product.name}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1">
                              ID: {product.id}
                            </p>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-xs font-semibold">
                          <Tag className="w-3 h-3" /> {product.category || 'N/A'}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <p className="font-extrabold text-orange-500 dark:text-yellow-400">{formatCurrency(product.price)}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-1">{product.stock} in stock</p>
                      </td>

                      <td className="px-6 py-4">
                        {product.approved ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-bold uppercase tracking-wider">
                            <ShieldCheck className="w-3.5 h-3.5" /> Approved
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-xs font-bold uppercase tracking-wider">
                            <ShieldAlert className="w-3.5 h-3.5" /> Pending
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleEdit(product.id)}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            title="Edit Product"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleDeleteClick(product)}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:text-gray-400 dark:hover:text-red-400 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      <ConfirmModal 
        isOpen={deleteModalOpen}
        title="Delete Product"
        message={`Are you sure you want to delete "${productToDelete?.name}"? This will permanently remove it from your inventory.`}
        confirmText="Delete Product"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setProductToDelete(null);
        }}
        variant="danger"
      />
    </div>
  );
}
