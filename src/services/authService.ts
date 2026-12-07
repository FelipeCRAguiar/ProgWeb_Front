import { api } from "@/lib/api";

export interface LoginPayload {
  email: string;
  senha: string;
}

export interface RegisterPayload {
  nome: string;
  email: string;
  senha: string;
  cpf: string;
  telefone: string;
  dataNascimento: string;
}

export const authService = {
  async login(dados: LoginPayload) {
    const response = await api.post("/api/auth/login", dados);
    return response.data;
  },

  async register(dados: RegisterPayload) {
    const response = await api.post("/api/auth/register", dados);
    return response.data;
  },
};