import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Atualizacao } from "@/data/atualizacoes";
import { formatarData } from "@/lib/format";
import { Badge } from "./Badge";

const categoriaVariant: Record<Atualizacao["categoria"], "gold" | "navy" | "emerald" | "neutral"> = {
  Projeto: "navy",
  Fiscalização: "gold",
  Agenda: "neutral",
  Conquista: "emerald",
  Imprensa: "navy",
};

export function NewsCard({ item }: { item: Atualizacao }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-navy-950/8 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover">
      <div className="flex items-center justify-between gap-3">
        <Badge variant={categoriaVariant[item.categoria]}>{item.categoria}</Badge>
        <time dateTime={item.data} className="text-xs font-medium text-navy-700/60">
          {formatarData(item.data)}
        </time>
      </div>
      <h3 className="font-display mt-4 text-lg leading-snug font-semibold text-navy-950">
        <Link href={`/projetos#${item.slug}`} className="after:absolute after:inset-0">
          {item.titulo}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-navy-700/75">{item.resumo}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-800 group-hover:text-gold-600">
        Ler mais
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </article>
  );
}
