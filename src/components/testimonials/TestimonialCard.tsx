import { DepoimentoTela } from "@/data/testimonials/testimonials.mapper";

type TestimonialCardProps = {
  depoimento: DepoimentoTela;
  onEditar: (depoimento: DepoimentoTela) => void;
  onExcluir: (depoimento: DepoimentoTela) => void;
};

export function TestimonialCard({ depoimento, onEditar, onExcluir }: TestimonialCardProps) {
  return (
    <div className="rounded bg-white p-4">
      <div className="flex items-center gap-3">
        <img
          src={depoimento.foto || "/img/icons/logo.png"}
          alt={depoimento.autor}
          className="h-12 w-12 rounded-full object-cover"
        />
        <div>
          <h2 className="font-bold">{depoimento.autor}</h2>
          <p className="text-sm text-text-muted">{depoimento.data}</p>
        </div>
      </div>

      <p className="mt-3">{depoimento.texto}</p>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => onEditar(depoimento)}
          className="rounded border px-3 py-1"
        >
          Editar
        </button>
        <button
          type="button"
          onClick={() => onExcluir(depoimento)}
          className="rounded bg-error px-3 py-1 text-white"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}