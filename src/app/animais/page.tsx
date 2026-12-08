"use client";

import { useAnimais } from "@/hooks/useAnimais";
import { AnimalGrid } from "@/components/animals/AnimalGrid";
import { FilterBar } from "@/components/animals/FilterBar";

export default function AnimaisPage() {
  const {
    animais,
    carregando,
    erro,
    busca,
    sugestoes,
    mostrarSugestoes,
    pagina,
    totalPaginas,
    buscar,
    selecionar,
    filtrar,
    mudarPagina,
  } = useAnimais();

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
          animais={animais}
          pagina={pagina}
          totalPaginas={totalPaginas}
          onMudarPagina={mudarPagina}
        />
      )}
    </main>
  );
}
