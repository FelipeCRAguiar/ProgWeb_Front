import { useEffect, useState } from "react";
import axios from "axios";
import {
  listarDepoimentos,
  criarDepoimento,
  atualizarDepoimento,
  excluirDepoimento,
  DadosDepoimento,
} from "@/services/testimonials/testimonialsService";
import { mapearDepoimento, DepoimentoTela } from "@/data/testimonials/testimonials.mapper";

function mensagemDeErro(erro: unknown) {
  if (axios.isAxiosError(erro)) {
    const status = erro.response?.status;
    if (status === 400) return "Dados inválidos. Confira os campos.";
    if (status === 403) return "Só administradores podem fazer isso.";
    if (status === 404) return "Depoimento não encontrado.";
  }
  return "Não foi possível concluir a ação. Tente de novo.";
}

export function useDepoimentos() {
  const [dados, setDados] = useState<DepoimentoTela[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  async function carregar() {
    setCarregando(true);
    setErro("");
    try {
      const depoimentos = await listarDepoimentos();
      setDados(depoimentos.map((depoimento) => mapearDepoimento(depoimento)));
    } catch {
      setErro("Não foi possível carregar os depoimentos.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(dadosDepoimento: DadosDepoimento, id?: number) {
    try {
      if (id) {
        await atualizarDepoimento(id, dadosDepoimento);
        setMensagem("Depoimento atualizado com sucesso.");
      } else {
        await criarDepoimento(dadosDepoimento);
        setMensagem("Depoimento criado com sucesso.");
      }
      await carregar();
      return true;
    } catch (e) {
      setMensagem(mensagemDeErro(e));
      return false;
    }
  }

  async function excluir(id: number) {
    try {
      await excluirDepoimento(id);
      setMensagem("Depoimento excluído com sucesso.");
      await carregar();
    } catch (e) {
      setMensagem(mensagemDeErro(e));
    }
  }

  return { dados, carregando, erro, mensagem, salvar, excluir };
}
