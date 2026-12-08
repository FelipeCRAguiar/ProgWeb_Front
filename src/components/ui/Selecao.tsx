import Campo from './Campo';

export default function Selecao({ texto, valor, aoMudar, opcoes }) {
  return (
    <Campo texto={texto}>
      <select className='w-full rounded border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900' value={valor} onChange={(e) => aoMudar(e.target.value)} required>
        <option value=''>Selecione</option>
        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.texto}
          </option>
        ))}
      </select>
    </Campo>
  );
}
