import { SearchInput } from "./SearchInput";
import { SuggestionList } from "./SuggestionList";
import { FilterButton } from "./FilterButton";

type FilterBarProps = {
  busca: string;
  sugestoes: string[];
  mostrarSugestoes: boolean;
  onBuscar: (texto: string) => void;
  onSelecionar: (nome: string) => void;
  onFiltrar: (porte: string) => void;
};

export function FilterBar({
  busca,
  sugestoes,
  mostrarSugestoes,
  onBuscar,
  onSelecionar,
  onFiltrar,
}: FilterBarProps) {
  return (
    <div className="mt-6 flex gap-2">
      <div className="flex-1">
        <SearchInput valor={busca} onBuscar={onBuscar} />
        {mostrarSugestoes && (
          <SuggestionList sugestoes={sugestoes} onSelecionar={onSelecionar} />
        )}
      </div>
      <FilterButton onFiltrar={onFiltrar} />
    </div>
  );
}