import api from "@/services/api";

const userService = {
  getAll: () => api.get("/api/users").then(res => res.data),
  getById: (id) => api.get(`/api/users/${id}`).then(res => res.data),
  create: (user) => api.post("/api/users", user).then(res => res.data),
  update: (id, user) => api.put(`/api/users/${id}`, user).then(res => res.data),
  remove: (id) => api.delete(`/api/users/${id}`).then(res => res.data),
};

export default userService;
