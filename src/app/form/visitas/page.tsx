'use client';

import { useUsuarioLogado } from '@/auth/useUsuarioLogado';
import FormVisita from '@/components/forms/FormVisita';

export default function PaginaNovaVisita() {
  const { usuario, erro } = useUsuarioLogado('comum');

  if (!usuario) {
    return <p>{erro}</p>;
  }

  return <FormVisita usuarioId={usuario.id} />;
}
