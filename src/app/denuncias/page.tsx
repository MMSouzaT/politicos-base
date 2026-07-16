import type { Metadata } from "next";
import { Mail, ShieldCheck } from "lucide-react";
import { WhatsappIcon } from "@/components/BrandIcons";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { StepsList } from "@/components/StepsList";
import { DenunciaCard } from "@/components/DenunciaCard";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { denuncias, passosDenuncia } from "@/data/denuncias";
import { faqDenuncias } from "@/data/faq";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Canal de Denúncias",
  description: `Envie denúncias sobre obras, licitações e serviços públicos ao mandato de ${site.nome} — com opção de sigilo total. Fiscalizações e apurações documentadas em vídeo.`,
  path: "/denuncias",
});

export default function DenunciasPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: site.domain },
      { "@type": "ListItem", position: 2, name: "Canal de Denúncias", item: `${site.domain}/denuncias` },
    ],
  };

  return (
    <>
      <PageHero
        eyebrow="Canal de Denúncias"
        title="Fiscalização ativa, com prova e encaminhamento formal"
        description="Denuncie obras paradas, licitações suspeitas ou mau uso de dinheiro público. Toda denúncia fundamentada é apurada e pode ser feita com total sigilo."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-emerald-100 bg-emerald-100/40 p-6 sm:flex-row sm:items-center">
            <ShieldCheck className="h-8 w-8 shrink-0 text-emerald-700" />
            <p className="text-sm leading-relaxed text-emerald-700/90">
              <strong className="font-semibold">Seu sigilo é garantido.</strong> Você pode enviar
              uma denúncia sem se identificar em nenhuma etapa do processo. Apenas o essencial é
              solicitado: o relato dos fatos e, se possível, documentos ou registros que ajudem na
              apuração.
            </p>
          </div>

          <div className="mt-12">
            <SectionHeading
              eyebrow="Como funciona"
              title="Do relato à resposta oficial"
              description="Um fluxo simples, transparente e com retorno garantido ao cidadão."
            />
            <div className="mt-8">
              <StepsList steps={passosDenuncia} />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href={site.whatsappPrincipal}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-navy-950/8 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <WhatsappIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="font-display block text-base font-semibold text-navy-950">
                  WhatsApp sigiloso
                </span>
                <span className="text-sm text-navy-700/75">Resposta em até 5 dias úteis</span>
              </span>
            </a>
            <a
              href={`mailto:${site.email}?subject=Den%C3%BAncia%20ao%20mandato`}
              className="flex items-center gap-4 rounded-2xl border border-navy-950/8 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-100 text-navy-800">
                <Mail className="h-6 w-6" />
              </span>
              <span>
                <span className="font-display block text-base font-semibold text-navy-950">
                  E-mail do gabinete
                </span>
                <span className="text-sm text-navy-700/75">{site.email}</span>
              </span>
            </a>
          </div>
        </Container>
      </section>

      <section className="bg-cream-dark py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Casos apurados"
            title="Fiscalizações e denúncias em andamento"
            description="Cada caso é acompanhado publicamente, do registro inicial ao desfecho junto ao órgão competente."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {denuncias.map((denuncia) => (
              <DenunciaCard key={denuncia.slug} denuncia={denuncia} />
            ))}
          </div>
        </Container>
      </section>

      <FaqSection
        eyebrow="Dúvidas sobre o canal"
        title="Perguntas frequentes sobre denúncias"
        items={faqDenuncias}
      />

      <JsonLd data={breadcrumbJsonLd} />
    </>
  );
}
