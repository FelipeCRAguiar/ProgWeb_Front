import { api } from "@/lib/api";

export async function listarEspecies() {
  const resposta = await api.get('/species', { params: { page: 1, limit: 100 } });
  return resposta.data;
}

export async function criarEspecie(especie) {
  const resposta = await api.post('/species', especie);
  return resposta.data;
}
