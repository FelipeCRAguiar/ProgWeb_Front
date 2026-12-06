'use client';

import { useState } from 'react';
import Link from 'next/link';
import Cartao from '@/components/ui/Cartao';

export default function FormBase({ titulo, aoEnviar, children }) {
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  async function enviar(evento) {
    evento.preventDefault();
    setErro('');
    setSucesso('');
    setEnviando(true);

    try {
      const mensagem = await aoEnviar();
      setSucesso(mensagem);
    } catch {
      setErro('Oops! Houve algum problema');
    }

    setEnviando(false);
  }

  return (
    <Cartao titulo={titulo}>
      <form onSubmit={enviar} className='mx-auto flex max-w-md flex-col gap-4'>
        {children}

        {erro && <p className='text-sm text-red-600'>{erro}</p>}
        {sucesso && <p className='text-sm text-green-700'>{sucesso}</p>}

        <div className='flex justify-between'>
          <Link href='/usuario' className='rounded bg-gray-200 px-4 py-2 text-center text-sm text-gray-900 hover:bg-gray-300 disabled:opacity-50'>
            Voltar
          </Link>
          <button type='submit' disabled={enviando} className='rounded bg-purple-600 px-4 py-2 text-center text-sm text-white hover:bg-purple-700 disabled:opacity-50'>
            {enviando ? 'Enviando...' : 'Enviar'}
          </button>
        </div>
      </form>
    </Cartao>
  );
}
