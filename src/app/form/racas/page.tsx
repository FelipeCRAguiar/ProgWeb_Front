'use client';

import { useUsuarioLogado } from '@/auth/useUsuarioLogado';
import FormRaca from '@/components/forms/FormRaca';

export default function PaginaNovaRaca() {
  const { usuario, erro } = useUsuarioLogado('admin');

  if (!usuario) {
    return <p>{erro}</p>;
  }

  return <FormRaca />;
}
