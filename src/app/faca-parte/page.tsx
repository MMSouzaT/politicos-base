import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Handshake, Megaphone, Users } from "lucide-react";
import { WhatsappIcon } from "@/components/BrandIcons";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { StepsList } from "@/components/StepsList";
import { ApoiadorForm } from "@/components/ApoiadorForm";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { gruposWhatsapp } from "@/data/grupos";
import { faqFacaParte } from "@/data/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Faça Parte",
  description: `Filie-se ao ${site.partido} (${site.partidoSigla}), seja voluntário ou entre nos grupos oficiais de WhatsApp do mandato de ${site.nome} em ${site.cidade}/${site.uf}.`,
  path: "/faca-parte",
});

const pilares = [
  {
    icone: Handshake,
    titulo: "Filiação partidária",
    descricao: `Junte-se ao ${site.partido} (${site.partidoSigla}) e ajude a construir política pública de dentro do partido.`,
    href: "#filiacao",
  },
  {
    icone: Megaphone,
    titulo: "Seja voluntário",
    descricao: "Apoie ações de rua, divulgação e mobilização — sem precisar se filiar a nada.",
    href: "#voluntario",
  },
  {
    icone: Users,
    titulo: "Grupos de WhatsApp",
    descricao: "Entre no grupo oficial do seu bairro e acompanhe o mandato de perto.",
    href: "#grupos",
  },
];

const passosFiliacao = [
  {
    titulo: "Confirme seu título de eleitor",
    descricao: "Verifique se sua situação eleitoral está regular no site do TSE antes de iniciar o pedido.",
  },
  {
    titulo: "Preencha a ficha de filiação",
    descricao: `Solicite a ficha do ${site.partidoSigla} com a equipe do mandato, pelo WhatsApp ou presencialmente.`,
  },
  {
    titulo: "Aguarde a homologação",
    descricao: "O diretório partidário analisa o pedido e comunica a homologação em até 30 dias.",
  },
  {
    titulo: "Participe da vida do partido",
    descricao: "Após homologado, você pode votar em convenções e ajudar a construir as próximas eleições.",
  },
];

export default function FacaPartePage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: site.domain },
      { "@type": "ListItem", position: 2, name: "Faça Parte", item: `${site.domain}/faca-parte` },
    ],
  };

  return (
    <>
      <PageHero
        eyebrow="Faça Parte"
        title="Esse mandato é feito com a comunidade de Lauro de Freitas"
        description="Escolha como quer contribuir: filiando-se ao partido, sendo voluntário ou simplesmente acompanhando de perto pelos grupos oficiais."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {pilares.map(({ icone: Icone, titulo, descricao, href }) => (
              <a
                key={titulo}
                href={href}
                className="group flex flex-col gap-4 rounded-2xl border border-navy-950/8 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-100 text-navy-800">
                  <Icone className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy-950">{titulo}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-700/80">{descricao}</p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-navy-800 group-hover:text-gold-600">
                  Ver mais
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section id="filiacao" className="scroll-mt-24 bg-cream-dark py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Filiação partidária"
            title={`Como se filiar ao ${site.partido}`}
            description="Um processo simples, dentro das regras eleitorais — nossa equipe acompanha você em cada etapa."
          />
          <div className="mt-10">
            <StepsList steps={passosFiliacao} />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://www.tse.jus.br/eleitor/certidoes/situacao-eleitoral"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-navy-950/15 bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900/5"
            >
              Consultar situação eleitoral (TSE)
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={site.whatsappPrincipal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 shadow-card transition-colors hover:bg-gold-400"
            >
              Pedir ficha de filiação
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Container>
      </section>

      <section id="voluntario" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Seja voluntário"
              title="Diga como você quer ajudar"
              description="Preencha os dados abaixo e fale direto com a equipe do mandato pelo WhatsApp — sem burocracia."
            />
          </div>
          <ApoiadorForm />
        </Container>
      </section>

      <section id="grupos" className="scroll-mt-24 bg-cream-dark py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Grupos oficiais"
            title="Entre no grupo de WhatsApp do seu bairro"
            description="Todos os grupos são verificados e moderados pela equipe do mandato. Desconfie de links divulgados fora deste site."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gruposWhatsapp.map((grupo) => (
              <a
                key={grupo.nome}
                href={grupo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-navy-950/8 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <WhatsappIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="font-display block text-sm font-semibold text-navy-950">
                    {grupo.nome}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-navy-700/75">
                    {grupo.descricao}
                  </span>
                </span>
              </a>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-navy-700/70">
            Prefere ver tudo em um só lugar?{" "}
            <Link href="/links" className="font-semibold text-navy-900 underline underline-offset-2 hover:text-gold-600">
              Acesse a página de Links Rápidos
            </Link>
            .
          </p>
        </Container>
      </section>

      <FaqSection title="Perguntas frequentes sobre participação" items={faqFacaParte} />

      <JsonLd data={breadcrumbJsonLd} />
    </>
  );
}
