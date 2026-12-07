"use client";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function Navbar(){
  const pathname = usePathname();
  const isAuthRoute = pathname === "/login" || pathname === "/register";
  const [animaisAberto, setAnimaisAberto]= useState(false);
  const [pequenosAberto, setPequenosAberto]= useState(false);
  const [isLightSection, setIsLightSection]= useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [hoverTopo, setHoverTopo] = useState(false);
  const fecharMenus=()=>{
    setAnimaisAberto(false);
    setPequenosAberto(false);
    };
    const irParaInicio=(e:React.MouseEvent<HTMLAnchorElement>)=>{
        if (window.location.pathname==="/") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            window.history.replaceState(null, "", "/#inicio");
        }
    setShowNavbar(true);
    fecharMenus();
    }
    useEffect(()=>{
    let lastScrollY = window.scrollY;

  const handleScroll=()=>{
    const currentScrollY= window.scrollY;
    setIsLightSection(currentScrollY>500);
     if (currentScrollY<=10){
      setShowNavbar(true);
      if (window.location.hash==="#sobre-nos") {
        window.history.replaceState(null,"","/#inicio");
      }
    }else if(currentScrollY>lastScrollY && !hoverTopo) {
      setShowNavbar(false);
      fecharMenus();
    }else if(currentScrollY<lastScrollY) {
      setShowNavbar(true);
    }
    lastScrollY= currentScrollY;
    };
    const handleMouseMove=(e: MouseEvent)=>{
         if (e.clientY<= 72){
            setHoverTopo(true);
            setShowNavbar(true);
        } else if(hoverTopo && e.clientY>90 && !animaisAberto && !pequenosAberto) {
            setHoverTopo(false);
            if (window.scrollY>10) {
                setShowNavbar(false);
            }
        }
    };
    handleScroll();
        window.addEventListener('scroll', handleScroll,{ passive: true });
        window.addEventListener('mousemove', handleMouseMove,{ passive: true });

    return()=>{
        window.removeEventListener("mousemove", handleMouseMove);
    };
    },[hoverTopo, animaisAberto, pequenosAberto]);
    const effectiveLight = isLightSection || isAuthRoute;
    const textColor= effectiveLight?'text-[#8B4BF5]':'text-white/90';
    const estaVisivel= showNavbar||hoverTopo;
  return(
    <header
    onMouseEnter={()=>{
    setHoverTopo(true);
    setShowNavbar(true);
    }}
    onMouseLeave={()=>{
    setHoverTopo(false);
    if (!animaisAberto && !pequenosAberto && window.scrollY > 10) {
      setShowNavbar(false);
    }
    }}
    className={`fixed inset-x-0 top-0 z-[999] overflow-visible transition-all duration-300 ${
    estaVisivel ? "translate-y-0" : "-translate-y-full"}
    } ${
    effectiveLight? 'bg-[#F8F5FF]/90 text-[#8B4BF5] border-b border-[#C4A7E7]/50 backdrop-blur-md shadow-sm':'bg-transparent text-white'}`}>
      <nav className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6">
        <Link href="/#inicio"
        onClick={irParaInicio}
        className="flex shrink-0 items-center justify-self-start">
          <Image
            src={effectiveLight?"/img/icons/logo.png":"/img/icons/logoBranca.png"}
            alt="Amigos do bem"
            width={180}
            height={72}
            priority
            className="h-14 w-auto origin-left scale-[3.0] object-contain"/>
        </Link>
        <div className={`flex items-center justify-center gap-6 text-sm font-medium ${textColor}`}>
          <Link href="/#inicio"
          onClick={irParaInicio}
            className="transition hover:text-brand">
            Inicial
          </Link>
          <Link href="/#sobre-nos"
          onClick={()=>{
            setShowNavbar(true);
            fecharMenus();
            }} 
            className="transition hover:text-brand">
            Sobre
          </Link>
          <div
            className="relative"
            onMouseEnter={()=>setAnimaisAberto(true)}
            onMouseLeave={fecharMenus}>
            <button
              type="button"
              onClick={()=>setAnimaisAberto(true)}
              className="flex items-center gap-1 transition hover:text-brand">
              <span>Animais</span>
              <span className="text-xs">▾</span>
            </button>
            {animaisAberto&&(
              <div className="absolute left-0 top-full pt-2">
                <div 
                className={`nav-glass w-60 rounded-lg p-1.5 ${
                        effectiveLight ? "nav-glass-light" :""
                        }`}> 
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
                      onClick={() => setPequenosAberto(true)}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left transition hover:bg-paper/80 hover:text-primary">
                      <span>Pequenos Animais Domésticos</span>
                      <span className="text-xs">▸</span>
                    </button>
                    {pequenosAberto && (
                      <div className="left-full top-0 pt-1 sm:absolute sm:pl-1.5 sm:pt-0">
                        <div
                        className={`nav-glass w-48 rounded-lg p-1.5 ${
                        effectiveLight ? "nav-glass-light" : ""
                        }`}>    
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
            href="/register"
            style={{
                color: effectiveLight?"#8B4BF5":"#FFFFFF",
                borderColor: effectiveLight?"#8B4BF5":"rgba(255, 255, 255, 0.6)",
            }}
            className="rounded-full border px-4 py-2 text-sm font-semibold transition hover:bg-[#8B4BF5]/10">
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