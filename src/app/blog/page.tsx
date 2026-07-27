import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { BlogFilter } from "@/components/BlogFilter";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { blogPosts, BlogCategoria } from "@/data/blog";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: `Opiniões, bastidores da Câmara, explicações sobre o processo legislativo e prestação de contas do mandato de ${site.nome} em ${site.cidade}/${site.uf}.`,
  path: "/blog",
});

const categorias: BlogCategoria[] = [
  "Opinião",
  "Bastidores",
  "Explica",
  "Prestação de Contas",
  "Comunidade",
];

export default function BlogPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: site.domain },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${site.domain}/blog` },
    ],
  };

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `Blog do mandato de ${site.nome}`,
    url: `${site.domain}/blog`,
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.titulo,
      description: post.resumo,
      datePublished: post.data,
      author: { "@type": "Person", name: post.autor },
      url: `${site.domain}/blog/${post.slug}`,
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="Blog do Mandato"
        title="Bastidores, opiniões e explicações direto do gabinete"
        description="Aqui o mandato escreve em primeira pessoa: por que certas decisões foram tomadas, como funciona o processo legislativo por dentro e o que ainda precisa avançar."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <BlogFilter posts={blogPosts} categorias={categorias} />
        </Container>
      </section>

      <CTASection
        eyebrow="Fale com o mandato"
        title="Tem um assunto que gostaria de ver no blog?"
        description="Sugestões de pauta, dúvidas sobre um projeto ou relatos de bairro podem virar o próximo post — envie diretamente ao gabinete."
        primary={{ href: "/faca-parte", label: "Falar com o mandato" }}
        secondary={{ href: "/projetos", label: "Ver projetos e atuação" }}
      />

      <JsonLd data={[breadcrumbJsonLd, blogJsonLd]} />
    </>
  );
}
