"use client";

import { useDepoimentos } from "@/hooks/useDepoimentos";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { EmptyState } from "@/components/EmptyState";

export default function DepoimentosPage() {
  const { dados, carregando, erro } = useDepoimentos();

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-3xl font-bold text-primary">Depoimentos</h1>

      {carregando && <p className="mt-6">Carregando...</p>}

      {erro && <p className="mt-6 text-error">{erro}</p>}

      {!carregando && !erro && dados.length === 0 && (
        <EmptyState mensagem="Nenhum depoimento cadastrado." />
      )}

      {!carregando && !erro && dados.length > 0 && (
        <div className="mt-6 flex flex-col gap-4">
          {dados.map((depoimento) => (
            <TestimonialCard
              key={depoimento.id}
              depoimento={depoimento}
              onEditar={() => {}}
              onExcluir={() => {}}
            />
          ))}
        </div>
      )}
    </main>
  );
}
