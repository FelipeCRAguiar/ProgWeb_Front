'use client';

import { useUsuarioLogado } from '@/auth/useUsuarioLogado';
import FormProntuario from '@/components/forms/FormProntuario';

export default function PaginaNovoProntuario() {
  const { usuario, erro } = useUsuarioLogado('admin');

  if (!usuario) {
    return <p>{erro}</p>;
  }

  return <FormProntuario />;
}
