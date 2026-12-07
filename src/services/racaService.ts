import { api } from "@/lib/api";

export async function listarRacas() {
  const resposta = await api.get('/race', { params: { page: 1, limit: 100 } });
  return resposta.data;
}

export async function criarRaca(raca) {
  const resposta = await api.post('/race', raca);
  return resposta.data;
}
