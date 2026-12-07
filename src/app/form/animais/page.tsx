'use client';

import { usuarioTeste } from '@/auth/testUsuario';
import FormAnimal from '@/components/forms/FormAnimal';

export default function PaginaNovoAnimal() {
  const usuario = usuarioTeste;

  if (!usuario) {
    return <h1>Usuario não encontrado</h1>;
  }

  return <FormAnimal />;
}
