"use client";

import { useState } from "react";
import axios from "axios";
import { AuthForm } from "@/components/AuthForm";
import { FieldConfig } from "@/components/FormBuilder";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const { signIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const camposLogin: FieldConfig[] = [
    {
      name: "email",
      label: "E-mail",
      type: "email",
      placeholder: "Digite seu e-mail",
      required: true,
    },
    {
      name: "senha",
      label: "Senha",
      type: "password",
      placeholder: "Digite sua senha",
      required: true,
      minLength: 6,
    },
  ];

  async function handleLogin(dados: Record<string, string>) {
    setIsLoading(true);
    setApiError(null);

    try {
      await signIn({ email: dados.email.trim(), senha: dados.senha });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const mensagem =
          error.response?.data?.message || "E-mail ou senha inválidos.";
        setApiError(Array.isArray(mensagem) ? mensagem[0] : mensagem);
      } else {
        setApiError("Erro inesperado ao tentar entrar.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthForm
      titulo="Entrar"
      subtitulo="Acesse sua conta para continuar"
      fields={camposLogin}
      submitLabel="Entrar"
      isLoading={isLoading}
      apiError={apiError}
      textoRodape="Ainda não tem conta?"
      textoLink="Cadastre-se"
      hrefLink="/register"
      onSubmit={handleLogin}
    />
  );
}