import type { Metadata } from "next";
import { FileText, Handshake, Home, ShieldAlert, ShieldCheck, User } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  TiktokIcon,
  WhatsappIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/BrandIcons";
import { Container } from "@/components/Container";
import { Monogram } from "@/components/Monogram";
import { LinkButton } from "@/components/LinkButton";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Links Rápidos",
  description: `Todos os canais oficiais de ${site.nome} em um só lugar — hospedados no próprio domínio, sem depender de plataformas de terceiros.`,
  path: "/links",
});

export default function LinksPage() {
  return (
    <section className="bg-institutional-gradient min-h-[calc(100vh-4.5rem)] py-16 sm:py-20">
      <Container className="flex max-w-lg flex-col items-center text-center">
        <Monogram className="h-20 w-20 text-2xl" />
        <h1 className="font-display mt-5 text-2xl font-semibold text-white">{site.nome}</h1>
        <p className="mt-1 text-sm font-medium tracking-wide text-gold-400 uppercase">
          {site.cargo} de {site.cidade}/{site.uf} · {site.partidoSigla}
        </p>
        <p className="mt-4 flex items-center gap-1.5 rounded-full bg-white/5 px-4 py-1.5 text-xs font-medium text-navy-100 ring-1 ring-white/15">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          Link oficial — hospedado em {site.domain.replace("https://", "")}/links
        </p>

        <div className="mt-8 flex w-full flex-col gap-3">
          <LinkButton href="/" label="Site oficial" description="Início do mandato" icon={<Home className="h-5 w-5" />} highlight />
          <LinkButton href="/quem-sou" label="Quem Sou" description="Biografia e trajetória" icon={<User className="h-5 w-5" />} />
          <LinkButton href="/projetos" label="Projetos e Atuação" description="PLs, requerimentos e conquistas" icon={<FileText className="h-5 w-5" />} />
          <LinkButton href="/denuncias" label="Canal de Denúncias" description="Fiscalizações com vídeo" icon={<ShieldAlert className="h-5 w-5" />} />
          <LinkButton href="/faca-parte" label="Faça Parte do Mandato" description="Filiação, voluntariado e grupos" icon={<Handshake className="h-5 w-5" />} />

          <div className="mt-2 h-px w-full bg-white/10" />

          <LinkButton
            href={site.whatsappPrincipal}
            label="WhatsApp Oficial"
            description="Fale direto com o gabinete"
            icon={<WhatsappIcon className="h-5 w-5" />}
            external
          />
          <LinkButton href={site.redes.instagram} label="Instagram" description={`@${site.nome.toLowerCase().replace(" ", ".")}.oficial`} icon={<InstagramIcon className="h-5 w-5" />} external />
          <LinkButton href={site.redes.facebook} label="Facebook" description="Página oficial" icon={<FacebookIcon className="h-5 w-5" />} external />
          <LinkButton href={site.redes.youtube} label="YouTube" description="Vídeos de fiscalização e agenda" icon={<YoutubeIcon className="h-5 w-5" />} external />
          <LinkButton href={site.redes.tiktok} label="TikTok" description="Bastidores do mandato" icon={<TiktokIcon className="h-5 w-5" />} external />
          <LinkButton href={site.redes.x} label="X (Twitter)" description="Posicionamentos rápidos" icon={<XIcon className="h-5 w-5" />} external />
        </div>

        <p className="mt-10 max-w-sm text-xs leading-relaxed text-navy-300">
          Esta página existe para que nenhuma plataforma de terceiros possa remover ou limitar o
          acesso aos canais oficiais do mandato. Compartilhe este link:{" "}
          <span className="font-semibold text-gold-400">
            {site.domain.replace("https://", "")}/links
          </span>
        </p>
      </Container>
    </section>
  );
}
