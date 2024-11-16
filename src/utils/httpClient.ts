// src/utils/httpClient.ts
import axiosInstance from './axiosInstance';

// Define the HTTP request methods

// GET request
export const get = async <T>(url: string, params?: Record<string, any>): Promise<T> => {
  try {
    const response = await axiosInstance.get<T>(url, { params });
    return response.data; // Return only the data
  } catch (error) {
    // Handle the error (e.g., log it, display a toast, etc.)
    throw error;
  }
};

// POST request
export const post = async <T>(url: string, data: Record<string, any>): Promise<T> => {
  try {
    const response = await axiosInstance.post<T>(url, data);
    return response.data; // Return only the data
  } catch (error) {
    // Handle the error
    throw error;
  }
};

// PUT request
export const put = async <T>(url: string, data: Record<string, any>): Promise<T> => {
  try {
    const response = await axiosInstance.put<T>(url, data);
    return response.data; // Return only the data
  } catch (error) {
    // Handle the error
    throw error;
  }
};

// DELETE request
export const del = async <T>(url: string, params?: Record<string, any>): Promise<T> => {
  try {
    const response = await axiosInstance.delete<T>(url, { params });
    return response.data; // Return only the data
  } catch (error) {
    // Handle the error
    throw error;
  }
};
