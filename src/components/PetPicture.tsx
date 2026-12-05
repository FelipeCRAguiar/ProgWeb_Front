<<<<<<< HEAD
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
=======
import Image, {StaticImageData} from "next/image";
import ImagePorquinho from "../../public/img/PetHero/SFPorquinho.png";
import ImageGato from "../../public/img/PetHero/SFGato.png";
import ImageCao from "../../public/img/PetHero/SFCao.png";
import ImageHamster from "../../public/img/PetHero/SFHamster.png";
import ImageCoelho from "../../public/img/PetHero/SFCoelho.png";
import {Petnagem} from "@/data/Petnagem";

const petsImageByCapeColor: Record<string, StaticImageData>={
  verde: ImagePorquinho,
  azul: ImageGato,
  vermelha: ImageCao,
  rosa: ImageHamster,
  amarela: ImageCoelho,
};
interface PetPictureProps{
  pet: Petnagem;
  className?: string;
}
export default function PetPicture({pet, className=""}: PetPictureProps){
  const imageSrc= petsImageByCapeColor[pet.capeColor.trim().toLowerCase()] ?? ImageCao;
  return(
    <Image
      src={imageSrc}
>>>>>>> 82a7d1da40c2d514d0cab448e3d5374546ad49f7
      alt={pet.name}
      className={className}
      priority/>
  );
}