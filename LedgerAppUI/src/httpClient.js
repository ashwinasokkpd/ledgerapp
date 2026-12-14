import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";
const HttpClient = axios.create({ baseURL: API_BASE_URL, withCredentials: true });

export default HttpClient;
