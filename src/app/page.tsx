import About from "@/components/About";
import Footer from "@/components/Footer";
import PetnagensList from "@/components/PetnagensList";


export default function Home(){
  return(
    <>
      <PetnagensList/>
      <About/>
      <Footer/>
    </>
  );
}
