import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const productService = {
  getAllProducts: async (params = {}) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products`, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getProductById: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createProduct: async (productData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/products`, productData, {
        headers: { ...getAuthHeader(), 'Content-Type': 'application/json' }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Upload a single image file; returns { imageUrl: "/uploads/products/uuid.jpg" }
   */
  uploadImage: async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await axios.post(`${API_BASE_URL}/products/upload-image`, formData, {
        headers: {
          ...getAuthHeader(),
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data; // { imageUrl }
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Create a product and upload its image in a single multipart request.
   * @param {Object} fields - { name, description, price, category, stock }
   * @param {File}   imageFile - the selected File object (may be null)
   */
  createProductWithImage: async (fields, imageFile) => {
    try {
      const formData = new FormData();
      formData.append('name',        fields.name);
      formData.append('description', fields.description);
      formData.append('price',       fields.price);
      formData.append('category',    fields.category);
      formData.append('stock',       fields.stock);
      if (imageFile) {
        formData.append('image', imageFile);
      }
      const response = await axios.post(`${API_BASE_URL}/products/with-image`, formData, {
        headers: {
          ...getAuthHeader(),
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateProductWithImage: async (id, fields, imageFile) => {
    try {
      const formData = new FormData();
      formData.append('name',        fields.name);
      formData.append('description', fields.description);
      formData.append('price',       fields.price);
      formData.append('category',    fields.category);
      formData.append('stock',       fields.stock);
      // Explicitly set approved to false to require re-verification
      formData.append('approved',    false);
      if (imageFile) {
        formData.append('image', imageFile);
      }
      const response = await axios.put(`${API_BASE_URL}/products/${id}/with-image`, formData, {
        headers: {
          ...getAuthHeader(),
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateProduct: async (id, productData) => {
    try {
      // Set approved to false to require re-verification
      const dataToUpdate = { ...productData, approved: false };
      const response = await axios.put(`${API_BASE_URL}/products/${id}`, dataToUpdate, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/products/${id}`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getProductsByArtisan: async (artisanId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products/artisan/${artisanId}`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  searchProducts: async (query) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products/search`, { 
        params: { q: query },
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getUnapprovedProducts: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products/unapproved`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  approveProduct: async (id) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/products/${id}/approve`, {}, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  rejectProduct: async (id) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/products/${id}/reject`, {}, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default productService;
