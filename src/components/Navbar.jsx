"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [animaisAberto, setAnimaisAberto] = useState(false);
  const [pequenosAberto, setPequenosAberto] = useState(false);
  return (
<header className="fixed inset-x-0 top-0 z-[999] overflow-visible bg-primary text-white shadow-md">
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
          <div
            className="relative"
            onMouseEnter={() => setAnimaisAberto(true)}
            onMouseLeave={() => {
              setAnimaisAberto(false);
              setPequenosAberto(false);
            }}>
             <button
              type="button"
              onClick={() => setAnimaisAberto((prev) => !prev)}
              className="flex items-center gap-1 transition hover:text-brand">
              <span>Animais</span>
              <span className="text-xs">▾</span>
            </button>
            {animaisAberto && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-60 rounded-lg border border-border/50 bg-brand-soft/60 p-1.5 text-on-brand shadow-lg backdrop-blur-md">
                  <Link
                    href="/animais/cachorros"
                    className="block rounded-md px-3 py-2 transition hover:bg-paper/80 hover:text-primary">
                    Cachorros
                  </Link>
                  <Link
                    href="/animais/gatos"
                    className="block rounded-md px-3 py-2 transition hover:bg-paper/80 hover:text-primary">
                    Gatos
                  </Link>
                  <div
                    className="relative"
                    onMouseEnter={() => setPequenosAberto(true)}
                    onMouseLeave={() => setPequenosAberto(false)}>
                    <button
                      type="button"
                      onClick={() => setPequenosAberto((prev) => !prev)}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left transition hover:bg-paper/80 hover:text-primary">
                      <span>Pequenos Animais Domésticos</span>
                      <span className="text-xs">▸</span>
                    </button>
                    {pequenosAberto && (
                      <div className="left-full top-0 pt-1 sm:absolute sm:pl-1.5 sm:pt-0">
                        <div className="w-48 rounded-lg border border-border/50 bg-brand-soft/60 p-1.5 text-on-brand shadow-lg backdrop-blur-md">
                          <Link
                            href="/animais/pequenos/hamster"
                            className="block rounded-md px-3 py-2 transition hover:bg-paper/80 hover:text-primary">
                            Hamster
                          </Link>
                          <Link
                            href="/animais/pequenos/coelho"
                            className="block rounded-md px-3 py-2 transition hover:bg-paper/80 hover:text-primary">
                            Coelho
                          </Link>
                          <Link
                            href="/animais/pequenos/porquinho-da-india"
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
        <div className="flex items-center justify-self-end">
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