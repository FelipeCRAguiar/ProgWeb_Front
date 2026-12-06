import { useEffect, useState } from "react";
import { listarDepoimentos } from "@/services/testimonials/testimonialsService";
import { mapearDepoimento, DepoimentoTela } from "@/data/testimonials/testimonials.mapper";

export function useDepoimentos() {
  const [dados, setDados] = useState<DepoimentoTela[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregar() {
    setCarregando(true);
    setErro("");
    try {
      const depoimentos = await listarDepoimentos();
      setDados(depoimentos.map((depoimento) => mapearDepoimento(depoimento)));
    } catch {
      setErro("Não foi possível carregar os depoimentos.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  return { dados, carregando, erro, recarregar: carregar };
}
