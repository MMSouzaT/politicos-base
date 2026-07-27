import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { Badge } from "@/components/Badge";
import { BlogCard } from "@/components/BlogCard";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { blogPosts, getBlogPostBySlug, getPostsRelacionados, BlogCategoria } from "@/data/blog";
import { site } from "@/data/site";
import { formatarData } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

const categoriaVariant: Record<BlogCategoria, "gold" | "navy" | "emerald" | "neutral"> = {
  Opinião: "navy",
  Bastidores: "gold",
  Explica: "emerald",
  "Prestação de Contas": "navy",
  Comunidade: "neutral",
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return pageMetadata({
      title: "Post não encontrado",
      description: `Conteúdo do blog de ${site.nome}.`,
      path: "/blog",
    });
  }

  return pageMetadata({
    title: post.titulo,
    description: post.resumo,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relacionados = getPostsRelacionados(post);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: site.domain },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${site.domain}/blog` },
      { "@type": "ListItem", position: 3, name: post.titulo, item: `${site.domain}/blog/${post.slug}` },
    ],
  };

  const postJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.titulo,
    description: post.resumo,
    datePublished: post.data,
    author: { "@type": "Person", name: post.autor },
    publisher: { "@type": "Organization", name: site.nome },
    mainEntityOfPage: `${site.domain}/blog/${post.slug}`,
  };

  return (
    <>
      <article className="bg-institutional-gradient relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"
        />
        <Container className="relative max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-200 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para o blog
          </Link>
          <div className="mt-6 flex items-center gap-3">
            <Badge variant={categoriaVariant[post.categoria]}>{post.categoria}</Badge>
            <time dateTime={post.data} className="text-xs font-medium text-navy-200">
              {formatarData(post.data)} · {post.tempoLeitura}
            </time>
          </div>
          <h1 className="font-display text-balance mt-4 text-3xl font-semibold text-white sm:text-5xl">
            {post.titulo}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-navy-100">{post.resumo}</p>
          <p className="mt-6 text-sm font-medium text-navy-200">
            Por <span className="text-white">{post.autor}</span>
          </p>
        </Container>
      </article>

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="prose-blog">
            {post.conteudo.map((bloco, index) => {
              if (bloco.tipo === "paragrafo") {
                return (
                  <p key={index} className="mt-6 text-base leading-relaxed text-navy-800/90 first:mt-0">
                    {bloco.texto}
                  </p>
                );
              }
              if (bloco.tipo === "subtitulo") {
                return (
                  <h2
                    key={index}
                    className="font-display mt-10 text-xl font-semibold text-navy-950 sm:text-2xl"
                  >
                    {bloco.texto}
                  </h2>
                );
              }
              if (bloco.tipo === "lista") {
                return (
                  <ul key={index} className="mt-6 space-y-2">
                    {bloco.itens.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex gap-3 text-base leading-relaxed text-navy-800/90"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <blockquote
                  key={index}
                  className="mt-8 border-l-4 border-gold-500 bg-cream-dark py-4 pl-6 text-lg leading-relaxed font-medium text-navy-950 italic"
                >
                  {bloco.texto}
                </blockquote>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-navy-950/10 pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-gold-600"
            >
              <ArrowLeft className="h-4 w-4" />
              Ver todos os posts
            </Link>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(`Sobre o post: ${post.titulo}`)}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-gold-600"
            >
              Comentar por e-mail
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Container>
      </section>

      {relacionados.length > 0 && (
        <section className="bg-cream-dark py-16 sm:py-20">
          <Container>
            <h2 className="font-display text-2xl font-semibold text-navy-950">Continue lendo</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((relacionado) => (
                <BlogCard key={relacionado.slug} post={relacionado} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection
        eyebrow="Faça Parte"
        title="Esse mandato é aberto — e precisa de você"
        description="Filie-se ao Partido Novo Horizonte, entre nos grupos oficiais de WhatsApp por bairro e ajude a fiscalizar Lauro de Freitas de perto."
        primary={{ href: "/faca-parte", label: "Quero fazer parte" }}
        secondary={{ href: site.whatsappPrincipal, label: "Falar no WhatsApp", external: true }}
      />

      <JsonLd data={[breadcrumbJsonLd, postJsonLd]} />
    </>
  );
}
