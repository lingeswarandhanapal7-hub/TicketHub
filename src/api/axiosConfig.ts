import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://api.tickethub.example.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach auth token
axiosInstance.interceptors.request.use(
  async (config) => {
    // Add token from Redux or local storage if needed in real app
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle global errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance;
