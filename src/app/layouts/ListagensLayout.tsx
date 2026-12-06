import Link from "next/link";
import { DataTable, type Coluna } from "../components/DataTable";
import { FilterBar } from "../components/FilterBar";
import { StatusBadge } from "../components/StatusBadge";
import { acoes, categorias, statusPorCategoria, textoBusca, type LinhaSolicitacao } from "../data/listagens";
import type { Categoria } from "../types/listagens";
import type { useListagens } from "../hooks/useListagens";

type ListagensLayoutProps = ReturnType<typeof useListagens>;

export function ListagensLayout(props: ListagensLayoutProps) {
    const { categoria, admin, linhas, carregando, erroListagem, erroAcao, sucesso, filtro, setFiltro, atualizar,
        processando, executar } = props;

    const colunas: Coluna<LinhaSolicitacao>[] = [
        {
            chave: "solicitacao", titulo: "Solicitação", render: (linha) => <>
                <div className="font-semibold">{linha.titulo} <span className="text-xs font-normal text-text-muted">#{linha.id}</span></div>
                <div className="mt-1 text-text-muted">{linha.detalhe}</div>
                {linha.observacao && <p className="mt-1 break-words text-text-muted">{linha.observacao}</p>}
            </>
        },
        ...(admin ? [{ chave: "usuario", titulo: "Usuário", render: (linha: LinhaSolicitacao) => `#${linha.userId}` }] : []),
        { chave: "status", titulo: "Status", render: (linha) => <StatusBadge status={linha.status} /> },
        {
            chave: "acoes", titulo: "Ações", render: (linha) => linha.acoesDisponiveis.length > 0
                ? <div className="flex flex-wrap gap-2">{linha.acoesDisponiveis.map((acao) =>
                    <button type="button" key={acao} disabled={processando !== null || carregando}
                        onClick={() => void executar(linha, acao)}
                        className={`rounded-lg px-3 py-2 text-sm font-semibold disabled:opacity-40 ${acao === "confirmar" ? "bg-primary text-primary-contrast hover:bg-primary-hover" : "border border-red-300 text-red-700 hover:bg-red-50"}`}>
                        {processando === linha.id ? "Aguarde..." : acoes[acao]}
                    </button>)}</div>
                : <span className="text-text-muted">—</span>
        },
    ];

    return (
        <main className="min-h-screen bg-background px-4 py-8 sm:px-8">
            <section className="mx-auto max-w-6xl space-y-6">
                <header className="space-y-3">
                    <nav aria-label="Menu de listagens" className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-paper p-3">
                        <Link href="/" className="rounded-lg px-3 py-2 font-semibold text-link">Início</Link>
                        {(Object.keys(categorias) as Categoria[]).map((item) => (
                            <Link key={item} href={`/${item}`} aria-current={item === categoria ? "page" : undefined}
                                className={`rounded-lg px-3 py-2 font-semibold ${item === categoria ? "bg-primary text-primary-contrast" : "text-text hover:bg-brand-soft"}`}>
                                {categorias[item].nome}
                            </Link>
                        ))}
                    </nav>
                    <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold">{admin ? "Administrador" : "Minha conta"}</span>
                    <h1 className="font-display text-3xl font-bold sm:text-4xl">{admin ? "Gerenciar" : "Minhas"} {categorias[categoria].nome.toLowerCase()}</h1>
                    <p className="text-text-muted">{categorias[categoria].subtitulo}</p>
                </header>
                <FilterBar status={filtro} opcoes={statusPorCategoria[categoria]} onStatusChange={setFiltro}
                    onAtualizar={atualizar} disabled={carregando || processando !== null} />
                {erroAcao && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">{erroAcao}</p>}
                {sucesso && <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">{sucesso}</p>}
                <DataTable key={filtro} dados={linhas} colunas={colunas} getKey={(linha) => linha.id}
                    getSearchText={(linha) => textoBusca(linha, admin)} carregando={carregando} erro={erroListagem} />

            </section>
        </main>
    );
}