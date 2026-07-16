import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: `${site.nome} — ${site.cargo} de ${site.cidade}/${site.uf} (${site.partidoSigla})`,
    template: `%s | ${site.nome} — ${site.cargo} de ${site.cidade}/${site.uf}`,
  },
  description: site.descricaoCurta,
  keywords: [
    `${site.nome}`,
    `${site.cargo} ${site.cidade}`,
    `${site.cargo} ${site.estado}`,
    "câmara municipal",
    "projetos de lei",
    "fiscalização pública",
    "prestação de contas",
    site.partidoSigla,
  ],
  authors: [{ name: site.nome, url: site.domain }],
  creator: site.nome,
  publisher: site.casaLegislativa,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.domain,
    siteName: `${site.nome} — ${site.cargo}`,
    title: `${site.nome} — ${site.cargo} de ${site.cidade}/${site.uf}`,
    description: site.descricaoCurta,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.nome} — ${site.cargo} de ${site.cidade}/${site.uf}`,
    description: site.descricaoCurta,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "government",
};

export const viewport: Viewport = {
  themeColor: "#0b2545",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.domain}/#pessoa`,
    name: site.nomeCompleto,
    alternateName: site.nome,
    jobTitle: site.cargo,
    url: site.domain,
    image: `${site.domain}/opengraph-image`,
    email: site.email,
    telephone: site.telefone,
    affiliation: {
      "@type": "PoliticalParty",
      name: `${site.partido} (${site.partidoSigla})`,
    },
    worksFor: {
      "@type": "GovernmentOrganization",
      name: site.casaLegislativa,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.cidade,
        addressRegion: site.uf,
        addressCountry: "BR",
      },
    },
    sameAs: [site.redes.instagram, site.redes.facebook, site.redes.youtube],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.domain}/#site`,
    url: site.domain,
    name: `${site.nome} — ${site.cargo} de ${site.cidade}/${site.uf}`,
    description: site.descricaoCurta,
    inLanguage: "pt-BR",
    publisher: { "@id": `${site.domain}/#pessoa` },
  };

  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${playfair.variable} h-full`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <JsonLd data={[personJsonLd, websiteJsonLd]} />
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-navy-950 focus:px-4 focus:py-2 focus:text-white"
        >
          Pular para o conteúdo principal
        </a>
        <SiteHeader />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
