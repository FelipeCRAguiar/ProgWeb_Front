
import { api } from "@/lib/api";

export interface Animal {
  id: number;
  name: string;
  sex: string;
  birthday: string;
  description: string | null;
  status: string;
  raceId: number;
  shelterId: number | null;
  race: {
    id: number;
    name: string;
    size: string;
    speciesId: number;
    species: {
      id: number;
      name: string;
      description: string | null;
      active: boolean;
    };
  };
  animalImage: {
    id: number;
    imageUrl: string;
  }[];
}

export interface AnimalListResponse {
  data: Animal[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export async function getAnimals(
  page = 1,
  limit = 10
): Promise<AnimalListResponse> {
  const response = await api.get<AnimalListResponse>("/api/animals", {
    params: { page, limit },
  });

  return response.data;
}

export async function getAnimalById(id: number): Promise<Animal> {
  const response = await api.get<Animal>(`/api/animals/${id}`);

  return response.data;
}


export interface CreateAnimalData {
  nome: string;
  sexo: string;
  dataNascimento: string;
  descricao: string;
  racaId: number;
  shelterId: number;
}

export async function createAnimal(
  animal: CreateAnimalData
): Promise<Animal> {
  const response = await api.post<Animal>("/api/animals", animal);

  return response.data;
}


export interface UpdateAnimalData {
  nome?: string;
  sexo?: string;
  dataNascimento?: string;
  descricao?: string;
  racaId?: number;
}

export async function updateAnimal(
  id: number,
  animal: UpdateAnimalData
): Promise<Animal> {
  const response = await api.patch<Animal>(`/api/animals/${id}`, animal);

  return response.data;
}

export async function deleteAnimal(id: number): Promise<void> {
  await api.delete(`/api/animals/${id}`);
}


