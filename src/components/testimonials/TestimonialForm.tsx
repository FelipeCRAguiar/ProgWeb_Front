"use client";

import { FormEvent, useState } from "react";
import { DepoimentoTela } from "@/data/testimonials/testimonials.mapper";
import { DadosDepoimento } from "@/services/testimonials/testimonialsService";

type TestimonialFormProps = {
  depoimento?: DepoimentoTela;
  onSalvar: (dados: DadosDepoimento) => void;
  onCancelar: () => void;
};

export function TestimonialForm({ depoimento, onSalvar, onCancelar }: TestimonialFormProps) {
  const [autor, setAutor] = useState(depoimento?.autor || "");
  const [texto, setTexto] = useState(depoimento?.texto || "");
  const [foto, setFoto] = useState(depoimento?.foto || "");
  const [data, setData] = useState(depoimento?.dataFormulario || "");
  const [erro, setErro] = useState("");

  function salvar(e: FormEvent) {
    e.preventDefault();

    if (autor.trim() === "") {
      setErro("Informe o nome de quem adotou.");
      return;
    }
    if (texto.trim() === "") {
      setErro("Escreva o depoimento.");
      return;
    }
    if (data === "") {
      setErro("Informe a data.");
      return;
    }
    const hoje = new Date().toISOString().slice(0, 10);
    if (data > hoje) {
      setErro("A data não pode ser no futuro.");
      return;
    }

    setErro("");
    onSalvar({
      authorName: autor,
      text: texto,
      photoUrl: foto || undefined,
      date: data,
    });
  }

  return (
    <form onSubmit={salvar} className="flex flex-col gap-3">
      <label>
        Nome
        <input
          type="text"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          className="w-full rounded border p-2"
        />
      </label>

      <label>
        Depoimento
        <textarea
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          rows={4}
          className="w-full rounded border p-2"
        />
      </label>

      <label>
        Link da foto (opcional)
        <input
          type="text"
          value={foto}
          onChange={(e) => setFoto(e.target.value)}
          className="w-full rounded border p-2"
        />
      </label>

      <label>
        Data
        <input
          type="date"
          value={data}
          onChange={(e) => setData(e.target.value)}
          className="w-full rounded border p-2"
        />
      </label>

      {erro && <p className="text-error">{erro}</p>}

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancelar} className="rounded border px-4 py-2">
          Cancelar
        </button>
        <button type="submit" className="rounded bg-primary px-4 py-2 text-white">
          Salvar
        </button>
      </div>
    </form>
  );
}
