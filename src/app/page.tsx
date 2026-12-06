import PetnagensList from "@/components/PetnagensList";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home(){
  return(
    <main className="w-full overflow-x-clip">
      <section
      id="inicio"
      className="relative flex min-h-screen w-full items-center justify-center bg-[radial-gradient(circle_at_top,_#3B1678_0%,_#1B033C_65%,_#110126_100%)]">
      <PetnagensList/>
      </section>
      <About/>
      <Footer/>
    </main>
  );
}
