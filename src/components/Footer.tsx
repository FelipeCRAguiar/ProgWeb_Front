"use client";
import Image from "next/image";
import type { FooterInfo } from "@/services/FooterService";

interface FooterProps {
  info?: FooterInfo | null;
}
export default function Footer({ info }: FooterProps){
  return(
    <footer className="bg-inicio text-brand/85 px-6 py-6 border-t border-border/20">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <p className="text-sm font-semibold text-primary-contrast">Amigos do Bem</p>
          {info && (
            <div className="mt-1 space-y-0.5 text-xs text-brand/80">
              <p>{info.address}</p>
              <p>{info.workingHours}</p>
              <p>{info.phone}</p>
            </div>
          )}
        </div>
        <a
          href="#inicio"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand transition hover:text-primary-contrast">
          <span>Voltar ao topo</span>
          <Image
            src="/img/icons/setaCima.png"
            alt="Voltar ao topo"
            width={14}
            height={14}
            unoptimized
            className="h-3.5 w-3.5 object-contain" />
        </a>
      </div>
    </footer>
  );
}