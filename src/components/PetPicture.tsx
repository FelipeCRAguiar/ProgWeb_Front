import Image, { StaticImageData } from "next/image";
import ImagePorquinho from "../../public/img/PetHero/SFPorquinho.png";
import ImageGato from "../../public/img/PetHero/SFGato.png";
import ImageCao from "../../public/img/PetHero/SFCão.png";
import ImageHamster from "../../public/img/PetHero/SFHamster.png";
import ImageCoelho from "../../public/img/PetHero/SFCoelho.png";

import {Petnagem} from "@/data/Petnagem";

const petsImage: Record<Petnagem["id"], StaticImageData> = {
  porquinho: ImagePorquinho,
  gato: ImageGato,
  cao: ImageCao,
  hamster: ImageHamster,
  coelho: ImageCoelho,
};
interface PetPictureProps {
  pet: Petnagem;
  className?: string;
}
export default function PetPicture({ pet, className = ""}: PetPictureProps) {
  return (
    <Image
      src={petsImage[pet.id]}
      alt={pet.name}
      className={className}
      priority/>
  );
}