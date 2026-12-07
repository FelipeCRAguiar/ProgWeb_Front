"use client";

import { useState } from "react";
import { useAnimais } from "@/hooks/useAnimais";
import { AnimalGrid } from "@/components/animals/AnimalGrid";
import { FilterBar } from "@/components/animals/FilterBar";

const animaisPorPagina = 4;

export default function AnimaisPage() {
  const { dados: todosAnimais, carregando, erro } = useAnimais();
  const [busca, setBusca] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);
  const [porte, setPorte] = useState("");
  const [pagina, setPagina] = useState(1);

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
    <main className="mx-auto min-h-[calc(100vh-8rem)] max-w-6xl p-6 pt-28 pb-12">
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

      {carregando && <p className="mt-6">Carregando...</p>}

      {erro && <p className="mt-6 text-error">{erro}</p>}

      {!carregando && !erro && (
        <AnimalGrid
          animais={animaisDaPagina}
          pagina={pagina}
          totalPaginas={totalPaginas}
          onMudarPagina={setPagina}
        />
      )}
    </main>
  );
}