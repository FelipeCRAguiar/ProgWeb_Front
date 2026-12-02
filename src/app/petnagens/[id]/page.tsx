import { notFound } from "next/navigation";
import PetnagensCarousel from "@/components/PetnagensCarousel";
import { PETNAGENS_CONFIG } from "@/data/Petnagem";

interface PageProps {
  params: Promise<{ id: string }>;
}
export default async function PetnagemPage({ params }: PageProps) {
  const { id } = await params;
  const exists = PETNAGENS_CONFIG.some((pet)=> pet.id === id);
  if (!exists) {
    notFound();
  }
  return <PetnagensCarousel petnagens={PETNAGENS_CONFIG} activeId={id}/>;
}