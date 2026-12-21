import { LOCAL_STORAGE_KEY } from "@/contexts/AuthProvider";
import axios from "axios";

// PEGA URL DA API
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// PEGA O TOKEN E SE FOR VALIDO, AUTOTIZA COM BEARER TOKEN
api.interceptors.request.use((config) => {
  const storedUser = localStorage.getItem("@yourlogistic:user");

  if (storedUser) {
    const { token } = JSON.parse(storedUser);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// RESPOSTA: se a API disser 401, a sessão acabou
api.interceptors.response.use(
  (response) => response, // sucesso: não faz nada
  (error) => {
    // O login também devolve 401 quando a senha está errada.
    // Nesse caso não deslogamos, só deixamos a tela mostrar o erro.
    const isLoginRequest = error.config?.url === "/sessions";

    if (error.response?.status === 401 && !isLoginRequest) {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      window.location.href = "/login"; // recarrega e começa deslogado
    }

    return Promise.reject(error);
  },
);
