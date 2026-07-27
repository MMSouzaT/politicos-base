export type TipoProjeto = "Projeto de Lei" | "Requerimento" | "Indicação" | "Conquista";
export type StatusProjeto = "Protocolado" | "Em tramitação" | "Aprovado" | "Sancionado" | "Arquivado";

export type Projeto = {
  slug: string;
  numero: string;
  tipo: TipoProjeto;
  titulo: string;
  resumo: string;
  data: string; // ISO
  status: StatusProjeto;
  tema: string;
  destaque?: boolean;
  bairro?: string; // slug de um bairro em src/data/bairros.ts, quando o projeto é localizado
};

export const projetos: Projeto[] = [
  {
    slug: "pl-012-2026-transporte-escolar-rural",
    numero: "PL 012/2026",
    tipo: "Projeto de Lei",
    titulo: "Amplia o transporte escolar para comunidades rurais",
    resumo:
      "Cria duas novas rotas de transporte escolar para atender estudantes de Quingoma e Caji, reduzindo o tempo médio de deslocamento em 40 minutos.",
    data: "2026-06-24",
    status: "Em tramitação",
    tema: "Educação",
    destaque: true,
    bairro: "quingoma",
  },
  {
    slug: "req-089-2026-auditoria-viaduto-norte",
    numero: "REQ 089/2026",
    tipo: "Requerimento",
    titulo: "Auditoria e cronograma da obra do Viaduto Norte",
    resumo:
      "Solicita à prefeitura o cronograma físico-financeiro atualizado da obra, parada há 7 meses, e relatório sobre risco de perda de recursos estaduais.",
    data: "2026-07-02",
    status: "Protocolado",
    tema: "Infraestrutura",
    destaque: true,
    bairro: "itinga",
  },
  {
    slug: "ind-140-2026-reforma-ubs-jardim-acacias",
    numero: "IND 140/2026",
    tipo: "Conquista",
    titulo: "Reforma da UBS do Portão",
    resumo:
      "Indicação aprovada por unanimidade para reforma emergencial da unidade de saúde que atende mais de 8 mil moradores da região.",
    data: "2026-07-08",
    status: "Aprovado",
    tema: "Saúde",
    destaque: true,
    bairro: "portao",
  },
  {
    slug: "pl-004-2026-meia-entrada-eventos-municipais",
    numero: "PL 004/2026",
    tipo: "Projeto de Lei",
    titulo: "Meia-entrada ampliada em eventos municipais",
    resumo:
      "Estende o benefício de meia-entrada a estudantes da rede pública e inscritos no CadÚnico em eventos culturais custeados pela prefeitura.",
    data: "2026-05-29",
    status: "Em tramitação",
    tema: "Cultura",
  },
  {
    slug: "req-071-2025-licitacao-coleta-lixo",
    numero: "REQ 071/2025",
    tipo: "Requerimento",
    titulo: "Esclarecimentos sobre a licitação da coleta de lixo",
    resumo:
      "Cobra da Secretaria de Serviços Urbanos detalhamento dos critérios técnicos usados na licitação vencida pela empresa Limpa Vale Serviços Ltda.",
    data: "2025-11-14",
    status: "Aprovado",
    tema: "Fiscalização",
  },
  {
    slug: "pl-098-2025-iluminacao-led-praca-central",
    numero: "PL 098/2025",
    tipo: "Conquista",
    titulo: "Modernização da iluminação pública da Praça Central",
    resumo:
      "Lei sancionada garante substituição de 100% da iluminação da Praça Central por lâmpadas de LED, com redução estimada de 45% no consumo de energia.",
    data: "2025-09-30",
    status: "Sancionado",
    tema: "Infraestrutura",
    bairro: "centro",
  },
  {
    slug: "ind-098-2025-ciclovia-avenida-brasil",
    numero: "IND 098/2025",
    tipo: "Indicação",
    titulo: "Construção de ciclovia na Avenida Brasil",
    resumo:
      "Propõe a criação de 3,2 km de ciclovia ligando o Centro a Vilas do Atlântico, conectando-se ao plano municipal de mobilidade.",
    data: "2025-08-19",
    status: "Em tramitação",
    tema: "Mobilidade",
    bairro: "vilas-do-atlantico",
  },
  {
    slug: "pl-045-2025-conselho-fiscalizacao-obras",
    numero: "PL 045/2025",
    tipo: "Projeto de Lei",
    titulo: "Cria o Conselho Popular de Fiscalização de Obras Públicas",
    resumo:
      "Institui conselho consultivo com participação de moradores para acompanhar obras públicas acima de R$ 500 mil, com reuniões públicas trimestrais.",
    data: "2025-04-10",
    status: "Arquivado",
    tema: "Fiscalização",
  },
];

export const temas = Array.from(new Set(projetos.map((p) => p.tema))).sort();
export const tipos: TipoProjeto[] = ["Projeto de Lei", "Requerimento", "Indicação", "Conquista"];
