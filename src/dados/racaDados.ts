export const TAMANHOS = [
  { valor: 'PEQUENO', texto: 'Pequeno' },
  { valor: 'MEDIO', texto: 'Médio' },
  { valor: 'GRANDE', texto: 'Grande' },
];

export function montarRaca(nome, tamanho, especieId) {
  return {
    name: nome.trim(),
    size: tamanho,
    speciesId: Number(especieId),
  };
}

export function prepararOpcoesRacas(racas) {
  return racas.map((raca) => ({ valor: raca.id, texto: raca.name }));
}
