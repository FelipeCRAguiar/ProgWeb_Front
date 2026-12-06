"use client";

import { useState } from "react";
import { animaisMock } from "@/data/animals/animals.mock";
import { mapearAnimal } from "@/data/animals/animals.mapper";
import { AnimalGrid } from "@/components/animals/AnimalGrid";
import { SearchInput } from "@/components/animals/SearchInput";
import { SuggestionList } from "@/components/animals/SuggestionList";
import { FilterButton } from "@/components/animals/FilterButton";

export default function AnimaisPage() {
  const [busca, setBusca] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);
  const [porte, setPorte] = useState("");

  const todosAnimais = animaisMock.map((animal) => mapearAnimal(animal));

  const animais = todosAnimais.filter((animal) => {
    const nomeCombina = animal.nome.toLowerCase().includes(busca.toLowerCase());
    const porteCombina = porte === "" || animal.porte === porte;
    return nomeCombina && porteCombina;
  });

  const sugestoes = busca === "" ? [] : animais.map((animal) => animal.nome);

  function buscar(texto: string) {
    setBusca(texto);
    setMostrarSugestoes(true);
  }

  function selecionar(nome: string) {
    setBusca(nome);
    setMostrarSugestoes(false);
  }

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-3xl font-bold text-primary">Animais</h1>
      <p className="text-text-muted">Encontre seu novo amigo</p>

      <div className="mt-6 flex gap-2">
        <div className="flex-1">
          <SearchInput valor={busca} onBuscar={buscar} />
          {mostrarSugestoes && (
            <SuggestionList sugestoes={sugestoes} onSelecionar={selecionar} />
          )}
        </div>
        <FilterButton onFiltrar={setPorte} />
      </div>

      <AnimalGrid animais={animais} />
    </main>
  );
}