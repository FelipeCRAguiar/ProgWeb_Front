"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
import { visitasService } from "../services/visitas/visitasService";
import { doacoesService } from "../services/doacoes/doacoesService";
import { adocoesService } from "../services/adocoes/adocoesService";
import { acoesPermitidas, lerUsuario, mapearRegistro, type FiltroStatus, type LinhaSolicitacao } from "../data/listagens";
import type { Acao, Categoria } from "../types/listagens";

const services = { visitas: visitasService, doacoes: doacoesService, adocoes: adocoesService };
type Resultado = { chave: string; linhas: LinhaSolicitacao[]; erro: string };

function mensagemErro(error: unknown, fallback: string) {
    if (axios.isAxiosError(error)) {
        const mensagem = error.response?.data?.message;
        return Array.isArray(mensagem) ? mensagem.join(" ") : typeof mensagem === "string" ? mensagem : fallback;
    }
    return error instanceof Error ? error.message : fallback;
}

export function useListagens(categoria: Categoria) {
    const { token } = useAuth();
    const usuario = useMemo(() => lerUsuario(token), [token]);
    const [revisao, setRevisao] = useState(0);
    const [resultado, setResultado] = useState<Resultado | null>(null);
    const [filtro, setFiltro] = useState<FiltroStatus>("todos");
    const [processando, setProcessando] = useState<number | null>(null);
    const [erroAcao, setErroAcao] = useState("");
    const [sucesso, setSucesso] = useState("");
    const admin = usuario?.profile === "ADMIN";
    const chave = `${categoria}:${usuario?.id}:${usuario?.profile}:${revisao}`;
    const service = services[categoria];

    useEffect(() => {
        if (!usuario) return;
        const controller = new AbortController();
        service.listar(usuario, controller.signal)
            .then((dados) => {
                if (controller.signal.aborted) return;
                const linhas = dados
                    .filter((registro) => usuario.profile === "ADMIN" || registro.userId === usuario.id)
                    .map((registro) => mapearRegistro(registro, usuario));
                setResultado({ chave, linhas, erro: "" });
            })
            .catch((error) => {
                if (controller.signal.aborted) return;
                setResultado({ chave, linhas: [], erro: mensagemErro(error, "Não foi possível carregar os registros.") });
            });
        return () => controller.abort();
    }, [usuario, service, chave]);

    const atual = resultado?.chave === chave ? resultado : null;
    const carregando = !!usuario && !atual;
    const linhas = (atual?.linhas ?? []).filter((linha) => filtro === "todos" || linha.status === filtro);

    function atualizar() {
        setErroAcao("");
        setRevisao((n) => n + 1);
    }

    async function executar(linha: LinhaSolicitacao, acao: Acao) {
        if (!usuario || processando !== null || carregando) return;
        const registroAtual = atual?.linhas.find((item) => item.id === linha.id);
        if (!registroAtual || !acoesPermitidas(registroAtual, usuario).includes(acao)) {
            setErroAcao("Essa ação não está mais disponível.");
            return;
        }
        if (!window.confirm(`Deseja ${acao} a solicitação #${linha.id}?`)) return;
        setProcessando(linha.id);
        setErroAcao("");
        setSucesso("");
        try {
            await service.alterar(linha.id, acao);
            setSucesso("Solicitação atualizada com sucesso.");
            atualizar();
        } catch (error) {
            setErroAcao(categoria === "adocoes" && !admin && axios.isAxiosError(error) && error.response?.status === 403
                ? "O cancelamento de adoções pelo adotante ainda não está disponível no servidor."
                : mensagemErro(error, "Não foi possível atualizar a solicitação."));
        } finally {
            setProcessando(null);
        }
    }

    return {
        categoria, admin, linhas, carregando, erroListagem: !usuario ? "Não foi possível identificar o usuário da sessão." : atual?.erro || "", erroAcao, sucesso,
        filtro, setFiltro, atualizar, processando, executar
    };
}