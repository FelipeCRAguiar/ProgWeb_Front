import { animaisMock } from "@/data/animals/animals.mock";
import { mapearAnimal } from "@/data/animals/animals.mapper";
import { AnimalGrid } from "@/components/animals/AnimalGrid";

export default function AnimaisPage() {
  const animais = animaisMock.map((animal) => mapearAnimal(animal));

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-3xl font-bold text-primary">Animais</h1>
      <p className="text-text-muted">Encontre seu novo amigo</p>

      <AnimalGrid animais={animais} />
    </main>
  );
}