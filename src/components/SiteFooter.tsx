import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "./BrandIcons";
import { Container } from "./Container";
import { Monogram } from "./Monogram";
import { navLinks } from "@/lib/nav";
import { site, disclaimer } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-navy-950 text-navy-100">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <Monogram className="h-11 w-11 text-base" />
            <div>
              <p className="font-display text-lg font-semibold text-white">{site.nome}</p>
              <p className="text-xs tracking-wide text-navy-300 uppercase">
                {site.cargo} · {site.partidoSigla}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-navy-300">
            {site.descricaoCurta}
          </p>
        </div>

        <nav aria-label="Mapa do site">
          <p className="font-display text-sm font-semibold text-white">Navegação</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...navLinks, { href: "/links", label: "Links Rápidos" }].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-navy-300 transition-colors hover:text-gold-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-sm font-semibold text-white">Contato oficial</p>
          <ul className="mt-4 space-y-3 text-sm text-navy-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <span>
                {site.casaLegislativa}
                <br />
                {site.cidade}/{site.uf}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold-400" />
              <span>{site.telefone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-gold-400" />
              <a href={`mailto:${site.email}`} className="hover:text-gold-400">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold text-white">Redes oficiais</p>
          <div className="mt-4 flex gap-3">
            <a
              href={site.redes.instagram}
              aria-label="Instagram oficial"
              className="rounded-full bg-white/5 p-2.5 text-navy-100 ring-1 ring-white/10 transition-colors hover:bg-gold-500 hover:text-navy-950"
            >
              <InstagramIcon />
            </a>
            <a
              href={site.redes.facebook}
              aria-label="Facebook oficial"
              className="rounded-full bg-white/5 p-2.5 text-navy-100 ring-1 ring-white/10 transition-colors hover:bg-gold-500 hover:text-navy-950"
            >
              <FacebookIcon />
            </a>
            <a
              href={site.redes.youtube}
              aria-label="YouTube oficial"
              className="rounded-full bg-white/5 p-2.5 text-navy-100 ring-1 ring-white/10 transition-colors hover:bg-gold-500 hover:text-navy-950"
            >
              <YoutubeIcon />
            </a>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-navy-400">
            Canais verificados. Desconfie de perfis que não estejam listados em{" "}
            <Link href="/links" className="underline decoration-gold-500/60 underline-offset-2 hover:text-gold-400">
              carlosandrade.com.br/links
            </Link>
            .
          </p>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-navy-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.nome} — {site.casaLegislativa}. Todos os direitos reservados.
          </p>
          <p className="max-w-2xl sm:text-right">{disclaimer}</p>
        </Container>
      </div>
    </footer>
  );
}
