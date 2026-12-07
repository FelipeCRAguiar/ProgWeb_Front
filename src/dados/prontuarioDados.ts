import { dataParaApi } from './formatadores';

export const TIPOS_PRONTUARIO = [
  { valor: 'VACINA', texto: 'Vacina' },
  { valor: 'CONSULTA', texto: 'Consulta' },
  { valor: 'CASTRACAO', texto: 'Castração' },
  { valor: 'EXAME', texto: 'Exame' },
];

export function montarProntuario(animalId, tipo, descricao, data, veterinario) {
  return {
    animalId: Number(animalId),
    type: tipo,
    description: descricao.trim(),
    date: dataParaApi(data),
    vaterinaryName: veterinario.trim(),
  };
}
