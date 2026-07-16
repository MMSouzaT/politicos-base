import Link from "next/link";
import { FileText, ArrowUpRight } from "lucide-react";
import { Projeto } from "@/data/projetos";
import { formatarData } from "@/lib/format";
import { Badge } from "./Badge";

const statusVariant: Record<Projeto["status"], "gold" | "navy" | "emerald" | "neutral"> = {
  Protocolado: "neutral",
  "Em tramitação": "gold",
  Aprovado: "emerald",
  Sancionado: "emerald",
  Arquivado: "neutral",
};

export function ProjectCard({ projeto }: { projeto: Projeto }) {
  return (
    <article
      id={projeto.slug}
      className="group relative flex h-full scroll-mt-28 flex-col rounded-2xl border border-navy-950/8 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="navy" className="normal-case">
          <FileText className="h-3.5 w-3.5" />
          {projeto.numero}
        </Badge>
        <Badge variant={statusVariant[projeto.status]}>{projeto.status}</Badge>
        <span className="text-xs font-medium text-navy-700/60">{projeto.tema}</span>
      </div>
      <h3 className="font-display mt-4 text-lg leading-snug font-semibold text-navy-950">
        {projeto.titulo}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-700/75">{projeto.resumo}</p>
      <div className="mt-4 flex items-center justify-between border-t border-navy-950/8 pt-4">
        <time dateTime={projeto.data} className="text-xs font-medium text-navy-700/60">
          {formatarData(projeto.data)}
        </time>
        <Link
          href={`/projetos#${projeto.slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-navy-800 group-hover:text-gold-600"
        >
          Ver detalhes
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
