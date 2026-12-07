'use client';

import { useEffect, useState } from 'react';
import Campo from '@/components/ui/Campo';
import Selecao from '@/components/ui/Selecao';
import { prepararOpcoesEspecies } from '@/dados/especieDados';
import { montarRaca, TAMANHOS } from '@/dados/racaDados';
import FormBase from './FormBase';
import { listarEspecies } from '@/services/especieService';
import { criarRaca } from '@/services/racaService';

export default function FormRaca() {
  const [nome, setNome] = useState('');
  const [tamanho, setTamanho] = useState('');
  const [especieId, setEspecieId] = useState('');
  const [especies, setEspecies] = useState([]);
  const [erroLista, setErroLista] = useState('');

  useEffect(() => {
    async function carregarEspecies() {
      try {
        const lista = await listarEspecies();
        setEspecies(prepararOpcoesEspecies(lista));
      } catch {
        setErroLista('Não foi possível carregar as espécies.');
      }
    }

    carregarEspecies();
  }, []);

  async function enviar() {
    await criarRaca(montarRaca(nome, tamanho, especieId));
    setNome('');
    setTamanho('');
    setEspecieId('');
    return 'Raça cadastrada!';
  }

  return (
    <FormBase titulo='Cadastrar raça' aoEnviar={enviar}>
      <Campo texto='Nome'>
        <input type='text' className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={nome} onChange={(e) => setNome(e.target.value)} required />
      </Campo>

      <Selecao texto='Porte' valor={tamanho} aoMudar={setTamanho} opcoes={TAMANHOS} />

      <Selecao texto='Espécie' valor={especieId} aoMudar={setEspecieId} opcoes={especies} />
      {erroLista && <p className='text-sm text-red-600'>{erroLista}</p>}
    </FormBase>
  );
}
