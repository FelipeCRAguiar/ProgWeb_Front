import Link from "next/link";
import { AnimalCard } from "./AnimalCard";
import { EmptyState } from "@/components/EmptyState";
import { AnimalTela } from "@/data/animals/animals.mapper";

type AnimalGridProps = {
  animais: AnimalTela[];
};

export function AnimalGrid({ animais }: AnimalGridProps) {
  if (animais.length === 0) {
    return <EmptyState mensagem="Nenhum animal encontrado." />;
  }

  return (
    <ul className="mt-6 flex flex-wrap gap-4">
      {animais.map((animal) => (
        <li key={animal.id}>
          <Link href={`/animais/${animal.id}`}>
            <AnimalCard nome={animal.nome} imagem={animal.imagem} />
          </Link>
        </li>
      ))}
    </ul>
  );
}