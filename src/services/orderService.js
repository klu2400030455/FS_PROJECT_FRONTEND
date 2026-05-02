import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const orderService = {
  getOrders: async () => {
    const response = await axios.get(`${API_BASE_URL}/orders`, {
      headers: getAuthHeader()
    });
    return response.data;
  },

  getAllOrders: async () => {
    const response = await axios.get(`${API_BASE_URL}/orders/all`, {
      headers: getAuthHeader()
    });
    return response.data;
  },

  getArtisanOrders: async () => {
    const response = await axios.get(`${API_BASE_URL}/orders/artisan`, {
      headers: getAuthHeader()
    });
    return response.data;
  },

  getOrderById: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/orders/${id}`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createOrder: async (orderData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/orders`, orderData, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateOrder: async (id, orderData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/orders/${id}`, orderData, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  cancelOrder: async (id) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/orders/${id}`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  updateOrderStatus: async (id, status) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/orders/${id}/status?status=${status}`, {}, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default orderService;
