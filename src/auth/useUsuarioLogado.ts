'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { prepararUsuario } from '@/dados/usuarioDados';
import { buscarMeuUsuario } from '@/services/usuarioService';

export function useUsuarioLogado(perfil?) {
  const router = useRouter();
  const [usuario, setUsuario] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function verificarUsuario() {
      try {
        const dados = await buscarMeuUsuario();
        const usuarioPreparado = prepararUsuario(dados);

        const adminEmPaginaComum = perfil === 'comum' && usuarioPreparado.profile === 'ADMIN';
        const comumEmPaginaAdmin = perfil === 'admin' && usuarioPreparado.profile !== 'ADMIN';

        if (adminEmPaginaComum || comumEmPaginaAdmin) {
          router.replace('/usuario');
          return;
        }

        setUsuario(usuarioPreparado);
      } catch (e) {
        if (e.response?.status === 401) {
          router.replace('/login');
        } else {
          setErro('Erro de autorização');
        }
      }
    }

    verificarUsuario();
  }, [perfil, router]);

  return { usuario, setUsuario, erro };
}
