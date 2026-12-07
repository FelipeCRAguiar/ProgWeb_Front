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
  telefone?: string;
  dataNascimento: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  async login(dados: LoginPayload): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/api/auth/login", dados);
    return response.data;
  },

  async register(dados: RegisterPayload): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/api/auth/register", dados);
    return response.data;
  },
};