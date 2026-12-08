import { statusLabels } from "@/app/data/listagens";
import type { Registro } from "@/app/types/listagens";

export function StatusBadge({ status }: { status: Registro["status"] }) {
    const cor = ["CONFIRMADO", "CONFIRMADA", "APROVADO"].includes(status)
        ? "bg-green-100 text-green-800"
        : ["CANCELADO", "CANCELADA", "REJEITADO"].includes(status)
            ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-900";

    return <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${cor}`}>{statusLabels[status]}</span>;
}