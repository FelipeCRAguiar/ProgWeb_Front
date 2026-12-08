import Image, {StaticImageData} from "next/image";
import ImagePorquinho from "../../public/img/PetHero/SFPorquinho.png";
import ImageGato from "../../public/img/PetHero/SFGato.png";
import ImageCao from "../../public/img/PetHero/SFCao.png";
import ImageHamster from "../../public/img/PetHero/SFHamster.png";
import ImageCoelho from "../../public/img/PetHero/SFCoelho.png";
import {Petnagem} from "@/services/PetnagemService";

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
  const normalizedCape= pet.capeColor.trim().toLowerCase();
  const imageSrc= petsImageByCapeColor[normalizedCape]??ImageCao;
  const coelhoClass= normalizedCape==="amarela"?"scale-86 origin-bottom" : "";
  return(
    <Image
      src={imageSrc}
      alt={pet.name}
      className={`${className}${coelhoClass}`.trim()}
      priority/>
  );
}