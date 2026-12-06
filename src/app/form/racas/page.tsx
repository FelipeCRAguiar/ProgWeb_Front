'use client';

import { usuarioTeste } from '@/auth/testUsuario';
import FormRaca from '@/components/forms/FormRaca';

export default function PaginaNovaRaca() {
  const usuario = usuarioTeste;

  if (!usuario) {
    return <h1>Usuario não encontrado</h1>;
  }

  return <FormRaca />;
}
