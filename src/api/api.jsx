import axios from "axios";

const API_BASE = "https://dummyjson.com";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token if present in localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginRequest = (email, password) =>
  api.post("/auth/login", { username: email, password });

export const fetchUsers = () => api.get("/users");
export const fetchUserById = (id) => api.get(`/users/${id}`);
export const fetchProducts = (limit = 10, skip = 0) =>
  api.get(`/products`, { params: { limit, skip } }); // dummyjson supports limit & skip
export const fetchProductById = (id) => api.get(`/products/${id}`);

export default api;
