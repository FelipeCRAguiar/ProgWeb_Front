import type { Acao, Categoria, Registro, SessaoUsuario } from "@/app/types/listagens";

export function lerUsuario(token: string | null | undefined): SessaoUsuario | null {
    if (!token) return null;
    try {
        const payload = token.split(".")[1];
        const dados = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
        if (!Number.isInteger(dados.sub) || dados.sub <= 0 ||
            !["ADMIN", "ADOTANTE", "VOLUNTARIO"].includes(dados.profile) ||
            (typeof dados.exp === "number" && dados.exp * 1000 <= Date.now())) return null;
        return { id: dados.sub, profile: dados.profile };
    } catch {
        return null;
    }
}

export const categorias: Record<Categoria, { nome: string; subtitulo: string }> = {
    visitas: { nome: "Visitas", subtitulo: "Acompanhe os agendamentos de visita ao abrigo." },
    doacoes: { nome: "Doações", subtitulo: "Acompanhe as contribuições para o abrigo." },
    adocoes: { nome: "Adoções", subtitulo: "Acompanhe os pedidos de adoção dos animais." },
};

export const statusLabels: Record<Registro["status"], string> = {
    AGENDADA: "Pendente (agendada)", PENDENTE: "Pendente", EM_ANALISE: "Em análise",
    CONFIRMADA: "Confirmada", CONFIRMADO: "Confirmado", APROVADO: "Aprovado",
    REJEITADO: "Rejeitado", CANCELADA: "Cancelada", CANCELADO: "Cancelado",
};

export const acoes: Record<Acao, string> = { cancelar: "Cancelar", confirmar: "Confirmar", rejeitar: "Rejeitar" };
export const statusPorCategoria: Record<Categoria, Registro["status"][]> = {
    visitas: ["AGENDADA", "CONFIRMADA", "CANCELADA"],
    doacoes: ["PENDENTE", "CONFIRMADO", "CANCELADO"],
    adocoes: ["PENDENTE", "EM_ANALISE", "APROVADO", "REJEITADO", "CANCELADO"],
};

export type FiltroStatus = "todos" | Registro["status"];
export type LinhaSolicitacao = {
    id: number;
    userId: number;
    titulo: string;
    detalhe: string;
    observacao?: string | null;
    status: Registro["status"];
    acoesDisponiveis: Acao[];
};

export function estaPendente(status: Registro["status"]) {
    return status === "PENDENTE" || status === "AGENDADA";
}

export function acoesPermitidas(registro: Pick<Registro, "status" | "userId">, usuario: SessaoUsuario): Acao[] {
    if (!estaPendente(registro.status)) return [];
    if (usuario.profile === "ADMIN") return ["confirmar", "rejeitar"];
    return registro.userId === usuario.id ? ["cancelar"] : [];
}

const tiposDoacao = { DINHEIRO: "Dinheiro", RACAO: "Ração", MEDICAMENTO: "Medicamento", OUTRO: "Outro" };

function formatarData(data: string) {
    const valor = new Date(data);
    return Number.isNaN(valor.getTime()) ? "—" : valor.toLocaleDateString("pt-BR", { timeZone: "UTC" });
}

export function mapearRegistro(registro: Registro, usuario: SessaoUsuario): LinhaSolicitacao {
    const base = {
        id: registro.id, userId: registro.userId, status: registro.status,
        acoesDisponiveis: acoesPermitidas(registro, usuario)
    };
    if ("visitDate" in registro) return {
        ...base, titulo: `Abrigo #${registro.shelterId}`, detalhe: `Visita: ${formatarData(registro.visitDate)}`,
    };
    if ("animalId" in registro) return {
        ...base, titulo: registro.animal?.name || `Animal #${registro.animalId}`,
        detalhe: `Solicitado em ${formatarData(registro.adoptionDate)}`, observacao: registro.observation,
    };
    return {
        ...base, titulo: tiposDoacao[registro.type],
        detalhe: `Abrigo #${registro.shelterId}${registro.value == null ? "" : " · " + registro.value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`,
        observacao: registro.description,
    };
}

export function textoBusca(linha: LinhaSolicitacao, admin: boolean) {
    return [linha.id, linha.titulo, linha.detalhe, linha.observacao, statusLabels[linha.status], admin ? linha.userId : ""].join(" ");
}