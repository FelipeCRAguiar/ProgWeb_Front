"use client";

import { useState } from "react";
import axios from "axios";
import { AuthForm } from "@/components/AuthForm";
import { FieldConfig } from "@/components/FormBuilder";
import { useAuth } from "@/contexts/AuthContext";

export default function RegisterPage() {
  const { signUp } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const camposCadastro: FieldConfig[] = [
    {
      name: "nome",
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
      name: "senha",
      label: "Senha",
      type: "password",
      placeholder: "Mínimo 6 caracteres",
      required: true,
      minLength: 6,
    },
    {
      name: "cpf",
      label: "CPF",
      type: "text",
      placeholder: "000.000.000-00",
      required: true,
      minLength: 11,
    },
    {
      name: "telefone",
      label: "Telefone (opcional)",
      type: "tel",
      placeholder: "(00) 00000-0000",
      required: false,
      minLength: 10,
    },
    {
      name: "dataNascimento",
      label: "Data de Nascimento",
      type: "date",
      required: true,
    },
  ];

  async function handleRegister(dados: Record<string, string>) {
    setIsLoading(true);
    setApiError(null);

    try {
      const telefone = dados.telefone?.trim();

      await signUp({
        nome: dados.nome.trim(),
        email: dados.email.trim(),
        senha: dados.senha,
        cpf: dados.cpf.trim(),
        ...(telefone ? { telefone } : {}),
        dataNascimento: dados.dataNascimento,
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