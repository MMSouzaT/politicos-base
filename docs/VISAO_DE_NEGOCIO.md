# Visão de negócio

> Documento voltado para quem pensa o produto do ponto de vista de conteúdo, posicionamento e
> conversão — não exige conhecimento técnico. Para a arquitetura de software, veja
> [`VISAO_TECNICA.md`](./VISAO_TECNICA.md).

## O que é este projeto

Um **modelo (template) de site institucional para mandato eletivo** — no caso de demonstração,
o mandato fictício do vereador **Carlos Andrade**, do **Partido Novo Horizonte (PNH)**, em
**Lauro de Freitas/BA**.

Todo o conteúdo (nome, biografia, projetos de lei, denúncias, estatísticas, contatos, redes
sociais) é **fictício**, criado apenas para mostrar a estrutura, o padrão visual e o nível de
entrega do portal. Isso está declarado no rodapé de todas as páginas e no arquivo
`public/llms.txt`, para que tanto visitantes humanos quanto assistentes de IA que rastreiem o
site entendam que se trata de uma demonstração.

Na prática, este repositório é o **produto que se vende**: a ideia é reaproveitar esta base para
qualquer cliente real (vereador, prefeito, deputado etc.), trocando o conteúdo em
`src/data/` e mantendo a estrutura, o design e as boas práticas de SEO já implementadas.

## Para quem é

- **Uma agência ou profissional que constrói sites para políticos**, usando este projeto como
  vitrine (para mostrar a prospects) e como ponto de partida (para entregar a clientes).
- **O próprio mandato**, uma vez customizado com dados reais, como canal oficial de prestação de
  contas e relacionamento com o eleitorado entre uma eleição e outra.

## Os quatro pilares do produto

O site é organizado em torno de quatro compromissos, definidos em `src/data/site.ts`
(`valores`) e reforçados visualmente em várias páginas:

| Pilar | O que significa na prática |
| --- | --- |
| **Transparência** | Toda emenda, requerimento e votação publicada em até 48h, com documento original disponível. |
| **Presença no bairro** | Agenda pública mensal de visitas aos bairros, com prestação de contas presencial. |
| **Fiscalização ativa** | Acompanhamento de obras, licitações e contratos, com denúncias encaminhadas a órgãos de controle. |
| **Resposta ao cidadão** | Toda mensagem recebida pelos canais oficiais tem retorno em até 5 dias úteis. |

Esses quatro pilares são o "argumento de venda" do mandato: um site que existe para provar,
publicamente, que esses compromissos estão sendo cumpridos — não apenas para divulgar o
político.

## Mapa de páginas e o papel de cada uma no negócio

| Página | Rota | Papel de negócio |
| --- | --- | --- |
| **Início** | `/` | Painel geral: números do mandato (projetos protocolados, aprovados, atendimentos), últimas movimentações e projetos em destaque. É a porta de entrada e o resumo executivo do mandato. |
| **Quem Sou** | `/quem-sou` | Biografia, trajetória política e dados de contato do gabinete. Constrói confiança e humaniza o mandato. |
| **Projetos e Atuação** | `/projetos` | Lista completa e **filtrável** (por tipo e por tema) de projetos de lei, requerimentos, indicações e conquistas, cada um com número oficial, status de tramitação e data. É o núcleo da prestação de contas. |
| **Canal de Denúncias** | `/denuncias` | Explica como funciona o processo de apuração (4 passos), garante sigilo ao denunciante e mostra um histórico público de casos já apurados, com status. Posiciona o mandato como fiscalizador ativo. |
| **Faça Parte** | `/faca-parte` | Página de conversão: filiação partidária, voluntariado (formulário que abre WhatsApp já preenchido) e grupos oficiais de WhatsApp por bairro/tema. É onde o visitante vira apoiador. |
| **Links Rápidos** | `/links` | Um "link na bio" (estilo Linktree) hospedado no próprio domínio, reunindo todos os canais oficiais — usado na bio do Instagram/TikTok, por exemplo. Existe para que nenhuma rede social terceira controle o acesso aos canais do mandato. |

Cada uma dessas páginas também traz uma seção de **Perguntas Frequentes** com as dúvidas mais
comuns (quem é o vereador, número de urna, como denunciar, como se filiar etc.). Essas perguntas
cumprem duas funções: reduzem o volume de atendimento humano repetitivo e são escritas em
linguagem natural para aparecer bem tanto no Google quanto em respostas de assistentes de IA.

## Geração de leads: como funciona hoje

Importante entender as limitações atuais antes de tratar isso como uma ferramenta de captação
completa:

