"use client";

import {useEffect, useState} from "react";
import Link from "next/link";
import {motion} from "framer-motion";
import PetPicture from "./PetPicture";
import {fetchPetnagensFromApi, Petnagem} from "@/data/Petnagem";

export default function PetnagensList(){
  const [items, setItems]= useState<Petnagem[]>([]);
  const [loading, setLoading]= useState(true);
  useEffect(()=>{
    let active= true;
    fetchPetnagensFromApi()
      .then((data)=>{
        if(active) setItems(data);
      })
      .finally(()=>{
        if(active) setLoading(false);
      });
    return()=>{
      active= false;
    };
  },[]);
  if(loading){
    return null;
  }
  return(
    <div className="relative flex w-fit max-w-full flex-col items-center justify-center">
      <motion.h1
        className="relative z-10 m-0 select-none whitespace-nowrap font-display text-[15vw] font-black uppercase leading-[0.85] tracking-[-0.02em] text-primary-contrast min-[1920px]:text-[18rem]"
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{delay: 0.4, duration: 1.4}}>
        PETNAGENS
      </motion.h1>
      <motion.section
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex w-full translate-y-[32%] items-end justify-center -space-x-2 px-2 md:-space-x-4"
        initial={{y: -100, opacity: 0}}
        animate={{y: 0, opacity: 1}}
        transition={{duration: 1.4}}>
        {items.map((pet)=>{
          const slug= encodeURIComponent(pet.name.trim().toLowerCase());
          return(
            <motion.div
              key={pet.name}
              className={`relative flex min-w-0 flex-1 items-end justify-center ${pet.heightClass} ${pet.offsetClass ?? ""}`}
              whileHover={{scale: 1.2, zIndex: 30}}
              whileTap={{scale: 0.85}}
              transition={{duration: 0.5}}>
              <Link
                href={`/petnagem/${slug}`}
                className="pointer-events-auto flex h-fit w-fit cursor-pointer items-end justify-center">
                <PetPicture
                  pet={pet}
                  className="pet-shadow max-h-full w-auto max-w-full object-contain object-bottom"/>
              </Link>
            </motion.div>
          );
        })}
      </motion.section>
    </div>
  );
}