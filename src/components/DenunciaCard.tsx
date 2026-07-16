import { PlayCircle } from "lucide-react";
import { Denuncia, StatusDenuncia } from "@/data/denuncias";
import { formatarData } from "@/lib/format";
import { Badge } from "./Badge";
import { JsonLd } from "./JsonLd";
import { site } from "@/data/site";

const statusVariant: Record<StatusDenuncia, "gold" | "navy" | "emerald" | "neutral"> = {
  "Em apuração": "gold",
  "Encaminhada ao órgão de controle": "navy",
  Resolvida: "emerald",
  "Aguardando resposta do órgão": "neutral",
};

export function DenunciaCard({ denuncia }: { denuncia: Denuncia }) {
  const videoJsonLd = denuncia.youtubeId
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: denuncia.titulo,
        description: denuncia.resumo,
        uploadDate: denuncia.data,
        embedUrl: `https://www.youtube.com/embed/${denuncia.youtubeId}`,
        thumbnailUrl: `https://img.youtube.com/vi/${denuncia.youtubeId}/hqdefault.jpg`,
        publisher: { "@id": `${site.domain}/#pessoa` },
      }
    : null;

  return (
    <article
      id={denuncia.slug}
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-navy-950/8 bg-white shadow-card transition-shadow hover:shadow-card-hover"
    >
      <div className="bg-institutional-gradient relative aspect-video">
        {denuncia.youtubeId ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${denuncia.youtubeId}`}
            title={denuncia.titulo}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
            <PlayCircle className="h-12 w-12 text-gold-400/80" />
            <p className="px-6 text-xs font-medium tracking-wide text-navy-200 uppercase">
              Vídeo ilustrativo — espaço para o registro oficial
            </p>
          </div>
        )}
        <span className="absolute top-3 left-3">
          <Badge variant="gold">{denuncia.tema}</Badge>
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge variant={statusVariant[denuncia.status]}>{denuncia.status}</Badge>
          <time dateTime={denuncia.data} className="text-xs font-medium text-navy-700/60">
            {formatarData(denuncia.data)}
          </time>
        </div>
        <h3 className="font-display mt-3 text-lg leading-snug font-semibold text-navy-950">
          {denuncia.titulo}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-700/75">{denuncia.resumo}</p>
      </div>

      {videoJsonLd && <JsonLd data={videoJsonLd} />}
    </article>
  );
}
