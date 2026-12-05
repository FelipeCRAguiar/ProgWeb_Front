"use client";

import { useState } from "react";
import axios from "axios";
import { AuthForm } from "../components/AuthForm";
import { FieldConfig } from "../components/FormBuilder";
import { useAuth } from "../contexts/AuthContext";

export default function RegisterPage() {
  const { signUp } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const camposCadastro: FieldConfig[] = [
    {
      name: "name",
      label: "Nome Completo",
      type: "text",
      placeholder: "Seu nome",
      required: true,
    },
    {
      name: "email",
      label: "E-mail",
      type: "email",
      placeholder: "seu@email.com",
      required: true,
    },
    {
      name: "password",
      label: "Senha",
      type: "password",
      placeholder: "Mínimo 6 caracteres",
      required: true,
      minLength: 6,
    },
  ];

  async function handleRegister(dados: Record<string, string>) {
    setIsLoading(true);
    setApiError(null);

    try {
      await signUp({
        name: dados.name,
        email: dados.email,
        password: dados.password,
      });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const mensagem =
          error.response?.data?.message || "Erro ao criar conta.";
        setApiError(Array.isArray(mensagem) ? mensagem[0] : mensagem);
      } else {
        setApiError("Erro inesperado ao cadastrar.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthForm
      titulo="Criar Conta"
      subtitulo="Preencha os dados abaixo para se cadastrar"
      fields={camposCadastro}
      submitLabel="Cadastrar"
      isLoading={isLoading}
      apiError={apiError}
      textoRodape="Já possui uma conta?"
      textoLink="Fazer login"
      hrefLink="/login"
      onSubmit={handleRegister}
    />
  );
}