type ConfirmDialogProps = {
  aberto: boolean;
  mensagem: string;
  onConfirmar: () => void;
  onCancelar: () => void;
};

export function ConfirmDialog({ aberto, mensagem, onConfirmar, onCancelar }: ConfirmDialogProps) {
  if (!aberto) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-sm rounded bg-white p-6">
        <p>{mensagem}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onCancelar} className="rounded border px-4 py-2">
            Cancelar
          </button>
          <button type="button" onClick={onConfirmar} className="rounded bg-error px-4 py-2 text-white">
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}
