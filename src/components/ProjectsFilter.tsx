"use client";

import { useMemo, useState } from "react";
import { Projeto, TipoProjeto } from "@/data/projetos";
import { ProjectCard } from "./ProjectCard";

export function ProjectsFilter({
  projetos,
  tipos,
  temas,
}: {
  projetos: Projeto[];
  tipos: TipoProjeto[];
  temas: string[];
}) {
  const [tipoAtivo, setTipoAtivo] = useState<TipoProjeto | "Todos">("Todos");
  const [temaAtivo, setTemaAtivo] = useState<string>("Todos");

  const filtrados = useMemo(() => {
    return projetos
      .filter((p) => tipoAtivo === "Todos" || p.tipo === tipoAtivo)
      .filter((p) => temaAtivo === "Todos" || p.tema === temaAtivo)
      .sort((a, b) => (a.data < b.data ? 1 : -1));
  }, [projetos, tipoAtivo, temaAtivo]);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo">
          {(["Todos", ...tipos] as const).map((tipo) => (
            <button
              key={tipo}
              type="button"
              onClick={() => setTipoAtivo(tipo)}
              aria-pressed={tipoAtivo === tipo}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                tipoAtivo === tipo
                  ? "bg-navy-900 text-white"
                  : "bg-white text-navy-800 ring-1 ring-inset ring-navy-950/10 hover:bg-navy-900/5"
              }`}
            >
              {tipo}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tema">
          {(["Todos", ...temas] as const).map((tema) => (
            <button
              key={tema}
              type="button"
              onClick={() => setTemaAtivo(tema)}
              aria-pressed={temaAtivo === tema}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase transition-colors ${
                temaAtivo === tema
                  ? "bg-gold-500 text-navy-950"
                  : "bg-gold-100/60 text-gold-700 hover:bg-gold-100"
              }`}
            >
              {tema}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm font-medium text-navy-700/70" role="status">
        {filtrados.length} {filtrados.length === 1 ? "resultado encontrado" : "resultados encontrados"}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtrados.map((projeto) => (
          <ProjectCard key={projeto.slug} projeto={projeto} />
        ))}
      </div>

      {filtrados.length === 0 && (
        <p className="mt-10 rounded-2xl border border-dashed border-navy-950/15 p-8 text-center text-sm text-navy-700/70">
          Nenhum projeto encontrado para esse filtro.
        </p>
      )}
    </div>
  );
}
