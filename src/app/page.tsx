import Link from "next/link";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { Container } from "@/components/Container";
import { StatCard } from "@/components/StatCard";
import { SectionHeading } from "@/components/SectionHeading";
import { NewsCard } from "@/components/NewsCard";
import { ProjectCard } from "@/components/ProjectCard";
import { BlogCard } from "@/components/BlogCard";
import { CTASection } from "@/components/CTASection";
import { FaqSection } from "@/components/FaqSection";
import { Badge } from "@/components/Badge";
import { PersonPhoto } from "@/components/PersonPhoto";
import { site, estatisticas, valores } from "@/data/site";
import { atualizacoes } from "@/data/atualizacoes";
import { projetos } from "@/data/projetos";
import { blogPosts } from "@/data/blog";
import { faqGeral } from "@/data/faq";

export default function HomePage() {
  const ultimasAtualizacoes = [...atualizacoes]
    .sort((a, b) => (a.data < b.data ? 1 : -1))
    .slice(0, 6);
  const projetosDestaque = projetos.filter((p) => p.destaque).slice(0, 3);
  const ultimosPosts = [...blogPosts].sort((a, b) => (a.data < b.data ? 1 : -1)).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="bg-institutional-gradient relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"
        />
        <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Badge variant="outline">
              Mandato {site.legislatura} · {site.casaLegislativa}
            </Badge>
            <p className="font-display mt-5 text-lg font-semibold text-gold-400 sm:text-xl">
              {site.bordao}
            </p>
            <h1 className="font-display text-balance mt-3 text-4xl font-semibold text-white sm:text-6xl">
              {site.nome}, {site.cargo.toLowerCase()} de {site.cidade}/{site.uf}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-100">
              Lauro de Freitas é a minha casa, e cuidar dela lado a lado com você é o que dá sentido a
              esse mandato. {site.slogan} Aqui você acompanha de perto cada projeto, cada
              fiscalização e cada conquista — direto da fonte, sem intermediário.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/projetos"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-card transition-colors hover:bg-gold-400"
              >
                Ver projetos e atuação
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/denuncias"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <ShieldAlert className="h-4 w-4" />
                Fazer uma denúncia
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <PersonPhoto
              src={site.fotos.hero}
              alt={`${site.nome}, ${site.cargo.toLowerCase()} de ${site.cidade}/${site.uf}`}
              initials="CA"
              className="max-w-sm lg:mx-auto"
              priority
            />
          </div>

          <div className="lg:col-span-5 lg:mt-4">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {estatisticas.map((stat) => (
                <StatCard key={stat.rotulo} valor={stat.valor} rotulo={stat.rotulo} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* PAINEL DO MANDATO */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Painel do mandato"
            title="As últimas movimentações, em tempo real"
            description="Projetos protocolados, fiscalizações em andamento, agenda pública e repercussão na imprensa — tudo publicado assim que acontece."
            action={
              <Link
                href="/projetos"
                className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-navy-800 hover:text-gold-600 sm:inline-flex"
              >
                Ver histórico completo
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ultimasAtualizacoes.map((item) => (
              <NewsCard key={item.slug} item={item} />
            ))}
          </div>
        </Container>
      </section>

      {/* PROJETOS EM DESTAQUE */}
      <section className="bg-cream-dark py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Projetos e Atuação"
            title="O que o mandato está entregando para Lauro de Freitas"
            description="Projetos de lei, requerimentos e conquistas organizados por tema e status de tramitação."
            action={
              <Link
                href="/projetos"
                className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-navy-800 hover:text-gold-600 sm:inline-flex"
              >
                Ver todos os projetos
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {projetosDestaque.map((projeto) => (
              <ProjectCard key={projeto.slug} projeto={projeto} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/projetos"
              className="inline-flex items-center gap-1 text-sm font-semibold text-navy-800"
            >
              Ver todos os projetos
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* BLOG DO MANDATO */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Blog do Mandato"
            title="Bastidores, opiniões e explicações direto do gabinete"
            description="Textos em primeira pessoa sobre os projetos, o processo legislativo e o dia a dia do mandato."
            action={
              <Link
                href="/blog"
                className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-navy-800 hover:text-gold-600 sm:inline-flex"
              >
                Ver todos os posts
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ultimosPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-navy-800">
              Ver todos os posts
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* VÍDEO — ATUAÇÃO EM SEGURANÇA */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Direto do gabinete"
            title="Um recado sobre a atuação em segurança pública"
            description="Em poucos minutos, veja o que o mandato tem feito para reforçar a segurança nos bairros de Lauro de Freitas."
            align="center"
          />
          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl shadow-card-hover">
            <video
              className="w-full"
              controls
              preload="metadata"
              poster={site.video.poster}
            >
              <source src={site.video.src} type="video/mp4" />
              Seu navegador não suporta a reprodução de vídeo.
            </video>
          </div>
        </Container>
      </section>

      {/* VALORES */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Como este mandato trabalha"
            title="Compromissos que orientam cada decisão"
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

      {/* TEASER DENÚNCIAS */}
      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <span className="inline-flex rounded-full bg-white/5 p-4 ring-1 ring-white/15">
            <ShieldAlert className="h-7 w-7 text-gold-400" />
          </span>
          <SectionHeading
            eyebrow="Canal de Denúncias"
            title="Fiscalização ativa, com provas e vídeos oficiais"
            description="Denúncias sobre obras, licitações e serviços públicos apuradas pelo mandato, com registro em vídeo e encaminhamento formal aos órgãos de controle."
            align="center"
            tone="dark"
          />
          <Link
            href="/denuncias"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-card transition-colors hover:bg-gold-400"
          >
            Acessar o Canal de Denúncias
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>

      <FaqSection
        title="Perguntas frequentes sobre o mandato"
        description="Respostas diretas às dúvidas mais comuns dos moradores de Lauro de Freitas sobre o vereador Carlos Andrade."
        items={faqGeral}
      />

      <CTASection
        eyebrow="Faça Parte"
        title="Esse mandato é aberto — e precisa de você"
        description="Filie-se ao Partido Novo Horizonte, entre nos grupos oficiais de WhatsApp por bairro e ajude a fiscalizar Lauro de Freitas de perto."
        primary={{ href: "/faca-parte", label: "Quero fazer parte" }}
        secondary={{ href: site.whatsappPrincipal, label: "Falar no WhatsApp", external: true }}
      />
    </>
  );
}
