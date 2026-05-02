import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const cartService = {
  getCart: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/cart`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  addToCart: async (productId, quantity = 1) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/cart/add`, 
        { productId, quantity },
        { headers: getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  removeFromCart: async (cartId) => {
    try {
      await axios.delete(`${API_BASE_URL}/cart/${cartId}`, {
        headers: getAuthHeader()
      });
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateQuantity: async (cartId, quantity) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/cart/${cartId}/quantity`,
        { quantity },
        { headers: getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  clearCart: async () => {
    try {
      await axios.delete(`${API_BASE_URL}/cart/clear`, {
        headers: getAuthHeader()
      });
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default cartService;
