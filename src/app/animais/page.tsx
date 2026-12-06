"use client";

import { useState } from "react";
import { animaisMock } from "@/data/animals/animals.mock";
import { mapearAnimal } from "@/data/animals/animals.mapper";
import { AnimalGrid } from "@/components/animals/AnimalGrid";
import { FilterBar } from "@/components/animals/FilterBar";

const animaisPorPagina = 4;

export default function AnimaisPage() {
  const [busca, setBusca] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);
  const [porte, setPorte] = useState("");
  const [pagina, setPagina] = useState(1);

  const todosAnimais = animaisMock.map((animal) => mapearAnimal(animal));

  const animais = todosAnimais.filter((animal) => {
    const nomeCombina = animal.nome.toLowerCase().includes(busca.toLowerCase());
    const porteCombina = porte === "" || animal.porte === porte;
    return nomeCombina && porteCombina;
  });

  const totalPaginas = Math.ceil(animais.length / animaisPorPagina) || 1;
  const inicio = (pagina - 1) * animaisPorPagina;
  const animaisDaPagina = animais.slice(inicio, inicio + animaisPorPagina);

  const sugestoes = busca === "" ? [] : animais.map((animal) => animal.nome);

  function buscar(texto: string) {
    setBusca(texto);
    setMostrarSugestoes(true);
    setPagina(1);
  }

  function selecionar(nome: string) {
    setBusca(nome);
    setMostrarSugestoes(false);
    setPagina(1);
  }

  function filtrar(novoPorte: string) {
    setPorte(novoPorte);
    setPagina(1);
  }

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-3xl font-bold text-primary">Animais</h1>
      <p className="text-text-muted">Encontre seu novo amigo</p>

      <FilterBar
        busca={busca}
        sugestoes={sugestoes}
        mostrarSugestoes={mostrarSugestoes}
        onBuscar={buscar}
        onSelecionar={selecionar}
        onFiltrar={filtrar}
      />

      <AnimalGrid
        animais={animaisDaPagina}
        pagina={pagina}
        totalPaginas={totalPaginas}
        onMudarPagina={setPagina}
      />
    </main>
  );
}