"use client";

import { useState } from "react";

type FilterButtonProps = {
  onFiltrar: (porte: string) => void;
};

const portes = [
  { valor: "", texto: "Todos" },
  { valor: "PEQUENO", texto: "Pequeno" },
  { valor: "MEDIO", texto: "Médio" },
  { valor: "GRANDE", texto: "Grande" },
];

export function FilterButton({ onFiltrar }: FilterButtonProps) {
  const [aberto, setAberto] = useState(false);

  function escolher(porte: string) {
    onFiltrar(porte);
    setAberto(false);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        className="rounded bg-primary px-4 py-3 text-white"
      >
        Filtros
      </button>

      {aberto && (
        <div className="absolute right-0 z-10 mt-1 w-40 rounded border bg-white">
          {portes.map((porte) => (
            <button
              key={porte.valor}
              type="button"
              onClick={() => escolher(porte.valor)}
              className="block w-full p-2 text-left hover:bg-brand-soft"
            >
              {porte.texto}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
