# Visão técnica

> Documento voltado para quem vai desenvolver neste repositório. Para o propósito de negócio do
> site, veja [`VISAO_DE_NEGOCIO.md`](./VISAO_DE_NEGOCIO.md). Para instruções de execução local,
> veja [`RODANDO_LOCALMENTE.md`](./RODANDO_LOCALMENTE.md).

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Linguagem | TypeScript 5 (`strict: true`) |
| UI | React 19 |
| Estilo | Tailwind CSS v4 (`@tailwindcss/postcss`, configuração 100% em CSS, sem `tailwind.config.js`) |
| Ícones | `lucide-react` |
| Fontes | `next/font/google` — Inter (texto) e Playfair Display (títulos) |
| Dados | Arquivos TypeScript estáticos em `src/data/` (sem banco de dados, sem CMS, sem API) |

> ⚠️ **`AGENTS.md`** deste repositório avisa que esta versão do Next.js pode ter mudanças que
> quebram compatibilidade com o que qualquer LLM "sabe de cor". Antes de assumir o
> comportamento de uma API do Next, confira `node_modules/next/dist/docs/`.

Não há: rotas de API (`src/app/api`), `middleware.ts`, variáveis de ambiente, banco de dados,
autenticação, testes automatizados ou pipeline de CI configurado neste repositório.

## Scripts (`package.json`)

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o servidor de desenvolvimento (Turbopack, hot reload) |
| `npm run build` | Gera o build de produção em `.next/` |
| `npm run start` | Roda o build de produção já gerado |
| `npm run lint` | Roda o ESLint (`eslint-config-next`) |

## Estrutura de pastas

```
src/
  app/                  # App Router — cada pasta = uma rota
    layout.tsx          # Layout raiz: fontes, <SiteHeader>/<SiteFooter>, metadata global, JSON-LD (Person + WebSite)
    page.tsx             # Home ("/")
    globals.css          # Import do Tailwind + tema (@theme) + utilities customizadas
    icon.tsx              # Favicon gerado dinamicamente (ImageResponse)
    opengraph-image.tsx   # Imagem OG gerada dinamicamente (ImageResponse)
    manifest.ts            # PWA manifest
    robots.ts               # robots.txt
    sitemap.ts                # sitemap.xml
    quem-sou/page.tsx
    projetos/page.tsx
    denuncias/page.tsx
    faca-parte/page.tsx
    links/page.tsx
  components/            # Componentes de UI reutilizáveis (ver inventário abaixo)
  data/                  # "Banco de dados" estático do site (ver seção Camada de dados)
  lib/                   # Utilitários: format.ts, nav.ts, seo.ts
public/
  icon.svg, llms.txt      # Estáticos servidos como estão
docs/
  RODANDO_LOCALMENTE.md, VISAO_DE_NEGOCIO.md, VISAO_TECNICA.md
```

Alias de import: `@/*` aponta para `src/*` (configurado em `tsconfig.json`).

## Roteamento (App Router)

Cada subpasta de `src/app/` com um `page.tsx` vira uma rota. Todas as páginas são **Server
Components** por padrão (nenhuma tem `"use client"` no topo); a interatividade fica isolada em
componentes-filhos marcados como client (ver seção "Interatividade no cliente").

| Rota | Arquivo | Metadata (`generateMetadata`/`export const metadata`) |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Definida direto em `layout.tsx` (título/descrição padrão) |
| `/quem-sou` | `src/app/quem-sou/page.tsx` | `pageMetadata(...)` |
| `/projetos` | `src/app/projetos/page.tsx` | `pageMetadata(...)` |
| `/denuncias` | `src/app/denuncias/page.tsx` | `pageMetadata(...)` |
| `/faca-parte` | `src/app/faca-parte/page.tsx` | `pageMetadata(...)` |
| `/links` | `src/app/links/page.tsx` | `pageMetadata(...)` |

Arquivos especiais do App Router usados neste projeto (todos com convenção de nome exigida pelo
Next.js — não renomear):

- `icon.tsx` / `opengraph-image.tsx` — geram imagens via `next/og` (`ImageResponse`) em vez de
  arquivos estáticos, então refletem sempre os dados atuais de `src/data/site.ts`.
- `manifest.ts`, `robots.ts`, `sitemap.ts` — geram `/manifest.webmanifest`, `/robots.txt` e
  `/sitemap.xml` automaticamente a partir de `site.ts` e da lista de rotas.

