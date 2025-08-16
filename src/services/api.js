import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});

export const getFoodItems = async () => {
  try {
    const response = await api.get('/food-items');
    return response.data;
  } catch (error) {
    console.error('Error fetching food items:', error);
    throw error;
  }
};

export const getStaffMembers = async () => {
  try {
    const response = await api.get('/staff');
    return response.data;
  } catch (error) {
    console.error('Error fetching staff members:', error);
    throw error;
  }
};

export default api; 