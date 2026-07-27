import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectsFilter } from "@/components/ProjectsFilter";
import { MapaConquistas } from "@/components/MapaConquistas";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { projetos, temas, tipos } from "@/data/projetos";
import { bairros } from "@/data/bairros";
import { estatisticas, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projetos e Atuação",
  description: `Acompanhe os projetos de lei, requerimentos, indicações e conquistas do mandato de ${site.nome} na ${site.casaLegislativa}, com status de tramitação atualizado.`,
  path: "/projetos",
});

export default function ProjetosPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: site.domain },
      { "@type": "ListItem", position: 2, name: "Projetos e Atuação", item: `${site.domain}/projetos` },
    ],
  };

  const legislationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projetos e atuação parlamentar",
    itemListElement: projetos.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Legislation",
        name: p.titulo,
        legislationIdentifier: p.numero,
        description: p.resumo,
        datePosted: p.data,
        legislationType: p.tipo,
        legislationStatus: p.status,
        about: p.tema,
        url: `${site.domain}/projetos#${p.slug}`,
      },
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="Projetos e Atuação"
        title="Cada projeto, requerimento e conquista — documentado e público"
        description="Filtre por tipo ou tema para acompanhar exatamente o que este mandato está fazendo por Lauro de Freitas, com status de tramitação sempre atualizado."
      >
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {estatisticas.map((stat) => (
            <div
              key={stat.rotulo}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm"
            >
              <p className="font-display text-3xl font-bold text-gold-400">{stat.valor}</p>
              <p className="mt-1 text-xs font-medium text-navy-200">{stat.rotulo}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="bg-cream-dark py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Mapa de Conquistas"
            title="O que já chegou em cada bairro"
            description="Clique em um bairro do mapa para ver os projetos, requerimentos e conquistas já destinados àquela região."
          />
          <div className="mt-10">
            <MapaConquistas bairros={bairros} projetos={projetos} />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <ProjectsFilter projetos={projetos} tipos={tipos} temas={temas} />
        </Container>
      </section>

      <CTASection
        eyebrow="Canal de Denúncias"
        title="Viu alguma irregularidade em obras ou contratos?"
        description="Envie sua denúncia diretamente ao mandato — com opção de sigilo total sobre sua identidade."
        primary={{ href: "/denuncias", label: "Fazer uma denúncia" }}
        secondary={{ href: "/faca-parte", label: "Faça parte do mandato" }}
      />

      <JsonLd data={[breadcrumbJsonLd, legislationJsonLd]} />
    </>
  );
}
