type SuggestionListProps = {
  sugestoes: string[];
  onSelecionar: (nome: string) => void;
};

export function SuggestionList({ sugestoes, onSelecionar }: SuggestionListProps) {
  if (sugestoes.length === 0) {
    return null;
  }

  return (
    <ul className="mt-1 rounded border bg-white">
      {sugestoes.map((nome) => (
        <li key={nome}>
          <button
            type="button"
            onClick={() => onSelecionar(nome)}
            className="w-full p-2 text-left hover:bg-brand-soft"
          >
            {nome}
          </button>
        </li>
      ))}
    </ul>
  );
}
