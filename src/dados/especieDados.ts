export function montarEspecie(nome, descricao) {
  return {
    name: nome.trim(),
    description: descricao.trim() || undefined,
    active: true,
  };
}
