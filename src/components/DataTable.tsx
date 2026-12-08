"use client";

import { useState, type ReactNode } from "react";

export interface Coluna<T> {
    chave: string;
    titulo: string;
    render: (item: T) => ReactNode;
}

interface DataTableProps<T> {
    dados: T[];
    colunas: Coluna<T>[];
    getKey: (item: T) => string | number;
    getSearchText: (item: T) => string;
    carregando: boolean;
    erro?: string;
}

function normalizar(texto: string) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

export function DataTable<T>({ dados, colunas, getKey, getSearchText, carregando, erro }: DataTableProps<T>) {
    const [busca, setBusca] = useState("");
    const [pagina, setPagina] = useState(1);
    const [porPagina, setPorPagina] = useState(5);

    const filtrados = dados.filter((item) => normalizar(getSearchText(item)).includes(normalizar(busca)));
    const total = filtrados.length;
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const paginaAtual = Math.min(pagina, totalPaginas);
    const inicio = (paginaAtual - 1) * porPagina;
    const visiveis = filtrados.slice(inicio, inicio + porPagina);
    const botao = "rounded-lg border border-border-strong bg-paper px-3 py-2 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed";

    return (
        <section aria-label="Tabela de solicitações" className="space-y-4 rounded-xl border border-border bg-paper p-4 shadow-sm">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <label className="flex min-w-0 flex-1 flex-col gap-1 text-sm font-medium">
                    Buscar
                    <input type="search" value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }}
                        placeholder="Buscar por solicitação, status ou identificação"
                        className="w-full max-w-md rounded-lg border border-border-strong px-3 py-2 text-text" />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium">
                    Registros por página
                    <select value={porPagina} onChange={(e) => { setPorPagina(Number(e.target.value)); setPagina(1); }}
                        className="rounded-lg border border-border-strong bg-paper px-3 py-2">
                        {[5, 10, 20].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                </label>
            </div>
            {carregando ? <p role="status" className="p-8 text-center text-text-muted">Carregando solicitações...</p> :
                erro ? <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-800">{erro}</p> :
                    total === 0 ? <p className="p-8 text-center text-text-muted">
                        {busca.trim() ? "Nenhum resultado para a busca." : "Nenhuma solicitação encontrada."}
                    </p> :
                        <>
                            <div className="overflow-x-auto rounded-lg border border-border">
                                <table className="w-full min-w-[560px] text-left text-sm">
                                    <thead className="bg-brand-soft text-text"><tr>
                                        {colunas.map((coluna) => <th key={coluna.chave} scope="col" className="p-4">{coluna.titulo}</th>)}
                                    </tr></thead>
                                    <tbody>
                                        {visiveis.map((item) => <tr key={getKey(item)} className="border-t border-border align-top">
                                            {colunas.map((coluna) => <td key={coluna.chave} className="p-4">{coluna.render(item)}</td>)}
                                        </tr>)}
                                    </tbody>
                                </table>
                            </div>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="text-sm text-text-muted" aria-live="polite">Mostrando {inicio + 1}–{inicio + visiveis.length} de {total}</p>
                                <div className="flex items-center gap-2">
                                    <button type="button" className={botao} disabled={paginaAtual === 1} onClick={() => setPagina(paginaAtual - 1)}>Anterior</button>
                                    <span className="text-sm">Página {paginaAtual} de {totalPaginas}</span>
                                    <button type="button" className={botao} disabled={paginaAtual === totalPaginas} onClick={() => setPagina(paginaAtual + 1)}>Próxima</button>
                                </div>
                            </div>
                        </>}
        </section>
    );
}