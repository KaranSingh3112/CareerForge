import axios from "axios";

const api = axios.create({ baseURL: "/api/auth", timeout: 10000});

export const registerUSer = (details) => api.post("/register", details);
export const loginUSer = (details) => api.post("/login", details);