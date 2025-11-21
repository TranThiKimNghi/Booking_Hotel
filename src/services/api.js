import axios from "axios";

const api = axios.create({
   baseURL: "http://localhost:8080", // backend URL
});

// 🧩 Thêm token Keycloak nếu có
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🚨 Xử lý lỗi chung (401, 500, ...)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized! Redirect to login...");
      // window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);


export default api;
