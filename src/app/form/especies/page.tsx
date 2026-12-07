'use client';

import { useUsuarioLogado } from '@/auth/useUsuarioLogado';
import FormEspecie from '@/components/forms/FormEspecie';

export default function PaginaNovaEspecie() {
  const { usuario, erro } = useUsuarioLogado('admin');

  if (!usuario) {
    return <p>{erro}</p>;
  }

  return <FormEspecie />;
}
