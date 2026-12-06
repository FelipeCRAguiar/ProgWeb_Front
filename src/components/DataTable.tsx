
"use client";

import { useMemo, useState } from "react";

interface DataTableProps {
  data: Record<string, any>[];
  columns: {
    key: string;
    label: string;
  }[];
  searchKeys: string[];
  pageSize?: number;
}

export default function DataTable({
  data,
  columns,
  searchKeys,
  pageSize = 10,
}: DataTableProps) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      searchKeys.some((key) =>
        String(item[key] ?? "")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    );
  }, [data, search, searchKeys]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));

  const currentData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  function handleSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  return (
    <div className="w-full space-y-4">
      <input
        type="text"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Buscar..."
        className="w-full rounded-lg border border-[#E2D9FC] bg-white px-4 py-3 text-sm text-[#220A42] outline-none focus:border-[#7C3AED]"
      />

      <div className="overflow-x-auto rounded-xl border border-[#E2D9FC]">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="bg-[#F5F2FF] text-[#220A42]">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-5 py-4 font-semibold">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {currentData.length > 0 ? (
              currentData.map((item, index) => (
                <tr
                  key={item.id ?? index}
                  className="border-t border-[#E2D9FC] text-[#5B4880]"
                >
                  {columns.map((column) => (
                    <td key={column.key} className="px-5 py-4">
                      {item[column.key] ?? "—"}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-8 text-center text-[#5B4880]"
                >
                  Nenhum resultado encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-[#5B4880]">
          {filteredData.length} resultado(s)
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={currentPage === 1}
            className="rounded-lg border border-[#E2D9FC] px-4 py-2 text-sm text-[#220A42] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Anterior
          </button>

          <span className="text-sm text-[#5B4880]">
            Página {currentPage} de {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            disabled={currentPage === totalPages}
            className="rounded-lg border border-[#E2D9FC] px-4 py-2 text-sm text-[#220A42] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Próxima
          </button>
        </div>
      </div>
    </div>
  );
}
