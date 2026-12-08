type PaginationProps = {
  pagina: number;
  totalPaginas: number;
  onMudarPagina: (pagina: number) => void;
};

export function Pagination({ pagina, totalPaginas, onMudarPagina }: PaginationProps) {
  return (
    <div className="mt-6 flex items-center justify-center gap-4">
      <button
        type="button"
        onClick={() => onMudarPagina(pagina - 1)}
        disabled={pagina === 1}
        className="rounded border bg-white px-4 py-2 disabled:opacity-50"
      >
        Anterior
      </button>

      <span>
        Página {pagina} de {totalPaginas}
      </span>

      <button
        type="button"
        onClick={() => onMudarPagina(pagina + 1)}
        disabled={pagina === totalPaginas}
        className="rounded border bg-white px-4 py-2 disabled:opacity-50"
      >
        Próxima
      </button>
    </div>
  );
}
