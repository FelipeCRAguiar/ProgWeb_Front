'use client';

import { useState } from 'react';
import Cartao from '@/components/ui/Cartao';
import InfoUsuario from '@/components/usuario/InfoUsuario';
import { usuarioTeste } from '@/auth/testUsuario';

export default function PaginaUsuario() {
  const [usuario, setUsuario] = useState(usuarioTeste);

  if (!usuario) {
    return <h1>Usuario não encontrado</h1>;
  }

  return (
    <Cartao titulo='Informações pessoais'>
      <InfoUsuario usuario={usuario} />
    </Cartao>
  );
}
