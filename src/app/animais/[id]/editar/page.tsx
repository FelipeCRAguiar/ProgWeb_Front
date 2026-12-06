"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getAnimalById, updateAnimal } from "@/services/animalsService";

export default function EditarAnimalPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);

  const [nome, setNome] = useState("");
  const [sexo, setSexo] = useState("MACHO");
  const [dataNascimento, setDataNascimento] = useState("");
  const [descricao, setDescricao] = useState("");
  const [racaId, setRacaId] = useState("");
  const [error, setError] = useState("");
  const [loadingData, setLoadingData] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadAnimal() {
      try {
        const animal = await getAnimalById(id);

        setNome(animal.name);
        setSexo(animal.sex);
        setDataNascimento(animal.birthday.slice(0, 10));
        setDescricao(animal.description ?? "");
        setRacaId(String(animal.raceId));
      } catch (error) {
        console.error("Erro ao carregar animal:", error);
        setError("Não foi possível carregar os dados do animal.");
      } finally {
        setLoadingData(false);
      }
    }

    loadAnimal();
  }, [id]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await updateAnimal(id, {
        nome,
        sexo,
        dataNascimento,
        descricao,
        racaId: Number(racaId),
      });

      router.push(`/animais/${id}`);
    } catch (error) {
      console.error("Erro ao editar animal:", error);
      setError("Não foi possível editar o animal.");
    } finally {
      setLoading(false);
    }
  }

  if (loadingData) {
    return (
      <main className="min-h-screen bg-background px-8 py-28">
        <p className="text-center text-text">Carregando...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-8 py-28">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-3xl font-bold text-text">
          Editar animal
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label>Nome</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              className="w-full rounded-lg border p-2"
            />
          </div>

          <div>
            <label>Sexo</label>
            <select
              value={sexo}
              onChange={(e) => setSexo(e.target.value)}
              className="w-full rounded-lg border p-2"
            >
              <option value="MACHO">Macho</option>
              <option value="FEMEA">Fêmea</option>
            </select>
          </div>

          <div>
            <label>Data de nascimento</label>
            <input
              type="date"
              value={dataNascimento}
              onChange={(e) => setDataNascimento(e.target.value)}
              required
              className="w-full rounded-lg border p-2"
            />
          </div>

          <div>
            <label>Descrição</label>
            <textarea
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              required
              className="w-full rounded-lg border p-2"
            />
          </div>

          <div>
            <label>ID da raça</label>
            <input
              type="number"
              min="1"
              value={racaId}
              onChange={(e) => setRacaId(e.target.value)}
              required
              className="w-full rounded-lg border p-2"
            />
          </div>

          {error && <p className="text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-primary px-4 py-3 text-white"
          >
            {loading ? "Salvando..." : "Salvar alterações"}
          </button>
        </form>
      </div>
    </main>
  );
}