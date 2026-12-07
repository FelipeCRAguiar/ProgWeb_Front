'use client';

import { useState } from 'react';
import Campo from '@/components/ui/Campo';
import { dataDeHoje } from '@/dados/formatadores';
import { montarVisita } from '@/dados/visitaDados';
import FormBase from './FormBase';
import { criarVisita } from '@/services/visitaService';

export default function FormVisita({ usuarioId }) {
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');

  async function enviar() {
    await criarVisita(montarVisita(usuarioId, data, hora));
    setData('');
    setHora('');
    return 'Pedido de visita enviado!';
  }

  return (
    <FormBase titulo='Pedido de visita' aoEnviar={enviar}>
      <Campo texto='Data da visita'>
        <input type='date' className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={data} min={dataDeHoje()} onChange={(e) => setData(e.target.value)} required />
      </Campo>

      <Campo texto='Horário'>
        <input type='time' className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={hora} onChange={(e) => setHora(e.target.value)} required />
      </Campo>
    </FormBase>
  );
}
