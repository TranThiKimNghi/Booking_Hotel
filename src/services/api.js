import axios from "axios";
import { AiTwotoneUnlock } from "react-icons/ai";

const api = axios.create({
  baseURL: "http://localhost:8c080/api", // Kong Gateway route
  headers: {
    "Content-Type": "application/json",
  },
});
export default api;
