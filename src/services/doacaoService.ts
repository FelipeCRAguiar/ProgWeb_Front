import { api } from "@/lib/api";

export async function criarDoacao(doacao) {
  const resposta = await api.post('/donations', doacao);
  return resposta.data;
}
