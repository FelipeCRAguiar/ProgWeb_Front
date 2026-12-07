import {Petnagem} from "@/services/PetnagemService";

interface IProps{
  data: Petnagem;
}
export default function PetnagemDetails({data}: IProps){
  const {name, age, capeColor, superpower, powerDescription}= data;
  const formattedAge=
    age===0 ? "Menos de 1 ano" : `${age} ${age===1 ? "ano" : "anos"}`;
  return(
    <div className="font-sans text-white">
      <h1 className="m-0 text-4xl font-bold tracking-tight md:text-6xl">
        {name}
      </h1>
      <div className="my-3 w-full border-t border-white/50 py-3 md:w-3/4">
        <h2 className="mb-2 text-base font-bold uppercase tracking-wider">
          Informações
        </h2>
        <table className="w-full border-collapse text-left text-sm md:text-base">
          <tbody>
            <tr>
              <td className="py-0.5 pr-8 font-normal">Idade</td>
              <td className="py-0.5 pr-8 font-semibold">{formattedAge}</td>
            </tr>
            <tr>
              <td className="py-0.5 pr-8 font-normal">Capa</td>
              <td className="py-0.5 pr-8 font-semibold">{capeColor}</td>
            </tr>
            <tr>
              <td className="py-0.5 pr-8 font-normal">Superpoder</td>
              <td className="py-0.5 pr-8 font-semibold">{superpower}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="my-3 w-full border-t border-white/50 py-3 md:w-3/4">
        <h2 className="mb-1.5 text-base font-bold uppercase tracking-wider">
          Descrição do Poder
        </h2>
        <p className="text-sm leading-snug md:text-base">{powerDescription}</p>
      </div>
    </div>
  );
}