import { formatarCpf, formatarData, formatarTelefone } from '@/dados/formatadores';

export default function InfoUsuario({ usuario, aoEditar }) {
  const informacoes = [
    { titulo: 'Nome', valor: usuario.nome },
    { titulo: 'Email', valor: usuario.email },
    { titulo: 'Telefone', valor: formatarTelefone(usuario.telefone) },
    { titulo: 'Aniversário', valor: formatarData(usuario.aniversario) },
    { titulo: 'CPF', valor: formatarCpf(usuario.cpf) },
  ];

  return (
    <div className='rounded border border-gray-300 p-4'>
      <dl className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
        {informacoes.map((info) => (
          <div key={info.titulo}>
            <dt className='text-xs text-gray-500'>{info.titulo}</dt>
            <dd className='break-words'>{info.valor}</dd>
          </div>
        ))}
      </dl>

      <div className='mt-6 flex justify-end'>
        <button type='button' onClick={aoEditar} className='rounded bg-gray-200 px-4 py-2 text-center text-sm text-gray-900 hover:bg-gray-300 disabled:opacity-50'>
          Alterar informações
        </button>
      </div>
    </div>
  );
}
