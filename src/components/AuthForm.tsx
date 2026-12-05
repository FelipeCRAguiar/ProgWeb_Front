"use client";

import Link from "next/link";
import { FormBuilder, FieldConfig } from "@/components/FormBuilder";

interface AuthFormProps {
  titulo: string;
  subtitulo?: string;
  fields: FieldConfig[];
  submitLabel: string;
  isLoading?: boolean;
  apiError?: string | null;
  textoRodape: string;
  textoLink: string;
  hrefLink: string;
  onSubmit: (dados: Record<string, string>) => void;
}

export function AuthForm({
  titulo,
  subtitulo,
  fields,
  submitLabel,
  isLoading,
  apiError,
  textoRodape,
  textoLink,
  hrefLink,
  onSubmit,
}: AuthFormProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md border border-gray-200">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800">{titulo}</h1>
          {subtitulo && (
            <p className="text-sm text-gray-500 mt-1">{subtitulo}</p>
          )}
        </div>

        {apiError && (
          <div className="mb-4 p-3 rounded-md bg-red-50 border border-red-200 text-sm text-red-600">
            {apiError}
          </div>
        )}

        <FormBuilder
          fields={fields}
          submitLabel={submitLabel}
          isLoading={isLoading}
          onSubmit={onSubmit}
        />

        <p className="mt-6 text-center text-sm text-gray-600">
          {textoRodape}{" "}
          <Link
            href={hrefLink}
            className="text-blue-600 font-medium hover:underline"
          >
            {textoLink}
          </Link>
        </p>
      </div>
    </div>
  );
}