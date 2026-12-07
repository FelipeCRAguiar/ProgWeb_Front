'use client';

import { useEffect, useState } from 'react';
import Campo from '@/components/ui/Campo';
import Selecao from '@/components/ui/Selecao';
import { montarAnimal, SEXOS } from '@/dados/animalDados';
import { dataDeHoje } from '@/dados/formatadores';
import { prepararOpcoesRacas } from '@/dados/racaDados';
import FormBase from './FormBase';
import { listarRacas } from '@/services/racaService';
import { adicionarImagemAnimal, criarAnimal } from '@/services/animalService';

export default function FormAnimal() {
  const [nome, setNome] = useState('');
  const [sexo, setSexo] = useState('');
  const [nascimento, setNascimento] = useState('');
  const [descricao, setDescricao] = useState('');
  const [racaId, setRacaId] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');
  const [racas, setRacas] = useState([]);
  const [erroLista, setErroLista] = useState('');

  useEffect(() => {
    async function carregarRacas() {
      try {
        const lista = await listarRacas();
        setRacas(prepararOpcoesRacas(lista));
      } catch {
        setErroLista('Não foi possível carregar as raças.');
      }
    }

    carregarRacas();
  }, []);

  function limpar() {
    setNome('');
    setSexo('');
    setNascimento('');
    setDescricao('');
    setRacaId('');
    setImagemUrl('');
  }

  async function enviar() {
    const animal = await criarAnimal(montarAnimal(nome, sexo, nascimento, descricao, racaId));
    const url = imagemUrl.trim();
    limpar();

    if (url) {
      try {
        await adicionarImagemAnimal(animal.id, url);
      } catch {
        throw new Error('O animal foi cadastrado, mas a imagem não foi salva (não cadastre de novo).');
      }
    }

    return 'Animal cadastrado!';
  }

  return (
    <FormBase titulo='Cadastrar animal' aoEnviar={enviar}>
      <Campo texto='Nome'>
        <input type='text' className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={nome} onChange={(e) => setNome(e.target.value)} required />
      </Campo>

      <Selecao texto='Sexo' valor={sexo} aoMudar={setSexo} opcoes={SEXOS} />

      <Campo texto='Data de nascimento'>
        <input type='date' className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={nascimento} max={dataDeHoje()} onChange={(e) => setNascimento(e.target.value)} required />
      </Campo>

      <Selecao texto='Raça' valor={racaId} aoMudar={setRacaId} opcoes={racas} />
      {erroLista && <p className='text-sm text-red-600'>{erroLista}</p>}

      <Campo texto='Descrição (opcional)'>
        <textarea rows={3} className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      </Campo>

      <Campo texto='URL da foto (opcional)'>
        <input type='url' className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={imagemUrl} onChange={(e) => setImagemUrl(e.target.value)} placeholder='https://...' />
      </Campo>
    </FormBase>
  );
}
