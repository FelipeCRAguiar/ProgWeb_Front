"use client";

import { useState } from "react";
import { animaisMock } from "@/data/animals/animals.mock";
import { mapearAnimal } from "@/data/animals/animals.mapper";
import { AnimalGrid } from "@/components/animals/AnimalGrid";
import { SearchInput } from "@/components/animals/SearchInput";

export default function AnimaisPage() {
  const [busca, setBusca] = useState("");

  const todosAnimais = animaisMock.map((animal) => mapearAnimal(animal));

  const animais = todosAnimais.filter((animal) =>
    animal.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-3xl font-bold text-primary">Animais</h1>
      <p className="text-text-muted">Encontre seu novo amigo</p>

      <div className="mt-6">
        <SearchInput valor={busca} onBuscar={setBusca} />
      </div>

      <AnimalGrid animais={animais} />
    </main>
  );
}
