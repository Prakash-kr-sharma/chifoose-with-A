// src/utils/axiosInstance.ts
import axios from 'axios';

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // Base URL for the API (from .env file)
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Add auth token or modify headers here if needed
    const token = localStorage.getItem('token'); // Example of getting a token from localStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    // Handle any request error here
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    // Handle response data if needed
    return response.data;
  },
  (error) => {
    // Handle any response error here (e.g., logging out on 401 error)
    if (error.response?.status === 401) {
      // Example: redirect to login page or logout user
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
