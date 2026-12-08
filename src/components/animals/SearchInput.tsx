type SearchInputProps = {
  valor: string;
  onBuscar: (texto: string) => void;
};

export function SearchInput({ valor, onBuscar }: SearchInputProps) {
  return (
    <input
      type="text"
      placeholder="Buscar animal pelo nome"
      value={valor}
      onChange={(e) => onBuscar(e.target.value)}
      className="w-full rounded border bg-white p-3"
    />
  );
}
