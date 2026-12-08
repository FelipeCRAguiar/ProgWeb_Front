
import { statusLabels } from "@/app/data/listagens";

interface StatusBadgeProps {
  status: string;
}

function StatusBadge({ status }: StatusBadgeProps) {
  const statusAnimal: Record<string, string> = {
    DISPONIVEL: "bg-green-100 text-green-700",
    ADOTADO: "bg-purple-100 text-purple-700",
    INDISPONIVEL: "bg-gray-100 text-gray-700",
  };

  const statusSolicitacao: Record<string, string> = {
    CONFIRMADO: "bg-green-100 text-green-800",
    CONFIRMADA: "bg-green-100 text-green-800",
    APROVADO: "bg-green-100 text-green-800",
    CANCELADO: "bg-red-100 text-red-800",
    CANCELADA: "bg-red-100 text-red-800",
    REJEITADO: "bg-red-100 text-red-800",
  };

  const cor =
    statusAnimal[status] ||
    statusSolicitacao[status] ||
    "bg-amber-100 text-amber-900";

  const rotulo =
    statusLabels[status as keyof typeof statusLabels] || status;

  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${cor}`}>
      {rotulo}
    </span>
  );
}

export { StatusBadge };
export default StatusBadge;
