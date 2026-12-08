
export function prepararOpcoesAnimais(animais) {
  return animais.map((animal) => ({
    valor: animal.id,
    texto: `${animal.name || animal.nome} (nº ${animal.id})`,
  }));
}

export const SEXOS = [
  { valor: 'MACHO', texto: 'Macho' },
  { valor: 'FEMEA', texto: 'Fêmea' },
];

export function montarAnimal(nome, sexo, nascimento, descricao, racaId) {
  return {
    nome: nome.trim(),
    sexo: sexo,
    dataNascimento: nascimento,
    descricao: descricao.trim() || undefined,
    racaId: Number(racaId),
    shelterId: 1,
  };
}