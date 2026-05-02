import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const userService = {
  getAllUsers: async () => {
    const response = await axios.get(`${API_BASE_URL}/users`, {
      headers: getAuthHeader()
    });
    return response.data;
  },

  getUserById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/users/${id}`, {
      headers: getAuthHeader()
    });
    return response.data;
  },

  deleteUser: async (id) => {
    await axios.delete(`${API_BASE_URL}/users/${id}`, {
      headers: getAuthHeader()
    });
  }
};

export default userService;
