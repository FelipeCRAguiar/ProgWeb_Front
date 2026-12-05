import { api } from "../../lib/api";
import type { Acao, SessaoUsuario, Adocao } from "../../types/listagens";

export const adocoesService = {
    async listar(usuario: SessaoUsuario, signal?: AbortSignal): Promise<Adocao[]> {
        if (usuario.profile !== "ADMIN") return (await api.get<Adocao[]>("/adoption/my-requests", { signal })).data;
        const registros: Adocao[] = [];
        const limit = 100;
        for (let page = 1; ; page++) {
            const { data } = await api.get<Adocao[]>("/adoption", { params: { page, limit }, signal });
            registros.push(...data);
            if (data.length < limit) return registros;
        }
    },
    async alterar(id: number, acao: Acao) {
        await api.patch(`/adoption/status/${id}`, {
            status: acao === "confirmar" ? "APROVADO" : acao === "rejeitar" ? "REJEITADO" : "CANCELADO",
        });
    },
};