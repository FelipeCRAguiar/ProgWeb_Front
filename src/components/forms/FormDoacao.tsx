'use client';

import { useState } from 'react';
import Campo from '@/components/ui/Campo';
import Selecao from '@/components/ui/Selecao';
import { montarDoacao, TIPOS_DOACAO } from '@/dados/doacaoDados';
import FormBase from './FormBase';
import { criarDoacao } from '@/services/doacaoService';

export default function FormDoacao({ usuarioId }) {
  const [tipo, setTipo] = useState('');
  const [valor, setValor] = useState('');
  const [descricao, setDescricao] = useState('');

  const ehDinheiro = tipo === 'DINHEIRO';

  async function enviar() {
    await criarDoacao(montarDoacao(usuarioId, tipo, valor, descricao));
    setTipo('');
    setValor('');
    setDescricao('');
    return 'Doação registrada. Obrigado!';
  }

  return (
    <FormBase titulo='Realizar doação' aoEnviar={enviar}>
      <Selecao texto='Tipo de doação' valor={tipo} aoMudar={setTipo} opcoes={TIPOS_DOACAO} />

      <Campo texto={ehDinheiro ? 'Valor em reais (sem centavos)' : 'Quantidade (opcional)'}>
        <input type='number' min='1' step='1' className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={valor} onChange={(e) => setValor(e.target.value)} required={ehDinheiro} />
      </Campo>

      <Campo texto='Descrição (opcional)'>
        <textarea rows={3} className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      </Campo>
    </FormBase>
  );
}
