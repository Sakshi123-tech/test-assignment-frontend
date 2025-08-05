import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:8000", // fallback
  withCredentials: true, // if you're using cookies for auth, otherwise optional
});

export default API;
