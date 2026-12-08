"use client";

import { useAuth } from "@/contexts/AuthContext";

export default function TestePage() {
  const { signOut } = useAuth();

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-2xl font-bold">Minhas Solicitações de Teste</h1>
      <p className="mt-2 text-sm opacity-80">
        Área protegida: você só vê esta página porque está autenticado com token.
      </p>
      <button
        onClick={signOut}
        className="mt-6 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
        Sair (testar logout)
      </button>
    </main>
  );
}