'use client';

import { useUsuarioLogado } from '@/auth/useUsuarioLogado';
import FormAnimal from '@/components/forms/FormAnimal';

export default function PaginaNovoAnimal() {
  const { usuario, erro } = useUsuarioLogado('admin');

  if (!usuario) {
    return <p>{erro}</p>;
  }

  return <FormAnimal />;
}
