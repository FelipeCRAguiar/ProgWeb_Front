import Link from "next/link";
import { AnimalCard } from "./AnimalCard";
import { EmptyState } from "@/components/EmptyState";
import { Pagination } from "@/components/Pagination";
import { AnimalTela } from "@/data/animals/animals.mapper";

type AnimalGridProps = {
  animais: AnimalTela[];
  pagina: number;
  totalPaginas: number;
  onMudarPagina: (pagina: number) => void;
};

export function AnimalGrid({
  animais,
  pagina,
  totalPaginas,
  onMudarPagina,
}: AnimalGridProps) {
  if (animais.length === 0) {
    return <EmptyState mensagem="Nenhum animal encontrado." />;
  }

  return (
    <div>
      <ul className="mt-6 flex flex-wrap gap-4">
        {animais.map((animal) => (
          <li key={animal.id}>
            <Link href={`/animais/${animal.id}`}>
              <AnimalCard nome={animal.nome} imagem={animal.imagem} />
            </Link>
          </li>
        ))}
      </ul>

      <Pagination
        pagina={pagina}
        totalPaginas={totalPaginas}
        onMudarPagina={onMudarPagina}
      />
    </div>
  );
}