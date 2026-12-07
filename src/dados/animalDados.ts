
export function prepararOpcoesAnimais(animais) {
  return animais.map((animal) => ({
    valor: animal.id,
    texto: `${animal.name || animal.nome} (nº ${animal.id})`,
  }));
}
