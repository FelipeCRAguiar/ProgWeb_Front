'use client';

import { usuarioTeste } from '@/auth/testUsuario';
import FormEspecie from '@/components/forms/FormEspecie';

export default function PaginaNovaEspecie() {
  const usuario = usuarioTeste;

  if (!usuario) {
    return <h1>Usuario não encontrado</h1>;
  }

  return <FormEspecie />;
}
