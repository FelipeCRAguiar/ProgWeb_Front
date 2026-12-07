'use client';

import { useEffect, useState } from 'react';
import Campo from '@/components/ui/Campo';
import Selecao from '@/components/ui/Selecao';
import { prepararOpcoesAnimais } from '@/dados/animalDados';
import { montarProntuario, TIPOS_PRONTUARIO } from '@/dados/prontuarioDados';
import FormBase from './FormBase';
import { criarProntuario } from '@/services/prontuarioService';
import { listarAnimais } from '@/services/animalService';

export default function FormProntuario() {
  const [animalId, setAnimalId] = useState('');
  const [tipo, setTipo] = useState('');
  const [data, setData] = useState('');
  const [veterinario, setVeterinario] = useState('');
  const [descricao, setDescricao] = useState('');
  const [animais, setAnimais] = useState([]);
  const [erroLista, setErroLista] = useState('');

  useEffect(() => {
    async function carregarAnimais() {
      try {
        const lista = await listarAnimais();
        setAnimais(prepararOpcoesAnimais(lista));
      } catch {
        setErroLista('Não foi possível carregar os animais.}');
      }
    }

    carregarAnimais();
  }, []);

  async function enviar() {
    await criarProntuario(montarProntuario(animalId, tipo, descricao, data, veterinario));
    setAnimalId('');
    setTipo('');
    setData('');
    setVeterinario('');
    setDescricao('');
    return 'Prontuário criado!';
  }

  return (
    <FormBase titulo='Criar prontuário médico' aoEnviar={enviar}>
      <Selecao texto='Animal' valor={animalId} aoMudar={setAnimalId} opcoes={animais} />
      {erroLista && <p className='text-sm text-red-600'>{erroLista}</p>}

      <Selecao texto='Tipo de registro' valor={tipo} aoMudar={setTipo} opcoes={TIPOS_PRONTUARIO} />

      <Campo texto='Data'>
        <input type='date' className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={data} onChange={(e) => setData(e.target.value)} required />
      </Campo>

      <Campo texto='Nome do veterinário'>
        <input type='text' className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={veterinario} onChange={(e) => setVeterinario(e.target.value)} required />
      </Campo>

      <Campo texto='Descrição'>
        <textarea rows={3} className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
      </Campo>
    </FormBase>
  );
}
