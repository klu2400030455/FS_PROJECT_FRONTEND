import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const reviewService = {
  getReviewsByUser: async (userId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/reviews/user/${userId}`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getReviewsByProduct: async (productId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/reviews/product/${productId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createReview: async (reviewData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/reviews`, reviewData, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateReview: async (id, reviewData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/reviews/${id}`, reviewData, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteReview: async (id) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/reviews/${id}`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getArtisanReviews: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/reviews/artisan`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getAllReviews: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/reviews/all`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default reviewService;
