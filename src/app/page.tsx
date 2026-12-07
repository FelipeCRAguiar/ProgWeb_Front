import About from "@/components/About";
import Footer from "@/components/Footer";
import PetnagensList from "@/components/PetnagensList";
import { ProtectedRoute } from "@/routes/ProtectedRoute";


export default function Home(){
  return(
    <>
      <PetnagensList/>
      <About/>
      <Footer/>
    </>
  );
}