"use client";

import {useEffect, useState} from "react";
import {AnimatePresence, motion} from "framer-motion";
import {Petnagem} from "@/services/PetnagemService";
import PetnagemDetails from "./PetnagemDetails";
import PetPicture from "./PetPicture";

enum enPosition{
  FRONT= 0,
  MIDDLE= 1,
  BACK= 2,
}
interface IProps{
  petnagens: Petnagem[];
  activeSlug: string;
}
const normalizeKey=(value: string)=>
  value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
const bgByCapeColor: Record<string,string>={
  vermelha: "/img/background/bgCao.png",
  rosa: "/img/background/bgHamster.png",
  verde: "/img/background/bgPorco.png",
  amarela: "/img/background/bgCoelho.png",
  azul: "/img/background/bgGato.png",
};
const bgFallbackColorByCape: Record<string,string>={
  vermelha: "#B91C1C",
  rosa: "#C2185B",
  verde: "#15803D",
  amarela: "#CA8A04",
  azul: "#1D4ED8",
};
const getItemStyles=(position: enPosition)=>{
  if(position===enPosition.FRONT){
    return{
      filter: "blur(10px)",
      scale: 1.05,
      left: "-25%",
      top: "8%",
      opacity: 0.78,
      zIndex: 3,
    };
  }
  if(position===enPosition.MIDDLE){
    return{
      filter: "blur(0px)",
      left: "24%",
      scale: 1.04,
      top: "-4%",
      opacity: 1,
      zIndex: 2,
    };
  }
  return{
    filter: "blur(10px)",
    scale: 0.7,
    left: "13%",
    opacity: 0.68,
    zIndex: 1,
    top: "-17%",
  };
};
export default function PetnagemCarousel({petnagens, activeSlug}: IProps){
  const initialIndex= petnagens.findIndex(
    (pet)=>normalizeKey(pet.name)===normalizeKey(activeSlug)
  );
  const [activeIndex, setActiveIndex]= useState(
    (initialIndex>=0 ? initialIndex : 0)-1
  );
  const [visibleItems, setVisibleItems]= useState<Petnagem[]>([]);
  const [startInteractionPosition, setStartInteractionPosition]=useState<number | null>(null);
  useEffect(()=>{
    Object.values(bgByCapeColor).forEach((src)=>{
      const img= new window.Image();
      img.src= src;
    });
  },[]);
  useEffect(()=>{
    if(petnagens.length===0){
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisibleItems([]);
      return;
    }
    const indexInArrayScope=
      ((activeIndex%petnagens.length)+petnagens.length)%petnagens.length;
    setVisibleItems(
      [...petnagens, ...petnagens].slice(
        indexInArrayScope,
        indexInArrayScope+3
      )
    );
  },[petnagens, activeIndex]);
  const currentPet= visibleItems[enPosition.MIDDLE];
  const handleChangeActiveIndex=(newDirection: number)=>{
    setActiveIndex((prevActiveIndex)=>prevActiveIndex+newDirection);
  };
  const handleItemClick=(position: number)=>{
    if(position===enPosition.FRONT){
      handleChangeActiveIndex(-1);
    } else if(position===enPosition.BACK){
      handleChangeActiveIndex(1);
    }
  };
  const handlePointerDown=(e: React.PointerEvent<HTMLDivElement>)=>{
    setStartInteractionPosition(e.clientX);
  };
  const handlePointerUp=(e: React.PointerEvent<HTMLDivElement>)=>{
    if(startInteractionPosition===null){
      return;
    }
    const diffPosition= e.clientX-startInteractionPosition;
    if(Math.abs(diffPosition)>20){
      handleChangeActiveIndex(diffPosition>0 ? -1 : 1);
    }
    setStartInteractionPosition(null);
  };
  if(visibleItems.length===0||!currentPet){
    return null;
  }
  const normalizedCape= normalizeKey(currentPet.capeColor);
  const currentBg=
    bgByCapeColor[normalizedCape] ?? "/img/background/bgCao.png";
  const currentBgColor= bgFallbackColorByCape[normalizedCape] ?? "#1B033C";
  return(
    <div
      className="flex h-screen w-screen items-center justify-between overflow-hidden bg-cover bg-center bg-no-repeat px-[5%] text-white transition-colors duration-500"
      style={{
        backgroundColor: currentBgColor,
        backgroundImage: `url("${currentBg}")`,
      }}>
      <div className="relative h-[90vh] w-[58%] shrink-0">
        <div
          className="relative h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}>
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, position)=>{
              const baseStyle= getItemStyles(position);
              return(
                <motion.div
                  key={item.name}
                  onClick={()=>handleItemClick(position)}
                  className={`absolute inset-y-0 h-full w-[68%] [&_img]:h-full [&_img]:w-full [&_img]:object-contain [&_img]:object-bottom ${
                    position!==enPosition.MIDDLE ? "cursor-pointer" : ""
                  }`}
                  transition={{duration: 0.6}}
                  initial={{
                    x: "-120%",
                    scale: 0.9,
                  }}
                  animate={{
                    x: 0,
                    ...baseStyle,
                  }}
                  exit={{
                    x: "-40%",
                    opacity: 0,
                    scale: 1,
                  }}>
                  <PetPicture pet={item}/>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
      <motion.div
        key={currentPet.name}
        className="relative my-auto w-[40%] shrink-0 text-white"
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{duration: 0.4}}>
        <PetnagemDetails data={currentPet}/>
      </motion.div>
    </div>
  );
}