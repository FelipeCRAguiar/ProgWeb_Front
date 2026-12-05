import { animaisMock } from "@/data/animals/animals.mock";
import { AnimalCard } from "@/components/animals/AnimalCard";

export default function AnimaisPage() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-3xl font-bold text-primary">Animais</h1>
      <p className="text-text-muted">Encontre seu novo amigo</p>

      <ul className="mt-6 flex flex-wrap gap-4">
        {animaisMock.map((animal) => (
          <li key={animal.id}>
            <AnimalCard
              nome={animal.name}
              imagem={animal.animalImage[0]?.imageUrl}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}