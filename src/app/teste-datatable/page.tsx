"use client";

import { DataTable, type Coluna } from "@/components/DataTable";

const usuarios = [
  { id: 1, username: "Ana Silva", email: "ana@email.com", phone: "21999990001", profile: "ADOTANTE", status: "ATIVO" },
  { id: 2, username: "Bruno Costa", email: "bruno@email.com", phone: "21999990002", profile: "VOLUNTARIO", status: "ATIVO" },
  { id: 3, username: "Carla Souza", email: "carla@email.com", phone: "21999990003", profile: "ADOTANTE", status: "ATIVO" },
  { id: 4, username: "Daniel Lima", email: "daniel@email.com", phone: "21999990004", profile: "ADMIN", status: "ATIVO" },
  { id: 5, username: "Eduarda Alves", email: "eduarda@email.com", phone: "21999990005", profile: "ADOTANTE", status: "INATIVO" },
  { id: 6, username: "Felipe Santos", email: "felipe@email.com", phone: "21999990006", profile: "VOLUNTARIO", status: "ATIVO" },
  { id: 7, username: "Gabriela Rocha", email: "gabriela@email.com", phone: "21999990007", profile: "ADOTANTE", status: "ATIVO" },
  { id: 8, username: "Henrique Melo", email: "henrique@email.com", phone: "21999990008", profile: "ADMIN", status: "INATIVO" },
  { id: 9, username: "Isabela Martins", email: "isabela@email.com", phone: "21999990009", profile: "ADOTANTE", status: "ATIVO" },
  { id: 10, username: "João Pedro", email: "joao@email.com", phone: "21999990010", profile: "VOLUNTARIO", status: "ATIVO" },
  { id: 11, username: "Larissa Ferreira", email: "larissa@email.com", phone: "21999990011", profile: "ADOTANTE", status: "ATIVO" },
  { id: 12, username: "Marcos Oliveira", email: "marcos@email.com", phone: "21999990012", profile: "ADOTANTE", status: "INATIVO" },
];

type Usuario = typeof usuarios[number];

const colunas: Coluna<Usuario>[] = [
  { chave: "username", titulo: "Nome", render: (usuario) => usuario.username },
  { chave: "email", titulo: "E-mail", render: (usuario) => usuario.email },
  { chave: "phone", titulo: "Telefone", render: (usuario) => usuario.phone },
  { chave: "profile", titulo: "Perfil", render: (usuario) => usuario.profile },
  { chave: "status", titulo: "Status", render: (usuario) => usuario.status },
];

export default function TesteDataTablePage() {
  return (
    <main className="min-h-screen bg-[#F5F2FF] p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#220A42]">
            Teste do DataTable
          </h1>
          <p className="text-sm text-[#5B4880]">
            Testando busca e paginação de usuários.
          </p>
        </div>

        <DataTable
          dados={usuarios}
          colunas={colunas}
          getKey={(usuario) => usuario.id}
          getSearchText={(usuario) => `${usuario.username} ${usuario.email}`}
          carregando={false}
        />
      </div>
    </main>
  );
}
