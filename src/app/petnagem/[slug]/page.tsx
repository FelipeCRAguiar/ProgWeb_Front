import {notFound} from "next/navigation";
import PetnagemCarousel from "@/components/PetnagemCarousel";
import {fetchPetnagensFromApi} from "@/services/PetnagemService";

interface PageProps{
  params: Promise<{slug: string}>;
}
export default async function PetnagemPage({params}: PageProps){
  const {slug}= await params;
  const decodedSlug= decodeURIComponent(slug).trim().toLowerCase();
  const petnagens= await fetchPetnagensFromApi();
  const exists= petnagens.some(
    (pet)=>pet.name.trim().toLowerCase()===decodedSlug
  );
  if(!exists){
    notFound();
  }
  return <PetnagemCarousel petnagens={petnagens} activeSlug={decodedSlug}/>;
}