## Camada de dados (`src/data/`)

Não existe banco de dados. Todo o conteúdo é código TypeScript tipado, importado diretamente
pelas páginas em tempo de build/request. O comentário no topo de `site.ts` deixa explícita a
intenção: **"Em um projeto real, isto viria de um CMS — aqui está estruturado para facilitar
essa migração."**

| Arquivo | Exporta | Consumido em |
| --- | --- | --- |
| `site.ts` | `site` (perfil/contato/redes), `disclaimer`, `valores`, `trajetoria`, `estatisticas` | Praticamente todas as páginas e componentes; `layout.tsx` usa `site` para o JSON-LD `Person`/`WebSite` |
| `projetos.ts` | `Projeto`, `TipoProjeto`, `StatusProjeto`, `projetos[]`, `temas`, `tipos` | `/projetos`, `ProjectCard`, home (destaques) |
| `denuncias.ts` | `Denuncia`, `StatusDenuncia`, `denuncias[]`, `temasDenuncia`, `passosDenuncia` | `/denuncias`, `DenunciaCard` |
| `atualizacoes.ts` | `Atualizacao`, `atualizacoes[]` | Home (painel "últimas movimentações"), `NewsCard` |
| `faq.ts` | `FaqItem`, `faqGeral`, `faqFacaParte`, `faqDenuncias` | Home, `/faca-parte`, `/denuncias` via `FaqSection` |
| `grupos.ts` | `GrupoWhatsapp`, `gruposWhatsapp[]` | `/faca-parte` (grupos por bairro) |

Todos os campos de data são strings ISO (`"2026-07-08"`); a formatação para pt-BR é feita por
`src/lib/format.ts` (`formatarData`, `formatarDataCurta`) usando `Intl.DateTimeFormat`.

## Inventário de componentes (`src/components/`)

| Componente | Tipo | Responsabilidade |
| --- | --- | --- |
| `SiteHeader` | Client | Cabeçalho fixo, navegação principal, menu mobile (estado `open`) |
| `SiteFooter` | Server | Rodapé com navegação, contato, redes sociais e disclaimer |
| `Container` | Server | Largura máxima centralizada; prop `size`: `"default"` (`max-w-6xl`) ou `"wide"` (`max-w-7xl`, usado no header) |
| `PageHero` | Server | Hero padrão das páginas internas (fundo `bg-institutional-gradient`) |
| `SectionHeading` | Server | Cabeçalho de seção (eyebrow + título + descrição); prop `tone`: `"light"` (padrão, fundo claro) ou `"dark"` (fundo navy) |
| `CTASection` | Server | Bloco de call-to-action de largura cheia sobre `bg-institutional-gradient` |
| `Badge` | Server | Selo colorido (`variant`: `gold`/`navy`/`emerald`/`outline`/`neutral`) usado em status |
| `ProjectCard` / `NewsCard` / `DenunciaCard` | Server | Cards de listagem para projetos, atualizações e denúncias, cada um com seu próprio JSON-LD quando aplicável |
| `ProjectsFilter` | Client | Filtro por tipo + tema da página `/projetos` (`useState`/`useMemo`, sem chamada de rede) |
| `ApoiadorForm` | Client | Formulário "Seja voluntário" — monta mensagem e abre `wa.me` (sem submissão a servidor) |
| `FaqAccordion` / `FaqSection` | Client / Server | Acordeão de perguntas frequentes; `FaqSection` também injeta o JSON-LD `FAQPage` |
| `LinkButton` | Server | Botão de link usado na página `/links` (estilo link-in-bio) |
| `StepsList` / `Timeline` | Server | Listas numeradas/linha do tempo (usadas em Faça Parte, Denúncias, Quem Sou) |
| `StatCard` | Server | Card de estatística numérica (usado na home) |
| `Monogram` | Server | Iniciais "CA" em círculo — usado como placeholder de logo/avatar |
| `PersonPhoto` | Server | Foto oficial (home e página Quem Sou), com placeholder estilizado enquanto `site.fotos` estiver vazio |
| `BrandIcons` | Server | Ícones SVG de marcas (Instagram, WhatsApp, TikTok, X etc. — não disponíveis no `lucide-react`) |
| `JsonLd` | Server | Serializa e injeta `<script type="application/ld+json">` com escape de `<` para evitar injeção de HTML |

### Interatividade no cliente

