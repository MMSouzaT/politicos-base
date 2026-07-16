export type StatusDenuncia =
  | "Em apuração"
  | "Encaminhada ao órgão de controle"
  | "Resolvida"
  | "Aguardando resposta do órgão";

export type Denuncia = {
  slug: string;
  titulo: string;
  resumo: string;
  tema: string;
  data: string; // ISO
  status: StatusDenuncia;
  // youtubeId fica vazio neste site-modelo — quando preenchido, o vídeo
  // oficial é embutido automaticamente no lugar do placeholder.
  youtubeId?: string;
};

export const denuncias: Denuncia[] = [
  {
    slug: "licitacao-coleta-lixo-2025",
    titulo: "Irregularidades na licitação da coleta de lixo",
    resumo:
      "Apuração sobre critérios técnicos da licitação vencida pela empresa Limpa Vale Serviços Ltda., com possível direcionamento no edital.",
    tema: "Licitações",
    data: "2025-11-20",
    status: "Encaminhada ao órgão de controle",
  },
  {
    slug: "obra-parada-viaduto-norte",
    titulo: "Obra do Viaduto Norte parada há 7 meses",
    resumo:
      "Fiscalização in loco flagra canteiro de obras abandonado e ausência de cronograma físico-financeiro atualizado por parte da construtora responsável.",
    tema: "Obras Públicas",
    data: "2026-07-02",
    status: "Em apuração",
  },
  {
    slug: "superfaturamento-merenda-escolar",
    titulo: "Suspeita de superfaturamento na merenda escolar",
    resumo:
      "Comparativo de preços aponta valores acima do mercado no contrato de fornecimento de merenda para escolas municipais.",
    tema: "Educação",
    data: "2026-03-11",
    status: "Aguardando resposta do órgão",
  },
  {
    slug: "iluminacao-publica-vila-progresso",
    titulo: "Falta de manutenção na iluminação pública da Vila Progresso",
    resumo:
      "Denúncia de moradores sobre mais de 40 pontos de luz apagados há meses, gerando insegurança na região. Cobrança formal resultou em cronograma de reparo.",
    tema: "Infraestrutura",
    data: "2025-06-05",
    status: "Resolvida",
  },
];

export const temasDenuncia = Array.from(new Set(denuncias.map((d) => d.tema))).sort();

export const passosDenuncia = [
  {
    titulo: "Você envia o relato",
    descricao:
      "Pelo WhatsApp, formulário ou e-mail oficial, com ou sem identificação — sua escolha é respeitada integralmente.",
  },
  {
    titulo: "A equipe analisa",
    descricao:
      "Verificamos documentos, fotos e registros públicos disponíveis para checar a consistência da denúncia.",
  },
  {
    titulo: "Encaminhamento formal",
    descricao:
      "Denúncias fundamentadas são protocoladas junto ao Tribunal de Contas, Ministério Público ou órgão de fiscalização competente.",
  },
  {
    titulo: "Retorno ao cidadão",
    descricao:
      "Quem denunciou recebe atualização sobre o andamento — e o caso é publicado aqui, com o resultado da apuração.",
  },
];
