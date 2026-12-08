
"use client";

import { useEffect, useState } from "react";
import { getAnimals, Animal } from "@/services/animalsService";

export default function TesteApi() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAnimals() {
      try {
        const response = await getAnimals();
        setAnimals(response.data);
      } catch (error) {
        console.error("Erro ao buscar animais:", error);
        setError("Não foi possível carregar os animais.");
      } finally {
        setLoading(false);
      }
    }

    loadAnimals();
  }, []);

  if (loading) return <p>Carregando animais...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Teste da API</h1>

      {animals.map((animal) => (
        <div key={animal.id} className="mt-4">
          <p>Nome: {animal.name}</p>
          <p>Espécie: {animal.race.species.name}</p>
          <p>Status: {animal.status}</p>
        </div>
      ))}
    </main>
  );
}
