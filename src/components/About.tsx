"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/services/api";

const IMAGEM_ABRIGO= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8ugu9RyMepfkyXZ-FrslCr0ia1cq72ZkDcEUr3uPMHIt2rnKHTZjHdake&s=10";
interface MetricaImpacto{
  numero: string;
  titulo: string;
  descricao: string;
}
const cardsBase: MetricaImpacto[]=[
  {
    numero: "...",
    titulo: "Animais adotados",
    descricao: "Cães, gatos e pequenos domésticos em novos lares.",
  },
  {
    numero: "...",
    titulo: "Resgates e cuidados",
    descricao: "Atendimento veterinário, alimentação e abrigo seguro.",
  },
  {
    numero: "...",
    titulo: "Castrados e vacinados",
    descricao: "Prontos e acompanhados para adoção responsável.",
  },
  {
    numero: "...",
    titulo: "Visitas ao abrigo",
    descricao: "Encontros que aproximam famílias e animais.",
  },
];
export default function About(){
  const[metricasImpacto, setMetricasImpacto]=useState<MetricaImpacto[]>(cardsBase);
  useEffect(()=>{
    let ativo= true;
    async function carregarMetricas(){
      try{
        const response = await api.get<MetricaImpacto[]>("/api/animals/impacto");
        if (ativo && Array.isArray(response.data) && response.data.length > 0){
          setMetricasImpacto(response.data);
        }
      } catch(error) {
        console.error("Erro ao buscar métricas de impacto:", error);
      }
    }
    carregarMetricas();
    return()=> {
      ativo = false;
    };
    }, []);
    return(
    <section
      id="sobre-nos"
      className="w-full bg-background px-6 pt-14 pb-20 text-text">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#8B4BF5]">
              Nosso propósito
            </span>
            <h2 className="mt-2 text-5xl font-black tracking-tight text-[#1B033C]">
              Sobre nós.
            </h2>
            <p className="mt-3 text-lg font-medium text-text-muted">
              Resgate, cuidado e uma segunda chance.
            </p>
            <p className="mt-5 max-w-xl text-justify text-base leading-relaxed text-text/85">
              Fundado em <strong className="font-semibold text-primary">1980</strong>, o{" "}
              <strong className="font-semibold text-primary">Amigos do Bem</strong> nasceu
              quando vizinhos transformaram um casarão simples em refúgio para animais
              abandonados. Há mais de quatro décadas, unimos resgate, cuidado veterinário,
              vacinação e castração para conectar famílias responsáveis a um novo melhor amigo.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/animais/cachorros"
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-contrast shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1B033C]">
                Adote um animal
              </Link>
              <Link
                href="/doacoes"
                className="rounded-full border border-border-strong bg-paper/20 px-6 py-3 text-sm font-semibold text-[#1B033C] backdrop-blur-xs transition hover:border-primary hover:bg-paper/45 hover:text-primary">
                Doe agora
              </Link>
            </div>
          </div>
          <div className="group rounded-2xl border border-border/70 bg-paper/20 p-3 shadow-md backdrop-blur-xs transition hover:bg-paper/30">
            <div className="relative h-80 overflow-hidden rounded-xl bg-brand-soft/40">
              <Image
                src={IMAGEM_ABRIGO}
                alt="Animais acolhidos pelo abrigo Amigos do Bem"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"/>
            </div>
            <p className="mt-3 text-center text-sm text-text-muted">
              Acolhimento · Cuidado veterinário · Adoção responsável
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-8">
          <div className="mb-6 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8B4BF5]">
              Nosso impacto
            </span>
            <h3 className="mt-2 text-3xl font-black tracking-tight text-[#1B033C]">
              Vidas mudadas.
            </h3>
            <p className="mt-2 text-base font-medium text-text-muted">
              Faça parte da nossa história e ajude a transformar mais recomeços.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {metricasImpacto.map((item) => (
              <div
                key={item.titulo}
                className="rounded-xl border border-border/70 bg-paper/20 p-6 shadow-md backdrop-blur-xs transition hover:-translate-y-0.5 hover:bg-paper/35 hover:shadow-lg">
                <p className="text-4xl font-black text-primary">{item.numero}</p>
                <p className="mt-2 font-bold text-[#1B033C]">{item.titulo}</p>
                <p className="mt-1 text-sm text-text-muted">{item.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}