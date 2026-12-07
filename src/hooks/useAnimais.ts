import { useEffect, useState } from "react";
import { listarAnimais } from "@/services/animals/animalsService";
import { mapearAnimal, AnimalTela } from "@/data/animals/animals.mapper";

export function useAnimais() {
  const [dados, setDados] = useState<AnimalTela[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregar() {
      try {
        const animais = await listarAnimais();
        setDados(animais.map((animal) => mapearAnimal(animal)));
      } catch {
        setErro("Não foi possível carregar os animais.");
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  return { dados, carregando, erro };
}
