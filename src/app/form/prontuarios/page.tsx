'use client';

import { usuarioTeste } from '@/auth/testUsuario';
import FormProntuario from '@/components/forms/FormProntuario';

export default function PaginaNovoProntuario() {
  const usuario = usuarioTeste;

  if (!usuario) {
    return <h1>Usuario não encontrado</h1>;
  }

  return <FormProntuario />;
}
