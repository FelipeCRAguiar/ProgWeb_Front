export interface Petnagem {
  id: "porquinho" | "gato" | "cao" | "hamster" | "coelho";
  name: string;
  capeColor: string;
  heightClass: string;
  offsetClass?: string;
}
export const PETNAGENS_CONFIG: Petnagem[] = [
  {
    id: "porquinho",
    name: "Porquinho-da-Índia",
    capeColor: "Verde",
    heightClass: "h-[14.5vw] min-[1920px]:h-[280px]",
    offsetClass: "scale-80 origin-bottom",
  },
  {
    id: "gato",
    name: "Gato",
    capeColor: "Azul",
    heightClass: "h-[15.5vw] min-[1920px]:h-[300px]",
    offsetClass: "scale-92 origin-bottom",
  },
  {
    id: "cao",
    name: "Cão",
    capeColor: "Vermelha",
    heightClass: "h-[33vw] min-[1920px]:h-[630px]",
    offsetClass: "scale-110 origin-bottom",
  },
  {
    id: "hamster",
    name: "Hamster",
    capeColor: "Rosa",
    heightClass: "h-[13.5vw] min-[1920px]:h-[260px]",
    offsetClass: "scale-90 origin-bottom translate-y-2 md:translate-y-4",
  },
  {
    id: "coelho",
    name: "Coelho",
    capeColor: "Amarela",
    heightClass: "!h-[8vw] min-[1920px]:!h-[155px]",
    offsetClass: "scale-82 origin-bottom",
  },
];