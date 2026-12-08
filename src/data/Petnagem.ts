export interface Petnagem {
  id: "porquinho" | "gato" | "cao" | "hamster" | "coelho";
  name: string;
  capeColor: string;
  heightClass: string;
  offsetClass?: string;
  superpower: string;
  powerDescription: string;
}
export const PETNAGENS_CONFIG: Petnagem[] = [
  {
    id: "porquinho",
    name: "Stuart",
    capeColor: "Verde",
    heightClass: "h-[14.5vw] min-[1920px]:h-[280px]",
    offsetClass: "scale-80 origin-bottom",
    superpower: "Olhos de Jabuticaba Hipnóticos",
    powerDescription: "Transforma o olhar redondo e escuro do porquinho-da-índia em uma arma irresistível de persuasão e controle.",
  },
  {
    id: "gato",
    name: "Francisco",
    capeColor: "Azul",
    heightClass: "h-[15.5vw] min-[1920px]:h-[300px]",
    offsetClass: "scale-92 origin-bottom",
    superpower: "Hipnose do Ronronar",
    powerDescription: "A frequência vibracional do ronronar dele altera a gravidade ao redor. ",
  },
  {
    id: "cao",
    name: "Lagertha",
    capeColor: "Vermelha",
    heightClass: "h-[33vw] min-[1920px]:h-[630px]",
    offsetClass: "scale-110 origin-bottom",
    superpower: "Escavação Dimensional",
    powerDescription: "Ao cavar um buraco no chão, ela abre túneis subterrâneos instantâneos para escapar de armadilhas, esconder itens importantes ou viajar rápido por debaixo da terra.",
  },
  {
    id: "hamster",
    name: "Chanel",
    capeColor: "Rosa",
    heightClass: "h-[13.5vw] min-[1920px]:h-[260px]",
    offsetClass: "scale-90 origin-bottom translate-y-2 md:translate-y-4",
    superpower: "Bochechas de Buraco Negro",
    powerDescription:"Ele consegue guardar objetos de qualquer tamanho dentro das bochechas e cuspir tudo de volta na hora certa com velocidade de canhão.",
  },
  {
    id: "coelho",
    name: "Pernalonga",
    capeColor: "Amarela",
    heightClass: "!h-[8vw] min-[1920px]:!h-[155px]",
    offsetClass: "scale-82 origin-bottom",
    superpower: "Salto Quântico",
    powerDescription: "A cada pulo, ele desaparece do espaço normal e reaparece metros à frente em um piscar de olhos.",
  },
];