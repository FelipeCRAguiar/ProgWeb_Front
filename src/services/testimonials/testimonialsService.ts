import { api } from "@/lib/api";
import { Depoimento } from "@/data/testimonials/testimonials.mapper";

export type DadosDepoimento = {
  authorName: string;
  text: string;
  photoUrl?: string;
  date: string;
};

export async function listarDepoimentos(): Promise<Depoimento[]> {
  const resposta = await api.get("/testimonials", {
    params: { limit: 100 },
  });
  return resposta.data;
}

export async function criarDepoimento(dados: DadosDepoimento) {
  const resposta = await api.post("/testimonials", dados);
  return resposta.data;
}

export async function atualizarDepoimento(id: number, dados: DadosDepoimento) {
  const resposta = await api.patch(`/testimonials/${id}`, dados);
  return resposta.data;
}

export async function excluirDepoimento(id: number) {
  await api.delete(`/testimonials/${id}`);
}
