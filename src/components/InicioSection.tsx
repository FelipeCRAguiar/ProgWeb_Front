import PetnagensList from "./PetnagensList";

export default function InicioSection() {
  return (
    <section
      id="inicio"
      className="bg-inicio relative flex min-h-screen w-full items-center justify-center">
      <PetnagensList/>
    </section>
  );
}