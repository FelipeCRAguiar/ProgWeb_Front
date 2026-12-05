<<<<<<< HEAD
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
=======
import {api} from "@/services/api";

export interface Petnagem{
  name: string;
  age?: number | null;
  capeColor: string;
  heightClass: string;
  offsetClass?: string;
  superpower: string;
  powerDescription: string;
}
interface ApiAnimal{
  id: number;
  name: string;
  age?: number | null;
}
const PET_VISUAL_BY_ANIMAL_ID: Record<number,Omit<Petnagem,"name">>={
  1:{
    capeColor: "Vermelha",
    heightClass: "h-[33vw] min-[1920px]:h-[630px]",
    offsetClass: "scale-110 origin-bottom",
    superpower: "Escavação Dimensional",
    powerDescription: "Cria túneis instantâneos para fuga, transporte rápido e esconderijo subterrâneo.",
  },
  2:{
    capeColor: "Rosa",
    heightClass: "h-[13.5vw] min-[1920px]:h-[260px]",
    offsetClass: "scale-90 origin-bottom translate-y-2 md:translate-y-4",
    superpower: "Bochechas de Buraco Negro",
    powerDescription: "Armazena objetos de qualquer tamanho nas bochechas e os dispara com velocidade de canhão.",
  },
  3:{
    capeColor: "Verde",
    heightClass: "h-[14.5vw] min-[1920px]:h-[280px]",
    offsetClass: "scale-80 origin-bottom",
    superpower: "Olhos de Jabuticaba Hipnóticos",
    powerDescription: "Transforma o olhar redondo e escuro do porquinho-da-índia em uma arma irresistível de persuasão e controle.",
  },
  4:{
    capeColor: "Amarela",
    heightClass: "!h-[8vw] min-[1920px]:!h-[155px]",
    offsetClass: "scale-82 origin-bottom",
    superpower: "Salto Quântico",
    powerDescription: "A cada pulo, ele desaparece do espaço normal e reaparece metros à frente em um piscar de olhos.",
  },
  5:{
    capeColor: "Azul",
    heightClass: "h-[15.5vw] min-[1920px]:h-[300px]",
    offsetClass: "scale-92 origin-bottom",
    superpower: "Salto das Sombras",
    powerDescription: "Desaparece nas sombras e reaparece em qualquer ponto alto sem fazer barulho.",
  },
};
const PET_ORDER: Record<string,number>={
  verde: 1,
  azul: 2,
  vermelha: 3,
  rosa: 4,
  amarela: 5,
};
export async function fetchPetnagensFromApi(): Promise<Petnagem[]>{
  const {data: rawData}= await api.get("/api/animals");
  const animals: ApiAnimal[]= Array.isArray(rawData)
    ?rawData
    :Array.isArray(rawData?.data)
      ?rawData.data
      :Array.isArray(rawData?.items)
        ?rawData.items
        :[];
  return (animals)
    .map((animal)=>{
      const preset= PET_VISUAL_BY_ANIMAL_ID[animal.id];
      if(!preset){
        return null;
      }
      return{
        name: animal.name,
        age: animal.age,
        capeColor: preset.capeColor,
        heightClass: preset.heightClass,
        offsetClass: preset.offsetClass,
        superpower: preset.superpower,
        powerDescription: preset.powerDescription,
      };
    })
    .filter((item): item is NonNullable<typeof item>=> item !== null)
    .sort((a,b)=>{
      const orderA= PET_ORDER[a.capeColor.trim().toLowerCase()]??99;
      const orderB= PET_ORDER[b.capeColor.trim().toLowerCase()]??99;
      return orderA-orderB;
    });
}
>>>>>>> 82a7d1da40c2d514d0cab448e3d5374546ad49f7
