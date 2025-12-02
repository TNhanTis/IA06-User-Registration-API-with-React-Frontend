import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const userService = {
  register: async (email: string, password: string) => {
    const response = await api.post("/user/register", { email, password });
    return response.data;
  },
};

export default api;
