
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createAnimal } from "@/services/animalsService";

export default function NovoAnimalPage() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [sexo, setSexo] = useState("MACHO");
  const [dataNascimento, setDataNascimento] = useState("");
  const [descricao, setDescricao] = useState("");
  const [racaId, setRacaId] = useState("");
  const [shelterId, setShelterId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const animal = await createAnimal({
        nome,
        sexo,
        dataNascimento,
        descricao,
        racaId: Number(racaId),
        shelterId: Number(shelterId),
      });

      router.push(`/animais/${animal.id}`);
    } catch (error) {
      console.error("Erro ao cadastrar animal:", error);
      setError("Não foi possível cadastrar o animal.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-background px-8 py-28">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-3xl font-bold text-text">
          Cadastrar animal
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

          <div>
            <label>ID do abrigo</label>
            <input
              type="number"
              min="1"
              value={shelterId}
              onChange={(e) => setShelterId(e.target.value)}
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
            {loading ? "Cadastrando..." : "Cadastrar animal"}
          </button>
        </form>
      </div>
    </main>
  );
}
