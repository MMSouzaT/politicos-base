import type { Metadata } from "next";
import { CalendarDays, Landmark, Mail, MapPin, Phone, Vote } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { PersonPhoto } from "@/components/PersonPhoto";
import { Timeline } from "@/components/Timeline";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { site, valores, trajetoria } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Quem Sou",
  description: `Conheça a trajetória, os valores e o mandato de ${site.nome}, ${site.cargo.toLowerCase()} de ${site.cidade}/${site.uf} pelo ${site.partido} (${site.partidoSigla}).`,
  path: "/quem-sou",
});

const fatosRapidos = [
  { icone: Vote, rotulo: "Partido", valor: `${site.partido} (${site.partidoSigla})` },
  { icone: Landmark, rotulo: "Casa legislativa", valor: site.casaLegislativa },
  { icone: CalendarDays, rotulo: "Legislatura", valor: site.legislatura },
  { icone: MapPin, rotulo: "Cidade", valor: `${site.cidade}/${site.uf}` },
  { icone: Mail, rotulo: "E-mail do gabinete", valor: site.email },
  { icone: Phone, rotulo: "Telefone", valor: site.telefone },
];

export default function QuemSouPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: site.domain },
      { "@type": "ListItem", position: 2, name: "Quem Sou", item: `${site.domain}/quem-sou` },
    ],
  };

  return (
    <>
      <PageHero
        eyebrow="Conheça o vereador"
        title={`${site.nomeCompleto}`}
        description={`${site.cargo} de ${site.cidade}/${site.uf} pelo ${site.partido} (${site.partidoSigla}), no mandato ${site.legislatura}.`}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <PersonPhoto
              src={site.fotos.retrato}
              alt={`Retrato de ${site.nomeCompleto}`}
              initials="CA"
            />
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold tracking-[0.2em] text-gold-600 uppercase">
              Biografia
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-navy-950">
              De liderança comunitária a vereador reeleito
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-navy-700/85">
              <p>
                Nasci e cresci no bairro Jardim das Acácias, em {site.cidade}/{site.uf}, filho de
                gente que sempre acreditou que bairro se cuida com presença, não só com discurso.
                Formado em Administração Pública, aprendi política de verdade tocando de porta em
                porta a associação de moradores, cobrando saneamento básico e iluminação para a
                nossa região.
              </p>
              <p>
                Fui eleito {site.cargo.toLowerCase()} em 2020 e, desde então, construí um mandato
                que se orgulha da proximidade com a população e da fiscalização rigorosa de obras
                e contratos públicos —{" "}
                {site.mandatosAnteriores === 1 ? "um mandato anterior" : `${site.mandatosAnteriores} mandatos anteriores`}{" "}
                de trabalho contínuo até a reeleição para o ciclo {site.legislatura}.
              </p>
              <p>
                Hoje meu gabinete funciona de portas abertas: agenda pública mensal em todos os
                bairros da cidade, prestação de contas trimestral e resposta garantida a toda
                mensagem que chega pelos canais oficiais. Se você tem uma ideia, uma dúvida ou uma
                cobrança, quero ouvir.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {fatosRapidos.map(({ icone: Icone, rotulo, valor }) => (
                <div
                  key={rotulo}
                  className="flex items-start gap-3 rounded-xl border border-navy-950/8 bg-white p-4 shadow-card"
                >
                  <Icone className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-navy-700/60 uppercase">
                      {rotulo}
                    </p>
                    <p className="text-sm font-medium text-navy-950">{valor}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-cream-dark py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Compromissos"
            title="Os valores que guiam este mandato"
            align="center"
          />
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
            {valores.map((valor) => (
              <div
                key={valor.titulo}
                className="rounded-2xl border border-navy-950/8 bg-white p-6 shadow-card"
              >
                <h3 className="font-display text-lg font-semibold text-navy-950">{valor.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700/80">{valor.descricao}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Trajetória"
            title="Uma caminhada de compromisso com Serra Alta"
          />
          <div className="mt-10">
            <Timeline items={trajetoria} />
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Projetos e Atuação"
        title="Veja o que este mandato já entregou"
        description="Projetos de lei, requerimentos e conquistas, organizados por tema e status de tramitação."
        primary={{ href: "/projetos", label: "Ver projetos e atuação" }}
        secondary={{ href: "/faca-parte", label: "Faça parte do mandato" }}
      />

      <JsonLd data={breadcrumbJsonLd} />
    </>
  );
}
