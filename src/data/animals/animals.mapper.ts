import { Animal } from "./animals.mock";

export type AnimalTela = {
  id: number;
  nome: string;
  porte: string;
  imagem?: string;
};

const imagensPorEspecie: Record<string, string> = {
  Cachorro: "/img/PetHero/SFCao.png",
  Gato: "/img/PetHero/SFGato.png",
  Coelho: "/img/PetHero/SFCoelho.png",
  "Porquinho-da-índia": "/img/PetHero/SFPorquinho.png",
  Hamster: "/img/PetHero/SFHamster.png",
};

export function mapearAnimal(animal: Animal): AnimalTela {
  return {
    id: animal.id,
    nome: animal.name,
    porte: animal.race.size,
    imagem:
      animal.animalImage[0]?.imageUrl ||
      imagensPorEspecie[animal.race.species.name],
  };
}