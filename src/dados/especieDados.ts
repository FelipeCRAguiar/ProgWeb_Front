export function montarEspecie(nome, descricao) {
  return {
    name: nome.trim(),
    description: descricao.trim() || undefined,
    active: true,
  };
}

export function prepararOpcoesEspecies(especies) {
  return especies.map((especie) => ({ valor: especie.id, texto: especie.name }));
}