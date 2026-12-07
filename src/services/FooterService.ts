import { api } from "@/lib/api";

export interface FooterInfo{
  workingHours: string;
  address: string;
  phone: string;
}
export async function fetchFooterInfoFromApi():Promise<FooterInfo|null>{
  try{
    const response= await api.get<FooterInfo>("/shelter/footer-info");
    return response.data ?? null;
  }catch(error){
    console.error("Erro ao buscar informações no rodapé", error);
    return null;
  }
}