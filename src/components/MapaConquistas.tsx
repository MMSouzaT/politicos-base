"use client";

import { useMemo, useState } from "react";
import { MapPin, FileText, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Bairro } from "@/data/bairros";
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

export function MapaConquistas({ bairros, projetos }: { bairros: Bairro[]; projetos: Projeto[] }) {
  const porBairro = useMemo(() => {
    const mapa = new Map<string, Projeto[]>();
    for (const projeto of projetos) {
      if (!projeto.bairro) continue;
      const lista = mapa.get(projeto.bairro) ?? [];
      lista.push(projeto);
      mapa.set(projeto.bairro, lista);
    }
    return mapa;
  }, [projetos]);

  const bairrosOrdenados = useMemo(
    () => [...bairros].sort((a, b) => a.nome.localeCompare(b.nome)),
    [bairros],
  );

  const [selecionado, setSelecionado] = useState<string>(
    bairrosOrdenados.find((b) => (porBairro.get(b.slug)?.length ?? 0) > 0)?.slug ??
      bairrosOrdenados[0]?.slug ??
      "",
  );

  const bairroAtivo = bairros.find((b) => b.slug === selecionado);
  const projetosDoBairro = porBairro.get(selecionado) ?? [];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-navy-950/8 bg-cream-dark">
          <svg
            aria-hidden
            className="absolute inset-0 h-full w-full text-navy-950/5"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`v${i}`} x1={(i + 1) * 10} y1="0" x2={(i + 1) * 10} y2="100" stroke="currentColor" strokeWidth="0.2" />
            ))}
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={(i + 1) * 10} x2="100" y2={(i + 1) * 10} stroke="currentColor" strokeWidth="0.2" />
            ))}
          </svg>

          {bairros.map((bairro) => {
            const total = porBairro.get(bairro.slug)?.length ?? 0;
            const ativo = bairro.slug === selecionado;
            return (
              <button
                key={bairro.slug}
                type="button"
                onClick={() => setSelecionado(bairro.slug)}
                aria-pressed={ativo}
                aria-label={`${bairro.nome}: ${total} ${total === 1 ? "conquista registrada" : "conquistas registradas"}`}
                style={{ left: `${bairro.x}%`, top: `${bairro.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              >
                <span
                  className={`flex items-center justify-center rounded-full border-2 text-[10px] font-bold transition-all ${
                    ativo
                      ? "h-9 w-9 border-gold-500 bg-gold-500 text-navy-950 shadow-card-hover"
                      : total > 0
                        ? "h-7 w-7 border-gold-400 bg-white text-gold-700 group-hover:bg-gold-100"
                        : "h-5 w-5 border-navy-950/20 bg-white text-navy-700/50 group-hover:border-navy-950/40"
                  }`}
                >
                  {total > 0 ? total : ""}
                </span>
                <span
                  className={`pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 text-[10px] font-semibold whitespace-nowrap ${
                    ativo ? "text-navy-950" : "text-navy-700/70"
                  }`}
                >
                  {bairro.nome}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-navy-700/60">
          Mapa esquemático dos 19 bairros de {"Lauro de Freitas/BA"} — posições ilustrativas, sem
          precisão geográfica. O número no marcador indica quantos projetos ou conquistas já foram
          destinados àquele bairro.
        </p>
      </div>

      <div className="lg:col-span-2">
        <div className="rounded-2xl border border-navy-950/8 bg-white p-6 shadow-card">
          <div className="flex items-center gap-2 text-navy-950">
            <MapPin className="h-5 w-5 text-gold-600" />
            <h3 className="font-display text-lg font-semibold">{bairroAtivo?.nome ?? "Selecione um bairro"}</h3>
          </div>

          {projetosDoBairro.length === 0 ? (
            <p className="mt-4 text-sm leading-relaxed text-navy-700/70">
              Ainda não há projetos ou conquistas registrados especificamente para este bairro.
              Clique em outro ponto do mapa ou acompanhe os projetos de abrangência municipal na
              lista abaixo.
            </p>
          ) : (
            <ul className="mt-4 flex flex-col gap-4">
              {projetosDoBairro
                .sort((a, b) => (a.data < b.data ? 1 : -1))
                .map((projeto) => (
                  <li key={projeto.slug} className="border-t border-navy-950/8 pt-4 first:border-t-0 first:pt-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="navy" className="normal-case">
                        <FileText className="h-3.5 w-3.5" />
                        {projeto.numero}
                      </Badge>
                      <Badge variant={statusVariant[projeto.status]}>{projeto.status}</Badge>
                    </div>
                    <p className="font-display mt-2 text-sm leading-snug font-semibold text-navy-950">
                      {projeto.titulo}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <time dateTime={projeto.data} className="text-xs font-medium text-navy-700/60">
                        {formatarData(projeto.data)}
                      </time>
                      <Link
                        href={`/projetos#${projeto.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-navy-800 hover:text-gold-600"
                      >
                        Ver detalhes
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
