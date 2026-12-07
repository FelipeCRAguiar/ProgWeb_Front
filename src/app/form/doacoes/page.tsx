'use client';

import { useUsuarioLogado } from '@/auth/useUsuarioLogado';
import FormDoacao from '@/components/forms/FormDoacao';

export default function PaginaNovaDoacao() {
  const { usuario, erro } = useUsuarioLogado('comum');

  if (!usuario) {
    return <p>{erro}</p>;
  }

  return <FormDoacao usuarioId={usuario.id} />;
}
