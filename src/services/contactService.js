import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const contactService = {
  submitContact: async (contactData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/contact`, contactData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getAllContacts: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/contact`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteContact: async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/contact/${id}`, {
        headers: getAuthHeader()
      });
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default contactService;
