import { api } from "@/lib/api";

export async function criarVisita(visita) {
  const resposta = await api.post('/visits', visita);
  return resposta.data;
}
