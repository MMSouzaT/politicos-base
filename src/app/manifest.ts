import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.nome} — ${site.cargo} de ${site.cidade}/${site.uf}`,
    short_name: site.nome,
    description: site.descricaoCurta,
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f3",
    theme_color: "#0b2545",
    lang: "pt-BR",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
