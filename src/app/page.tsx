import PetnagensList from "@/components/PetnagensList";

export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-x-clip bg-[radial-gradient(circle_at_center,#2A095A_0%,#1B033C_100%)] text-primary-contrast">
      <PetnagensList />
    </main>
  );
}