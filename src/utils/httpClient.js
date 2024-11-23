// src/utils/httpClient.ts
import axiosInstance from './axiosInstance';
// Define the HTTP request methods
// GET request
export const get = async (url, params) => {
    try {
        const response = await axiosInstance.get(url, { params });
        return response.data; // Return only the data
    }
    catch (error) {
        // Handle the error (e.g., log it, display a toast, etc.)
        throw error;
    }
};
// POST request
export const post = async (url, data) => {
    try {
        const response = await axiosInstance.post(url, data);
        return response.data; // Return only the data
    }
    catch (error) {
        // Handle the error
        throw error;
    }
};
// PUT request
export const put = async (url, data) => {
    try {
        const response = await axiosInstance.put(url, data);
        return response.data; // Return only the data
    }
    catch (error) {
        // Handle the error
        throw error;
    }
};
// DELETE request
export const del = async (url, params) => {
    try {
        const response = await axiosInstance.delete(url, { params });
        return response.data; // Return only the data
    }
    catch (error) {
        // Handle the error
        throw error;
    }
};
