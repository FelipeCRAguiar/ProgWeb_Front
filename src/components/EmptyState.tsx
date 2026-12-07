type EmptyStateProps = {
  mensagem: string;
};

export function EmptyState({ mensagem }: EmptyStateProps) {
  return (
    <p className="mt-6 rounded bg-white p-6 text-center text-text-muted">
      {mensagem}
    </p>
  );
}