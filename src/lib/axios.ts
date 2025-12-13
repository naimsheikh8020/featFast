import axios from "axios";
import { useAuthStore } from "../store/auth";


export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "ngrok-skip-browser-warning": "true",
  },
});

// ✅ Attach access token automatically
api.interceptors.request.use(
  (config) => {
    const access = useAuthStore.getState().access;

    if (access) {
      config.headers.Authorization = `Bearer ${access}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);
