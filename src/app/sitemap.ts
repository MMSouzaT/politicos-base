import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const rotas: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1, changeFrequency: "daily" },
    { path: "/quem-sou", priority: 0.8, changeFrequency: "monthly" },
    { path: "/projetos", priority: 0.9, changeFrequency: "daily" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/denuncias", priority: 0.9, changeFrequency: "weekly" },
    { path: "/faca-parte", priority: 0.7, changeFrequency: "monthly" },
    { path: "/links", priority: 0.6, changeFrequency: "monthly" },
  ];

  const paginas = rotas.map((rota) => ({
    url: `${site.domain}${rota.path}`,
    lastModified: now,
    changeFrequency: rota.changeFrequency,
    priority: rota.priority,
  }));

  const posts = blogPosts.map((post) => ({
    url: `${site.domain}/blog/${post.slug}`,
    lastModified: new Date(post.data),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...paginas, ...posts];
}
