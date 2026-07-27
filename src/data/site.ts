// Dados centrais do site-modelo. Em um projeto real, isto viria de um CMS
// (Sanity, WordPress headless, etc.) — aqui está estruturado para facilitar essa migração.

export const site = {
  domain: "https://www.carlosandrade.com.br",
  nome: "Carlos Andrade",
  nomeCompleto: "Carlos Eduardo Andrade",
  cargo: "Vereador",
  casaLegislativa: "Câmara Municipal de Lauro de Freitas",
  cidade: "Lauro de Freitas",
  estado: "Bahia",
  uf: "BA",
  partido: "Partido Novo Horizonte",
  partidoSigla: "PNH",
  numeroUrna: "45.123",
  legislatura: "2025–2028",
  mandatosAnteriores: 1,
  email: "gabinete@carlosandrade.com.br",
  telefone: "(71) 3221-4090",
  whatsappPrincipal: "https://wa.me/5571999990000",
  slogan: "Mandato aberto. Prestação de contas real.",
  bordao: "Vamos juntos mudar Lauro de Freitas!",
  descricaoCurta:
    "Site oficial do vereador Carlos Andrade (PNH) em Lauro de Freitas/BA: projetos de lei, requerimentos, fiscalizações e canal direto com o mandato.",
  fotos: {
    hero: "/imagens/politico.avif" as string | null,
    retrato: "/imagens/politico.avif" as string | null,
  },
  video: {
    src: "/imagens/proposta.mp4",
    poster: "/imagens/proposta-poster.avif",
  },
  redes: {
    instagram: "https://instagram.com/carlosandrade.oficial",
    facebook: "https://facebook.com/carlosandrade.oficial",
    youtube: "https://youtube.com/@carlosandrade.oficial",
    tiktok: "https://tiktok.com/@carlosandrade.oficial",
    x: "https://x.com/carlosandrade_",
  },
} as const;

export const disclaimer =
  "Este é um site-modelo (demonstração). Nome, biografia, projetos e dados apresentados são fictícios, criados apenas para ilustrar a estrutura e o padrão de entrega do portal.";

export type ValorMandato = {
  titulo: string;
  descricao: string;
};

export const valores: ValorMandato[] = [
  {
    titulo: "Transparência",
    descricao:
      "Toda emenda, requerimento e votação do mandato é publicada no site em até 48 horas, com documento original disponível para consulta.",
  },
  {
    titulo: "Presença no bairro",
    descricao:
      "Agenda mensal de visitas aos 19 bairros de Lauro de Freitas, com reuniões abertas de prestação de contas.",
  },
  {
    titulo: "Fiscalização ativa",
    descricao:
      "Acompanhamento de obras públicas, licitações e contratos municipais, com denúncias fundamentadas e encaminhadas aos órgãos competentes.",
  },
  {
    titulo: "Resposta ao cidadão",
    descricao:
      "Toda mensagem recebida pelos canais oficiais tem retorno em até 5 dias úteis, com protocolo de acompanhamento.",
  },
];

export type MarcoTrajetoria = {
  ano: string;
  titulo: string;
  descricao: string;
};

export const trajetoria: MarcoTrajetoria[] = [
  {
    ano: "2010",
    titulo: "Formação em Administração Pública",
    descricao:
      "Graduação pela Universidade Federal do Sul de Minas, com foco em gestão municipal e políticas públicas.",
  },
  {
    ano: "2013–2020",
    titulo: "Atuação comunitária",
    descricao:
      "Fundador da associação de bairro do Portão, atuando na articulação por saneamento básico e iluminação pública na região.",
  },
  {
    ano: "2020",
    titulo: "Primeira eleição",
    descricao:
      "Eleito vereador de Lauro de Freitas com foco em saúde e infraestrutura, iniciando o mandato 2021–2024.",
  },
  {
    ano: "2021–2024",
    titulo: "Primeiro mandato",
    descricao:
      "42 projetos protocolados, 11 aprovados, e criação da Frente Parlamentar de Fiscalização de Obras Públicas.",
  },
  {
    ano: "2024",
    titulo: "Reeleição",
    descricao:
      "Reeleito com aumento de votos em 17 dos 19 bairros da cidade, iniciando o mandato 2025–2028.",
  },
];

export type Estatistica = {
  valor: string;
  rotulo: string;
};

export const estatisticas: Estatistica[] = [
  { valor: "53", rotulo: "Projetos de lei protocolados" },
  { valor: "19", rotulo: "Projetos aprovados" },
  { valor: "128", rotulo: "Requerimentos e indicações" },
  { valor: "1.240+", rotulo: "Atendimentos ao cidadão" },
];
