export type GrupoWhatsapp = {
  nome: string;
  descricao: string;
  href: string;
};

// Links ilustrativos — em produção, cada grupo aponta para um link
// wa.me/chat exclusivo, verificado e monitorado pela equipe do mandato.
export const gruposWhatsapp: GrupoWhatsapp[] = [
  {
    nome: "Grupo Geral do Mandato",
    descricao: "Avisos, agenda pública e prestação de contas para toda a cidade.",
    href: "https://wa.me/5535999990000",
  },
  {
    nome: "Jardim das Acácias",
    descricao: "Novidades e mobilização específicas do bairro.",
    href: "https://wa.me/5535999990001",
  },
  {
    nome: "Vila Progresso",
    descricao: "Acompanhamento das obras de mobilidade e ciclovias da região.",
    href: "https://wa.me/5535999990002",
  },
  {
    nome: "Zona Rural (Capão Bonito e Serra do Facão)",
    descricao: "Transporte escolar, estradas rurais e saúde no campo.",
    href: "https://wa.me/5535999990003",
  },
  {
    nome: "Fiscalização de Obras",
    descricao: "Para quem quer ajudar a monitorar obras e contratos públicos.",
    href: "https://wa.me/5535999990004",
  },
  {
    nome: "Voluntários e Divulgação",
    descricao: "Ações de rua, distribuição de materiais e apoio em eventos.",
    href: "https://wa.me/5535999990005",
  },
];
