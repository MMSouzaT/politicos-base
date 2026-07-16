export type Atualizacao = {
  slug: string;
  titulo: string;
  resumo: string;
  data: string; // ISO
  categoria: "Projeto" | "Fiscalização" | "Agenda" | "Conquista" | "Imprensa";
};

export const atualizacoes: Atualizacao[] = [
  {
    slug: "reforma-ubs-jardim-acacias",
    titulo: "Aprovada indicação para reforma da UBS do Jardim das Acácias",
    resumo:
      "Câmara aprova por unanimidade indicação do vereador Carlos Andrade para reforma emergencial da unidade de saúde, atendendo mais de 8 mil moradores.",
    data: "2026-07-08",
    categoria: "Conquista",
  },
  {
    slug: "fiscalizacao-obra-viaduto-norte",
    titulo: "Mandato solicita auditoria na obra do Viaduto Norte",
    resumo:
      "Requerimento cobra da prefeitura cronograma físico-financeiro atualizado da obra parada há 7 meses, com risco de perda de recursos estaduais.",
    data: "2026-07-02",
    categoria: "Fiscalização",
  },
  {
    slug: "pl-transporte-escolar-rural",
    titulo: "Novo projeto de lei amplia transporte escolar na zona rural",
    resumo:
      "PL protocolado propõe duas novas rotas de transporte escolar para atender comunidades rurais dos bairros Capão Bonito e Serra do Facão.",
    data: "2026-06-24",
    categoria: "Projeto",
  },
  {
    slug: "agenda-audiencia-publica-mobilidade",
    titulo: "Audiência pública sobre mobilidade urbana marcada para agosto",
    resumo:
      "Evento aberto à população vai discutir o novo plano de ciclovias e a reformulação de linhas de ônibus no centro da cidade.",
    data: "2026-06-18",
    categoria: "Agenda",
  },
  {
    slug: "entrevista-radio-serra-alta",
    titulo: "Vereador concede entrevista sobre fiscalização de licitações",
    resumo:
      "Em entrevista à Rádio Serra Alta FM, o mandato detalhou o andamento das denúncias sobre o contrato de coleta de lixo.",
    data: "2026-06-10",
    categoria: "Imprensa",
  },
  {
    slug: "pl-meia-entrada-eventos-municipais",
    titulo: "Projeto garante meia-entrada ampliada em eventos municipais",
    resumo:
      "Proposta estende o benefício a estudantes da rede pública e pessoas inscritas no CadÚnico em eventos culturais custeados pela prefeitura.",
    data: "2026-05-29",
    categoria: "Projeto",
  },
];
