import Campo from './Campo';
import { estiloInput } from './estilos';

export default function Selecao({ texto, valor, aoMudar, opcoes }) {
  return (
    <Campo texto={texto}>
      <select className={estiloInput} value={valor} onChange={(e) => aoMudar(e.target.value)} required>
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
