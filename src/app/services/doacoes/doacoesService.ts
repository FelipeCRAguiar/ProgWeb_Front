import { api } from "../../lib/api";
import type { Acao, SessaoUsuario, Doacao } from "../../types/listagens";

export const doacoesService = {
    async listar(usuario: SessaoUsuario, signal?: AbortSignal): Promise<Doacao[]> {
        if (usuario.profile === "ADMIN") return (await api.get<Doacao[]>("/donations", { signal })).data;
        const registros: Doacao[] = [];
        for (let page = 1; ; page++) {
            const { data } = await api.get<{ items: Doacao[]; totalPages: number }>("/donations/my-donations", {
                params: { userId: usuario.id, page, limit: 100 }, signal,
            });
            registros.push(...data.items);
            if (page >= data.totalPages) return registros;
        }
    },
    async alterar(id: number, acao: Acao) {
        await api.put(`/donations/${id}`, { status: acao === "confirmar" ? "CONFIRMADO" : "CANCELADO" });
    },
};