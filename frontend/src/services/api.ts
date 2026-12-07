import axios from "axios";

// PEGA URL DA API
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// PEGA O TOKEN E SE FOR VALIDO, AUTOTIZA COM BEARER TOKEN
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("@yourlogistic:token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
