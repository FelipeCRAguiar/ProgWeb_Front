'use client';

import { useState } from 'react';
import Campo from '@/components/ui/Campo';
import { montarEspecie } from '@/dados/especieDados';
import FormBase from './FormBase';
import { criarEspecie } from '@/services/especieService';

export default function FormEspecie() {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');

  async function enviar() {
    await criarEspecie(montarEspecie(nome, descricao));
    setNome('');
    setDescricao('');
    return 'Espécie cadastrada!';
  }

  return (
    <FormBase titulo='Cadastrar espécie' aoEnviar={enviar}>
      <Campo texto='Nome'>
        <input type='text' maxLength={50} className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={nome} onChange={(e) => setNome(e.target.value)} required />
      </Campo>

      <Campo texto='Descrição (opcional)'>
        <textarea rows={3} maxLength={254} className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      </Campo>

    </FormBase>
  );
}
