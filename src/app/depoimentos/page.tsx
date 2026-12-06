"use client";

import { useState } from "react";
import axios from "axios";
import { useDepoimentos } from "@/hooks/useDepoimentos";
import { DepoimentoTela } from "@/data/testimonials/testimonials.mapper";
import {
  criarDepoimento,
  atualizarDepoimento,
  excluirDepoimento,
  DadosDepoimento,
} from "@/services/testimonials/testimonialsService";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { TestimonialForm } from "@/components/testimonials/TestimonialForm";
import { FormModal } from "@/components/FormModal";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { EmptyState } from "@/components/EmptyState";

function mensagemDeErro(erro: unknown) {
  if (axios.isAxiosError(erro)) {
    const status = erro.response?.status;
    if (status === 400) return "Dados inválidos. Confira os campos.";
    if (status === 403) return "Só administradores podem fazer isso.";
    if (status === 404) return "Depoimento não encontrado.";
  }
  return "Não foi possível concluir a ação. Tente de novo.";
}

export default function DepoimentosPage() {
  const { dados, carregando, erro, recarregar } = useDepoimentos();
  const [formAberto, setFormAberto] = useState(false);
  const [depoimentoEditando, setDepoimentoEditando] = useState<DepoimentoTela>();
  const [depoimentoExcluindo, setDepoimentoExcluindo] = useState<DepoimentoTela>();
  const [mensagem, setMensagem] = useState("");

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

  async function salvar(dadosFormulario: DadosDepoimento) {
    try {
      if (depoimentoEditando) {
        await atualizarDepoimento(depoimentoEditando.id, dadosFormulario);
        setMensagem("Depoimento atualizado com sucesso.");
      } else {
        await criarDepoimento(dadosFormulario);
        setMensagem("Depoimento criado com sucesso.");
      }
      fecharForm();
      recarregar();
    } catch (e) {
      setMensagem(mensagemDeErro(e));
    }
  }

  async function confirmarExclusao() {
    if (!depoimentoExcluindo) {
      return;
    }
    try {
      await excluirDepoimento(depoimentoExcluindo.id);
      setMensagem("Depoimento excluído com sucesso.");
      recarregar();
    } catch (e) {
      setMensagem(mensagemDeErro(e));
    } finally {
      setDepoimentoExcluindo(undefined);
    }
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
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
          onSalvar={salvar}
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
