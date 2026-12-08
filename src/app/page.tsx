
import AboutSection from "@/components/AboutSection";
import PetnagensList from "@/components/PetnagensList";

export default function Home() {
  return (
    <main className="w-full">
      <PetnagensList />
      <AboutSection />
    </main>
  );
}
