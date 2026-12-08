
import api from "@/lib/api";

interface LoginData {
  email: string;
  senha: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

export async function login(data: LoginData): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>("/api/auth/login", data);

  localStorage.setItem("token", response.data.accessToken);

  return response.data;
}

export function logout() {
  localStorage.removeItem("token");
}
