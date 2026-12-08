"use client";

interface PetnagemDetailsData {
  name: string;
  capeColor: string;
  superpower: string;
  powerDescription: string;
}

interface IProps {
  data: PetnagemDetailsData;
}

export default function PetnagemDetails({ data }: IProps) {
  const { name, capeColor, superpower, powerDescription } = data;

  return (
    <div className="font-sans text-[#F5EEFF]">
      <h1 className="m-0 text-4xl font-bold tracking-tight text-white md:text-6xl">
        {name}
      </h1>

      <div className="my-4 w-full border-t border-white/50 py-4 md:w-3/4">
        <h2 className="mb-3 text-base font-bold uppercase tracking-wider text-[#C4A7E7]">
          Informações
        </h2>

        <table className="w-full border-collapse text-left text-sm md:text-base">
          <tbody>
            <tr>
              <td className="py-1.5 pr-8 font-normal text-[#C4A7E7]">
                Capa
              </td>
              <td className="py-1.5 pr-8 font-semibold text-white">
                {capeColor}
              </td>
            </tr>

            <tr>
              <td className="py-1.5 pr-8 font-normal text-[#C4A7E7]">
                Superpoder
              </td>
              <td className="py-1.5 pr-8 font-semibold text-[#BC97F9]">
                {superpower}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="my-4 w-full border-t border-white/50 py-4 md:w-3/4">
        <h2 className="mb-2 text-base font-bold uppercase tracking-wider text-[#C4A7E7]">
          Descrição do Poder
        </h2>

        <p className="text-sm leading-relaxed text-[#F5EEFF]/90 md:text-base">
          {powerDescription}
        </p>
      </div>
    </div>
  );
}