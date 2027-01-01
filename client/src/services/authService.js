import axios from "axios";

const api = axios.create({ baseURL: "/api/auth", timeout: 10000});

export const registerUSer = (details) => api.post("/register", details);
export const loginUSer = (details) => api.post("/login", details);
export const getCurrentUser = () => api.get("/me");
export const logoutUser = () => api.post("/logout");
export const loginWithGoogle = (credential) => api.post("/google", {credential});