import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  withCredentials: true, // dùng cookie xác thực Sanctum
});

export default api;
