"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordInputProps {
  label: string;
  name: string;
  value: string;
  placeholder?: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function PasswordInput({
  label,
  name,
  value,
  placeholder,
  error,
  onChange,
}: PasswordInputProps) {
  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <div className="flex flex-col gap-1 mb-3">
      <label htmlFor={name} className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <div className="relative flex items-center">
    <input
          id={name}
          name={name}
          type={mostrarSenha ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-3 py-2 pr-10 border rounded-md text-sm text-gray-900 bg-white outline-none ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-gray-300 focus:border-blue-600"
          }`}
        />

        <button
          type="button"
          onClick={() => setMostrarSenha(!mostrarSenha)}
          className="absolute right-3 text-gray-500 hover:text-gray-700"
        >
          {mostrarSenha ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}