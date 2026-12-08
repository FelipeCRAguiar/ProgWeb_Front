'use client';

import { useState } from 'react';
import Campo from '@/components/ui/Campo';
import { montarAtualizacaoUsuario, prepararUsuario } from '@/dados/usuarioDados';
import { atualizarMeuUsuario, buscarMeuUsuario } from '@/services/usuarioService';

export default function FormUsuario({ usuario, aoSalvar, aoCancelar }) {
  const [nome, setNome] = useState(usuario.nome);
  const [email, setEmail] = useState(usuario.email);
  const [telefone, setTelefone] = useState(usuario.telefone);
  const [aniversario, setAniversario] = useState(usuario.aniversario);
  const [cpf, setCpf] = useState(usuario.cpf);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  async function salvar(evento) {
    evento.preventDefault();
    setErro('');
    setSalvando(true);

    try {
      const dados = montarAtualizacaoUsuario(nome, email, telefone, aniversario, cpf);
      await atualizarMeuUsuario(dados)
      const usuarioAtualizado = await buscarMeuUsuario();
      aoSalvar(prepararUsuario(usuarioAtualizado));
    } catch {
      setErro('Oops! Houve algum problema');
      setSalvando(false);
    }
  }

  const estiloInput = 'w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900';

  return (
    <form onSubmit={salvar} className='rounded border border-gray-300 p-4'>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
        <Campo texto='Nome'>
          <input type='text' className={estiloInput} value={nome} onChange={(e) => setNome(e.target.value)} required />
        </Campo>

        <Campo texto='Email'>
          <input type='email' className={estiloInput} value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Campo>

        <Campo texto='Telefone'>
          <input type='tel' className={estiloInput} value={telefone} onChange={(e) => setTelefone(e.target.value)} />
        </Campo>

        <Campo texto='Aniversário'>
          <input type='date' className={estiloInput} value={aniversario} onChange={(e) => setAniversario(e.target.value)} required />
        </Campo>

        <Campo texto='CPF'>
          <input type='text' maxLength={14} className={estiloInput} value={cpf} onChange={(e) => setCpf(e.target.value)} required />
        </Campo>
      </div>

      {erro && <p className='mt-4 text-sm text-red-600'>{erro}</p>}

      <div className='mt-6 flex justify-end gap-2'>
        <button type='button' onClick={aoCancelar} disabled={salvando} className='rounded bg-gray-200 px-4 py-2 text-center text-sm text-gray-900 hover:bg-gray-300 disabled:opacity-50'>
          Cancelar
        </button>
        <button type='submit' disabled={salvando} className='rounded bg-purple-600 px-4 py-2 text-center text-sm text-white hover:bg-purple-700 disabled:opacity-50'>
          {salvando ? 'Salvando...' : 'Salvar'}
        </button>
      </div>
    </form>
  );
}
