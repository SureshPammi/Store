import axios from "axios";

const API_URL = "https://fakestoreapi.com/products";

export const getProducts = async () => {
    const response = await axios.get(API_URL);
    return response.data;
}
export const getProductById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
}
export const getProductsByCategory = async (category) => {
    const response = await axios.get(`${API_URL}/category/${category}`);
    return response.data;
}
export const searchProducts = async (query) => {
    const response = await axios.get(`${API_URL}?search=${query}`);
    return response.data;
}
export const sortProducts = async (sortBy) => {
    const response = await axios.get(`${API_URL}?sort=${sortBy}`);
    return response.data;
}
export const filterProducts = async (filters) => {
    const response = await axios.get(`${API_URL}?${new URLSearchParams(filters)}`);
    return response.data;
}