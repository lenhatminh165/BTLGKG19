import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  withCredentials: true, // 🔒 mang theo cookie Sanctum
});

// Lấy CSRF cookie trước các POST/PUT/DELETE quan trọng (nếu cần)
axiosClient.interceptors.request.use(async (config) => {
  // chỉ gọi nếu là phương thức thay đổi state
  const method = (config.method || "get").toLowerCase();
  if (["post", "put", "patch", "delete"].includes(method)) {
    await axios.get("http://127.0.0.1:8000/sanctum/csrf-cookie", {
      withCredentials: true,
    });
  }
  return config;
});

axiosClient.interceptors.response.use(
  (res) => res.data,
  (err) => Promise.reject(err)
);

export default axiosClient;
