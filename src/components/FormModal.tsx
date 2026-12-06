import { ReactNode } from "react";

type FormModalProps = {
  aberto: boolean;
  titulo: string;
  onFechar: () => void;
  children: ReactNode;
};

export function FormModal({ aberto, titulo, onFechar, children }: FormModalProps) {
  if (!aberto) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{titulo}</h2>
          <button type="button" onClick={onFechar} className="text-text-muted">
            Fechar
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
