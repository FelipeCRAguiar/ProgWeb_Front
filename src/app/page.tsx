"use client";

import { useState } from "react";
import { PasswordInput } from "./components/PasswordInput";

export default function Home() {
  const [senhaTeste, setSenhaTeste] = useState("");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-bold mb-4 text-gray-800">
          Teste do PasswordInput
        </h2>

        {/* Teste 1: Funcionamento normal */}
        <PasswordInput
          label="Sua Senha"
          name="senha"
          placeholder="Digite algo aqui..."
          value={senhaTeste}
          onChange={(e) => setSenhaTeste(e.target.value)}
        />

        {/* Teste 2: Simulando quando der erro de validação */}
        <PasswordInput
          label="Senha com Erro (Visual)"
          name="senhaErro"
          placeholder="Teste de borda vermelha"
          value="123"
          error="A senha precisa ter no mínimo 6 caracteres."
          onChange={() => {}}
        />

        <p className="mt-4 text-xs text-gray-500">
          Valor digitado em tempo real: <strong>{senhaTeste}</strong>
        </p>
      </div>
    </main>
  );
}