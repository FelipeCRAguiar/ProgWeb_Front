"use client";

import { statusLabels, type FiltroStatus } from "@/app/data/listagens";
import type { Registro } from "@/app/types/listagens";

interface FilterBarProps {
    status: FiltroStatus;
    opcoes: Registro["status"][];
    onStatusChange: (status: FiltroStatus) => void;
    onAtualizar: () => void;
    disabled?: boolean;
}

export function FilterBar({ status, opcoes, onStatusChange, onAtualizar, disabled }: FilterBarProps) {
    return (
        <div className="flex flex-wrap items-end gap-3 rounded-xl border border-border bg-paper p-4">
            <label className="flex flex-col gap-1 text-sm font-medium">
                Filtrar por status
                <select value={status} onChange={(e) => onStatusChange(e.target.value as FiltroStatus)}
                    className="rounded-lg border border-border-strong bg-paper px-3 py-2 text-text">
                    <option value="todos">Todos os status</option>
                    {opcoes.map((item) => <option key={item} value={item}>{statusLabels[item]}</option>)}
                </select>
            </label>
            <button type="button" onClick={() => onStatusChange("todos")} disabled={status === "todos"}
                className="rounded-lg border border-border-strong px-3 py-2 text-sm font-semibold disabled:opacity-40">Limpar filtro</button>
            <button type="button" onClick={onAtualizar} disabled={disabled}
                className="ml-auto rounded-lg border border-border-strong px-3 py-2 text-sm font-semibold text-link disabled:opacity-40">Atualizar</button>
        </div>
    );
}