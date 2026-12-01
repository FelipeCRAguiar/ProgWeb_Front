"use client";

import { useState } from "react";
import { AuthForm } from "../components/AuthForm";
import { FieldConfig } from "../components/FormBuilder";

export default function RegisterPage() {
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

    setTimeout(() => {
      console.log("Dados de cadastro enviados:", dados);
      setIsLoading(false);
    }, 1000);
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