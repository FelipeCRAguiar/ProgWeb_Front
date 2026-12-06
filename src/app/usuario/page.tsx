'use client';

import { useState } from 'react';
import Cartao from '@/components/ui/Cartao';
import InfoUsuario from '@/components/usuario/InfoUsuario';
import { usuarioTeste } from '@/auth/testUsuario';
import FormUsuario from '@/components/usuario/FormUsuario';
import BotoesUsuario from '@/components/usuario/BotoesUsuario';


export default function PaginaUsuario() {
  const [usuario, setUsuario] = useState(usuarioTeste);
  const [editando, setEditando] = useState(false);

  if (!usuario) {
    return <h1>Usuario não encontrado</h1>;;
  }

  function terminarEdicao(usuarioAtualizado) {
    setUsuario(usuarioAtualizado);
    setEditando(false);
  }

  return (
    <Cartao titulo='Informações pessoais'>
      {editando ? (
        <FormUsuario usuario={usuario} aoSalvar={terminarEdicao} aoCancelar={() => setEditando(false)} />
      ) : (
        <InfoUsuario usuario={usuario} aoEditar={() => setEditando(true)} />
      )}

      <BotoesUsuario ehAdmin={usuario.profile === 'ADMIN'} />
    </Cartao>
  );
}
