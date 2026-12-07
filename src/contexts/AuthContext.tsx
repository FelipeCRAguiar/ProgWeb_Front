"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { authService, LoginPayload, RegisterPayload } from "@/services/authService";

interface AuthContextType {
  token: string | null;
  isAuthenticated: boolean;
  isLoadingAuth: boolean;
  signIn: (dados: LoginPayload) => Promise<void>;
  signUp: (dados: RegisterPayload) => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const router = useRouter();

  // Ao abrir o site, verifica se já existe um token salvo no navegador
  useEffect(() => {
    const tokenSalvo = localStorage.getItem("token");
    if (tokenSalvo) {
      setToken(tokenSalvo);
    }
    setIsLoadingAuth(false);
  }, []);

  async function signIn(dados: LoginPayload) {
    const resposta = await authService.login(dados);

    // Pega o token retornado pela API no campo accessToken
    const jwtToken = resposta.accessToken;

    if (!jwtToken) {
      throw new Error("Token não recebido da API.");
    }

    localStorage.setItem("token", jwtToken);
    if (resposta.refreshToken) {
      localStorage.setItem("refreshToken", resposta.refreshToken);
    }
    setToken(jwtToken);

    // Redireciona para a página principal interna do sistema
    router.push("/");
  }

  async function signUp(dados: RegisterPayload) {
    await authService.register(dados);
    // Após cadastrar com sucesso, manda o usuário para fazer login
    router.push("/login");
  }

  function signOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    setToken(null);
    router.push("/login");
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: !!token,
        isLoadingAuth,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}