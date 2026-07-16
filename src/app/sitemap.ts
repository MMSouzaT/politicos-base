import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const rotas: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1, changeFrequency: "daily" },
    { path: "/quem-sou", priority: 0.8, changeFrequency: "monthly" },
    { path: "/projetos", priority: 0.9, changeFrequency: "daily" },
    { path: "/denuncias", priority: 0.9, changeFrequency: "weekly" },
    { path: "/faca-parte", priority: 0.7, changeFrequency: "monthly" },
    { path: "/links", priority: 0.6, changeFrequency: "monthly" },
  ];

  return rotas.map((rota) => ({
    url: `${site.domain}${rota.path}`,
    lastModified: now,
    changeFrequency: rota.changeFrequency,
    priority: rota.priority,
  }));
}
