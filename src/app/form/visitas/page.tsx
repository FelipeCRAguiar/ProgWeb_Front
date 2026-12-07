'use client';

import { usuarioTeste } from '@/auth/testUsuario';
import FormVisita from '@/components/forms/FormVisita';

export default function PaginaNovaVisita() {
  const usuario = usuarioTeste;

  if (!usuario) {
    return <h1>Usuario não encontrado</h1>;
  }

  return <FormVisita usuarioId={usuario.id} />;
}
