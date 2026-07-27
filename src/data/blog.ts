export type BlogCategoria =
  | "Opinião"
  | "Bastidores"
  | "Explica"
  | "Prestação de Contas"
  | "Comunidade";

export type BlocoConteudo =
  | { tipo: "paragrafo"; texto: string }
  | { tipo: "subtitulo"; texto: string }
  | { tipo: "lista"; itens: string[] }
  | { tipo: "citacao"; texto: string };

export type BlogPost = {
  slug: string;
  titulo: string;
  resumo: string;
  categoria: BlogCategoria;
  data: string; // ISO
  tempoLeitura: string;
  autor: string;
  conteudo: BlocoConteudo[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "por-que-o-transporte-escolar-rural",
    titulo: "Por que propus a ampliação do transporte escolar na zona rural",
    resumo:
      "O projeto que cria duas novas rotas para Quingoma e Caji nasceu de uma reunião num salão paroquial, não de um gabinete. Conto como foi esse caminho.",
    categoria: "Opinião",
    data: "2026-07-18",
    tempoLeitura: "5 min de leitura",
    autor: "Carlos Andrade",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "Em março, participei de uma reunião com pais e mães de Quingoma que me pediram para ver, com meus próprios olhos, o trajeto que seus filhos faziam até a escola mais próxima. Fizemos o percurso: mais de uma hora caminhando por estrada de terra, sem calçada, sem acostamento, atravessando um trecho sem qualquer iluminação.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Não é um caso isolado. Quingoma e Caji estão entre as regiões de Lauro de Freitas com menor cobertura de transporte público, e isso afeta diretamente a frequência escolar — principalmente no período chuvoso, quando o trajeto a pé se torna praticamente inviável.",
      },
      {
        tipo: "subtitulo",
        texto: "O que o projeto propõe",
      },
      {
        tipo: "lista",
        itens: [
          "Duas novas rotas de transporte escolar, com paradas em pontos definidos junto às associações de moradores.",
          "Prioridade para estudantes do ensino fundamental e médio da rede pública.",
          "Frota adaptada para vias não pavimentadas, com manutenção preventiva trimestral.",
          "Acompanhamento semestral de frequência escolar nas duas comunidades para medir o impacto.",
        ],
      },
      {
        tipo: "paragrafo",
        texto:
          "Protocolei o PL na semana seguinte àquela reunião. Ele ainda está em tramitação, e vou manter esta página atualizada a cada etapa — da comissão de educação até a votação em plenário. Se você mora em uma dessas comunidades e tem uma experiência para compartilhar, meu WhatsApp está aberto: isso ajuda a fortalecer o texto antes da votação.",
      },
      {
        tipo: "citacao",
        texto:
          "Política pública boa é aquela que nasce da escuta, não da suposição do que o gabinete acha que a comunidade precisa.",
      },
    ],
  },
  {
    slug: "bastidores-sessao-ate-meia-noite",
    titulo: "Bastidores: a sessão que foi até meia-noite",
    resumo:
      "Nem toda votação é rápida. Nos bastidores de uma sessão que se estendeu por mais de sete horas, expliquei o que acontece fora das câmeras da TV Câmara.",
    categoria: "Bastidores",
    data: "2026-07-11",
    tempoLeitura: "4 min de leitura",
    autor: "Carlos Andrade",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "Quem acompanha só o resumo da sessão pela TV Câmara vê poucos minutos de um processo que, naquela quarta-feira, durou mais de sete horas. A pauta tinha 14 itens, mas dois deles — o reajuste de uma taxa municipal e a criação de um novo distrito industrial — concentraram praticamente toda a discussão.",
      },
      {
        tipo: "paragrafo",
        texto:
          "O que não aparece na transmissão é o trabalho que acontece nos intervalos: conversas de corredor para alinhar emendas, ligações para técnicos da prefeitura tirarem dúvidas técnicas em tempo real, e o esforço de garantir que uma proposta que impacta o bolso do cidadão fosse debatida com números corretos na mesa — não só com discurso.",
      },
      {
        tipo: "subtitulo",
        texto: "Por que a sessão travou",
      },
      {
        tipo: "paragrafo",
        texto:
          "O ponto de maior atrito foi o distrito industrial: o texto original previa isenção fiscal por dez anos sem contrapartida de geração de emprego local. Junto com outros dois vereadores, apresentamos uma emenda condicionando o benefício à contratação de pelo menos 60% da mão de obra vinda de Lauro de Freitas. A emenda foi aprovada por 11 votos a 8.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Saí da Câmara perto da meia-noite, mas com a sensação de que valeu a pena cada hora. É esse tipo de detalhe — invisível no resumo de dois minutos do telejornal — que decide se uma lei vai realmente beneficiar quem mora aqui.",
      },
    ],
  },
  {
    slug: "prestacao-de-contas-1-semestre-2026",
    titulo: "Prestação de contas: o que entregamos no 1º semestre de 2026",
    resumo:
      "Números, projetos e o que ainda está em andamento. Um balanço direto dos primeiros seis meses do ano, sem maquiagem.",
    categoria: "Prestação de Contas",
    data: "2026-07-05",
    tempoLeitura: "6 min de leitura",
    autor: "Carlos Andrade",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "Prestar contas não é só publicar números — é explicar o que está por trás deles. Neste primeiro semestre de 2026, protocolamos 9 novos projetos de lei, 31 requerimentos e indicações, e acompanhamos de perto a execução de 4 obras públicas que já haviam sido cobradas em mandatos anteriores.",
      },
      {
        tipo: "subtitulo",
        texto: "O que avançou",
      },
      {
        tipo: "lista",
        itens: [
          "Reforma da UBS do Portão aprovada e com obra iniciada em junho.",
          "Auditoria da obra do Viaduto Norte solicitada formalmente e resposta da prefeitura recebida em 30 dias.",
          "Projeto de meia-entrada ampliada em eventos municipais sancionado em maio.",
          "1.240 atendimentos diretos ao cidadão pelo gabinete, com 94% de resposta dentro do prazo de 5 dias úteis.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "O que ainda não saiu do papel",
      },
      {
        tipo: "paragrafo",
        texto:
          "Nem tudo anda no ritmo que gostaríamos. O projeto de transporte escolar rural segue em comissão, e a auditoria do contrato de coleta de lixo — motivada por denúncias recebidas pelo canal de fiscalização — ainda não teve resposta conclusiva da prefeitura. Vou continuar cobrando publicamente até que isso mude.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Prestação de contas de verdade inclui os pontos que travaram, não só as vitórias. É assim que este mandato pretende seguir: com números auditáveis e um canal aberto para quem quiser cobrar mais.",
      },
    ],
  },
  {
    slug: "como-uma-lei-e-aprovada-na-camara",
    titulo: "Como funciona (de verdade) o processo de aprovar uma lei na Câmara",
    resumo:
      "Protocolar um projeto é só o primeiro passo de um caminho com comissões, emendas, pareceres e votações. Explico cada etapa em linguagem simples.",
    categoria: "Explica",
    data: "2026-06-27",
    tempoLeitura: "7 min de leitura",
    autor: "Carlos Andrade",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "Uma dúvida que recebo com frequência nos atendimentos de bairro é: 'vereador, você já não tinha protocolado esse projeto? Por que ainda não virou lei?'. A resposta é que protocolar é apenas o primeiro de vários passos — e vale a pena entender cada um deles.",
      },
      {
        tipo: "subtitulo",
        texto: "1. Protocolo",
      },
      {
        tipo: "paragrafo",
        texto:
          "O vereador redige o projeto de lei (PL) com a assessoria jurídica do gabinete e protocola na Mesa Diretora. A partir daí, o projeto recebe um número oficial e passa a poder ser acompanhado publicamente.",
      },
      {
        tipo: "subtitulo",
        texto: "2. Comissões",
      },
      {
        tipo: "paragrafo",
        texto:
          "Antes de ir a plenário, o projeto passa por comissões técnicas — geralmente a de Constituição e Justiça, e uma comissão temática relacionada ao assunto (educação, saúde, infraestrutura). Cada comissão emite um parecer que pode ser favorável, contrário, ou favorável com emendas.",
      },
      {
        tipo: "subtitulo",
        texto: "3. Emendas e debate",
      },
      {
        tipo: "paragrafo",
        texto:
          "É nessa fase que outros vereadores podem propor mudanças ao texto original. Um projeto simples pode ganhar (ou perder) complexidade aqui — muitas vezes para melhor, quando a emenda corrige uma lacuna técnica.",
      },
      {
        tipo: "subtitulo",
        texto: "4. Votação em plenário",
      },
      {
        tipo: "paragrafo",
        texto:
          "Com os pareceres prontos, o projeto vai a votação. Dependendo do tipo de matéria, a aprovação exige maioria simples ou qualificada. Se aprovado, segue para sanção do Executivo — que pode sancionar integralmente, sancionar com vetos, ou vetar o projeto todo.",
      },
      {
        tipo: "subtitulo",
        texto: "5. Sanção ou veto",
      },
      {
        tipo: "paragrafo",
        texto:
          "Em caso de veto, o projeto volta à Câmara, que pode derrubar o veto por maioria absoluta. Só depois disso o texto vira lei municipal, publicada no Diário Oficial.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Entender esse caminho ajuda a cobrar com mais precisão: às vezes o atraso está no gabinete, às vezes está numa comissão, às vezes está no Executivo. Na página de projetos, cada item traz o status atualizado — exatamente para tornar essa cobrança possível.",
      },
    ],
  },
  {
    slug: "o-que-aprendi-nos-19-bairros",
    titulo: "O que aprendi visitando os 19 bairros de Lauro de Freitas",
    resumo:
      "Um relato sobre a agenda mensal de visitas aos bairros: o que muda quando a prestação de contas acontece na rua, e não em um relatório.",
    categoria: "Comunidade",
    data: "2026-06-20",
    tempoLeitura: "4 min de leitura",
    autor: "Carlos Andrade",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "Desde o início do mandato, mantenho uma agenda mensal de visitas aos 19 bairros de Lauro de Freitas. Não é uma foto de campanha — é uma reunião aberta, geralmente numa praça ou salão comunitário, onde qualquer morador pode chegar, perguntar e cobrar.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Uma coisa que aprendi rápido: o problema que mais aparece no discurso político nem sempre é o que mais aparece na rua. Em quase toda visita, a primeira pauta é iluminação pública — não segurança, não saúde. É um problema mais barato de resolver e, por isso mesmo, mais frustrante quando não é resolvido.",
      },
      {
        tipo: "subtitulo",
        texto: "Um exemplo concreto",
      },
      {
        tipo: "paragrafo",
        texto:
          "Na visita ao bairro de Ipitanga, em abril, três moradores diferentes, sem combinar entre si, trouxeram o mesmo relato: um trecho da rua principal sem iluminação havia sete meses. Fizemos o requerimento na semana seguinte, e a prefeitura respondeu em 12 dias — bem mais rápido do que a média, provavelmente porque o pedido veio acompanhado de três relatos presenciais e fotos com data.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Isso reforça algo que já intuía, mas que a prática confirmou: presença física muda a velocidade da resposta institucional. Por isso pretendo manter essa agenda mesmo quando a rotina do gabinete apertar — é o contato mais direto que existe entre o mandato e quem ele deveria servir.",
      },
    ],
  },
  {
    slug: "minha-posicao-plano-mobilidade-urbana",
    titulo: "Minha posição sobre o novo plano de mobilidade urbana",
    resumo:
      "O plano proposto pela prefeitura acerta nas ciclovias, mas erra na reformulação das linhas de ônibus do centro. Explico o porquê e o que estou propondo como alternativa.",
    categoria: "Opinião",
    data: "2026-06-15",
    tempoLeitura: "5 min de leitura",
    autor: "Carlos Andrade",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "A prefeitura apresentou, no mês passado, o novo plano de mobilidade urbana que será discutido na audiência pública de agosto. É um plano ambicioso, com pontos que apoio integralmente e outros que considero um risco para quem depende do transporte público todos os dias.",
      },
      {
        tipo: "subtitulo",
        texto: "O que apoio",
      },
      {
        tipo: "paragrafo",
        texto:
          "A expansão da malha de ciclovias é uma pauta que defendo desde o primeiro mandato. O plano prevê 14 km de novas vias exclusivas conectando bairros residenciais ao centro — uma alternativa real de deslocamento para quem hoje não tem opção além do carro ou de longas caminhadas.",
      },
      {
        tipo: "subtitulo",
        texto: "O que me preocupa",
      },
      {
        tipo: "paragrafo",
        texto:
          "A reformulação das linhas de ônibus do centro, na forma como está desenhada, reduz de 6 para 3 o número de linhas que atendem diretamente os bairros mais distantes, concentrando tudo em um terminal único. Na teoria, isso otimiza a frota. Na prática, para quem mora em Ipitanga ou Vilas do Atlântico, pode significar uma baldeação a mais e até 20 minutos extras de trajeto todos os dias.",
      },
      {
        tipo: "citacao",
        texto:
          "Otimizar a frota não pode significar transferir o custo do tempo para quem já gasta mais tempo se deslocando.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Por isso, vou levar à audiência pública de agosto uma proposta alternativa: manter ao menos uma linha direta por região periférica, mesmo que com frequência menor, enquanto o terminal único ainda não tem sua eficiência comprovada. Se você usa o transporte público diariamente, sua experiência é exatamente o tipo de informação que precisa chegar até essa audiência — e o mandato está à disposição para ajudar a levar essa voz.",
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getPostsRelacionados(post: BlogPost, limite = 3): BlogPost[] {
  return blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const mesmaCategoria = a.categoria === post.categoria ? 1 : 0;
      const mesmaCategoriaB = b.categoria === post.categoria ? 1 : 0;
      if (mesmaCategoria !== mesmaCategoriaB) return mesmaCategoriaB - mesmaCategoria;
      return a.data < b.data ? 1 : -1;
    })
    .slice(0, limite);
}
