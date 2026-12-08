
export const TIPOS_DOACAO = [
  { valor: 'RACAO', texto: 'Ração' },
  { valor: 'DINHEIRO', texto: 'Dinheiro' },
  { valor: 'MEDICAMENTO', texto: 'Medicamento' },
  { valor: 'OUTRO', texto: 'Outro' },
];

export function montarDoacao(usuarioId, tipo, valor, descricao) {
  if (valor !== '' && (!Number.isInteger(Number(valor)) || Number(valor) <= 0)) {
    throw new Error('O valor precisa ser um número inteiro maior que zero.');
  }

  return {
    userId: usuarioId,
    shelterId: 1,
    type: tipo,
    value: valor === '' ? undefined : Number(valor),
    description: descricao.trim() || undefined,
  };
}
