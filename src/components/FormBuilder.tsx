"use client";

import { useState } from "react";
import { PasswordInput } from "@/components/PasswordInput";

export interface FieldConfig {
  name: string;
  label: string;
  type: "text" | "email" | "password" | "number" | "date" | "tel";
  placeholder?: string;
  required?: boolean;
  minLength?: number;
}

interface FormBuilderProps {
  fields: FieldConfig[];
  submitLabel: string;
  isLoading?: boolean;
  onSubmit: (dados: Record<string, string>) => void;
}

export function FormBuilder({
  fields,
  submitLabel,
  isLoading = false,
  onSubmit,
}: FormBuilderProps) {
  const [valores, setValores] = useState<Record<string, string>>({});
  const [erros, setErros] = useState<Record<string, string>>({});

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setValores((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (erros[name]) {
      setErros((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  }

  function validarFormulario() {
    const novosErros: Record<string, string> = {};
    let formValido = true;

    for (const campo of fields) {
      const valorAtual = valores[campo.name]?.trim() || "";

      if (campo.required && !valorAtual) {
        novosErros[campo.name] = `O campo ${campo.label.toLowerCase()} é obrigatório.`;
        formValido = false;
        continue;
      }

      if (campo.type === "email" && valorAtual) {
        if (!valorAtual.includes("@") || !valorAtual.includes(".")) {
          novosErros[campo.name] = "Digite um e-mail válido.";
          formValido = false;
        }
      }

      if (campo.type === "date" && valorAtual && Number.isNaN(Date.parse(valorAtual))) {
        novosErros[campo.name] = "Digite uma data válida.";
        formValido = false;
      }

      if (campo.minLength && valorAtual && valorAtual.length < campo.minLength) {
        novosErros[campo.name] = `Mínimo de ${campo.minLength} caracteres.`;
        formValido = false;
      }
    }

    setErros(novosErros);
    return formValido;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (validarFormulario()) {
      onSubmit(valores);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      {fields.map((campo) => {
        if (campo.type === "password") {
          return (
            <PasswordInput
              key={campo.name}
              name={campo.name}
              label={campo.label}
              placeholder={campo.placeholder}
              value={valores[campo.name] || ""}
              error={erros[campo.name]}
              onChange={handleChange}
            />
          );
        }

        return (
          <div key={campo.name} className="flex flex-col gap-1 mb-3">
            <label
              htmlFor={campo.name}
              className="text-sm font-medium text-gray-700"
            >
              {campo.label}
            </label>

            <input
              id={campo.name}
              name={campo.name}
              type={campo.type}
              placeholder={campo.placeholder}
              value={valores[campo.name] || ""}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md text-sm text-gray-900 bg-white outline-none ${
                erros[campo.name]
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-blue-600"
              }`}
            />

            {erros[campo.name] && (
              <span className="text-xs text-red-500">{erros[campo.name]}</span>
            )}
          </div>
        );
      })}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full mt-2 py-2 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-md transition-colors cursor-pointer"
      >
        {isLoading ? "Carregando..." : submitLabel}
      </button>
    </form>
  );
}