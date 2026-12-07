'use client';

import { usuarioTeste } from '@/auth/testUsuario';
import FormDoacao from '@/components/forms/FormDoacao';

export default function PaginaNovaDoacao() {
  const usuario = usuarioTeste;

  if (!usuario) {
    return <h1>Usuario não encontrado</h1>;
  }

  return <FormDoacao usuarioId={usuario.id} />;
}
