"use client";

import { useState } from "react";
import { useDepoimentos } from "@/hooks/useDepoimentos";
import { DepoimentoTela } from "@/data/testimonials/testimonials.mapper";
import { DadosDepoimento } from "@/services/testimonials/testimonialsService";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { TestimonialForm } from "@/components/testimonials/TestimonialForm";
import { FormModal } from "@/components/FormModal";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { EmptyState } from "@/components/EmptyState";

export default function DepoimentosPage() {
  const { dados, carregando, erro, mensagem, salvar, excluir } = useDepoimentos();
  const [formAberto, setFormAberto] = useState(false);
  const [depoimentoEditando, setDepoimentoEditando] = useState<DepoimentoTela>();
  const [depoimentoExcluindo, setDepoimentoExcluindo] = useState<DepoimentoTela>();

  function abrirNovo() {
    setDepoimentoEditando(undefined);
    setFormAberto(true);
  }

  function abrirEdicao(depoimento: DepoimentoTela) {
    setDepoimentoEditando(depoimento);
    setFormAberto(true);
  }

  function fecharForm() {
    setFormAberto(false);
    setDepoimentoEditando(undefined);
  }

  async function salvarFormulario(dadosFormulario: DadosDepoimento) {
    const deuCerto = await salvar(dadosFormulario, depoimentoEditando?.id);
    if (deuCerto) {
      fecharForm();
    }
  }

  async function confirmarExclusao() {
    if (depoimentoExcluindo) {
      await excluir(depoimentoExcluindo.id);
    }
    setDepoimentoExcluindo(undefined);
  }

  return (
    <main className="mx-auto max-w-4xl px-6 pb-6 pt-24">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-primary">Depoimentos</h1>
        <button
          type="button"
          onClick={abrirNovo}
          className="rounded bg-primary px-4 py-2 text-white"
        >
          + Novo depoimento
        </button>
      </div>

      {mensagem && <p className="mt-4 rounded bg-white p-3">{mensagem}</p>}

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
              onEditar={abrirEdicao}
              onExcluir={setDepoimentoExcluindo}
            />
          ))}
        </div>
      )}

      <FormModal
        aberto={formAberto}
        titulo={depoimentoEditando ? "Editar depoimento" : "Novo depoimento"}
        onFechar={fecharForm}
      >
        <TestimonialForm
          key={depoimentoEditando ? depoimentoEditando.id : "novo"}
          depoimento={depoimentoEditando}
          onSalvar={salvarFormulario}
          onCancelar={fecharForm}
        />
      </FormModal>

      <ConfirmDialog
        aberto={depoimentoExcluindo !== undefined}
        mensagem={`Tem certeza que deseja excluir o depoimento de ${depoimentoExcluindo?.autor}?`}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setDepoimentoExcluindo(undefined)}
      />
    </main>
  );
}
