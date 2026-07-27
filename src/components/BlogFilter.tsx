"use client";

import { useMemo, useState } from "react";
import { BlogPost, BlogCategoria } from "@/data/blog";
import { BlogCard } from "./BlogCard";

export function BlogFilter({
  posts,
  categorias,
}: {
  posts: BlogPost[];
  categorias: BlogCategoria[];
}) {
  const [categoriaAtiva, setCategoriaAtiva] = useState<BlogCategoria | "Todas">("Todas");

  const filtrados = useMemo(() => {
    return posts
      .filter((p) => categoriaAtiva === "Todas" || p.categoria === categoriaAtiva)
      .sort((a, b) => (a.data < b.data ? 1 : -1));
  }, [posts, categoriaAtiva]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
        {(["Todas", ...categorias] as const).map((categoria) => (
          <button
            key={categoria}
            type="button"
            onClick={() => setCategoriaAtiva(categoria)}
            aria-pressed={categoriaAtiva === categoria}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              categoriaAtiva === categoria
                ? "bg-navy-900 text-white"
                : "bg-white text-navy-800 ring-1 ring-inset ring-navy-950/10 hover:bg-navy-900/5"
            }`}
          >
            {categoria}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm font-medium text-navy-700/70" role="status">
        {filtrados.length} {filtrados.length === 1 ? "post encontrado" : "posts encontrados"}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtrados.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>

      {filtrados.length === 0 && (
        <p className="mt-10 rounded-2xl border border-dashed border-navy-950/15 p-8 text-center text-sm text-navy-700/70">
          Nenhum post encontrado para essa categoria.
        </p>
      )}
    </div>
  );
}
