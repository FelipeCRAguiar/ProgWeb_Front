import { api } from "@/lib/api";
import { Animal } from "@/data/animals/animals.mock";

export async function listarAnimais(): Promise<Animal[]> {
  const resposta = await api.get("/api/animals", {
    params: { limit: 100 },
  });
  return resposta.data.data;
}
