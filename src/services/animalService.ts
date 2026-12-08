import { api } from "@/lib/api";

export async function listarAnimais() {
  let animais = [];
  let pagina = 1;
  let totalPaginas = 1;

  while (pagina <= totalPaginas) {
    const resposta = await api.get('/api/animals', {
      params: { page: pagina, limit: 100 },
    });

    animais = animais.concat(resposta.data.data);
    totalPaginas = resposta.data.meta.totalPages;
    pagina = pagina + 1;
  }

  return animais;
}

export async function criarAnimal(animal) {
  const resposta = await api.post('/api/animals', animal);
  return resposta.data;
}

export async function adicionarImagemAnimal(animalId, imageUrl) {
  const resposta = await api.post(`/api/animals/${animalId}/images`, { imageUrl });
  return resposta.data;
}
