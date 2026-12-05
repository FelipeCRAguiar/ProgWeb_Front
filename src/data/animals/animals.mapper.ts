import { Animal } from "./animals.mock";

export type AnimalTela = {
  id: number;
  nome: string;
  porte: string;
  imagem?: string;
};

export function mapearAnimal(animal: Animal): AnimalTela {
  return {
    id: animal.id,
    nome: animal.name,
    porte: animal.race.size,
    imagem: animal.animalImage[0]?.imageUrl,
  };
}
