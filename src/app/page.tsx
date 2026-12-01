// "use client";

// import { useState } from "react";
// import { PasswordInput } from "./components/PasswordInput";

// export default function Home() {
//   const [senhaTeste, setSenhaTeste] = useState("");

//   return (
//     <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
//       <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow">
//         <h2 className="text-lg font-bold mb-4 text-gray-800">
//           Teste do PasswordInput
//         </h2>

//         {/* Teste 1: Funcionamento normal */}
//         <PasswordInput
//           label="Sua Senha"
//           name="senha"
//           placeholder="Digite algo aqui..."
//           value={senhaTeste}
//           onChange={(e) => setSenhaTeste(e.target.value)}
//         />

//         {/* Teste 2: Simulando quando der erro de validação */}
//         <PasswordInput
//           label="Senha com Erro (Visual)"
//           name="senhaErro"
//           placeholder="Teste de borda vermelha"
//           value="123"
//           error="A senha precisa ter no mínimo 6 caracteres."
//           onChange={() => {}}
//         />

//         <p className="mt-4 text-xs text-gray-500">
//           Valor digitado em tempo real: <strong>{senhaTeste}</strong>
//         </p>
//       </div>
//     </main>
//   );
// }

// "use client";

// import { useState } from "react";
// import { FormBuilder, FieldConfig } from "./components/FormBuilder";

// export default function Home() {
//   const [resultadoEnvio, setResultadoEnvio] = useState<string | null>(null);

//   const camposDeTeste: FieldConfig[] = [
//     {
//       name: "nome",
//       label: "Nome Completo",
//       type: "text",
//       placeholder: "Ex: João Silva",
//       required: true,
//     },
//     {
//       name: "email",
//       label: "E-mail",
//       type: "email",
//       placeholder: "joao@email.com",
//       required: true,
//     },
//     {
//       name: "senha",
//       label: "Senha",
//       type: "password",
//       placeholder: "Mínimo 6 caracteres",
//       required: true,
//       minLength: 6,
//     },
//   ];

//   function handleTesteSubmit(dados: Record<string, string>) {
//     setResultadoEnvio(JSON.stringify(dados, null, 2));
//   }

//   return (
//     <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
//       <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
//         <h2 className="text-lg font-bold mb-4 text-gray-800">
//           Teste do FormBuilder
//         </h2>

//         <FormBuilder
//           fields={camposDeTeste}
//           submitLabel="Testar Envio"
//           onSubmit={handleTesteSubmit}
//         />

//         {resultadoEnvio && (
//           <div className="mt-4 p-3 bg-green-50 border border-green-300 rounded text-xs text-green-800">
//             <strong>Formulário válido! Dados prontos para a API:</strong>
//             <pre className="mt-1">{resultadoEnvio}</pre>
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }

"use client";

import { ProtectedRoute } from "./routes/ProtectedRoute";
import { useAuth } from "./contexts/AuthContext";

export default function Home() {
  const { signOut } = useAuth();

  return (
    <ProtectedRoute>
      <main className="min-h-screen p-8 bg-gray-100">
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800">Área Logada</h1>
            <p className="text-sm text-gray-600">
              Você acessou uma rota protegida com JWT!
            </p>
          </div>

          <button
            onClick={signOut}
            className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 cursor-pointer"
          >
            Sair
          </button>
        </div>
      </main>
    </ProtectedRoute>
  );
}