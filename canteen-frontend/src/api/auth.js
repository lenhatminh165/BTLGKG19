import api from "./axios";
import axios from "axios";

const base = "http://127.0.0.1:8000";

export async function csrf() {
  await axios.get(`${base}/sanctum/csrf-cookie`, { withCredentials: true });
}
export const getCsrfCookie = async () => {
  await axiosClient.get("/sanctum/csrf-cookie");
};
export async function login(email, password) {
  await csrf();
  return api.post("/login", { email, password });
}

export async function register(data) {
  await csrf();
  return api.post("/register", data);
}

export async function logout() {
  return api.post("/logout");
}

export async function getUser() {
  return api.get("/user");
}
