export type Perfil = "ADMIN" | "ADOTANTE" | "VOLUNTARIO";

export interface SessaoUsuario {
    id: number;
    profile: Perfil;
}

export interface Visita {
    id: number;
    userId: number;
    shelterId: number;
    visitDate: string;
    status: "AGENDADA" | "CONFIRMADA" | "CANCELADA";
}

export interface Doacao {
    id: number;
    userId: number;
    shelterId: number;
    type: "DINHEIRO" | "RACAO" | "MEDICAMENTO" | "OUTRO";
    value: number | null;
    description: string | null;
    status: "PENDENTE" | "CONFIRMADO" | "CANCELADO";
}

export interface Adocao {
    id: number;
    userId: number;
    animalId: number;
    animal?: { id: number; name: string };
    adoptionDate: string;
    observation: string | null;
    status: "PENDENTE" | "EM_ANALISE" | "APROVADO" | "REJEITADO" | "CANCELADO";
}

export type Registro = Visita | Doacao | Adocao;
export type Categoria = "visitas" | "doacoes" | "adocoes";
export type Acao = "cancelar" | "confirmar" | "rejeitar";