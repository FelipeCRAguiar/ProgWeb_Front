import { api } from "../../lib/api";
import type { Acao, SessaoUsuario, Visita } from "../../types/listagens";

export const visitasService = {
    async listar(usuario: SessaoUsuario, signal?: AbortSignal): Promise<Visita[]> {
        if (usuario.profile === "ADMIN") return (await api.get<Visita[]>("/visits", { signal })).data;
        const registros: Visita[] = [];
        for (let page = 1; ; page++) {
            const { data } = await api.get<{ items: Visita[]; totalPages: number }>("/visits/my-visits", {
                params: { userId: usuario.id, page, limit: 100 }, signal,
            });
            registros.push(...data.items);
            if (page >= data.totalPages) return registros;
        }
    },
    async alterar(id: number, acao: Acao) {
        await api.patch(`/visits/${id}/${acao === "confirmar" ? "complete" : "cancel"}`);
    },
};