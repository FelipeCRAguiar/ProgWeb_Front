import { AnimalCard } from "./AnimalCard";
import { AnimalTela } from "@/data/animals/animals.mapper";

type AnimalGridProps = {
  animais: AnimalTela[];
};

export function AnimalGrid({ animais }: AnimalGridProps) {
  return (
    <ul className="mt-6 flex flex-wrap gap-4">
      {animais.map((animal) => (
        <li key={animal.id}>
          <AnimalCard nome={animal.nome} imagem={animal.imagem} />
        </li>
      ))}
    </ul>
  );
}
