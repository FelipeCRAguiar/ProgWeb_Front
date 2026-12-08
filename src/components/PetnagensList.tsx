
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import PetPicture from "./PetPicture";
import { PETNAGENS_CONFIG, type Petnagem as PetnagemLocal } from "@/data/Petnagem";
import {
  fetchPetnagensFromApi,
  type Petnagem as PetnagemApi,
} from "@/services/PetnagemService";

type PetData = PetnagemLocal | PetnagemApi;

interface PetnagensListProps {
  pets?: PetnagemLocal[];
}

export default function PetnagensList({ pets }: PetnagensListProps) {
  const [items, setItems] = useState<PetData[]>(pets ?? []);
  const [loading, setLoading] = useState(!pets);

  useEffect(() => {
    if (pets) {
      setItems(pets);
      setLoading(false);
      return;
    }

    fetchPetnagensFromApi()
      .then(setItems)
      .catch(() => setItems(PETNAGENS_CONFIG))
      .finally(() => setLoading(false));
  }, [pets]);

  if (loading) {
    return null;
  }

  return (
    <section
      id="inicio"
      className="bg-inicio relative flex min-h-screen w-full items-center justify-center"
    >
      <div className="relative flex w-fit max-w-full flex-col items-center justify-center">
        <motion.p
          className="relative z-10 mb-6 select-none text-center text-sm font-semibold uppercase tracking-[0.25em] text-[#C4A7E7] drop-shadow-[0_2px_10px_rgba(188,151,249,0.35)] sm:text-base md:mb-8 md:text-lg"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          Nossos patrulhadores
        </motion.p>

        <div className="relative flex w-fit max-w-full flex-col items-center justify-center">
          <motion.h1
            className="relative z-10 m-0 select-none whitespace-nowrap font-display text-[15vw] font-black uppercase leading-[0.85] tracking-[-0.02em] text-primary-contrast min-[1920px]:text-[18rem]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1.4 }}
          >
            PETNAGENS
          </motion.h1>

          <motion.section
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex w-full translate-y-[32%] items-end justify-center -space-x-2 px-2 md:-space-x-4"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.4 }}
          >
            {items.map((pet) => {
              const href =
                "id" in pet
                  ? `/petnagens/${pet.id}`
                  : `/petnagem/${encodeURIComponent(pet.name.trim().toLowerCase())}`;

              return (
                <motion.div
                  key={href}
                  className={`relative flex min-w-0 flex-1 items-end justify-center ${pet.heightClass} ${pet.offsetClass ?? ""}`}
                  whileHover={{ scale: 1.2, zIndex: 30 }}
                  whileTap={{ scale: 0.85 }}
                  transition={{ duration: 0.5 }}
                >
                  <Link
                    href={href}
                    className="pointer-events-auto flex h-fit w-fit cursor-pointer items-end justify-center"
                  >
                    <PetPicture
                      pet={pet}
                      className="pet-shadow max-h-full w-auto max-w-full object-contain object-bottom"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </motion.section>
        </div>
      </div>

      <a
        href="#sobre-nos"
        aria-label="Ir para Sobre nós"
        className="absolute bottom-6 left-1/2 z-30 inline-flex -translate-x-1/2 items-center justify-center text-brand transition hover:text-primary-contrast"
      >
        <Image
          src="/img/icons/seta.png"
          alt="Ir para Sobre nós"
          width={20}
          height={20}
          unoptimized
          className="h-5 w-5 animate-bounce object-contain"
        />
      </a>
    </section>
  );
}
