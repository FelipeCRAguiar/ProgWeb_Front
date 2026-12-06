"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  getAnimalById,
  deleteAnimal,
  Animal,
} from "@/services/animalsService";

export default function AnimalPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);

  const [animal, setAnimal] = useState<Animal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    async function loadAnimal() {
      try {
        const response = await getAnimalById(id);
        setAnimal(response);
      } catch (error) {
        console.error("Erro ao buscar animal:", error);
        setError("Não foi possível carregar os dados do animal.");
      } finally {
        setLoading(false);
      }
    }

    loadAnimal();
  }, [id]);

  function handleAdoption() {
    setMessage("Entre na sua conta para solicitar a adoção.");
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      "Tem certeza que deseja excluir este animal?"
    );

    if (!confirmed) {
      return;
    }

    setDeleteError("");
    setDeleting(true);

    try {
      await deleteAnimal(id);
      router.push("/animais");
    } catch (error) {
      console.error("Erro ao excluir animal:", error);
      setDeleteError(
        "Não foi possível excluir o animal. Verifique suas permissões."
      );
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background text-text">
        Carregando animal...
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background text-error">
        {error}
      </main>
    );
  }

  if (!animal) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background text-text">
        Animal não encontrado.
      </main>
    );
  }

  const foto = animal.animalImage[0]?.imageUrl;

  return (
    <main className="min-h-screen bg-background px-6 pb-16 pt-28">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 rounded-2xl border border-border bg-paper p-6 shadow-sm md:flex-row md:p-10">
        <div className="flex h-72 w-full items-center justify-center overflow-hidden rounded-xl bg-brand-soft md:w-1/2">
          {foto ? (
            <img
              src={foto}
              alt={animal.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <p className="text-on-brand">Foto não disponível</p>
          )}
        </div>

        <div className="w-full md:w-1/2">
          <h1 className="mb-6 text-3xl font-bold text-text">
            Dados do animal
          </h1>

          <div className="space-y-3 text-text-muted">
            <p>
              <strong className="text-text">Nome:</strong> {animal.name}
            </p>
            <p>
              <strong className="text-text">Espécie:</strong>{" "}
              {animal.race.species.name}
            </p>
            <p>
              <strong className="text-text">Raça:</strong> {animal.race.name}
            </p>
            <p>
              <strong className="text-text">Porte:</strong> {animal.race.size}
            </p>
            <p>
              <strong className="text-text">Sexo:</strong> {animal.sex}
            </p>
            <p>
              <strong className="text-text">Status:</strong> {animal.status}
            </p>
            <p>
              <strong className="text-text">Descrição:</strong>{" "}
              {animal.description || "Sem descrição."}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {animal.status === "DISPONIVEL" && (
              <button
                onClick={handleAdoption}
                className="rounded-xl bg-primary px-8 py-3 font-semibold text-primary-contrast transition hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-2"
              >
                Quero Adotar
              </button>
            )}

            <Link
              href={`/animais/${id}/editar`}
              className="rounded-xl border border-primary px-8 py-3 font-semibold text-primary transition hover:bg-brand-soft"
            >
              Editar
            </Link>

            <button
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-xl bg-error px-8 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {deleting ? "Excluindo..." : "Excluir"}
            </button>
          </div>

          {message && (
            <p className="mt-3 text-sm text-text-muted">{message}</p>
          )}

          {deleteError && (
            <p className="mt-3 text-sm text-error">{deleteError}</p>
          )}
        </div>
      </div>

      <footer className="mx-auto mt-12 max-w-5xl rounded-xl bg-text px-6 py-8 text-center text-white">
        <div className="flex flex-col justify-around gap-6 sm:flex-row">
          <div>
            <h2 className="font-bold">Redes</h2>
          </div>
          <div>
            <h2 className="font-bold">Localização</h2>
          </div>
          <div>
            <h2 className="font-bold">Contatos</h2>
          </div>
        </div>
      </footer>
    </main>
  );
}