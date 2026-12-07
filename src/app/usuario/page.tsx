'use client';

import { useState } from 'react';
import Cartao from '@/components/ui/Cartao';
import InfoUsuario from '@/components/usuario/InfoUsuario';
import FormUsuario from '@/components/usuario/FormUsuario';
import BotoesUsuario from '@/components/usuario/BotoesUsuario';
import { useUsuarioLogado } from '@/auth/useUsuarioLogado';


export default function PaginaUsuario() {
  const { usuario, setUsuario, erro } = useUsuarioLogado();
  const [editando, setEditando] = useState(false);

  if (!usuario) {
    return <p>{erro}</p>;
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
