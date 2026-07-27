export type FaqItem = {
  pergunta: string;
  resposta: string;
};

// Perguntas frequentes escritas para responder, em linguagem natural,
// as buscas mais comuns sobre o mandato — no Google e em assistentes de IA.
export const faqGeral: FaqItem[] = [
  {
    pergunta: "Quem é o vereador Carlos Andrade?",
    resposta:
      "Carlos Eduardo Andrade é vereador de Lauro de Freitas/BA pelo Partido Novo Horizonte (PNH), eleito para o mandato 2025–2028. Atua principalmente em saúde, infraestrutura e fiscalização de obras e contratos públicos.",
  },
  {
    pergunta: "Qual o número de urna do vereador Carlos Andrade?",
    resposta: "O número de urna é 45.123, pelo Partido Novo Horizonte (PNH).",
  },
  {
    pergunta: "Como faço uma denúncia para o mandato do vereador Carlos Andrade?",
    resposta:
      "É possível enviar denúncias pelo Canal de Denúncias no site (com opção de sigilo), por WhatsApp oficial ou por e-mail em gabinete@carlosandrade.com.br. Todas as denúncias fundamentadas são apuradas e, quando cabível, encaminhadas aos órgãos de controle.",
  },
  {
    pergunta: "Como acompanhar os projetos de lei do vereador Carlos Andrade?",
    resposta:
      "Todos os projetos de lei, requerimentos e indicações protocolados pelo mandato são publicados na página 'Projetos e Atuação', com status atualizado (protocolado, em tramitação ou aprovado).",
  },
  {
    pergunta: "Como entrar nos grupos oficiais de WhatsApp do mandato?",
    resposta:
      "Os links oficiais e verificados dos grupos de WhatsApp por bairro/tema estão disponíveis na página 'Faça Parte' e na página de Links Rápidos do site.",
  },
];

export const faqFacaParte: FaqItem[] = [
  {
    pergunta: "Preciso ser filiado ao partido para participar dos grupos de WhatsApp?",
    resposta:
      "Não. Qualquer morador pode entrar nos grupos oficiais para acompanhar novidades e mobilizações, independentemente de filiação partidária.",
  },
  {
    pergunta: "Posso ser voluntário do mandato sem me filiar ao Partido Novo Horizonte?",
    resposta:
      "Sim. Voluntariado, divulgação e apoio em ações de rua não exigem filiação partidária — apenas o desejo de colaborar com o mandato.",
  },
  {
    pergunta: "Como sei se estou apto a me filiar a um partido político?",
    resposta:
      "É preciso ter título de eleitor regular e não estar filiado a outro partido no momento do pedido. A situação eleitoral pode ser consultada no site do TSE antes de iniciar a filiação.",
  },
];

export const faqDenuncias: FaqItem[] = [
  {
    pergunta: "É possível denunciar de forma anônima ao mandato?",
    resposta:
      "Sim. O cidadão pode optar por não se identificar em nenhuma etapa. O sigilo é mantido mesmo quando a denúncia é encaminhada a órgãos de controle, salvo exigência legal expressa em sentido contrário.",
  },
  {
    pergunta: "O que acontece depois que eu envio uma denúncia?",
    resposta:
      "A equipe do mandato analisa a consistência das informações, reúne documentos e registros públicos complementares e, quando fundamentada, protocola a denúncia junto ao órgão de controle competente (Tribunal de Contas, Ministério Público ou controladoria municipal).",
  },
  {
    pergunta: "Que tipo de irregularidade pode ser denunciada?",
    resposta:
      "Obras públicas paradas ou fora do padrão contratado, suspeita de superfaturamento, irregularidades em licitações, mau uso de verba pública e omissão de serviços essenciais são os casos mais comuns recebidos pelo canal.",
  },
];
