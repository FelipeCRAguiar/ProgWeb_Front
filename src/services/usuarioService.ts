import { api } from "@/lib/api";

export async function buscarMeuUsuario() {
  const resposta = await api.get('/users/me');
  return resposta.data;
}

export async function atualizarMeuUsuario(usuario) {
  const resposta = await api.patch('/users/me', usuario);
  return resposta.data;
}