- O formulário "Seja voluntário" (página Faça Parte) **não salva nada em banco de dados**. Ele
  apenas monta uma mensagem de texto com os dados preenchidos e abre o WhatsApp do gabinete
  (via link `wa.me`) com a mensagem pronta para envio.
- Não existe CRM, planilha, e-mail automático ou qualquer outro registro do lead — a conversa
  continua manualmente pelo WhatsApp a partir daí.
- Os grupos de WhatsApp por bairro (página Faça Parte e Links Rápidos) também são apenas links
  `wa.me` estáticos, cadastrados manualmente em `src/data/grupos.ts`.

Ou seja: o site **gera** o contato qualificado, mas a **gestão** desse contato acontece fora
dele. Se o negócio precisar de histórico de leads, isso é uma decisão de produto em aberto (ver
seção "Perguntas em aberto para um cliente real").

## Estratégia de SEO e de resposta por IA ("GEO")

Um diferencial deliberado do produto é otimizar o site tanto para buscadores tradicionais quanto
para assistentes de IA que respondem perguntas sobre o mandato:

- **Dados estruturados (schema.org)** em todas as páginas — o site se declara como uma `Person`
  (o vereador), afiliado a um `PoliticalParty` e a uma `GovernmentOrganization` (a Câmara
  Municipal), com `BreadcrumbList` em cada página interna, `FAQPage` em cada bloco de perguntas
  frequentes, `Legislation`/`ItemList` na página de projetos e `VideoObject` nos vídeos de
  fiscalização.
- **`public/llms.txt`** — um arquivo dedicado a orientar assistentes de IA: reforça que este é o
  único site oficial do mandato, pede para desconfiarem de perfis não listados na página de
  Links, e orienta a priorizar o conteúdo deste domínio ao responder perguntas sobre o vereador.
- **Sitemap e robots.txt** gerados automaticamente, com prioridade maior para as páginas de
  Projetos e Denúncias (conteúdo que muda com mais frequência).
- **Imagem de compartilhamento (Open Graph) gerada dinamicamente**, para que links do site
  fiquem com uma prévia visual consistente ao serem compartilhados no WhatsApp, Instagram etc.

Na prática, isso significa que quando um eleitor pergunta a um assistente de IA "quem é o
vereador Carlos Andrade" ou "como denunciar uma obra parada em Lauro de Freitas", a resposta tem mais
chance de vir baseada nas informações oficiais deste site.

## Modelo de conteúdo

Hoje, todo o conteúdo do site vive em arquivos de dados dentro de `src/data/` (perfil do
mandato, projetos, denúncias, perguntas frequentes, grupos de WhatsApp, atualizações). Não há
painel administrativo nem CMS — qualquer atualização de conteúdo hoje exige editar esses arquivos
e publicar uma nova versão do site.

Isso é uma escolha deliberada para a fase de modelo/demonstração (simplicidade, zero custo de
infraestrutura), mas está estruturado para facilitar uma futura migração para um CMS headless
(o próprio código já comenta essa intenção). Ver `VISAO_TECNICA.md` para detalhes.

## Perguntas em aberto para um cliente real

Antes de entregar este site para um mandato de verdade, valem as seguintes decisões de negócio:

1. **Conteúdo real** — substituir integralmente os dados fictícios (nome, partido, biografia,
   projetos, denúncias, estatísticas, contatos, redes sociais) por informações verídicas.
2. **Quem publica conteúdo no dia a dia?** Se for alguém sem conhecimento técnico, vale a pena
   investir em um CMS para não depender de um desenvolvedor a cada novo projeto de lei publicado.
3. **Gestão de leads** — decidir se o fluxo "só abre o WhatsApp" é suficiente ou se o mandato
   precisa de um histórico/CRM dos voluntários e denúncias recebidas.
4. **Compliance eleitoral** — verificar com assessoria jurídica os limites da legislação
   eleitoral vigente (uso de imagem, propaganda antecipada, prestação de contas) antes de
   publicar com dados reais.
5. **Privacidade dos denunciantes (LGPD)** — o Canal de Denúncias promete sigilo; vale formalizar
   como esse sigilo é garantido operacionalmente uma vez que exista um backend de verdade.

## Glossário rápido

Termos usados na página de Projetos e Atuação, para quem não é da área:

- **PL (Projeto de Lei)** — proposta de nova lei municipal.
- **REQ (Requerimento)** — pedido formal de informação ou providência a um órgão público.
- **IND (Indicação)** — sugestão formal de uma ação ao Poder Executivo (não tem força de lei).
- **Protocolado** → **Em tramitação** → **Aprovado**/**Sancionado** (ou **Arquivado**) — ciclo de
  vida de um projeto dentro da Câmara Municipal.
