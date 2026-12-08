import { api } from "@/lib/api";

export async function criarProntuario(prontuario) {
  const resposta = await api.post('/medical-records', prontuario);
  return resposta.data;
}
