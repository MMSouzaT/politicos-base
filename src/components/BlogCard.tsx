import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogPost, BlogCategoria } from "@/data/blog";
import { formatarData } from "@/lib/format";
import { Badge } from "./Badge";

const categoriaVariant: Record<BlogCategoria, "gold" | "navy" | "emerald" | "neutral"> = {
  Opinião: "navy",
  Bastidores: "gold",
  Explica: "emerald",
  "Prestação de Contas": "navy",
  Comunidade: "neutral",
};

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-navy-950/8 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover">
      <div className="flex items-center justify-between gap-3">
        <Badge variant={categoriaVariant[post.categoria]}>{post.categoria}</Badge>
        <time dateTime={post.data} className="text-xs font-medium text-navy-700/60">
          {formatarData(post.data)}
        </time>
      </div>
      <h3 className="font-display mt-4 text-lg leading-snug font-semibold text-navy-950">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
          {post.titulo}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-navy-700/75">{post.resumo}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-navy-700/60">{post.tempoLeitura}</span>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-navy-800 group-hover:text-gold-600">
          Ler mais
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}
