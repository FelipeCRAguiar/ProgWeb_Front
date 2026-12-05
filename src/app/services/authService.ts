import { api } from "../lib/api";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export const authService = {
  async login(dados: LoginPayload) {
    const response = await api.post("/auth/login", dados);
    return response.data;
  },

  async register(dados: RegisterPayload) {
    const response = await api.post("/users", dados);
    return response.data;
  },
};