
interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const statusStyles: Record<string, string> = {
    DISPONIVEL: "bg-green-100 text-green-700",
    ADOTADO: "bg-purple-100 text-purple-700",
    INDISPONIVEL: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
        statusStyles[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}
