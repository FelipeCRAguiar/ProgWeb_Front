"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Petnagem } from "@/data/Petnagem";
import PetnagemDetails from "./PetnagemDetails";
import PetPicture from "./PetPicture";

enum enPosition {
  FRONT = 0,
  MIDDLE = 1,
  BACK = 2,
}
interface IProps {
  petnagens: Petnagem[];
  activeId: string;
}
const bgFiles: Record<Petnagem["id"], string> = {
  porquinho: "/img/background/bgPorco.png",
  gato: "/img/background/bgGato.png",
  cao: "/img/background/bgCao.png",
  hamster: "/img/background/bgHamster.png",
  coelho: "/img/background/bgCoelho.png",
};
const scaleByPet: Partial<Record<Petnagem["id"], number>> = {
  coelho: 0.72,
  gato: 0.88,
  cao: 0.92,
};
const getItemStyles = (position: enPosition) => {
  if (position === enPosition.FRONT) {
    return {
      filter: "blur(10px)",
      scale: 1.05,
      left: "-25%",
      top: "8%",
      opacity: 0.78,
      zIndex: 3,
    };
  }
  if (position === enPosition.MIDDLE) {
    return {
      filter: "blur(0px)",
      left: "24%",
      scale: 1.04,
      top: "-4%",
      opacity: 1,
      zIndex: 2,
    };
  }
  return {
    filter: "blur(10px)",
    scale: 0.7,
    left: "13%",
    opacity: 0.68,
    zIndex: 1,
    top: "-17%",
  };
};
export default function PetnagensCarousel({ petnagens, activeId }: IProps) {
  const initialIndex = petnagens.findIndex((pet) => pet.id === activeId);
  const [activeIndex, setActiveIndex] = useState(
    (initialIndex >= 0 ? initialIndex : 0) - 1
  );
  const [startInteractionPosition, setStartInteractionPosition] =
    useState<number>(0);
  const visibleItems = useMemo(() => {
    if (petnagens.length === 0) {
      return [];
    }
    const indexInArrayScope =
      ((activeIndex % petnagens.length) + petnagens.length) % petnagens.length;
    return [...petnagens, ...petnagens].slice(
      indexInArrayScope,
      indexInArrayScope + 3
    );
  }, [petnagens, activeIndex]);
  const currentPet = visibleItems[enPosition.MIDDLE];
  const handleChangeActiveIndex = (newDirection: number) => {
    setActiveIndex((prevActiveIndex) => prevActiveIndex + newDirection);
  };
  const handleItemClick = (position: number) => {
    if (position === enPosition.FRONT) {
      handleChangeActiveIndex(-1);
    } else if (position === enPosition.BACK) {
      handleChangeActiveIndex(1);
    }
  };
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    setStartInteractionPosition(e.clientX);
  };
  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    if (!startInteractionPosition) {
      return;
    }
    rotateCarousel(e.clientX);
    setStartInteractionPosition(0);
  };
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setStartInteractionPosition(e.touches[0].clientX);
  };
  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!startInteractionPosition) {
      return;
    }
    rotateCarousel(e.changedTouches[0].clientX);
    setStartInteractionPosition(0);
  };
  const rotateCarousel = (clientX: number) => {
    const diffPosition = clientX - startInteractionPosition;
    const newPosition = diffPosition > 0 ? -1 : 1;
    handleChangeActiveIndex(newPosition);
  };
  if (visibleItems.length === 0 || !currentPet) {
    return null;
  }
  return (
    <div
      className="flex h-screen w-screen items-center justify-between overflow-hidden bg-cover bg-center bg-no-repeat px-[5%] text-white"
      style={{ backgroundImage: `url("${bgFiles[currentPet.id]}")` }}>
      <div className="relative h-[90vh] w-[58%] shrink-0">
        <div
          className="relative h-full w-full cursor-grab active:cursor-grabbing"
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}>
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, position) => {
              const baseStyle = getItemStyles(position);
              const sizeFactor = scaleByPet[item.id] ?? 1;
              return (
                <motion.div
                  key={item.id}
                  onClick={() => handleItemClick(position)}
                  className={`absolute inset-y-0 h-full w-[68%] [&_img]:h-full [&_img]:w-full [&_img]:object-contain [&_img]:object-bottom ${
                    position !== enPosition.MIDDLE ? "cursor-pointer" : ""
                  }`}
                  transition={{ duration: 0.8 }}
                  initial={{
                    x: "-120%",
                    scale: 0.9 * sizeFactor,
                  }}
                  animate={{
                    x: 0,
                    ...baseStyle,
                    scale: baseStyle.scale * sizeFactor,
                  }}
                  exit={{
                    x: "-40%",
                    opacity: 0,
                    scale: 1 * sizeFactor,
                  }}>
                  <PetPicture pet={item} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
      <motion.div
        className="relative my-auto w-[40%] shrink-0 text-white [&_*]:!text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 2 }}>
        <PetnagemDetails data={currentPet} />
      </motion.div>
    </div>
  );
}