import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

api.interceptors.request.use(
  (config) => {
    // Aquí puedes agregar un token de autenticación si lo tienes
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Aquí puedes manejar errores globales, como redirecciones en caso de 401
    if (error.response && error.response.status === 401) {
      // Por ejemplo, redirigir al login
      console.log("No autorizado, redirigiendo al login...");
    }
    return Promise.reject(error);
  },
);

export default api;