Apenas quatro componentes têm `"use client"`: `SiteHeader` (menu mobile), `ProjectsFilter`
(filtro), `ApoiadorForm` (formulário) e `FaqAccordion` (acordeão). Todo o resto do site é
renderizado no servidor — não há chamadas de API no cliente em lugar nenhum do projeto.

## Estilização (Tailwind CSS v4)

Não existe `tailwind.config.js`: o tema inteiro é declarado em `src/app/globals.css` dentro de um
bloco `@theme`, como variáveis CSS (`--color-navy-950`, `--color-gold-500` etc.), seguindo o
formato "CSS-first" do Tailwind v4. Utilities customizadas (`bg-institutional-gradient`,
`.font-display`, `.text-balance`) ficam em `@layer utilities`.

Paleta: tons **navy** (azul institucional, `950`→`50`), **gold** (dourado, `700`→`100`),
**emerald** (verde de confirmação/sigilo, `700`→`100`), mais `cream`/`cream-dark` (fundo) e
`ink` (texto padrão). Tipografia: `font-display` (Playfair Display, serifada, usada em títulos)
e `font-sans` (Inter, texto corrido).

### Duas armadilhas reais já encontradas neste projeto

1. **Um tom de cor usado no JSX mas não declarado em `@theme` não gera erro — a classe
   simplesmente não é emitida**, e o elemento herda a cor do texto ao redor (silenciosamente
   errado). Ao usar qualquer `text-navy-XXX`/`bg-gold-XXX`/`text-emerald-XXX`, confirme que a
   variável `--color-*` correspondente existe em `globals.css`.
2. **Duas utilities que definem a mesma propriedade CSS (ex.: `background-image`) entram em
   conflito por ordem de declaração no stylesheet gerado — não pela ordem das classes no
   `className`.** Foi exatamente isso que quebrava o gradiente do hero: `bg-institutional-gradient`
   e `bg-noise` competiam por `background-image`, e a que aparecia depois no CSS compilado
   vencia, apagando a outra visualmente. A correção foi unificar as duas camadas de imagem
   (gradiente + textura de ruído) em uma única utility. Ao criar novas utilities customizadas,
   evite duas classes concorrentes na mesma propriedade — combine-as em uma só.

`SectionHeading` também tem uma armadilha de contraste: por padrão assume fundo claro
(`tone="light"`). Ao usá-la sobre uma seção com `bg-navy-950`/`bg-institutional-gradient`, é
obrigatório passar `tone="dark"`, senão o título/descrição ficam com a mesma cor do fundo.

## SEO e dados estruturados

- `src/lib/seo.ts` (`pageMetadata`) — helper usado por toda página interna para gerar
  `title`/`description`/`canonical`/Open Graph/Twitter Card de forma consistente a partir de
  `site.ts`.
- `src/components/JsonLd.tsx` — injeta JSON-LD com segurança (escapa `<` para não permitir
  injeção via dados; todo dado hoje vem de arquivos internos, nunca de input do usuário).
- Tipos de JSON-LD usados: `Person` + `WebSite` (layout raiz), `BreadcrumbList` (todas as
  páginas internas), `ItemList`/`Legislation` (`/projetos`), `FAQPage` (`FaqSection`),
  `VideoObject` (`DenunciaCard`, apenas quando `denuncia.youtubeId` está preenchido).
- `robots.ts` e `sitemap.ts` geram os arquivos automaticamente a partir da lista de rotas e de
  `site.domain`.
- `public/llms.txt` — arquivo estático (não gerado pelo Next) com instruções em linguagem
  natural para crawlers de LLM; **precisa ser atualizado manualmente** se dados como
  nome/partido/contato mudarem, pois não lê de `site.ts`.

## Build e deploy

Projeto 100% renderizável estaticamente (nenhuma página usa dados dinâmicos por requisição,
não há cookies/headers lidos, não há rota de API) — compatível com qualquer plataforma que
sirva Next.js (Vercel é a opção "padrão" da ferramenta `create-next-app`, mas nada aqui é
específico da Vercel). Não há configuração de deploy neste repositório; é preciso decidir e
configurar a plataforma antes de ir para produção com um cliente real.

## Testes

Não há framework de testes configurado (`package.json` não lista Jest/Vitest/Playwright etc.).
`npm run lint` é hoje a única verificação automatizada disponível, além de `tsc --noEmit` para
checagem de tipos.
