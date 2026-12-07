import { api } from "@/lib/api";

export interface MetricaImpacto{
  numero: string;
  titulo: string;
  descricao: string;
}
export const cardsBaseImpacto: MetricaImpacto[]=[
  {
    numero: "...",
    titulo: "Animais adotados",
    descricao: "Cães, gatos e pequenos domésticos em novos lares.",
  },
  {
    numero: "...",
    titulo: "Resgates e cuidados",
    descricao: "Atendimento veterinário, alimentação e abrigo seguro.",
  },
  {
    numero: "...",
    titulo: "Castrados e vacinados",
    descricao: "Prontos e acompanhados para adoção responsável.",
  },
  {
    numero: "...",
    titulo: "Visitas ao abrigo",
    descricao: "Encontros que aproximam famílias e animais.",
  },
];
export async function fetchImpactMetricsFromApi():Promise<MetricaImpacto[]>{
  try{
    const response = await api.get<MetricaImpacto[]>("/api/animals/impacto");
    if(Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
    return cardsBaseImpacto;
  }catch (error){
    console.error("Erro ao buscar métricas de impacto:", error);
    return cardsBaseImpacto;
  }
}