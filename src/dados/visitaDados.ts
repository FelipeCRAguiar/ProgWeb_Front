
export function montarVisita(usuarioId, data, hora) {
  return {
    userId: usuarioId,
    shelterId: 1,
    visitDate: `${data}T${hora}:00.000Z`,
  };
}
