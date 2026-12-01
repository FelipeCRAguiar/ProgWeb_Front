"use client";

import { useState } from "react";
import { AuthForm } from "../components/AuthForm";
import { FieldConfig } from "../components/FormBuilder";

export default function LoginPage() {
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
      name: "password",
      label: "Senha",
      type: "password",
      placeholder: "Digite sua senha",
      required: true,
    },
  ];

  async function handleLogin(dados: Record<string, string>) {
    setIsLoading(true);
    setApiError(null);

    // Simulação temporária até conectarmos com a API do grupo
    setTimeout(() => {
      console.log("Dados de login enviados:", dados);
      setIsLoading(false);
      // Descomente a linha abaixo se quiser testar o alerta de erro da API:
      // setApiError("E-mail ou senha inválidos.");
    }, 1000);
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