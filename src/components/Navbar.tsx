"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";


export default function Navbar(){
  const pathname = usePathname();
  const isPetnagemRoute = pathname === "/petnagem" || pathname.startsWith("/petnagem/");
  const isTransparentRoute = pathname === "/" || isPetnagemRoute;
  const isAuthRoute = pathname === '/login' || pathname === '/register' || pathname === '/usuario' || pathname.startsWith('/form/');
  const { isAuthenticated, signOut } = useAuth();
  const [isLightSection, setIsLightSection]= useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [hoverTopo, setHoverTopo] = useState(false);
 
    const irParaInicio=(e:React.MouseEvent<HTMLAnchorElement>)=>{
        if (window.location.pathname==="/") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            window.history.replaceState(null, "", "/#inicio");
        }
    setShowNavbar(true);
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
    }else if(currentScrollY<lastScrollY) {
      setShowNavbar(true);
    }
    lastScrollY= currentScrollY;
    };
    const handleMouseMove=(e: MouseEvent)=>{
         if (e.clientY<= 72){
            setHoverTopo(true);
            setShowNavbar(true);
        } else if(hoverTopo && e.clientY>90){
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
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("mousemove", handleMouseMove);
    };
    },[hoverTopo]);
    const effectiveLight= !isTransparentRoute||isLightSection;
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
    if (window.scrollY > 10) {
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
            }} 
            className="transition hover:text-brand">
            Sobre
          </Link>
          <Link href="/animais" className="transition hover:text-brand">
          Animais
          </Link>
          <Link href="/form/doacoes" className="transition hover:text-brand">
            Doações
          </Link>
          <Link href="/form/visitas" className="transition hover:text-brand">
            Visita
          </Link>
        </div>
        <div className="flex items-center gap-3 justify-self-end">
          {isAuthenticated ? (
            <>
              <Link href='/usuario' style={{
                  color: effectiveLight ? "#8B4BF5" : "#FFFFFF",
                  borderColor: effectiveLight ? "#8B4BF5" : "rgba(255, 255, 255, 0.6)",
                }}
                className="rounded-full border px-4 py-2 text-sm font-semibold transition hover:bg-[#8B4BF5]/10">
                User
              </Link>
              <button
                type="button"
                onClick={signOut}
                style={{
                  color: effectiveLight ? "#8B4BF5" : "#FFFFFF",
                  borderColor: effectiveLight ? "#8B4BF5" : "rgba(255, 255, 255, 0.6)",
                }}
                className="rounded-full border px-4 py-2 text-sm font-semibold transition hover:bg-[#8B4BF5]/10"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link
                href="/register"
                style={{
                  color: effectiveLight ? "#8B4BF5":"#FFFFFF",
                  borderColor: effectiveLight ? "#8B4BF5":"rgba(255, 255, 255, 0.6)",
                }}
                className="rounded-full border px-4 py-2 text-sm font-semibold transition hover:bg-[#8B4BF5]/10">
                Registrar
              </Link>
              <Link
                href="/login"
                className="rounded-full bg-brand-soft px-4 py-2 text-sm font-semibold text-on-brand transition hover:bg-primary hover:text-primary-contrast">
                Entrar
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}