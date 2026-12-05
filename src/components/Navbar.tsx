"use client";

import {useState} from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar(){
  const [animaisAberto, setAnimaisAberto]= useState(false);
  const [pequenosAberto, setPequenosAberto]= useState(false);
  const fecharMenus=()=>{
    setAnimaisAberto(false);
    setPequenosAberto(false);
  };
  return(
    <header className="fixed inset-x-0 top-0 z-[999] overflow-visible bg-transparent">
      <nav className="mx-auto grid h-20 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6">
        <Link href="/" className="flex shrink-0 items-center justify-self-start">
          <Image
            src="/img/icons/logoBranca.png"
            alt="Amigos do bem"
            width={180}
            height={72}
            priority
            className="h-14 w-auto origin-left scale-[3.0] object-contain"/>
        </Link>
        <div className="flex items-center justify-center gap-6 text-sm font-medium text-white/90">
          <Link href="/" className="transition hover:text-brand">
            Inicial
          </Link>
          <Link href="/#sobre-nos" className="transition hover:text-brand">
            Sobre
          </Link>
          <div
            className="relative"
            onMouseEnter={()=>setAnimaisAberto(true)}
            onMouseLeave={fecharMenus}>
            <button
              type="button"
              onClick={()=>setAnimaisAberto((prev)=>!prev)}
              className="flex items-center gap-1 transition hover:text-brand">
              <span>Animais</span>
              <span className="text-xs">▾</span>
            </button>
            {animaisAberto && (
              <div className="absolute left-0 top-full pt-2">
                <div className="nav-glass w-60 rounded-lg p-1.5">
                  <Link
                    href="/animais/cachorros"
                    onClick={fecharMenus}
                    className="block rounded-md px-3 py-2 transition hover:bg-paper/80 hover:text-primary">
                    Cachorros
                  </Link>
                  <Link
                    href="/animais/gatos"
                    onClick={fecharMenus}
                    className="block rounded-md px-3 py-2 transition hover:bg-paper/80 hover:text-primary">
                    Gatos
                  </Link>
                  <div
                    className="relative"
                    onMouseEnter={()=>setPequenosAberto(true)}
                    onMouseLeave={()=>setPequenosAberto(false)}>
                    <button
                      type="button"
                      onClick={()=>setPequenosAberto((prev)=>!prev)}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left transition hover:bg-paper/80 hover:text-primary">
                      <span>Pequenos Animais Domésticos</span>
                      <span className="text-xs">▸</span>
                    </button>
                    {pequenosAberto && (
                      <div className="left-full top-0 pt-1 sm:absolute sm:pl-1.5 sm:pt-0">
                        <div className="nav-glass w-48 rounded-lg p-1.5">
                          <Link
                            href="/animais/pequenos/hamster"
                            onClick={fecharMenus}
                            className="block rounded-md px-3 py-2 transition hover:bg-paper/80 hover:text-primary">
                            Hamster
                          </Link>
                          <Link
                            href="/animais/pequenos/coelho"
                            onClick={fecharMenus}
                            className="block rounded-md px-3 py-2 transition hover:bg-paper/80 hover:text-primary">
                            Coelho
                          </Link>
                          <Link
                            href="/animais/pequenos/porquinho-da-india"
                            onClick={fecharMenus}
                            className="block rounded-md px-3 py-2 transition hover:bg-paper/80 hover:text-primary">
                            Porquinho da Índia
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
          <Link href="/doacoes" className="transition hover:text-brand">
            Doações
          </Link>
          <Link href="/visita" className="transition hover:text-brand">
            Visita
          </Link>
        </div>
        <div className="flex items-center gap-3 justify-self-end">
          <Link
            href="/cadastro"
            className="rounded-full border border-white/60 px-4 py-2 text-sm font-semibold text-white transition hover:border-brand hover:text-brand">
            Registrar
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-brand-soft px-4 py-2 text-sm font-semibold text-on-brand transition hover:bg-primary hover:text-primary-contrast">
            Entrar
          </Link>
        </div>
      </nav>
    </header>
  );
}